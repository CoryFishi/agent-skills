# agent-skills

A personal set of agent skills, packaged as a Claude Code plugin named `kit`.

## Install

```
/plugin marketplace add CoryFishi/agent-skills
/plugin install kit@coryfishi-skills
```

Every skill runs only when you type it, as `/kit:<name>`.

## Skills

| Skill | Use it when |
|---|---|
| `blast-radius` | You want to know what a change could break outside the diff. |
| `interrogate` | You want adversaries to try to break a change, keeping only proven findings. |
| `benchmark-checklist` | You measured a speedup or regression and want the number vetted. |
| `create-verification-skill` | A project has no scripted way to launch the app and prove a feature works. |
| `maintain-verification-skill` | That generated skill has drifted from the app. |
| `comment-audit` | You want comments sorted into keep, noise, stale, or workaround, and resolved. Reports by default; edits only with `--fix`. |
| `comment-pass` | You wrote or fixed code and want the comments that change added trimmed before you commit. |
| `write-adr` | A decision was made that later code must follow, and you want it recorded as an ADR. |
| `correct` | You keep correcting agents for the same mistakes in a repo. |
| `reflect` | A task finished and you want its lessons turned into skill edits. |
| `how` | You want a walkthrough of how a subsystem works. |
| `why` | You want to know why code was built this way, from commits and PRs. |
| `teach` | You want to understand a change or subsystem, not only a summary. |
| `ketchup` | You want to be caught up on a long chat and see what waits on you. |
| `sharpen` | You want a prompt made deeper before you send it. |
| `reframe` | You cannot name what you are building and want the expert terms. |
| `unslop` | You want AI tells removed from writing. |
| `technical-writing` | You are writing docs, READMEs, PR descriptions, or commit messages. |
| `typescript-best-practices` | You are reading or editing TypeScript. |
| `arena` | You want several parallel attempts at one task, merged into the best result. |
| `bro` | You want the last message restated in plain language. |
| `in-your-own-words` | You want the agent to restate your goal before it starts. |

The 24 `principle-*` skills are short rules that the skills above cite.

## Origin

These skills come from [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, version 0.15.51, under the MIT license in [`kit/LICENSE-pstack`](kit/LICENSE-pstack). They are the Claude Code build of pstack with these changes:

- `kit/skills/arena/SKILL.md` no longer points at the `poteto-mode` skill, which is not included.
- `kit/docs/harness/claude-code.md` drops the rows and sections for `poteto-agent`, `comment-sicko`, `setup-pstack`, and the pstack guide, and names commands `/kit:<name>`.

The skills use Cursor tool names. Each skill tells the agent to read `kit/docs/harness/claude-code.md`, which maps those names to Claude Code.

`comment-audit` is not from pstack. It is copied from the `cia-insomniac-agents` repository (`skills/comment-audit`). `comment-pass` and `write-adr` are rewritten from the StoreTracker repository's skills of the same names, with the project-specific paths, tools and rules removed.
