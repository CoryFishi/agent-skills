---
name: grill-with-docs
description: Interview the user about a design, update the project glossary as terms are settled, and offer ADRs for consequential decisions.
disable-model-invocation: true
---

# Grill with docs

Read the [interview procedure](../../docs/grilling.md). Run it together with the
domain modeling steps below, starting with the first round. If the design is
missing, ask what the user wants to work through.

## Find the project's language

Read the relevant glossary and existing architecture decision records (ADRs).
If the repository has a `GLOSSARY-MAP.md`, follow it to the context that owns
the concept. Use the context's glossary and ADRs for local decisions and the
root ADRs for decisions that span contexts. If the context is ambiguous, ask.
In a single context, use the root `GLOSSARY.md` by default.

## During each round

- Challenge vague names and conflicting definitions. If "account" could mean a
  paying organization or a person who signs in, propose a term for each.
- Test relationships with a concrete edge case. Check the code against what the
  user describes. If the code cancels whole orders but the user describes
  cancelling one line, ask whether this is a new capability or a different term.
- As soon as a definition is agreed, update the appropriate glossary **in that
  round**. Follow its style or use [the glossary format](GLOSSARY-FORMAT.md).
  Merge synonyms into a single entry. Keep implementation details, proposals
  and open questions out of the glossary. Create a file only for a settled term.
- Offer an ADR only when the decision is **costly to reverse**, **surprising
  without context**, and **a real trade-off**. Explain the alternative and why
  it lost. If the user accepts, read [write-adr](../write-adr/SKILL.md) for the
  project's location, numbering, format and supersession rules. Preserve the
  history of older decisions. Create the ADR folder only when writing a record.

Limit edits to the agreed documentation. Leave implementation and enforcement
changes for a separate request. At the end, link the documents changed alongside
the decisions the user is confirming.
