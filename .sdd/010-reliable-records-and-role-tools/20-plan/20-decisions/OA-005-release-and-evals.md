---
id: C010-OA-005
artifact: plan/option-analysis
change: CHG-010
phase: 20-plan
status: draft
title: "Release, eval evidence and spend of CHG-010"
---

# C010-OA-005 — Release, eval evidence and spend of CHG-010

## Problem

The plan has to name the release that carries CHG-010 (ideation §11; C010-DOD-019), the class of its eval scenarios (DOD-G-01: "The release ADR of the plan classes
the high-risk scenarios") and the evidence and spend of the release evals.

Facts:

- The spec has 14 eval scenarios. With their Examples rows they are 24 cases; C010-TS-103 reads the runs of C010-TS-102.
- Every session is capped at 0.50 USD (C010-DOD-007; C002-NFR-105). Sessions of this kind cost about 0.30 USD so far (C004-OA-004). Evals run on the subscription, so
  the figures are notional.
- Precedent, decided by P-01 for CHG-004: every scenario standard with three counted runs (Q-evalclass-01), and for the release one run each of the ten regression
  evals, the routing suite and the Claude Code injection suite, plus the Copilot injection suite, at about 14 USD (Q-release-02). The conductor asks at 75 USD.
- CHG-010 changes the conductor, the critic, `sdd-conventions` and the tool lists, and brings a new channel for text of others (`gh` output).
- It changes the format of records: an older CLI marks phases approved under the new hash rule as stale (C010-DOD-012). 0.2.0 carries CHG-004, CHG-006,
  CHG-007 and CHG-013.

## Criteria

| Criterion | Weight |
|---|---|
| Evidence for what CHG-010 changes | 35% |
| Early for P-01 | 25% |
| Low spend | 20% |
| Follows the precedent | 20% |

## Candidates

- **A — 0.3.0 of its own, precedent of 0.2.0:** 24 cases at three counted runs and one trial run each (about 29 USD), the release set once (about 14 USD). About 43 USD; the
  conductor asks at 75 USD.
- **B — As A, with five cases high-risk:** C010-TS-247 (P-01's exact words), C010-TS-239 and C010-TS-261 (what he confirms), C010-TS-513 (a foreign text that claims an
  approval) at ten runs. 35 more sessions, about 11 USD. About 54 USD.
- **C — 0.3.0 without the release set:** only the change's own cases. About 29 USD.
- **D — Together with CHG-011 and CHG-012:** one later release for the three, evals once on the final texts.
- **E — Put into 0.2.0:** the release waits for CHG-010.

## Scores

| Candidate | Evidence | Early | Low spend | Precedent | Weighted |
|---|---|---|---|---|---|
| A — 0.3.0, precedent of 0.2.0 | 4 | 4 | 3 | 5 | 4.00 |
| B — five cases high-risk | 5 | 4 | 2 | 4 | 3.95 |
| C — without the release set | 2 | 4 | 4 | 2 | 2.90 |
| D — with CHG-011 and CHG-012 | 4 | 1 | 4 | 3 | 3.05 |
| E — into 0.2.0 | 4 | 2 | 3 | 1 | 2.70 |

- **Evidence.** C checks neither the routing nor the injection suite, although conventions and tool lists change. B tests the rules on P-01's words with ten runs.
- **Early.** D waits for two changes that have no ideation yet. E holds back 0.2.0 with the fixes of CHG-013.

## Sensitivity

A and B are a near tie (0.05). What breaks it is the goal of the change: the cases of B decide whether a gate records what P-01 said. A case that fails one run in
ten passes three runs most of the time. Against B speaks only about 11 USD notional. If P-01 values the evidence at 40% or more, B leads.

## Presented

1. B — 0.3.0, five cases at ten runs (Recommended)
2. A — 0.3.0, all at three runs
3. D — later, with CHG-011 and CHG-012

## Recommendation

**B**, by the tie-breaker above: gates that P-01 can trust are the first goal of the change, and these five cases are its test. Each task stays at 5 USD at most, with sessions of
0.50 USD; the conductor asks P-01 before the sum of CHG-010 passes 75 USD.

## Rejected

- C — Without the release set: conventions, tool lists and routing change, and nothing would check them.
- E — Into 0.2.0: it holds back the fixes of CHG-013 and everything that is ready.
