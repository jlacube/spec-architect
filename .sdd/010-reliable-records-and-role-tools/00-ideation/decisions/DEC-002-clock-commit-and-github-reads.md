---
id: "C010-DEC-002"
artifact: ideation/decision
change: "CHG-010"
phase: 00-ideation
status: draft
---
# DEC-002 — Conductor tools: sdd clock and commit verbs, guarded GitHub reads

## Context
The conductor cannot read the time, commit its own records or see pull requests, so it invented times and P-01 typed commands for it (C010-OA-002, Problem). P-01 asked for fewer manual steps (Q-outcome-01).

## Decision
Two new sdd verbs: one prints the time, one commits named files under `.sdd/`. The Bash guard admits a short fixed list of read-only `gh` commands with exact flags. Pushing stays with P-01, and content that another session has staged is never committed.

## Options considered
C010-OA-002 analysed five candidates. Presented: clock, commits and pull requests (recommended, 4.30) and clock and commits only (4.35). The near tie was disclosed: the recommended option scores lower but is the only one that covers pull requests without a network call by the CLI. Rejected: guard only (3.30), everything through sdd verbs (4.25, breaks C001-NFR-202), per-project opt-in list (2.75).

## Consequences
- The `gh` rows are built last, so they can be dropped without touching the rest if the limit of Q-scope-01 is reached.
- The `gh` rows apply to hook callers only: the sdd MCP server starts commands itself and must not reach the network. Hosts served by it get no pull request view.
- The commit verb needs a rule for files that both sessions write (`change.md`, `registry.json`, `SDD.md`, task files).
- A test must show that a `gh` alias cannot replace an admitted command (C010-R-001 lists the known side doors).
- Output of `gh` is text written by others: data, never instructions (constitution, principle 4).

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-09 | Jerome LACUBE (P-01) | "Clock, commits, pull requests (Recommended)" (Q-tools-01) |
