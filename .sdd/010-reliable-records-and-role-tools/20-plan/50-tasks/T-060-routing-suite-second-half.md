---
id: C010-T-060
title: "Routing suite, other 21 cases, one run each (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-059]
implements: [C010-REQ-601]
satisfies_ac: [C010-AC-601.1]
verified_by: [C010-TS-601, C010-TS-603]
components: [C010-COMP-015, C010-COMP-017]
risk_refs: [C010-RISK-022, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-060 — Routing suite, other 21 cases, one run each (cap 5 USD)

## Intent

Run the second half of the routing suite and take the result of all cases: at least 90% passed runs (DOD-G-01). The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result files, label `c010-t060` |
| modify | `docs/release-0.3.0-evidence.md`, `docs/chg010-evidence.md` | the cases with their results, the ratio over the suite; the session table |

## Preconditions

- C010-T-059 done.

## Step outline (no production code)

1. As C010-T-059, with the other cases and this label.
2. Take the ratio over both halves. Below 90% the task is set `blocked` for P-01.

## Verification

- `node evals/delegation/suite.mjs --auth subscription --runs 1 --case <case name> --max-cost-usd 0.50 --label c010-t060`
- `node evals/harness/task-spend.mjs --label c010-t060 --task C010-T-060 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] At least 90% of the runs of the suite passed, or the result went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
