---
id: "C007-CAP-01"
artifact: spec/stories
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Earliest-testable plans"
id_block: { US: 101-199, REQ: 101-199, TS: 101-199 }
---
# C007-CAP-01 — Earliest-testable plans: user stories

### C007-US-101 — Every milestone of a full plan shows what it delivers
- **As a** P-01 spec owner
- **I want** every milestone of a full plan to carry a demo block: the steps, the expected visible result and the linked acceptance scenario (TS) IDs
- **So that** at gate G3 I see what I will be able to see, call or run once the milestone's tasks are done
- **Value / outcome:** C007-GOAL-01
- **Priority:** Must · **Size hint:** M · **Capability:** C007-CAP-01
- **Context & notes:** DEC-001 and DEC-002 fix the required block and its three parts; Q-demorun-01 adds the task after which the demo runs. Today a milestone row holds goal, exit criterion and tasks (E-08, E-18; C001-REQ-601). The rule covers every milestone, also the release and close milestones that end the measured plans (survey §2); these show a command output (Q-reasons-01) and may link DoD items beside scenarios or in their place (Q-reldemo-01); that global DoD items count too is an assumption (C007-REQ-102). An automated test report can count as a demo but is not the main point (Q-testable-01). The place and form of the block: C007-IF-01.
- **Out of scope:** the exception (C007-US-103); the lint (C007-US-109); lite plans (C007-US-108); a step P-01 must perform (C007-NG-05)
- **Requirements:** C007-REQ-101, C007-REQ-102, C007-REQ-103
- **Traces to:** ideation §4.1 (G-1), §8 (Templates); DEC-001; DEC-002; Q-checkform-01

### C007-US-102 — The planner cuts work for the earliest tangible result
- **As a** P-01 spec owner
- **I want** the planner to cut the work into vertical slices, with the first milestone the thinnest end-to-end path that runs and each later milestone adding a result I can see or run
- **So that** I can try something early and at every milestone, not only when most tasks are done
- **Value / outcome:** C007-GOAL-02
- **Priority:** Must · **Size hint:** M · **Capability:** C007-CAP-01
- **Context & notes:** A strong preference: any milestone, the first included, may state an exception instead (C007-US-103; DEC-003). The guidance draws on C007-R-001 and ideation §8 (Planner guidance). Today dependency is the only ordering criterion (E-01, E-04, E-07), and the test plan is written after the work breakdown (E-06), so a demo can link scenario IDs of the spec but no test cases; the phase procedure makes the demo checkpoints known when tasks are cut. Check: the dev-tier eval of DEC-005, with the measure and the threshold of C007-NFR-601 (Q-early-01).
- **Out of scope:** a mandatory walking skeleton (OA-003, candidate E); a numeric limit (C007-NG-02); the critic's judgement (C007-US-201)
- **Requirements:** C007-REQ-104, C007-REQ-105, C007-REQ-106, C007-REQ-107, C007-REQ-108
- **Traces to:** ideation §4.1 (G-2), §8 (Planner guidance); DEC-003; DEC-005; Q-meaning-01

### C007-US-103 — A milestone without a demo states a listed reason
- **As a** P-01 spec owner
- **I want** a milestone without a demo to state a reason from a closed list plus one sentence, and a foundation milestone to end all the same with the smallest check that runs
- **So that** exceptions stay rare and visible, and I can judge each one at G3
- **Value / outcome:** C007-GOAL-01, C007-GOAL-02
- **Priority:** Must · **Size hint:** S · **Capability:** C007-CAP-01
- **Context & notes:** DEC-003. The closed list has the three reasons that P-01 chose in Q-reasons-01 (OQ-2); cost is not on it (ideation §9), and neither is the close of a change. Lite plans: C007-US-108.
- **Out of scope:** free-text exceptions and gate waivers as exceptions (OA-003, candidates A and E); the critic's judgement of an exception (C007-US-202)
- **Requirements:** C007-REQ-101, C007-REQ-109, C007-REQ-110
- **Traces to:** ideation §4.1 (G-1, G-2), §9; DEC-003; Q-exceptions-01; OQ-2

### C007-US-104 — Tangible checks for every project type
- **As a** P-03 adopter
- **I want** the planning skill to list what counts as a tangible check for UI, API or backend, CLI, library and agent-prompt work
- **So that** the plans of my project name a result I can see, call or run, also without a UI, instead of a token one
- **Value / outcome:** C007-GOAL-03
- **Priority:** Must · **Size hint:** S · **Capability:** C007-CAP-01
- **Context & notes:** The five types and their entries come from DEC-003 and OA-003, candidate B; P-01 confirms the entries at G2 (OQ-2). Ideation §9 asks for the expected cost per demo type. This repository's own plans are CLI and agent-prompt work (OA-003). Raw API output is a weak demo for non-technical viewers (C007-R-001, part C). The skill also says what a token demo and a release or close milestone are (C007-REQ-126), because the glossary of this repository does not reach an adopter. Size limit: C007-CON-03.
- **Out of scope:** project types beyond the five of DEC-003; what the critic reads of the catalogue and the terms (C007-US-202)
- **Requirements:** C007-REQ-111, C007-REQ-126
- **Traces to:** ideation §4.1 (G-3), §9; DEC-003; OA-003; Q-testable-01

### C007-US-105 — The hand-off brings the implementer to each demo
- **As a** P-02 implementer
- **I want** the hand-off that I follow from top to bottom to direct me to run each milestone's demo once that milestone's tasks are done
- **So that** I run every demo without reading the milestones and without a change to my implementer skill
- **Value / outcome:** C007-GOAL-04
- **Priority:** Must · **Size hint:** M · **Capability:** C007-CAP-01
- **Context & notes:** Implementers walk the ordered list and never read milestones (E-15, E-16); the list follows `depends_on` and can mix milestones (E-22). P-01 chose how the demo enters the hand-off in Q-demorun-01 (OQ-5): as a step of the milestone's last task, which an unchanged implementer already follows (C007-CON-01), in full and lite plans, with no extra task and no change to the hand-off templates, whose lines are pinned by tests (E-137). By Q-archive-01 that task is never the archive task, unless the demo shows the archive itself, which a milestone or checkpoint row may do only when it covers nothing else (C007-REQ-127); such a demo is optional (C007-NG-05). The list is written after the strategy and the tasks, so the planner confirms the link then; a revision that reorders tasks moves the demo. A foundation milestone's smallest check (C007-US-103) is reached in the same way. Observed in the dev-tier eval (check of G-4): in the task files that run F writes for the carrier tasks of a new full plan (Q-runf-01), in a lite plan (run L) and after a revision (run R).
- **Out of scope:** a change to `sdd-implement` (C007-NG-01) or to `/architect:archive` (Q-archive-01, rejected); the place of the evidence (C007-US-106)
- **Requirements:** C007-REQ-112, C007-REQ-113, C007-REQ-114, C007-REQ-125, C007-REQ-127, C007-REQ-205
- **Traces to:** ideation §4.1 (G-4), §8 (Templates); DEC-002; DEC-004; OQ-5; Q-demorun-01; Q-runf-01; Q-archive-01

### C007-US-106 — Recorded evidence of each demo
- **As a** P-01 spec owner
- **I want** the transcript or screenshot of each milestone demo to be recorded at a place that the plan states
- **So that** I can look at a milestone's result, or replay its demo, when I choose, without being a required step
- **Value / outcome:** C007-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C007-CAP-01
- **Context & notes:** DEC-002. The place and how the plan names it: C007-IF-01 §6 (OQ-3). The evidence is written after G3, so the place leaves the approval hash of `20-plan` unchanged (current-state, implication 5).
- **Out of scope:** a required P-01 step (C007-NG-05); how the implementer reaches the demo (C007-US-105)
- **Requirements:** C007-REQ-115, C007-REQ-116
- **Traces to:** ideation §4.1 (G-4); DEC-002; Q-checkform-01; OQ-3

### C007-US-107 — Optional "Try it" line on a task
- **As a** P-01 spec owner
- **I want** a task to be able to carry an optional "Try it" line with a quick tangible check
- **So that** a result that shows on its own can be tried between two milestone demos
- **Value / outcome:** C007-GOAL-02, C007-GOAL-04
- **Priority:** Should · **Size hint:** S · **Capability:** C007-CAP-01
- **Context & notes:** DEC-002. A task without the line is complete: no finding and no rubric item asks for it. The task lint accepts further keys (E-20). Tasks of both profiles may carry the line (DEC-004); the templates alone offer it.
- **Out of scope:** a smoke command per task (OA-002, candidate C); a per-task tangible flag (C007-NG-05)
- **Requirements:** C007-REQ-117, C007-REQ-118
- **Traces to:** ideation §4.1 (G-4), §8 (Templates); DEC-002; DEC-004

### C007-US-108 — Lite plans carry a lighter checkpoint
- **As a** P-01 spec owner
- **I want** a lite plan to carry a demo checkpoint that is lighter than the milestone demo block
- **So that** a small change, too, gives me something to try early, without milestones
- **Value / outcome:** C007-GOAL-05
- **Priority:** Must · **Size hint:** M · **Capability:** C007-CAP-01
- **Context & notes:** P-01 chose the form in Q-lite-01 (OQ-6): a checkpoint table with one row per checkpoint, where a listed exception (C007-US-103) can stand in for a demo. A lite plan has no milestone section (E-11; C001-REQ-618). CHG-005, a lite plan of 25 tasks, became tryable late (survey §2.3). How the demo of a row reaches the implementer: C007-US-105.
- **Out of scope:** the upgrade to full (C007-US-301); the demo block of full plans (C007-US-101); milestones with IDs in a lite plan (Q-lite-01, rejected)
- **Requirements:** C007-REQ-119, C007-REQ-120, C007-REQ-121
- **Traces to:** ideation §4.1 (G-5); DEC-004; Q-scope-02; OQ-6; Q-lite-01

### C007-US-109 — The lint reports a plan that names no demo
- **As a** P-01 spec owner
- **I want** `sdd lint` to report each milestone of a full plan that has neither a demo nor an exception with a listed reason and its sentence, and each lite plan without a complete checkpoint row
- **So that** no such plan reaches G3 unnoticed
- **Value / outcome:** C007-GOAL-01, C007-GOAL-05
- **Priority:** Must · **Size hint:** M · **Capability:** C007-CAP-01
- **Context & notes:** DEC-001, C007-CON-02: presence and list membership only. LINT-PLAN-001 checks only goal, exit criterion and tasks, and skips lite plans (E-18). What the lint asks of a lite plan: Q-lite-01. The closed list: C007-US-103. A plan that went stale reaches G3 again, so it is checked too (Q-stale-01; C007-US-110). A rule needs a bad and a good fixture (E-37, E-89).
- **Out of scope:** the quality of a demo or an exception (C007-US-202); numeric limits (C007-NG-02); the link between a demo and its task (C007-REQ-205); the link between a task's milestone and the strategy (E-23); a full plan without a milestone (C007-REQ-122, C007-REQ-201); a lite change without `plan.md` (C007-REQ-123)
- **Requirements:** C007-REQ-122, C007-REQ-123
- **Traces to:** ideation §4.1 (G-1, G-5), §8 (Rubric and lint); DEC-001; DEC-003; Q-enforcement-01; Q-lite-01

### C007-US-110 — A stated rule for plans approved or archived before CHG-007
- **As a** P-03 adopter
- **I want** the new lint rule to treat plans that were approved or archived before CHG-007 in one stated way
- **So that** I know, after an update, which of my existing plans it reports, and no plan has to be cut again
- **Value / outcome:** C007-GOAL-01
- **Priority:** Must · **Size hint:** S · **Capability:** C007-CAP-01
- **Context & notes:** P-01 chose "Open plans only" in Q-legacy-01 (OQ-1), within C007-NG-04, and added stale plans in Q-stale-01: an approved or archived plan and the plan of a stopped change raise nothing; a plan that a revision reopens, or that goes stale, states its demos and exceptions before it is approved again. The one way is the term "Open plan" of the glossary delta. Facts and precedent: current-state, implication 4 (C005-REQ-108, C005-REQ-116, E-39).
- **Out of scope:** a re-cut of those plans (C007-NG-04)
- **Requirements:** C007-REQ-124
- **Traces to:** ideation §4.2 item 4, §9; DEC-001 (Consequences); OQ-1; Q-legacy-01; Q-stale-01
