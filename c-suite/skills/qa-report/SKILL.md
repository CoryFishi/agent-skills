---
name: qa-report
description: Exercise a running app, API, CLI, job, worker or webhook and report reproducible bugs with evidence. Leave code and tests unchanged.
disable-model-invocation: true
---

# Report-only QA

Test what a user or caller can observe. Never fix defects, edit project
files, install dependencies or add tests during this run. Keep evidence
and disposable fixtures outside the checkout. Return the report in chat
unless the user requests a file. Preserve earlier reports and baselines.

## Choose the checks

Use the user's target and scope. Reuse a matching test plan from the
conversation or project. For a branch with no explicit target, map the diff
to changed behavior and nearby flows. If you still can't identify a target,
ask. A CLI or service can be tested directly.

Choose one mode. If the user supplied both flags, clarify which to run.

- By default, cover the selected behaviors and explore risks that emerge.
- With `--quick`, try the main success case and the most consequential
  failure for each selected surface. Label the result a smoke check.
- With `--regression <report>`, replay the earlier steps and inputs in a
  comparable environment. Mark each issue reproduced, resolved or unverified.
  Only mark it resolved when the original reproduction now gives the expected
  result. Missing evidence blocks that comparison. Preserve independent results.

Before probing, record the expected outcome and its source, risk, entry
point, fixture, and when to stop. Check the project's documented commands
and existing verification tools for side effects. Use a local test instance,
synthetic data and an isolated account or sandbox. Confirm the destination
of writes and outbound calls. Skip unsafe checks unless the user specifically
authorized those effects. Never solicit secrets in chat.

## Probe the real interface

| Target | Observe |
|---|---|
| Browser | Walk the flow in a browser. Check keyboard use, layout at relevant widths, loading and error states, and what survives a reload. Capture relevant console or network errors. |
| CLI | Record the exact arguments, working directory, exit status, stdout, stderr and file effects. Try a bad input and check the next valid run. |
| API | Compare status, headers, response body and state read back through the API. Try malformed and unauthorized requests against the fixture. |
| Job, worker or webhook | Compare acknowledgements with durable effects. Exercise duplicate delivery, partial failure and retry in isolation. |

Start with a known input. Record the result before choosing the next
probe. Vary one condition at a time, including boundary values and recovery
from errors. Use the last observation to choose a check that could disprove
your explanation. If the baseline fails, preserve that failure.

Repeat suspected defects from a clean fixture when safe. Narrow each to
the shortest reliable reproduction. Separate intermittent observations
from confirmed defects. If a tool or fixture is missing, mark the affected
checks blocked. A code reading, mock or passing unit suite cannot establish
that the running target works.

Stop at the user's budget or when the selected checks are complete or
blocked. Stop processes you started and clean up only your own test data.
Keep requested evidence, with credentials and personal data redacted.

## Report

Name the target, revision, environment, mode and scope. Lead with confirmed
bugs ordered by user impact. For each, provide preconditions, numbered
steps or exact commands, expected result and source, actual result, evidence
and repeatability. Note a proposed regression check where it would
[catch a distinct failure](../../docs/test-value.md). Leave it unimplemented.

List passed, inconclusive, blocked and untested checks separately, including
any limits on comparison or cleanup. A clean result applies only to what
you exercised.
