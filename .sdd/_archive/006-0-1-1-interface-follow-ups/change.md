---
id: "CHG-006"
title: "0.1.1 interface follow-ups"
kind: "brownfield"
profile: "lite"
status: archived
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:da348984aa25207593f2f61b20f3203f128ac24e564c10f93d776718698bda32", approved_at: 2026-11-23, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:8e4d981f1bbaaf45f7a7f1e33c7f9c7b12e7dc12ee1f3b7d36adeb153ceedeb0", approved_at: 2026-11-23, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:f8f244baef77b9d30fd7755d5776fa911580e0a440ae170d9d1feab89e4c4ff2", approved_at: 2026-11-23, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C006-REQ-106, summary: "sdd change profile <NNN> full ignores .sdd/_templates/ overrides: both rows of C006-TS-116 fail (the file is rendered from the shipped template); src/cli/commands.ts:428 calls upgradeToFull(dir) without sddDir, so resolveTemplate never looks in the override folder; C006-TS-115 (change new) passes 3/3", reporter: "Jerome LACUBE", date: 2026-11-23, status: closed, resolution: "Fixed by C006-T-010 (8573cd7) and shown by C006-T-005 (a3c02a7): sdd change profile <NNN> full honours .sdd/_templates/ overrides; C006-TS-116 and C006-TS-120 pass", closed_at: 2026-11-23 }
waivers:
  - { item: TR-06, gate: 10-spec, date: 2026-11-23, note: "Waive TR-06 and TR-08 (Recommended)" }
  - { item: TR-08, gate: 10-spec, date: 2026-11-23, note: "Waive TR-06 and TR-08 (Recommended)" }
---
# CHG-006 — 0.1.1 interface follow-ups

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-11-22 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-11-23 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-11-23 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-11-23 | G1 (ideation) | **Revise** | "P-01 chose on 2026-11-23 to fix D-001 in CHG-006: widen the scope of ideation §5 to allow the src/ change that makes sdd change profile <NNN> full honour .sdd/_templates/ overrides" | none | unavailable |
| 2026-11-23 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-11-23 | G2 (spec) | **Revise** | "G1 re-approved 2026-11-23 for D-001: specify G-6 (sdd change profile <NNN> full honours .sdd/_templates/ overrides)" | none | unavailable |
| 2026-11-23 | G2 (spec) | **Approved with waivers** | "Waive TR-06 and TR-08 (Recommended)" | TR-06, TR-08 | unavailable |
| 2026-11-23 | G3 (plan) | **Revise** | "G2 re-approved 2026-11-23 for D-001: plan the G-6 code change, its tasks and test cases (C006-REQ-108 to C006-REQ-110, C006-TS-120 to C006-TS-129)" | none | unavailable |
| 2026-11-23 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
