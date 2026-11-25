---
id: C007-T-010
title: "Plan checks of the planner runs on the one reader"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-04
status: done
depends_on: [C007-T-003]
implements: [C007-NFR-601, C007-REQ-104]
satisfies_ac: [C007-AC-104.1]
verified_by: [C007-TS-152]
components: [C007-COMP-09, C007-COMP-06]
risk_refs: [C007-RISK-007, C007-RISK-008, C007-RISK-010]
estimate: L
report: { commit: aaa7096, completed_at: 2026-11-25, notes: "C007-TS-152 passes, 19 rows; 25 pairs of scenario and run each with a function, a passing plan and an altered plan that fails it; one reader of demo rows (its fields cells, header and globalItems came with T-002); npm run check 10 of 10. Outside the targets: tests/unit/evals/chg007-good-plans.ts, the hand-written plans of the supporting test" }
---

# C007-T-010 — Plan checks of the planner runs on the one reader

## Intent

Write the functions that grade a planner's plan, one per scenario, on the reader that the lint uses, and prove each of them on files
before a session is paid for (C007-ADR-001 items 5 and 6; C007-ADR-002 items 4 to 6).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg007/plan-checks.ts` | one function per scenario of the runs F, L and R; the entries of the Ordered task list; the measure of C007-NFR-601 |
| add | `evals/harness/ts-module.mjs` | loader that bundles a TypeScript entry into `build/evals/`, imports it and removes it |
| add | `tests/unit/evals/ts-module.test.ts`, `tests/unit/evals/chg007-plan-checks.test.ts` | supporting tests |
| add | `tests/integration/chg007/C007-TS-152.test.ts` | the 19 rows |
| modify | `evals/README.md` | one line: the CHG-007 cases need the root `npm install` |

## Preconditions

- C007-T-003 done: the reader serves both profiles.

## Step outline (no production code)

1. Write C007-TS-152 on two file texts with the changes of each row; run it: it fails.
2. Write the reader of the entries (C007-IF-01 §4) and the supporting test that holds it equal to LINT-HAND-002 on a hand-off whose
   entries have no path.
3. Write the call of the entry point by C007-ADR-002 item 5 and the measure: the first entry-point demo, the entries before its carrier
   task, the percentage, the result.
4. Write the remaining functions by the Then steps of their scenarios. Each takes the texts of the plan files, the lint findings, the spec data
   and, for R, the plan before the session, and returns failure texts that start with its TS ID. Rows are read through
   `src/lint/demo-table.ts` only; the dependencies of C007-TS-113 come from where its last step says.
5. Write for each run a good plan by hand that passes all its functions, and for each function one altered plan that fails that one.
6. Write the loader with the esbuild options of `scripts/generate.mjs`; a build error stops the import with its text. Commit.

Imports in the tests of this task:

- `evals/` is not in the `include` of `tsconfig.json`, and esbuild checks no types: `plan-checks.ts` is type-checked only through the tests that
  import it. So `C007-TS-152.test.ts` and `chg007-plan-checks.test.ts` import it statically, and it locates no file by its own place.
- An eval module that locates files by its own place, as the loader `ts-module.mjs` does, is imported at run time by file URL, as
  `tests/unit/evals/toy-g3.test.ts` does: the test build bundles static imports into `build/tests/`, where its place is another one.

## Verification

- `npm test -- chg007`
- `npm test -- unit/evals`
- `npm run check`

## Done when

- [ ] C007-TS-152 passes, one case per Examples row
- [ ] Each of the 25 pairs of scenario and run has a function, a passing plan and an altered plan that fails it
- [ ] No second reading of a demo row exists in `evals/` (C007-CON-06)
- [ ] `npm run typecheck` covers `plan-checks.ts` through a static import of a test
- [ ] Progress reported
