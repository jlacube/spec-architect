---
id: "CHG-011"
title: "Implementation phase and coordination"
kind: "brownfield"
profile: "full"
status: active
phase: 00-ideation
phases:
  00-ideation: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }
  10-spec: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }
  20-plan: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }
implementation: { status: not-started }
stopped: null
owners: []
defects: []
waivers: []
---
# CHG-011 — Implementation phase and coordination

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-09 from P-01's request: "goal would be to start an ideation round after digesting this to address issues and improve behavior". P-01 chose "Three changes (Recommended)"; the other two are CHG-010 and CHG-012.

- **Source:** `C:\Sandbox\ClaudeCode\rust-agents-sdk\.sdd\_feedback\conductor-pre-ideation.md` and its raw reviews A to D (another repository, plugin 0.1.1).
- **Candidate directions (synthesis section 6):** 1, 6 (delegations only), 7, 13, 15.
- **Handed over by the ideation of CHG-010 (2026-12-09):** a fixed report template for the conductor's status messages (direction 14).
- **Handed over to CHG-015 (2026-12-10, P-01's choice):** the state file of direction 13. Session rotation and the lessons file of that direction stay here.
- **Open questions it inherits (synthesis section 7):** 1, 2, 3 and 8.
- **Constitution limits to check:** principle 1 (only P-01 approves gates), principle 3 (agents write only specs), and the forbidden daemons and agent writes outside `.sdd/`.
