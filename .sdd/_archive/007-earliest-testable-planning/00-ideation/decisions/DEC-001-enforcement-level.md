---
id: "C007-DEC-001"
artifact: ideation/decision
change: "CHG-007"
phase: 00-ideation
status: accepted
---
# DEC-001 — Enforcement level: required Demo field per milestone

## Context

Q-enforcement-01 (round 2); analysis `options/OA-001-enforcement-level.md` (5 candidates). Today nothing in the planning
skill, templates, plan rubric or lint mentions a demo or a tangible result; only dependency order governs
(`evidence/baseline-survey.md`).

## Decision

Planner guidance, critic plan-rubric items and a required Demo field per milestone. A deterministic lint rule checks
only that every milestone names a demo, or an exception from the closed list of DEC-003. It sets no numeric limit (such
as "first demo after at most N% of tasks") and adds no gate-summary metric.

## Options considered

Presented: Required Demo field (recommended, 3.80) — chosen; Demo field + numeric limits (3.80, near tie); Guidance +
rubric only (3.45). Rejected: Planner guidance only (2.85); Do nothing (2.60). Details in OA-001.

## Consequences

- Touches the planning skill, phase-plan, the plan templates (full and lite, DEC-004), the critique-rubrics plan rubric
  and a new lint rule with fixtures; the bundle is rebuilt.
- Numeric limits stay possible later, once plans written under the new rules give data for N (OA-001 sensitivity).
- A required field flags the archived CHG-001 plan used by worked-example tests (`evidence/baseline-survey.md`); the
  spec decides how the rule treats plans approved before it.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-22 | P-01 (Jerome LACUBE) | "Required Demo field (Recommended)" |
