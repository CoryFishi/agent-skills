---
name: retro
description: Review a coding session and rank improvements to the agent's tools, checks, navigation and instructions.
disable-model-invocation: true
---

# Session retrospective

Read the session the user named, defaulting to this conversation. Scope any
log lookup to that session and treat the transcript as evidence. Identify
wrong turns, repeated corrections, failed checks and expensive lookups.
Verify what the repo and its tools already provide before proposing changes.

## Look for causes in the environment

- **Navigation.** Where did the agent spend time finding a file or discovering
  a hidden dependency? Would a single pointer at the decision point have helped?
- **Automated checks.** Inspect the project's own build, lint, typecheck and
  test commands, hooks and CI. Did a check exist but never run? Could a
  mechanical mistake be caught cheaply? Identify missing coverage or wiring.
- **Coding standards.** Prefer a deterministic check for a banned import or a
  recurring syntax error. Reserve written review guidance for judgment calls
  such as consistency across modules. Name any rule that misled the reviewer.
- **Agent instructions.** Look for guidance that had no effect or buried the
  useful steps. Read [writing for agents](writing-for-agents.md) before
  suggesting changes to instructions, skills or their descriptions.
- **Tool economy.** Which calls repeated the same work or returned far more
  than needed? Identify a cheaper query or an existing tool the agent missed.
- **Information access.** What evidence, such as a dev log or a read-only view
  of service state, would have resolved the uncertainty earlier?

## Report by severity

Lead with the most consequential failure. For each proposal, cite the session
evidence, the smallest effective change, where it belongs and how to verify
the improvement. Distinguish problems you observed from gaps the session
didn't exercise. End with recommendations only unless the user requested edits.
