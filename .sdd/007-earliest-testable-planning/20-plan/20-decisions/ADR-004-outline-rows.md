---
id: C007-ADR-004
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-004 — One test per Examples row, compared with the Examples of the spec

## Context and problem

C007-DOD-001 and C007-DOD-005 ask for a case per Examples row. The 43 untagged outlines have about 280 rows, most of them prose;
71 scenarios are untagged. The constitution asks for one integration test file per scenario. A row that is left out, or that a revision
changes, is noticed by nobody when the rows are copied into the tests.

One file per scenario has a second effect. `scripts/test.mjs` gives `node --test` every test file by its absolute path on one command
line (`:266`). The 71 files here and the ten other new test files of the plan lift that line above the 32,767 characters that Windows
allows; no test then runs, and C007-DOD-001 cannot be met on REF-WIN (CR-1, `../90-critic-report.md`).

## Considered options

`OA-007-outline-rows.md` (C007-OA-007) scores five candidates and presents three:

- **A — Table per file, compared with the spec** (recommended, 4.70).
- **C — Built from the prose** (3.90).
- **B — Table per file, copied** (3.70).

For the test command P-01 chose among the options of Q-testrunner-01 (`../questions-log.md`, round 2; four candidates, unscored): relative
paths (recommended), batches of files, fewer test files. Fewer files would undo item 1.

## Decision outcome

**A.** It keeps the form that the tests of CHG-005 and CHG-006 have and adds the one check that makes C007-DOD-001 provable. For the test
command: **relative paths** (P-01, 2026-11-24).

1. **Files.** `tests/integration/chg007/<TS-ID>.test.ts`, one per untagged scenario of the three capabilities (71), the five
   rubric scenarios and C007-TS-152 included.
2. **Helper.** `tests/integration/chg007/outline.ts` reads the Examples of a scenario from its `acceptance.md`, found by
   `tests/helpers/spec-file.ts`, and splits the cells with `splitCells()`, so `\|` is read as in a plan. It registers one
   `test()` per row, named by the TS ID, the number of the row and its cells, and one `test()` that compares the rows of
   the file with those of the spec, cell by cell and in order.
3. **Rows.** A row of a test file holds the cells as the spec has them and what builds its plan. The builders share one plan
   fixture per profile in `tests/integration/chg007/` with named edits (a cell, a row, a table, a status); no builder
   interprets the prose.
4. **Runs.** Lint scenarios run in process (`runInProcess`); scenarios with `gate`, `change`, `hash`, `stale` or `archive` run the
   bundle (`runBundled`), as the acceptance head of C007-CAP-03 asks for the CLI of the source plugin.
5. **Completeness of files.** The last test task adds one test that reads the untagged scenario IDs of the three capabilities and
   asks for a file of each name.
6. **Test command.** The three `node --test` calls of `scripts/test.mjs` (parallel run `:266`, timing run `:267`, coverage batch `:248`) get each
   file relative to the root, which is the working folder of all three already. The list `files` (`:198`) stays absolute, and the paths are
   made relative at the call: the timing selection (`:215`) and the coverage check (item 7) read absolute ones. A file outside the root (an
   output folder that `SDD_TEST_OUTDIR` names) keeps its absolute path; `scripts/check.mjs` sets that variable to folders under the root only
   (`:43`, `:62`). C007-T-021 makes the edit, with its own check, before a task adds a test file.
7. **Who takes a relative path.** Read on 2026-11-24, without a run; the coverage step of `npm run check` in C007-T-021 proves it:

   | Reader | Relative test files |
   |---|---|
   | `node --test`, also in a coverage batch | yes; a process writes its scripts as file URLs into the raw file, whatever form the argument had |
   | `scripts/check/coverage-raw.mjs` (`test.mjs:253`) | **no.** It compares them as text with the paths of those URLs (`:46`, `:63`; `missingTestFiles()`, `coverage.mjs:119-123`). With relative ones each batch counts as lost, `coverage/lcov.info` is not written and the step fails. It keeps the absolute paths: 16 files per call |
   | `scripts/check/coverage.mjs` | gets no test file. The `SF:` paths of the lcov file may have either form (`srcPath()`, `:34-39`) |
   | Coverage mode as a whole | yes, with the one exception of the second row; batches, lcov files and printed lines stay |
   | Tests that start the script (`tests/integration/contracts/claude-behaviour.test.ts:67`, `tests/unit/replay/expect.test.ts:207`) | not touched: they match test names and the message of an empty selection, no path of a test file |

## Consequences

- Good: the number of cases in the report equals the number of rows; C007-DOD-001 and C007-DOD-005 are read from the test report.
- Good: a revision of an Examples table fails the test of its scenario until code and test follow.
- Good: the length of the test command no longer depends on the path of the checkout, so the clean checkout of C007-T-019 can start it too. With
  412 files it loses 32 characters per file at `C:\Sandbox\ClaudeCode\Architect`: about 36,300 become about 23,100 from the figure recorded
  in CHG-006, about 33,200 become about 20,000 by the count of CR-1.
- Bad: the limit itself stays. About 180 more files of this length fit; a later change that needs more has to run the files in batches, the
  second option of Q-testrunner-01.
- Bad: one file more is in scope, `scripts/test.mjs`, that the scope list of ideation §5 does not name. P-01's answer adds it; C007-DOD-013 does
  not exclude it. A fault in it stops every test of the repository.
- Bad: the spec text is an input of `npm run check`, so editing an Examples cell for style needs the test file too. The archive
  moves the file, and the helper finds it there.
- Bad: 280 cases. Lint rows in process cost a fraction of a second each; the about 60 rows with the bundle start a process per
  command, so they share a built workspace by copy where the Given is the same.
- Affects C007-COMP-06, C007-COMP-07, C007-COMP-08; constraint C007-CON-06 (no builder reads a demo row).
