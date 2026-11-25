---
id: C004-OA-003
artifact: ideation/option-analysis
change: CHG-004
phase: 00-ideation
status: draft
title: "Expectations and targets"
---

# C004-OA-003 — Expectations and targets

## Problem

Decide how Architect tells P-01 the likely tokens and time before a phase, how it records the actual at each
gate, and what replaces or keeps C001-NFR-106 (at most 3,000,000 tokens per medium feature, target
2,000,000; measured 16,359,433, E-32). Today every Gate log Usage cell reads `unavailable`, although
`sdd gate approve --usage` exists (E-54 to E-56). Constraints: Q-scope-01 c; Q-outcome-01 (targets from the
baseline, the limit not simply raised); totals only from transcripts (Q-data-01). Out of scope: the levers
that cut tokens (OA-001, OA-002).

Facts (`docs/chg004-usage/baseline.md`, tables 1 and 5; "total" = input + cache creation + output):

| Change (profile) | Ideation | Spec | Plan | Revisions | Whole | Output only |
|---|---|---|---|---|---|---|
| CHG-005 (lite) | 0.79 M | 3.85 M | 3.25 M | 2.49 M | 10.38 M | 2.29 M |
| CHG-006 (lite) | 0.86 M | 2.76 M | 2.03 M | 6.25 M | 11.90 M | 2.25 M |
| CHG-007 (full) | 1.15 M | 11.76 M | 7.08 M | 0.94 M | 20.93 M | 3.37 M |
| CHG-001 dogfood (full) | 1.68 M | 5.92 M | 8.76 M with G2 revision | | 16.36 M | |

- The unit decides the result. C001-NFR-106 says "input + output"; uncached input is 0.0 %, so read literally
  CHG-005 and CHG-006 would meet 3 M and CHG-007 would not. Every measurement so far (E-30 to E-32) added
  cache creation. The spec must fix one unit; this analysis uses the total above, cache reads apart.
- In that unit 3 M is out of reach: CHG-007's first drafts alone, before any critique, took 2.90 M (spec) + 3.60 M (plan)
  subagent tokens + 1.15 M (ideation) = 7.65 M. OA-001 D and OA-002 C together are estimated at 19 to 29 %.
- Observation (8) holds: waiting for P-01 is 75.4 % of 76.13 h (57.4 % question open, 18.0 % after a finished
  turn, nights included). Elapsed time is therefore no measure of Architect; working time is: ideation 27 to
  38 min; spec 1.4 to 2.4 h (lite), 3.3 h (full); plan 1.3 to 1.9 h (lite), 2.5 h (full).
- Notices undercount: `subagent_tokens` gave 8,690 K, 4,921 K and 541 K for CHG-007's spec, plan and revision (E-29), the transcripts 10,784 K,
  6,904 K and 883 K: 19 to 39 % less. The gate must use transcript totals.

## Criteria

| Criterion | Weight |
|---|---|
| Honest and trusted estimates | 30% |
| Drives real reduction | 25% |
| Reachable and testable target | 20% |
| Low build and run cost | 15% |
| Holds on Copilot and OpenCode | 10% |

## Candidates

- **A — Keep the limit:** 3 M stays, usage typed by hand at the gate or `unavailable`.
- **B — Ranges and actuals, no target:** before a phase the conductor states a range from recorded changes;
  the gate records the actual; C001-NFR-106 is withdrawn.
- **C — Ranges, actuals and a relative target:** B, plus a CLI verb that totals this machine's transcripts for
  the change and phase (totals only; `scripts/measure/session-usage.mjs` shows the method), fills Usage, shows
  estimate beside actual in the gate text, and tells P-01 once when the top of the range is passed.
  C001-NFR-106 is replaced by a target relative to the recorded baseline of the same profile.
- **D — C and a hard budget:** P-01 sets a token budget per phase; the conductor stops at it and asks.
- **E — Size formula:** estimate from REQ count or artifact lines (tokens per REQ), one limit per size.

How estimates stay honest (B, C, D): the range is the lowest to highest recorded value of the same phase and profile,
with the count of changes ("2 changes"); with fewer than 3 it says "few data"; value corrections and scope
revisions are separate kinds (recorded 0.94 to 6.25 M, too wide to be useful together); time excludes
waiting for P-01; the actual is appended and never edited; the gate states whether the range was met, and
the hit rate over changes is shown. R-001 F: a range is trusted more than a point, if not too wide.
Backtest: CHG-007's spec from the lite range (2.76 to 3.85 M) would have missed by a factor of 3, from the full
CHG-001 value (5.92 M) by 2. First estimates will miss; hence the count and the profile.

Estimated saving: none from any candidate directly; a warning at the top of the range could bound a runaway
such as CHG-006's revision (6.25 M), by an unmeasured amount. Cost: one CLI call per gate (about 13 s, below
1,000 tokens). Effort: A none; B text and a record file; C a CLI verb, tests and gate text; D adds stop rules and
evals; E a model with three data points. Risk for spec and plan quality: A, B, C, E none (they do not touch
the work); D can stop a phase before a needed review. Quality is shown for C by the same gate lint and critic
results as before, since it adds no rule to authors or critic.

## Scores

| Candidate | Honest and trusted estimates | Drives real reduction | Reachable and testable target | Low build and run cost | Holds on Copilot and OpenCode | Weighted |
|---|---|---|---|---|---|---|
| A — Keep the limit | 1 | 2 | 1 | 5 | 4 | 2.15 |
| B — Ranges and actuals, no target | 4 | 2 | 2 | 4 | 3 | 3.00 |
| C — Ranges, actuals and a relative target | 4 | 4 | 4 | 3 | 3 | 3.75 |
| D — C and a hard budget | 3 | 5 | 3 | 2 | 2 | 3.25 |
| E — Size formula | 2 | 3 | 3 | 3 | 3 | 2.70 |

- **Honest:** A states a number 3.5 to 7 times too low (10.4 to 20.9 M); E fits a formula on three changes; D gives the estimate a
  consequence, which tempts to pad it. **Drives:** only a target tied to the baseline (C, D) shows a regression.
- **Reachable:** a relative target is testable per change; R-001 says no tool forecasts, and task budgets are not supported in Claude Code.
- **Hosts:** the transcripts are Claude Code's. On Copilot and OpenCode the actual stays `unavailable` and the
  estimate is the Claude Code range marked as such; D loses its measure there.

## Sensitivity

- C leads D by 0.50; a flip by weight needs 25 points moved from "honest" to "drives", which is not plausible.
  If D's honesty and reachability both rose to 4, D would tie at 3.75: plausible only with a proven estimate.
- If Copilot and OpenCode weigh 25 % (taken from "honest"), C 3.60, B 2.85, D 3.10: same order.
- Proposal for the number, to be set in the spec: on the next full change and the next lite change at most
  80 % of the recorded baseline per profile, reviewed after three changes. Full: 0.8 × 20.93 M = 16.7 M (one
  change); lite: 0.8 × 11.1 M (mean of CHG-005 and CHG-006) = 8.9 M. 80 % is the low end of the OA-001 and
  OA-002 estimate (19 %); 70 % would be beyond it. Weak: one full and two lite changes, revisions included;
  size differences between changes may exceed 20 %.

## Presented

1. C — Ranges, actuals and a relative target (Recommended)
2. D — C and a hard budget
3. B — Ranges and actuals, no target

## Recommendation

**C**, because a range with its data count, a measured actual and a relative target make both the estimate
and the saving checkable at each gate, where the absolute 3 M limit is not reachable and was not measured.
The spec fixes the unit and modifies C001-NFR-106; the Usage cell gets the transcript total. No near tie
(3.75 against 3.25).

## Rejected

- A — Keep the limit: unreachable by a factor of 2.5 even with first drafts only, and it stays unmeasured.
- E — Size formula: three changes cannot calibrate it, and the recorded differences come from rounds and
  revisions, not size (CHG-006 cost more than CHG-005 only through its revision).
