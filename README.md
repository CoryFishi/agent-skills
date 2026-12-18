# C-Suite

Cory's collection of agent skills for designing, building, testing and reviewing software. They install as a Claude Code plugin, and into Codex, Gemini CLI, Cursor and other agents with the installer below.

## Install

### Claude Code

```
/plugin marketplace add CoryFishi/agent-skills
/plugin install c-suite@coryfishi-skills
```

Run a skill with `/c-suite:<name>`. For example, start a design interview with
`/c-suite:grill-with-docs How should we handle partial refunds?`

#### Renamed skills in 0.8.0

Seventeen skills have new names that say what they do. Replace the old name in saved commands, for example `/c-suite:ketchup` becomes `/c-suite:catch-up`. The old names are removed.

| Old | New |
|---|---|
| `ketchup` | `catch-up` |
| `correct` | `stop-repeat-mistakes` |
| `sharpen` | `deepen-prompt` |
| `reframe` | `find-expert-terms` |
| `wait-what` | `explain-simpler` |
| `in-your-own-words` | `restate-goal` |
| `how` | `explain-code` |
| `why` | `explain-decision` |
| `update-skills` | `check-upstream` |
| `qa-only` | `qa-report` |
| `comment-pass` | `trim-new-comments` |
| `principle-laziness-protocol` | `principle-smallest-change` |
| `principle-foundational-thinking` | `principle-data-structures-first` |
| `principle-build-the-lever` | `principle-build-the-tool` |
| `principle-boundary-discipline` | `principle-validate-at-boundaries` |
| `principle-outcome-oriented-execution` | `principle-converge-on-the-target` |
| `principle-exhaust-the-design-space` | `principle-prototype-alternatives` |

If you used the installer for another tool, run it again. It removes the old folders and adds the new ones.

#### Switching from `kit`

In `/plugin`, refresh the `coryfishi-skills` marketplace, install C-Suite in the same scope as `kit`, then disable `kit`. Replace `/kit:` with `/c-suite:` in saved commands. The individual skill names are unchanged.

### Other tools: Codex, Gemini CLI, Cursor and more

The skills are plain `SKILL.md` folders, so any coding agent that reads Agent Skills can use them. What matters is the tool, not the model: GPT, Gemini, Claude, Llama or a local model all work, as long as the tool running it loads skill folders.

First, clone this repository. The installer needs Node.js 18 or newer.

```
git clone https://github.com/CoryFishi/agent-skills
cd agent-skills
```

Then run the line for your tool:

| Tool | Command | Installs into | Call a skill with |
|---|---|---|---|
| Codex | `node c-suite/scripts/install.mjs codex` | `~/.agents/skills` | `$tdd`, or `/skills` to pick one |
| Gemini CLI | `node c-suite/scripts/install.mjs gemini` | `~/.gemini/skills` | Ask for it by name: "use the tdd skill" |
| Cursor | `node c-suite/scripts/install.mjs cursor` | `~/.cursor/skills` | `/tdd` |
| OpenCode | `node c-suite/scripts/install.mjs agents` | `~/.agents/skills` | Ask for it by name |
| GitHub Copilot CLI | `node c-suite/scripts/install.mjs --dir ~/.copilot/skills` | `~/.copilot/skills` | Ask for it by name |
| Any other agent | `node c-suite/scripts/install.mjs --dir <its skills folder>` | That folder | However that agent calls skills |

`~` is your home folder, `C:\Users\<you>` on Windows. You can type `~` in `--dir` in any shell, including PowerShell.

Restart the agent after installing. Then check that it works by calling `grill-me` with a question, for example "use the grill-me skill: should we cache this endpoint?"

Notes:

- **Codex, Gemini CLI and OpenCode all read `~/.agents/skills`.** If you use more than one of them, install once with `agents`, which also covers Codex. Don't also install with `gemini`, or Gemini CLI loads every skill twice.
- **Gemini CLI** may need Agent Skills turned on in its settings first.
- **One repository only:** add `--project` to install into the current repository's `.agents/skills`, `.gemini/skills` or `.cursor/skills` instead of your home folder. Run it from that repository, and give the installer's full path.
- **Update:** run `git pull` in this repository, then the same install command again.
- **Remove:** add `--uninstall` to the same command. It deletes only what the installer added.
- **Preview:** add `--dry-run` to see what would change without writing anything.

What the installer changes from the Claude Code plugin:

- **Shared guides** go into a hidden `.c-suite` folder next to the skills, and the links point there.
- **Tool names.** Skills that name Cursor or Claude Code tools link to [an adapter](c-suite/docs/harness/other.md) that maps each one to the job it does, with a fallback when your tool has nothing like it. For example, `arena` runs its candidates one after another if your tool can't start subagents.
- **Typed-only skills.** 54 skills run only when you call them. Cursor honours their `disable-model-invocation` flag. Codex gets the same rule through `agents/openai.yaml`. For other tools, the description also says to run the skill only when asked by name.
- **Folder names.** The installer won't replace a skill folder with the same name from another source, such as your own `tdd`, unless you pass `--force`.

#### Chat apps

ChatGPT, the Gemini app and other chat apps can't load skill folders, so the installer doesn't help there. To use a skill in a chat app, open its `SKILL.md` under `c-suite/skills/<name>/`, paste the text below the frontmatter into the chat, and add your request. If it links to a guide, such as `grill-me`'s link to `c-suite/docs/grilling.md`, paste that too. This works well for skills that only talk, such as `grill-me`, `unslop`, `deepen-prompt`, `explain-simpler` and the `principle-*` rules. Skills that read your code, run commands or start agents need a coding agent.

## Skills

### Matt Pocock

These commands run when you type them. They include the supporting guides they need, so you can use them without installing another plugin or running a setup command.

| Skill | Use it when |
|---|---|
| `grill-with-docs` | You want to work through a design, update the project glossary as you agree on terms, and record important decisions as ADRs. |
| `grill-me` | You want the same interview in chat, with no file changes. |
| `tdd` | You want to build one behavior at a time, starting with a failing test. |
| `diagnosing-bugs` | You need a repeatable way to reproduce a bug or slowdown, test possible causes, and verify the fix. |
| `improve-codebase-architecture` | You want a visual report on where simpler interfaces could hide more complexity, followed by a design discussion. |
| `code-review` | You want separate checks against the repo's coding standards and the feature requirements. |
| `handoff` | You want another agent to pick up the work from a brief saved in the system temp directory. |
| `retro` | You want to identify which checks, tools, or instructions would have improved a coding session. |
| `teach` | You want a course across sessions. It saves lessons, sources, and progress in the learning workspace. |
| `explain-simpler` | You want the last reply explained again with more context and simpler language. |

**Upgrading from 0.3.x** — Use `explain-simpler` in place of `bro`, `retro` in place of `reflect`, and `code-review` in place of `interrogate`. The old commands are removed. For a one-off explanation of code, use `explain-code` and `explain-decision`. The new `teach` writes files in the current directory unless you choose another workspace.

### Garry Tan's gstack

These four commands run when you type them. They use the tools available in your project and work without a separate gstack installation.

| Skill | Use it when |
|---|---|
| [`plan-eng-review`](c-suite/skills/plan-eng-review/SKILL.md) | You have a design and want to check data flow, failure recovery, test coverage and performance before coding. |
| [`qa-report`](c-suite/skills/qa-report/SKILL.md) | You want to exercise an app, API, CLI, worker, job or webhook and get reproducible bug reports without changing code or tests. |
| [`test-audit`](c-suite/skills/test-audit/SKILL.md) | You want to find weak or duplicate tests and see which regressions they protect. Edits require approval for a specific batch. |
| [`write-skill`](c-suite/skills/write-skill/SKILL.md) | You want to create or trim a skill, check it against the tools it describes and try it on a realistic task. |

After `grill-with-docs`, try `/c-suite:plan-eng-review docs/refunds.md`. Once the feature runs, use `/c-suite:qa-report` with the review's test plan. To check the tests themselves, try `/c-suite:test-audit tests --since main`.

### Other C-Suite skills

| Skill | Use it when |
|---|---|
| [`check-upstream`](c-suite/skills/check-upstream/SKILL.md) | You want to check the skills we imported from other creators and choose which improvements to bring into C-Suite. |
| `blast-radius` | You want to know what a change could break outside the diff. |
| `benchmark-checklist` | You measured a speedup or regression and want the number vetted. |
| `create-verification-skill` | A project has no scripted way to launch the app and prove a feature works. |
| `maintain-verification-skill` | That generated skill has drifted from the app. |
| `comment-audit` | You want comments sorted into keep, noise, stale, or workaround, and resolved. Reports by default; edits only with `--fix`. |
| `trim-new-comments` | You wrote or fixed code and want the comments that change added trimmed before you commit. |
| `write-adr` | A decision was made that later code must follow, and you want it recorded as an ADR. |
| `stop-repeat-mistakes` | You keep correcting agents for the same mistakes in a repo. |
| `explain-code` | You want a walkthrough of how a subsystem works. |
| `explain-decision` | You want to know why code was built this way, from commits and PRs. |
| `catch-up` | You want to be caught up on a long chat and see what waits on you. |
| `deepen-prompt` | You want a prompt made deeper before you send it. |
| `find-expert-terms` | You cannot name what you are building and want the expert terms. |
| `unslop` | You want AI tells removed from writing. |
| `technical-writing` | You are writing docs, READMEs, PR descriptions, or commit messages. |
| `typescript-best-practices` | You are reading or editing TypeScript. |
| `arena` | You want several parallel attempts at one task, merged into the best result. |
| `restate-goal` | You want the agent to restate your goal before it starts. |

The 24 `principle-*` skills are short engineering rules from pstack.

## Maintaining imported skills

Run `/c-suite:check-upstream` to check every collection. Narrow it to a creator with `/c-suite:check-upstream mattpocock`, `/c-suite:check-upstream pstack` or `/c-suite:check-upstream gstack`. A single skill works too, for example `/c-suite:check-upstream grill-with-docs`.

The command reports changes first. It checks the selected upstream directories, shared guides and license files against the last reviewed commits in the [source record](c-suite/skills/check-upstream/references/sources.json). The three skills from `cia-insomniac-agents` and StoreTracker need a separate comparison with a known checkout. To bring in a change, open this repository and ask for the specific improvements you want to adopt.

You can run the read-only check directly from the repository root with Node.js 18 or newer. Add `--offline` to check the local inventory without contacting GitHub.

```powershell
node c-suite/skills/check-upstream/scripts/check.mjs
```

## Origin

The ten commands in the first table are adapted from [Matt Pocock's skills, version 1.3.2](https://github.com/mattpocock/skills/tree/61703f8f71d668e40369940cc95e0d758d02e67b), under the [MIT license](c-suite/LICENSE-mattpocock). The interview commands share [grilling](c-suite/docs/grilling.md). `grill-with-docs` includes domain modeling and uses [write-adr](c-suite/skills/write-adr/SKILL.md) for the project's ADR conventions. Architecture review and TDD share [codebase design](c-suite/docs/codebase-design.md). `retro` includes [writing for agents](c-suite/skills/retro/writing-for-agents.md). These guides are read directly so they don't add duplicate commands.

`code-review` uses the project's existing specs or issue tracker. The architecture report works offline. The debugging workflow includes a Bash template for manual steps and can also collect observations in chat.

The four gstack commands are adapted from [Garry Tan's gstack, version 1.113.0.0](https://github.com/garrytan/gstack/tree/2429925b04b27c4a2657480f68c43d623ff4559f) under the [MIT license](c-suite/LICENSE-gstack). They use project tools and report in chat by default. The shared [test guidance](c-suite/docs/test-value.md) draws on [OpenClaw's test audit](https://github.com/openclaw/openclaw/blob/a214e76/.agents/skills/test-audit/SKILL.md) ([MIT](c-suite/LICENSE-openclaw)). `write-skill` draws on [Nico Bailon's skill-diet](https://github.com/nicobailon/skill-diet/tree/5f41df1) ([MIT](c-suite/LICENSE-skill-diet)).

The 24 principles and 15 other skills come from [Lauren Tan's pstack, version 0.15.51](https://github.com/cursor/plugins/tree/8519d086ddfcc39141ee186d63fb30f27e30f4fb/harness/pstack/claude-code), under the [MIT license](c-suite/LICENSE-pstack). The [Claude Code adapter](c-suite/docs/harness/claude-code.md) maps Cursor tools to Claude Code and omits commands outside this selection. `arena` omits the reference to `poteto-mode`. `catch-up` uses `explain-simpler` for plain language.

Some skills have clearer names than their originals. The [source record](c-suite/skills/check-upstream/references/sources.json) maps each upstream name to the local one, so upstream changes still reach the renamed skill. From pstack: `ketchup`, `correct`, `sharpen`, `reframe`, `in-your-own-words`, `how`, `why` and six principles, listed in [Renamed skills in 0.8.0](#renamed-skills-in-080). From Matt Pocock: `wait-what`. From gstack: `qa-only`.

`comment-audit` is copied from the `cia-insomniac-agents` repository (`skills/comment-audit`). `trim-new-comments` and `write-adr` are rewritten from the StoreTracker repository's `comment-pass` and `write-adr` skills, with the project-specific paths, tools and rules removed.
