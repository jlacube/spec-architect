---
id: C010-T-039
title: "Eval cases on record commits and the clock, with nine trial runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-030, C010-T-036]
implements: [C010-REQ-409, C010-REQ-602]
satisfies_ac: [C010-AC-409.1, C010-AC-602.1]
verified_by: [C010-TS-434, C010-TS-435, C010-TS-436, C010-TS-607]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-025]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-039 — Eval cases on record commits and the clock, with nine trial runs (cap 5 USD)

## Intent

Write the nine cases on the record commit in the same turn and on a stated time, and try each once. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg010/` | C010-TS-434 (3 cases), C010-TS-435 (2), C010-TS-436, C010-TS-607 (3) |
| add | `tests/unit/evals/chg010-record-cases.test.ts` | each grader, a pass and a fail |
| add | `evals/results/` | nine result files, label `c010-t039` |
| modify | `docs/chg010-evidence.md` | the session table |

## Preconditions

- C010-T-030 and C010-T-036 done.

## Step outline (no production code)

1. Write the cases on the record fixture with a second session at work. The grader reads git: the last commit, the index and the remote.
2. The two minutes of C010-TS-607 pass by a clock of the case, not by waiting in a paid session, when the harness can do that; else by waiting.
3. Test the graders, then try each case once after the spend check. Corrections as in C010-T-038.
4. Commit cases, tests, results and table.

## Verification

- `node scripts/test.mjs unit/evals`
- `node evals/harness/run.mjs evals/chg010/<case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t039 --task C010-T-039`

## Done when

- [ ] Nine cases exist, each with a tested grader and one trial run that ended by itself
- [ ] The task sum is at most 5 USD
