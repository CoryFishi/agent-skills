---
name: write-adr
description: Record an architecture decision as a short ADR in the repository's own ADR folder and style, and put the rule where the next change will see it. Use when a decision is made that later code must follow (a pattern, a contract, a "never do X"), when asked to write, propose, record, supersede or update an ADR, or when a change settles a design question a future reader would otherwise reopen.
---

# Write an ADR

An ADR is short. It states a rule later code must follow, why, and what breaks without it.

## Find the house style first

Look for existing ADRs: `docs/adr/`, `docs/decisions/`, `adr/`, or whatever the repository's
`CLAUDE.md`, `AGENTS.md` or README names. If there are some, read two or three, and follow their
folder, numbering, file names, front matter and headings. They win over the template below.

If there are none, use `docs/adr/` and the format in this file, and say in your reply that this
starts the repository's ADR folder.

## Does this need one?

Write one when a future change could reasonably undo the decision and the reason is not visible in
the code: a wire contract, a pattern every page or endpoint follows, a choice between two sound
options. Don't write one for a bug fix, a one-file convention a comment can carry, or a decision
the agent instruction file already records with enough reason. If the decision contradicts an
existing ADR, this is a superseding ADR (below), not a second rule beside the first.

## 1. Number and name it

```bash
ls docs/adr | tail -1
```

Take the next four-digit number. The file name is the number and the title in lowercase words
with hyphens: `0007-reports-export-in-the-browser.md`.

The title is the rule as a sentence, present tense, with the area first: *Repositories are
stateless singletons*, *Dialogs use the shared modal*, *Report scoping takes the user from the
token*. Not "Use X" and not a question.

## 2. Write it

```markdown
---
status: proposed
---

# <The rule as a sentence>

<One paragraph: what was true before, what goes wrong with it, and the decision. Name the files
that carry the rule today.>

<For a rule with several parts, a numbered list, each item starting with the rule in bold.>

Why:

- **<The choice>.** <The reason, and the option it beat.>

Exceptions:

- **<Case>** <what it does instead, and why>.

## Consequences

- <What a later change must do because of this, and what you see when someone breaks it.>
- <What is still open and not settled here.>

Source: <pull request, issue, discovery note or design doc>, decided with <who> on <yyyy-mm-dd>.
```

- `status` is `proposed` until the person who owns the decision agrees, then `accepted`. Write
  `accepted` only when the user says it was decided.
- Plain sentences, no hedging. Cite code by path, not by line, since ADRs outlive line numbers.
- Leave out *Why:* or *Exceptions:* when there is nothing to put there. Never leave out
  *Consequences* or *Source*.
- An ADR for a workaround records a bounded exception: the outside cause with a link or version,
  the files it covers, the correct behaviour new code follows, and a removal condition a person
  can check.

## 3. Put the rule where it is enforced

An ADR nobody reads at the moment of the change does nothing. Prefer a check: if a type, test or
lint can enforce the rule, add it or name it in *Consequences*, with any list a new case must be
added to.

Then add one line to the agent instruction file that covers each area the rule binds (`CLAUDE.md`
or `AGENTS.md`, at the root or in the area's folder): the rule in bold, what you see when it
breaks, and a relative link to the ADR.

```markdown
- **<The rule.>** <What breaks, as the user or developer sees it.> [ADR-00NN](docs/adr/00NN-<slug>.md)
```

If the repository has no agent instruction file, say so and ask before creating one.

## Superseding an ADR

Write the new ADR normally, with `Supersedes ADR-00NN.` as the first line of the body. Then edit
the old one: set `status: superseded by ADR-00NN` and change nothing else in it. Update every
instruction-file line and code comment that links the old number (`git grep -n "00NN-"`).

## Commit

The ADR, its instruction-file lines and any code it describes go in the same change as the work
that made the decision, when there is one. Commit, push and open a pull request only if asked.
