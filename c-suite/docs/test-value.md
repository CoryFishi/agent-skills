# What would make this test fail?

For each proposed test or suspected duplicate, answer four questions.

1. What promise does a caller rely on? Get the expected result from a
   requirement, an independent example or a known regression.
2. What plausible change would break that promise and turn the test red?
3. Which existing test comes closest? Identify the case it misses. A new
   row in that test may cover the gap.
4. Can the test use the same interface as a real caller? Avoid adding a
   production export, switch or wrapper solely to reach an internal step.

For example, a worker accepts the same delivery twice. A test that checks
both responses succeed can still pass if the worker sends two receipts.
Count receipts at the outgoing mail interface. Counting private calls to
`prepareMessage` would tie the test to one implementation.

Keep exact strings when another program reads them, such as CLI flags,
protocol tokens or a required field in a skill. An assertion on a whole
paragraph of instructions needs evidence that the wording itself matters.
For more examples of circular expectations and private state, see
[TDD test examples](../skills/tdd/tests.md).
