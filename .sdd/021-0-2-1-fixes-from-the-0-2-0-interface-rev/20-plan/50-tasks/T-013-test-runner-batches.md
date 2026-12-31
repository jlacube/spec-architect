---
id: C021-T-013
title: "Run the test files in batches, so that the test command stays below the Windows limit"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-01
status: done
depends_on: []
implements: [C021-REQ-103]
satisfies_ac: [C021-AC-103.1]
verified_by: [C021-TC-077, C021-TC-078]
components: []
risk_refs: [C021-RISK-005, C021-RISK-006, C021-RISK-015]
estimate: L
report: { commit: e344b6c4, completed_at: 2026-12-31, notes: "Baseline check on unchanged tree exit 0 (653 files, 4228 tests, 0 fail); changed tree check exit 0: 653 files, 2 batches (596+56) plus 1 timing file, longest command line 29950 chars, 4232 tests 0 fail, coverage 96.80% lines" }
---

# C021-T-013 — Run the test files in batches, so that the test command stays below the Windows limit

## Intent

`scripts/test.mjs` starts all parallel test files with one command line. The new test files of this change would push it over the 32,767
characters that Windows allows, and from C021-T-002 on no full check could run. This task cuts the list into batches (Q-testrunner-01,
C021-ADR-004). It builds no behaviour of the spec: it is linked to C021-REQ-103, a requirement of C021-T-002, the first task whose tests no
longer fit.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `scripts/test.mjs` | the parallel run without coverage starts `node --test` once per batch |
| modify | `tests/unit/check/test-runner.test.ts` | C021-TC-077 and C021-TC-078; the present test (C007-TC-138) keeps its assertions |

## Preconditions

- G3 approved; no uncommitted change of another session in the two target files.
- The set-up of `handoff.md`, Rules, "Set-up".

## Step outline (no production code)

1. Run `npm run check` on the unchanged tree. If a step fails, change nothing, set the task `blocked` and tell the conductor: the fault is older
   than this change (C021-RISK-006).
2. Write C021-TC-077 (cut by length) and C021-TC-078 (failed batch) on the runner copy that the test file already makes, and see them fail: with
   relative paths that are together longer than the Windows limit, the runner of today starts none of the parallel files.
3. Cut the list of parallel files, in its present order, into as few batches as the length allows. What counts is the length of the whole
   command line: the path of Node, the options, the flags of the caller and the file paths, with separators and quotation marks. The limit is
   30,000 characters. A list that fits stays one run, as before.
4. Run the batches one after the other. A failed batch does not stop the later ones, and the run then ends with an exit code other than 0.
   A batch that does not start has failed: print the code of its error, and count a missing status as a failure, as coverage mode does
   (`scripts/test.mjs:265`). When the flags of the caller alone reach the limit of step 3, each batch holds one file and is started all the
   same.
   Print one line per batch with its number, the number of batches and its number of files.
5. Leave the rest as it is: the filters, the batches of coverage mode, the timing files, which run alone at the end, and the check for network
   calls, which comes after all of them. Node prints its totals once per batch; the runner does not add them up.
6. Run the checks below and commit both files. The report note gives the number of test files, the number of batches and the length of the
   longest command line.

## Verification

- `npm test -- unit/check`
- `npm test -- contracts`: green without an edit; it starts the runner on a copy and reads its output
- `npm run check`: exit 0, every step `PASS`, no coverage batch reported as lost
- `git diff --stat HEAD -- scripts` before the commit lists `scripts/test.mjs` only

## Done when

- [ ] The full check passed on the unchanged tree, and its result stands in the report note
- [ ] C021-TC-077 and C021-TC-078 failed before the edit and pass after it; C007-TC-138 passes with its assertions unchanged
- [ ] Read in the changed `scripts/test.mjs`: a batch without a status counts as failed wherever the results of the batches are joined, and the
      code of its error is printed
- [ ] The full check on the changed tree passed, coverage step included
- [ ] Coverage mode and the timing files run as before
