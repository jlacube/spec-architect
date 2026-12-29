---
id: C004-OA-010
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "Where the eval spend check of a plan task runs"
---

# C004-OA-010 — Where the eval spend check of a plan task runs

## Problem

C004-NFR-104 and C004-IF-007 §2 rule 2: the sum of `cost_usd` of all eval sessions of one plan task, failed and repeated
sessions included, stays at or under 8 USD for the plan task of the planted-defect pair and at or under 5 USD for every
other plan task. "The runner does not enforce it: the task's done-check does": after each call of the runner it sums the
result files under `evals/results/`, and no further session starts when the sum plus the session cap of the next session
would pass the limit. C004-DOD-010 asks for a table of all eval sessions (result file, scenario, plan task, auth mode,
`caps.usd`, `cost_usd`) with the sum per plan task. Open: what carries out the check, and in what steps the runner is
called.

Facts (read at commit `f211f20`):

- The runner writes one result document per scenario and call, after all its runs, named `<label>-<scenario>-<time>.json`
  with a `label` field (`evals/harness/run.mjs:69`, `:183-204`); each record carries `caps` and `metrics.cost_usd`
  (`:150-170`).
- A Claude Code session whose spend check fails gets no result record; the runner books it in the ledger
  `evals/results/spend-chg002.json` with `task` taken from `--task`, else `--label`, and the call ends with the error
  (`:412` › `spendCheckFailedEntry()`, `:994-1000`).
- The runner's `--max-total-usd` does not count subscription sessions (`:144`), and a call of `--runs N` starts its
  sessions without any other check between them (`:71-75`). The pair runs on the subscription (C004-IF-007 §1).
- Two rows with three runs each at the 1.50 USD session cap can reach 9.00 USD, above 8 USD, so a call of three sessions can
  pass the limit: the stop rule needs one session per call for the pair.
- CHG-007 kept its session table and applied its stop rule by hand in `docs/chg007-evidence.md`
  (`.sdd/_archive/007-earliest-testable-planning/20-plan/78-observability.md:17`).

## Criteria

| Criterion | Weight |
|---|---|
| Reliable stop | 35% |
| Low effort | 20% |
| Gives the session table | 20% |
| Reusable by every plan task | 15% |
| Runner unchanged | 10% |

- **Reliable stop:** no session starts once the sum plus the next session's cap would pass the limit.
- **Low effort:** little new code and few new tests.
- **Gives the session table:** produces the rows and sums of C004-DOD-010 from the recorded files.
- **Reusable by every plan task:** serves the 5 USD rule of the other plan tasks with evals too.
- **Runner unchanged:** no change to `evals/harness/run.mjs`, its tests or C002-IF-010.

## Candidates

- **A — By hand:** the implementer keeps the session table in an evidence file and applies the stop rule after each call,
  as CHG-007 did.
- **B — Read-only task script, one session per call:** a script sums the task's result files (read with the exported
  `loadResults()`, `evals/harness/report.mjs:24`) and its ledger entries, prints the table rows and says whether the next
  session may start; the pair is run one session per runner call.
- **C — Wrapper driver:** a script that imports the runner's `runScenario()` and runs the task's sessions one by one with
  a `before` hook that refuses a session past the limit.
- **D — Runner option:** a `--task-limit` option of the runner that refuses a session past the task's limit.
- **E — Existing report:** `evals/harness/report.mjs` already prints the cost total per label (`:79-84`); the implementer
  reads it after each call and decides the stop by hand.

## Scores

| Candidate | Reliable stop | Low effort | Gives the session table | Reusable by every plan task | Runner unchanged | Weighted |
|---|---|---|---|---|---|---|
| A — By hand | 3 | 5 | 4 | 3 | 5 | 3.80 |
| B — Read-only task script, one session per call | 5 | 4 | 5 | 5 | 5 | 4.80 |
| C — Wrapper driver | 5 | 2 | 4 | 4 | 3 | 3.85 |
| D — Runner option | 5 | 4 | 3 | 5 | 1 | 4.00 |
| E — Existing report | 3 | 5 | 3 | 4 | 5 | 3.75 |

- **A:** *Stop 3* — sums of six or seven notional costs by hand, and nothing prevents a call of three sessions. *Table 4*
  — typed by hand from the result files.
- **B:** *Stop 5* — computed before each session. *Effort 4* — one small script and its test. *Table 5* — printed from the
  files themselves.
- **C:** *Effort 2* — must repeat what the runner's `main` does around `runScenario()`: auth, the cap-exception match, the
  ledger hooks. *Runner 3* — depends on the runner's internal exports.
- **D:** *Runner 1* — a new runner option, its tests and a delta to C002-IF-010.
- **E:** *Stop 3* — the stop is still decided by hand. *Effort 5* — no new code. *Table 3* — totals per label only: no
  session rows with `caps.usd` and auth, and no session that only the ledger holds.

## Sensitivity

B scores at least as high as A on every criterion but effort, where it loses one point; A overtakes B only when the effort
weight passes about 60 % (the other weights scaled down). Not plausible: the spend limit is a P-01 decision
(Q-evalspend-01) and the check is its only guard.

## Presented

1. B — Read-only task script, one session per call (Recommended)
2. C — Wrapper driver
3. A — By hand

## Recommendation

**B.** It computes the stop before every session from the recorded files and prints the C004-DOD-010 table, without
touching the runner. No near tie: B leads C by 0.95.

## Rejected

- D — Runner option: C004-IF-007 §2 rule 2 says that the runner does not enforce the task limit.
- E — Existing report: leaves the stop to a hand decision, misses the sessions that only the ledger holds, and each run
  rewrites `docs/metrics/eval-metrics.md`.
