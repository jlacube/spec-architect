---
id: "CHG-009"
title: "Harness on other model providers"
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
# CHG-009 — Harness on other model providers

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created by `/architect:new` on 2026-11-27 from P-01's request: "Assessing switch to Rust and harness running with models like DeepSeek 4.1 Flash, GLM 5.3, Kimi K3, Beam (from ReflectionAI) and Qwen3 (latest version to date for each) - might be 2 changes". P-01 chose "Two changes (Recommended)": this change covers running the harness with those models (latest version of each at research time); the Rust part is CHG-008.
