---
id: "CHG-016"
title: "Code review and smallest blast radius"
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
# CHG-016 — Code review and smallest blast radius

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01 beyond the words quoted here)
Created on 2026-12-10 from P-01's idea: "on the review side, minimize blast radius on brownfield and detect "ai slop" code and more generally badly written / designed code". P-01 chose "New change, full, brownfield (Recommended)".

- **Exists today:**
  - the plan measures the blast radius, the regression set and the hotspots (C001-REQ-611; `plugins/architect/skills/code-discovery/SKILL.md`);
  - the implementer stays within the targets of a task and adds no speculative features (`.claude/skills/sdd-implement/references/task-loop.md`, section 5);
  - build, lint and tests run as the constitution of the project asks.
- **Missing:**
  - no rule asks for the smallest change, and nothing compares the written code with the predicted blast radius;
  - nobody reviews the written code: the critic reads specs and plans only;
  - `ripwire --quality-delta` passes the command filter, but no procedure uses it.
- **Conflict to settle first:** the first version put the review of implementation code out of scope (IDEA-NG-03 and section 5.3 of the archived CHG-001 ideation). It named a check of code against the spec as a later extension.
- **Candidate directions:** smallest change as a criterion of the plan and of its review; a separate reviewer per task or milestone; measures before and after; a short list of provable faults, such as duplicated helpers, needless layers, dead code, tests that prove nothing, and patterns of the project that were ignored.
- **To settle in ideation:** what counts as "slop" in a form that can be shown; how false alarms are kept low; the cost limit per review; whether findings block a task or only inform; which languages are covered.
- **Order:** after the ideation of CHG-011, which decides who implements and how. Neighbours: CHG-012 (class-wide checks), CHG-004 (token cost).
