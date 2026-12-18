---
name: improve-codebase-architecture
description: Find shallow modules worth deepening, show before-and-after diagrams in an HTML report, and explore the user's pick.
disable-model-invocation: true
---

# Improve codebase architecture

Read [codebase design](../../docs/codebase-design.md) for the vocabulary and
deletion test. Look for opportunities to hide more behavior behind a smaller
interface. Keep the survey read-only.

## 1. Explore

Start with the subsystem or pain point the user named. Otherwise use recent
commit history to find areas that change together or change often. A deeper
module is most valuable where the next change would benefit from it.

Read relevant ADRs and any project glossary, following `GLOSSARY-MAP.md` when
present. Have a read-only agent explore the area with fresh context if
available, or trace the paths yourself. Look for concrete friction.

- Which behavior requires following calls across several files?
- Where is the interface nearly as complex as the implementation?
- Where do tests cover isolated helpers but miss errors in their coordination?
- Which callers repeat the same rules, ordering constraints or error handling?

Trace a real caller and its tests for each candidate. Mentally delete the
suspect module. If the complexity disappears, the abstraction earns little.
If the complexity spreads to callers, the module already does useful work.
Use [Deepening](DEEPENING.md) to classify dependencies and identify a better
place to test the behavior. Flag any conflicting ADR and explain what new
evidence justifies revisiting it. Drop candidates without evidence.

## 2. Show the choices

Follow [the HTML report guide](HTML-REPORT.md). Write a single
`architecture-review-<timestamp>.html` in the OS temp directory. Give the
user its absolute path and open it if the environment supports that.

Show the current and proposed structure, affected files, gains for callers and
tests, and strength of the evidence for each candidate. Recommend one to
explore first. If none are worth pursuing, explain what you checked and stop.

Ask which candidate the user wants to explore. Wait for the choice before
designing interfaces or editing documentation.

## 3. Explore the selected design

Read and follow [Grill with docs](../grill-with-docs/SKILL.md) for the chosen
candidate. Work through constraints, dependencies, the seam, the behavior it
hides and the tests that should survive. Record agreed domain terms as they
emerge. A durable reason to reject a candidate may also merit an ADR.

If the user wants competing interfaces, follow [Design it twice](DESIGN-IT-TWICE.md)
and compare the designs by depth, locality and seam placement. Leave production
changes for a separate implementation request.
