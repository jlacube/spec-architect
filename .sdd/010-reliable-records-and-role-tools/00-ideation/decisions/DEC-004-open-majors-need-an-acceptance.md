---
id: "C010-DEC-004"
artifact: ideation/decision
change: "CHG-010"
phase: 00-ideation
status: draft
---
# DEC-004 — Majors at a gate need P-01's acceptance

## Context
Today only an open blocker refuses an approval; majors pass with a bare "Approve" (`src/gate/gate.ts`, `approvalBlockers`). The feedback reports a spec approved with 3 open majors and reopened the next day (`C-08`). CHG-004 ends the re-reviews of a phase after two (C004-REQ-202), so a major fixed later can never be set to resolved, which only the critic may do (C010-DEC-001).

## Decision
The CLI refuses an approval while a major lacks P-01's acceptance:
- **Open majors** are listed one by one, and each needs P-01's word. One answer can name several.
- **Fixed majors that were not re-checked** are listed as one group, and a single answer accepts the group.
- **Minors and assumptions** are listed only.

Accepting is recorded as a waiver (the state `waived` of C010-OA-001), with P-01's words and the reason "open" or "fixed, not re-checked". There is no separate state "accepted". A waiver holds for the finding, so it is not asked again at a later approval of the same phase, unless the finding is reopened. A blocker that is open or only fixed still refuses the approval, unless P-01 waives or rejects it.

## Options considered
- **Open majors (Q-majors-01).** Presented: your word on each one (recommended); majors and assumptions; show them only. A fourth candidate, majors always block like blockers, was not presented: C004-REQ-205 lets open majors reach the gate.
- **Fixed majors (Q-fixedmajors-01).** Presented: one answer for all fixed (recommended); one extra check before the gate, which would loosen C004-REQ-202.

## Consequences
- This replaces the rule of C010-OA-001 that a fixed major is only listed.
- The rule holds for changes that use the new review files. A change with an old report keeps today's rule (only blockers refuse), because the old reader cannot tell a fixed finding from an open one.
- CHG-004's limit on re-reviews stays as it is.
- P-01 accepts fixes that nobody re-checked; the gate says so in plain words.
- The gate question must let P-01 name findings, in the question tool and in plain text (open question for the specification).

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-09 | Jerome LACUBE (P-01) | "Your word on each one (Recommended)" (Q-majors-01); "One answer for all fixed (Recommended)" (Q-fixedmajors-01) |

The definition of accepting as a waiver, and its lasting effect, are the conductor's reading of these answers, shown to P-01 at G1.
