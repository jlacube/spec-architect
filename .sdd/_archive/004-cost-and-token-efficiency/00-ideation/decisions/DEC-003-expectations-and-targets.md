---
id: "C004-DEC-003"
artifact: ideation/decision
change: "CHG-004"
phase: 00-ideation
status: accepted
---
# DEC-003 — Ranges before a phase, measured actuals at the gate, a relative target, usage reading by opt-in

## Context

Q-targets-01 (round 3) and Q-usage-01 (round 4); analysis `options/OA-003-expectations-and-targets.md` (5 candidates). C001-NFR-106 (3 million tokens) is out of
reach in the measured unit, and every Usage cell of the Gate log reads `unavailable`.

## Decision

Candidate C of OA-003: before a phase the conductor states a range from recorded changes of the same phase and profile, with the number of changes it rests
on, and the time without waiting for P-01; at each gate the measured total is recorded and shown beside the estimate; P-01 is told once when the top of the
range is passed. A target relative to the recorded baseline replaces C001-NFR-106 (proposed: at most 80 %, set in the spec). A CLI command totals the local
session transcripts (totals by token type, role and phase only, nothing leaves the PC); it works only where the workspace's constitution allows it.

## Options considered

Q-targets-01: Ranges + relative target (3.75, recommended) — chosen; also a hard phase budget (3.25); ranges without target (3.00). Rejected: keep the limit (2.15);
size formula (2.70). Q-usage-01: Opt-in per workspace (recommended) — chosen; on by default; notices only. Rejected: typed by hand.

## Consequences

- The unit is that of DEC-005. C001-NFR-106 stands in the archive of CHG-001 only (NFRs are not merged into `_living/`), so it cannot be a MODIFIED delta: the spec states
  a new NFR and names the archived one that it replaces, and says where the old limit is still cited (OQ-6).
- Where the opt-in is off, and on Copilot and OpenCode, the actual stays `unavailable` and the estimate is marked as a Claude Code range.
- The constitution template gets a setting; this repository's constitution needs P-01's answer (gate G0) to switch it on.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-11-25 | P-01 (Jerome LACUBE) | "Ranges + relative target (Recommended)" (Q-targets-01) |
| 2026-11-25 | P-01 (Jerome LACUBE) | "Opt-in per workspace (Recommended)" (Q-usage-01) |
