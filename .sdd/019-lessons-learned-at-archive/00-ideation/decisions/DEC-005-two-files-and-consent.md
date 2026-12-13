---
id: "C019-DEC-005"
artifact: ideation/decision
change: "CHG-019"
phase: 00-ideation
status: accepted
---
# DEC-005 — Two lessons files, and a separate consent for transcript reading

## Context

Q-overlap-01 and Q-consent-01 (round 5) of `questions-log.md`, raised by the critic (CR-1, CR-4). CHG-011's seed keeps the session-rotation
lessons file in CHG-011 by P-01's choice of 2026-12-10 (`evidence/baseline-survey.md`, E-37). CHG-004's opt-in row "Read session usage" covers
only usage numbers (E-32, E-36).

## Decision

CHG-019's lessons register is its own file, filled from the records and transcripts; CHG-011 keeps its session-rotation lessons file; the spec
settles how the two link. Transcript reading for lessons has its own opt-in row in the constitution (for example "Read session failures") with
its own consent text; the records part of the collector works without it.

## Options considered

Overlap: two files (chosen); one file owned by CHG-019; move it all to CHG-019. Rejected: CHG-011 owns one shared file; leave it open. Consent:
own opt-in row (chosen); widen CHG-004's row; no opt-in. Details in the log.

## Consequences

- No change to CHG-011's seed; two places hold lessons, linked by the spec.
- A new constitution row with consent text; the collector checks it before any transcript is read.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-13 | P-01 (Jerome LACUBE) | Q-overlap-01: "Two files (Recommended)"; Q-consent-01: "Own opt-in row (Recommended)" |
