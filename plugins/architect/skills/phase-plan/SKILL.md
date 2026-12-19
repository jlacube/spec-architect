---
name: phase-plan
description: Procedure of the planning phase (20-plan) of an SDD change — entry checks (G2 approved and not stale), ADRs for open technical decisions, brownfield impact, work breakdown and task files, test plan, risks, rollout, observability, hand-off, traceability, critique and gate G3. Use when starting or continuing the plan of a change.
---

# Planning phase (20-plan)

Goal: define **how** and **in what order** the change is built and verified. Run the steps in
order; plan them as your task list (one task per step, titles as below). Files: C001-IF-06 (full
profile) or `plan.md` + `handoff.md` (lite).

## Step 1 — Check entry

- `sdd stale check <NNN>`; `10-spec` must be `approved` and not `stale`. Otherwise reply naming
  `10-spec` and its status, propose `/architect:revise spec <NNN>` (content must change) or
  re-approval through `/architect:gate <NNN>`; dispatch no specialist and stop.
- When `20-plan` is `not-started`, set it `draft` and `phase: 20-plan` in `change.md`, then
  `sdd status --write`.
- **Range.** Before the first dispatch of the phase or of its revision, run `sdd estimate <NNN>
  20-plan` (with `--kind` of the revision) and state the range it prints, as your range rule says.
- **Notice.** At the end of each step, run `sdd estimate <NNN> 20-plan` again. While usage reading
  is on, tell P-01 once in the phase window when the measured total first passes the top of the
  range; while usage reading is off, give no notice.

## Step 2 — Decisions

- List the technical decisions the spec leaves open (libraries, data strategy, integration,
  deployment). Dispatch `sdd-architect` for each: an option analysis and an ADR
  (architecture-decisions skill). Ask P-01 (interview-protocol) where the decision is theirs.

## Step 3 — Impact (brownfield and mixed)

- Dispatch `sdd-cartographer` for `30-impact/blast-radius.md`, `regression-set.md` and
  `hotspots.md` of the symbols the change touches. Independent of step 2: same turn.

## Step 4 — Work breakdown and tasks

- Dispatch `sdd-planner` (planning skill): `10-strategy.md`, `40-work-breakdown.md`,
  `50-tasks/T-*.md` (lite: the sections of `plan.md`).
- The planner decides the demos first: for each milestone or checkpoint row it writes the Steps, the
  Expected result and the Scenarios of the demo before it cuts the covered tasks of that milestone or row.
- Where a demo exception takes the place of the demo, for each milestone or checkpoint row it writes the
  parts of the exception other than After before it cuts the covered tasks.
- The planner writes the carrier tasks of the demo runs with their demo-run step and demo-run entry.

## Step 5 — Test plan

- Dispatch `sdd-test-designer` for `60-test-plan.md` (every TS → TC with level, location, data,
  environment). Can run in the same turn as step 6.

## Step 6 — Risks, rollout, observability, hand-off

- Dispatch `sdd-planner` for `70-risks.md`, `75-rollout.md`, `78-observability.md` (when NFRs
  exist) and `handoff.md` with its ordered task list.
- Once the Ordered task list is written, the planner confirms the After, the demo-run step and the
  demo-run entry of each demo run against it: After names the last covered task of that list.
- It corrects the After, the demo-run step and the demo-run entry that name or stand in another task.
- The brief therefore names among its outputs, beside `handoff.md`, the files that hold them: full
  `10-strategy.md` and `50-tasks/T-*.md`, lite `plan.md`.

## Step 7 — Trace, lint and critique

- Before each dispatch of `sdd-critic`, run `sdd review-baseline <NNN> 20-plan`.
- Run `sdd check <NNN>` in its own shell call for trace and lint.
- Dispatch `sdd-critic` (plan rubric). Run `sdd check <NNN>` again after the fixes, until lint has
  no error.
- Fix the findings under these round rules:
  - The fixes of every finding of one critique sent for fixing are dispatched in one turn.
  - The first fix round keeps the file owners in parallel. Every fix round after the first and
    every alignment goes to one author with leave to edit every file of the phase:
    `sdd-planner`. The brief of that author names the input pack, carries the fix of each
    finding and, with each fix in another role's file, states the rule of that file kind.
  - Questions returned by the specialists of one fix round are asked together, after every
    hand-back of that round and before the next dispatch. The round size of the question tool
    still applies.
  - Before you dispatch a fix round, an alignment or a re-review, run
    `sdd pack <NNN> --phase 20-plan --since review` in a first pass, or `--since approval` in a
    revision, and name the path of that pack in the brief.
  - A re-review follows a fix round that fixed at least one blocker or major finding.
  - After two re-reviews, a further re-review follows only a fix round that fixed a blocker.
  - No re-review follows a fix round that fixed no blocker or major finding.
  - Each minor finding goes to at most one fix round.
- **Exit:** lint without errors; no open blocker.

## Step 8 — Gate G3

- Present G3 with the gate-protocol skill; approve only on P-01's answer. Approval hands the plan
  to implementers through `handoff.md`.
