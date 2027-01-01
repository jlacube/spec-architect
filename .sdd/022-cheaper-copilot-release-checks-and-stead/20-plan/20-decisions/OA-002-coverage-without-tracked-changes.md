---
id: C022-OA-002
artifact: plan/option-analysis
change: CHG-022
phase: 20-plan
status: draft
title: "Coverage without a change to a shipped bundle"
---
# C022-OA-002 — Coverage without a change to a shipped bundle

## Problem

A coverage run has to measure `src/` also in the processes that run the two shipped bundles, without writing to them (C022-REQ-107). Today it writes
bundles with a source map over them (`scripts/test.mjs:157`). What is measured and the thresholds stay (C001-NFR-502). The ideation names two ways, a
copy of the repository and an override of the two paths, and leaves the choice to the plan (ideation §8).

Statements about Node and V8 are general knowledge unless a file is cited. None was tried.

## Criteria

| Criterion | Weight |
|---|---|
| Working tree safe at any moment (C022-REQ-107) | 30% |
| Same measurement as today (C001-NFR-502) | 30% |
| Few unknowns and a small edit | 20% |
| Little time and disk space | 20% |

## Candidates

- **A — Map kept beside:** the tests run the shipped bundles as they are. The mapped bundles are built into a folder under `build/`, and their map is
  used only when the raw coverage is turned into lines.
- **B — Copy of the repository:** the run works in a copy under `build/`, in which the mapped bundles stand at the usual paths.
- **C — Override of the two paths:** a variable names the mapped bundles, and every reader honours it.
- **D — Redirect at load:** a preload makes Node load the mapped bundle when a process starts the shipped one.
- **E — Tests only:** coverage of the test processes alone, without the processes that run a bundle.

## Scores

| Candidate | Working tree safe | Same measurement | Few unknowns | Time and disk | Weighted |
|---|---|---|---|---|---|
| A — Map kept beside | 5 | 4 | 4 | 5 | 4.50 |
| B — Copy of the repository | 4 | 5 | 2 | 2 | 3.50 |
| C — Override of the two paths | 5 | 2 | 1 | 5 | 3.30 |
| D — Redirect at load | 5 | 3 | 2 | 3 | 3.40 |
| E — Tests only | 5 | 1 | 5 | 5 | 3.80 |

- **A.** V8 notes positions in the text of a script, and both bundles have the same text except for the line with the map. The raw file keeps the map in
  a part of its own, `source-map-cache`, which `scripts/check/coverage-raw.mjs:45` already reads, so the map can be added there. Measurement 4: a test
  that builds the same source in another folder is counted too. No test file changes, and the raw files get smaller.
- **B.** Measures as today. Working tree 4: the copy needs links to `node_modules`, and a removal that follows a link would delete the real packages.
  Unknowns 2: only a whole coverage run shows which tests fail in a copy without `.git` and below another repository. Each run writes more than 5,600
  files, which the virus scanner reads.
- **C.** 33 files under `tests/` name a bundle or its folder, and the list of survey E-24 is not complete. Packages that tests generate carry a copy of the
  shipped CLI (`tests/integration/cap03/package.test.ts:146`); processes started from them would no longer be measured.
- **D.** Loader hooks run in each of some 7,000 processes, and copies of a bundle in a temporary folder are not redirected.
- **E.** The smallest edit, but the code that only a started CLI reaches counts as uncovered.

## Sensitivity

A leads B by 1.00. B passes A only when the weight of "Same measurement" goes above 65%, with the others in their present ratio. The ranking depends on a
fact and not on a weight: if the map cannot be added afterwards, A is impossible. Trial 6 of C022-ADR-002 decides that in minutes.

## Presented

1. A — Map kept beside (Recommended)
2. B — Copy of the repository

## Recommendation

**A**, because a run that never writes near a shipped bundle needs no protection, no copy and no change to a test, and one short trial shows whether it
measures the same. B takes its place if the trial fails.

## Rejected

- C — Override of the two paths: many edits from a list that is not complete, and packages made by tests drop out of the measurement.
- D — Redirect at load: work in every process start, and copies of the bundles are missed.
- E — Tests only: changes what the threshold measures, which C001-NFR-502 and the specification do not allow.
