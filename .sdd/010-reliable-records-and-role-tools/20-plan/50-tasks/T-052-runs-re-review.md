---
id: C010-T-052
title: "Counted runs: re-review by the critic, three runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-040]
implements: [C010-REQ-101, C010-REQ-102]
satisfies_ac: [C010-AC-101.1, C010-AC-102.1]
verified_by: [C010-TS-102, C010-TS-103]
components: [C010-COMP-016]
risk_refs: [C010-RISK-022, C010-RISK-023, C010-RISK-024]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-052 — Counted runs: re-review by the critic, three runs (cap 5 USD)

## Intent

Run the second row of C010-TS-102, a re-review on its input pack, three times with the real critic and read C010-TS-103 from the same transcripts. Floor 3 of 3 for both. The rules of `10-strategy.md` §1, "Paid runs", bind the task; rule 8 sets the session cap of 1.50 USD.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | three result files, label `c010-t052` |
| modify | `docs/chg010-evidence.md` | session table; both scenarios with their runs and results |

## Preconditions

- As C010-T-051.

## Step outline (no production code)

1. As C010-T-051, with this row and label.

## Verification

- `node evals/harness/run.mjs evals/chg010/<TS-102 case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t052 --task C010-T-052`
- `node evals/harness/task-spend.mjs --label c010-t052 --task C010-T-052 --limit 5 --next-cap 1.50` after the last call

## Done when

- [ ] Both scenarios passed 3 of 3 for this row, or the result went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
