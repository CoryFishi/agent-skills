#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const suite = fileURLToPath(new URL("../../../", import.meta.url));
const catalog = JSON.parse(readFileSync(new URL("../references/sources.json", import.meta.url), "utf8"));
const sha = /^[a-f0-9]{40}$/;
const help = `Usage: node check.mjs [--offline] [source or skill]

Compare the selected C-Suite imports with their public GitHub default branches.
Sources: ${Object.keys(catalog.sources).join(", ")}. Omit the name to check all.
--offline validates the local inventory without contacting GitHub.
A/M/D mean added, modified or deleted upstream. No files are written.
Exit 1 means an invalid inventory, invalid selection or incomplete online check.`;

export function inventory(record, root) {
  const groups = [];
  const installed = new Set(readdirSync(join(root, "skills"), { withFileTypes: true })
    .filter(dir => dir.isDirectory()).map(dir => dir.name));
  for (const [id, source] of Object.entries(record.sources)) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(source.repo) || !sha.test(source.commit)) {
      throw new Error(`Invalid repository or pinned commit for ${id}`);
    }
    // `skills` lists upstream folder names. `renamed` maps any that C-Suite ships under another name.
    const renamed = source.renamed ?? {};
    const upstream = Object.values(source.skills).flat();
    for (const name of Object.keys(renamed)) {
      if (!upstream.includes(name)) throw new Error(`Rename of ${name} has no upstream skill in ${id}`);
    }
    const local = name => renamed[name] ?? name;
    const skills = upstream.map(local);
    const paths = Object.entries(source.skills).flatMap(([dir, names]) =>
      names.map(name => ({
        path: posix.join(dir, name), local: `skills/${local(name)}`, skills: [local(name)], entry: true,
      }))
    );
    for (const item of source.shared) {
      if (!existsSync(join(root, item.local)) || item.skills?.length === 0 ||
          item.skills?.some(name => !installed.has(name))) {
        throw new Error(`Check the shared mapping for ${id}/${item.path}`);
      }
      paths.push({ ...item, skills: item.skills ?? skills });
    }
    groups.push({ id, repo: source.repo, commit: source.commit, skills, paths });
  }
  for (const [id, item] of Object.entries(record.manual)) {
    if (!sha.test(item.import)) throw new Error(`Missing local import revision for ${id}`);
    groups.push({ id, ...item });
  }
  groups.push({ id: "local", skills: record.local });

  const unassigned = new Set(installed);
  for (const { skills } of groups) {
    for (const name of skills) {
      if (!unassigned.delete(name) || !existsSync(join(root, "skills", name, "SKILL.md"))) {
        throw new Error(`Duplicate or missing skill: ${name}`);
      }
    }
  }
  if (unassigned.size) throw new Error(`Unassigned skills: ${[...unassigned].join(", ")}`);
  return groups;
}

async function github(repo, path, request, accept = "application/vnd.github+json") {
  const response = await request(`https://api.github.com/repos/${repo}/${path}`, {
    headers: { Accept: accept }, signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status} for ${repo}/${path}`);
  return response;
}

// Two complete trees avoid the changed-file cap on GitHub's compare endpoint.
async function snapshot(repo, commit, request) {
  const response = await github(repo, `git/trees/${commit}?recursive=1`, request);
  const { tree, truncated } = await response.json();
  if (truncated !== false || !tree?.length) throw new Error(`Incomplete Git tree at ${commit}`);
  return new Map(tree.filter(file => file.type !== "tree").map(file =>
    [file.path, `${file.mode}:${file.sha}`]
  ));
}

export async function compare(group, skill, request = fetch) {
  const { repo, commit } = group;
  const response = await github(repo, "commits/HEAD", request, "application/vnd.github.sha");
  const head = (await response.text()).trim();
  if (!sha.test(head)) throw new Error(`Could not resolve HEAD for ${repo}`);
  const before = await snapshot(repo, commit, request);
  const after = head === commit ? before : await snapshot(repo, head, request);
  const paths = new Set([...before.keys(), ...after.keys()]);
  const changes = [];
  for (const rule of group.paths) {
    if (skill && !rule.skills.includes(skill)) continue;
    const files = [...paths].filter(path => path === rule.path || path.startsWith(rule.path + "/"));
    const required = rule.entry ? rule.path + "/SKILL.md" : null;
    if (required ? !before.has(required) : !files.some(path => before.has(path))) {
      throw new Error(`Missing baseline at ${commit}: ${required ?? rule.path}`);
    }
    for (const path of files.sort()) {
      if (before.get(path) === after.get(path)) continue;
      const status = !before.has(path) ? "A" : !after.has(path) ? "D" : "M";
      changes.push({ status, path, local: rule.local, skills: rule.skills });
    }
  }
  return { head, changes };
}

export async function check(args, log = console.log, request = globalThis.fetch) {
  if (args.includes("--help")) {
    log(help);
    return 0;
  }
  const offline = args.includes("--offline");
  const names = args.filter(arg => arg !== "--offline");
  const target = names[0]?.toLowerCase();
  const groups = inventory(catalog, suite);
  // A guide may serve a command from another collection, such as write-skill.
  const selected = groups.filter(g => !target || g.id.toLowerCase() === target ||
    g.skills.includes(target) || g.paths?.some(p => p.skills.includes(target)));
  if (names.length > 1 || !selected.length) throw new Error(`Unknown selection. ${help}`);
  log(`Inventory valid for ${groups.flatMap(g => g.skills).length} C-Suite skills.`);
  let failed = false;
  for (const group of selected) {
    const skill = group.id.toLowerCase() === target ? undefined : target;
    const scope = skill && !group.skills.includes(skill) ? `shared with ${skill}` : skill;
    const label = `${group.id} (${scope ?? group.skills.length + " skills"})`;
    if (!group.repo) {
      const kind = group.import ? `Manual review, local import ${group.import}` : "Maintained here";
      log(`${kind} — ${group.id}: ${skill ?? group.skills.join(", ")}`);
      continue;
    }
    log(`${label} — https://github.com/${group.repo} at ${group.commit}`);
    if (offline) continue;
    try {
      const { head, changes } = await compare(group, skill, request);
      log(`  HEAD ${head} — ${changes.length ? "review changes" : "no tracked changes"}`);
      for (const change of changes) {
        const affected = change.skills === group.skills ? group.id : change.skills.join(", ");
        log(`  ${change.status} ${JSON.stringify(change.path)} -> ${change.local} (${affected})`);
      }
    } catch (error) {
      failed = true;
      log(`  BLOCKED ${group.id}: ${error.message}`);
    }
  }
  if (offline) log("Offline inventory only. No upstream versions checked.");
  return failed ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = await check(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
