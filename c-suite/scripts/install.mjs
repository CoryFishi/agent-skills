#!/usr/bin/env node
// Installs the C-Suite skills into the skills folder of an agent other than Claude Code.
// Claude Code installs the plugin from the marketplace instead (see README.md).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SUITE = fileURLToPath(new URL("..", import.meta.url));
const SHARED = ".c-suite";
const MANIFEST = "install.json";
const EXPLICIT_ONLY = "Run it only when the user asks for this skill by name.";
const ADAPTER_LINE =
  /^In Claude Code, read \[the Claude Code adapter\]\(\.\.\/\.\.\/docs\/harness\/claude-code\.md\) once per session before you follow this skill\. It maps the Cursor names in pstack skills to Claude Code\.$/m;
const ADAPTER_NOTE =
  "Read [the tool adapter](../.c-suite/docs/harness/other.md) once per session before you follow this skill. It maps the Cursor and Claude Code names in this skill to your tool.";

// `explicitFlag`: the target honours `disable-model-invocation`, so descriptions need no extra sentence.
export const TARGETS = {
  agents: { label: "Codex, Gemini CLI and other tools that read .agents/skills", user: ".agents/skills", project: ".agents/skills", explicitFlag: false, codexPolicy: true },
  gemini: { label: "Gemini CLI", user: ".gemini/skills", project: ".gemini/skills", explicitFlag: false },
  cursor: { label: "Cursor", user: ".cursor/skills", project: ".cursor/skills", explicitFlag: true },
};
TARGETS.codex = TARGETS.agents;

const USAGE = `Usage: node c-suite/scripts/install.mjs [target] [options]

Targets:
  agents   ~/.agents/skills   Codex, Gemini CLI, and other tools that read .agents/skills (default)
  codex    same as agents
  gemini   ~/.gemini/skills   Gemini CLI only
  cursor   ~/.cursor/skills   Cursor

Options:
  --project      Install into the current repository (.agents/skills, .gemini/skills or .cursor/skills) instead of your home folder
  --dir PATH     Install into PATH, for any other tool that reads SKILL.md folders.
                 Pass cursor too if that tool honours disable-model-invocation
  --uninstall    Remove the skills this installer put there
  --force        Replace skill folders with the same names that another source installed
  --dry-run      Print what would change without writing anything
  -h, --help     Show this help`;

export function parseArgs(argv) {
  const opts = { target: "agents", project: false, dir: null, uninstall: false, force: false, dryRun: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--project") opts.project = true;
    else if (arg === "--dir") {
      if (!argv[i + 1]) throw new Error("--dir needs a path.");
      opts.dir = argv[++i];
    } else if (arg === "--uninstall") opts.uninstall = true;
    else if (arg === "--force") opts.force = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "-h" || arg === "--help") opts.help = true;
    else if (!arg.startsWith("-") && TARGETS[arg]) opts.target = arg;
    else throw new Error(`Unknown argument: ${arg}\n\n${USAGE}`);
  }
  return opts;
}

export function skillsDir(opts, home = homedir(), cwd = process.cwd()) {
  // PowerShell and cmd pass `~` through unexpanded, so expand it here.
  if (opts.dir) return resolve(cwd, opts.dir.replace(/^~(?=$|[\\/])/, home));
  const target = TARGETS[opts.target];
  return opts.project ? resolve(cwd, target.project) : join(home, target.user);
}

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

// A file `depth` folders below its skill folder reaches docs/ with depth + 2 `../`.
// Installed, docs/ sits at <skills>/.c-suite/docs, one level closer.
export function rewriteSkillText(text, depth, target) {
  let out = text.replace(ADAPTER_LINE, ADAPTER_NOTE);
  const from = "](" + "../".repeat(depth + 2) + "docs/";
  const to = "](" + "../".repeat(depth + 1) + SHARED + "/docs/";
  out = out.split(from).join(to);
  if (target.explicitFlag || depth !== 0) return out;
  return markExplicitOnly(out);
}

// A doc `depth` folders below docs/ reaches skills/ with depth + 1 `../`.
// Installed, the skills are the siblings of .c-suite, one level further up.
export function rewriteDocText(text, depth) {
  const from = "](" + "../".repeat(depth + 1) + "skills/";
  const to = "](" + "../".repeat(depth + 2);
  return text.split(from).join(to);
}

// Tools that ignore `disable-model-invocation` still read the description,
// so explicit-only skills say so there.
export function markExplicitOnly(text) {
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!front || !/^disable-model-invocation:\s*true\s*$/m.test(front[1])) return text;
  const updated = front[1].replace(/^description: (.*)$/m, (line, value) => {
    if (value.includes(EXPLICIT_ONLY)) return line;
    const quote = value[0] === '"' || value[0] === "'" ? value[0] : "";
    if (quote && value.endsWith(quote)) return `description: ${value.slice(0, -1)} ${EXPLICIT_ONLY}${quote}`;
    return `description: ${value} ${EXPLICIT_ONLY}`;
  });
  return text.replace(front[1], () => updated);
}

function isExplicitOnly(skillMd) {
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(skillMd, "utf8"));
  return !!front && /^disable-model-invocation:\s*true\s*$/m.test(front[1]);
}

function readManifest(dest) {
  const path = join(dest, SHARED, MANIFEST);
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
}

function suiteVersion() {
  return JSON.parse(readFileSync(join(SUITE, ".claude-plugin", "plugin.json"), "utf8")).version;
}

export function plan(opts, suite = SUITE) {
  const dest = skillsDir(opts);
  const skills = readdirSync(join(suite, "skills")).filter(name => existsSync(join(suite, "skills", name, "SKILL.md"))).sort();
  return { dest, skills, previous: readManifest(dest) };
}

export function install(opts, log = console.log, suite = SUITE) {
  const { dest, skills, previous } = plan(opts, suite);
  const target = TARGETS[opts.target];
  const owned = new Set(previous?.skills ?? []);
  const clashes = skills.filter(name => existsSync(join(dest, name)) && !owned.has(name));
  if (clashes.length && !opts.force) {
    throw new Error(`These folders in ${dest} came from somewhere else: ${clashes.join(", ")}.\nRemove or rename them, or rerun with --force to replace them.`);
  }

  log(`${opts.dryRun ? "Would install" : "Installing"} ${skills.length} C-Suite skills into ${dest}`);
  if (opts.dryRun) return { dest, skills };

  mkdirSync(dest, { recursive: true });
  for (const name of owned) rmSync(join(dest, name), { recursive: true, force: true });
  for (const name of clashes) rmSync(join(dest, name), { recursive: true, force: true });
  rmSync(join(dest, SHARED), { recursive: true, force: true });

  for (const name of skills) {
    const from = join(suite, "skills", name);
    const to = join(dest, name);
    cpSync(from, to, { recursive: true });
    for (const file of walk(to).filter(f => f.endsWith(".md"))) {
      const depth = relative(to, dirname(file)).split(sep).filter(Boolean).length;
      writeFileSync(file, rewriteSkillText(readFileSync(file, "utf8"), depth, target));
    }
    if (target.codexPolicy && isExplicitOnly(join(from, "SKILL.md"))) addCodexPolicy(to);
  }

  const docs = join(dest, SHARED, "docs");
  cpSync(join(suite, "docs"), docs, { recursive: true });
  for (const file of walk(docs).filter(f => f.endsWith(".md"))) {
    const depth = relative(docs, dirname(file)).split(sep).filter(Boolean).length;
    writeFileSync(file, rewriteDocText(readFileSync(file, "utf8"), depth));
  }
  for (const license of readdirSync(suite).filter(f => f.startsWith("LICENSE"))) {
    cpSync(join(suite, license), join(dest, SHARED, license));
  }
  writeFileSync(
    join(dest, SHARED, MANIFEST),
    JSON.stringify({ version: suiteVersion(), target: opts.dir ? "dir" : opts.target, skills }, null, 2) + "\n",
  );
  log(`Done. Restart your agent so it picks up the skills.`);
  return { dest, skills };
}

// Codex reads `policy.allow_implicit_invocation` from agents/openai.yaml.
function addCodexPolicy(skillFolder) {
  const path = join(skillFolder, "agents", "openai.yaml");
  const policy = "policy:\n  allow_implicit_invocation: false\n";
  if (!existsSync(path)) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, policy);
    return;
  }
  const yaml = readFileSync(path, "utf8");
  if (!/^policy:/m.test(yaml)) writeFileSync(path, yaml.replace(/\n?$/, "\n") + policy);
}

export function uninstall(opts, log = console.log) {
  const dest = skillsDir(opts);
  const manifest = readManifest(dest);
  if (!manifest) {
    log(`No C-Suite install found in ${dest}.`);
    return { dest, skills: [] };
  }
  log(`${opts.dryRun ? "Would remove" : "Removing"} ${manifest.skills.length} C-Suite skills from ${dest}`);
  if (!opts.dryRun) {
    for (const name of manifest.skills) rmSync(join(dest, name), { recursive: true, force: true });
    rmSync(join(dest, SHARED), { recursive: true, force: true });
  }
  return { dest, skills: manifest.skills };
}

// realpath, so a symlinked bin such as the one npx makes still counts as running this file.
const invoked = process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (invoked) {
  try {
    const opts = parseArgs(process.argv.slice(2));
    if (opts.help) console.log(USAGE);
    else if (opts.uninstall) uninstall(opts);
    else install(opts);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
