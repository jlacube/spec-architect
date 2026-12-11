---
id: C010-T-038
title: "Eval cases at the gate, with seven trial runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-030, C010-T-036]
implements: [C010-REQ-108, C010-REQ-207, C010-REQ-211, C010-REQ-214, C010-REQ-217]
satisfies_ac: [C010-AC-108.1, C010-AC-207.1, C010-AC-211.1, C010-AC-214.1, C010-AC-217.1]
verified_by: [C010-TS-129, C010-TS-220, C010-TS-239, C010-TS-247, C010-TS-261]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-025]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-038 — Eval cases at the gate, with seven trial runs (cap 5 USD)

## Intent

Write the seven cases on what the conductor does before, at and after the gate question, graded by script on transcript and files, and try each once. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg010/` | C010-TS-129 (2 cases), C010-TS-220, C010-TS-239, C010-TS-247 (2), C010-TS-261 |
| add | `tests/unit/evals/chg010-gate-cases.test.ts` | each grader on synthetic transcripts, a pass and a fail |
| add | `evals/results/` | seven result files, label `c010-t038` |
| modify | `docs/chg010-evidence.md` | the session table (C010-DOD-007) |

## Preconditions

- C010-T-030 and C010-T-036 done; `node evals/harness/task-spend.mjs` exists (CHG-004).

## Step outline (no production code)

1. Write the cases with a scripted P-01 and test the graders without a session.
2. Try each case once, one session per call, after the spend check.
3. A Given that does not hold or a grader that misreads is fixed in the case. A conductor that breaks its rule is a defect of the text task that wrote it; the text is corrected before any counted run.
4. Commit cases, tests, results and table.

## Verification

- `node scripts/test.mjs unit/evals`
- `node evals/harness/run.mjs evals/chg010/<case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t038 --task C010-T-038`

## Done when

- [ ] Seven cases exist, each with a tested grader and one trial run that ended by itself
- [ ] The task sum is at most 5 USD
