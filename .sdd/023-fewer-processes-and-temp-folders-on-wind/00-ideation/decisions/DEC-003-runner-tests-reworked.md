---
id: C023-DEC-003
artifact: ideation/decision
change: CHG-023
phase: 00-ideation
status: accepted
title: "The runner's own tests are reworked here, and the baseline is the state after C021-T-013"
---
# C023-DEC-003 — The runner's own tests are reworked here, and the baseline is the state after C021-T-013

## Context

`tests/unit/check/test-runner.test.ts` starts about 785 processes per suite run once C021-T-013 is committed, about 160 before (survey E-03, E-04).
That is the largest single source found, and it also moves the starting point of the 70 % target.

## Decision

1. CHG-023 reworks these tests: the splitting of a long test list is checked as a function with lists of the same length, and a few small real runs
   stay.
2. Conditions under C2 (Q-nested-02): every assertion stays, which means that each fact an assertion checks today is still checked, by the function
   check or by a smaller real run. One real run over the Windows length limit stays. Each planted fault that fails an old test fails the new one. A test
   that does not meet these conditions stays as it is. The specification holds a table with one row per present assertion: the fact, its new place, and
   the planted fault that proves it.
3. CHG-021 goes on unchanged.
4. The commit of C021-T-013 is baseline A of `../ideation.md`, section 4: for the 70 %, and under C1 for the duration too. The starts are also reported
   against the state before it; that figure is derived, not measured.

## Options considered

The five candidates of C023-OA-003. Presented: rework in CHG-023 (chosen); leave as they are; rework now in CHG-021. For the baseline: after
C021-T-013 (chosen), or before it.

## Consequences

- Until CHG-023 is built, each full check starts about 1,250 processes more than before C021-T-013 (derived).
- The text of C007-TC-138, C021-TC-077 and C021-TC-078 changes; the facts they check stay, as item 2 says. How other edited tests are judged: goal G-2
  of `../ideation.md`.
- The extra starts make the 70 % easier to reach; the second figure keeps that visible.

## Decided

2026-12-31, by P-01. Q-nested-01: "Rework them in CHG-023 (Recommended)". Q-nested-02: "Yes, with proof kept (Recommended)". Q-baseline-01: "After C021-T-013, measured (Recommended)".
