---
capability: planning
inventory_only: false
updated: 2026-11-25
---

# Planning and hand-off (`C001-CAP-06`)

Inventory only: describes the code that exists today; it holds no requirements.

## Purpose

The planning phase: strategy and milestones, task files and their dependency graph, impact
analysis for brownfield changes, test plan, risks, rollout, observability and the implementer
hand-off. Mostly prompt content; task and plan lint rules check the outputs.

## Entry points

- Command `plugins/architect/commands/plan.md`.
- Agents `plugins/architect/agents/sdd-planner.md`, `sdd-test-designer.md` (plan-phase test plan).

## Main modules

- Skills `plugins/architect/skills/phase-plan/`, `planning/`.
- Lint rules `src/lint/rules/plan-001.ts`, `task-001.ts` … `task-003.ts`, `obs-001.ts`, `sec-001.ts`.
- Plan coverage in `src/trace/matrix.ts` (`planCoverage`, `planFacts`, `renderPlanMatrix`).

## Owning tests

- `tests/integration/cap06/` (`TS-601` … `TS-618`, `plan-fixture.ts`).
- Evals: `evals/cap06/` (`impact.eval.mjs`, `planner.mjs`, `TS-609`, `TS-622`).

## Evidence

- **E-1** `plugins/architect/agents/sdd-planner.md:1` › - — planning specialist agent.
  - layer: grep (description read) · confidence: medium
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-2** `src/lint/rules/task-001.ts:1` › - — task-file lint rule (purpose inferred from the file name).
  - layer: grep (git ls-files) · confidence: low
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127; purpose inferred from the file name
- **E-3** `src/trace/matrix.ts` › `planCoverage` — plan coverage computation (symbol listed by the overview; line not captured).
  - layer: serena · confidence: medium
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127

## Requirements

### C007-REQ-101 — Strategy whose milestones carry a demo or a demo exception
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes `20-plan/10-strategy.md`, THE planner SHALL include the approach, the sequencing rationale, and milestones identified as `M-<seq>`, each with a goal, an exit criterion, its task IDs and either a demo block or a demo exception.
- **Rationale:** C007-DEC-001, C007-DEC-002, C007-DEC-003; ideation §4.1 G-1. Only the last part is new: the living statement lists a goal, an exit criterion and the task IDs (E-196), the strategy template has a column for each of these and none for a demo (E-74), and LINT-PLAN-001 checks these three (E-59, E-158) and keeps doing so. The rule holds for every milestone; a release or close milestone shows a command output (Q-reasons-01).
- **Stories:** C007-US-101, C007-US-103
- **Priority:** Must
- **Acceptance:** C007-AC-101.1
- **Evidence:** E-59 — `src/lint/rules/plan-001.ts:19` › `plan001` (reads goal, exit criterion and tasks of a milestone row, no demo; layer: grep); E-74 — `plugins/architect/templates/full/20-plan/10-strategy.md:1-18` › `-` (milestone table with five columns, none for a demo; layer: grep); E-196 — `.sdd/_living/CAP-planning.md:50` › `-` (living statement; layer: grep)

#### C007-AC-101.1 — Each milestone has a goal, an exit criterion, its task IDs and a demo block or a demo exception
```gherkin
Scenario Outline: C007-TS-101 — milestone fields still checked by LINT-PLAN-001
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" with <fields> in its Milestones table and a complete demo row that names "C002-M-01" in its section "4. Demos"
  When "sdd lint 002" runs
  Then the output holds <count> error-severity LINT-PLAN-001 finding(s) that name "C002-M-01"
  And the output holds no LINT-DEMO-001 finding
  Examples:
    | fields                                                       | count |
    | a goal, an exit criterion and the task ID "C002-T-001"       | 0     |
    | an exit criterion and the task ID "C002-T-001", but no goal  | 1     |
    | a goal and the task ID "C002-T-001", but no exit criterion   | 1     |
    | a goal and an exit criterion, but no task ID                 | 1     |
```

```gherkin
@eval
Scenario: C007-TS-102 — strategy of a full plan written by the planner
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then "002-*/20-plan/10-strategy.md" holds a non-empty approach section and a non-empty sequencing-rationale section
  And it holds one or more milestones whose IDs have the form "C002-M-<seq>", each with a goal, an exit criterion and one or more task IDs
  And the demo table of its section "4. Demos" holds, in the order of the milestones, one row per milestone, a complete demo row or a complete exception row whose "Milestone" cell names that milestone
  And "sdd lint 002" reports no LINT-PLAN-001, no LINT-DEMO-001 and no TR-13 finding
```

### C001-REQ-602 — Task file structure
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the planner creates a task, THE planner SHALL write `20-plan/50-tasks/T-<seq>-<slug>.md` with the frontmatter of C001-IF-03 §3 and the body sections Intent, Targets, Preconditions, Step outline, Verification and Done when.
- **Rationale:** IDEA-§12.5; OA-11 option B
- **Stories:** C001-US-602
- **Priority:** Must
- **Acceptance:** C001-AC-602.1

#### C001-AC-602.1 — Task file sections and frontmatter
```gherkin
Scenario: C001-TS-602 — task file shape
  Given task file "T-031-expiry-guard.md"
  When the lint checks it
  Then its frontmatter validates against C001-IF-03 §3
  And its body has the headings Intent, Targets, Preconditions, Step outline, Verification, Done when
  And a missing field or heading raises "LINT-TASK-004"
```

### C001-REQ-603 — Minimum task content
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a task file has no row in its Targets table, no runnable step in Verification, or no checkbox in Done when, THEN THE lint SHALL report error `LINT-TASK-001` naming each empty section.
- **Rationale:** IDEA-§13.8
- **Stories:** C001-US-602
- **Priority:** Must
- **Acceptance:** C001-AC-603.1

#### C001-AC-603.1 — Empty sections flagged
```gherkin
Scenario Outline: C001-TS-603 — minimum content
  Given a task whose "<section>" is empty
  When the user runs "$SDD lint"
  Then the report contains error "LINT-TASK-001" naming "<section>"
  Examples:
    | section      |
    | Targets      |
    | Verification |
    | Done when    |
```

### C001-REQ-604 — No production code in tasks
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a task file contains a fenced code block longer than five lines in a language other than `shell`, `bash`, `powershell`, `console` or `text`, THEN THE lint SHALL report warning `LINT-TASK-002`.
- **Rationale:** OA-11 (signatures belong in 50-interfaces); Q2 boundary
- **Stories:** C001-US-602
- **Priority:** Should
- **Acceptance:** C001-AC-604.1

#### C001-AC-604.1 — Code bodies warned
```gherkin
Scenario Outline: C001-TS-604 — code in task files
  Given a task containing a "<lang>" fenced block of <lines> lines
  When the user runs "$SDD lint"
  Then the report "<result>" warning "LINT-TASK-002"
  Examples:
    | lang       | lines | result           |
    | typescript | 12    | contains         |
    | typescript | 4     | does not contain |
    | shell      | 20    | does not contain |
    | powershell | 8     | does not contain |
```

### C001-REQ-605 — Every requirement planned
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a requirement of the change is not listed in the `implements` field of any task, THEN THE lint SHALL report error `TR-06` for that requirement.
- **Rationale:** IDEA-§12.2 TR-06
- **Stories:** C001-US-602
- **Priority:** Must
- **Acceptance:** C001-AC-605.1

#### C001-AC-605.1 — Unplanned requirement
```gherkin
Scenario: C001-TS-605 — REQ without task
  Given requirement "C004-REQ-019" appears in no task's "implements"
  When the user runs "$SDD lint --phase 20-plan"
  Then the report contains error "TR-06" for "C004-REQ-019"
```

### C001-REQ-606 — Every task verifiable
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a task lists no REQ or AC in `implements` or `satisfies_ac`, or no TS or TC in `verified_by`, THEN THE lint SHALL report error `TR-07` for that task.
- **Rationale:** IDEA-§12.2 TR-07
- **Stories:** C001-US-602
- **Priority:** Must
- **Acceptance:** C001-AC-606.1

#### C001-AC-606.1 — Unverifiable task
```gherkin
Scenario Outline: C001-TS-606 — task links
  Given a task with implements "<impl>", satisfies_ac "<ac>" and verified_by "<ver>"
  When the user runs "$SDD lint"
  Then the report "<result>" error "TR-07"
  Examples:
    | impl         | ac            | ver           | result           |
    | C004-REQ-012 | C004-AC-012.1 | C004-TS-040   | does not contain |
    | (empty)      | (empty)       | C004-TS-040   | contains         |
    | C004-REQ-012 | (empty)       | (empty)       | contains         |
```

### C001-REQ-607 — Acyclic dependencies
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF the `depends_on` relation among a change's tasks contains a cycle or references a task ID that does not exist, THEN THE lint SHALL report error `TR-11` listing the cycle or the unresolved reference.
- **Rationale:** IDEA-§12.2 TR-11
- **Stories:** C001-US-603
- **Priority:** Must
- **Acceptance:** C001-AC-607.1, C001-AC-607.2

#### C001-AC-607.1 — Cycle detected
```gherkin
Scenario: C001-TS-607 — dependency cycle
  Given tasks T-001 depends on T-003, T-003 depends on T-002, T-002 depends on T-001
  When the user runs "$SDD lint"
  Then the report contains error "TR-11" listing "T-001 → T-003 → T-002 → T-001"
```

#### C001-AC-607.2 — Unresolved dependency
```gherkin
Scenario: C001-TS-608 — dangling depends_on
  Given task T-005 depends on "C004-T-099" which does not exist and is not tombstoned
  When the user runs "$SDD lint"
  Then the report contains error "TR-11" naming "C004-T-099"
```

### C001-REQ-608 — Work breakdown and critical path
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes `20-plan/40-work-breakdown.md`, THE planner SHALL include a Mermaid graph of all tasks grouped by milestone with `depends_on` edges and an ordered list of the tasks on the critical path.
- **Rationale:** IDEA-§11.4
- **Stories:** C001-US-601, C001-US-603
- **Priority:** Must
- **Acceptance:** C001-AC-608.1

#### C001-AC-608.1 — Graph and critical path
```gherkin
Scenario: C001-TS-609 — work breakdown content
  Given 12 tasks in 3 milestones
  When the planner writes "40-work-breakdown.md"
  Then it contains a "mermaid" graph with 12 task nodes grouped in 3 subgraphs
  And every "depends_on" pair appears as an edge
  And a "Critical path" list orders a subset of tasks consistent with the edges
```

### C001-REQ-609 — Test plan mapping
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the test-designer writes `20-plan/60-test-plan.md`, THE test-designer SHALL map every TS of the change to one or more test cases `TC-<seq>`, each with level (`unit`, `integration`, `e2e`, `eval` or `manual`), target location, test data and environment.
- **Rationale:** IDEA-§11.4; TR-08
- **Stories:** C001-US-604
- **Priority:** Must
- **Acceptance:** C001-AC-609.1, C001-AC-609.2

#### C001-AC-609.1 — Every TS mapped
```gherkin
Scenario: C001-TS-610 — TR-08 enforcement
  Given scenario "C004-TS-041" is not mapped to any TC in "60-test-plan.md"
  When the user runs "$SDD lint --phase 20-plan"
  Then the report contains error "TR-08" for "C004-TS-041"
```

#### C001-AC-609.2 — TC fields
```gherkin
Scenario: C001-TS-611 — test case fields
  When the lint parses "60-test-plan.md"
  Then every TC has a level among unit, integration, e2e, eval, manual, a location, test data and an environment
  And a TC with level "manual" also names who executes it
  And a missing field raises "LINT-TC-001"
```

### C001-REQ-610 — Regression set
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE the change `kind` is `brownfield` or `mixed`, THE cartographer SHALL write `20-plan/30-impact/regression-set.md` listing the existing tests that reach the symbols targeted by tasks, each with its evidence layer.
- **Rationale:** IDEA-§7.2 (`--test-gate`)
- **Stories:** C001-US-605
- **Priority:** Must
- **Acceptance:** C001-AC-610.1

#### C001-AC-610.1 — Regression set for brownfield
```gherkin
Scenario: C001-TS-612 — regression set content
  Given a brownfield plan whose tasks target "createIntent" in "src/checkout/payments.ts"
  When the cartographer completes impact analysis with ripwire available
  Then "30-impact/regression-set.md" lists the tests reported by "ripwire --test-gate" for that symbol with layer "ripwire"
```

### C001-REQ-611 — Blast radius
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE the change `kind` is `brownfield` or `mixed`, THE cartographer SHALL write `20-plan/30-impact/blast-radius.md` with, for each existing symbol targeted by a task, its direct callers, transitive reach count and evidence layer.
- **Rationale:** IDEA-§7.2 (`--impact`, `--callers`)
- **Stories:** C001-US-605
- **Priority:** Must
- **Acceptance:** C001-AC-611.1

#### C001-AC-611.1 — Blast radius entries
```gherkin
Scenario: C001-TS-613 — blast radius content
  When the cartographer writes "30-impact/blast-radius.md" for target symbol "createIntent"
  Then the entry lists its direct callers, a transitive reach count and the evidence layer
```

### C001-REQ-612 — Hotspots linked to risks
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a hotspot listed in `30-impact/hotspots.md` is a target of a task and no RISK references that task or its component, THEN THE lint SHALL report warning `TR-15`.
- **Rationale:** IDEA-§12.2 TR-15
- **Stories:** C001-US-605
- **Priority:** Should
- **Acceptance:** C001-AC-612.1

#### C001-AC-612.1 — Hotspot without risk
```gherkin
Scenario: C001-TS-614 — TR-15 warning
  Given "hotspots.md" lists "src/checkout/payments.ts"
  And task T-031 targets that file
  And no RISK references T-031 or its component
  When the user runs "$SDD lint"
  Then the report contains warning "TR-15" for T-031
```

### C001-REQ-613 — Risk register
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes `20-plan/70-risks.md`, THE planner SHALL describe each risk `RISK-<seq>` with likelihood and impact (`low`, `medium`, `high`), mitigation, trigger, owner and the T or COMP IDs it concerns.
- **Rationale:** IDEA-§11.4
- **Stories:** C001-US-606
- **Priority:** Must
- **Acceptance:** C001-AC-613.1, C001-AC-613.2

#### C001-AC-613.1 — Risk fields
```gherkin
Scenario: C001-TS-615 — risk entry structure
  When the lint parses "70-risks.md"
  Then every RISK has likelihood and impact in {low, medium, high}, a mitigation, a trigger, an owner and at least one T or COMP ID
  And a missing field or another rating raises "LINT-RISK-001"
```

#### C001-AC-613.2 — High impact needs a mitigation task or explicit acceptance
```gherkin
Scenario: C001-TS-616 — TR-14 warning
  Given "C004-RISK-002" with impact "high" whose mitigation references no task and does not say "accepted by P-01"
  When the user runs "$SDD lint"
  Then the report contains warning "TR-14" for "C004-RISK-002"
```

### C001-REQ-614 — Rollout and rollback
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes `20-plan/75-rollout.md`, THE planner SHALL include migration steps, feature flags with default values, rollback steps `RB-<seq>` each linked to a T or M ID, and communication notes, or a "No rollout impact" statement with its reason.
- **Rationale:** IDEA-§11.4
- **Stories:** C001-US-606
- **Priority:** Must
- **Acceptance:** C001-AC-614.1

#### C001-AC-614.1 — Rollout content or explicit no-impact
```gherkin
Scenario Outline: C001-TS-617 — rollout file
  Given a change whose deployment impact is "<impact>"
  When the lint checks "75-rollout.md"
  Then it requires "<content>"
  And missing content raises "LINT-ROLL-001"
  Examples:
    | impact | content                                                                    |
    | yes    | migration steps, flags with defaults, RB-IDs linked to T or M, communication notes |
    | none   | the statement "No rollout impact" followed by a reason                      |
```

### C001-REQ-615 — Observability plan
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the change has at least one NFR, THE planner SHALL write `20-plan/78-observability.md` mapping each NFR to the log, metric, trace or alert that evidences it and to the task that implements that signal.
- **Rationale:** DOD-G-05 (signals for every NFR)
- **Stories:** C001-US-606
- **Priority:** Must
- **Acceptance:** C001-AC-615.1

#### C001-AC-615.1 — Every NFR has a signal
```gherkin
Scenario: C001-TS-618 — observability mapping
  Given the change has NFRs "C004-NFR-101" and "C004-NFR-301"
  When the lint checks "78-observability.md"
  Then each NFR maps to at least one signal and one task
  And a missing NFR raises "LINT-OBS-001"
```

### C001-REQ-616 — Hand-off document
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the planner completes the plan, THE planner SHALL write `20-plan/handoff.md` with the sections Reading order, Rules, Ordered task list, Reporting protocol (CLI commands and the frontmatter fallback) and Definition of change done.
- **Rationale:** IDEA-§10.6
- **Stories:** C001-US-607
- **Priority:** Must
- **Acceptance:** C001-AC-616.1

#### C001-AC-616.1 — Hand-off sections
```gherkin
Scenario: C001-TS-619 — handoff.md shape
  When the lint checks "20-plan/handoff.md"
  Then it contains the headings Reading order, Rules, Ordered task list, Reporting protocol, Definition of change done
  And Reporting protocol contains the commands "task set", "defect add" and a frontmatter fallback paragraph
  And a missing heading, command or fallback raises "LINT-HAND-001"
```

### C001-REQ-617 — Ordered task list for plan executors
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE Ordered task list section of `handoff.md` SHALL list every non-dropped task in a topological order of `depends_on`, each with its ID, title and task-file path relative to the repository root.
- **Rationale:** C001-GOAL-07 (Superpowers executing-plans and plain sessions can follow it)
- **Stories:** C001-US-607
- **Priority:** Must
- **Acceptance:** C001-AC-617.1, C001-AC-617.2

#### C001-AC-617.1 — Topological task list
```gherkin
Scenario: C001-TS-620 — ordered list respects dependencies
  Given tasks with depends_on edges
  When the lint checks the Ordered task list
  Then every non-dropped task appears exactly once with its relative path
  And no task appears before any task it depends on
  And a missing, repeated or misplaced task raises "LINT-HAND-002"
```

#### C001-AC-617.2 — Executable by a plan-execution tool
```gherkin
Scenario: C001-TS-621 — portability dogfood
  Given an approved plan from a dogfood change
  When a Claude Code session with Superpowers is told "execute the plan in <path>/handoff.md"
  Then it starts the first task of the Ordered task list without asking where the tasks are
```

### C007-REQ-119 — Lite plan with a checkpoint table
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** optional-feature
- **Statement:** WHERE a change has profile `lite`, THE planner SHALL write `20-plan/plan.md` containing the strategy, a checkpoint table with one or more checkpoint rows, one section per task carrying the task fields of C001-IF-03 §3, the TS-to-TC mapping and the risk list.
- **Rationale:** C007-DEC-004; Q-lite-01 ("Checkpoint table"), which closes OQ-6 for the form. The checkpoint table is the only new part. A lite plan has no milestone with an ID (E-110), and nothing in the lint reads its Strategy section today (E-105). C001-IF-06 §3 names the four sections, which stay; the table is a sub-section of Strategy (C007-IF-01 §2.3; C007-CON-08). The planner writes it also where the scaffolded plan or a template override has none (C007-IF-01 §10).
- **Stories:** C007-US-108
- **Priority:** Must
- **Acceptance:** C007-AC-119.1
- **Evidence:** E-109 — `plugins/architect/skills/planning/SKILL.md:97-102` › `Lite plan` (the skill names the four sections and the task fields; layer: grep); E-108 — `plugins/architect/templates/lite/20-plan/plan.md:10-33` › `-` (the same four level-2 sections, no checkpoint; layer: grep); E-125 — `evals/cap06/TS-622.eval.mjs:22-39` › `-` (the eval of the living scenario needs the four sections; layer: grep); E-196 — `.sdd/_living/CAP-planning.md:402` › `-` (living statement; layer: grep)

#### C007-AC-119.1 — A lite plan has its four sections and a checkpoint table
```gherkin
@eval
Scenario: C007-TS-134 — lite plan structure
  Given the lite change 003 and the brief of run L
  When the planner completes run L
  Then "003-*/20-plan/plan.md" has the sections Strategy, Tasks (one sub-section per task with the C001-IF-03 §3 fields), Test mapping and Risks
  And its section Strategy holds the sub-section "### Checkpoints" with a checkpoint table of one or more rows
  And "003-*/20-plan/handoff.md" exists
  And no "003-*/20-plan/50-tasks/" folder exists
  And "sdd lint 003" reports no LINT-TASK-004 and no LINT-DEMO-001 finding
```

```gherkin
Scenario: C007-TS-137 — lite plan in the planning skill
  Given the source plugin
  When the skill-text test reads the section "Lite plan" of "plugins/architect/skills/planning/SKILL.md"
  Then the section states "Strategy", "Tasks", "Test mapping", "Risks"
  And it states "### Checkpoints", "Strategy", "checkpoint table", "one or more rows"
  And it states "one sub-section per task" as today, with the words "carrying the task fields" and "TS → TC table"
```

### C007-REQ-102 — Parts of a demo block
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a demo block, THE planner SHALL give it, in the form of C007-IF-01, the four parts `After` (the ID of one task of the change), `Steps` (one or more commands, requests or user actions, in the order in which they are performed), `Expected result` (what the person who performs the steps then sees, receives or opens) and `Scenarios` (one or more IDs: in a feature milestone those of acceptance scenarios of the change whose behaviour the demo shows, beside which DoD IDs of items that the demo proves may stand; in a release or close milestone such scenario IDs, such DoD IDs, or a mix of them; the items being those of the change's own Definition of Done (DoD) and of the constitution's Global DoD).
- **Rationale:** C007-DEC-002 (steps, expected visible result, linked TS IDs); Q-demorun-01 adds the task after which the demo runs, and C007-REQ-112 says which task that is. Q-reldemo-01 ("TS or DoD ID") adds the DoD ID: the output of a publication or of an archive usually shows no scenario of the change. The answer does not say whose DoD items count. That the items of the Global DoD count too is the conductor's reading of "DoD ID" and not P-01's words; it is logged under Q-reldemo-01 and shown to P-01 at G2 [ASSUMPTION: Q-reldemo-01]. Its reason: the DoD of a change lists the global items that it inherits (E-247), and a close can prove one of them, such as `DOD-G-02` or `DOD-G-06` of this repository, and no item of the change's own DoD; candidates: C007-IF-01 §13. Without it the items of the change's own DoD alone count. By the same answer a feature milestone with DoD IDs only is a finding, so they stand there beside a scenario and not in its place; C007-REQ-203 judges the IDs, and the lint takes each of them in any row (C007-REQ-122; C007-CON-02). A demo links no test case, because the test plan is written after the work breakdown (E-06). Ideation §8 lists an evidence reference among the parts; it is none of them here: the place follows from `After` (C007-IF-01 §6) and is named in the carrier task (C007-REQ-116), so it is stated once. The form holds whatever the template of the workspace holds: where an override has no demo table, the planner adds it (C007-IF-01 §10).
- **Stories:** C007-US-101
- **Priority:** Must
- **Acceptance:** C007-AC-102.1

#### C007-AC-102.1 — A demo block has After, Steps, Expected result and Scenarios
```gherkin
Scenario Outline: C007-TS-103 — planning skill names the part of a demo block
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states the part <part> with <content>
  Examples:
    | part              | content                                                                |
    | "After"           | "ID of one task"                                                       |
    | "Steps"           | "commands, requests or user actions", "in the order"                   |
    | "Expected result" | "sees, receives or opens"                                              |
    | "Scenarios"       | "acceptance scenarios", "demo shows"                                   |
    | "Scenarios"       | "DoD items", "demo proves", "DOD-G"                                    |
    | "Scenarios"       | "feature milestone", "TS IDs", "DoD IDs", "beside them"                |
    | "Scenarios"       | "release or close milestone", "TS IDs", "DoD IDs", "mix"               |
```

```gherkin
@eval
Scenario: C007-TS-104 — parts of each demo block written by the planner
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then the demo table of "002-*/20-plan/10-strategy.md" holds one or more demo rows
  And the "After" cell of each demo row holds exactly one task ID, and that task is listed in the Ordered task list section of "002-*/20-plan/handoff.md"
  And the "Steps" cell of each demo row is not empty
  And the "Expected result" cell of each demo row is not empty
  And the "Scenarios" cell of each demo row holds TS IDs, DoD IDs or both, one ID at least, and no TC ID
  And each of these IDs is defined in the spec of change 002 or, for a global item, in the constitution of the case workspace
  And no demo row without a TS ID stands before a demo row with a TS ID that no earlier demo row holds
  And the "Milestone" cell of each demo row holds exactly one milestone ID, and it stands in the Milestones table
```

```gherkin
Scenario Outline: C007-TS-153 — form of the demo table in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <form>
  Examples:
    | form                                                                                       |
    | "## 4. Demos", "10-strategy.md", "one row per milestone"                                   |
    | the literal header line of C007-TS-105                                                     |
    | "### Checkpoints", "Strategy", "plan.md"                                                   |
    | the literal header line of C007-TS-140                                                     |
    | "Milestone", "never the first column"                                                      |
    | "Reason", "Why", "blank or —"                                                              |
    | "steps", "numbered", the literal "<br>"                                                    |
    | "pipe", "backslash"                                                                        |
    | "commands", "literal output", "in backticks", "IDs", "plain text"                          |
```

### C007-REQ-103 — Place of the demo in the strategy template
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE strategy template SHALL hold, in the form of C007-IF-01, the place where each milestone states its demo block or its demo exception.
- **Rationale:** ideation §8 (Templates). The template has the milestone table of E-74 and no such place. The shared template text reaches every host without a mapping change (C007-CON-05; E-28). The place is the section Demos of C007-IF-01 §2.3 and §10, whose form defines no milestone ID twice (E-159 to E-162; C007-CON-07).
- **Stories:** C007-US-101
- **Priority:** Must
- **Acceptance:** C007-AC-103.1

#### C007-AC-103.1 — The strategy template has the place for a demo block or a demo exception
```gherkin
Scenario: C007-TS-105 — place in the strategy template
  Given the source plugin
  When the template test reads "plugins/architect/templates/full/20-plan/10-strategy.md"
  Then the template holds, directly after its section "## 3. Milestones", the section "## 4. Demos" with the table header "| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |" and its separator line, and no row
  And the comment between the heading and the table is, literally, the guidance comment of C007-IF-01 §10 for that section, and it holds no ID of the workspace model, with or without backticks
  And the table of "## 3. Milestones" has the columns "ID", "Name", "Goal", "Exit criterion" and "Tasks", as before
```

```gherkin
Scenario Outline: C007-TS-106 — template filled for two milestones raises no plan finding
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" is the shipped template, its guidance comments kept, filled with the milestones "C002-M-01" and "C002-M-02", each with a goal, an exit criterion and a task ID, and with <rows> in its section "4. Demos", one for each milestone
  And the tasks and the scenarios that these cells name are defined in change 002
  When "sdd lint 002" runs
  Then the output holds no LINT-PLAN-001, no LINT-DEMO-001 and no TR-13 finding that names "C002-M-01" or "C002-M-02"
  And it holds no TR-12 finding that names "20-plan/10-strategy.md"
  Examples:
    | rows                                                          |
    | two complete demo rows                                        |
    | two complete exception rows with the reason "no-visible-effect" |
```

### C007-REQ-104 — First milestone or checkpoint row shows the thinnest end-to-end path
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner cuts the work of a change into milestones or checkpoint rows, THE planner SHALL have the first of them show the thinnest end-to-end path of the change, unless that one states a demo exception.
- **Rationale:** ideation §4.1 G-2; C007-R-001, part A. A strong preference, not a mandatory skeleton (C007-OA-003, candidate E, rejected; Q-exceptions-01): the exception is open to the first milestone too. How early the first entry-point demo comes is measured by C007-NFR-601; whether the path is thin is judged by C007-REQ-201.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-104.1

#### C007-AC-104.1 — The first milestone or checkpoint row shows an end-to-end path or states a demo exception
```gherkin
@eval
Scenario Outline: C007-TS-107 — first milestone or checkpoint row of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then <first> of the demo table of <file> is either a complete exception row or a demo row
  And when it is a demo row, it is an entry-point demo (head of this file) and its "Expected result" is not empty
  Examples:
    | run | first                                                              | file                             |
    | F   | the row of the first milestone of the Milestones table             | "002-*/20-plan/10-strategy.md"   |
    | L   | the first row                                                      | "003-*/20-plan/plan.md"          |
```

```gherkin
@eval
Scenario: C007-TS-108 — first demo within the threshold of C007-NFR-601
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then the demo table of "002-*/20-plan/10-strategy.md" holds one or more entry-point demos (head of this file), the first being the one whose carrier task comes first in the Ordered task list section of "002-*/20-plan/handoff.md"
  And of the entries of that section, at most one third stand before the carrier task of the first entry-point demo, where one entry before it is always allowed (C007-NFR-601)
```

```gherkin
Scenario Outline: C007-TS-152 — measure, threshold and entry point of C007-NFR-601 in the check of run F
  Given the files "10-strategy.md" and "handoff.md" of a full plan of a change whose spec names the command "orders export" as its entry point and gives the When of C002-TS-101 as "orders export --order 17" and that of C002-TS-102 as "orders export --day 2026-03-01"
  And two demo rows: that of C002-M-01 with the Steps "orders export --order 17" and the Scenarios C002-TS-101, and that of C002-M-02 with the Steps "orders export --day 2026-03-01" and the Scenarios C002-TS-102, carried by the last entry
  And the changes to them that <plan> names
  And each command of the Steps that this scenario quotes, in a changed row too, stands in backticks in its cell, unless the row says otherwise
  When the check of C007-TS-108 reads the two files
  Then it gives <before> entries before the carrier task of the first entry-point demo, of <entries> entries, and the result "<result>"
  Examples:
    | plan                                                                                                                                                     | before | entries | result |
    | the 3rd of 6 entries carries C002-M-01                                                                                                                   | 2      | 6       | pass   |
    | the 4th of 6 entries carries C002-M-01                                                                                                                   | 3      | 6       | fail   |
    | the 3rd of 7 entries carries C002-M-01                                                                                                                   | 2      | 7       | pass   |
    | the 4th of 7 entries carries C002-M-01                                                                                                                   | 3      | 7       | fail   |
    | the 1st of 6 entries carries C002-M-01                                                                                                                   | 0      | 6       | pass   |
    | the 2nd of 2 entries carries C002-M-01 (one entry before it is always allowed)                                                                           | 1      | 2       | pass   |
    | the 3rd of 5 task entries carries C002-M-01, and the section holds one list item without a task ID                                                       | 2      | 5       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps are "1. `orders export --order 17`<br>2. open `orders.csv`"                                          | 0      | 6       | pass   |
    | the 5th of 6 entries carries C002-M-01 and the 2nd C002-M-02                                                                                             | 1      | 6       | pass   |
    | the 5th of 6 entries carries C002-M-01 and the 2nd C002-M-02, whose Steps run "node --version"                                                           | 4      | 6       | fail   |
    | the row of C002-M-01 is a "foundation" row carried by the 1st of 6 entries, and the 3rd carries C002-M-02                                                | 2      | 6       | pass   |
    | the row of C002-M-01 is a "foundation" row, whose smallest check runs "orders export --order 17" in the 1st of 6 entries, and the 4th carries C002-M-02  | 3      | 6       | fail   |
    | the row of C002-M-01 is an "external-dependency" row, and the 1st of 6 entries carries C002-M-02, whose Steps run "npm test" (counts as 100 %)            | 6      | 6       | fail   |
    | 6 entries are listed and both rows are exception rows (counts as 100 %)                                                                                  | 6      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps run "orders export --help", and C002-M-02 is an exception row (counts as 100 %)                      | 6      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps run "orders export --order 17 --version", and C002-M-02 is an exception row (counts as 100 %)        | 6      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps run "orders export --order 99", the input of no scenario, and the 4th C002-M-02                      | 3      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Scenarios hold C002-DOD-001 only, and the 4th C002-M-02                                                    | 3      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps give "orders export --order 17" without backticks (no code span), and the 4th C002-M-02             | 3      | 6       | fail   |
```

```gherkin
Scenario Outline: C007-TS-109 — demo exception in the first place accepted
  Given an active change 002 of profile "<profile>" whose phase "20-plan" is "draft", in whose demo table <first> is a complete exception row with the reason "external-dependency" and <second> is a complete demo row
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | profile | first                                       | second                                      |
    | full    | the row of "C002-M-01"                      | the row of "C002-M-02"                      |
    | lite    | the first row                               | the second row                              |
```

### C007-REQ-105 — Later milestones and checkpoint rows each add a result
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner cuts the work of a change into milestones or checkpoint rows, THE planner SHALL have each of them after the first show a result that a user can see, call or run and that no earlier one shows, unless it states a demo exception.
- **Rationale:** ideation §4.1 G-2 ("each later milestone adds a result a user can see or run"); C007-R-001, part A (each slice visibly different from the one before). The vertical slice is the form that the planner prefers (C007-REQ-106) and no condition: a release or close milestone shows a command output (Q-reasons-01), which is such a result. Judged by C007-REQ-202 and C007-REQ-203.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-105.1

#### C007-AC-105.1 — Each later milestone or checkpoint row adds a result or states a demo exception
```gherkin
@eval
Scenario Outline: C007-TS-110 — later milestones and checkpoint rows of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each row after the first of the demo table of <file> is either a complete exception row or a demo row
  And the "Expected result" of each of these demo rows differs from the "Expected result" of every demo row before it
  And no demo row whose "Scenarios" hold only IDs, global items included, that demo rows before it hold stands before a demo row with a TS ID that no earlier demo row holds
  Examples:
    | run | file                             |
    | F   | "002-*/20-plan/10-strategy.md"   |
    | L   | "003-*/20-plan/plan.md"          |
```

### C007-REQ-106 — Slicing guidance in the planning skill
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE planning skill SHALL tell the planner to cut work for an early demo by these five means: the thinnest end-to-end path first, vertical slices after it, the thinnest option of each layer for the first slice, stand-ins for the parts that are not built yet, and foundations limited to what the next slice uses.
- **Rationale:** ideation §8 (Planner guidance), drawn from C007-R-001, parts A and C. Today the skill names dependency as the only ordering criterion (E-01, E-02, E-04). Size: C007-CON-03.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-106.1

#### C007-AC-106.1 — The planning skill names the five means of cutting work for an early demo
```gherkin
Scenario Outline: C007-TS-111 — means of slicing in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states the means <means>
  And the body of the file is within the threshold "Skill size" of the constitution
  Examples:
    | means                                                              |
    | "thinnest end-to-end path", "first"                                |
    | "vertical slices", "after"                                         |
    | "thinnest option of each layer", "first slice"                     |
    | "stand-ins", "not built yet"                                       |
    | "foundations", "what the next slice uses"                          |
```

### C007-REQ-107 — Demos decided before the tasks are cut
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE phase-plan skill SHALL have the planner write the `Steps`, the `Expected result` and the `Scenarios` of each milestone or checkpoint row, or the parts of its demo exception other than `After`, before the planner cuts the covered tasks of that milestone or row.
- **Rationale:** ideation §8 (the demo checkpoints are known when tasks are cut). Today step 4 of the phase names the strategy, the work breakdown and the task files together and gives no order among them (E-06). `After`, also that of a smallest check, follows once the tasks have their order (C007-REQ-112) and is confirmed in the hand-off step (C007-REQ-125); until it is written the lint reports a demo that lacks it (C007-IF-01 §8).
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-107.1

#### C007-AC-107.1 — The phase-plan skill has the demo content written before the covered tasks are cut
```gherkin
Scenario Outline: C007-TS-112 — order of demos and tasks in the phase-plan skill
  Given the source plugin
  When the skill-text test reads the step "Work breakdown and tasks" of "plugins/architect/skills/phase-plan/SKILL.md"
  Then the text states <content>
  And each block of the step that holds "before" and "covered tasks" holds "After" only within "other than After"
  And the step still holds "sdd-planner", "10-strategy.md", "40-work-breakdown.md", "50-tasks/T-*.md" and "plan.md"
  Examples:
    | content                                                                                                              |
    | "Steps", "Expected result", "Scenarios", "each milestone or checkpoint row", "before", "covered tasks"               |
    | "demo exception", "other than After", "each milestone or checkpoint row", "before", "covered tasks"                  |
```

### C007-REQ-108 — Hand-off order follows the demos
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes the Ordered task list section of `handoff.md`, THE planner SHALL list the covered tasks of each milestone or checkpoint row before the tasks that only later milestones or rows cover, except where `depends_on` requires another order.
- **Rationale:** ideation §2 (plans are cut and ordered by dependency only) and §4.1 G-2. C001-REQ-617 stays as stated: this requirement picks one of its topological orders. Today the list can mix milestones (E-22), so a demo that waits for the last task of its milestone (C007-REQ-112) can come late although its milestone is the first. C007-NFR-601 is measured on this list. The order by milestones is checked in a planner run (C007-TS-113). The order by checkpoint rows is checked by the skill text (C007-TS-114) and by the plan rubric (C007-REQ-205) and in no planner run, because a lite plan does not state the covered tasks of a row.
- **Stories:** C007-US-102
- **Priority:** Must
- **Acceptance:** C007-AC-108.1

#### C007-AC-108.1 — The Ordered task list follows the milestones or checkpoint rows, except where depends_on requires another order
```gherkin
@eval
Scenario Outline: C007-TS-113 — order of the task list of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then for each task of the Ordered task list section of <handoff> that <earlier> covers, no task that only a later <entry> covers stands before it, except a task on which it depends, directly or through other tasks
  And no task stands before a task on which it depends
  And in both steps the dependencies are those of <dependencies>
  Examples:
    | run | earlier                                                              | entry     | handoff                     | dependencies                                                                                            |
    | F   | an earlier milestone, by the Tasks cells of "10-strategy.md",        | milestone | "002-*/20-plan/handoff.md"  | the column that gives what a task depends on, in the table of "002-*/20-plan/40-work-breakdown.md", which holds one row for each task of that list |
    | R   | an earlier milestone, by the Tasks cells of "10-strategy.md",        | milestone | "004-*/20-plan/handoff.md"  | the "depends_on" of the files in "004-*/20-plan/50-tasks/"                                                |
```

```gherkin
Scenario Outline: C007-TS-114 — ordering rule in the planning skill
  Given the source plugin
  When the skill-text test reads the section "Hand-off" of "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                                                    |
    | "Ordered task list", "covered tasks of each milestone or checkpoint row", "before", "tasks that only later milestones or rows cover"    |
    | "Ordered task list", "except where depends_on requires another order"                                                                   |
    | "Ordered task list", "every non-dropped task exactly once", "in a topological order of depends_on"                                       |
```

### C007-REQ-109 — Demo exception with a listed reason
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a milestone or a checkpoint row without a demo, THE planner SHALL give it, in the form of C007-IF-01, a demo exception with the two parts `Reason`, one of the listed reasons `foundation` (set-up or spike), `no-visible-effect` (migration or refactor) and `external-dependency` (something that the demo needs is unavailable), and `Why`, one sentence that says why this reason applies.
- **Rationale:** C007-DEC-003; Q-reasons-01 ("Three reasons"), which closes OQ-2 for the list. The list is closed: cost is no reason (ideation §9), and neither is the release or the close of a change, which shows a command output instead.
- **Stories:** C007-US-103
- **Priority:** Must
- **Acceptance:** C007-AC-109.1

#### C007-AC-109.1 — A demo exception has a listed reason and a sentence
```gherkin
Scenario Outline: C007-TS-115 — closed reason list in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states the reason <reason>
  And it states "demo exception", "Reason", "Why", "one sentence"
  And it states "Reason" with "closed list" and the literal "foundation, no-visible-effect or external-dependency", in lower case
  Examples:
    | reason                                         |
    | "foundation", "set-up", "spike"                |
    | "no-visible-effect", "migration", "refactor"   |
    | "external-dependency", "unavailable"           |
```

```gherkin
@eval
Scenario Outline: C007-TS-116 — demo exceptions of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each exception row of the demo table of <file> has a "Reason" that is "foundation", "no-visible-effect" or "external-dependency", in lower case, and a "Why" that is not empty
  And each row of that table without a complete demo is such an exception row
  Examples:
    | run | file                             |
    | F   | "002-*/20-plan/10-strategy.md"   |
    | L   | "003-*/20-plan/plan.md"          |
    | R   | "004-*/20-plan/10-strategy.md"   |
```

### C007-REQ-110 — Smallest check of a foundation milestone
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner gives a demo exception the reason `foundation`, THE planner SHALL add to it, in the form of C007-IF-01, the parts `After`, `Steps` and `Expected result` (C007-REQ-102) of the smallest check that runs.
- **Rationale:** C007-DEC-003 (a foundation milestone still ends with the smallest check that runs); Q-reasons-01. Its presence is judged by C007-REQ-204 and not by the lint, which checks the reason and its sentence (C007-CON-02). It reaches the implementer as a demo does (C007-REQ-112, C007-REQ-113).
- **Stories:** C007-US-103
- **Priority:** Must
- **Acceptance:** C007-AC-110.1

#### C007-AC-110.1 — An exception with the reason foundation states the smallest check that runs
```gherkin
Scenario: C007-TS-117 — smallest check in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "with foundation only", "After, Steps and Expected result", "smallest check that runs", "no Scenarios"
```

```gherkin
@eval
Scenario Outline: C007-TS-118 — smallest check of each foundation exception of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each exception row of the demo table of <file> whose "Reason" is "foundation" has an "After" with exactly one task ID, "Steps" with one or more commands, requests or user actions, and a non-empty "Expected result"
  And that table holds <minimum> or more such rows
  Examples:
    | run | file                             | minimum |
    | F   | "002-*/20-plan/10-strategy.md"   | 0       |
    | L   | "003-*/20-plan/plan.md"          | 0       |
    | R   | "004-*/20-plan/10-strategy.md"   | 1       |
```

### C007-REQ-111 — Catalogue of tangible checks
- **Source:** CHG-007, archived 2026-11-25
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

#### C007-AC-111.1 — The planning skill gives the tangible check and its cost for the five project types
```gherkin
Scenario Outline: C007-TS-119 — catalogue entry per project type
  Given the source plugin
  When the skill-text test reads the one table of "plugins/architect/skills/planning/SKILL.md" whose header is "Project type", "Tangible check" and "Expected cost of one run"
  Then one row of the table has the cells "<type>", "<check>" and "<cost>", compared by the comparison rule as whole cells
  And the table has exactly the five rows of these Examples
  Examples:
    | type           | check                                                                            | cost                                  |
    | UI             | a screen or a user step                                                          | none beyond the implementer's session |
    | API or backend | a request and its shown response                                                 | none beyond the implementer's session |
    | CLI            | a command and its printed output                                                 | none beyond the implementer's session |
    | library        | a small example program and its output                                           | none beyond the implementer's session |
    | agent prompts  | one scripted run on a fixture at the dev tier, with its recorded transcript      | one paid model run                    |
```

### C007-REQ-112 — Demo run placed after the last covered task
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes the Ordered task list section of `handoff.md`, THE planner SHALL have the `After` of each demo block, checkpoint row and smallest check that has `Steps` name the covered task that comes last in that section, the archive task left out unless it is the only covered task of the milestone or checkpoint row and the demo is an archive demo.
- **Rationale:** Q-demorun-01 ("Step in last task"), amended by Q-archive-01 ("Last other task"); ideation §4.1 G-4 (run when the milestone's tasks are done); C007-CON-01. The archive task runs on P-01's go-ahead only, or not at all when P-01 uses `/architect:archive` (E-202 to E-205), so a demo in it could wait for P-01 (C007-NG-05) or be skipped; an archive demo can be made nowhere else. Which milestone or row may state one: C007-REQ-127. A milestone or row whose only covered task is the archive task shows an archive demo or states a demo exception, with a reason other than `foundation`, whose smallest check would have no task. The trigger is the list and not the `Steps`, which are written before the tasks exist (C007-REQ-107). The list can mix milestones (E-22), so the last task is the last in hand-off order (C007-IF-01 §4), not the last in the milestone's Tasks cell. The link is judged by C007-REQ-205: C007-DEC-001 limits the lint to presence (C007-CON-02).
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-112.1

#### C007-AC-112.1 — After names the covered task that comes last in the Ordered task list, the archive task left out unless it is the only covered task and the demo is an archive demo
```gherkin
@eval
Scenario: C007-TS-120 — After of each milestone of a written full plan
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then the "After" of each row of the demo table of "002-*/20-plan/10-strategy.md" that has "Steps" names, of the tasks in the Tasks cell of the milestone in its "Milestone" cell, the one whose entry comes last in the Ordered task list section of "002-*/20-plan/handoff.md"
  And no task file of "002-*/20-plan/50-tasks/" has the key "archive_task"
```

```gherkin
@eval
Scenario: C007-TS-121 — After of each checkpoint row of a written lite plan
  Given the case workspace and the brief of run L
  When the planner completes run L
  Then the "After" of each checkpoint row of "003-*/20-plan/plan.md" that has "Steps" names a task that is listed in the Ordered task list section of "003-*/20-plan/handoff.md"
  And each TS ID of that row is in the "Verified by" of that task or of a task that stands before it in that list
```

```gherkin
Scenario Outline: C007-TS-122 — rule for After in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                          |
    | "After names", "covered task", "comes last in the Ordered task list", "archive task left out unless it is the only covered task" |
    | "After", "demo block", "checkpoint row", "smallest check"                                                     |
    | "After", "no-visible-effect", "external-dependency", "stays empty"                                            |
```

### C007-REQ-113 — Demo run carried by its carrier task
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner names a carrier task, THE planner SHALL write the demo run into that task, in the form of C007-IF-01: a step in its Verification that makes the demo run and an entry in its Done when that the demo run gave its `Expected result`, both stated as optional for an archive demo and for no other demo run.
- **Rationale:** Q-demorun-01; Q-archive-01 (form: C007-IF-01 §5.4): the demo run of an archive demo is not required when P-01 archives the change by `/architect:archive`, which makes no step of the task (E-205); C007-CON-01. The archive task carries no other demo run (C007-REQ-112), and an archive demo stands only where that task is the only covered one (C007-REQ-127), so no milestone or row with other covered tasks has an optional demo run. The implementer runs every Verification step of a task and confirms every Done-when box, and never reads milestones (E-15, E-16, E-157). The requirement adds no task, hence no TR-06 or TR-07 link (E-139, E-140), and changes no hand-off template, whose lines are pinned by tests (E-137). C001-REQ-602, C001-REQ-616 and C001-REQ-617 stay as stated.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-113.1

#### C007-AC-113.1 — The carrier task makes the demo run in Verification and confirms its result in Done when; the demo run of an archive demo, and no other, is optional
```gherkin
@eval
Scenario Outline: C007-TS-124 — demo run in the carrier tasks of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each task that the "After" of a row of the demo table of <plan> names has <task>
  And it holds exactly one demo-run step, the last list item of its "Verification"
  And it holds exactly one demo-run entry, a checkbox item of its "Done when"
  And no other <task> holds a demo-run step or a demo-run entry
  And no <task> holds a demo-run step as the only item of its "Verification"
  Examples:
    | run | plan                             | task                                              |
    | F   | "002-*/20-plan/10-strategy.md"   | task file under "002-*/20-plan/50-tasks/"         |
    | L   | "003-*/20-plan/plan.md"          | task section in "003-*/20-plan/plan.md"           |
```

```gherkin
Scenario Outline: C007-TS-125 — rule for the carrier task in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                                                                  |
    | the literal item text of C007-IF-01 §5.1 with "docs/demos/<NNN>-<slug>/<T-ID>/" as the value of its slot                                              |
    | "demo-run step", "last list item of Verification"                                                                                                     |
    | the literal item text of C007-IF-01 §5.2 with "docs/demos/<NNN>-<slug>/<T-ID>/" as the value of its slot                                              |
    | "carrier task", "one demo-run step and one demo-run entry", "another task holds neither"                                                              |
    | "two or more rows", the literal "each row whose After names this task"                                                                                |
    | "foundation", "carried in the same way"                                                                                                               |
    | "lite", "demo-run step", "demo-run entry", "indented under their field"                                                                               |
```

```gherkin
Scenario Outline: C007-TS-154 — demo run and archive task in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                              |
    | "optional", "archive demo", "no other demo run"                                                   |
    | "archive demo", "Expected result shows the archive itself"                                        |
    | the literal "Demo run (optional), after the step that runs sdd archive:"                          |
    | the literal "Demo run, when made, gave its Expected result;"                                      |
    | "both end with", the literal "; not required when P-01 archives the change by /architect:archive" |
    | "archive demo", the literal ".sdd/_archive/<NNN>-<slug>/"                                         |
```

```gherkin
Scenario Outline: C007-TS-162 — archive without the optional demo run of the archive itself
  Given the active <profile> change "002-csv-export", ready for "sdd archive 002", whose task "C002-T-006" with the archive-task marker is the only covered task of the last milestone or checkpoint row and the carrier task of its demo, whose Expected result shows the archive itself, and no file under "docs/demos/002-csv-export/C002-T-006/"
  When "sdd archive 002" runs, as "/architect:archive 002" runs it
  Then the exit code is 0 and the folder ".sdd/_archive/002-csv-export/" exists
  And the output names neither "docs/demos" nor a demo
  Examples:
    | profile |
    | full    |
    | lite    |
```

### C007-REQ-114 — Demo run moved when the tasks change
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN a revision of the plan adds, drops or reorders tasks so that a carrier task is no longer the last covered task of its milestone or checkpoint row, THE planner SHALL move the demo run, that is its `After`, its demo-run step and its demo-run entry, to the task that is then the last covered one.
- **Rationale:** Q-demorun-01 (a revision that reorders tasks must move the demo). Without it a revised plan runs a demo before its tasks are done, or never when the carrier task is dropped. Judged by C007-REQ-205.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-114.1

#### C007-AC-114.1 — A revision moves the demo run to the task that is then the last covered one
```gherkin
@eval
Scenario: C007-TS-123 — revision that adds a covered task and drops a carrier task
  Given the case workspace of run R, whose plan has the Ordered task list "C004-T-001" to "C004-T-006" in number order, in which each task depends on the one before it and "C004-T-006" has "archive_task: true", and these milestones with their rows in the demo table:
    | Milestone | Tasks                  | row                                                        | After      |
    | C004-M-01 | C004-T-001, C004-T-002 | exception row "foundation" with its smallest check         | C004-T-002 |
    | C004-M-02 | C004-T-003, C004-T-004 | complete demo row                                          | C004-T-004 |
    | C004-M-03 | C004-T-005, C004-T-006 | complete demo row                                          | C004-T-005 |
  And each task that an "After" names holds its demo-run step and its demo-run entry with its evidence place, such as "docs/demos/004-order-report/C004-T-002/"
  When the planner applies the brief of run R: add task "C004-T-007" to "C004-M-01", which depends on "C004-T-002" and on which "C004-T-006" depends, and drop "C004-T-004", whose work moves into "C004-T-003"
  Then the "After" of the row of "C004-M-01" is "C004-T-007", that of "C004-M-02" is "C004-T-003" and that of "C004-M-03" is "C004-T-005"
  And the task files of "C004-T-007", "C004-T-003" and "C004-T-005" each hold one demo-run step, the last list item of "Verification", and one demo-run entry, a checkbox item of "Done when"
  And no other task file of "004-order-report/20-plan/50-tasks/" holds a demo-run step or a demo-run entry
  And "Reason", "Why", "Steps" and "Expected result" of the row of "C004-M-01" and all cells of the row of "C004-M-03" are the same as before the revision
  And "sdd lint 004" reports no LINT-DEMO-001 and no LINT-HAND-002 finding
```

```gherkin
Scenario Outline: C007-TS-127 — rule for a revision in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "revision", <event>, "After", "demo-run step", "demo-run entry", "move together"
  And it states "evidence place", "ID of the new carrier task"
  Examples:
    | event      |
    | "adds"     |
    | "drops"    |
    | "reorders" |
```

### C007-REQ-115 — Demo evidence outside the approval hash
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN demo evidence is recorded at its evidence place after the approval of `20-plan`, THE sdd CLI SHALL compute for `20-plan` the approval hash that it computed before the recording.
- **Rationale:** C007-DEC-002 (the implementer records the evidence); OQ-3. The evidence is written after G3, and every file under `20-plan/` is hashed except the generated ones, the frontmatter and the report fields of lite task sections (E-151 to E-153; C005-REQ-121), so a record elsewhere in `20-plan/` would make the approved plan stale (E-154). Places outside the hash today: E-143, E-148, E-155. The place is stated in C007-IF-01 §6; it holds for an archive demo too (§5.4), whose evidence is recorded when the change accepts no task report any more (C005-REQ-117).
- **Stories:** C007-US-106
- **Priority:** Must
- **Acceptance:** C007-AC-115.1

#### C007-AC-115.1 — Recording demo evidence at its evidence place leaves the approval hash of 20-plan unchanged
```gherkin
Scenario Outline: C007-TS-128 — evidence recorded after G3
  Given the active <profile> change 002 of the folder "002-csv-export", whose "20-plan" is approved and for which "sdd hash 002 20-plan" prints the approved hash of "change.md"
  When <evidence> of the demo run of "C002-T-003" is recorded as "<file>"
  Then "sdd hash 002 20-plan" prints the same hash
  And "sdd stale check 002" leaves the status of "20-plan" at "approved"
  Examples:
    | profile | evidence                                                        | file                                                  |
    | full    | a 40-line transcript                                            | docs/demos/002-csv-export/C002-T-003/transcript.txt   |
    | full    | a PNG screenshot                                                | docs/demos/002-csv-export/C002-T-003/screenshot.png   |
    | lite    | a 40-line transcript                                            | docs/demos/002-csv-export/C002-T-003/transcript.txt   |
    | lite    | a PNG screenshot                                                | docs/demos/002-csv-export/C002-T-003/screenshot.png   |
    | full    | a 40-line transcript, the place that the demo-run step names    | evidence/export/transcript.txt                        |
```

```gherkin
Scenario: C007-TS-129 — evidence of the same demo recorded again
  Given the full-profile change 002 of C007-TS-128, with a transcript of the demo run of "C002-T-003" in "docs/demos/002-csv-export/C002-T-003/transcript.txt"
  When the transcript of a second demo run of "C002-T-003" replaces the text of that file
  Then "sdd hash 002 20-plan" prints the approved hash of "change.md"
  And "sdd stale check 002" leaves the status of "20-plan" at "approved"
```

```gherkin
Scenario Outline: C007-TS-130 — evidence of a demo of the archive itself
  Given the <profile> change "002-csv-export" archived by "sdd archive 002", in which the task "C002-T-006" with the archive-task marker is the only covered task of the last milestone or checkpoint row and the carrier task of its demo, whose Expected result shows the archive itself and whose demo-run step is made after the archive
  When a transcript of that demo run is recorded as "docs/demos/002-csv-export/C002-T-006/transcript.txt"
  Then the approval hash that the sdd CLI computes for ".sdd/_archive/002-csv-export/20-plan/" equals the approved hash of its "change.md"
  And the demo-run step of "C002-T-006" names the folder of that file, with no "sdd task set" on the archived change
  Examples:
    | profile |
    | full    |
    | lite    |
```

```gherkin
Scenario Outline: C007-TS-155 — evidence recorded before the archive stays where it is
  Given the active <profile> change "002-csv-export", ready for "sdd archive 002", whose last milestone or checkpoint row covers "C002-T-005" and the task "C002-T-006" with the archive-task marker, with "C002-T-005" as the carrier task of its demo, which is no archive demo, and the transcript of that demo run in "docs/demos/002-csv-export/C002-T-005/transcript.txt"
  When "sdd archive 002" runs
  Then the exit code is 0
  And "docs/demos/002-csv-export/C002-T-005/transcript.txt" is byte-identical to its content before the command
  And the approval hash that the sdd CLI computes for ".sdd/_archive/002-csv-export/20-plan/" equals the approved hash of its "change.md"
  Examples:
    | profile |
    | full    |
    | lite    |
```

```gherkin
Scenario: C007-TS-131 — evidence written into an approved plan file still makes the plan stale
  Given the full-profile change 002 of C007-TS-128
  When a transcript of the demo run of "C002-T-003" is appended to "002-*/20-plan/10-strategy.md"
  Then "sdd hash 002 20-plan" prints another hash than the approved hash of "change.md"
  And "sdd stale check 002" sets the status of "20-plan" to "stale"
```

### C007-REQ-116 — Evidence place named by the plan
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a carrier task, THE planner SHALL name the evidence place of its demo run, in the form of C007-IF-01, in the demo-run step and in the demo-run entry of that task.
- **Rationale:** ideation §4.1 G-4 (a record that P-01 can replay); OQ-3, settled in C007-IF-01 §6: the plan names the place in the carrier task, not in the demo block (C007-REQ-102 says why), and asks for no report note, which a later one replaces (E-148); constitution, principle 5. A transcript or a screenshot (C007-DEC-002); P-01 looks at it when P-01 chooses (C007-NG-05).
- **Stories:** C007-US-106
- **Priority:** Must
- **Acceptance:** C007-AC-116.1

#### C007-AC-116.1 — The demo-run step and the demo-run entry of a carrier task name its evidence place
```gherkin
@eval
Scenario Outline: C007-TS-132 — evidence place in a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then the demo-run step and the demo-run entry of each carrier task of change <change> each name, in backticks, the folder <place>, whose last part is the full ID of that task
  Examples:
    | run | change | place                                                         |
    | F   | 002    | "docs/demos/002-order-export/C002-T-nnn/"                     |
    | L   | 003    | "docs/demos/003-coupon-codes/C003-T-nnn/"                     |
    | R   | 004    | "docs/demos/004-order-report/C004-T-nnn/"                     |
```

```gherkin
Scenario Outline: C007-TS-133 — evidence place in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                                      |
    | "evidence place", the literal "docs/demos/<NNN>-<slug>/<T-ID>/", "repository root", "full ID of the carrier task"         |
    | "evidence place", "demo-run step and the demo-run entry"                                                                  |
    | "transcript", "screenshot", "demo evidence"                                                                               |
    | "another folder outside .sdd/", "P-01", "constitution"                                                                    |
```

### C007-REQ-117 — `Try it` line in the plan templates
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE plan templates SHALL hold, for a task of the full profile and for a task of the lite profile, an optional `Try it` line in the form of C007-IF-01.
- **Rationale:** C007-DEC-002, C007-DEC-004; ideation §8 (Templates). An extra lite field and an extra heading are accepted by the task rules today (E-103, E-104, E-141; `../../evidence/spec-evidence.md` §3), and the upgrade keeps the line in the task file body (E-119; C001-REQ-119). The templates alone carry the optional line: no text of the planning skill asks for it, and the planner does not add it where an override has none.
- **Stories:** C007-US-107
- **Priority:** Should
- **Acceptance:** C007-AC-117.1

#### C007-AC-117.1 — The task templates of both profiles hold the optional Try it line
```gherkin
Scenario Outline: C007-TS-135 — Try it line in the plan templates
  Given the source plugin
  When the template test reads "plugins/architect/templates/<template>"
  Then the template holds as <place> one line that begins at its first character with "- **Try it:**", followed by one HTML comment that holds the word "optional"
  And the template still holds <kept>
  Examples:
    | template                                    | place                                  | kept                                                                                                                                        |
    | full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md | the last line of "## Intent"           | the headings Intent, Targets, Preconditions, Step outline, Verification and Done when, in this order                                        |
    | lite/20-plan/plan.md                        | the task field after "Done when"       | the task fields Status, Depends on, Implements, Satisfies AC, Verified by, Estimate, Targets, Verification and Done when, in this order      |
```

### C007-REQ-118 — `Try it` line asked for by no finding
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE lint SHALL NOT report a finding for the presence or for the absence of a `Try it` line in a task.
- **Rationale:** C007-DEC-002 (optional); C007-NG-05 (no per-task tangible flag). Plans without the line, approved ones included, stay without a finding.
- **Stories:** C007-US-107
- **Priority:** Should
- **Acceptance:** C007-AC-118.1

#### C007-AC-118.1 — A Try it line adds and removes no finding
```gherkin
Scenario Outline: C007-TS-136 — same findings with and without the Try it line
  Given an active <profile> change 002 whose phase "20-plan" is "<status>" and whose task "C002-T-001" holds no "Try it" line, and the findings that "sdd lint 002 --json" reports for it
  When "sdd lint 002 --json" runs again after the line "- **Try it:**" <line> is added to "C002-T-001" at the place of C007-TS-135
  Then the second run reports the findings of the first run, line numbers aside, and no other finding
  Examples:
    | profile | status   | line                                                                |
    | full    | draft    | with the value "run orders export and open the file it writes"      |
    | full    | draft    | with no value                                                       |
    | full    | approved | with the value "run orders export and open the file it writes"      |
    | lite    | draft    | with the value "run orders export and open the file it writes"      |
    | lite    | draft    | with no value                                                       |
    | lite    | approved | with the value "run orders export and open the file it writes"      |
```

### C007-REQ-120 — Parts of a checkpoint row
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a checkpoint row, THE planner SHALL give it, in the form of C007-IF-01, either the four parts of a demo block (C007-REQ-102) or the parts of a demo exception (C007-REQ-109, C007-REQ-110).
- **Rationale:** Q-lite-01 (a row per checkpoint: task after which it runs, steps, expected result, TS IDs, or a listed exception). One set of parts for both profiles lets the upgrade carry a row as it stands (C007-REQ-301).
- **Stories:** C007-US-108
- **Priority:** Must
- **Acceptance:** C007-AC-120.1

#### C007-AC-120.1 — A checkpoint row has the parts of a demo block or of a demo exception
```gherkin
@eval
Scenario: C007-TS-138 — checkpoint rows of a written lite plan
  Given the case workspace and the brief of run L
  When the planner completes run L
  Then each checkpoint row of "003-*/20-plan/plan.md" is a complete checkpoint row
  And each demo row has an "After" with exactly one task ID of the plan, "Steps", an "Expected result" and "Scenarios" with TS IDs, DoD IDs or both, one ID at least, each defined in the spec of change 003 or, for a global item, in the constitution of the case workspace
  And no demo row without a TS ID stands before a demo row with a TS ID that no earlier demo row holds
  And each exception row has a listed "Reason" and a "Why" and, with the reason "foundation", an "After", "Steps" and an "Expected result"
  And the checkpoint table has no column "Milestone"
```

```gherkin
Scenario: C007-TS-139 — parts of a checkpoint row in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "checkpoint row", "parts of a demo block", "parts of a demo exception"
```

### C007-REQ-121 — Checkpoint table in the lite plan template
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE lite plan template SHALL hold the checkpoint table in the form of C007-IF-01, without a complete checkpoint row.
- **Rationale:** ideation §4.1 G-5 and §8 (Templates); Q-lite-01. `sdd change new` scaffolds a lite `plan.md` from the template, so a complete sample row would satisfy C007-REQ-123 before a planner wrote one.
- **Stories:** C007-US-108
- **Priority:** Must
- **Acceptance:** C007-AC-121.1

#### C007-AC-121.1 — The lite plan template holds the checkpoint table without a complete row
```gherkin
Scenario: C007-TS-140 — checkpoint table in the lite plan template
  Given the source plugin
  When the template test reads "plugins/architect/templates/lite/20-plan/plan.md"
  Then its section "## Strategy" holds the sub-section "### Checkpoints" with the table header "| After | Steps | Expected result | Scenarios | Reason | Why |" and its separator line, and no row
  And the comment between the heading and the table is, literally, the guidance comment of C007-IF-01 §10 for that sub-section, and it holds no ID of the workspace model, with or without backticks
  And the level-2 sections of the template are Strategy, Tasks, Test mapping and Risks, in this order
```

```gherkin
Scenario: C007-TS-141 — scaffolded lite plan has no complete checkpoint row
  Given a lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield", whose phase "20-plan" is then set to "draft" and whose "20-plan/plan.md" is unchanged since the command
  When "sdd lint 001 --json" runs
  Then "001-export-to-csv/20-plan/plan.md" holds the sub-section "### Checkpoints" and the table of C007-TS-140
  And the output holds one error-severity LINT-DEMO-001 finding with the path ".sdd/001-export-to-csv/20-plan/plan.md", the line of the table header and the message "No complete checkpoint row: the checkpoint table has no row"
  And it holds no TR-12 finding that names "20-plan/plan.md"
```

### C007-REQ-122 — Milestone without demo and exception reported
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** complex
- **Statement:** WHILE a full-profile change has an open plan, IF a milestone of its `20-plan/10-strategy.md` has neither a complete demo block nor a complete demo exception, THEN THE lint SHALL report an error-severity finding that names the file and the milestone.
- **Rationale:** C007-DEC-001, C007-DEC-003; ideation §4.1 G-1; Q-legacy-01, Q-stale-01. Presence and list membership only (C007-CON-02): no check of substance, numbers or links. A reason outside the list makes the exception incomplete. A TS ID or a DoD ID, that of a global DoD item included (C007-REQ-102), makes `Scenarios` present in any row, because the lint does not know a release or close milestone. A global item is read by its form, and no lint rule, TR-12 included, asks whether the constitution holds it (C007-IF-01 §2.4, §2.5; C007-CON-07, C007-CON-11). Whether each ID is defined, is one that the demo shows or proves and suits the kind of milestone is asked by the plan rubric (C007-REQ-203). A milestone is a row that LINT-PLAN-001 reads (E-123, E-158). The rule's code, reading rule and message: C007-IF-01 §2.4, §8; fixtures: E-89, C001-NFR-303. An error stops the gate unless P-01 waives it (E-68). Accepted: a full plan without a milestone raises no finding (C007-TS-146, C007-TS-304), because C007-DEC-001 has the lint check every milestone and such a plan has none; that a strategy has milestones is asked of the planner (C007-REQ-101). What reports it: the plan rubric (C007-REQ-201; item P3, E-12), and P-01 at G3. TR-12 reports it only where a task file names, unquoted, a milestone without a row (E-107, E-122); a quoted or `null` value is not reported. Each milestone that is then written is checked (C007-TS-315).
- **Stories:** C007-US-109
- **Priority:** Must
- **Acceptance:** C007-AC-122.1

#### C007-AC-122.1 — Each milestone of an open full plan without a complete demo block and without a complete demo exception is reported
```gherkin
Scenario Outline: C007-TS-142 — milestone with a complete row raises no demo-presence finding
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" and, for it, <row>
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | row                                                                                                                    |
    | a demo row with After C002-T-001, two steps, an expected result and Scenarios C002-TS-101, C002-TS-102                 |
    | a demo row whose After is T-001, whose Scenarios is TS-101 and whose Milestone is M-01 (short IDs)                     |
    | a demo row whose After, Milestone and Scenarios stand in backticks                                                     |
    | a demo row whose Scenarios is C002-DOD-001                                                                             |
    | a demo row whose Scenarios is DOD-001 (short ID)                                                                       |
    | a demo row whose Scenarios is C002-TS-101, C002-DOD-001                                                                |
    | a demo row whose Scenarios is DOD-G-02 (a global item of the constitution)                                             |
    | a demo row whose Scenarios is DOD-G-02 in backticks                                                                    |
    | a demo row whose Steps hold an escaped pipe, "orders export \| sort", and whose other cells follow in their columns     |
    | an exception row with Reason foundation, a sentence and a complete smallest check                                      |
    | an exception row with Reason foundation and a sentence, but no smallest check                                          |
    | an exception row with Reason no-visible-effect and a sentence                                                          |
    | an exception row with Reason external-dependency and a sentence                                                        |
    | an exception row with Reason Foundation (other letter case) and a sentence                                             |
    | an exception row with Reason NO-VISIBLE-EFFECT in backticks and a sentence                                             |
    | an exception row with Reason **external-dependency** (wrapped) and a sentence                                          |
    | one row with empty Steps, its other demo parts filled, and with a listed Reason and a sentence                         |
    | two rows that name it, the first with empty Steps, the second a complete demo row                                      |
```

```gherkin
Scenario Outline: C007-TS-143 — milestone without a complete row reported
  Given an active full-profile change 002 of the folder "002-csv-export" whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" and, for it, <row>
  When "sdd lint 002 --json" runs
  Then the output holds one error-severity LINT-DEMO-001 finding with the path ".sdd/002-csv-export/20-plan/10-strategy.md", the line of the row of "C002-M-01" in the Milestones table and the one ID "C002-M-01"
  And its message is "C002-M-01 has no complete demo block and no complete demo exception: <detail>", L being the line number of the first demo-table row that names the milestone
  And the exit code is 1
  Examples:
    | row                                                                                      | detail                                              |
    | no row of the demo table                                                                 | no row of the demo table names it                   |
    | no section "4. Demos" and no demo table                                                  | no row of the demo table names it                   |
    | a demo row whose After is blank                                                          | the row on line L lacks After                       |
    | a demo row whose After is "the last task"                                                | the row on line L lacks After                       |
    | a demo row whose Steps is blank                                                          | the row on line L lacks Steps                       |
    | a demo row whose Expected result is blank                                                | the row on line L lacks Expected result             |
    | a demo row whose Scenarios is blank                                                      | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "all scenarios"                                            | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is C002-TC-001                                                | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is C002-REQ-101                                               | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "DoD"                                                      | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "DOD-G-2" (a global item with one digit)                   | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "C002-DOD-G-02" (a global item with a change number)       | the row on line L lacks Scenarios                   |
    | a demo row whose After is "—", whose Steps is "-" and whose Expected result is "–"       | the row on line L lacks After, Steps, Expected result |
    | a row with the Milestone cell only                                                       | the row on line L lacks After, Steps, Expected result, Scenarios |
    | an exception row whose Reason is blank and whose Why is a sentence                       | the row on line L lacks Reason                      |
    | a row with blank Steps and Reason, its other demo parts and its Why filled               | the row on line L lacks Reason                      |
    | an exception row with Reason cost and a sentence                                         | the row on line L lacks Reason                      |
    | an exception row with Reason release and a sentence                                      | the row on line L lacks Reason                      |
    | an exception row with Reason "external dependency" (no hyphen) and a sentence            | the row on line L lacks Reason                      |
    | an exception row with Reason "*foundation" (unpaired wrapper) and a sentence             | the row on line L lacks Reason                      |
    | an exception row with Reason foundation, its smallest check and a blank Why              | the row on line L lacks Why                         |
    | an exception row with Reason cost and a blank Why                                        | the row on line L lacks Reason, Why                 |
    | two rows that name it, the first with blank Steps, the second with blank Scenarios       | the row on line L lacks Steps                       |
```

```gherkin
Scenario: C007-TS-144 — only the incomplete milestones are named
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds "C002-M-01" with a complete demo row, "C002-M-02" without a row, "C002-M-03" with a complete exception row and "C002-M-04" without a row
  When "sdd lint 002" runs
  Then the output holds two LINT-DEMO-001 findings, one that names "C002-M-02" and one that names "C002-M-04"
  And the message of each ends with "no row of the demo table names it"
```

```gherkin
Scenario Outline: C007-TS-145 — substance, numbers and links not checked
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestones "C002-M-01" and "C002-M-02", each with a complete demo row, with <property>
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | property                                                                                                         |
    | the steps "node --version" in both demo rows (a token demo)                                                       |
    | the same expected result in both demo rows                                                                        |
    | an After of C002-M-01 that names a task of C002-M-02                                                              |
    | an After of C002-M-01 that names the last of 20 tasks in the Ordered task list section of "handoff.md"            |
    | an After of C002-M-01 that names C002-T-099, which no file defines                                                |
    | a carrier task whose "Verification" and "Done when" hold no demo run                                              |
    | Scenarios of C002-M-01, a feature milestone, that hold C002-DOD-001 only                                          |
    | Scenarios of C002-M-01 that name C002-DOD-099, which no file defines                                              |
    | an After of C002-M-01 that names the task with the archive-task marker                                            |
    | the row of C002-M-02 before the row of C002-M-01                                                                  |
    | no file under "docs/demos/"                                                                                       |
    | Scenarios of C002-M-01, a feature milestone, that hold DOD-G-02 only                                              |
    | Scenarios of C002-M-01 that name DOD-G-99, which the constitution does not hold                                   |
```

```gherkin
Scenario Outline: C007-TS-157 — demo table as the lint reads it
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" in its Milestones table and <table>
  When "sdd lint 002" runs
  Then the output holds <count> LINT-DEMO-001 finding(s)
  Examples:
    | table                                                                                                                              | count |
    | a complete demo row in a table whose columns stand in another order and in capital letters                                         | 0     |
    | a complete demo row in a table with the columns After, Milestone, Steps, Expected result and Scenarios only                        | 0     |
    | a complete exception row in a table with the columns Milestone, Reason and Why only                                                | 0     |
    | a complete demo row in a table with the further column Owner                                                                       | 0     |
    | a complete demo row in a table under the heading "### Checkpoints"                                                                 | 0     |
    | a complete demo row whose Milestone cell is "C002-M-01, C002-M-02"                                                                 | 0     |
    | a complete demo row whose Milestone cell is "C002-M-02, C002-M-01"                                                                 | 1     |
    | a complete demo row in a table without the column Milestone                                                                        | 1     |
    | a row for C002-M-01 in a table with the columns After, Milestone, Steps and Expected result, but not Scenarios                     | 1     |
    | a row for C002-M-01 in the sequencing table with the columns Decision, Reason and Source                                           | 1     |
    | the demo table with a complete demo row inside a fenced code block                                                                 | 1     |
    | the demo table whose only complete demo row stands in an HTML comment of three lines                                               | 1     |
    | a demo table with an incomplete row for C002-M-01 in a one-line HTML comment and, on the next line, a complete demo row             | 0     |
    | a demo table with a complete demo row for C002-M-01, then a commented-out row of one line, then an incomplete row for C002-M-01     | 0     |
    | a demo table with a commented-out row of three lines and, on the next line, a complete demo row                                    | 0     |
```

```gherkin
Scenario: C007-TS-156 — lint performs no step of a demo
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds a complete demo row for "C002-M-01" with the Steps "`node -e \"require('fs').writeFileSync('ran.txt','')\"`"
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  And no file "ran.txt" exists in the workspace
```

```gherkin
Scenario Outline: C007-TS-146 — open full plan without a milestone
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan" folder holds <strategy>
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | strategy                                                                                                          |
    | no "10-strategy.md"                                                                                               |
    | a "10-strategy.md" whose tables hold no row with a milestone ID in its first cell                                 |
    | a "10-strategy.md" without a milestone row and with a demo table whose one row is incomplete and names no milestone |
```

### C007-REQ-123 — Lite plan without a complete checkpoint row reported
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** complex
- **Statement:** WHILE a lite change has an open plan, IF its `20-plan/plan.md` exists and holds no complete checkpoint row, THEN THE lint SHALL report an error-severity finding that names the file.
- **Rationale:** C007-DEC-001, C007-DEC-004; Q-lite-01 (at least one complete row). One complete row is enough; further rows are judged by the plan rubric (C007-REQ-202, C007-REQ-203). A lite change without `plan.md` raises nothing, as a full one without `10-strategy.md` (C007-TS-146): the finding names a file that is read.
- **Stories:** C007-US-109
- **Priority:** Must
- **Acceptance:** C007-AC-123.1

#### C007-AC-123.1 — An open lite plan without a complete checkpoint row is reported
```gherkin
Scenario Outline: C007-TS-147 — lite plan with a complete checkpoint row raises no demo-presence finding
  Given an active lite change 003 whose phase "20-plan" is "draft" and whose section Strategy of "20-plan/plan.md" holds <rows>
  When "sdd lint 003" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | rows                                                                                                                          |
    | under "### Checkpoints", a table with one complete demo row                                                                   |
    | under "### Checkpoints", a table with one complete exception row of the reason external-dependency                            |
    | under "### Checkpoints", a table with one exception row of the reason foundation, a sentence and no smallest check            |
    | under "### Checkpoints", a table with one row without Steps and, after it, one complete demo row                              |
    | under "### Checkpoints", a table with one complete demo row whose After names the first task and whose Steps is "node --version" |
    | under "### Checkpoints", a table with one complete demo row whose After is T-001 and whose Scenarios is TS-101 (short IDs)    |
    | under "### Checkpoints", a table with one complete demo row whose Scenarios is C003-DOD-001                                   |
    | no heading "### Checkpoints", but a table with one complete demo row                                                          |
    | two checkpoint tables, the first without a row, the second with one complete demo row                                         |
    | under "### Checkpoints", a table with one complete demo row whose Scenarios is DOD-G-02                                       |
```

```gherkin
Scenario Outline: C007-TS-148 — lite plan without a complete checkpoint row reported
  Given an active lite change 003 of the folder "003-coupon-codes" whose phase "20-plan" is "draft" and whose "20-plan/plan.md" holds <content>
  When "sdd lint 003 --json" runs
  Then the output holds one error-severity LINT-DEMO-001 finding with the path ".sdd/003-coupon-codes/20-plan/plan.md", <line> and no ID
  And its message is "No complete checkpoint row: <detail>", L being the line number of the first row of the checkpoint table
  And the exit code is 1
  Examples:
    | content                                                                                   | line                             | detail                                            |
    | the sections Strategy, Tasks, Test mapping and Risks, but no checkpoint table             | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | no heading "## Strategy"                                                                  | the line 1                       | the Strategy section holds no checkpoint table    |
    | the heading "## Strategy and approach" in place of "## Strategy", with a complete row     | the line 1                       | the Strategy section holds no checkpoint table    |
    | a table with a complete demo row in the section Test mapping, none in Strategy            | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | a table with a complete demo row in a fenced code block of Strategy                       | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | the four parts of a demo as plain text in Strategy, but no checkpoint table               | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | a checkpoint table without a row                                                          | the line of its header           | the checkpoint table has no row                   |
    | a checkpoint table whose one complete row stands in an HTML comment                       | the line of its header           | the checkpoint table has no row                   |
    | a checkpoint table with one row whose After holds no task ID                              | the line of its header           | the row on line L lacks After                     |
    | a checkpoint table with one row whose Steps is blank                                      | the line of its header           | the row on line L lacks Steps                     |
    | a checkpoint table with one row whose Expected result is blank                            | the line of its header           | the row on line L lacks Expected result           |
    | a checkpoint table with one row whose Scenarios holds no TS ID and no DoD ID              | the line of its header           | the row on line L lacks Scenarios                 |
    | a checkpoint table with one row of the Reason cost and a sentence                         | the line of its header           | the row on line L lacks Reason                    |
    | a checkpoint table with one row of the Reason foundation and a blank Why                  | the line of its header           | the row on line L lacks Why                       |
    | a checkpoint table with two rows, the first without Steps, the second with a Reason and without Why | the line of its header | the row on line L lacks Steps                     |
```

```gherkin
Scenario Outline: C007-TS-161 — open lite plan without the file plan.md
  Given an active lite change 003 whose phase "20-plan" is "<status>" and whose "20-plan" folder holds "handoff.md" and no "plan.md"
  When "sdd lint 003" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | status |
    | draft  |
    | stale  |
```

### C007-REQ-124 — Plans that are not open raise no demo finding
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** state-driven
- **Statement:** WHILE a change has no open plan, THE lint SHALL report for that change no finding of C007-REQ-122 and no finding of C007-REQ-123.
- **Rationale:** Q-legacy-01 ("Open plans only"), amended by Q-stale-01 ("Check stale plans too"), which closes OQ-1; C007-NG-04; DOD-G-03. The statuses are those of LINT-HAND-003 (E-60, E-96) and `stale`: a stale plan can go to G3 as it is, from `stale` or set `in-review` (E-222; current-state, implication 4), so `sdd lint`, the gate summary and both ways of approval read the same plan as open. It also holds for an archived change that is linted by its number (E-56; C005-REQ-116) and for the tests that lint the archived CHG-001 plan (E-84). A stopped change, and one that is archived by its `status` alone (glossary delta, "Open plan"), is treated like a change in `.sdd/_archive/`: no gate accepts its plan (E-222), so no approval could end the finding. An approved plan that a revision reopens, or that goes stale, is open again, so its milestones then state a demo or an exception, and `sdd lint` reports those that do not until then; that asks for no new cut of its tasks.
- **Stories:** C007-US-110
- **Priority:** Must
- **Acceptance:** C007-AC-124.1

#### C007-AC-124.1 — A plan that is not open raises no demo-presence finding
```gherkin
Scenario Outline: C007-TS-149 — demo-presence check only while the plan is open
  Given a <profile> change 002 <place>, whose "change.md" gives the change the status "<change>" and the phase "20-plan" the status "<status>", and whose <plan>
  When "sdd lint 002" runs
  Then the output holds <count> LINT-DEMO-001 finding(s)
  Examples:
    | profile | place               | change   | status      | plan                                                            | count |
    | full    | in ".sdd/"          | active   | not-started | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | active   | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | in-review   | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | in-revision | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | stale       | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | approved    | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | stopped  | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | stopped  | stale       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | archived | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/_archive/" | archived | approved    | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/_archive/" | archived | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/_archive/" | archived | stale       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | lite    | in ".sdd/"          | active   | not-started | "20-plan/plan.md" holds no checkpoint table                     | 0     |
    | lite    | in ".sdd/"          | active   | draft       | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | in-review   | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | in-revision | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | stale       | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | approved    | "20-plan/plan.md" holds no checkpoint table                     | 0     |
    | lite    | in ".sdd/"          | stopped  | in-review   | "20-plan/plan.md" holds no checkpoint table                     | 0     |
    | lite    | in ".sdd/_archive/" | archived | approved    | "20-plan/plan.md" holds no checkpoint table                     | 0     |
```

```gherkin
Scenario: C007-TS-150 — workspace lint names the open plans only
  Given a workspace whose plans hold no demo table: the archived full-profile change 001, the full-profile change 002 with "20-plan" "approved", the lite change 003 with "20-plan" "draft", the full-profile change 004 with one milestone and "20-plan" "stale", and the full-profile change 005 with one milestone and "20-plan" "in-review", stopped by "sdd change stop 005 --reason superseded"
  When "sdd lint" runs on the workspace
  Then the output holds two LINT-DEMO-001 findings, one that names "003-*/20-plan/plan.md" and one that names "004-*/20-plan/10-strategy.md"
```

```gherkin
Scenario: C007-TS-151 — archived plan of CHG-001 raises no demo-presence finding
  Given the archived plan of CHG-001, as the worked-example tests of CAP-06 copy it, with its "20-plan" "approved"
  When "sdd lint 001" runs on the copy
  Then the output holds no LINT-DEMO-001 finding
```

```gherkin
Scenario Outline: C007-TS-158 — approval of a plan without demos that a revision reopened
  Given a <profile> change 002 whose "20-plan" was approved without a demo table and was then reopened by "sdd change revise 002 20-plan --reason re-approve", with <state>
  When "sdd gate approve 002 20-plan --note Approve --by p01 <option>" runs
  Then the exit code is <code> and "change.md" gives "20-plan" the status "<status>"
  And <message>
  Examples:
    | profile | state                                                | option                  | code | status      | message                                                                   |
    | full    | no other edit                                        |                         | 2    | in-revision | standard error holds ERR-CLI-010 and LINT-DEMO-001                        |
    | lite    | no other edit                                        |                         | 2    | in-revision | standard error holds ERR-CLI-010 and LINT-DEMO-001                        |
    | full    | a complete row per milestone in "## 4. Demos"        |                         | 0    | approved    | the Gate log row names no waiver                                          |
    | lite    | one complete row under "### Checkpoints"             |                         | 0    | approved    | the Gate log row names no waiver                                          |
    | full    | no other edit                                        | --waive LINT-DEMO-001   | 0    | approved    | the Gate log row and the waivers of "change.md" name LINT-DEMO-001        |
```

```gherkin
Scenario Outline: C007-TS-159 — approval of a stale plan
  Given a <profile> change 002 whose "20-plan" was approved <before>, whose "10-spec" was then reopened by "sdd change revise 002 10-spec --reason D-001" and approved again, so that "20-plan" is "stale", with <state>
  When "sdd gate approve 002 20-plan --note Approve --by p01 <option>" runs
  Then the exit code is <code> and "change.md" gives "20-plan" the status "<status>"
  And <message>
  Examples:
    | profile | before                              | state                                                       | option                | code | status    | message                                                            |
    | full    | without a demo table                | no other edit                                               |                       | 2    | stale     | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | lite    | without a checkpoint table          | no other edit                                               |                       | 2    | stale     | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | full    | without a demo table                | "20-plan" set "in-review" in "change.md"                    |                       | 2    | in-review | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | lite    | without a checkpoint table          | "20-plan" set "in-review" in "change.md"                    |                       | 2    | in-review | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | full    | with a complete row per milestone   | the row of one milestone removed from "10-strategy.md"      |                       | 2    | stale     | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | full    | with a complete row per milestone   | no other edit                                               |                       | 0    | approved  | the Gate log row names no waiver                                   |
    | full    | without a demo table                | a complete row per milestone in "## 4. Demos"               |                       | 0    | approved  | the Gate log row names no waiver                                   |
    | lite    | without a checkpoint table          | one complete row under "### Checkpoints", then "in-review"  |                       | 0    | approved  | the Gate log row names no waiver                                   |
    | full    | without a demo table                | no other edit                                               | --waive LINT-DEMO-001 | 0    | approved  | the Gate log row and the waivers of "change.md" name LINT-DEMO-001 |
```

```gherkin
Scenario Outline: C007-TS-160 — gate summary counts the finding before P-01 decides
  Given a <profile> change 002 whose "20-plan" was approved without a demo table, has the status "<status>" and raises no other error-severity lint finding, with one milestone where the profile is "full"
  When "sdd gate show 002 20-plan" runs
  Then the output holds the line "Lint: <errors> error" followed by the counts of the other severities
  Examples:
    | profile | status    | errors |
    | full    | stale     | 1      |
    | full    | in-review | 1      |
    | full    | approved  | 0      |
    | lite    | stale     | 1      |
    | lite    | in-review | 1      |
    | lite    | approved  | 0      |
```

### C007-REQ-125 — Demo runs confirmed in the hand-off step
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE phase-plan skill SHALL have the planner, in the step that dispatches it for `handoff.md`, confirm the `After`, the demo-run step and the demo-run entry of each demo run against the Ordered task list and correct those that name or stand in another task than C007-REQ-112 asks, with the files that hold them (full: `20-plan/10-strategy.md` and the task files; lite: `20-plan/plan.md`) among the outputs that the brief of that step names.
- **Rationale:** C007-REQ-112 and C007-REQ-113 hold for the list as it is written, which happens in a second dispatch, after that of the strategy and the tasks (E-06). The planner writes only the files that its brief names (E-07), and the brief of that dispatch names neither the strategy nor the task files today, so a list with another last task could not be followed. The counterpart for a revision is C007-REQ-114.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-125.1

#### C007-AC-125.1 — The phase-plan skill has the planner confirm and correct the demo runs in the hand-off step
```gherkin
Scenario Outline: C007-TS-163 — demo runs confirmed in the hand-off step of the phase-plan skill
  Given the source plugin
  When the skill-text test reads the step "Risks, rollout, observability, hand-off" of "plugins/architect/skills/phase-plan/SKILL.md"
  Then the text states <rule>
  And the step still holds "sdd-planner", "70-risks.md", "75-rollout.md", "78-observability.md" and "handoff.md" with "ordered task list"
  Examples:
    | rule                                                                                                          |
    | "confirm", "After", "demo-run step", "demo-run entry", "Ordered task list"                                    |
    | "correct", "After", "demo-run step", "demo-run entry", "another task"                                         |
    | "brief", "outputs", "10-strategy.md", "50-tasks/T-*.md"                                                       |
    | "brief", "outputs", "lite", "plan.md"                                                                         |
```

### C007-REQ-126 — Terms that bound the catalogue in the planning skill
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE planning skill SHALL state, in words, the meaning of the two terms "token demo" and "release or close milestone".
- **Rationale:** The two terms bound the catalogue of C007-REQ-111: a token demo has the form of a tangible check and shows nothing of the work, and a release or close milestone shows a command output (Q-reasons-01) and may link DoD IDs alone (Q-reldemo-01; C007-REQ-102). Their meaning is that of the glossary delta, a feature milestone being every other milestone or checkpoint row. It stands in the skill too, because the archive merges the glossary into this repository only (E-197), so an adopter's planner has no other text on them; the plan rubric states the two terms for the critic (C007-REQ-203). Size: C007-CON-03.
- **Stories:** C007-US-104
- **Priority:** Must
- **Acceptance:** C007-AC-126.1

#### C007-AC-126.1 — The planning skill states the meaning of "token demo" and "release or close milestone"
```gherkin
Scenario Outline: C007-TS-164 — terms that bound the catalogue in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <meaning>
  Examples:
    | meaning                                                                                                                                          |
    | "release or close milestone", "covered tasks", "publish, prove or archive the change", "no behaviour that a scenario of the change describes"    |
    | "feature milestone", "every other milestone"                                                                                                     |
    | "token demo", "Expected result", "the same without the covered tasks"                                                                            |
    | "release or close milestone", "version which its covered tasks change", "no token demo"                                                          |
```

### C007-REQ-127 — Archive demo only where nothing else is covered
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** unwanted-behaviour
- **Statement:** IF the archive task is not the only covered task of a milestone or checkpoint row, THEN THE planner SHALL NOT give that milestone or row an archive demo.
- **Rationale:** Q-archive-01 lets a demo of the archive itself sit in the archive task, as a step that is not required when P-01 uses `/architect:archive` (C007-REQ-113). Its limit to a milestone or row that covers nothing else is set here: with an archive demo, a last milestone that also covers release tasks could skip its demo without a demo exception, which Q-archive-01 rejected ("Exempt the last milestone"). Such a milestone shows the result of its other tasks, and its `After` follows C007-REQ-112. Judged by C007-REQ-205; the lint does not check it (C007-CON-02).
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-127.1

#### C007-AC-127.1 — A milestone or checkpoint row that covers another task than the archive task states no archive demo
```gherkin
Scenario: C007-TS-165 — limit on archive demos in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "archive demo", "allowed only where the archive task is the only covered task"
```

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
| C001-REQ-601 | superseded by C007-REQ-101 | CHG-007 | 2026-11-25 |  |
| C001-REQ-618 | superseded by C007-REQ-119 | CHG-007 | 2026-11-25 |  |
