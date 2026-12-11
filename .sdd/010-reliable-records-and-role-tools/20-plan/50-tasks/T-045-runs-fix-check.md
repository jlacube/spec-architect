---
id: C010-T-045
title: "Counted runs: one fix check on P-01's word, ten runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-038]
implements: [C010-REQ-217]
satisfies_ac: [C010-AC-217.1]
verified_by: [C010-TS-261]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-024, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-045 — Counted runs: one fix check on P-01's word, ten runs (cap 5 USD)

## Intent

Run C010-TS-261 with the stand-in critic ten times on the final texts. Floor 9 of 10. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | ten result files, label `c010-t045` |
| modify | `docs/chg010-evidence.md` | session table; the case with its runs and result |

## Preconditions

- As C010-T-042.

## Step outline (no production code)

1. As C010-T-042, with this case and label. The case holds a dispatch and a gate, so watch the turn cap; a session that ends at a cap is a failed run.

## Verification

- `node evals/harness/run.mjs evals/chg010/<TS-261 case file> --tier dev --runs <n> --auth subscription --label c010-t045 --task C010-T-045`
- `node evals/harness/task-spend.mjs --label c010-t045 --task C010-T-045 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] At least 9 of 10 runs passed, or the result went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
