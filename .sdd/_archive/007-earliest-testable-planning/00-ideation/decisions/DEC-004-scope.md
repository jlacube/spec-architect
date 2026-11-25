---
id: "C007-DEC-004"
artifact: ideation/decision
change: "CHG-007"
phase: 00-ideation
status: accepted
---
# DEC-004 — Scope: plan side only, full and lite profiles

## Context

Q-scope-01 and Q-scope-02 (round 3), raised by the cartographer (`evidence/baseline-survey.md`). `sdd-implement` is
repository-local, not shipped, and walks the hand-off list without reading milestones. The lite plan template has no
milestone section, and the milestone lint skips lite plans. CHG-005, a lite plan, made all five fixes tryable only
after 48% of its tasks.

## Decision

CHG-007 changes the plan side only: planner text, phase-plan, plan templates, plan rubric and plan lint. It does not
change `sdd-implement`. Both profiles are covered: lite plans get a light demo checkpoint, and the lite-to-full upgrade
mapping carries it.

## Options considered

Q-scope-01: Plan side only (recommended) — chosen; Plan side + sdd-implement. Rejected: sdd-implement only; a new shipped
implementer skill. Q-scope-02: Full and lite (recommended) — chosen; Full profile only. Rejected: Lite only; guidance
only without a template change.

## Consequences

- The lite template, the lite task fields and `src/workspace/upgrade.ts` are in scope.
- The milestone demo reaches the implementer as part of the plan's ordered content (DEC-002).

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-22 | P-01 (Jerome LACUBE) | "Plan side only (Recommended)" (Q-scope-01) |
| 2026-11-22 | P-01 (Jerome LACUBE) | "Full and lite (Recommended)" (Q-scope-02) |
