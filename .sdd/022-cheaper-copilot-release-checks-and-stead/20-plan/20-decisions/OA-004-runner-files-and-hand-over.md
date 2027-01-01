---
id: C022-OA-004
artifact: plan/option-analysis
change: CHG-022
phase: 20-plan
status: draft
title: "Files of the test runner and the way to the project check"
---
# C022-OA-004 — Files of the test runner and the way to the project check

## Problem

The test runner gets limits, a progress line and the process list. Three questions belong together: one file or several, where the code of
C022-COMP-003 stands, and how running times, ended files and outputs held open get to `scripts/check.mjs`. Scenarios give planted values to single
functions (C022-TS-104, C022-TS-120, C022-TS-123, C022-TS-129), but `scripts/test.mjs` starts a run as soon as it is loaded. The unsteady tests and the
stability command use the process list too. One existing test runs a copy with `scripts/test.mjs` alone (`tests/unit/check/test-runner.test.ts:40`,
`:129`).

## Criteria

| Criterion | Weight |
|---|---|
| Parts can be tested with planted values, without a run | 30% |
| Output of the runner stays, also in a terminal | 25% |
| Existing copies of the runner need little change | 20% |
| Small, with the means the scripts use today | 25% |

## Candidates

- **A — Modules beside, result file:** `scripts/test.mjs` stays the command; its parts are modules in `scripts/check/`. The runner leaves a file with its
  figures, and the project check reads it.
- **B — Single file, output read:** everything stays in `scripts/test.mjs`; the project check reads the figures from the runner's output.
- **C — One process:** the project check loads the runner as a module and gets the figures as a return value.
- **D — TypeScript modules, result file:** as A, but in TypeScript and bundled before each use, as the package generator is.
- **E — Modules beside, messages:** as A, but the runner sends the figures to the project check through Node's message channel.

## Scores

| Candidate | Testable parts | Output stays | Existing copies | Small | Weighted |
|---|---|---|---|---|---|
| A — Modules beside, result file | 5 | 5 | 4 | 4 | 4.55 |
| B — Single file, output read | 2 | 2 | 5 | 3 | 2.85 |
| C — One process | 4 | 3 | 3 | 2 | 3.05 |
| D — TypeScript modules, result file | 5 | 5 | 2 | 2 | 3.65 |
| E — Modules beside, messages | 5 | 4 | 4 | 3 | 4.05 |

- **A.** `scripts/check/coverage.mjs` and `coverage-raw.mjs` are such modules already, and tests import the first (`tests/unit/check/coverage.test.ts:14`).
  The runner already keeps a file beside its output folder, the log of network calls (`scripts/test.mjs:211`).
- **B.** To read the output, the project check has to put a pipe in place of the terminal, and Node then prints in another form.
- **C.** The runner ends its process at several places (`scripts/test.mjs:43`, `:347`, `:350`), which would end the whole check.
- **D.** One more build step before every run, also in the copies.
- **E.** The project check would have to start the runner without waiting, and a runner that breaks off leaves nothing to read.

## Sensitivity

A is at least as good as E on every criterion, so no weight changes the order of the two. E would lead only if a file could not be read reliably after the
step, and nothing points to that.

## Presented

1. A — Modules beside, result file (Recommended)
2. E — Modules beside, messages

## Recommendation

**A**, because it repeats two patterns that the scripts already have and lets each rule be tested without a run.

## Rejected

- B — Single file, output read: changes the output in a terminal, and its parts cannot be loaded alone.
- C — One process: an end of the runner would end the check.
- D — TypeScript modules, result file: a further build step for a few small modules.
