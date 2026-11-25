---
id: "C004-DEC-001"
artifact: ideation/decision
change: "CHG-004"
phase: 00-ideation
status: accepted
---
# DEC-001 — Bounded review rounds, scoped re-review, correction path, one author for small rounds

## Context

Q-rework-01 (round 3); analysis `options/OA-001-rework-and-review.md` (5 candidates). The phase skills say "re-run until" without a limit
(`evidence/baseline-survey.md`); one value corrected in three places of CHG-007 cost 882,902 specialist tokens (941,174 with the main session), five dispatches and two gates.

## Decision

Candidate D of OA-001: rounds are capped and triggered by severity (a re-review only after a blocker or major was fixed; proposed, not decided: at most two re-reviews after the first critique of a phase, set in the spec, OQ-7; minors are
fixed once or stay open, and what is open goes to P-01 at the gate); a re-review gets the changed text and the findings and reads linked IDs only; a
correction of a value or wording (no ID added or removed, no new behaviour, value given by P-01) takes one author, a search for the old value, lint
and trace, and the diff at the gate, without a critic; findings are batched once per round, the first fix round keeps its owners, leftovers and later
rounds go to one author.

## Options considered

Presented: Bounded + one author (3.75, recommended) — chosen; Bounded, authors as today (3.65, near tie); Cap and severity only (3.10). Rejected: keep as
is (3.00); one review only (3.60, would have missed 1 blocker and 2 majors of CHG-007).

## Consequences

- Build the bounded rounds, the scoped re-review and the correction path first; the single author comes after the replay and the evals pass (OA-001).
- Every gate stays P-01's. The correction path changes what runs before a gate, not who approves; lint and trace stay complete.
- The exact numbers (cap, size of a "small round") are set in the spec.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-25 | P-01 (Jerome LACUBE) | "Bounded + one author (Recommended)" |
