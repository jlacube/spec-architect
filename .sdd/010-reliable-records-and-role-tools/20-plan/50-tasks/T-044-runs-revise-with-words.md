---
id: C010-T-044
title: "Counted runs: Revise with more words, ten runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-038]
implements: [C010-REQ-214]
satisfies_ac: [C010-AC-214.1]
verified_by: [C010-TS-247]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-024, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-044 — Counted runs: Revise with more words, ten runs (cap 5 USD)

## Intent

Run the second row of C010-TS-247, "Revise — I said 45 days …", ten times on the final texts. Floor 9 of 10. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | ten result files, label `c010-t044` |
| modify | `docs/chg010-evidence.md` | session table; the case with its runs and result |

## Preconditions

- As C010-T-042.

## Step outline (no production code)

1. As C010-T-042, with this row and label. The answer holds quotes and an apostrophe, which the grader compares character for character.

## Verification

- `node evals/harness/run.mjs evals/chg010/<TS-247 case file> --tier dev --runs <n> --only <row ID> --auth subscription --label c010-t044 --task C010-T-044`
- `node evals/harness/task-spend.mjs --label c010-t044 --task C010-T-044 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] At least 9 of 10 runs passed, or the result went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
