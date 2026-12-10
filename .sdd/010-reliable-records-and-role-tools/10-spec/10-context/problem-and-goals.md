---
id: "C010-SPEC-CTX-01"
artifact: spec/context/problem-and-goals
change: "CHG-010"
phase: 10-spec
status: draft
---
# Problem and goals

## 1. Problem statement

The problem, its evidence and who is affected: [ideation §2](../../00-ideation/ideation.md) (approved at G1). In one sentence:

> Over a long change the records of Architect mislead P-01, and its agents lack the means to keep them, so P-01 decides on wrong
> figures and types commands for the agents.

## 2. Goals

The goals and their checks are in [ideation §4.1](../../00-ideation/ideation.md) and are not repeated here. Its goals 1 to 7 map
in order to C010-GOAL-01 to C010-GOAL-07.

| ID | Goal | Measured by |
|---|---|---|
| C010-GOAL-01 | Gates P-01 can trust | the check of ideation goal 1; C010-US-101, C010-US-105, C010-US-106, C010-US-107 |
| C010-GOAL-02 | Knowing approvals | the check of ideation goal 2; C010-US-203, C010-US-204, C010-US-205, C010-US-207 |
| C010-GOAL-03 | Approvals that cover what matters | the check of ideation goal 3; C010-US-201, C010-US-202 |
| C010-GOAL-04 | Who decided what | the check of ideation goal 4; C010-US-102, C010-US-103, C010-US-104, C010-US-105, C010-US-206, C010-US-208, C010-US-301, C010-US-302, C010-US-303, C010-US-505, C010-US-601 |
| C010-GOAL-05 | P-01 types no routine command for the conductor | the check of ideation goal 5; C010-US-208, C010-US-403, C010-US-404, C010-US-405, C010-US-501, C010-US-502, C010-US-503, C010-US-601, C010-US-602 |
| C010-GOAL-06 | Free text arrives unchanged | the check of ideation goal 6; C010-US-401, C010-US-402, C010-US-504 |
| C010-GOAL-07 | No revision on a guess | the check of ideation goal 7; C010-US-304, C010-US-305 |

## 3. Success criteria

The check stated with each goal in ideation §4.1 is that goal's success criterion. This spec turns the checks into acceptance
criteria, NFRs and DoD items, so no SC ID is defined.

## 4. Non-goals

The rows of the table in ideation §4.2 map in order to the IDs below; that table says where each part goes.

- C010-NG-01: The parts handed to CHG-011: implementation phase, channel, delegated decisions, stateless sessions, report template for status messages.
- C010-NG-02: The parts handed to CHG-012: size limits, generated tables, class-wide checks, investigation tasks, batch re-approval, time estimates, trace warning for a missing failing run.
- C010-NG-03: The parts that CHG-004 builds first: usage at gates, correction path, review budget, check command, ID blocks of `sdd id next`.
- C010-NG-04: Implementation state in `sdd status`, the archive corrections, and the plugin's own IDs and error codes in shipped texts (Q-size-01, Q-cut-01).
- C010-NG-05: A budget ledger for paid runs (Q-cut-01).
- C010-NG-06: Chained commands in the bash guard.
- C010-NG-07: Proof of who calls the sdd CLI.
