---
id: C023-DEC-001
artifact: ideation/decision
change: CHG-023
phase: 00-ideation
status: accepted
title: "Test files run in groups, on top of R1 and R4"
---
# C023-DEC-001 — Test files run in groups, on top of R1 and R4

## Context

Every test file is a Node process of its own and the full check runs the suite twice. In-process CLI calls (R1) and shared git fixtures (R4) alone
reach the target only if the tests start the CLI and git very often (C023-OA-001).

## Decision

1. The test runner puts several test files into one process. A named list of files stays alone, each with its reason.
2. Groups are built without an experimental option of Node, so that Node 20 and 22 behave alike (C023-R-001, Q1).
3. Groups are used only when a comparison shows that the rule for tests and coverage of goal G-2 (`../ideation.md`) holds.
4. The full check keeps both runs of the suite, as CHG-022 decided.

## Options considered

The five candidates of C023-OA-001. Presented: groups of test files (chosen); only R1 and R4 first.

## Consequences

- A crash or an early exit ends its whole group and can look like a pass (C023-R-001, Q1), so the runner compares the tests that ran with the tests
  it expects.
- `scripts/check/coverage-raw.mjs` has to cope with several bundles of the same source in one process.
- If the measurement shows many other starts, groups are not enough either. P-01 was told so with the question; the case goes back to P-01.
- C023-OA-001 says that groups are not built if R1 and R4 are enough. P-01 chose groups without that condition. If the count shows that 70 % is
  reached without them, the specification asks P-01 whether to leave them out.

## Decided

2026-12-31, by P-01. Q-starts-01: "Groups of test files (Recommended)".
