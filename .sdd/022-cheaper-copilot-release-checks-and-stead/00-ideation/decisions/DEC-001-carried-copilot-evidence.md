---
id: C022-DEC-001
artifact: ideation/decision
change: CHG-022
phase: 00-ideation
status: superseded
title: "Copilot evidence carried over for unchanged parts, after a trial"
---
# C022-DEC-001 — Copilot evidence carried over for unchanged parts, after a trial

**Superseded by C022-DEC-002 on 2026-12-31.** Nothing below applies any more.

## Context

Each version of the Copilot package repeats its full release evidence, also when little changed (C022-OA-001, Problem). The saving of a lighter
rule depends on a test workspace that the CLI prepares in place of chat turns, which nobody has tried for the checklist (C022-OA-001, Sensitivity).

## Decision

1. **Rule:** candidate D of C022-OA-001. A script maps each checklist step to the parts of the packages it depends on. A `passed` result is carried
   over only for unchanged parts, a fixed core always runs, and a carried result expires.
2. **Condition:** a trial of the prepared workspace comes first. It runs `VSC-29`, `VSC-30` and `VSC-31` once on a workspace that the CLI built. It
   succeeds when the three steps pass with no chat turn spent on building the state.
3. **When the trial fails:** the rule is not built. The full evidence for each version stays, and CHG-022 keeps only its test part.
4. **Time of the trial:** after the VS Code checklist of 0.2.1, on the same set-up, and before the specification of CHG-022.

## Options considered

C022-OA-001: D (chosen), E (nothing changed) and A (map only) were presented; B (fixed list) and C (no Copilot package for an untouched fix
release) were rejected there. For the time of the trial: Q-trial-01 in `../questions-log.md`.

## Consequences

- The specification of CHG-022 waits for the checklist of CHG-021 (C021-T-010) and the trial.
- 0.2.1 keeps the full evidence of its approved plan (C021-ADR-002).
- The injection rows, `TS-359`, `ROUTE-auditor` and the replay run in full on every published version.
- C002-REQ-615, C002-REQ-618, C002-REQ-621 and the contract C002-IF-009 change when the trial succeeds.

## Decided

2026-12-30, by P-01. Q-evidence-01: "Changed parts, after a trial (Recommended)". Q-trial-01: "After the 0.2.1 checklist (Recommended)".
