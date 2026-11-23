---
id: "CHG-006"
title: "0.1.1 interface follow-ups"
kind: "brownfield"
profile: "lite"
status: active
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:22a1c4140315d00f54f4cbbe05cfe7260339f892f88726b25acab9e17f0c68ff", approved_at: 2026-11-22, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:1a930d8969d916cc2ba86edf5d57bdccb0deddd54e251a0a345ce222822f60e5", approved_at: 2026-11-23, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:cbe0dd979b481196c29d39f949d7215130fcb589d88354c9ef912528a857a42e", approved_at: 2026-11-23, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C006-REQ-106, summary: "sdd change profile <NNN> full ignores .sdd/_templates/ overrides: both rows of C006-TS-116 fail (the file is rendered from the shipped template); src/cli/commands.ts:428 calls upgradeToFull(dir) without sddDir, so resolveTemplate never looks in the override folder; C006-TS-115 (change new) passes 3/3", reporter: "Jerome LACUBE", date: 2026-11-23, status: open, resolution: null, closed_at: null }
waivers: []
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
