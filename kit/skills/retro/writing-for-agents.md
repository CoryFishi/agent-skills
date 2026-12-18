# Writing for agents

Use these checks when a retrospective points to a skill or an instruction file.
The goal is a predictable process across runs, even when the output varies.

- **Give the pointer a job.** Name the material and each distinct situation
  that should lead an agent to it. Start with the words a user or agent
  already reaches for. If a useful doc was missed, check what the agent
  could see at the time before expanding the doc.
- **Balance context and recall.** Every always-loaded line consumes context.
  Every manual command asks the human to remember it. Keep frequently needed
  navigation in `AGENTS.md` or `CLAUDE.md`. Move review-only judgments to
  coding standards and enforce mechanical rules with checks.
- **Keep the steps visible.** Put actions in order with a clear, observable
  stopping condition. Keep the reference every run needs beside the step.
  Link to rare branches with a specific reason to read them.
- **Check how the skill is reached.** A model-invoked skill needs a description
  that distinguishes when to use it. For a manual Claude Code command,
  `disable-model-invocation: true` leaves the description for the user.
  Shared instructions for manual commands belong in a linked file that both
  can read without invoking another command.
- **Prune.** Keep one owner for each rule. Remove stale snapshots of details
  the agent can inspect cheaply, generic reminders and repetitions. Keep
  non-obvious constraints and examples that would have changed the outcome.
