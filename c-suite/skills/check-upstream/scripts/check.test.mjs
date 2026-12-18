import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { check, compare, inventory } from "./check.mjs";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const catalog = JSON.parse(readFileSync(new URL("../references/sources.json", import.meta.url)));
const groups = inventory(catalog, root);
const matt = groups.find(g => g.id === "mattpocock");
const head = "b".repeat(40);
const skill = "skills/productivity/grill-me/SKILL.md";
const guide = "skills/productivity/grilling/SKILL.md";

function snapshot(files) {
  const tree = Object.entries(files).map(([path, sha]) => ({ path, sha, mode: "100644", type: "blob" }));
  return { truncated: false, tree };
}

function github(group, before, after, tip = head) {
  const base = `https://api.github.com/repos/${group.repo}`;
  return async url => {
    if (url === base + "/commits/HEAD") return new Response(tip);
    if (url === `${base}/git/trees/${group.commit}?recursive=1`) return Response.json(before);
    if (url === `${base}/git/trees/${tip}?recursive=1`) return Response.json(after);
    throw new Error(`Unexpected request to ${url}`);
  };
}

test("inventory covers the installed plugin once and rejects missing guides and stale entries", () => {
  const invalid = structuredClone(catalog);
  invalid.local.push("tdd");
  assert.throws(() => inventory(invalid, root), /tdd/);
  invalid.local = [];
  assert.throws(() => inventory(invalid, root), /Unassigned skills/);
  const missing = structuredClone(catalog);
  missing.sources.pstack.shared[0].local = "missing-guide";
  assert.throws(() => inventory(missing, root), /shared mapping/);
});

test("a renamed skill tracks its upstream folder under its local name", () => {
  const pstack = groups.find(g => g.id === "pstack");
  const rule = pstack.paths.find(p => p.skills.includes("catch-up"));
  assert.equal(rule.path, "harness/pstack/claude-code/skills/ketchup");
  assert.equal(rule.local, "skills/catch-up");
  assert.ok(!pstack.skills.includes("ketchup"));
  const stale = structuredClone(catalog);
  stale.sources.pstack.renamed["not-upstream"] = "x";
  assert.throws(() => inventory(stale, root), /Rename of not-upstream/);
});

test("a skill check includes shared changes, removed files and new scripts but excludes neighbors", async () => {
  const sibling = "skills/productivity/grill-me-more/SKILL.md";
  const script = "skills/productivity/grill-me/scripts/demo.mjs";
  const before = snapshot({ [skill]: "a", [guide]: "b", [sibling]: "c", LICENSE: "old" });
  const after = snapshot({ [script]: "a", [guide]: "d", [sibling]: "e", LICENSE: "new" });
  const { changes } = await compare(matt, "grill-me", github(matt, before, after));
  assert.deepEqual(changes.map(c => [c.status, c.path]), [
    ["D", skill], ["A", script], ["M", guide], ["M", "LICENSE"],
  ]);
  assert.deepEqual(changes.find(c => c.path === guide).skills, ["grill-me", "grill-with-docs"]);
});

test("a newer revision with unrelated changes leaves the selected skill current", async () => {
  const before = snapshot({ [skill]: "a", [guide]: "b", LICENSE: "ok" });
  const after = structuredClone(before);
  after.tree.push({ path: "README.md", sha: "new", type: "blob" });
  const result = await compare(matt, "grill-me", github(matt, before, after));
  assert.deepEqual(result, { head, changes: [] });
});

test("write-skill checks its gstack templates and the guide it shares with retro", async () => {
  const writing = "skills/productivity/writing-for-agents/SKILL.md";
  const template = "write-skill/SKILL.md.tmpl";
  const log = [];
  const status = await check(["write-skill"], line => log.push(line), async url => {
    const group = groups.find(g => g.repo && url.includes("/" + g.repo + "/"));
    const files = group === matt
      ? { [writing]: "a" }
      : { [template]: "a", "write-skill/SKILL.md": "a", LICENSE: "a", "NOTICE.md": "a",
          "licenses/MIT-skill-diet.txt": "a" };
    const after = { ...files, [group === matt ? writing : template]: "b" };
    return github(group, snapshot(files), snapshot(after))(url);
  });
  assert.equal(status, 0);
  assert.ok(log.some(line => line.includes(writing) && line.includes("retro, write-skill")));
  assert.ok(log.some(line => line.includes(template)));
  assert.ok(!log.some(line => line.includes("cursor/plugins")));
});

test("missing baselines and truncated responses cannot produce a clean report", async () => {
  const incomplete = snapshot({ [skill]: "a", LICENSE: "ok" });
  await assert.rejects(compare(matt, "grill-me", github(matt, incomplete, incomplete)), /Missing baseline/);
  const complete = snapshot({ [skill]: "a", [guide]: "b", LICENSE: "ok" });
  const partial = { ...complete, truncated: true };
  await assert.rejects(compare(matt, "grill-me", github(matt, complete, partial)), /Incomplete Git tree/);
});

test("offline checks, manual sources and unknown names make no network requests", async () => {
  const calls = [];
  const request = url => calls.push(url);
  const log = [];
  for (const args of [["--offline"], ["comment-audit"], ["check-upstream"]]) {
    assert.equal(await check(args, line => log.push(line), request), 0);
  }
  await assert.rejects(check(["not-a-skill"], () => {}, request), /Unknown selection/);
  assert.deepEqual(calls, []);
  assert.ok(log.some(line => line.includes("cia-insomniac-agents") && line.includes("comment-audit")));
});

test("one unavailable source does not hide results for other collections", async () => {
  const log = [];
  const status = await check([], line => log.push(line), async url => {
    if (url.includes("/cursor/plugins/")) return new Response(null, { status: 403 });
    const group = groups.find(g => g.repo && url.includes("/" + g.repo + "/"));
    const files = Object.fromEntries(group.paths.map(p => [p.entry ? p.path + "/SKILL.md" : p.path, "a"]));
    return github(group, snapshot(files), null, group.commit)(url);
  });
  assert.equal(status, 1);
  assert.equal(log.filter(line => line.includes("BLOCKED")).length, 1);
  assert.ok(log.some(line => line.includes("pstack") && line.includes("403")));
  assert.equal(log.filter(line => line.includes("no tracked changes")).length, 2);
});
