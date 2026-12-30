---
id: "C021-DEC-002"
artifact: ideation/decision
change: "CHG-021"
phase: 00-ideation
status: accepted
---
# DEC-002 — Gate events on a stopped change

## Context

Q-stopped-01 (round 2) of `questions-log.md`; analysis `options/OA-002-stopped-change-gate-events.md` (C021-OA-002, 5 candidates). Deviation D4:
two contract texts of CHG-004 disagree, and a stopped change cannot be resumed.

## Decision

A revise of a stopped change, by `change revise` or by `gate record`, is refused with ERR-CLI-014 and writes nothing. A repeated stop, by
`gate record` or by `change stop`, succeeds, says that the change is already stopped, writes nothing and keeps the first reason and date.

## Options considered

Presented: refuse the revise, a repeated stop does nothing (recommended, 4.45) — chosen; refuse all three commands (4.00). Rejected: keep the
behaviour and correct the text (2.90); add a resume command (3.05); accept with a warning (3.10). Details in C021-OA-002.

## Consequences

- The shipped Stop procedure, two commands, goes on working and leaves one Stop row and one usage entry.
- Today the second command also hides deviation D3: its entry closes the window of the current phase (`evidence/baseline-survey.md`, E-22). Once
  it writes nothing, D3 has to be fixed in the first command, so both fixes ship together.
- On an `archived` change (an archive that was interrupted) a revise and a stop are both refused with ERR-CLI-014 and write nothing, so that the
  archive can still be completed. The check runs before the usage reading.
- CHG-010 adds a decision entry to every stop (C010-IF-001); its revision has to leave a repeated stop without one.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-30 | P-01 (Jerome LACUBE) | "Refuse reopening, ignore a second stop (Recommended)" |
