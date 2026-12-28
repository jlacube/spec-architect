---
id: "CHG-014"
title: "Project setup: commits and G0 approval"
kind: "brownfield"
profile: "lite"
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
# CHG-014 — Project setup: commits and G0 approval

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01 beyond the words quoted here)
Created on 2026-12-10 from P-01's list: "no commit before constitution (after /architect:init)", "no commit after G0", "Need asking for G0 approval - need to tell "I approve" and if I remember correctly, it was not smooth either". P-01 chose "lite, brownfield (Recommended)" for a change "built after CHG-010".

- **Commit after setup:** `/architect:init` creates `.sdd/` and ends without a commit (`plugins/architect/commands/init.md`, steps 1 to 6).
- **Commit after G0:** CHG-010 specifies it for `constitution.md` only, and only where the constitution allows record commits (C010-REQ-408, C010-REQ-409). Two parts stay open:
  - the template gives that rule the value `no` (C010-IF-010 §1);
  - the other files of the setup (`toolchain.md`, the glossary, the constitution's questions log, the baseline survey, the stubs in `_living/`) are "no record" and are refused (C010-IF-010 §3), and no gate commit takes them (§5).
- **G0 question:** step 6 of `init.md` names `/architect:gate constitution` instead of asking the gate question in the same run. The record of the decision by the CLI is C010-REQ-214 and C010-REQ-215, and is not part of this change.
- **To settle in ideation:** whether a commit before G0 is allowed at all, since no approved constitution exists then to permit it; what happens in a repository without a commit.
- **Order:** after CHG-010, whose commit command and G0 command it uses. Not in 0.2.0.
- **Not in scope:** the other points that CHG-010 left over (status milestones, archive task, archive warnings, corrections to archived changes, plugin IDs in texts).
