---
id: "C007-DEC-002"
artifact: ideation/decision
change: "CHG-007"
phase: 00-ideation
status: accepted
---
# DEC-002 — Check form: a demo block per milestone

## Context

Q-checkform-01 (round 2); analysis `options/OA-002-check-form.md` (5 candidates). P-01's round 1 answers: "visible/tangible
tests (see the UI, connects to the APIs, run small testing programs etc)" along the milestones and work packages.

## Decision

Every milestone carries a demo block: the steps, the expected visible result, and the linked acceptance scenario
(TS) IDs. The implementer runs it when the milestone's tasks are done and records the evidence (a transcript or a
screenshot). P-01 may replay it but is not a required step. Tasks may carry an optional "Try it" line with a quick
tangible check.

## Options considered

Presented: Milestone demo block (recommended, 4.20) — chosen; Scenario IDs, automated (3.95); Demo script P-01 runs (3.85).
Rejected: Smoke command per task (3.70); P-01 check per task (2.85). Details in OA-002.

## Consequences

- The plan carries the demo. The implementer reaches it in hand-off order, as a step or task of the plan, because
  `sdd-implement` is out of scope (DEC-004).
- The spec defines where the recorded evidence lives and how it is referenced.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-22 | P-01 (Jerome LACUBE) | "Milestone demo block (Recommended)" |
