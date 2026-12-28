---
id: "CHG-012"
title: "Change size limits and class-wide checks"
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
# CHG-012 — Change size limits and class-wide checks

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-09 from P-01's request: "goal would be to start an ideation round after digesting this to address issues and improve behavior". P-01 chose "Three changes (Recommended)"; the other two are CHG-010 and CHG-011.

- **Source:** `C:\Sandbox\ClaudeCode\rust-agents-sdk\.sdd\_feedback\conductor-pre-ideation.md` and its raw reviews A to D (another repository, plugin 0.1.1). Finding IDs in parentheses are theirs, not IDs of this change.
- **Candidate directions (synthesis section 6):** 2 (what CHG-004's correction path leaves open), 4, 5, 9, 16, 17.
- **Also:** task sizing in human days (`C-23`), and a search for contradicting scenarios on every new behaviour (`D-18`, only in raw D).
- **Handed over by the ideation of CHG-010 (2026-12-09):** investigation tasks with an end condition (direction 10, second half; Q-defects-01), time estimates in the status, a trace warning for missing red-first evidence (direction 11), and batch re-approval of unchanged phases (direction 8).
- **Open questions it inherits (synthesis section 7):** 4, 5, 6 and 7.
- **Overlap to settle:** CHG-004 caps critic re-reviews and scopes them to changed IDs, while direction 9 asks for class-wide sweeps.
