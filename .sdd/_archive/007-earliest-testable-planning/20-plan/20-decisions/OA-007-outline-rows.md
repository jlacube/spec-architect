---
id: C007-OA-007
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "How the Examples rows become test cases"
---

# C007-OA-007 — How the Examples rows become test cases

## Problem

C007-DOD-001 and C007-DOD-005 ask for "each Examples row a case of its own". The 43 untagged outlines of C007-CAP-01 and
C007-CAP-03 have about 280 rows, most of them prose that names a plan to build ("a demo row whose After is blank"); the longest have 24, 20,
19 and 18. The constitution asks for one integration test file per scenario, named by its TS ID. Open: how the rows are written
in a file and how a lost or altered row is noticed.

What binds the choice: rows changed often during the spec phase (critic editions 1 to 4), and a revision after G3 is possible.
Today rows are copied into an array and looped over with one `test()` each (`tests/integration/chg005/C005-TS-124.test.ts:7-26`,
"verbatim" by comment in `tests/integration/cap04/TS-405.test.ts:6`); one test counts its rows
(`tests/integration/cap11/TS-1125.test.ts:37`), one reads them from the spec (`tests/integration/cap06/checklist.test.ts:98-117`).

## Criteria

| Criterion | Weight |
|---|---|
| Every row a visible case | 30% |
| No row lost or altered against the spec | 30% |
| Readable tests and failures | 20% |
| Run time | 10% |
| Holds in a revision and after the archive | 10% |

## Candidates

- **A — Table per file, compared with the spec:** one file per TS ID; each row of the test table holds the cells of the spec row and
  the builder of its plan; one `test()` per row; one more compares the cells with the Examples of `acceptance.md`.
- **B — Table per file, copied:** A without the comparison, as most tests do today.
- **C — Built from the prose:** a test reads the Examples and a small grammar turns each prose cell into a plan.
- **D — One test per scenario:** a loop over the rows inside one `test()`.
- **E — One file per row.**

## Scores

| Candidate | Every row a visible case | No row lost or altered against the spec | Readable tests and failures | Run time | Holds in a revision and after the archive | Weighted |
|---|---|---|---|---|---|---|
| A — Table per file, compared with the spec | 5 | 5 | 4 | 4 | 5 | 4.70 |
| B — Table per file, copied | 5 | 2 | 4 | 4 | 4 | 3.70 |
| C — Built from the prose | 5 | 5 | 1 | 4 | 3 | 3.90 |
| D — One test per scenario | 2 | 2 | 4 | 5 | 4 | 2.90 |
| E — One file per row | 5 | 3 | 1 | 2 | 4 | 3.20 |

- **A:** *Readable 4* — the spec cell is the name of the case. *Time 4* — one lint run in process per row.
- **B:** *Lost 2* — a row that a revision adds is noticed by no test.
- **C:** *Readable 1* — the grammar is a second spec, and a cell that it misreads builds the wrong plan without a word.
- **D:** the first failing row hides the rest, and the report shows one case.
- **E:** about 280 files for 43 outlines, against one file per scenario.

## Sensitivity

A is at least level with B and C on every criterion, so no weight puts one of them first. B and C change places when "No row
lost or altered" weighs less than about 23 %; that does not touch the recommendation. B draws level with A only if its score
on that criterion rose to 5, that is, if the spec could not change any more, which the revision procedure excludes.

## Presented

1. A — Table per file, compared with the spec (Recommended)
2. C — Built from the prose
3. B — Table per file, copied

## Recommendation

**A.** The habit of the repository with one comparison added, so that a row of the spec without a case fails. No near tie.

## Rejected

- D — One test per scenario: no row is a case of its own (C007-DOD-001).
- E — One file per row: against one file per scenario, and unreadable.
