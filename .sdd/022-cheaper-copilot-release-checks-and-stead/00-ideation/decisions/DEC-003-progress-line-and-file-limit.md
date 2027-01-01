---
id: C022-DEC-003
artifact: ideation/decision
change: CHG-022
phase: 00-ideation
status: accepted
title: "Progress line and limit for a hanging test file join the change"
---
# C022-DEC-003 — Progress line and limit for a hanging test file join the change

## Context

P-01 asked on 2027-01-01 that long runs always show progress (`../../10-spec/questions-log.md`, Remarks). The approved ideation covered a report of
the times, but no sign of life during a run and no end for a test file that hangs.

## Decision

Both join the scope as G-6 and G-7 of `../ideation.md`. This extends point 2 of C022-DEC-002; the rest of that decision stands.

## Options considered

The three options of Q-progress-01 in `../../10-spec/questions-log.md`, Round 1: in this change (chosen), a separate small change, or an idea only.
A fourth, CHG-023, was not presented: it is implemented later, and its subject is processes and folders.

## Consequences

- `scripts/test.mjs` starts the test runner in another way, so that it can print while tests run.
- The change comes closer to the limit of 10 requirements of a lite change.
- C023-DEC-001 puts several test files into one process. Its specification settles what G-6 and G-7 mean for a group.

## Decided

2027-01-01, by P-01. Q-progress-01: "Add it here (Recommended)".
