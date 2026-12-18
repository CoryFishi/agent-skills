---
name: trim-new-comments
description: Trim the code comments a change adds, cutting the ones that narrate, restate the code, tell its history or name a ticket, and keeping the ones that say why. Use after writing or fixing code and before committing or opening a pull request, when asked for a "comment pass", or when briefing a subagent to do one. Comments only; it never changes code or commits. For every comment in a codebase, not only a change's, use comment-audit.
---

# Trim new comments

Agents write too many comments. This pass removes the ones a reader does not need and leaves the
design record. It touches **only comments the change adds**. Code and older comments stay as they
are.

## Scope

```bash
S="${CLAUDE_SKILL_DIR}/scripts/added-comments"
bash "$S"            # this branch since its merge base with the default branch,
                     # including uncommitted and untracked files
bash "$S" HEAD       # only the uncommitted change
bash "$S" <ref>      # changes since <ref>
bash "$S" --staged   # only what is staged
```

Where `CLAUDE_SKILL_DIR` is not set, use the folder this file is in.

It prints `path:line: text` for each added comment line in code files. It skips generated files
(ones that say so in their first lines), `docs/`, agent
instruction and skill folders, Markdown, lockfiles and minified files. Prose there is
documentation, not code comments, so leave it alone. The list is a starting point:

- It reads line by line and knows the common comment markers only. For a file type it prints
  nothing for, read the diff yourself.
- It shows only the first line of a multi-line `<!-- -->` comment. Open the file to see the rest.
- A `//` or `#` inside a string can show up as a false hit. Ignore it.
- A one-line comment that the change edited counts as added. Judge only the part the change wrote.

When a caller names the exact files or the diff to cover, use that scope instead.

## The rule

Read what the repository's `CLAUDE.md`, `AGENTS.md` and linter say about comments first. They win
over this file. Otherwise: **comments are the design record. Keep a comment to a few lines that
say why, and put the ticket id in the commit, not in the code.**

**Cut** an added comment that:

- **narrates** what the next lines do, step by step: `// Loop over the units and build the map`
- **restates** a name or signature: `/** Gets the site. */` above `getSite()`
- **tells history**, meaning what the code used to do, what was fixed, or that something changed:
  `// Previously this returned null`, `// Fixed: now filters inactive units`
- **names a ticket**, like `#482`, `JIRA-1234` or `Bug 90473`. Drop the id. If the rest of the
  sentence says why, keep the rest. Keep a link that a workaround needs: the issue or ADR that
  says when the workaround goes.
- is a section label that only repeats the code or markup below it, such as `<!-- Results -->`
  above the results grid

**Keep** a comment that says something the code cannot:

- why the code is this way and not the obvious way: `// SQL Server allows 2100 parameters per command`
- an invariant, ordering or constraint a later edit could break: `// must be the last include`
- a non-obvious effect, such as a stub that keeps a test off the code path that sends real email
- a test's reason for existing when the test name does not say it
- doc comments on public members that explain the contract, not just restate the name
- licence headers and tool directives (lint-disable, type-ignore, pragmas)

**Tighten** a why-comment that is right but long: cut it to the sentence that carries the reason.

When you are unsure, keep it. A comment that might be the design record costs less than losing one.

## Rules

- Change comments only. Do not edit code, rename anything, reformat or move lines.
- Do not commit, stage or stash. Leave the working tree for the caller.
- Do not touch comments the change did not add, even bad ones.
- Afterwards, confirm nothing but comments changed (`git diff` shows only comment lines removed or
  shortened), then run the repository's own build, lint and tests for the files you touched. A
  comment edit can break a template, a doc test or a directive.

## Report

Keep it short and grouped by file:

```
<file>: N cut, M tightened, K kept
- Cut: "<comment>" (narrates | restates | history | ticket)
- Tightened: "<before>" -> "<after>"
- Kept: "<comment>" (why it stays, a few words)
Checks: <command> -> <result>. Nothing committed.
```

If nothing needed cutting, say so in one line and list what you kept.

## Briefing a subagent

To delegate, the brief only needs the worktree path, the scope and the path of this file:

> In `<worktree>`, read `<this file>` and run the comment pass on `<this branch | the uncommitted change | these files>`.

This file already covers the cut and keep rules, the no-code and no-commit rule and the checks, so
do not restate them in the brief.
