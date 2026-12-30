---
id: "C021-DEC-003"
artifact: ideation/decision
change: "CHG-021"
phase: 00-ideation
status: accepted
---
# DEC-003 — Content and packages of release 0.2.1

## Context

Q-scope-01 (round 1), Q-scope-02 and Q-release-01 (round 3) of `questions-log.md`. The candidates were weighed in the rounds; there is no OA file.

## Decision

0.2.1 holds the fixes of D1 to D4, the overlap warning (C021-DEC-001) and the release texts: the `CHANGELOG.md` wording, its three headings "not yet
tagged", and the command names in the install notes (Q-copilot-02: both names). It is published in the same packages as 0.2.0, listed in section 5
of `ideation.md`.

## Options considered

- Leftovers: release texts (recommended) — chosen; release texts and tests; no leftovers. Rejected: D1 alone; also the lint engine for
  `C004-RISK-034`.
- Headings: all three (recommended) — chosen; 0.2.0 only. Rejected: leave unchanged; add a check of headings against tags.
- Packages: same as 0.2.0 (recommended) — chosen; Claude Code only. Rejected: GitHub release without npm; no publication.

## Consequences

- The release checks of each package run again. Publishing stays P-01's own step, with a go-ahead each time.
- The flaky tests and the coverage check that leaves a modified `sdd.mjs` stay open for a later change.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-30 | P-01 (Jerome LACUBE) | "Release texts (Recommended)" |
| 2026-12-30 | P-01 (Jerome LACUBE) | "Correct all three (Recommended)" |
| 2026-12-30 | P-01 (Jerome LACUBE) | "Same as 0.2.0 (Recommended)" |
| 2026-12-30 | P-01 (Jerome LACUBE) | "Show both names (Recommended)" |
