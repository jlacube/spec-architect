---
id: "C007-IDE-QLOG"
artifact: ideation/questions-log
change: "CHG-007"
phase: 00-ideation
status: draft
---
# CHG-007 — Questions log (00-ideation)

## Round 1 — 2026-11-22

The question dialog was refused (P-01 wanted to clarify); the round was asked again as text (interview-protocol §4).

### Q-meaning-01 — What does "earliest-testable planning" mean for the order of milestones and tasks?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (inline analysis by the conductor)
- **Why it matters:** sets the core problem and scope of CHG-007; research and discovery depend on it.
- **Options:**
  1. Skeleton + scenario milestones (Recommended) — first milestone a thin end-to-end slice that runs and is tested; each later milestone ends with named acceptance scenarios passing, ordered so scenarios pass as early as possible.
  2. Scenario milestones only — milestones ordered so the earliest acceptance scenarios pass first; smaller, integration may still come late.
  3. P-01 demo checkpoints — each milestone ends with something P-01 can try by hand; focuses on what P-01 sees, weaker on automated tests.
- **Rejected:** Per-task testability only (every task leaves a passing test) — the tests-first rule of the implementer already covers it and it does not change the order; Walking skeleton alone — subsumed by option 1.
- **Sources:** conductor, step 2
- **Answer:** it means that I usually noticed the work packages are made in a way that we need to implement like 80% of them to be really able to test something or see (UI) something from a user perspective. I'd like (whenever and wherever possible) to switch to a more demoable / tangible outcome bits that the users can see / feel
- **Extracted instructions:**
  - The problem: about 80% of the work packages must be implemented before anything can be tested or seen from a user's perspective.
  - Goal: demoable, tangible outcome increments that users can see or feel, early and throughout.
  - "whenever and wherever possible": a strong preference, not an absolute rule. (Conductor's interpretation, not P-01's words: that the plan states why when an increment cannot be demoable; P-01 later chose this form in Q-exceptions-01.)

### Q-testable-01 — What does "testable" mean for the milestone checkpoints?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (inline analysis by the conductor)
- **Why it matters:** decides what a milestone or work package must deliver to count as testable.
- **Options:**
  1. Automated tests pass (Recommended) — named tests or evals pass in the project's check command; objective, unattended.
  2. Tests + P-01 try-out — automated tests plus a short manual check by P-01 at each milestone; catches more, costs P-01 time.
- **Rejected:** P-01 try-out only — loses the unattended regression value of tests; Eval scores only — fits agent prompts, not general code.
- **Sources:** conductor, step 2
- **Answer:** Could be automated tests report but mostly about having visible/tangible tests (see the UI, connects to the APIs, run small testing programs etc) along the way of the god many milestones and work packages to implement
- **Extracted instructions:**
  - "Testable" means mostly visible or tangible checks: see the UI, connect to the APIs, run small test programs; an automated test report can count, but is not the main point.
  - These checks are spread along the many milestones and work packages, not only at the end.

## Round 2 — 2026-11-22

### Q-enforcement-01 — How strongly does Architect make plans put a tangible increment early and in every milestone?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (OA-001)
- **Why it matters:** decides which components CHG-007 changes: planner skill, critic rubric, plan templates, lint rules, gate summary.
- **Options:**
  1. Required Demo field (Recommended) — guidance + rubric + a required Demo field per milestone; lint checks only that each milestone names a demo or a justified exception (3.80; near tie, wins on flexibility and reversibility).
  2. Demo field + numeric limits — plus a lint limit "first demo after at most N% of tasks" and a gate-summary metric (3.80); strongest, but no data for N.
  3. Guidance + rubric only — critic judges each plan (3.45); varies between runs.
- **Rejected:** Planner guidance only — no check at all (2.85); Do nothing in Architect — the status quo (2.60).
- **Sources:** OA-001 (options analyst)
- **Answer:** Required Demo field (Recommended)
- **Extracted instructions:** none

### Q-checkform-01 — What does the tangible check look like, how often, and who runs it?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (OA-002)
- **Why it matters:** sets what the plan template holds per milestone and per task, and P-01's time per milestone.
- **Options:**
  1. Milestone demo block (Recommended) — steps, expected visible result and linked TS IDs per milestone; the implementer runs it and records a transcript or screenshot; P-01 may replay; optional "Try it" line per task (4.20).
  2. Scenario IDs, automated — acceptance scenarios run automatically per milestone (3.95); a test report rather than something to see.
  3. Demo script P-01 runs — P-01 runs a script at every milestone (3.85); costs P-01 time, recorded only if P-01 writes it down.
- **Rejected:** Smoke command per task — the implementer sees the output, not P-01; artificial checks (3.70); P-01 check per task — blocks implementers while P-01 is away (2.85).
- **Sources:** OA-002 (options analyst)
- **Answer:** Milestone demo block (Recommended)
- **Extracted instructions:** none

### Q-exceptions-01 — How does a plan state "not demoable here", and what counts as tangible for non-UI work?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (OA-003)
- **Why it matters:** decides whether exceptions use a closed, lint-checkable reason list and whether the planning skill gets a per-project-type catalogue of tangible checks.
- **Options:**
  1. Closed reasons + catalogue (Recommended) — reason from a closed list plus one sentence; short catalogue of tangible checks per project type (UI, API/backend, CLI, library, agent prompts: one dev-tier run with transcript) (4.55).
  2. Only first may skip — only the foundation milestone may skip the demo (3.70); forces fake demos for mid-plan migrations.
  3. Tangible flag per task — yes/no flag with reason on every task (3.65); a field per task to review.
- **Rejected:** Free-text exception sentence — makes the exception the easy path, no definition for non-UI work (2.60); No exceptions, mandatory walking skeleton, waivers at G3 — makes P-01's strong preference absolute (3.30).
- **Sources:** OA-003 (options analyst)
- **Answer:** Closed reasons + catalogue (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-22

### Q-scope-01 — Implementer side in scope, or plan side only?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (cartographer, `evidence/baseline-survey.md`)
- **Why it matters:** `sdd-implement` is repository-local, not shipped (E-27); it walks the hand-off list and never reads milestones (E-15, E-16).
- **Options:**
  1. Plan side only (Recommended) — the plan carries the demoable order; the milestone demo is a step or task the implementer reaches in hand-off order; stays inside shipped artifacts.
  2. Plan side + sdd-implement — the implementer pauses at each milestone to run and record the demo; repo-local skill, needs an implementer session to prove.
- **Rejected:** sdd-implement only — does not change how plans are cut; A new shipped implementer skill — larger than the problem, a dedicated framework is its named successor.
- **Sources:** E-15, E-16, E-27 (cartographer)
- **Answer:** Plan side only (Recommended)
- **Extracted instructions:** none

### Q-scope-02 — Lite plans in scope too?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (cartographer, `evidence/baseline-survey.md`)
- **Why it matters:** the lite plan template has no milestone section and the milestone lint skips lite plans (E-11, E-18, E-25).
- **Options:**
  1. Full and lite (Recommended) — CHG-005 (lite) showed the same late-tangible shape (all five fixes tryable after 48% of tasks); lite gets a light checkpoint; the upgrade mapping is updated.
  2. Full profile only — smaller blast radius.
- **Rejected:** Lite profile only — the two largest plans measured are full; Guidance only, no template change — gives lite plans no place for the checkpoint.
- **Sources:** E-11, E-18, E-25, E-29 (cartographer)
- **Answer:** Full and lite (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-11-22

### Q-release-01 — How is CHG-007 released?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (inline analysis by the conductor)
- **Why it matters:** decides whether the plan needs release tasks, release evidence and release-tier evals.
- **Options:**
  1. With next release (Recommended) — no release of its own; ships with the next planned release (CHG-003, CHG-004 or a joint one).
  2. Own release at close — a minor version (0.2.0) with CHG-006 included; sooner, at the cost of release tasks, evidence and release evals.
- **Rejected:** npm CLI only — splits CLI and plugin versions (exact version match, CHG-002 Q-cli-03); Local tag only — adds nothing over the commit.
- **Sources:** conductor
- **Answer:** With next release (Recommended)
- **Extracted instructions:** none

### Q-proof-01 — How does CHG-007 prove that plans reach a tangible result early?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (inline analysis by the conductor)
- **Why it matters:** sets the verification of the change and its eval spend.
- **Options:**
  1. Static tests + small eval (Recommended) — lint-fixture and template tests, plus a few dev-tier planner runs on a toy change checking a demo or closed-list exception per milestone and an early first demo; within the $5-per-task budget.
  2. Static tests only — no eval spend; nothing shows the planner cuts plans differently.
  3. Static + dogfood next plan — the next real plan (CHG-003 or CHG-004) is measured; free, but the proof comes after the change closes.
- **Rejected:** Release-tier eval batch — cost far above the value for a planning-guidance change (C001-ADR-003 tiers).
- **Sources:** conductor
- **Answer:** Static tests + small eval (Recommended)
- **Extracted instructions:** none
