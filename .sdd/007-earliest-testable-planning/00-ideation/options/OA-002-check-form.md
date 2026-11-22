---
id: C007-OA-002
artifact: ideation/option-analysis
change: CHG-007
phase: 00-ideation
status: draft
title: "Granularity and form of the tangible check"
---

# C007-OA-002 — Granularity and form of the tangible check

## Problem

P-01 defines "testable" as mostly visible or tangible checks: see the UI, connect to the APIs,
run small test programs; an automated test report can count, but it is not the main point. These
checks are spread along the milestones and work packages, not only at the end
(`questions-log.md`, Q-testable-01; problem in Q-meaning-01). This decision sets three things:
the granularity of the check (per milestone, per task, or both), its form (demo steps with an
expected visible result, acceptance scenario IDs, a smoke command, a UI step or screenshot), and
who runs it (the implementer agent, P-01, or both). Existing anchors: a milestone has a checkable
exit criterion (`plugins/architect/skills/planning/SKILL.md` §Strategy); a task has a
**Verification** section with runnable commands and **Done when** checkboxes (§Tasks); the test
plan already has test cases at level `manual` that name who executes them (§Test plan); DOD-G-01
accepts manual scenarios with an executed record. Constraints: P-01's time per milestone and
eval spend are both limited (brief); principle 5 asks for evidence over assertion. Out of scope:
how strongly the check is enforced (C007-OA-001) and what to do when no tangible check is
possible (C007-OA-003).

## Criteria

| Criterion | Weight |
|---|---|
| Tangible for P-01 | 35% |
| Low P-01 time per milestone | 20% |
| Objective and repeatable | 15% |
| Low planning overhead | 15% |
| Fit with existing plan artifacts | 15% |

- **Tangible for P-01:** the check shows P-01 something to see or feel (a screen, an API
  response, a program's output), as asked in Q-testable-01. This is P-01's main point, hence the
  largest weight.
- **Low P-01 time per milestone:** P-01 is not required to act at every step; P-01 can look when
  P-01 chooses.
- **Objective and repeatable:** the check states an expected result, can be re-run, and leaves a
  record usable as evidence (principle 5, DOD-G-01).
- **Low planning overhead:** little extra text per plan for the planner and the implementer, and
  no artificial checks for tasks with nothing to show.
- **Fit with existing plan artifacts:** reuses the exit criterion, the task Verification
  section, TS/TC links and manual test cases rather than adding parallel structures.

## Candidates

- **A — P-01 demo script per milestone:** each milestone has numbered demo steps (command, URL,
  UI action) and the expected visible result; P-01 runs them at the end of the milestone.
- **B — Scenario IDs per milestone (automated):** the milestone exit criterion lists the
  acceptance scenarios (TS IDs) that pass in the project's check command; the implementer runs
  them.
- **C — Smoke command per task:** every task's Verification includes one command with visible
  output (run a small program, call an endpoint); the implementer runs it.
- **D — Layered demo, implementer-run and recorded, P-01 optional:** each milestone has a demo
  block (steps, expected visible result, linked TS IDs where they exist); the implementer runs it
  at milestone end and records the output (terminal transcript or screenshot path) with the
  milestone's last task report; P-01 may replay the steps. A task adds an optional "Try it" line
  when it yields something observable on its own.
- **E — P-01 check per task:** every task ends with a short check P-01 runs and confirms before
  the next task starts.

## Scores

| Candidate | Tangible for P-01 | Low P-01 time per milestone | Objective and repeatable | Low planning overhead | Fit with existing plan artifacts | Weighted |
|---|---|---|---|---|---|---|
| A — P-01 demo script per milestone | 5 | 3 | 3 | 4 | 3 | 3.85 |
| B — Scenario IDs per milestone | 2 | 5 | 5 | 5 | 5 | 3.95 |
| C — Smoke command per task | 3 | 5 | 4 | 3 | 4 | 3.70 |
| D — Layered demo, recorded, P-01 optional | 5 | 4 | 4 | 3 | 4 | 4.20 |
| E — P-01 check per task | 5 | 1 | 2 | 2 | 2 | 2.85 |

Justification:

- **A:** *Tangible 5* — P-01 sees the result directly. *Time 3* — one demo per milestone is
  mandatory for P-01, also when P-01 is busy. *Objective 3* — expected result stated, but the
  record depends on P-01 writing it down. *Overhead 4* — one block per milestone. *Fit 3* — a new
  block; it maps onto manual test cases that name their executor.
- **B:** *Tangible 2* — P-01 gets a test report, which Q-testable-01 says "could" count but is
  not the main point; scenario-based exit criteria are already possible today and the problem
  persists. *Time 5* — nothing for P-01 to do. *Objective 5* — automated and repeatable.
  *Overhead 5* — the exit criterion already exists. *Fit 5* — pure reuse of TS IDs and the exit
  criterion.
- **C:** *Tangible 3* — visible output exists, but the implementer sees it, not P-01, and many
  per-task outputs are fragments rather than user-level results. *Time 5* — no P-01 step.
  *Objective 4* — a command with expected output. *Overhead 3* — every task needs one, which is
  artificial for tasks with nothing observable. *Fit 4* — lives in the existing Verification
  section.
- **D:** *Tangible 5* — the milestone result is shown as steps P-01 can replay and as a recorded
  transcript or screenshot P-01 can look at. *Time 4* — P-01 reads the record or replays when P-01
  chooses; nothing blocks on P-01. *Objective 4* — expected results, TS links and a record; parts
  of a UI demo stay manual. *Overhead 3* — a milestone block plus optional task lines. *Fit 4* —
  extends the exit criterion, the task Verification section and manual test cases; the place of
  the record (task report or a demo record file) is a spec detail.
- **E:** *Tangible 5* — maximal visibility. *Time 1* — P-01 becomes a step of every task, which
  contradicts the constraint on P-01's time. *Objective 2* — dozens of small manual
  confirmations with no standard record. *Overhead 2* — a check for every task, many artificial.
  *Fit 2* — the hand-off has no per-task P-01 step, and implementers would block on P-01.

## Sensitivity

D leads B by 0.25 and A by 0.35.

- **Toward B:** D's lead over B comes from tangibility (3 points) against B's one- or two-point
  advantages on every other criterion. With planning overhead and fit fixed at 15% each, B
  overtakes D when "tangible for P-01" falls below about 29%; for example at 25% tangibility and
  25% objectivity, B scores 4.25 and D 4.10. That contradicts Q-testable-01, where P-01 put
  visible checks first; it is plausible only if P-01 later prefers unattended reports.
- **Weight check:** with tangibility at 30% and objectivity at 20%, D scores 4.15 and B 4.10;
  D still leads, but within 0.10. The ranking holds only while tangibility stays the largest
  weight.
- **Toward A:** if P-01 wants to run every milestone demo personally and gives no value to the
  recorded evidence (D's time score falls to 3 and its objectivity to 3), D scores 3.85, level
  with A; A then wins on lower planning overhead and D on fit with existing artifacts.
- **Eval spend:** for agent-prompt projects a demo run costs model calls; C007-OA-003 bounds
  that (a dev-tier transcript, not an eval suite), so it does not change this ranking.

## Presented

1. D — Layered demo, implementer-run and recorded, P-01 optional (Recommended)
2. B — Scenario IDs per milestone (automated)
3. A — P-01 demo script per milestone

## Recommendation

**D — a demo block per milestone, run and recorded by the implementer, replayable by P-01, with
an optional "Try it" line on tasks that show something on their own.** It gives P-01 the visible
result Q-testable-01 asks for without making P-01 a required step of every milestone.

No near tie: D leads the next presented candidate, B, by 0.25.

## Rejected

- C — Smoke command per task: the output is seen by the implementer, not P-01, and it forces
  artificial checks on tasks with nothing to show; D keeps its useful part as the optional
  "Try it" line.
- E — P-01 check per task: it makes P-01 a step of every task, against the stated limit on
  P-01's time, and blocks implementers while P-01 is away.
