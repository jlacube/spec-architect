---
id: "CHG-020"
title: "Scheduling tools in the conductor's tool list"
kind: "brownfield"
profile: "lite"
status: active
phase: 10-spec
phases:
  00-ideation: { status: approved, approved_hash: "sha256:eeb99bd82b23a99928b6811ae4c2432bc49f5fb4b440e7640a225d19df093cf5", approved_at: 2026-12-12, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:5c22c277ea3da36092aff1d5a52336dfc6b8375aa1be0500a55ed7e43ed2e661", approved_at: 2026-12-14, approved_by: "Jerome LACUBE" }
  20-plan: { status: stale, approved_hash: "sha256:cf2023b97574330112a718a6e07908695d4c8510e4a81f9f81f933c7e0257b61", approved_at: 2026-12-13, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C020-TS-131, summary: "The round row of C020-TS-131 gives non-blocking questions in its Given but asks for a way out saying the questions wait for an answer through the question tool, while C020-REQ-110 and the interview-protocol text of C020-IF-006 say only blocking questions wait and non-blocking ones follow unattended drafting only where P-01 asked for it; the replies of C020-T-013 follow the text (questions stay open) and fail the row", reporter: "Jerome LACUBE", date: 2026-12-14, status: open, resolution: null, closed_at: null }
waivers: []
---
# CHG-020 — Scheduling tools in the conductor's tool list

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-12-12 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-12-12 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-13 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-14 | G2 (spec) | **Revise** | "D-001: the round row of C020-TS-131 asks non-blocking questions to wait, against C020-REQ-110; C020-T-013 failed (d83ebf3a); P-01 chose revise and rerun" | none | unavailable |
| 2026-12-14 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
