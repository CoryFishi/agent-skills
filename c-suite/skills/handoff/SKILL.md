---
name: handoff
description: Save a short handoff document so a fresh agent can continue the current work.
argument-hint: "What will the next session focus on?"
disable-model-invocation: true
---

Write a Markdown handoff for an agent with no chat history. Tailor it to the
next session's focus if the user supplied one. Save it under a unique name in
the OS temporary directory (`%TEMP%` on Windows, `$TMPDIR` or `/tmp` elsewhere).
Give the user the absolute path.

- Start with the date, time and time zone. Tell the next agent to recheck
  changing state such as the branch, open issues and PRs before acting.
- State the goal, constraints, decisions, work completed, checks run, unresolved
  problems and the next concrete step. Point to existing specs, commits, diffs
  and ADRs by path or URL instead of copying them.
- Include a **Suggested skills** section with the relevant commands and when to
  use them. Use `/c-suite:<name>` for commands from this plugin.

Redact secrets, credentials and personal information before saving. Leave the
project files untouched.
