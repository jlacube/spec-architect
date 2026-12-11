---
id: C010-T-051
title: "Counted runs: first review by the critic, three runs (cap 5 USD)"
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

# C010-T-051 — Counted runs: first review by the critic, three runs (cap 5 USD)

## Intent

Run the first row of C010-TS-102 three times with the real critic and read C010-TS-103 from the same transcripts. Floor 3 of 3 for both. The rules of `10-strategy.md` §1, "Paid runs", bind the task; rule 8 sets the session cap of 1.50 USD.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | three result files, label `c010-t051` |
| modify | `docs/chg010-evidence.md` | session table; both scenarios with their runs and results |

## Preconditions

- C010-T-040 done with trial runs that did not end at their cap; no text of the critic changed since.

## Step outline (no production code)

1. As C010-T-046, one session per call, each after the spend check with `--next-cap 1.50`. A result of 2 of 3 goes to P-01 and not to C010-T-055: ten runs at this cap pass the limit of 5 USD.
2. Record per run whether a registration was refused and what followed.

## Verification

- `node evals/harness/run.mjs evals/chg010/<TS-102 case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t051 --task C010-T-051`
- `node evals/harness/task-spend.mjs --label c010-t051 --task C010-T-051 --limit 5 --next-cap 1.50` after the last call

## Done when

- [ ] Both scenarios passed 3 of 3 for this row, or the result went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
