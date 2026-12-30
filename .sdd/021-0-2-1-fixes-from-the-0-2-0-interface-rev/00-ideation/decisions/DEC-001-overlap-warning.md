---
id: "C021-DEC-001"
artifact: ideation/decision
change: "CHG-021"
phase: 00-ideation
status: accepted
---
# DEC-001 — Where an overlap of two active changes is shown

## Context

Q-overlap-01 (round 2) of `questions-log.md`; analysis `options/OA-001-overlap-at-archive.md` (C021-OA-001, 5 candidates). The real case is
D-009 of CHG-004. No comparable tool that was read offers a requirement-level check between two active changes (C021-R-001).

## Decision

`sdd archive` prints a warning for each overlap, in the preview and in the real run, and goes on. `sdd gate show` prints the same overlap for the
spec and the plan of a change, only when there is one. "Overlap" is the definition of C021-OA-001, section Problem.

## Options considered

Presented: at archive and at the gates (recommended, 4.10) — chosen; at archive only (3.90). Rejected: refusal without an option (3.10); lint rule
(3.20); instruction only (3.20). Details in C021-OA-001.

## Consequences

- The warning tells the other change to cite the new requirement and to carry its content over; nothing checks that this was done.
- The gate line is specified as an added requirement, because C010-REQ-208 already modifies C001-REQ-801. CHG-010 has to keep the line when it
  rewrites the gate summary.
- A new warning code needs a row in an `errors.md` of this change (`evidence/baseline-survey.md`, E-34). It is the first code that no catalogue
  holds, those of CHG-010 included: CHG-010 already defines `WARN-CLI-005` and `WARN-CLI-006`.
- At a gate the order of the archives is still open, so the line looks at the overlap from both sides: a change that only renames a requirement
  gets it too.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-30 | P-01 (Jerome LACUBE) | "At archive and at the gates (Recommended)" |
