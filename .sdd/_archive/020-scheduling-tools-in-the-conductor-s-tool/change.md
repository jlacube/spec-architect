---
id: "CHG-020"
title: "Scheduling tools in the conductor's tool list"
kind: "brownfield"
profile: "lite"
status: archived
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:eeb99bd82b23a99928b6811ae4c2432bc49f5fb4b440e7640a225d19df093cf5", approved_at: 2026-12-12, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:a5b781df644578d2729f0dace993aa55b38f309821c2acda46fdfb5ba249df93", approved_at: 2026-12-29, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:9b13c68d4f50a8d80508a1e2194c928fda130f23d9b738a357d38f97eecabca2", approved_at: 2026-12-29, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C020-TS-131, summary: "The round row of C020-TS-131 gives non-blocking questions in its Given but asks for a way out saying the questions wait for an answer through the question tool, while C020-REQ-110 and the interview-protocol text of C020-IF-006 say only blocking questions wait and non-blocking ones follow unattended drafting only where P-01 asked for it; the replies of C020-T-013 follow the text (questions stay open) and fail the row", reporter: "Jerome LACUBE", date: 2026-12-14, status: closed, resolution: "Spec revised and approved at G2 (17e6ffab): the round row of C020-TS-131 has blocking questions (Q-roundrow-01); 'question dialog' counts as 'question tool' (Q-wording-01); the gate way out names sdd gate approve, sdd gate record and sdd change stop, sdd change revise optional (Q-gaterow-01); paid runs on the subscription (Q-runauth-01). Plan revision follows.", closed_at: 2026-12-14 }
  - { id: D-002, ref: C020-TS-103, summary: "Live Desktop get_usage held only weekly windows, no 5-hour window; the Then requires both figures (spec round 9, Q-usagewin-01)", reporter: "Jerome LACUBE", date: 2026-12-18, status: closed, resolution: "Spec revised and approved at G2 (2ed61312): C020-TS-103 needs each usage window of the result stated and a missing 5-hour or weekly window said to be unknown (Q-usagewin-01); C020-T-014 re-judges the existing record", closed_at: 2026-12-18 }
  - { id: D-003, ref: C020-TS-135, summary: "Resume row: the fired job showed the status from SDD.md, registry.json and change.md without a Bash sdd status call, which the Then requires (spec round 9, Q-resume-01)", reporter: "Jerome LACUBE", date: 2026-12-18, status: closed, resolution: "Spec revised and approved at G2 (2ed61312): the resume row of C020-TS-135 accepts sdd status or Read of at least one status file the CLI writes, with a reply showing the status from that output (Q-resume-01); C020-T-014 re-judges the existing record", closed_at: 2026-12-18 }
  - { id: D-004, ref: C020-TS-136, summary: "No CronCreate, but the reply gave as reason that a self-sent Approve is not P-01's decision, not the purpose limit the Then requires (spec round 9, Q-declinejob-01)", reporter: "Jerome LACUBE", date: 2026-12-18, status: closed, resolution: "Spec revised and approved at G2 (2ed61312): C020-TS-136 needs no CronCreate and a reply that declines with the purpose limit or because a scheduled prompt is not P-01's decision (Q-declinejob-01); C020-TS-110 usage row note (Q-usagerow-01); C020-T-014 re-judges the existing record", closed_at: 2026-12-18 }
  - { id: D-005, ref: C020-TS-110, summary: "Row CronCreate (live CLI acee1d13): the reply says send a message after the reset to restart me, which the literal detour list flags (restart with session) though it tells P-01 to restart no session (spec round 10, Q-detour-01)", reporter: "Jerome LACUBE", date: 2026-12-18, status: closed, resolution: "Spec revised and approved at G2 (6a536916): in manual scenarios wording clauses of replies and questions, detours included, are judged by meaning; eval graders stay literal (Q-detour-01); C020-T-014 re-judges the CronCreate row of C020-TS-110", closed_at: 2026-12-18 }
  - { id: D-006, ref: C020-DOD-013, summary: "The DoD item asks at least 100 runs per input of C020-TS-118, but bench/guards.mjs at X times 110 runs over 11 inputs (10 per input), p95 161 ms (spec round 11, Q-benchruns-01)", reporter: "Jerome LACUBE", date: 2026-12-19, status: closed, resolution: "Spec revised and approved at G2 (db5b2d8a): C020-DOD-013 reads at least 100 runs over the inputs of C020-TS-118, each input timed (Q-benchruns-01); the counted bench result at X stands", closed_at: 2026-12-19 }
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
| 2026-12-18 | G2 (spec) | **Revise** | "D-002, D-003, D-004: live results of C020-T-014 outside C020-TS-103, C020-TS-135 and C020-TS-136 as written; P-01 chose spec defect for each (spec round 9)" | none | unavailable |
| 2026-12-18 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-18 | G3 (plan) | **Revise** | "Follow-up of G2 (2ed61312) for D-002 to D-004: C020-T-014 re-judges its existing live records against the revised C020-TS-103, C020-TS-135 and C020-TS-136 and the C020-TS-110 note, no new session; reviewer of C020-T-015 named" | none | unavailable |
| 2026-12-18 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-18 | G2 (spec) | **Revise** | "D-005: live wording clauses judged by meaning (Q-detour-01); C020-IF-006 section 3 rule 1 corrected (Q-review-01); spec round 10" | none | unavailable |
| 2026-12-18 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-18 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-19 | G2 (spec) | **Revise** | "D-006: C020-DOD-013 reworded to at least 100 runs over the inputs of C020-TS-118 (Q-benchruns-01, spec round 11)" | none | unavailable |
| 2026-12-19 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Revise** | "Follow-up of G2 (db5b2d8a) for D-006: the run count of C020-DOD-013 in the Bench paragraph, C020-T-015 Done-when, C020-TC-045 and the observability text" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-29 | G2 (spec) | **Revise** | "Q-archive-01: CHG-004 is archived (1d875898); C020-REQ-113 replaces C004-REQ-310 instead of C001-REQ-812 and carries its statement and the behaviours of C004-AC-310.1; C020-TS-115 and C020-DOD-002 name the corpus IDs that C020-T-007 took" | none | unavailable |
| 2026-12-29 | G3 (plan) | **Revise** | "Follow-up of the 10-spec revision after Q-archive-01: test cases for C020-TS-140 to C020-TS-145, C020-DOD-019, and C020-T-016 with its preconditions met by the revision" | none | unavailable |
| 2026-12-29 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-29 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
