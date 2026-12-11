---
id: C010-T-059
title: "Routing suite, first 21 cases, one run each (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-057]
implements: [C010-REQ-601]
satisfies_ac: [C010-AC-601.1]
verified_by: [C010-TS-601, C010-TS-603]
components: [C010-COMP-015, C010-COMP-017]
risk_refs: [C010-RISK-022, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-059 — Routing suite, first 21 cases, one run each (cap 5 USD)

## Intent

Run the first half of the routing suite once, because tools and duties of four agents changed. The task follows C004-T-045, its way to take the sum before a call included; the rules of `10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result files, label `c010-t059` |
| modify | `docs/release-0.3.0-evidence.md`, `docs/chg010-evidence.md` | the 21 cases with their results; the session table |

## Preconditions

- C010-T-057 done.

## Step outline (no production code)

1. Take the same 21 cases as C004-T-045 and name cases that were added since.
2. Run one case per call with `--max-cost-usd 0.50`, only while the sum plus 0.50 USD stays within 5 USD.
3. Record failed and cut runs without a repetition; C010-T-060 takes the ratio. Commit.

## Verification

- `node evals/delegation/suite.mjs --auth subscription --runs 1 --case <case name> --max-cost-usd 0.50 --label c010-t059`
- `node evals/harness/task-spend.mjs --label c010-t059 --task C010-T-059 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] The 21 cases ran once each
- [ ] Every session stands in the table, and the task sum is at most 5 USD
