---
name: code-review
description: Review a change against the project's coding standards and its originating spec in two independent passes.
disable-model-invocation: true
---

# Code review

Review the same change from two angles. A change can satisfy every coding
standard and still implement the wrong feature. Keep the two reports separate.
Review only. Leave edits and posting comments to the user or a separate request.

## Pin the scope

Honor an explicitly supplied diff, PR, commit range or staged scope. Otherwise
use the user's base ref, asking for it if unclear. For a branch review including
local work, replace `main` in this example with that ref. Verify it before
collecting the changes.

```
git rev-parse --verify "main^{commit}"
git diff --merge-base main --
git ls-files --others --exclude-standard
git log --oneline main..HEAD --
```

Inspect relevant untracked files too. Use the same base and file set for both
reviews. If the ref cannot be resolved or there are no changes, say so and stop.

## Find the sources

- **Standards.** Read the repo's coding guidance, including applicable
  `CODING_STANDARDS.md`, `CONTRIBUTING.md` and directory-level rules.
- **Spec.** Start with the user's requirements or linked spec. Otherwise look
  for an issue in the commits or PR and use the project's existing tracker
  access. Check `docs/`, `specs/` and `.scratch/` for a matching document.
  If the source is missing, ask where to find it. Continue the standards
  review and mark the spec review unavailable if there is no spec.

## Run independent reviews

When available, use two read-only agents in parallel with fresh contexts.
Give each the change, file set and commit list plus its own brief and sources.
Otherwise use two separate passes. Keep findings private to each pass until
both finish. Skip the spec pass when its source is unavailable.

### Standards

Give the reviewer the standards files and the following baseline of code smells
from Martin Fowler's *Refactoring*, chapter 3. Project rules win over the
baseline. Skip checks already enforced by tooling. Cite the file and rule for
each violation. Label possible smells as judgments and explain their cost in
this change.

- **Mysterious Name**: a function, variable, or type whose name doesn't reveal what it does or holds. → rename it; if no honest name comes, the design's murky.
- **Duplicated Code**: the same logic shape appears in more than one hunk or file in the change. → extract the shared shape, call it from both.
- **Feature Envy**: a method that reaches into another object's data more than its own. → move the method onto the data it envies.
- **Data Clumps**: the same few fields or params keep travelling together (a type wanting to be born). → bundle them into one type, pass that.
- **Primitive Obsession**: a primitive or string standing in for a domain concept that deserves its own type. → give the concept its own small type.
- **Repeated Switches**: the same `switch`/`if`-cascade on the same type recurs across the change. → replace with polymorphism, or one map both sites share.
- **Shotgun Surgery**: one logical change forces scattered edits across many files in the diff. → gather what changes together into one module.
- **Divergent Change**: one file or module is edited for several unrelated reasons. → split so each module changes for one reason.
- **Speculative Generality**: abstraction, parameters, or hooks added for needs the spec doesn't have. → delete it; inline back until a real need shows.
- **Message Chains**: long `a.b().c().d()` navigation the caller shouldn't depend on. → hide the walk behind one method on the first object.
- **Middle Man**: a class or function that mostly just delegates onward. → cut it, call the real target direct.
- **Refused Bequest**: a subclass or implementer that ignores or overrides most of what it inherits. → drop the inheritance, use composition.

### Spec

Give the reviewer the requirements. Identify missing or partial behavior,
changes outside the requested scope and behavior that contradicts a requirement.
Tie each finding to a specific requirement and the affected code. Give a
reproducer or test result for a suspected runtime failure when possible.
Distinguish observed failures from unverified risks.

## Report

Return **Standards** and **Spec** separately. Give file and line references,
the evidence and the consequence of each finding. Use "no findings" only for
a completed pass. Say which evidence was unavailable for a skipped pass.
Finish with the count and most important finding for each pass.
