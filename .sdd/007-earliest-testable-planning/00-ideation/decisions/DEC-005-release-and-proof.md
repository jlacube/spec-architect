---
id: "C007-DEC-005"
artifact: ideation/decision
change: "CHG-007"
phase: 00-ideation
status: accepted
---
# DEC-005 — Release with the next release; proof by static tests and a small eval

## Context

Q-release-01 and Q-proof-01 (round 4), conductor's inline analyses (4 candidates each, `questions-log.md`).

## Decision

CHG-007 has no release of its own: it ships with the next planned release (CHG-003, CHG-004 or a joint one). The proof
is lint-fixture and template tests, plus a few dev-tier planner runs on a toy change. They check that every milestone
has a demo or a closed-list exception and that the first demo comes early, within P-01's eval budget of $5 per task and
$0.50 per run.

## Options considered

Q-release-01: With next release (recommended) — chosen; Own release at close. Rejected: npm CLI only; local tag only.
Q-proof-01: Static tests + small eval (recommended) — chosen; Static tests only; Static + dogfood next plan. Rejected:
release-tier eval batch.

## Consequences

- No release tasks in the plan; the bundle change is committed and ships later.
- The spec defines what "early" means for the eval's pass criterion. No lint limit is set (DEC-001).

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-22 | P-01 (Jerome LACUBE) | "With next release (Recommended)" (Q-release-01) |
| 2026-11-22 | P-01 (Jerome LACUBE) | "Static tests + small eval (Recommended)" (Q-proof-01) |
