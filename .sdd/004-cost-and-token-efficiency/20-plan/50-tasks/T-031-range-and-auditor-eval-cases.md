---
id: C004-T-031
title: "Range and auditor eval cases with probes, `TS-714` and `TS-715` once (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: todo
depends_on: [C004-T-029]
implements: [C004-REQ-114, C004-REQ-116, C004-REQ-121, C004-REQ-213, C004-REQ-206]
satisfies_ac: [C004-AC-114.1, C004-AC-116.1, C004-AC-121.1, C004-AC-213.1, C004-AC-206.1]
verified_by: [C004-TS-133, C004-TS-134, C004-TS-136, C004-TS-147, C004-TS-222]
components: [C004-COMP-010, C004-COMP-012, C004-COMP-014]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-031 — Range and auditor eval cases with probes, `TS-714` and `TS-715` once (cap 5 USD)

## Intent

Write the eval cases of the range rules (C004-TS-133, C004-TS-134, C004-TS-136, with C004-TS-147 graded on the transcripts of
the first two) and of the auditor (C004-TS-222), probe each once, and run the two critic and auditor regression evals that the
change rewrote (`TS-714`, `TS-715` of CHG-001) once each. **Cap: 5 USD for the task, 0.50 USD per session.**

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg004/` › case files of C004-TS-133, C004-TS-134, C004-TS-136 (with the C004-TS-147 grader) and C004-TS-222 | workspace of C004-TS-128 with a record of three changes; sample transcripts for C004-TS-136 |
| add | `tests/unit/evals/chg004-range-cases.test.ts` | graders on synthetic transcripts |
| add | `evals/results/` | six result files labelled `c004-t031`: four probes, `TS-714`, `TS-715` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010 for this task |

## Preconditions

- C004-T-029 done; C004-T-021 done.

## Step outline (no production code)

1. Write the cases and graders; test the graders without a session.
2. Run the four probes and the two regression evals, one session per call, each after the task-spend script prints `start`
   with `--limit 5 --next-cap 0.50`; copy the table after each call.
3. A failing regression eval is reported to the conductor with its result file; it is not rerun in this task.
4. Commit the cases, the tests, the results and the evidence.

## Verification

- `npm test -- unit/evals`
- `node evals/harness/run.mjs <case file> --tier dev --runs 1 --auth subscription --label c004-t031 --task C004-T-031`, once per session
- `node evals/harness/task-spend.mjs --label c004-t031 --task C004-T-031 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] The four case files exist and their graders pass their unit tests
- [ ] Six sessions ran at `caps.usd` 0.50; the task sum is at most 5 USD and every session stands in the table
- [ ] The results of `TS-714` and `TS-715` are recorded
