---
sdd_version: 1
workspace: .sdd
generator: architect-plugin@0.0.1
id_scheme: "C{NNN}-{TYPE}-{seq}"
---
# Spec-Driven Development workspace

This folder holds the specifications for this repository. **Agents: read this file first.**

## How to orient yourself (agents)
1. Read `registry.json` → find changes whose status is not `archived`.
2. For the change you work on, read `NNN-slug/change.md` (phase, gate state, open defects).
3. Respect phase order: `00-ideation` → `10-spec` → `20-plan`. Never consume an artifact whose
   `status` is not `approved` (or whose approval hash no longer matches its content).
4. Current system truth lives in `_living/` (empty until a change is archived); per-change deltas live in change folders.
5. Project rules: `_constitution/constitution.md` (not yet written — created by `/architect:init` once the suite exists).

## If you are implementing a change
Read `NNN-slug/20-plan/handoff.md` and report progress as described there.

## Conventions
- IDs: US, REQ, AC, TS, NFR, INV, IF, ERR, COMP, CON, DEC, ADR, T, TC, RISK, DOD, M (full form `C001-REQ-012`).
- Status: not-started → draft → in-review → approved → (stale | in-revision) → archived.
- Markers: `[NEEDS CLARIFICATION: …]`, `[ASSUMPTION: …]`, `[WAIVED: <gate> <reason>]`.
- Full conventions: `001-architect-agent-suite/00-ideation/ideation.md` §11–§13.

<!-- sdd:status:begin -->
| Change | Title | Phase | Status | Tasks done | Open defects | Updated |
|---|---|---|---|---|---|---|
| 003 | OpenCode release | 00-ideation | not-started | 0/1 | 0 | — |
| 008 | Rust switch assessment | 20-plan | approved | 0/37 | 0 | 2026-11-28 |
| 009 | Harness on other model providers | 00-ideation | not-started | 0/0 | 0 | — |
| 010 | Reliable records and role tools | 20-plan | approved | 0/65 | 0 | 2026-12-14 |
| 011 | Implementation phase and coordination | 00-ideation | not-started | 0/0 | 0 | — |
| 012 | Change size limits and class-wide checks | 00-ideation | not-started | 0/0 | 0 | — |
| 014 | Project setup: commits and G0 approval | 00-ideation | not-started | 0/1 | 0 | — |
| 015 | Compaction and session state | 00-ideation | not-started | 0/0 | 0 | — |
| 016 | Code review and smallest blast radius | 00-ideation | not-started | 0/0 | 0 | — |
| 017 | User-driven ideation and spec | 00-ideation | not-started | 0/0 | 0 | — |
| 019 | Lessons learned at archive | 00-ideation | approved | 0/0 | 0 | 2026-12-13 |
| 021 | 0.2.1: fixes from the 0.2.0 interface review | 20-plan | approved | 7/13 | 0 | 2027-01-01 |
| 022 | Cheaper Copilot release checks and steadier tests | 00-ideation | approved | 0/1 | 0 | 2027-01-01 |
| 023 | Fewer processes and temp folders on Windows | 00-ideation | approved | 0/0 | 0 | 2026-12-31 |
| 024 | Command and lint fixes | 10-spec | approved | 0/1 | 0 | 2027-01-01 |
<!-- sdd:status:end -->
