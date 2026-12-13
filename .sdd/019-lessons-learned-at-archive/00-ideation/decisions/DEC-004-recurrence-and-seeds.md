---
id: "C019-DEC-004"
artifact: ideation/decision
change: "CHG-019"
phase: 00-ideation
status: accepted
---
# DEC-004 — Recurrence, ranking and change seeds

## Context

Q-ranking-01 (round 3) of `questions-log.md`; analysis `options/OA-003-recurrence-and-ranking.md` (5 candidates). Post-mortem practice: each
action item has an owner, a priority, a tracking ID and a verifiable end state; a lessons register needs an effectiveness measure such as recurrence
(C019-R-001).

## Decision

Each lesson gets a signature (its source and a stable code). Lessons are grouped by signature and ranked by the number of changes they occur in,
then by severity. A lesson is proposed as a change seed when it occurs in at least two changes, or once as a critic blocker or a defect. Proposals
come in one batched round; P-01 approves each one.

## Options considered

Presented: recurrence and severity rank with a threshold (recommended, 4.55) — chosen; count ranking, P-01 picks every time (4.10). Rejected:
automatic seed threshold (3.35, seeds without P-01's pick); cost-first ranking (2.95); no deduplication (3.60). Details in OA-003.

## Consequences

- Recurrence after a fix is the effectiveness measure: a lesson that comes back after its seed was built shows the fix did not hold.
- The threshold value (two changes) is checked against the first runs; the spec states how it can change.
- Records lack a defect category and task times to the hour (`evidence/baseline-survey.md`); signatures rely on codes that exist.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-13 | P-01 (Jerome LACUBE) | "Recurrence + threshold (Recommended)" |
