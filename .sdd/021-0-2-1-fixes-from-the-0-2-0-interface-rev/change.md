---
id: "CHG-021"
title: "0.2.1: fixes from the 0.2.0 interface review"
kind: "brownfield"
profile: "full"
status: active
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:6bb94debe122f1050d41c16619a45c3b86c98b9608eec709faeae4742a54b6a9", approved_at: 2026-12-30, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:37687eb4400cd00ac17eb8afa41f68cc0faefa20a38acadde31b43589ef013a6", approved_at: 2026-12-30, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:3b399074d6d3eebb6762dbbdafb1738af9df6a121560249eaba7120a7e8db9d4", approved_at: 2026-12-30, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C021-NFR-001, summary: "C021-T-004 first run on REF-WIN 2027-01-01 10:44: estimate of the suspended 20-plan window median 219.5 ms > p95 217 ms of 0.2.0 on the active window (FAIL); gate show median 248 ms <= p95 317 ms (pass); result file bench/results/suspended-window-2027-01-01T09-44-36-064Z.json", reporter: implementer, date: 2027-01-01, status: open, resolution: null, closed_at: null }
waivers: []
---
# CHG-021 — 0.2.1: fixes from the 0.2.0 interface review

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-12-30 | G1 (ideation) | **Approved** | "Approve" | none | total 2,124,557 · cache reads 21,066,989 · output 234,691 · working time 1 h 24 min |
| 2026-12-30 | G2 (spec) | **Approved** | "Approve" | none | total 4,350,052 · cache reads 34,162,073 · output 524,013 · working time 1 h 26 min |
| 2026-12-30 | G3 (plan) | **Approved** | "Approve" | none | total 4,975,203 · cache reads 48,792,217 · output 583,187 · working time 1 h 42 min |
