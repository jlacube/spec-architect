---
id: C022-DEC-002
artifact: ideation/decision
change: CHG-022
phase: 00-ideation
status: accepted
title: "Full Copilot evidence kept; the change turns to the project check"
---
# C022-DEC-002 — Full Copilot evidence kept; the change turns to the project check

## Context

C022-DEC-001 accepted carried Copilot evidence after a trial. The critic then showed that the rule would carry a prompt-injection step (CR-1), that
43 % of its saving rests on `VSC-17`, which the baseline survey counts as changed (CR-3), and that no release published since 0.1.0 would have
gained (CR-7). At the same time P-01 asked for more speed without skipping steps (Q-speed-01).

## Decision

1. Every version of the Copilot package keeps its full release evidence. No rule for carried evidence is built, and no trial runs.
2. CHG-022 covers the project check: its duration in daily work, the two unsteady tests, and the coverage step.
3. C022-DEC-001 is superseded.

## Options considered

- **Keep the full checks** (chosen): no evidence lost; each version keeps costing about 10.1 USD and a long VS Code run.
- **Build the rule and carry `VSC-28`:** 482.2 of 1,010.5 credits for a release like 0.2.1; that injection result up to two releases old.
- **Build the rule and always run `VSC-28`:** 530.2 credits; the full checks then score higher (3.60 against 3.35 in C022-OA-001).

For the project check: the three options of Q-speed-01 in `../questions-log.md`.

The analysis behind the options for the Copilot rule is C022-OA-001. Its count of 23 chat steps takes `VSC-20` twice; there are 22 (CR-11). Credits and scores stand.

## Consequences

- No living requirement on release evidence changes, and CHG-021 needs nothing from this change. This change needs the
  `scripts/test.mjs` of C021-T-013.
- The specification of CHG-022 can start after gate G1.
- C022-OA-001 and C022-R-001 stay as the record, should the subject come back.
- The title and folder name of CHG-022 still speak of cheaper release checks; the scope is that of `../ideation.md`.

## Decided

2026-12-31, by P-01. Q-core-01: "Keep the full checks (Recommended)". Q-speed-01: "Add the check to this change (Recommended)".
