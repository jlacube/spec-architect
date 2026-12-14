---
id: "CHG-010"
title: "Reliable records and role tools"
kind: "brownfield"
profile: "full"
status: active
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:b68a5244aa9d24cdbbeaa542e1f6309b91b6fe790863ba58f52da7adb08ebd46", approved_at: 2026-12-09, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:5c4155cd1b454a38b5055e33306222e024b15f7c9da6adeb7dea828c3bd540d5", approved_at: 2026-12-14, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:fa164905d7dd5158ceabd3e407b7ddfd79f6443d0c586b148b719860c57943d6", approved_at: 2026-12-14, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C010-REQ-506, summary: "Row 3, places a to c, misses texts in which two shapes meet or a letter outside ASCII stands first, such as (-n/x, a=-n/x and é/x: Git Bash probably changes them, by reading from S-09, B-407 and B-423; CHG-013 solved the same for paths by naming what passes (C013-REQ-104)", reporter: "Jerome LACUBE", date: 2026-12-10, status: closed, resolution: "Row 3 of C010-REQ-506 names what passes, part by part, instead of the shapes that Git Bash changes; examples in C010-TS-519", closed_at: 2026-12-10 }
  - { id: D-002, ref: C010-IF-011, summary: "CHG-018 (G2 256cc5c): the Allowed: text of C010-IF-011 section 5 still allows sdd serena-launch with --user-data; C018-REQ-105 refuses serena-launch for agents (C018-IF-001 summary text). Fix before the CHG-010 tasks on src/hooks/guard-bash.ts start.", reporter: "Jerome LACUBE", date: 2026-12-11, status: closed, resolution: "C010-IF-011 section 5 Allowed text starts from the CHG-018 summary (not install or serena-launch); revision approved at G2 0b7af878", closed_at: 2026-12-14 }
  - { id: D-003, ref: C010-REQ-505, summary: "CHG-018 (G2 256cc5c): C010-REQ-505 would override refusal reasons that CHG-018 sets (e.g. row 5 of the C018-IF-001 refusal texts, session folder in an agent folder). Align its reasons with C018-REQ-101/102/103/105 before the CHG-010 tasks on src/hooks/guard-bash.ts start.", reporter: "Jerome LACUBE", date: 2026-12-11, status: closed, resolution: "C010-REQ-505 leaves rows 1 to 15 of the CHG-018 refusal texts as they are (C010-TS-621); revision approved at G2 0b7af878", closed_at: 2026-12-14 }
  - { id: D-004, ref: C010-REQ-411, summary: "CHG-018 (G2 256cc5c): C010-REQ-411 wants one error naming every cause at the gate commit, while C018-REQ-107 (HEAD file or any .git entry in the change folder) runs first and stops. Settle the order and the message before the CHG-010 tasks on src/gate/commit.ts start.", reporter: "Jerome LACUBE", date: 2026-12-11, status: closed, resolution: "C010-REQ-411 and C010-IF-010 section 5: the walk of C018-REQ-107 runs first and alone, then one ERR-CLI-018 names every other cause (C010-TS-619, C010-TS-620); revision approved at G2 0b7af878", closed_at: 2026-12-14 }
  - { id: D-005, ref: C010-REQ-410, summary: "CHG-018 (G2 256cc5c): C010-REQ-410 changes the gate commit so the CHG-018 glossary row Gate commit (Domain notes of the CHG-018 spec) becomes inexact. Align the row or the requirement when CHG-010 is revised.", reporter: "Jerome LACUBE", date: 2026-12-11, status: closed, resolution: "Glossary row Gate commit redefined in the glossary delta, pointing to Files of C010-IF-010 section 5; C010-REQ-410 aligned; revision approved at G2 0b7af878", closed_at: 2026-12-14 }
waivers: []
---
# CHG-010 — Reliable records and role tools

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-12-09 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Revise** | "CHG-013 owns the refusal of words the shell rewrites" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Revise** | "D-001" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-11 | G2 (spec) | **Revise** | "Q-criticcap-01: 1.50 USD for these two (Recommended); gaps found while planning: C010-ADR-003, corpus field callers, C010-AS-04" | none | unavailable |
| 2026-12-11 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-11 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-14 | G2 (spec) | **Revise** | "D-002 to D-005 and the CHG-020 overlaps (P-01: Spec revision, gaps apart (Recommended))" | none | unavailable |
| 2026-12-14 | G3 (plan) | **Revise** | "D-002 to D-005 and the CHG-020 overlaps (P-01: Spec revision, gaps apart (Recommended)); plan follows the spec revision" | none | unavailable |
| 2026-12-14 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-14 | G3 (plan) | **Approved** | "Approve" | none | unavailable |

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-09 from P-01's request: "goal would be to start an ideation round after digesting this to address issues and improve behavior". P-01 chose "Three changes (Recommended)"; the other two are CHG-011 and CHG-012.

- **Source:** `C:\Sandbox\ClaudeCode\rust-agents-sdk\.sdd\_feedback\conductor-pre-ideation.md` and its raw reviews A to D (another repository, plugin 0.1.1). Finding IDs in parentheses are theirs, not IDs of this change.
- **Candidate directions (synthesis section 6):** 3, 6 (findings, waivers, decisions; delegations are in CHG-011), 8, 10, 11, 12, 14, and the three bug fixes (`C-02` with `C-03`, `C-06`, `B-09`).
- **Also:** ID blocks (`C-27`), plugin IDs in user changes (`C-29`), guard refusals (`C-31`), archive moving files that code reads (`D-17`), errata for archived changes (`D-18`); the last two are only in raw D.
- **Own observations, not in the report:** the archive task stays in-progress in CHG-005 to CHG-007; the auditor's definition conflicts with its permission to run `sdd status --write`.
- **Overlap to settle:** CHG-004 plans usage at gates, the one-pass correction and the check command.
