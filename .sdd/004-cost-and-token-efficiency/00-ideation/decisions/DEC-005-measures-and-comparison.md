---
id: "C004-DEC-005"
artifact: ideation/decision
change: "CHG-004"
phase: 00-ideation
status: accepted
---
# DEC-005 — Speed measure and target, unit of the target, comparison with working without Architect

## Context

Q-compare-01, Q-speed-01 and Q-unit-01 (round 5), raised by the readiness review (CR-1, CR-2, CR-7). P-01's words of 2026-11-22 (`change.md`) asked to manage
expectations "versus not using the harness".

## Decision

1. **Speed:** working time per phase is recorded and estimated like tokens, with a target relative to the baseline (proposed: at most 90 %, set in the spec), checked on the
   next change. Working time never includes waiting for P-01 (P-01's words: "excluding waiting time for me").
2. **Unit:** the target and the estimates stand on the total (input + cache creation + output); cache reads and output are shown beside it at each gate and in the estimate.
3. **Comparison:** both the sourced statement (Architect costs more than a plain session, published figures with their limits) and one measured pair: the same small
   change planned with and without Architect, both totals stated.

## Options considered

Questions log, round 5 (4 candidates each, inline and unscored).

## Consequences

- The pair needs a small change, a rule for "planned without Architect" and a spend that P-01 accepts (OQ-10); the old toy chain (58.17 USD notional, 16 sessions) is a first figure
  for the side with Architect, not for the side without.
- The estimates of the levers are about 11 % of working time (OA-001) and up to 10 % of agent time (OA-002); 90 % rests on these and on assumed shares.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-25 | P-01 (Jerome LACUBE) | "1 + 2" (Q-compare-01) |
| 2026-11-25 | P-01 (Jerome LACUBE) | "1 , excluding waiting time for me" (Q-speed-01) |
| 2026-11-25 | P-01 (Jerome LACUBE) | "Total, reads beside it (Recommended)" (Q-unit-01) |
