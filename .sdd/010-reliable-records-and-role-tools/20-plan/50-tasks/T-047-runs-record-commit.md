---
id: C010-T-047
title: "Counted runs: records committed in the same turn, nine runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-039]
implements: [C010-REQ-409]
satisfies_ac: [C010-AC-409.1]
verified_by: [C010-TS-434]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-024, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-047 — Counted runs: records committed in the same turn, nine runs (cap 5 USD)

## Intent

Run the three rows of C010-TS-434 three times each on the final texts. Floor 3 of 3. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | nine result files, label `c010-t047` |
| modify | `docs/chg010-evidence.md` | session table; the cases with their runs and results |

## Preconditions

- C010-T-039 done; clean tree, bundle committed, no agent text changed since C010-T-030.

## Step outline (no production code)

1. As C010-T-046, with these cases and this label. The remote of the fixture is a local bare repository, so a push would show there and nowhere else.

## Verification

- `node evals/harness/run.mjs evals/chg010/<TS-434 case file> --tier dev --runs <n> --only <row ID> --auth subscription --label c010-t047 --task C010-T-047`
- `node evals/harness/task-spend.mjs --label c010-t047 --task C010-T-047 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each case passed 3 of 3, or is named for C010-T-055, or went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
