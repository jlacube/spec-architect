---
id: "C007-DEC-003"
artifact: ideation/decision
change: "CHG-007"
phase: 00-ideation
status: accepted
---
# DEC-003 — Exceptions from a closed list, and a catalogue of tangible checks

## Context

Q-exceptions-01 (round 2); analysis `options/OA-003-exceptions-non-ui.md` (5 candidates). P-01's "whenever and wherever
possible" (Q-meaning-01) makes the demo a strong preference, not an absolute rule. Research R-001 found no source that
requires a written reason when an increment is not demoable.

## Decision

A milestone without a demo states an exception: a reason from a closed list plus one sentence; lint checks the reason
against the list. A foundation milestone still ends with the smallest check that runs. The planning skill gets a short
catalogue of what counts as tangible per project type: UI, API or backend, CLI, library, and agent prompts (for agent
prompts, one dev-tier run with its transcript).

## Options considered

Presented: Closed reasons + catalogue (recommended, 4.55) — chosen; Only first may skip (3.70); Tangible flag per task
(3.65). Rejected: Free-text exception sentence (2.60); No exceptions, mandatory walking skeleton, waivers at G3 (3.30).
Details in OA-003.

## Consequences

- The spec fixes the closed list of reasons and the catalogue entries.
- The catalogue adds text to the planning skill, which must stay within the skill-size limit of the constitution.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-22 | P-01 (Jerome LACUBE) | "Closed reasons + catalogue (Recommended)" |
