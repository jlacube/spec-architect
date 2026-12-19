---
id: C004-T-021
title: "Planted-defect pair case file, cap exception rows and the task-spend script"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-05
status: done
depends_on: [C004-T-013]
implements: [C004-REQ-206, C004-NFR-104, C004-NFR-302]
satisfies_ac: [C004-AC-206.1]
verified_by: [C004-TS-208, C004-TS-209]
components: [C004-COMP-017]
risk_refs: []
estimate: M
report: { commit: 7d4a8827, completed_at: 2026-12-19, notes: "Pair case file with one fixture and two rows at 1.50 USD session cap, cap-exceptions total 98, task-spend script with its tests; verification prints an empty table, sum 0, next session start" }
---

# C004-T-021 — Planted-defect pair case file, cap exception rows and the task-spend script

## Intent

Build what the pair and every other eval task of the plan need before a session is paid for: the one planted-defect fixture
with its scoped-brief and whole-phase-brief rows (C004-NFR-302; CAP-02 acceptance, Planted-defect fixture), the two cap
exception rows at 1.50 USD (C004-IF-007), and the read-only task-spend script of C004-ADR-005 with its test.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/cap07/` › the pair case file and its fixture | one fixture after a review baseline and a fix round that modified the requirement; the input pack written by `sdd pack`; grading as `evals/cap07/calibration.eval.mjs` grades, across the result files of each row (C004-ADR-005 item 4) |
| modify | `evals/harness/caps.mjs` › `CAP_EXCEPTIONS` | two rows with `sessionUsd` 1.5 and `rerunUsd` null, modelled on `C007-run-F` (E-158) |
| modify | `tests/integration/cap06/cap-exceptions.test.ts` | literal, total 98 (96 after CHG-020, plus two; D-002), the null-`rerunUsd` and `sessionUsd` lists (`30-impact/regression-set.md` §3) |
| add | `evals/harness/task-spend.mjs` | C004-ADR-005 item 1: rows of the C004-DOD-010 table, sum, `next session: start` or `stop`, exit 0, 1 or 2 |
| add | `tests/unit/evals/task-spend.test.ts`, `tests/unit/evals/chg004-pair.test.ts` | the script on fixture result files and a fixture ledger; the case file: one fixture, two rows, grading over three files per row |

## Preconditions

- C004-T-013 done (`sdd pack` writes the fixture's pack).

## Step outline (no production code)

1. Build the fixture with its two planted defects, one in the changed ID and one in a linked ID of another file; write its pack
   with the built CLI and keep it as fixture data.
2. Write the two rows: scoped brief names the pack; whole-phase brief reviews the phase.
3. Add the two exception rows after the case file exists; update the pinning test in list order.
4. Write the script with Node built-ins only; it reads results by label through `loadResults()` and adds ledger-only
   sessions whose spend check failed.
5. Test both; commit. No paid session in this task.

## Verification

- `npm test -- cap-exceptions`, `npm test -- unit/evals`
- `node evals/harness/task-spend.mjs --label c004-t021 --task C004-T-021 --limit 5 --next-cap 0.50` prints an empty table, sum 0 and `next session: start`

## Done when

- [ ] The case file has one fixture and two rows, each at the 1.50 USD session cap by its exception row
- [ ] The pinning test holds the two rows and the total 98
- [ ] The script's tests pass, including a ledger-only session and the stop decision
