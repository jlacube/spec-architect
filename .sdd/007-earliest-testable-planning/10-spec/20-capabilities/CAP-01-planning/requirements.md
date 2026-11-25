---
id: "C007-CAP-01"
artifact: spec/requirements
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Earliest-testable plans"
---
# C007-CAP-01 — Requirements

Terms (demo table, demo run, covered tasks, carrier task, archive demo, release or close milestone, DoD ID, complete, open
plan and others): `../../40-domain/glossary-delta.md`. The names and value forms of the parts are stated once: demo block C007-REQ-102, demo
exception C007-REQ-109 and C007-REQ-110, checkpoint row C007-REQ-120. Their syntax in the plan files is C007-IF-01.

### C007-REQ-101 — Strategy whose milestones carry a demo or a demo exception
- **Delta:** MODIFIED C001-REQ-601
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes `20-plan/10-strategy.md`, THE planner SHALL include the approach, the sequencing rationale, and milestones identified as `M-<seq>`, each with a goal, an exit criterion, its task IDs and either a demo block or a demo exception.
- **Rationale:** C007-DEC-001, C007-DEC-002, C007-DEC-003; ideation §4.1 G-1. Only the last part is new: the living statement lists a goal, an exit criterion and the task IDs (E-196), the strategy template has a column for each of these and none for a demo (E-74), and LINT-PLAN-001 checks these three (E-59, E-158) and keeps doing so. The rule holds for every milestone; a release or close milestone shows a command output (Q-reasons-01).
- **Stories:** C007-US-101, C007-US-103
- **Priority:** Must
- **Acceptance:** C007-AC-101.1
- **Evidence:** E-59 — `src/lint/rules/plan-001.ts:19` › `plan001` (reads goal, exit criterion and tasks of a milestone row, no demo; layer: grep); E-74 — `plugins/architect/templates/full/20-plan/10-strategy.md:1-18` › `-` (milestone table with five columns, none for a demo; layer: grep); E-196 — `.sdd/_living/CAP-planning.md:50` › `-` (living statement; layer: grep)

### C007-REQ-102 — Parts of a demo block
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a demo block, THE planner SHALL give it, in the form of C007-IF-01, the four parts `After` (the ID of one task of the change), `Steps` (one or more commands, requests or user actions, in the order in which they are performed), `Expected result` (what the person who performs the steps then sees, receives or opens) and `Scenarios` (one or more IDs: in a feature milestone those of acceptance scenarios of the change whose behaviour the demo shows, beside which DoD IDs of items that the demo proves may stand; in a release or close milestone such scenario IDs, such DoD IDs, or a mix of them; the items being those of the change's own Definition of Done (DoD) and of the constitution's Global DoD).
- **Rationale:** C007-DEC-002 (steps, expected visible result, linked TS IDs); Q-demorun-01 adds the task after which the demo runs, and C007-REQ-112 says which task that is. Q-reldemo-01 ("TS or DoD ID") adds the DoD ID: the output of a publication or of an archive usually shows no scenario of the change. The answer does not say whose DoD items count. That the items of the Global DoD count too is the conductor's reading of "DoD ID" and not P-01's words; it is logged under Q-reldemo-01 and shown to P-01 at G2 [ASSUMPTION: Q-reldemo-01]. Its reason: the DoD of a change lists the global items that it inherits (E-247), and a close can prove one of them, such as `DOD-G-02` or `DOD-G-06` of this repository, and no item of the change's own DoD; candidates: C007-IF-01 §13. Without it the items of the change's own DoD alone count. By the same answer a feature milestone with DoD IDs only is a finding, so they stand there beside a scenario and not in its place; C007-REQ-203 judges the IDs, and the lint takes each of them in any row (C007-REQ-122; C007-CON-02). A demo links no test case, because the test plan is written after the work breakdown (E-06). Ideation §8 lists an evidence reference among the parts; it is none of them here: the place follows from `After` (C007-IF-01 §6) and is named in the carrier task (C007-REQ-116), so it is stated once. The form holds whatever the template of the workspace holds: where an override has no demo table, the planner adds it (C007-IF-01 §10).
- **Stories:** C007-US-101
- **Priority:** Must
- **Acceptance:** C007-AC-102.1

### C007-REQ-103 — Place of the demo in the strategy template
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE strategy template SHALL hold, in the form of C007-IF-01, the place where each milestone states its demo block or its demo exception.
- **Rationale:** ideation §8 (Templates). The template has the milestone table of E-74 and no such place. The shared template text reaches every host without a mapping change (C007-CON-05; E-28). The place is the section Demos of C007-IF-01 §2.3 and §10, whose form defines no milestone ID twice (E-159 to E-162; C007-CON-07).
- **Stories:** C007-US-101
- **Priority:** Must
- **Acceptance:** C007-AC-103.1

### C007-REQ-104 — First milestone or checkpoint row shows the thinnest end-to-end path
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner cuts the work of a change into milestones or checkpoint rows, THE planner SHALL have the first of them show the thinnest end-to-end path of the change, unless that one states a demo exception.
- **Rationale:** ideation §4.1 G-2; C007-R-001, part A. A strong preference, not a mandatory skeleton (C007-OA-003, candidate E, rejected; Q-exceptions-01): the exception is open to the first milestone too. How early the first entry-point demo comes is measured by C007-NFR-601; whether the path is thin is judged by C007-REQ-201.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-104.1

### C007-REQ-105 — Later milestones and checkpoint rows each add a result
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner cuts the work of a change into milestones or checkpoint rows, THE planner SHALL have each of them after the first show a result that a user can see, call or run and that no earlier one shows, unless it states a demo exception.
- **Rationale:** ideation §4.1 G-2 ("each later milestone adds a result a user can see or run"); C007-R-001, part A (each slice visibly different from the one before). The vertical slice is the form that the planner prefers (C007-REQ-106) and no condition: a release or close milestone shows a command output (Q-reasons-01), which is such a result. Judged by C007-REQ-202 and C007-REQ-203.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-105.1

### C007-REQ-106 — Slicing guidance in the planning skill
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE planning skill SHALL tell the planner to cut work for an early demo by these five means: the thinnest end-to-end path first, vertical slices after it, the thinnest option of each layer for the first slice, stand-ins for the parts that are not built yet, and foundations limited to what the next slice uses.
- **Rationale:** ideation §8 (Planner guidance), drawn from C007-R-001, parts A and C. Today the skill names dependency as the only ordering criterion (E-01, E-02, E-04). Size: C007-CON-03.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-106.1

### C007-REQ-107 — Demos decided before the tasks are cut
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE phase-plan skill SHALL have the planner write the `Steps`, the `Expected result` and the `Scenarios` of each milestone or checkpoint row, or the parts of its demo exception other than `After`, before the planner cuts the covered tasks of that milestone or row.
- **Rationale:** ideation §8 (the demo checkpoints are known when tasks are cut). Today step 4 of the phase names the strategy, the work breakdown and the task files together and gives no order among them (E-06). `After`, also that of a smallest check, follows once the tasks have their order (C007-REQ-112) and is confirmed in the hand-off step (C007-REQ-125); until it is written the lint reports a demo that lacks it (C007-IF-01 §8).
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-107.1

### C007-REQ-108 — Hand-off order follows the demos
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes the Ordered task list section of `handoff.md`, THE planner SHALL list the covered tasks of each milestone or checkpoint row before the tasks that only later milestones or rows cover, except where `depends_on` requires another order.
- **Rationale:** ideation §2 (plans are cut and ordered by dependency only) and §4.1 G-2. C001-REQ-617 stays as stated: this requirement picks one of its topological orders. Today the list can mix milestones (E-22), so a demo that waits for the last task of its milestone (C007-REQ-112) can come late although its milestone is the first. C007-NFR-601 is measured on this list. The order by milestones is checked in a planner run (C007-TS-113). The order by checkpoint rows is checked by the skill text (C007-TS-114) and by the plan rubric (C007-REQ-205) and in no planner run, because a lite plan does not state the covered tasks of a row.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-108.1

### C007-REQ-109 — Demo exception with a listed reason
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a milestone or a checkpoint row without a demo, THE planner SHALL give it, in the form of C007-IF-01, a demo exception with the two parts `Reason`, one of the listed reasons `foundation` (set-up or spike), `no-visible-effect` (migration or refactor) and `external-dependency` (something that the demo needs is unavailable), and `Why`, one sentence that says why this reason applies.
- **Rationale:** C007-DEC-003; Q-reasons-01 ("Three reasons"), which closes OQ-2 for the list. The list is closed: cost is no reason (ideation §9), and neither is the release or the close of a change, which shows a command output instead.
- **Stories:** C007-US-103
- **Priority:** Must
- **Acceptance:** C007-AC-109.1

### C007-REQ-110 — Smallest check of a foundation milestone
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner gives a demo exception the reason `foundation`, THE planner SHALL add to it, in the form of C007-IF-01, the parts `After`, `Steps` and `Expected result` (C007-REQ-102) of the smallest check that runs.
- **Rationale:** C007-DEC-003 (a foundation milestone still ends with the smallest check that runs); Q-reasons-01. Its presence is judged by C007-REQ-204 and not by the lint, which checks the reason and its sentence (C007-CON-02). It reaches the implementer as a demo does (C007-REQ-112, C007-REQ-113).
- **Stories:** C007-US-103
- **Priority:** Must
- **Acceptance:** C007-AC-110.1

### C007-REQ-111 — Catalogue of tangible checks
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE planning skill SHALL give, for each of the five project types in the table of this entry, the tangible check and the expected cost of one run that the table states.
- **Rationale:** C007-DEC-003; the checks are those of C007-OA-003, candidate B; ideation §9 asks for the expected cost per demo type. Before CHG-007, one run of this repository's planner was measured at 0.22 to 0.71 USD (cases and sources: C007-NFR-101). P-01 confirms the entries at G2 (OQ-2). The terms that bound the catalogue: C007-REQ-126. The plan rubric gives the five checks to the critic, without their cost (C007-REQ-203). Size: C007-CON-03.
- **Stories:** C007-US-104
- **Priority:** Must
- **Acceptance:** C007-AC-111.1

| Project type | Tangible check | Expected cost of one run |
|---|---|---|
| UI | a screen or a user step | none beyond the implementer's session |
| API or backend | a request and its shown response | none beyond the implementer's session |
| CLI | a command and its printed output | none beyond the implementer's session |
| library | a small example program and its output | none beyond the implementer's session |
| agent prompts | one scripted run on a fixture at the dev tier, with its recorded transcript | one paid model run |

### C007-REQ-112 — Demo run placed after the last covered task
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes the Ordered task list section of `handoff.md`, THE planner SHALL have the `After` of each demo block, checkpoint row and smallest check that has `Steps` name the covered task that comes last in that section, the archive task left out unless it is the only covered task of the milestone or checkpoint row and the demo is an archive demo.
- **Rationale:** Q-demorun-01 ("Step in last task"), amended by Q-archive-01 ("Last other task"); ideation §4.1 G-4 (run when the milestone's tasks are done); C007-CON-01. The archive task runs on P-01's go-ahead only, or not at all when P-01 uses `/architect:archive` (E-202 to E-205), so a demo in it could wait for P-01 (C007-NG-05) or be skipped; an archive demo can be made nowhere else. Which milestone or row may state one: C007-REQ-127. A milestone or row whose only covered task is the archive task shows an archive demo or states a demo exception, with a reason other than `foundation`, whose smallest check would have no task. The trigger is the list and not the `Steps`, which are written before the tasks exist (C007-REQ-107). The list can mix milestones (E-22), so the last task is the last in hand-off order (C007-IF-01 §4), not the last in the milestone's Tasks cell. The link is judged by C007-REQ-205: C007-DEC-001 limits the lint to presence (C007-CON-02).
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-112.1

### C007-REQ-113 — Demo run carried by its carrier task
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner names a carrier task, THE planner SHALL write the demo run into that task, in the form of C007-IF-01: a step in its Verification that makes the demo run and an entry in its Done when that the demo run gave its `Expected result`, both stated as optional for an archive demo and for no other demo run.
- **Rationale:** Q-demorun-01; Q-archive-01 (form: C007-IF-01 §5.4): the demo run of an archive demo is not required when P-01 archives the change by `/architect:archive`, which makes no step of the task (E-205); C007-CON-01. The archive task carries no other demo run (C007-REQ-112), and an archive demo stands only where that task is the only covered one (C007-REQ-127), so no milestone or row with other covered tasks has an optional demo run. The implementer runs every Verification step of a task and confirms every Done-when box, and never reads milestones (E-15, E-16, E-157). The requirement adds no task, hence no TR-06 or TR-07 link (E-139, E-140), and changes no hand-off template, whose lines are pinned by tests (E-137). C001-REQ-602, C001-REQ-616 and C001-REQ-617 stay as stated.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-113.1

### C007-REQ-114 — Demo run moved when the tasks change
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a revision of the plan adds, drops or reorders tasks so that a carrier task is no longer the last covered task of its milestone or checkpoint row, THE planner SHALL move the demo run, that is its `After`, its demo-run step and its demo-run entry, to the task that is then the last covered one.
- **Rationale:** Q-demorun-01 (a revision that reorders tasks must move the demo). Without it a revised plan runs a demo before its tasks are done, or never when the carrier task is dropped. Judged by C007-REQ-205.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-114.1

### C007-REQ-115 — Demo evidence outside the approval hash
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN demo evidence is recorded at its evidence place after the approval of `20-plan`, THE sdd CLI SHALL compute for `20-plan` the approval hash that it computed before the recording.
- **Rationale:** C007-DEC-002 (the implementer records the evidence); OQ-3. The evidence is written after G3, and every file under `20-plan/` is hashed except the generated ones, the frontmatter and the report fields of lite task sections (E-151 to E-153; C005-REQ-121), so a record elsewhere in `20-plan/` would make the approved plan stale (E-154). Places outside the hash today: E-143, E-148, E-155. The place is stated in C007-IF-01 §6; it holds for an archive demo too (§5.4), whose evidence is recorded when the change accepts no task report any more (C005-REQ-117).
- **Stories:** C007-US-106
- **Priority:** Must
- **Acceptance:** C007-AC-115.1

### C007-REQ-116 — Evidence place named by the plan
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a carrier task, THE planner SHALL name the evidence place of its demo run, in the form of C007-IF-01, in the demo-run step and in the demo-run entry of that task.
- **Rationale:** ideation §4.1 G-4 (a record that P-01 can replay); OQ-3, settled in C007-IF-01 §6: the plan names the place in the carrier task, not in the demo block (C007-REQ-102 says why), and asks for no report note, which a later one replaces (E-148); constitution, principle 5. A transcript or a screenshot (C007-DEC-002); P-01 looks at it when P-01 chooses (C007-NG-05).
- **Stories:** C007-US-106
- **Priority:** Must
- **Acceptance:** C007-AC-116.1

### C007-REQ-117 — `Try it` line in the plan templates
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plan templates SHALL hold, for a task of the full profile and for a task of the lite profile, an optional `Try it` line in the form of C007-IF-01.
- **Rationale:** C007-DEC-002, C007-DEC-004; ideation §8 (Templates). An extra lite field and an extra heading are accepted by the task rules today (E-103, E-104, E-141; `../../evidence/spec-evidence.md` §3), and the upgrade keeps the line in the task file body (E-119; C001-REQ-119). The templates alone carry the optional line: no text of the planning skill asks for it, and the planner does not add it where an override has none.
- **Stories:** C007-US-107
- **Priority:** Should
- **Acceptance:** C007-AC-117.1

### C007-REQ-118 — `Try it` line asked for by no finding
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE lint SHALL NOT report a finding for the presence or for the absence of a `Try it` line in a task.
- **Rationale:** C007-DEC-002 (optional); C007-NG-05 (no per-task tangible flag). Plans without the line, approved ones included, stay without a finding.
- **Stories:** C007-US-107
- **Priority:** Should
- **Acceptance:** C007-AC-118.1

### C007-REQ-119 — Lite plan with a checkpoint table
- **Delta:** MODIFIED C001-REQ-618
- **Pattern:** optional-feature
- **Statement:** WHERE a change has profile `lite`, THE planner SHALL write `20-plan/plan.md` containing the strategy, a checkpoint table with one or more checkpoint rows, one section per task carrying the task fields of C001-IF-03 §3, the TS-to-TC mapping and the risk list.
- **Rationale:** C007-DEC-004; Q-lite-01 ("Checkpoint table"), which closes OQ-6 for the form. The checkpoint table is the only new part. A lite plan has no milestone with an ID (E-110), and nothing in the lint reads its Strategy section today (E-105). C001-IF-06 §3 names the four sections, which stay; the table is a sub-section of Strategy (C007-IF-01 §2.3; C007-CON-08). The planner writes it also where the scaffolded plan or a template override has none (C007-IF-01 §10).
- **Stories:** C007-US-108
- **Priority:** Must
- **Acceptance:** C007-AC-119.1
- **Evidence:** E-109 — `plugins/architect/skills/planning/SKILL.md:97-102` › `Lite plan` (the skill names the four sections and the task fields; layer: grep); E-108 — `plugins/architect/templates/lite/20-plan/plan.md:10-33` › `-` (the same four level-2 sections, no checkpoint; layer: grep); E-125 — `evals/cap06/TS-622.eval.mjs:22-39` › `-` (the eval of the living scenario needs the four sections; layer: grep); E-196 — `.sdd/_living/CAP-planning.md:402` › `-` (living statement; layer: grep)

### C007-REQ-120 — Parts of a checkpoint row
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a checkpoint row, THE planner SHALL give it, in the form of C007-IF-01, either the four parts of a demo block (C007-REQ-102) or the parts of a demo exception (C007-REQ-109, C007-REQ-110).
- **Rationale:** Q-lite-01 (a row per checkpoint: task after which it runs, steps, expected result, TS IDs, or a listed exception). One set of parts for both profiles lets the upgrade carry a row as it stands (C007-REQ-301).
- **Stories:** C007-US-108
- **Priority:** Must
- **Acceptance:** C007-AC-120.1

### C007-REQ-121 — Checkpoint table in the lite plan template
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE lite plan template SHALL hold the checkpoint table in the form of C007-IF-01, without a complete checkpoint row.
- **Rationale:** ideation §4.1 G-5 and §8 (Templates); Q-lite-01. `sdd change new` scaffolds a lite `plan.md` from the template, so a complete sample row would satisfy C007-REQ-123 before a planner wrote one.
- **Stories:** C007-US-108
- **Priority:** Must
- **Acceptance:** C007-AC-121.1

### C007-REQ-122 — Milestone without demo and exception reported
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHILE a full-profile change has an open plan, IF a milestone of its `20-plan/10-strategy.md` has neither a complete demo block nor a complete demo exception, THEN THE lint SHALL report an error-severity finding that names the file and the milestone.
- **Rationale:** C007-DEC-001, C007-DEC-003; ideation §4.1 G-1; Q-legacy-01, Q-stale-01. Presence and list membership only (C007-CON-02): no check of substance, numbers or links. A reason outside the list makes the exception incomplete. A TS ID or a DoD ID, that of a global DoD item included (C007-REQ-102), makes `Scenarios` present in any row, because the lint does not know a release or close milestone. A global item is read by its form, and no lint rule, TR-12 included, asks whether the constitution holds it (C007-IF-01 §2.4, §2.5; C007-CON-07, C007-CON-11). Whether each ID is defined, is one that the demo shows or proves and suits the kind of milestone is asked by the plan rubric (C007-REQ-203). A milestone is a row that LINT-PLAN-001 reads (E-123, E-158). The rule's code, reading rule and message: C007-IF-01 §2.4, §8; fixtures: E-89, C001-NFR-303. An error stops the gate unless P-01 waives it (E-68). Accepted: a full plan without a milestone raises no finding (C007-TS-146, C007-TS-304), because C007-DEC-001 has the lint check every milestone and such a plan has none; that a strategy has milestones is asked of the planner (C007-REQ-101). What reports it: the plan rubric (C007-REQ-201; item P3, E-12), and P-01 at G3. TR-12 reports it only where a task file names, unquoted, a milestone without a row (E-107, E-122); a quoted or `null` value is not reported. Each milestone that is then written is checked (C007-TS-315).
- **Stories:** C007-US-109
- **Priority:** Must
- **Acceptance:** C007-AC-122.1

### C007-REQ-123 — Lite plan without a complete checkpoint row reported
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHILE a lite change has an open plan, IF its `20-plan/plan.md` exists and holds no complete checkpoint row, THEN THE lint SHALL report an error-severity finding that names the file.
- **Rationale:** C007-DEC-001, C007-DEC-004; Q-lite-01 (at least one complete row). One complete row is enough; further rows are judged by the plan rubric (C007-REQ-202, C007-REQ-203). A lite change without `plan.md` raises nothing, as a full one without `10-strategy.md` (C007-TS-146): the finding names a file that is read.
- **Stories:** C007-US-109
- **Priority:** Must
- **Acceptance:** C007-AC-123.1

### C007-REQ-124 — Plans that are not open raise no demo finding
- **Delta:** ADDED
- **Pattern:** state-driven
- **Statement:** WHILE a change has no open plan, THE lint SHALL report for that change no finding of C007-REQ-122 and no finding of C007-REQ-123.
- **Rationale:** Q-legacy-01 ("Open plans only"), amended by Q-stale-01 ("Check stale plans too"), which closes OQ-1; C007-NG-04; DOD-G-03. The statuses are those of LINT-HAND-003 (E-60, E-96) and `stale`: a stale plan can go to G3 as it is, from `stale` or set `in-review` (E-222; current-state, implication 4), so `sdd lint`, the gate summary and both ways of approval read the same plan as open. It also holds for an archived change that is linted by its number (E-56; C005-REQ-116) and for the tests that lint the archived CHG-001 plan (E-84). A stopped change, and one that is archived by its `status` alone (glossary delta, "Open plan"), is treated like a change in `.sdd/_archive/`: no gate accepts its plan (E-222), so no approval could end the finding. An approved plan that a revision reopens, or that goes stale, is open again, so its milestones then state a demo or an exception, and `sdd lint` reports those that do not until then; that asks for no new cut of its tasks.
- **Stories:** C007-US-110
- **Priority:** Must
- **Acceptance:** C007-AC-124.1

### C007-REQ-125 — Demo runs confirmed in the hand-off step
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE phase-plan skill SHALL have the planner, in the step that dispatches it for `handoff.md`, confirm the `After`, the demo-run step and the demo-run entry of each demo run against the Ordered task list and correct those that name or stand in another task than C007-REQ-112 asks, with the files that hold them (full: `20-plan/10-strategy.md` and the task files; lite: `20-plan/plan.md`) among the outputs that the brief of that step names.
- **Rationale:** C007-REQ-112 and C007-REQ-113 hold for the list as it is written, which happens in a second dispatch, after that of the strategy and the tasks (E-06). The planner writes only the files that its brief names (E-07), and the brief of that dispatch names neither the strategy nor the task files today, so a list with another last task could not be followed. The counterpart for a revision is C007-REQ-114.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-125.1

### C007-REQ-126 — Terms that bound the catalogue in the planning skill
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE planning skill SHALL state, in words, the meaning of the two terms "token demo" and "release or close milestone".
- **Rationale:** The two terms bound the catalogue of C007-REQ-111: a token demo has the form of a tangible check and shows nothing of the work, and a release or close milestone shows a command output (Q-reasons-01) and may link DoD IDs alone (Q-reldemo-01; C007-REQ-102). Their meaning is that of the glossary delta, a feature milestone being every other milestone or checkpoint row. It stands in the skill too, because the archive merges the glossary into this repository only (E-197), so an adopter's planner has no other text on them; the plan rubric states the two terms for the critic (C007-REQ-203). Size: C007-CON-03.
- **Stories:** C007-US-104
- **Priority:** Must
- **Acceptance:** C007-AC-126.1

### C007-REQ-127 — Archive demo only where nothing else is covered
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the archive task is not the only covered task of a milestone or checkpoint row, THEN THE planner SHALL NOT give that milestone or row an archive demo.
- **Rationale:** Q-archive-01 lets a demo of the archive itself sit in the archive task, as a step that is not required when P-01 uses `/architect:archive` (C007-REQ-113). Its limit to a milestone or row that covers nothing else is set here: with an archive demo, a last milestone that also covers release tasks could skip its demo without a demo exception, which Q-archive-01 rejected ("Exempt the last milestone"). Such a milestone shows the result of its other tasks, and its `After` follows C007-REQ-112. Judged by C007-REQ-205; the lint does not check it (C007-CON-02).
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-127.1
