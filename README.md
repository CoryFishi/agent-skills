# agent-skills

A personal set of agent skills, packaged as a Claude Code plugin named `kit`.

## Install

```
/plugin marketplace add CoryFishi/agent-skills
/plugin install kit@coryfishi-skills
```

Run a skill with `/kit:<name>`. For example, start a design interview with
`/kit:grill-with-docs How should we handle partial refunds?`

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
| `wait-what` | You want the last reply explained again with more context and simpler language. |

**Upgrading from 0.3.x** — Use `wait-what` in place of `bro`, `retro` in place of `reflect`, and `code-review` in place of `interrogate`. The old commands are removed. For a one-off explanation of code, use `how` and `why`. The new `teach` writes files in the current directory unless you choose another workspace.

### Other kit skills

| Skill | Use it when |
|---|---|
| `blast-radius` | You want to know what a change could break outside the diff. |
| `benchmark-checklist` | You measured a speedup or regression and want the number vetted. |
| `create-verification-skill` | A project has no scripted way to launch the app and prove a feature works. |
| `maintain-verification-skill` | That generated skill has drifted from the app. |
| `comment-audit` | You want comments sorted into keep, noise, stale, or workaround, and resolved. Reports by default; edits only with `--fix`. |
| `comment-pass` | You wrote or fixed code and want the comments that change added trimmed before you commit. |
| `write-adr` | A decision was made that later code must follow, and you want it recorded as an ADR. |
| `correct` | You keep correcting agents for the same mistakes in a repo. |
| `how` | You want a walkthrough of how a subsystem works. |
| `why` | You want to know why code was built this way, from commits and PRs. |
| `ketchup` | You want to be caught up on a long chat and see what waits on you. |
| `sharpen` | You want a prompt made deeper before you send it. |
| `reframe` | You cannot name what you are building and want the expert terms. |
| `unslop` | You want AI tells removed from writing. |
| `technical-writing` | You are writing docs, READMEs, PR descriptions, or commit messages. |
| `typescript-best-practices` | You are reading or editing TypeScript. |
| `arena` | You want several parallel attempts at one task, merged into the best result. |
| `in-your-own-words` | You want the agent to restate your goal before it starts. |

The 24 `principle-*` skills are short engineering rules from pstack.

## Origin

The ten commands in the first table are adapted from [Matt Pocock's skills, version 1.3.2](https://github.com/mattpocock/skills/tree/61703f8f71d668e40369940cc95e0d758d02e67b), under the [MIT license](kit/LICENSE-mattpocock). The interview commands share [grilling](kit/docs/grilling.md). `grill-with-docs` includes domain modeling and uses [write-adr](kit/skills/write-adr/SKILL.md) for the project's ADR conventions. Architecture review and TDD share [codebase design](kit/docs/codebase-design.md). `retro` includes [writing for agents](kit/skills/retro/writing-for-agents.md). These guides are read directly so they don't add duplicate commands.

`code-review` uses the project's existing specs or issue tracker. The architecture report works offline. The debugging workflow includes a Bash template for manual steps and can also collect observations in chat.

The other skills and principles, apart from the three below, come from Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack), version 0.15.51, under the [MIT license](kit/LICENSE-pstack). The [Claude Code adapter](kit/docs/harness/claude-code.md) maps Cursor tools to Claude Code and omits commands outside this selection. `arena` omits the reference to `poteto-mode`. `ketchup` uses `wait-what` for plain language.

`comment-audit` is copied from the `cia-insomniac-agents` repository (`skills/comment-audit`). `comment-pass` and `write-adr` are rewritten from the StoreTracker repository's skills of the same names, with the project-specific paths, tools and rules removed.
