<p align="center">
  <img src="assets/logo.svg" alt="C-Suite" width="128" height="128">
</p>

<h1 align="center">C-Suite</h1>

<p align="center">
  57 skills for coding agents, from the first design question to the final code review.
</p>

<p align="center">
  <a href="#install">Install</a> &middot;
  <a href="#skills">Skills</a> &middot;
  <a href="#credits">Credits</a> &middot;
  <a href="https://github.com/CoryFishi/agent-skills/releases">Releases</a>
</p>

## Install

### Claude Code

Run both commands in Claude Code to install the full collection.

```text
/plugin marketplace add CoryFishi/agent-skills
/plugin install c-suite@coryfishi-skills
```

Try `/c-suite:grill-me Should we cache this endpoint?`

### Codex, Gemini CLI, Cursor and other agents

With Node.js 18 or newer, clone the repository or unpack the source ZIP from [Releases](https://github.com/CoryFishi/agent-skills/releases).

```sh
git clone https://github.com/CoryFishi/agent-skills.git
cd agent-skills
```

Run one command from the repository root, then restart your agent.

| Agent | Install all skills |
| --- | --- |
| Codex, OpenCode or a shared install with Gemini CLI | `node c-suite/scripts/install.mjs agents` |
| Gemini CLI only | `node c-suite/scripts/install.mjs gemini` |
| Cursor | `node c-suite/scripts/install.mjs cursor` |
| GitHub Copilot CLI | `node c-suite/scripts/install.mjs --dir ~/.copilot/skills` |
| Other agents | `node c-suite/scripts/install.mjs --dir <skills-folder>` |

Try `$grill-me Should we cache this endpoint?` in Codex or `/grill-me` in Cursor. Gemini CLI also reads the shared folder, so choose just one install for Gemini.

To update, pull the latest changes or unpack a newer release and rerun your command. Add `--dry-run` to preview changes or `--uninstall` to remove the installed skills.

## Skills

[Design](#design) &middot; [Development](#development) &middot; [Testing and review](#testing-and-review) &middot; [Writing and learning](#writing-and-learning) &middot; [Agent workflows](#agent-workflows) &middot; [Principles](#principles)

### Design

| Skill | What it does |
| --- | --- |
| [`grill-me`](c-suite/skills/grill-me/SKILL.md) | Work through a design one question at a time in chat. |
| [`grill-with-docs`](c-suite/skills/grill-with-docs/SKILL.md) | Interview you about a design and record agreed terms and decisions in the repo. |
| [`find-expert-terms`](c-suite/skills/find-expert-terms/SKILL.md) | Find the vocabulary specialists use for the problem you're solving. |
| [`plan-eng-review`](c-suite/skills/plan-eng-review/SKILL.md) | Check a plan for failure modes, data flow, performance and test coverage. |
| [`improve-codebase-architecture`](c-suite/skills/improve-codebase-architecture/SKILL.md) | Map where simpler interfaces could hide complexity and discuss the tradeoffs. |
| [`write-adr`](c-suite/skills/write-adr/SKILL.md) | Capture an architecture decision in the project's own ADR format. |

### Development

| Skill | What it does |
| --- | --- |
| [`arena`](c-suite/skills/arena/SKILL.md) | Try several solutions and combine the strongest parts. |
| [`tdd`](c-suite/skills/tdd/SKILL.md) | Build one behavior at a time, starting with a failing test. |
| [`diagnosing-bugs`](c-suite/skills/diagnosing-bugs/SKILL.md) | Reproduce a bug or slowdown, test competing explanations and verify the fix. |
| [`typescript-best-practices`](c-suite/skills/typescript-best-practices/SKILL.md) | Apply TypeScript conventions when reading or changing code. |
| [`explain-code`](c-suite/skills/explain-code/SKILL.md) | Walk through a subsystem and show where each responsibility lives. |
| [`explain-decision`](c-suite/skills/explain-decision/SKILL.md) | Trace a design choice back to commits and pull requests. |

### Testing and review

| Skill | What it does |
| --- | --- |
| [`code-review`](c-suite/skills/code-review/SKILL.md) | Check a change against both project conventions and the original requirements. |
| [`blast-radius`](c-suite/skills/blast-radius/SKILL.md) | Trace what a change could break beyond the edited files. |
| [`benchmark-checklist`](c-suite/skills/benchmark-checklist/SKILL.md) | Check whether a performance measurement is relevant and repeatable. |
| [`qa-report`](c-suite/skills/qa-report/SKILL.md) | Exercise a running system and report reproducible bugs without editing code. |
| [`test-audit`](c-suite/skills/test-audit/SKILL.md) | Find duplicate coverage, weak assertions and unnecessary test helpers. |
| [`create-verification-skill`](c-suite/skills/create-verification-skill/SKILL.md) | Write a project skill that runs the app and checks a real user flow. |
| [`maintain-verification-skill`](c-suite/skills/maintain-verification-skill/SKILL.md) | Update a verification skill when the app changes. |
| [`comment-audit`](c-suite/skills/comment-audit/SKILL.md) | Classify existing comments and report stale or noisy ones. Use `--fix` to edit. |
| [`trim-new-comments`](c-suite/skills/trim-new-comments/SKILL.md) | Trim redundant comments introduced by the current change. |

### Writing and learning

| Skill | What it does |
| --- | --- |
| [`deepen-prompt`](c-suite/skills/deepen-prompt/SKILL.md) | Sharpen a prompt while keeping its scope intact. |
| [`technical-writing`](c-suite/skills/technical-writing/SKILL.md) | Draft or edit docs, READMEs, pull request descriptions and commit messages. |
| [`unslop`](c-suite/skills/unslop/SKILL.md) | Remove generic AI phrasing from prose. |
| [`explain-simpler`](c-suite/skills/explain-simpler/SKILL.md) | Rephrase the last answer in plain language and fill in missing context. |
| [`teach`](c-suite/skills/teach/SKILL.md) | Build interactive lessons and track learning progress across sessions. |

### Agent workflows

| Skill | What it does |
| --- | --- |
| [`restate-goal`](c-suite/skills/restate-goal/SKILL.md) | Have the agent explain its understanding of the task before starting. |
| [`catch-up`](c-suite/skills/catch-up/SKILL.md) | Summarize what changed in a long conversation and what needs your input. |
| [`handoff`](c-suite/skills/handoff/SKILL.md) | Save a brief so another agent can resume the work. |
| [`retro`](c-suite/skills/retro/SKILL.md) | Review a session and rank improvements to tools, checks and instructions. |
| [`stop-repeat-mistakes`](c-suite/skills/stop-repeat-mistakes/SKILL.md) | Turn recurring corrections into durable safeguards in the repo. |
| [`write-skill`](c-suite/skills/write-skill/SKILL.md) | Create or trim a skill and test its instructions on a realistic task. |
| [`check-upstream`](c-suite/skills/check-upstream/SKILL.md) | Compare imported skills with their sources and bring in selected changes. |

### Principles

| Skill | What it does |
| --- | --- |
| [`principle-attack-the-premise`](c-suite/skills/principle-attack-the-premise/SKILL.md) | Test the assumption shared by several failed fixes. |
| [`principle-build-the-tool`](c-suite/skills/principle-build-the-tool/SKILL.md) | Build a reusable tool to perform or verify complex work. |
| [`principle-converge-on-the-target`](c-suite/skills/principle-converge-on-the-target/SKILL.md) | Work toward the intended architecture in explicit phases. |
| [`principle-data-structures-first`](c-suite/skills/principle-data-structures-first/SKILL.md) | Choose the core data structures before writing the logic. |
| [`principle-encode-lessons-in-structure`](c-suite/skills/principle-encode-lessons-in-structure/SKILL.md) | Turn repeated instructions into constraints the code enforces. |
| [`principle-experience-first`](c-suite/skills/principle-experience-first/SKILL.md) | Prioritize the user's experience when making product tradeoffs. |
| [`principle-explain-the-number`](c-suite/skills/principle-explain-the-number/SKILL.md) | Explain what caused a measured result before relying on it. |
| [`principle-fix-root-causes`](c-suite/skills/principle-fix-root-causes/SKILL.md) | Trace a symptom to the first point of failure and fix it there. |
| [`principle-guard-the-context-window`](c-suite/skills/principle-guard-the-context-window/SKILL.md) | Keep large outputs and repeated reads from crowding out useful context. |
| [`principle-make-operations-idempotent`](c-suite/skills/principle-make-operations-idempotent/SKILL.md) | Make retries safe after interruptions or partial failures. |
| [`principle-migrate-callers-then-delete-legacy-apis`](c-suite/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | Move callers to the new API and remove the old one. |
| [`principle-minimize-reader-load`](c-suite/skills/principle-minimize-reader-load/SKILL.md) | Reduce how much code a reader must follow to understand a change. |
| [`principle-model-the-domain`](c-suite/skills/principle-model-the-domain/SKILL.md) | Represent domain concepts and valid states directly in code. |
| [`principle-never-block-on-the-human`](c-suite/skills/principle-never-block-on-the-human/SKILL.md) | Keep moving on reversible decisions the agent can make. |
| [`principle-prototype-alternatives`](c-suite/skills/principle-prototype-alternatives/SKILL.md) | Build competing prototypes before choosing an unfamiliar design. |
| [`principle-prove-it-works`](c-suite/skills/principle-prove-it-works/SKILL.md) | Verify the result against the actual feature or artifact. |
| [`principle-redesign-from-first-principles`](c-suite/skills/principle-redesign-from-first-principles/SKILL.md) | Reconsider the design with the new requirement included from the start. |
| [`principle-separate-before-serializing-shared-state`](c-suite/skills/principle-separate-before-serializing-shared-state/SKILL.md) | Give concurrent workers independent state where possible. |
| [`principle-sequence-verifiable-units`](c-suite/skills/principle-sequence-verifiable-units/SKILL.md) | Split large changes into steps that can each be checked. |
| [`principle-smallest-change`](c-suite/skills/principle-smallest-change/SKILL.md) | Solve the problem with the smallest sufficient change. |
| [`principle-subtract-before-you-add`](c-suite/skills/principle-subtract-before-you-add/SKILL.md) | Remove obsolete code before adding new behavior. |
| [`principle-test-behavior-not-implementation`](c-suite/skills/principle-test-behavior-not-implementation/SKILL.md) | Assert results that callers can observe. |
| [`principle-type-system-discipline`](c-suite/skills/principle-type-system-discipline/SKILL.md) | Use precise types to prevent invalid inputs and states. |
| [`principle-validate-at-boundaries`](c-suite/skills/principle-validate-at-boundaries/SKILL.md) | Check external data where it enters the system. |

## Credits

- [Matt Pocock's skills](https://github.com/mattpocock/skills) contributed `grill-me`, `grill-with-docs`, `tdd`, `diagnosing-bugs`, `improve-codebase-architecture`, `code-review`, `handoff`, `retro`, `teach` and `explain-simpler`. [License](c-suite/LICENSE-mattpocock)
- [Garry Tan's gstack](https://github.com/garrytan/gstack) contributed `plan-eng-review`, `qa-report`, `test-audit` and `write-skill`. [License](c-suite/LICENSE-gstack)
- [Lauren Tan's pstack](https://github.com/cursor/plugins/tree/8519d086ddfcc39141ee186d63fb30f27e30f4fb/harness/pstack/claude-code) contributed all 24 principles plus `arena`, `benchmark-checklist`, `blast-radius`, `catch-up`, `create-verification-skill`, `deepen-prompt`, `explain-code`, `explain-decision`, `find-expert-terms`, `maintain-verification-skill`, `restate-goal`, `stop-repeat-mistakes`, `technical-writing`, `typescript-best-practices` and `unslop`. [License](c-suite/LICENSE-pstack)
- `comment-audit` comes from `cia-insomniac-agents`. `trim-new-comments` and `write-adr` come from StoreTracker. CoryFishi maintains `check-upstream` here.

The testing guidance also draws on [OpenClaw](https://github.com/openclaw/openclaw/blob/a214e76/.agents/skills/test-audit/SKILL.md) ([license](c-suite/LICENSE-openclaw)). `write-skill` draws on [Nico Bailon's skill-diet](https://github.com/nicobailon/skill-diet) ([license](c-suite/LICENSE-skill-diet)). The [source record](c-suite/skills/check-upstream/references/sources.json) tracks the revisions used.
