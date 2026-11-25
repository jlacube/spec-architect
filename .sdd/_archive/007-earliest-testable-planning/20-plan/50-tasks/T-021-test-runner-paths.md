---
id: C007-T-021
title: "Test runner passes relative paths, so the test command stays below the Windows limit"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-01
status: done
depends_on: []
implements: [C007-REQ-122]
satisfies_ac: [C007-AC-122.1]
verified_by: [C007-TS-144, C007-TC-138, C007-TC-139]
components: [C007-COMP-09]
risk_refs: [C007-RISK-025]
estimate: S
report: { commit: a63f8b4, completed_at: 2026-11-24, notes: "Relative test paths in the three node --test calls; 333 test files, about 15,960 characters on the command line (26,584 with absolute paths); C007-TC-138 red before and green after the edit, on Node v22.22.3 and v20.20.2; npm run check 10 of 10 PASS on Node v22.22.3, no coverage batch lost" }
---

# C007-T-021 — Test runner passes relative paths, so the test command stays below the Windows limit

## Intent

`scripts/test.mjs` gives `node --test` every test file by its absolute path on one command line. The test files that this plan adds
would push that line above the 32,767 characters of Windows, and no test would run. The runner already works in the repository root, so
this task has it pass paths relative to that root (Q-testrunner-01, "Relative paths"; C007-ADR-004 items 6 and 7). The task builds no behaviour of the rule; it is linked to
the scenario of C007-T-001, the first task whose tests need the room.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `scripts/test.mjs` | the test files in the three `node --test` calls (parallel run, coverage batches, timing run) as paths relative to `root` |
| add | `tests/unit/check/test-runner.test.ts` | the check of the limit |

## Preconditions

- G3 of CHG-007 approved.
- Node.js 22.22.3, with the installs that `handoff.md`, Rules, "Build and tests", names: the coverage step of `npm run check` is part of the Verification.

## Step outline (no production code)

1. Write the check first: in a temporary folder whose path is long, a copy of what the runner needs (`scripts/test.mjs`, `plugin.json`,
   `tests/no-network.mjs`, links to the packages in `node_modules`, as `makeCopy()` of `tests/integration/contracts/claude-behaviour.test.ts` does) and generated
   test files of one passing test each: so many that their absolute paths together have more than 32,767 characters, and their relative
   paths fewer. One of them stands at the place of the timing test. The test asserts both sums, runs the copy's runner and expects exit code 0 and the
   number of tests. No path of the copy is longer than Windows allows for a file. The environment of the run has neither `NODE_TEST_CONTEXT`,
   `SDD_TEST_OUTDIR`, `SDD_TEST_COVERAGE` nor `NODE_V8_COVERAGE`. A second run of a few files sets `SDD_TEST_OUTDIR` to a folder outside the root and passes
   too (C007-TC-138). The folders are removed in `finally`.
2. Run it on REF-WIN: it fails, because the copy's runner ends with exit code 1 and reports no test but that of the timing file. The runner does not print
   the cause, so the check shows it: after the two sums and before the copy's runner, it spawns `node --test` with the absolute list itself and
   asserts `error.code` as `ENAMETOOLONG` on Windows.
3. Change the arguments of the three calls, at the call; a file outside the root keeps its absolute path. The list of files stays absolute inside the
   runner, because the timing selection reads it; the filters, the order, the batches and the printed lines stay.
4. Coverage mode: `scripts/check/coverage-raw.mjs` compares the test files of a batch with the absolute paths of the raw files (`missingTestFiles()`
   of `scripts/check/coverage.mjs`), so it keeps getting absolute paths, at most 16 per call. Neither script is edited. A relative path there
   would report each batch as lost.
5. Run the check on Node.js 20 too, where it is installed: the runner serves both versions (C001-ADR-006).
6. Commit the runner and its check. The report note gives the number of files and of characters that the test command has now.

## Verification

- `npm test -- unit/check`
- `npm test -- contracts`
- `npm test -- unit/replay`
- `npm run check` on Node.js 22.22.3: the steps "unit and integration tests" and "lint fixtures" pass, and the coverage step is `PASS` with figures
- `git diff --stat HEAD -- scripts` before the commit lists `scripts/test.mjs` only

## Done when

- [ ] The check failed before the edit and passes after it
- [ ] `npm run check` ends with `PASS` for every step; no coverage batch is reported as lost
- [ ] No other file under `scripts/` changed
- [ ] Progress reported
