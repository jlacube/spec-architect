---
id: C023-OA-003
artifact: ideation/option-analysis
change: CHG-023
phase: 00-ideation
status: draft
title: "The tests that start the test runner itself"
---

# C023-OA-003 — The tests that start the test runner itself

## Problem

`tests/unit/check/test-runner.test.ts` runs `scripts/test.mjs` on copies with hundreds of generated test files. It starts about 785 processes per
suite run with the uncommitted work of C021-T-013, about 160 without it (survey E-03, E-04); the full check runs the suite twice. It would be the
largest single source of process starts. The numbers follow from the loops: 62,000 / 172 gives 361 files for C021-TC-077, 45,000 / 172 gives 262 for
C021-TC-078, and about 149 for C007-TC-138, plus a second short run and the timing files.

P-01's target says "same tests". These tests prove that a test list too long for one Windows command line is still run in full, and that a failed
batch fails the run. The assertions are fixed by approved test plans (C007-TC-138, C021-TC-077, C021-TC-078).

**Link to C023-OA-001:** when the runner groups test files, its command line names about 60 group files instead of 653 test files. The tests must then
say what they check: the groups, the batches, or both. They have to change in CHG-023 in any case.

## Criteria

| Criterion | Weight |
|---|---|
| Fewer process starts | 35 % |
| Proves the same behaviour | 35 % |
| Does not disturb CHG-021 | 20 % |
| Small change | 10 % |

## Candidates

- **A — Check the cut as a function:** the cut into groups and batches becomes a function that the test calls with the same long lists, up to the same
  lengths. A few small real runs stay: one with several short batches, one with a failing batch, one that does not start.
- **B — Leave them as they are.**
- **C — Change them now in CHG-021:** as A, through a revision of the approved plan of CHG-021 before C021-T-013 is committed.
- **D — Run them once per full check:** unchanged, but left out of the coverage run.
- **E — Remove them.**

## Scores

| Candidate | Fewer process starts | Proves the same behaviour | Does not disturb CHG-021 | Small change | Weighted |
|---|---|---|---|---|---|
| A — Check the cut as a function | 5 | 4 | 5 | 3 | 4.45 |
| B — Leave them as they are | 1 | 5 | 5 | 5 | 3.60 |
| C — Change them now in CHG-021 | 5 | 4 | 1 | 2 | 3.55 |
| D — Run them once per full check | 3 | 4 | 5 | 4 | 3.85 |
| E — Remove them | 5 | 1 | 5 | 5 | 3.60 |

- **A** loses one proof: a full real run with a command line close to the Windows limit. The suite itself is such a run as long as its list is long;
  with groups it no longer is. One real run with few files and long flags can keep it; the specification settles it.
- **C** saves about 1,250 starts per full check until CHG-023 is built, but stops C021-T-013 for a revision and a gate.
- **D** changes what the coverage step runs; `scripts/test.mjs` is outside the measured `src/`, so the threshold would not move (inference).

## Sensitivity

A leads D by 0.60 and keeps the lead for any weight of the first criterion above about 7 %. If "Proves the same behaviour" weighed far more than all
else, B would lead; then the 70 % would depend on how far the runner's own grouping lowers the nested runs. No near tie.

## Presented

1. **A — Check the cut as a function** (4.45), recommended
2. **B — Leave them as they are** (3.60)
3. **C — Change them now in CHG-021** (3.55)

D scores higher than B and C, but it is only half of A. B and C are shown because they answer what P-01 may prefer: no change to these tests, or the
saving at once.

## Rejected

- **D — Run them once per full check** — halves the starts where A removes nearly all, and gives the two suite runs different contents.
- **E — Remove them** — loses the proof; "same tests" is P-01's target.
