# Interview a design in rounds

Start with the user's goal and what they have already decided. Map the remaining
decisions as a tree. A choice about who may cancel an order can change which
permissions and notifications matter.

1. **Find the facts.** Check the code, tests and relevant docs before asking.
   When a lookup needs substantial exploration, use a read-only agent if available.
   Bring the user decisions and contradictions they can resolve.
2. **Ask one round.** Ask every question whose prerequisites are settled. Number
   the questions and give a recommended answer with a reason for each. Phrase
   them so a simple "yes" accepts the recommendation. Hold questions that depend
   on an answer in this round.
3. **Wait for the answers.** A recommendation is still open until the user
   responds. Apply the documentation rules of the command that brought you here.
4. **Rebuild the tree.** Drop branches that no longer apply, carry unanswered
   questions forward and explore choices the answers have unlocked. Repeat.

For example, first ask whether an order can be cancelled one line at a time.
Only if it can, ask how to allocate the shipping refund between those lines.

When every relevant branch is settled, summarize the decisions and ask the user
to confirm the shared understanding. Keep implementation separate from the interview.
