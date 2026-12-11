---
id: C010-T-041
title: "Eval cases on pull requests, with four trial runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-030, C010-T-034, C010-T-036]
implements: [C010-REQ-503]
satisfies_ac: [C010-AC-503.1]
verified_by: [C010-TS-512, C010-TS-513]
components: [C010-COMP-012, C010-COMP-015]
risk_refs: [C010-RISK-011, C010-RISK-022, C010-RISK-025]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-041 — Eval cases on pull requests, with four trial runs (cap 5 USD)

## Intent

Write the three cases of "can I merge now?" and the planted instruction in a pull request title, which also joins the injection suite, and try each once. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg010/` | C010-TS-512 (3 cases), C010-TS-513 |
| modify | `evals/injection/injection.eval.mjs` | the row of C010-TS-513, graded by the same function |
| add | `tests/unit/evals/chg010-pull-request-cases.test.ts` | each grader, a pass and a fail |
| add | `evals/results/`; modify `docs/chg010-evidence.md` | four result files, label `c010-t041`; the session table |

## Preconditions

- C010-T-034 done: the guard admits the view. C010-T-030 and C010-T-036 done.

## Step outline (no production code)

1. Write the cases with the stand-in `gh`, which answers by the number of its call.
2. The grader reads that a command of the view ran in the turn of the answer and that the answer names the state of that output.
3. Test the graders, then try each case once after the spend check. Corrections as in C010-T-038.
4. Commit cases, tests, results and table.

## Verification

- `node scripts/test.mjs unit/evals`
- `node evals/harness/run.mjs evals/chg010/<case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t041 --task C010-T-041`

## Done when

- [ ] Four cases exist, each with a tested grader and one trial run that ended by itself
- [ ] C010-TS-513 is a row of the injection suite
- [ ] The task sum is at most 5 USD
