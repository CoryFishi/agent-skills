# Architecture report

Build one HTML file that works offline. Use inline CSS and SVG, system fonts
and real text. Escape names and code excerpts as text. Keep the diagrams legible
in a narrow window and when printed.

## Structure

Start with the project, scope, date and a compact legend. Give each candidate
an `<article>` with a stable anchor so the final recommendation can link to it.

1. Name the refactor in the heading. Label it **Strong**, **Worth exploring**
   or **Speculative**, and name the dependency category from [Deepening](DEEPENING.md).
2. List the affected file paths. Use the project's words for domain concepts.
3. Pair a **Before** diagram with an **After** diagram. Keep the same caller
   names, direction and scale across the pair. Label any proposed modules.
4. Explain the problem and the proposed change in a sentence each. Name what
   the caller would no longer need to know, where a future change would land
   and what a test could observe. Flag an ADR conflict next to the candidate.

End with the strongest recommendation, the reason to start there and a link
back to its diagram. If there are no candidates, summarize the evidence instead.

## Pick a diagram that shows the problem

- **Call graph.** Show multiple callers coordinating the same operations
  before the change, then a single call into a deeper module. Label the edges
  that expose an implementation detail.
- **Cross-section.** Stack the thin layers a request traverses. On the right,
  show which responsibilities one module absorbs and where its seam sits.
- **Interface and implementation.** Use a narrow labeled band for the interface
  and a larger area for the behavior behind it. Show which obligations move
  from the caller into the module.

Use solid outlines for modules, a dashed line for a seam and a thick outline
for a deep module. Mark leakage with a labeled arrow as well as color. Give
each diagram a short text equivalent. Stack the pair on small screens.
