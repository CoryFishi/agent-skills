---
name: plan-eng-review
description: Review an implementation plan before coding. Check architecture, failure recovery, test coverage and performance, then recommend what to change.
disable-model-invocation: true
---

# Engineering plan review

Review the plan in chat. Leave the implementation, tests and plan file
alone unless the user asks for edits.

## Establish scope

Use the named plan, pasted draft, path or explicitly requested branch diff.
Otherwise use the single active plan from this conversation. If the target
is missing or ambiguous, ask which one to review before exploring the repo.

State the target, the outcome a user should observe and the constraints
that must hold. Read the relevant requirements, decisions, callers and
tests. Trace what the system already does. Cite a file and symbol for each
reuse opportunity. Label assumptions where the implementation is unavailable.

Challenge the scope first. What is the smallest change that delivers the
outcome? Which work can wait, and what would deferring it cost? Keep the
user's requirements intact. If a choice changes the outcome, explain the
tradeoff, recommend an option and ask before building on that choice.
Continue with independent checks.

## Walk through the change

1. **Architecture.** Sketch one request or event from entry to observable
   result. Mark who owns each write, where access is checked, and when a
   caller can see success. For a new module or service, compare the proposal
   with a different placement of state or responsibility. Which interface
   lets callers know less and still recover from errors?
2. **Code and failure modes.** Match the proposed calls to real signatures,
   data constraints and error handling. Flag duplicated policy or conflicting
   writers. For each new path, walk through a realistic failure, the state
   left behind, how to detect it and how to recover. For example, what if
   a write succeeds, the reply is lost and the caller retries? For persistent
   changes, check compatibility during rollout and rollback.
3. **Tests.** Map each changed behavior to the strongest existing check.
   Use [test value](../../docs/test-value.md) to decide what to add or
   extend. Plan cases for success, denied or invalid input, and the failures
   above where relevant. For races, specify the order of events and the
   invariant after retry or restart. For model output, include a representative
   input and an observable grading criterion.
4. **Performance.** Estimate how work grows with data size and concurrency.
   Check queries inside loops, fan-out, resource limits and repeated work on
   retries. Where the cost is unknown, name the measurement that would
   settle it and the workload to use.

## Return a decision and a test plan

Lead with readiness and the highest-impact issue. For each finding give
the plan step, evidence, consequence and smallest useful revision. Separate
blockers from optional improvements. If the plan holds up, say which risks
you checked and what you couldn't verify.

Include the flow sketch, what to reuse, what to defer and the order of
the remaining work. Give the implementer a compact test plan with one row
per distinct risk.

| Behavior and input | Expected result | Existing coverage or gap | Where and how to verify |
|---|---|---|---|
| Retry after a lost reply | One durable write and the same result | Success test covers one request | Simulate response loss at the API, retry with the same key and read back the record |

Use real project examples in the report. Mark any checks that can be replayed
on the running system with `/c-suite:qa-report`. Keep unresolved decisions and
their consequences visible. A recommendation is still open until accepted.
