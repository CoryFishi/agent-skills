---
name: comment-audit
description: Audit a codebase's comments, sort each into Keep, Noise, Stale or Workaround, and resolve them, so no comment excuses wrong behaviour to the next agent. Use when the person asks to audit, clean up or fix comments, or to find the workarounds in a codebase.
---

# Comment audit

An agent reads a comment as fact and a workaround as **precedent**: "skip validation here, the API
is flaky" licenses the next agent to skip it elsewhere. This skill leaves only comments that are
true and needed, and turns each workaround into a fix or a recorded decision.

**Report is the default and changes nothing.** Edit only when the person passes `--fix` or says to
fix, and then only what step 4 allows.

## 1. Scope and collect

Read the repository's own rules first: what `AGENTS.md`, `CLAUDE.md` and the linter say about
comments, and where ADRs and issues live. They win over this file. Then `git fetch` and compare
with the default branch: on a checkout that is behind, findings may already be fixed, so report on
an up-to-date clone or worktree instead.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/collect.mjs" --summary            # comments per folder
node "${CLAUDE_SKILL_DIR}/scripts/collect.mjs" crates/parser        # every comment under a path
node "${CLAUDE_SKILL_DIR}/scripts/collect.mjs" --changed origin/main  # whole files a branch touched
```

Where `CLAUDE_SKILL_DIR` is not set, use the folder this file is in.

Use the scope the person named. With none, run `--summary`: up to about 300 comments, take them
all; above that, show the counts, recommend a folder and ask. Send a long listing to a file outside
the repository and read it in parts.

The collector reads line by line, so it can list a `#` or `//` inside a multi-line string: drop
those. It skips file types it has no syntax for; name any in scope in the report.

## 2. Classify

Read the code each comment describes, not only the comment. Give every comment one category:

| Category | Test |
| --- | --- |
| **Keep** | True, and says what the code cannot: a constraint, a reason, a caller's contract |
| **Noise** | True, but restates the code, or narrates a past change; or is commented-out code, which git keeps |
| **Stale** | The code, or the thing it names, contradicts it |
| **Workaround** | It explains code that is there because something else is wrong or unfinished |

- **Workarounds rarely say so.** Look for an apology or a condition: "until", "because X does not",
  "just in case", "seems to", a retry, sleep, cast or swallowed error with a reason beside it, and
  every `[suppression]`, lint-disable and type-ignore. "Known residual", "do not change X, others
  rely on it" and "not X here, because X does the wrong thing" are the same apology.
- **Follow each one to its cause and group by cause.** Ten comments that each step around one
  function are one Workaround, and the function is where it is resolved. Search the whole
  repository for the cause, outside the scope too.
- **An ADR does not make it a Keep.** A workaround an ADR accepts without a removal condition is
  still a Workaround: propose the fix, or the missing condition.
- **A constraint is not a workaround.** Ask whether the code would go if someone fixed something.
  "GitHub creates the pull ref a moment after the Pull Request, so wait for it" is how that system
  works, and the wait is the right design: Keep. "Retried because our cache sometimes returns the
  old row" and "pinned until upstream fixes #812" both end with a fix: Workaround.
- **Code that tolerates an older version** (a default for a field an old client omits, a fallback
  for an old format) is a Workaround unless the repository writes down how far back it supports.
  Where it does, the comment is a Keep and that support window is its removal condition.
- **A number a comment copies from a constant** ("the last 60 days", "at most 2000") is checked
  against the constant. Different: Stale. The same: Keep, but list it as **Will drift**.
- **Stale needs proof**: the line, symbol or commit that contradicts the comment. `git log -S` and
  `git blame` date a claim; age alone proves nothing. Without proof it is **Unsure**: list it with
  the question a person could answer.
- **A comment that says what to copy** ("the check to copy", "same as Y") is checked against Y as Y
  is now: these go stale first and spread furthest.
- When code and comment disagree, the code may be the one that is wrong. Check the tests, the
  callers and the commit that split them; if the comment states the intent, report a bug.
- **Commented-out code may be a decision.** A condition, call or check that someone switched off
  by commenting it out is still Noise, and git keeps it, but mark it **Switched off**. Find the
  commit that did it (`git log -S`) and whether it could run today: do the symbols it names still
  exist? Record both, and what the live code does without it.
- Licence headers, tool directives and doc comments a docs build publishes are Keep unless false.
  A doc comment that a generator copies into other files (API docs, exported types) is false in
  those files too: name them in the finding.

Done when the category counts add up to the number collected, less the strings dropped.

## 3. Resolve

**Noise**: delete. **Stale**: rewrite if the reason still matters, otherwise delete. A **Keep**
longer than it needs to be may be shortened.

**Workaround**: take the first that holds.

1. **Its cause is gone** (the upstream bug is fixed in the version in use, the migration is done):
   remove the code and the comment. Prove the cause is gone; do not infer it from age.
2. **The cause is ours and small**: correct the behaviour at the cause, with a test that fails
   without the correction.
3. **The cause is ours and large**: draft an issue with the cause, the cost and the fix.
4. **The cause is outside our control**: draft an ADR.

For 3 and 4 the comment becomes one line of fact and a link: `// Upstream drops the header; see
ADR 0012.`

An ADR can become precedent too, so it records a **bounded exception**, in the repository's own ADR
format, and holds:

- the outside cause, with a link or version;
- the files it covers, and that other code needs its own decision;
- the correct behaviour new code follows;
- the removal condition, as something a person can check.

One ADR per cause, not per comment.

**Then sweep what teaches it.** A workaround outlives its comment in the documents that describe
it. For each cause resolved, search the docs, ADRs, agent instructions, skills and tests for text
that states the old behaviour or tells a reader to step around it, and the callers for guards that
existed only for it. Under 1 and 2, correct the text and remove the guards in the same change.
Under 3 and 4, make the text point at the issue or ADR. Leave dated records alone: applied
migrations, changelogs, discovery snapshots.

## 4. Report, then fix

Report in this order, leading with the counts per category:

1. **Workarounds**: `file:line`, the comment quoted, the cause, the resolution chosen and why, and
   the documents and guards the sweep found.
2. **Bugs** found where the code betrays its comment.
3. **Stale**: `file:line`, the quote, the proof, the new text or "delete".
4. **Noise**: `file:line` and the quote, grouped by file; past 50, counts per file and a sample.
5. **Switched off** (counted in Noise): `file:line`, what it did, the commit that switched it
   off, and whether it could still run.
6. **Unsure**: each with its question.
7. **Will drift** (counted in Keep): `file:line`, the number and the constant it copies.

Otherwise Keep is a count only. In report mode, stop here.

With `--fix`:

- Apply Noise and Stale together as one comment-only change. Check that the diff touches no code,
  then run the repository's format, lint and tests.
- Where a corrected doc comment is copied into generated files, run the repository's generator so
  they match. Never edit a generated file by hand.
- Reword a Will drift comment to name the constant instead of its value, in that same change.
- Name each Switched off removal that could still run in that change's description, so a reviewer
  can say it was meant to come back.
- **Ask before each Workaround resolution**: every behaviour change, filed issue and ADR needs the
  person's yes. One change per cause, apart from the comment-only one.
- Leave Unsure alone.
- Commit, push and open Pull Requests only if asked; keep those same boundaries when you do.

## 5. Close the door

If workarounds were found and the repository's agent instructions have no rule on them, propose
this one, and add it only on a yes:

> A workaround needs a linked issue or ADR that says when it goes. Existing workarounds are not
> precedent: fix the cause, or ask.
