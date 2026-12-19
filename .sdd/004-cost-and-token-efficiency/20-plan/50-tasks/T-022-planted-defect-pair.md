---
id: C004-T-022
title: "Planted-defect eval pair, three runs per brief (cap 8 USD, sessions 1.50 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-05
status: done
depends_on: [C004-T-020, C004-T-021]
implements: [C004-REQ-206, C004-NFR-302, C004-NFR-104]
satisfies_ac: [C004-AC-206.1]
verified_by: [C004-TS-208, C004-TS-209]
components: [C004-COMP-012, C004-COMP-017]
risk_refs: []
estimate: S
report: { commit: ee248e05, completed_at: 2026-12-19, notes: "Six sessions at 1.50 USD cap, 5.7430 USD notional of 8; C004-TS-208 3 of 3; C004-TS-209 pass, planted defects scoped 6 against whole phase 6" }
---

# C004-T-022 — Planted-defect eval pair, three runs per brief (cap 8 USD, sessions 1.50 USD)

## Intent

Run the critic on the one planted-defect fixture three times with the scoped brief and three times with the whole-phase brief,
one session per runner call, and record whether the scoped sum of planted defects found is no lower than the whole-phase sum
(C004-TS-209) and whether C004-TS-208 passes in 3 of 3 scoped runs (C004-DOD-012). **Cap: 8 USD for the task, 1.50 USD per
session** (C004-NFR-104). The result decides, with C004-T-024, whether C004-T-029 may start.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result file of each session, labelled `c004-t022` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010 for this task; the pair record of C004-DOD-012 per brief: runs, result files, defects found, C004-TS-208 per scoped run, the two sums |

## Preconditions

- C004-T-020 and C004-T-021 done; the critic, `critique-rubrics` and `sdd-conventions` committed and unchanged until the last run.
- Clean tree, bundle rebuilt and committed, `npm test` passing (§1 rule 6 of `10-strategy.md`).

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t022 --task C004-T-022 --limit 8 --next-cap 1.50`;
   call only after `next session: start`.
2. Call the runner once per session with `--runs 1 --only <row ID> --auth subscription --label c004-t022 --task C004-T-022`,
   alternating the rows; after each call copy the script's table into the evidence.
3. A seventh session starts only to replace one failed run and only while the script says `start` (sum at most 6.50 USD).
4. Grade C004-TS-208 per scoped run and C004-TS-209 on the two sums, across the result files of each row.
5. Record the outcome: both pass; or C004-TS-208 at 2 of 3, recorded as a proposed waiver for P-01 at the gate, no 10-run check;
   or a fail of C004-TS-209 or C004-TS-208 below 2 of 3: the task is `done` with the failure recorded, and the conductor is told
   that C004-T-029 must not start (C004-REQ-209 rationale).
6. Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs <pair case file> --tier dev --runs 1 --only <row ID> --auth subscription --label c004-t022 --task C004-T-022`, once per session
- `node evals/harness/task-spend.mjs --label c004-t022 --task C004-T-022 --limit 8 --next-cap 1.50` after the last call
- The script's file list equals the result files that the task added under `evals/results/`

## Done when

- [ ] Six counted sessions ran, each with `caps.usd` 1.50, and the task sum is at most 8 USD, failed and repeated sessions included
- [ ] The pair record states the two sums, C004-TS-209 `pass` or `fail`, and C004-TS-208 per scoped run
- [ ] Every session stands in the table of C004-DOD-010
