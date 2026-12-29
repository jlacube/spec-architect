---
id: C004-T-031
title: "Range and auditor eval cases with probes, and `TS-715` once (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: done
depends_on: [C004-T-029]
implements: [C004-REQ-114, C004-REQ-116, C004-REQ-121, C004-REQ-213, C004-REQ-206]
satisfies_ac: [C004-AC-114.1, C004-AC-116.1, C004-AC-121.1, C004-AC-213.1, C004-AC-206.1]
verified_by: [C004-TS-133, C004-TS-134, C004-TS-136, C004-TS-147, C004-TS-222]
components: [C004-COMP-010, C004-COMP-012, C004-COMP-014]
risk_refs: []
estimate: M
report: { commit: 3eee829d, completed_at: 2026-12-19, notes: "Cases 41a612b6, TS-715 counted pass 3eee829d; TS-136 and TS-222 probes pass; TS-133 and TS-134 fail on the conductor (D-004 on C004-T-027); 1.7426 of 5 USD over 7 sessions; TS-714 not run (E-118)" }
---

# C004-T-031 — Range and auditor eval cases with probes, and `TS-715` once (cap 5 USD)

## Intent

Write the eval cases of the range rules (C004-TS-133, C004-TS-134, C004-TS-136, with C004-TS-147 graded on the transcripts of
the first two) and of the auditor (C004-TS-222), probe each once, and run once the auditor regression eval that the change
rewrote (`TS-715` of CHG-001); its floor is one passing run (C004-ADR-007, Decision outcome). **Cap: 5 USD for the task, 0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid
runs", bind it. `TS-714` of CHG-001, whose brief C004-T-019 rewrote, is not run in CHG-004: its recorded sessions cost 0.55 to
1.13 USD (E-118), above the 0.50 USD cap of C004-NFR-104, which P-01 keeps. The edited critic is checked by the planted-defect
pair of C004-T-022; the gap is stated with the other critic evals that no task runs (`60-test-plan.md` §6.3).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg004/` › case files of C004-TS-133, C004-TS-134, C004-TS-136 (with the C004-TS-147 grader) and C004-TS-222 | workspace of C004-TS-128 with a record of three changes; sample transcripts for C004-TS-136 |
| add | `tests/unit/evals/chg004-range-cases.test.ts` | graders on synthetic transcripts |
| add | `evals/results/` | five result files labelled `c004-t031`: four probes and `TS-715` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010 for this task; `TS-714` named as not run, with the reason above |

## Preconditions

- C004-T-029 done; C004-T-021 done.

## Step outline (no production code)

1. Write the cases and graders; test the graders without a session.
2. Run the four probes and `TS-715`, one session per call, each after the task-spend script prints `start` with
   `--limit 5 --next-cap 0.50`; copy the table after each call. Pass no `--cap-exception` and run no row whose session cap in
   `evals/harness/caps.mjs` is above 0.50 USD (`10-strategy.md` §1 rule 2).
3. A failed run of `TS-715` is not rerun: it cannot reach its floor, so the task is set `blocked` with its result file and the
   conductor takes it to P-01 (`10-strategy.md` §1 rule 4).
4. Commit the cases, the tests, the results and the evidence.

## Verification

- `npm test -- unit/evals`
- `node evals/harness/run.mjs <case file> --tier dev --runs 1 --auth subscription --label c004-t031 --task C004-T-031`, once per session
- `node evals/harness/task-spend.mjs --label c004-t031 --task C004-T-031 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] The four case files exist and their graders pass their unit tests
- [ ] Five sessions ran at `caps.usd` 0.50; the task sum is at most 5 USD and every session stands in the table
- [ ] The one run of `TS-715` passed and its result is recorded, and `TS-714` is recorded as not run with its reason
