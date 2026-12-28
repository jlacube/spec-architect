---
id: "CHG-015"
title: "Compaction and session state"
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
# CHG-015 — Compaction and session state

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01 beyond the words quoted here)
Created on 2026-12-10 from P-01's list: "how to manage compaction (on all harnesses "Claude Code", "GitHub Copilot", "OpenCode" and "oxigent") efficiently and re-inject what's required" and "question of todolists - how they are handled at the moment". P-01 chose "full, brownfield (Recommended)". The state file of direction 13 comes from CHG-011 by the same answer.

- **Source:** `C:\Sandbox\ClaudeCode\rust-agents-sdk\.sdd\_feedback\` (another repository, plugin 0.1.1): T8 and direction 13 of `conductor-pre-ideation.md`; its findings A-15 and D-09 in the raw reviews A and D.
- **Two lists today:** the tasks of a plan are files in `.sdd/`; the conductor's phase steps live only in the task tool of the host (C001-REQ-219; on Copilot `todo`, on OpenCode `todowrite`, `plugins/architect/targets/*.json`).
- **Per harness, as read on 2026-12-10:**
  - Claude Code: the `SessionStart` hook has no matcher (`plugins/architect/hooks/hooks.json`) and was seen to run after a compaction. It prints at most 10 status lines (`src/hooks/session-start.ts`): no step, no pending dispatch, no open question.
  - GitHub Copilot: the same lines through its own `SessionStart` hook; whether that runs after a compaction is not checked.
  - OpenCode: no hook of ours for session start or compaction found; its release is CHG-003.
  - oxigent: P-01's words: "oxigent is a port of Claude Agents SDK from TS to Rust we worked together you and me on another session. repo is here : C:\Sandbox\ClaudeCode\rust-agents-sdk". It has its own compaction, which reads the project context again from disk (its `.sdd/_living/CAP-context-compaction.md`, requirement 1007). Its first change left hooks, subagents, skills and plugins for later (its archived ideation, section 5), and Architect has no target for it.
- **To settle in ideation:** what has to come back after a compaction, and at what token cost; whether the step list and the pending work are kept in `.sdd/`; what oxigent means here, since Architect cannot run on it as it is: a design it must allow for, or a target of its own.
- **Neighbours:** CHG-011 (session rotation, lessons file), CHG-004 (token cost), CHG-003 (OpenCode release), CHG-009 (other model providers).
