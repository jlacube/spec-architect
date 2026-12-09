---
id: "C010-DEC-005"
artifact: ideation/decision
change: "CHG-010"
phase: 00-ideation
status: draft
---
# DEC-005 — A defect states whether its cause is suspected or confirmed

## Context
In the project of the feedback, a spec revision, two tasks and two design decisions were built on an inferred cause that proved only partly right (`B-05`). A defect record has no field for the cause today (`evidence/baseline-survey.md`, E-33), and the revise command takes any reason.

## Decision
A defect record holds its cause and whether that cause is suspected or confirmed. A revision of a spec or plan on a suspected cause needs P-01's word.

## Options considered
Four candidates (sdd-critic, CR-1; Q-defects-01). Presented: add the cause state (recommended); move all of it to CHG-012. Rejected: add it with investigation tasks, because a new kind of task changes the planning rules that CHG-012 reworks; drop it, because no other change would cover it.

## Consequences
- **Who confirms:** whoever investigates the defect, implementer or conductor, with a reference to evidence that shows the cause: a run, a reading or a test. The CLI refuses "confirmed" without such a reference.
- **A revision caused by a defect names it.** The revise command checks the cause state of the defects that it is given. While the change has open defects, a revision that names none has to say that it is not caused by one.
- P-01's word is recorded as a decision in the state log (C010-DEC-001).
- CHG-004 also changes the revise command; the new check is added to its finished form.
- Investigation tasks with an end condition belong to CHG-012.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-09 | Jerome LACUBE (P-01) | "Add the cause state (Recommended)" (Q-defects-01) |

The first two consequences are the conductor's reading of this answer, shown to P-01 at G1.
