---
name: tdd
description: Build a feature or fix a bug test-first, one observable behavior and one minimal implementation at a time.
disable-model-invocation: true
---

# Test-driven development

Read the relevant tests, any project glossary and ADRs for the area. Use the
same language as callers of the code.

## Agree on where to test

A **seam** is the public interface through which the test exercises behavior.
For each proposed seam, say what it catches and what it misses. Confirm the
seams with the user before writing tests, reusing any already agreed in the
request. If the interface itself is in question, read [codebase design](../../docs/codebase-design.md).

## Work in vertical slices

1. **Red.** Pick one behavior at an agreed seam. Write one test with a concrete
   input and an expected outcome from the requirement or a worked example.
   Run it. Check that it fails for the missing behavior. A broken fixture or
   import doesn't count.
2. **Green.** Write just enough production code to pass that test. Run it and
   the related tests. If the change broke another behavior, fix that before
   moving on.
3. **Repeat.** Let what you learned inform the next test. Avoid writing the
   entire suite against an imagined implementation. Save refactoring for
   review once the behaviors pass.

## Keep the tests honest

- A test should survive a change to the internals and fail if the behavior
  breaks. Read back through the public interface. See [test examples](tests.md)
  for private call assertions, database lookups and circular expectations.
- Prefer real collaborators. When substituting an external dependency, derive
  its responses and errors from a contract, recorded response or documentation.
  See [when to mock](mocking.md).

Finish by running the relevant suite and reporting which behaviors you verified
and any gaps. Flag design issues separately for [code review](../code-review/SKILL.md).
