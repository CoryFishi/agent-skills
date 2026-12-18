---
name: test-audit
description: Audit existing tests for duplicate coverage, weak assertions and unnecessary test-only code. Report the evidence before any cleanup.
disable-model-invocation: true
---

# Test audit

`/c-suite:test-audit [paths...] [--since <ref>] [--max-candidates N]`

Start read-only. Return a report in chat. Leave the checkout untouched until
the user approves specific changes. Never commit, push or open a PR.

## Shortlist

Use the project's test configuration to locate tests in the requested
paths, defaulting to the repo. With `--since`, verify the ref and restrict
that set to test files changed from the ref to the current checkout,
including relevant untracked tests. An invalid ref or empty selection
is a reason to report and stop. Look outside that set for supporting
evidence about callers and overlapping tests.

Use search or the test runner's discovery mode to flag similar cases,
assertion-free examples, checks against source text, snapshots of export
lists, assertions about private calls, and expected values computed by the
code under test. Include candidates identified in an existing review.
Honor explicit keep markers and record their reasons.

Prioritize likely duplicates and costly maintenance. Limit actionable
recommendations to `--max-candidates` (default 10). If you stop early,
name the areas reviewed and where to resume. Zero candidates is a valid result.

## Prove what would be lost

Read each whole case, including setup, shared assertions and fixtures.
Read the implementation, its public callers, competing tests and relevant
history. Distinguish a documented regression from a plausible one.
Use [test value](../../docs/test-value.md) to compare cases.

- Similar steps may cover different inputs, permissions, platforms or
  failure paths. Check for a counterexample where one passes and the other
  fails. Preserve distinct regressions and independent contract checks.
- Keep observable effects such as a single debit on retry, even when
  asserted as a call count. Source checks can enforce package boundaries
  or machine-readable output. Explain why the check is or isn't meaningful.
- If useful, run the smallest relevant suite against a known good baseline
  and a deliberately broken behavior in a disposable copy. Record which
  tests fail and why. Never mutate the live checkout to test a theory.

## Report by owning module

For each candidate, cite its file and test name, protected behavior, plausible
failure, evidence from history and caller searches, and the exact check
that would still catch the failure. Include any code the test alone appears
to require and the validation command. Distinguish actual results from
proposed checks. If a fact is missing, say so and withhold retirement.

| Verdict | Evidence needed |
|---|---|
| Retain | A distinct contract, a known regression or uncertainty about what would be lost. |
| Rewrite | Useful behavior with an assertion that misses the defect or breaks on a harmless refactor. Name a better observation. |
| Extend | A distinct case fits an existing test or fixture. State which input and assertion must survive. |
| Retire | A named surviving check covers the same failure, or the protected behavior is demonstrably obsolete. |

Explain which flagged tests should stay. Group proposed edits into batches
the user can approve separately. For each batch, separate the impact on
tests and production code. If the suite cannot run, report discovery only
and explain the blocker.

## After explicit approval

Apply only the approved batch. For a rewrite or consolidation, prove the
replacement catches the regression before dropping the original. Treat
removing production helpers as a separate change requiring explicit scope.
Check exports, dynamic use, builds and consumers. Keep public entry points.
Require a successful build, type check or dead-code check with the helper
removed in a disposable copy before removing it in the checkout.

Run the owner and neighboring suites and inspect the final diff, including
`git diff --check` in Git repos. Report actual results, remaining risks
and the changes to test and production files separately.
