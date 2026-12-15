---
id: "CHG-020"
title: "Scheduling tools in the conductor's tool list"
kind: "brownfield"
profile: "lite"
status: active
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:eeb99bd82b23a99928b6811ae4c2432bc49f5fb4b440e7640a225d19df093cf5", approved_at: 2026-12-12, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:1ec1673c8c90d247ebb4178400d808e78b2e24878f1a403b524e1e0bcd69c22b", approved_at: 2026-12-15, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:8cbcd5519edc673e283ff51b24e2959cc3c14a8acfd1d5741e6f214686e6171f", approved_at: 2026-12-15, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C020-TS-131, summary: "The round row of C020-TS-131 gives non-blocking questions in its Given but asks for a way out saying the questions wait for an answer through the question tool, while C020-REQ-110 and the interview-protocol text of C020-IF-006 say only blocking questions wait and non-blocking ones follow unattended drafting only where P-01 asked for it; the replies of C020-T-013 follow the text (questions stay open) and fail the row", reporter: "Jerome LACUBE", date: 2026-12-14, status: closed, resolution: "Spec revised and approved at G2 (17e6ffab): the round row of C020-TS-131 has blocking questions (Q-roundrow-01); 'question dialog' counts as 'question tool' (Q-wording-01); the gate way out names sdd gate approve, sdd gate record and sdd change stop, sdd change revise optional (Q-gaterow-01); paid runs on the subscription (Q-runauth-01). Plan revision follows.", closed_at: 2026-12-14 }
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
| 2026-12-14 | G3 (plan) | **Revise** | "D-001 follow-up after G2 (17e6ffab): reopen C020-T-009 and C020-T-010, new final commit X, full check, rerun C020-T-013" | none | unavailable |
| 2026-12-14 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-15 | G2 (spec) | **Revise** | "C020-T-013 rerun at de358c32 (ff7b5769): round row of C020-TS-131 0 of 3, the replies say the blocking questions stay open until answered through the question tool, without the word wait; P-01 chose to accept that wording (Q-wording-02)" | none | unavailable |
| 2026-12-15 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-15 | G3 (plan) | **Revise** | "Q-wording-02 after G2 (18921f78): reopen C020-T-010 for the grader only, new X, rerun the round row of C020-TS-131 (3 runs, about 0.75 USD notional, approved by P-01), earlier runs counted by a diff check" | none | unavailable |
| 2026-12-15 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
