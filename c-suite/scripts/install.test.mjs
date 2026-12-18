import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { install, markExplicitOnly, parseArgs, skillsDir, uninstall } from "./install.mjs";

const quiet = () => {};
const fresh = () => join(mkdtempSync(join(tmpdir(), "c-suite-")), "skills");

function markdownFiles(dir) {
  return readdirSync(dir, { recursive: true })
    .map(f => join(dir, f))
    .filter(f => f.endsWith(".md") && statSync(f).isFile());
}

test("targets resolve to each tool's skills folder", () => {
  assert.equal(skillsDir(parseArgs([]), "/h", "/r"), join("/h", ".agents/skills"));
  assert.equal(skillsDir(parseArgs(["codex"]), "/h", "/r"), join("/h", ".agents/skills"));
  assert.equal(skillsDir(parseArgs(["gemini", "--project"]), "/h", "/r"), resolve("/r", ".gemini/skills"));
  assert.equal(skillsDir(parseArgs(["cursor"]), "/h", "/r"), join("/h", ".cursor/skills"));
  assert.equal(skillsDir(parseArgs(["--dir", "x"]), "/h", "/r"), resolve("/r", "x"));
  assert.equal(skillsDir(parseArgs(["--dir", "~/.copilot/skills"]), "/h", "/r"), resolve("/h", ".copilot/skills"));
  assert.equal(skillsDir(parseArgs(["--dir", "~x"]), "/h", "/r"), resolve("/r", "~x"));
  assert.throws(() => parseArgs(["claude"]), /Unknown argument/);
});

// `./` links in the skills are examples of a user's repository, so only `../` links are checked.
test("every link out of an installed file's folder points at a file that exists", () => {
  const dest = fresh();
  install({ ...parseArgs([]), dir: dest }, quiet);
  const broken = [];
  for (const file of markdownFiles(dest)) {
    for (const [, link] of readFileSync(file, "utf8").matchAll(/\]\((\.\.\/[^)#\s]+)/g)) {
      if (!existsSync(resolve(dirname(file), link))) broken.push(`${file} -> ${link}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("skills point at the shared adapter instead of the Claude Code one", () => {
  const dest = fresh();
  install({ ...parseArgs([]), dir: dest }, quiet);
  const skills = markdownFiles(dest).filter(f => !f.includes(".c-suite"));
  assert.deepEqual(skills.filter(f => /\]\([^)]*claude-code\.md\)/.test(readFileSync(f, "utf8"))), []);
  assert.match(readFileSync(join(dest, "arena", "SKILL.md"), "utf8"), /harness\/other\.md/);
});

test("explicit-only skills say so for tools that ignore the flag, and Cursor keeps the flag alone", () => {
  const agents = fresh();
  install({ ...parseArgs([]), dir: agents }, quiet);
  assert.match(readFileSync(join(agents, "tdd", "SKILL.md"), "utf8"), /^description: .*by name\./m);
  assert.match(readFileSync(join(agents, "tdd", "agents", "openai.yaml"), "utf8"), /allow_implicit_invocation: false/);
  assert.doesNotMatch(readFileSync(join(agents, "write-adr", "SKILL.md"), "utf8"), /by name\./);
  assert.ok(!existsSync(join(agents, "write-adr", "agents")));

  const cursor = fresh();
  install({ ...parseArgs(["cursor"]), dir: cursor }, quiet);
  assert.doesNotMatch(readFileSync(join(cursor, "tdd", "SKILL.md"), "utf8"), /by name\./);
  assert.ok(!existsSync(join(cursor, "tdd", "agents")));
});

test("the explicit-only sentence goes inside quoted descriptions and is added once", () => {
  const quoted = '---\nname: x\ndescription: "Do \\"it\\"."\ndisable-model-invocation: true\n---\nbody\n';
  const once = markExplicitOnly(quoted);
  assert.match(once, /^description: "Do \\"it\\"\. Run it only when the user asks for this skill by name\."$/m);
  assert.equal(markExplicitOnly(once), once);
  const plain = "---\nname: x\ndescription: Do it.\n---\n";
  assert.equal(markExplicitOnly(plain), plain);
});

test("reinstalling replaces its own skills, but refuses other folders without --force", () => {
  const dest = fresh();
  install({ ...parseArgs([]), dir: dest }, quiet);
  writeFileSync(join(dest, "tdd", "stale.md"), "old");
  install({ ...parseArgs([]), dir: dest }, quiet);
  assert.ok(!existsSync(join(dest, "tdd", "stale.md")));

  const other = fresh();
  mkdirSync(join(other, "tdd"), { recursive: true });
  writeFileSync(join(other, "tdd", "SKILL.md"), "someone else's");
  assert.throws(() => install({ ...parseArgs([]), dir: other }, quiet), /tdd/);
  assert.equal(readFileSync(join(other, "tdd", "SKILL.md"), "utf8"), "someone else's");
  install({ ...parseArgs(["--force"]), dir: other }, quiet);
  assert.match(readFileSync(join(other, "tdd", "SKILL.md"), "utf8"), /^name: tdd$/m);
});

test("uninstall removes only what the installer added", () => {
  const dest = fresh();
  mkdirSync(join(dest, "mine"), { recursive: true });
  install({ ...parseArgs([]), dir: dest }, quiet);
  uninstall({ ...parseArgs([]), dir: dest }, quiet);
  assert.deepEqual(readdirSync(dest), ["mine"]);
});

test("a dry run writes nothing", () => {
  const dest = fresh();
  install({ ...parseArgs(["--dry-run"]), dir: dest }, quiet);
  assert.ok(!existsSync(dest));
});
