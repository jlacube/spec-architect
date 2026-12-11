---
id: "CHG-010"
title: "Reliable records and role tools"
kind: "brownfield"
profile: "full"
status: active
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:b68a5244aa9d24cdbbeaa542e1f6309b91b6fe790863ba58f52da7adb08ebd46", approved_at: 2026-12-09, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:bcc243a209b6b4b0ad4427a8661755889d980ad5f4f0668d04e3d4ea5370364a", approved_at: 2026-12-11, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:bc75918b55d6d925848258e238c79c03b1cded0fad71329912ad3681ef556ea0", approved_at: 2026-12-11, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C010-REQ-506, summary: "Row 3, places a to c, misses texts in which two shapes meet or a letter outside ASCII stands first, such as (-n/x, a=-n/x and é/x: Git Bash probably changes them, by reading from S-09, B-407 and B-423; CHG-013 solved the same for paths by naming what passes (C013-REQ-104)", reporter: "Jerome LACUBE", date: 2026-12-10, status: closed, resolution: "Row 3 of C010-REQ-506 names what passes, part by part, instead of the shapes that Git Bash changes; examples in C010-TS-519", closed_at: 2026-12-10 }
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

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-09 from P-01's request: "goal would be to start an ideation round after digesting this to address issues and improve behavior". P-01 chose "Three changes (Recommended)"; the other two are CHG-011 and CHG-012.

- **Source:** `C:\Sandbox\ClaudeCode\rust-agents-sdk\.sdd\_feedback\conductor-pre-ideation.md` and its raw reviews A to D (another repository, plugin 0.1.1). Finding IDs in parentheses are theirs, not IDs of this change.
- **Candidate directions (synthesis section 6):** 3, 6 (findings, waivers, decisions; delegations are in CHG-011), 8, 10, 11, 12, 14, and the three bug fixes (`C-02` with `C-03`, `C-06`, `B-09`).
- **Also:** ID blocks (`C-27`), plugin IDs in user changes (`C-29`), guard refusals (`C-31`), archive moving files that code reads (`D-17`), errata for archived changes (`D-18`); the last two are only in raw D.
- **Own observations, not in the report:** the archive task stays in-progress in CHG-005 to CHG-007; the auditor's definition conflicts with its permission to run `sdd status --write`.
- **Overlap to settle:** CHG-004 plans usage at gates, the one-pass correction and the check command.
