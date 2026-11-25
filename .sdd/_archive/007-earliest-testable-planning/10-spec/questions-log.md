---
id: "C007-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-007"
phase: 10-spec
status: draft
---
# CHG-007 — Questions log (10-spec)

## Round 1 — 2026-11-23

### Q-legacy-01 — How does the new lint rule treat plans approved or archived before CHG-007?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (spec-writer, inline analysis, unscored)
- **Why it matters:** sets the scope of the new lint rule: which existing plans it reports after an update, here and at adopters, and what a revision of an old plan must add (OQ-1).
- **Options:**
  1. Open plans only (Recommended) — checks only while 20-plan is draft, in-review or in-revision, as LINT-HAND-003 does: approved and archived plans raise nothing, and an old plan reopened by a revision must then state a demo or exception per milestone.
  2. Until first approval — a plan approved once is never checked again: old plans stay exempt in a revision, but a revision of a new plan could drop a demo without a finding.
  3. Warning on approved plans — error while open, warning once approved and not archived: old gaps stay visible, but P-01 can clear such a warning only by a revision.
- **Rejected:** Cut-off date — a fixed date in the CLI differs from each adopter's update date, so plans approved with an earlier version after that date would be reported wrongly; Optional key (check only plans that have the Demo field) — a plan that leaves the field out would pass, against the required field of DEC-001 and the check of G-1.
- **Sources:** ideation §11 OQ-1, C007-DEC-001, C005-REQ-108, C005-REQ-116, E-39, E-58, E-60, E-71, E-72
- **Answer:** Open plans only (Recommended)
- **Extracted instructions:** none

### Q-reasons-01 — Which reasons are on the closed list that a milestone may give instead of a demo?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (spec-writer, inline analysis, unscored)
- **Why it matters:** the lint checks the list and the planner and the critic use it: a longer list makes the exception easier, a shorter one forces demos where nothing new can be shown (OQ-2).
- **Options:**
  1. Three reasons (Recommended) — foundation (set-up or spike; still ends with the smallest check that runs), no-visible-effect (migration or refactor), external-dependency (something the demo needs is unavailable); release and close milestones show a command output instead.
  2. Four, with close — adds close for release, evidence and archive milestones, which end all three measured plans, but lets the last milestones of every plan skip the demo.
  3. Two reasons — only foundation and external-dependency: strictest, but a migration or refactor must then repeat an earlier demo, which the rubric would question.
- **Rejected:** Add a cost reason — cost would make the exception the easy path for agent-prompt plans, where each demo is a paid run (ideation §9); Six or more finer reasons — same effect in lint and rubric as the three, with a longer list to read.
- **Sources:** ideation §11 OQ-2, C007-DEC-003, C007-OA-003, E-30
- **Answer:** Three reasons (Recommended)
- **Extracted instructions:** none

### Q-lite-01 — What form does the lighter demo checkpoint of a lite plan take, and what does lint check in it?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (spec-writer, inline analysis, unscored)
- **Why it matters:** decides the lite plan template, what the lint can check in a lite plan, and what the upgrade to full carries into the demo block (OQ-6, DEC-004).
- **Options:**
  1. Checkpoint table (Recommended) — one short section with a row per checkpoint (task after which it runs, steps, expected result, TS IDs, or a listed exception); lint asks for at least one complete row, and one row becomes one demo block at the upgrade to full.
  2. One demo per plan — one demo in Strategy naming the task after which it runs, or one exception: lightest, but a lite plan as large as CHG-005 (25 tasks) then shows one result only.
  3. Demo field on tasks — optional task field that at least one task must carry: the implementer meets it in task order, but P-01 must read every task to find the demos.
- **Rejected:** Milestone table with IDs, as in full plans — DEC-004 asks for a light checkpoint, and this is the full form; Guidance and rubric only — gives the lint nothing to check and the upgrade nothing to carry (DEC-001, DEC-004).
- **Sources:** ideation §11 OQ-6, C007-DEC-004, E-11, E-18, E-25, E-105, E-115
- **Answer:** Checkpoint table (Recommended)
- **Extracted instructions:** none

### Q-demorun-01 — How does a milestone demo reach the implementer, who walks the hand-off task list and never reads milestones?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the requirements on the demo block, the task files and the hand-off depend on it (OQ-5); ideation §11 gave OQ-5 to the architect, and the conductor asked P-01 because it changes the plan's interface.
- **Options:**
  1. Step in last task (Recommended) — the demo block names the milestone task after which it runs, and that task's Verification and Done when carry the demo: the implementer already follows both, with no extra task and no hand-off template change, but a revision that reorders tasks must move it.
  2. Demo task per milestone — a separate task with its own status and report, impossible to miss: costs one more task per milestone, each with requirement and test links to satisfy TR-07.
  3. Rules line in hand-off — one fixed line telling the implementer to run each milestone's demo: smallest plan text, but it depends on the implementer looking up milestones, and it breaks four pinned test cases.
- **Rejected:** Non-task list item in the ordered task list — the implementer selects tasks, and an item without a task has no status or report to record that it ran.
- **Sources:** ideation §11 OQ-5, C007-DEC-002, C007-DEC-004, E-15, E-16, E-127, E-129 to E-135, E-137, E-139, E-140
- **Answer:** Step in last task (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-23

### Q-early-01 — How early must the first demo come in the planner eval?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (test-designer, inline analysis, unscored)
- **Why it matters:** sets the threshold of C007-NFR-601 and so whether the change counts as proven against the measured 48% to 95%; a toy plan has few tasks, so one task moves the share by many points.
- **Question as asked:** counted as the share of hand-off tasks listed before the task that carries the demo; fixture: a new small toy change with one command, at least three layers and at least four visible results; each counted run must meet the limit.
- **Options:**
  1. At most one third (Recommended) — at most one third of tasks before the demo task, one task before it always allowed: about 15 points below the best measured plan and fits a toy plan (with 6 tasks, the third may carry it), but leaves room for a first slice that is not the thinnest.
  2. At most one quarter — at most one quarter, one task always allowed: a clearer proof (about half the best measured plan), but with 6 tasks the demo must come in the second task, so one extra set-up task fails a run.
  3. Within the first three — the demo task is among the first three of the list: simplest and independent of plan size, but cannot be compared with the measured percentages and allows 40% in a 5-task plan.
- **Rejected:** Below 48% — any value under the best measured plan passes, so it shows earlier but not clearly earlier (ideation G-2); Compare with the 0.1.1 planner on the same toy — plans of 0.1.1 hold no demo, so the comparison needs a person's judgement, and it doubles the paid runs.
- **Sources:** C007-NFR-601, ideation §4.1 G-2, ideation §11 OQ-4, baseline-survey §2, C007-AS-01, C007-AS-03, C007-TS-108
- **Answer:** At most one third (Recommended)
- **Extracted instructions:** none

### Q-early-02 — How many planner eval runs, at what cost limit per run?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (test-designer, inline analysis, unscored)
- **Why it matters:** decides the limits of C007-NFR-101, whether DOD-G-01 is met without a waiver, and which planner behaviours are proven by real runs.
- **Question as asked:** three cases (full plan, lite plan, revision); whole-plan runs measured 0.51 to 0.71 USD against P-01's 0.50 USD cap; all options assume runs on the Claude subscription (cost notional, not stopped by the per-task total), P-01 to say so if the prepaid API key is wanted instead; in every option a 2 of 3 result comes back to P-01 before DOD-G-01's 10-run check (about 6 USD).
- **Options:**
  1. 3 runs, cap 1.00 USD (Recommended) — three runs of each case with a 1.00 USD cap per run, at most 3 USD per case and about 2 expected, one plan task per case: runs end normally and 3 of 3 meets DOD-G-01, but it lifts the 0.50 USD cap for these cases (CHG-005 records the same exception).
  2. 3 runs, stop at 0.50 USD — three runs of each case stopped at 0.50 USD and judged on the files written by then: keeps the cap, and all 5 measured lite runs passed cut off this way, but CHG-007 plans are longer, so a cut-off plan can fail a good planner.
  3. Full plan only, 3 at 0.50 — three runs of the full-plan case only: cheapest and probably within the cap (not measured yet), but the lite plan, demo steps in tasks and the revision are proven by text tests only, and their eval scenarios are rewritten.
- **Rejected:** 1 run per case with a DOD-G-01 waiver — one pass of a model run shows little and needs a waiver at the gate; 10 runs per case — release tier, about 6 USD per case, rejected in Q-proof-01 (DEC-005).
- **Sources:** C007-NFR-101, C007-DEC-005, DOD-G-01, C002-NFR-105, E-177 to E-183, `evals/harness/run.mjs:17-18`
- **Answer:** 3 runs, cap 1.00 USD (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-11-24

Questions raised by the critic's findings (`90-critic-report.md`); written by the conductor, candidates inline and unscored.

### Q-reldemo-01 — What may stand in the Scenarios cell of a release or close milestone?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** Q-reasons-01 gives release and close milestones a command output instead of an exception, but a complete demo row needs a TS ID, and publishing or archiving usually shows no scenario of the change (CR-1).
- **Options:**
  1. TS or DoD ID (Recommended) — the cell accepts a scenario ID or a definition-of-done ID, so a release row links the DoD item its output proves: keeps one form and a real link, and extends DEC-002's "linked TS IDs" by DoD IDs; a feature milestone with only a DoD ID is a rubric finding.
  2. TS ID only — keep DEC-002 exactly: the planner links a scenario that the release also proves, at the cost of forced links that the rubric then questions in nearly every full plan.
  3. Add a close reason — reopens Q-reasons-01: a fourth exception, close, for release and close milestones; simplest, but the last milestones of every plan may then skip the demo.
- **Rejected:** Scenarios cell optional for every row — removes the link DEC-002 asks for from feature demos too.
- **Sources:** CR-1, C007-DEC-002, Q-reasons-01, C007-REQ-102, C007-IF-01 §2.1
- **Answer:** TS or DoD ID (Recommended)
- **Extracted instructions:** none
- **Conductor's reading, not P-01's words (2026-11-24, CR-22):** "DoD ID" includes the global items of the constitution (`DOD-G-nn`), because an archive or release demo may prove only a global item (DOD-G-06). To be shown to P-01 at G2.

### Q-stale-01 — How is a stale plan treated?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** a plan made stale by a spec revision is not checked by lint or the gate summary, then the gate sets it in-review and refuses the Approve; the bare CLI approves it from stale without demos (CR-2). Amends the statuses of Q-legacy-01.
- **Options:**
  1. Check stale plans too (Recommended) — adds stale to the three statuses: lint, gate summary and both approval paths agree and the finding shows before P-01 decides; an old approved plan that goes stale then needs a demo or exception before re-approval, and its lint shows errors until then.
  2. Accept the difference — keep the three statuses exactly as LINT-HAND-003 has them and state the two paths in the spec: no more findings on old plans, but the late refusal at the gate stays.
- **Rejected:** Change gate-protocol so that lint runs after in-review — changes a procedure outside scope and leaves the bare CLI path; Exempt plans first approved before CHG-007 — lint reads no approval date (E-72).
- **Sources:** CR-2, Q-legacy-01, C007-REQ-124, `src/lint/rules/hand-003.ts:9`
- **Answer:** Check stale plans too (Recommended)
- **Extracted instructions:** none

### Q-runf-01 — Does the full-plan eval run write task files?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** no run shows that a newly written full plan carries the demo into its task files, the approved check of G-4 (CR-7).
- **Options:**
  1. Write carrier tasks (Recommended) — run F also writes the task files that carry a demo (not all tasks), checked for the demo step and entry: proves the main case, at a higher cost per run (unmeasured) against the 1.00 USD cap; a probe run of it needs P-01's word only if it exceeds the cap.
  2. Write all task files — the most realistic run, but costs most: likely near or over the 1.00 USD cap, where a cut-off run can fail a good planner.
  3. Accept the reduced check — no change: the full case is observed on the revision run only, stated in the spec so that P-01 accepts it at G2; cheapest, but G-4 is then weaker than approved.
- **Rejected:** A fourth eval case for task files — adds paid runs beyond the three agreed in Q-early-02.
- **Sources:** CR-7, C007-GOAL-04, Q-early-02
- **Answer:** Write carrier tasks (Recommended)
- **Extracted instructions:** none

### Q-archive-01 — Where does the demo go when the archive task is the last covered task?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor, inline analysis, unscored)
- **Why it matters:** the demo would wait for P-01's go-ahead on the archive or be skipped by `/architect:archive`, against C007-NG-05 (CR-5). Amends Q-demorun-01 for this case.
- **Options:**
  1. Last other task (Recommended) — the demo sits in the last covered task that is not the archive task, so it never waits on P-01; only a demo whose result is the archive itself may sit in the archive task, as an optional, unrequired step if P-01 uses `/architect:archive`.
  2. Keep the archive task — as drafted: the last task carries it, with a step before the archive command; simplest rule, but the last demo can wait on P-01's go-ahead or be skipped.
- **Rejected:** Exempt the last milestone — lets the last demo be skipped without an exception; Let `/architect:archive` run the demo — changes a command outside scope.
- **Sources:** CR-5, Q-demorun-01, C007-NG-05, `.claude/skills/sdd-implement/references/close-out.md:35`
- **Answer:** Last other task (Recommended)
- **Extracted instructions:** none

## Revision decision — 2026-11-25 (no interview round)

### Caps and limits of the planner eval cases
- **Blocking:** yes · **Material:** yes · **Candidates considered:** none by this revision. The conductor of this revision asked no question;
  P-01 gave the values as the reason on `/architect:revise`.
- **Why it matters:** `50-interfaces/README.md`, C007-NFR-101 and C007-DOD-009 name a session cap of 1.00 USD and a case limit of 3.00 USD,
  where the cap rows of `evals/harness/caps.mjs` and the sessions 2 to 12 follow P-01's later answers. Amends Q-early-02 and the limits of
  C007-NFR-101 by its stop rule.
- **Sources:** `docs/chg007-evidence.md`, "Stop of case F" and "Second stop of case F" (2026-11-25): the implementer's record of P-01's two answers
  in another session, quoted there as "1 yes, 2 yes, 3 yes" (point 3) and "1a and 2a" (1a); not heard by this conductor. The record adds that the
  limit of the plan task C007-T-012 is 8.00 USD too, that the 5 USD per plan task stays for the other two, and that session 1 of case F ran at the
  cap of 1.00 USD and does not count.
- **Answer (the reason as given on the command):**
  P-01's answers of 2026-11-25 set the session cap of the planner cases F, L and R to 1.50 USD and their case limits to 8.00, 4.50 and 4.50 USD: align 50-interfaces/README.md, C007-NFR-101 and C007-DOD-009
- **Extracted instructions:** align the three places with these values.
