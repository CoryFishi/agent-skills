---
name: write-skill
description: Create, improve or trim an agent skill. Check its instructions against the actual tools and verify the change with a realistic task.
disable-model-invocation: true
---

# Write a skill

## Find the source and the problem

Start with a request the skill should handle, the observable outcome and
a nearby request it should leave alone. For a correction, reproduce the
miss or use the user's example. Identify what the agent could see at the
point it went wrong.

Locate the editable source. Check the host's conventions, adjacent skills,
callers, linked files and any generation instructions. Edit the template
when the installed file is generated, then use the project's generator.
Leave managed installation caches alone. If the source is unclear, resolve
the destination with the user. Measure the entry file and its supporting
material separately in bytes before editing. A new file starts at zero.

## Make the smallest useful change

1. Check the underlying command. Could clearer help, a default, a test or
   an error message prevent the mistake for every caller? Fix that layer
   when in scope. Otherwise report the tool issue and keep the skill
   accurate for the version users can run.
2. Check whether an existing skill already serves this task. Revise the
   instruction that led to the miss. Create a new command for a distinct
   job. Keep each rule in one place.
3. Choose where the information is needed. Read [writing for agents](../retro/writing-for-agents.md)
   if a reference was missed or a command is hard to discover.

| Location | What belongs there |
|---|---|
| Description | The user's task, when it applies and the outcome. Distinguish nearby commands. |
| `SKILL.md` | Common steps in order, necessary decisions, limits on effects and a verifiable finish. |
| Linked guide | A less common branch. Say exactly when to read it at the decision point. |
| Tool | Flags and examples in help, validation in code, recovery in errors and repeatable checks in tests. |

For a new skill, follow the target project's layout and invocation policy.
When contributing to C-Suite itself, add `c-suite/skills/<name>/SKILL.md`. Match
the YAML `name` to the directory, give it a `description` and set
`disable-model-invocation: true` for a manual command. Update the command
list and [source record](../check-upstream/references/sources.json). List
original skills under `local` and imported ones under their source. Check
the inventory with `node c-suite/skills/check-upstream/scripts/check.mjs --offline`.

When trimming, trace a typical run. Cut repetition, stale details and
instructions the tools already enforce. Preserve the few choices that
affect the result, especially before writes, external sends or paid actions.
Use an example only if it resolves a real ambiguity.

## Verify

- Check frontmatter, discovery, relative links and examples in the packaged
  layout. Compare taught flags and paths with the actual tool or its help.
  Run relevant project validators and tests.
- Replay the original request in an isolated fixture. Use a dry run or
  test double for live writes, outbound sends or paid actions. Check the
  actual output and side effects. Try the nearby request too.
  For a manual command, check explicit invocation and that it stays manual.
- Compare entry and supporting byte counts before and after. Explain any
  growth in terms of the behavior it protects. Report what changed, what
  you observed and any remaining untested cases.
