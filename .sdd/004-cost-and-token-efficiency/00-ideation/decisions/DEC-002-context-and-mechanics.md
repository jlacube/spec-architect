---
id: "C004-DEC-002"
artifact: ideation/decision
change: "CHG-004"
phase: 00-ideation
status: accepted
---
# DEC-002 — CLI batching and a scoped input pack

## Context

Q-context-01 (round 3); analysis `options/OA-002-context-and-mechanics.md` (5 candidates). Files read are 81.7 % of the tool-result characters in specialists'
contexts; their `sdd` calls take 4.59 h (19.6 %) of agent time, 13.1 s each, while a full lint takes about 1 s.

## Decision

Candidate C of OA-002: batched ID allocation and one check command (proposed, not decided: the conductor runs it instead of the auditor, OQ-3); authors lint once at the end; and a
generated input pack for fix, alignment and re-review dispatches (changed or affected IDs, their text, linked IDs by trace, findings). First drafts read as
today, and an agent may still open any file. The mechanics are built first; one eval pair (pack against whole phase) decides before the pack is relied on.

## Options considered

Presented: Batching + input pack (3.55, recommended) — chosen; CLI batching only (3.70). Rejected: keep (3.20); lower effort for fixes (3.05); resume with a
1-hour cache (2.50). The chosen option scores below the second, because the scoped re-review and the correction path of DEC-001 need the pack.

## Consequences

- Needs a CLI verb that lists the IDs changed since an approval or a commit (missing today) and one that writes the pack; no quality judgement moves
  from a model to the CLI.
- The auditor agent stays in the package; whether it is still dispatched is a spec decision that P-01 confirms at G2 (OQ-3; Q-context-01 did not name the auditor).
- Why a call takes 13 s is not measured; the spec treats the number of calls, not the cause, as the lever (OQ-4).

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-25 | P-01 (Jerome LACUBE) | "Batching + input pack (Recommended)" |
