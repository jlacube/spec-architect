---
id: "C007-SPEC-ARCH"
artifact: spec/architecture
change: "CHG-007"
phase: 10-spec
status: draft
---
# C007 — Architecture

Delta architecture. Evidence entries E-nn: `../evidence/spec-evidence.md` (from E-43, commit `7bae733`) and
`../../00-ideation/evidence/baseline-survey.md` (E-01 … E-42). Form of every part in the plan files:
C007-IF-01.

## 1. Context and scope

CHG-007 changes two parts of the existing system and adds none. The first is the plugin text that the planner and the critic
follow: the planner agent, three skills and the plan templates. The second is the sdd CLI: one new lint rule, shipped in the
rebuilt bundle. The gate engine is used as it is, and the upgrade is expected to be (§9.2). One eval set proves the planner's
behaviour.

| Outside the boundary | Relation |
|---|---|
| P-01 spec owner | reads the demos and exceptions at G3; may open the evidence place or replay a demo; performs no required step (C007-NG-05) |
| P-02 implementer, with `sdd-implement` or another tool | walks the Ordered task list, performs the demo run of a carrier task, records the evidence in the repository; unchanged (C007-NG-01) |
| P-03 adopter | receives the new texts and the rule with the next release (C007-DEC-005) |
| Conductor, critic and auditor agents | dispatch the planner, apply the plan rubric, run lint and trace; unchanged. The critic has the plan rubric and not the planning skill (`../10-context/current-state.md`, implication 10), and no text or brief of this change sends it there (C007-COMP-03, C007-COMP-04) |
| The repository outside `.sdd/` | holds the demo evidence (C007-IF-01 §6); the sdd CLI does not read it |
| Copilot and OpenCode packages | generated from the same texts with no mapping change (C007-CON-05) |

No new external system, process, network access or dependency. Trust boundary: a plan is text that agents write. The CLI
reads demo cells as data and runs nothing in them; the implementer, who already runs a task's Verification, performs the
steps after P-01 approved the plan at G3.

## 2. Component catalogue

Every component exists. Names of the living components of the archived changes are given where an entry reuses one.

### C007-COMP-01 — Planner
- **Name:** `sdd-planner` agent (`plugins/architect/agents/sdd-planner.md`)
- **Status:** modified
- **Responsibility:** as before, plus: write the demo table or the checkpoint table, an archive demo only for a milestone or checkpoint row that covers the archive task alone, the demo run of each carrier task and the hand-off order that follows the demos; in the hand-off step, as its brief says (C007-COMP-03), confirm `After` and the demo run against the Ordered task list and correct them where another covered task is the last; move a demo run in a revision
- **Realizes:** C007-REQ-101, C007-REQ-102, C007-REQ-104, C007-REQ-105, C007-REQ-108, C007-REQ-109, C007-REQ-110, C007-REQ-112, C007-REQ-113, C007-REQ-114, C007-REQ-116, C007-REQ-119, C007-REQ-120, C007-REQ-127
- **Interfaces:** C007-IF-01
- **Depends on:** C007-COMP-02, C007-COMP-05, C007-COMP-06
- **Owned data:** plan files (demo table, demo-run steps and entries, Ordered task list)
- **Evidence:** E-07 (`plugins/architect/agents/sdd-planner.md:8-24` › `sdd-planner`, layer: grep: dependency order only, no demo); E-172 (`plugins/architect/agents/sdd-planner.md:4-8` › `sdd-planner`, layer: grep: model, tools and the skills `planning`, `sdd-conventions`)

### C007-COMP-02 — Planning skill
- **Name:** `plugins/architect/skills/planning/SKILL.md`
- **Status:** modified
- **Responsibility:** as before, plus: the five slicing means, the catalogue of tangible checks with their cost, the meaning of "token demo" and of "release or close milestone" in words, the parts of a demo block, demo exception and checkpoint row with the form of the demo table, the rule for `After`, for the carrier task and for the archive task, the limit of archive demos, the evidence place, the hand-off order and the checkpoint table of the lite plan; within the skill-size limit (C007-CON-03). The text is the planner's: the critic does not have it (C007-COMP-04)
- **Realizes:** C007-REQ-102, C007-REQ-106, C007-REQ-108, C007-REQ-109, C007-REQ-110, C007-REQ-111, C007-REQ-112, C007-REQ-113, C007-REQ-114, C007-REQ-116, C007-REQ-119, C007-REQ-120, C007-REQ-126, C007-REQ-127
- **Interfaces:** C007-IF-01
- **Depends on:** C007-COMP-05
- **Owned data:** none
- **Evidence:** E-02 (`plugins/architect/skills/planning/SKILL.md:8-14` › `Strategy (10-strategy.md)`, layer: grep: goal, exit criterion and task IDs only); E-04 (`plugins/architect/skills/planning/SKILL.md:49-55` › `Work breakdown`, layer: grep: topological order as the only order); E-109 (`plugins/architect/skills/planning/SKILL.md:97-102` › `Lite plan`, layer: grep: four sections and the task fields)

### C007-COMP-03 — Phase-plan skill
- **Name:** `plugins/architect/skills/phase-plan/SKILL.md`
- **Status:** modified
- **Responsibility:** as before, plus: in step 4, have the planner write `Steps`, `Expected result` and `Scenarios` of each milestone or checkpoint row, or the parts of its demo exception other than `After`, before it cuts the covered tasks, and leave `After`, also that of a smallest check, until the tasks have their order; in step 6, name `10-strategy.md` and the task files (lite: `plan.md`) beside `handoff.md` among the outputs of the planner's brief, and have the planner confirm and, where needed, correct `After`, the demo-run step and the demo-run entry. Step 7 stays as it is: the critic's brief names the plan rubric and not the planning skill (E-06; C007-COMP-04)
- **Realizes:** C007-REQ-107, C007-REQ-125
- **Interfaces:** C007-IF-01
- **Depends on:** C007-COMP-01
- **Owned data:** none
- **Evidence:** E-06 (`plugins/architect/skills/phase-plan/SKILL.md:31-49` › `Steps 4 to 7`, layer: grep: strategy, work breakdown and tasks in one step, no order among them)

### C007-COMP-04 — Plan rubric
- **Name:** section "Rubric — plan" of `plugins/architect/skills/critique-rubrics/SKILL.md`, applied by the critic agent
- **Status:** modified
- **Responsibility:** as before, plus five items: the first milestone or checkpoint row (a full plan without a milestone, on which the lint is silent, is a finding here), the later ones, the substance of a demo with the IDs in its `Scenarios` (a scenario of the change outside a release or close milestone; each ID defined, a global item in the constitution, and one that the demo shows or proves), the demo exceptions, and the order of the Ordered task list (covered tasks in the order of the milestones or checkpoint rows, except where `depends_on` requires another order) with the place of each demo run in it, an archive demo only where the archive task is the only covered task (C007-REQ-205). Self-contained (glossary delta; C007-REQ-203): the section states what its items use, that is the tangible checks, the listed reasons, of which cost is none, the smallest check, the covered tasks of a milestone and of a checkpoint row and the last of them, the demo run with its form in a task, the archive demo, the token demo and the release or close milestone; the critic, whose agent file is unchanged, applies it without the planning skill
- **Realizes:** C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205
- **Interfaces:** C007-IF-01
- **Depends on:** none
- **Owned data:** none
- **Evidence:** E-12 (`plugins/architect/skills/critique-rubrics/SKILL.md:131-136` › `Rubric — plan`, layer: grep: items P1 to P7, milestones "coherent" only)

### C007-COMP-05 — Plan templates
- **Name:** `plugins/architect/templates/full/20-plan/10-strategy.md`, `…/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md` and `…/lite/20-plan/plan.md`
- **Status:** modified
- **Responsibility:** as before, plus: the section Demos of the strategy, the sub-section Checkpoints of the lite plan, and the optional `Try it` line of both task forms (C007-IF-01 §10), none of them with an ID in plain text; the hand-off templates do not change
- **Realizes:** C007-REQ-103, C007-REQ-117, C007-REQ-121
- **Interfaces:** C007-IF-01
- **Depends on:** none
- **Owned data:** template files
- **Evidence:** E-74 (`plugins/architect/templates/full/20-plan/10-strategy.md:1-18` › `Milestones`, layer: grep: five columns, no demo); E-142 (`plugins/architect/templates/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md:34-37` › `Done`, layer: grep: two default boxes); E-108 (`plugins/architect/templates/lite/20-plan/plan.md:10-33` › `Strategy`, layer: grep: empty section, no checkpoint)

### C007-COMP-06 — Lint engine and rules
- **Name:** `src/lint/`: a new rule module for `LINT-DEMO-001`, its entry in `rules/index.ts`, and the reader of demo rows
- **Status:** modified
- **Responsibility:** as before, plus: read the demo table of an open plan, a stale one included, by C007-IF-01 §2.4, with the global DoD items in a `Scenarios` cell that the workspace model reads no ID in (rule 6), and report a full-plan milestone, or a lite plan, without a complete row (C007-IF-01 §8); report nothing for a stopped or archived change and nothing for a `Try it` line
- **Realizes:** C007-REQ-118, C007-REQ-122, C007-REQ-123, C007-REQ-124
- **Interfaces:** C007-IF-01; C001-IF-11 (lint report, unchanged)
- **Depends on:** none
- **Owned data:** none (reads `change.md` and one plan file)
- **Evidence:** E-17 (`src/lint/rules/index.ts:66-73` › `RULES`, layer: grep: registry of the rules); E-59 (`src/lint/rules/plan-001.ts:19` › `plan001`, layer: grep: reads three cells of a milestone row); E-60 (`src/lint/rules/hand-003.ts:22` › `hand003`, layer: grep: precedent for three of the four open statuses, `stale` being new here); E-107 (`src/lint/rules/tr-12.ts:11-14` › `tr12`, layer: grep: references of the model only); E-124 (`src/lint/spec.ts:55-70` › `tables()`, layer: grep: cells by header name); E-14 (`src/lint/spec.ts:303` › `tasks()`, layer: serena: its callers, none of which the new rule adds to)

### C007-COMP-07 — Lite-to-full upgrade
- **Name:** `src/workspace/upgrade.ts` › `upgradeToFull()`
- **Status:** existing
- **Responsibility:** expected unchanged (§9.2): move the body of the lite section Strategy, the checkpoint table included, into `20-plan/10-strategy.md` line by line, and the task sections into task files
- **Realizes:** C007-REQ-301, C007-REQ-302
- **Interfaces:** C007-IF-01 (§9)
- **Depends on:** C007-COMP-05
- **Owned data:** the full files that it writes
- **Evidence:** E-112 (`src/workspace/upgrade.ts:52-56` › `PLAN_MAP`, layer: grep: Strategy goes to the strategy file); E-113 (`src/workspace/upgrade.ts:29-40` › `readLite()`, layer: grep: section bodies verbatim); E-121 (`src/workspace/upgrade.ts:167-200` › `snapshot()`, layer: grep: rollback when IDs change); E-46 (`src/cli/commands.ts:428` › `changeProfile()`, layer: serena: the only caller)

### C007-COMP-08 — Gate engine
- **Name:** `src/gate/`: `hash.ts` › `phaseHash()`, `stale.ts` › `staleCheck()`, `gate.ts` › `approvalBlockers()`
- **Status:** existing
- **Responsibility:** unchanged: hash the files of the phase folder, compare with the approved hash, give the lint counts in the gate summary, and refuse an approval on error-severity findings, those of `LINT-DEMO-001` included, whether the plan is approved from `in-review` or from `stale`
- **Realizes:** C007-REQ-115
- **Interfaces:** C007-IF-01 (§6); C001-IF-13 and C005-IF-005 (unchanged)
- **Depends on:** C007-COMP-06
- **Owned data:** approval fields of `change.md` and `approvals.json`, as before
- **Evidence:** E-151 (`src/gate/hash.ts:19-31` › `phaseFiles()`, layer: grep: files of the phase folder only); E-154 (`src/gate/stale.ts:27-39` › `staleCheck()`, layer: grep: a file outside the phase folders never enters a hash); E-68 (`src/gate/gate.ts:138` › `approvalBlockers()`, layer: grep: unwaived errors refuse the gate); E-222 (`src/gate/gate.ts:129-144` › `approvalBlockers()`, layer: grep: the status of the phase itself is not read, so a stale one is approved from `stale`)

### C007-COMP-09 — Planner evals
- **Name:** `evals/`: the planner cases of CHG-007 and their checks, on the existing relay and runner
- **Status:** modified
- **Responsibility:** as before, plus: the planner runs of C007-CAP-01 (`acceptance.md`, "Planner runs"), graded by a script that reads the generated plan files by C007-IF-01 and computes the measure of C007-NFR-601, a check that has tests of its own without a planner run; within the spend limits of C007-CON-04
- **Realizes:** C007-NFR-101, C007-NFR-601
- **Interfaces:** C007-IF-01
- **Depends on:** C007-COMP-01, C007-COMP-06
- **Owned data:** eval fixtures and result files under `evals/`
- **Evidence:** E-169 (`evals/cap06/planner.mjs:5-12` › `plannerRun()`, layer: grep: relay, tools and turn limit of a planner case); E-177 (`evals/harness/run.mjs:45-49` › `TIERS`, layer: grep: runs per tier); E-179 (`evals/harness/caps.mjs:15-16` › `DEFAULT_MAX_TURNS`, layer: grep: 30 turns and 0.50 USD)

## 3. Runtime flows

| Flow | Steps | Realizes |
|---|---|---|
| F1 | The planner writes a full plan: per milestone the parts of its demo or demo exception other than `After`, an archive demo only where the milestone covers the archive task alone, then the covered tasks, then the task order, `After` and the demo-run steps and entries; then, in the hand-off step, the Ordered task list, against which it confirms or corrects `After` and the demo runs; it lints what it wrote | C007-REQ-101, C007-REQ-102, C007-REQ-104, C007-REQ-105, C007-REQ-107, C007-REQ-108, C007-REQ-109, C007-REQ-110, C007-REQ-112, C007-REQ-113, C007-REQ-116, C007-REQ-125, C007-REQ-127; C007-TS-102, C007-TS-104, C007-TS-107, C007-TS-108, C007-TS-110, C007-TS-113, C007-TS-116, C007-TS-118, C007-TS-120, C007-TS-124, C007-TS-132 |
| F2 | The planner writes a lite plan: the parts of the checkpoint rows other than `After`, an archive demo only in a row that covers the archive task alone, then the task sections, then `After` and the demo-run steps and entries, which it confirms or corrects against the Ordered task list | C007-REQ-104, C007-REQ-105, C007-REQ-109, C007-REQ-110, C007-REQ-112, C007-REQ-113, C007-REQ-116, C007-REQ-119, C007-REQ-120, C007-REQ-125, C007-REQ-127; C007-TS-107, C007-TS-110, C007-TS-116, C007-TS-118, C007-TS-121, C007-TS-124, C007-TS-132, C007-TS-134, C007-TS-138 |
| F3 | The lint reads an open plan, runs no step in it, and reports each milestone, or the lite plan, without a complete row; a plan that is not open, and a stopped or archived change, gives nothing; the gate summary shows the finding and the approval is refused on it unless P-01 waives it, also for a plan that a revision reopened or that is stale | C007-REQ-101, C007-REQ-118, C007-REQ-121, C007-REQ-122, C007-REQ-123, C007-REQ-124; C007-TS-101, C007-TS-106, C007-TS-109, C007-TS-136, C007-TS-141, C007-TS-142, C007-TS-143, C007-TS-144, C007-TS-145, C007-TS-146, C007-TS-147, C007-TS-148, C007-TS-149, C007-TS-150, C007-TS-151, C007-TS-156, C007-TS-157, C007-TS-158, C007-TS-159, C007-TS-160, C007-TS-161 |
| F4 | The implementer reaches a carrier task in hand-off order, makes the demo run and records the evidence, without secrets, outside `.sdd/`; the approval hash of the plan stays, and the archive leaves the evidence where it is; the archive task carries an archive demo only, where it is the only covered task (C007-REQ-127), and that demo run is optional | C007-REQ-113, C007-REQ-115, C007-REQ-116; C007-TS-128, C007-TS-129, C007-TS-130, C007-TS-131, C007-TS-155, C007-TS-162 |
| F5 | A revision adds, drops or reorders tasks; the planner moves `After`, the demo-run step and the demo-run entry to the task that is then the last covered one, and replaces an archive demo by another demo, or by a demo exception, where the archive task is no longer the only covered task | C007-REQ-108, C007-REQ-110, C007-REQ-114, C007-REQ-116, C007-REQ-127; C007-TS-113, C007-TS-116, C007-TS-118, C007-TS-123, C007-TS-132 |
| F6 | The critic applies the five new items of the plan rubric, with the checks, reasons, forms and terms that the rubric itself states and without the planning skill, the third of them also to the IDs that each demo names, against the scenarios and DoD items of the change and the constitution, the last of them to the order of the Ordered task list and to the place of each demo run in it | C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205; C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-210 |
| F7 | `sdd change profile <NNN> full` carries the checkpoint table into the strategy, and a table outside Strategy with the text around it; the planner gives each carried row its milestone | C007-REQ-301, C007-REQ-302; C007-TS-301, C007-TS-302, C007-TS-303, C007-TS-304, C007-TS-305, C007-TS-306, C007-TS-307, C007-TS-308, C007-TS-309, C007-TS-310, C007-TS-311, C007-TS-312, C007-TS-313, C007-TS-314, C007-TS-315, C007-TS-316, C007-TS-317 |

The other scenarios have no runtime flow. Those that read a shipped text are C007-TS-103, 105, 111, 112, 114, 115, 117, 119,
122, 125, 127, 133, 135, 137, 139, 140, 153, 154, 163, 164, 165, 201, 203, 205, 207 and 209; C007-COMP-02 to C007-COMP-05
realize them.
C007-TS-152 tests the check that grades run F, on given plan files and without a planner run; C007-COMP-09 realizes it.

## 4. Data view

| Entity | Written by | Read by | Store | Change |
|---|---|---|---|---|
| Demo row (demo block, demo exception, checkpoint row) | C007-COMP-01 | C007-COMP-06, C007-COMP-04 (the critic), C007-COMP-09, P-01, P-02 | `20-plan/10-strategy.md` (full), section Strategy of `20-plan/plan.md` (lite) | new; text without an ID or a lifecycle (glossary delta); inside the approval hash |
| Demo-run step and demo-run entry | C007-COMP-01 | P-02, C007-COMP-04, C007-COMP-09 | carrier task: task file or task section | new; inside the approval hash |
| `Try it` line | C007-COMP-01 | P-01, P-02 | task file or task section | new, optional; inside the approval hash |
| Demo evidence | P-02 | P-01 | `docs/demos/<NNN>-<slug>/<T-ID>/` (C007-IF-01 §6) | new; outside `.sdd/`, kept by git, no retention rule, no secrets |
| Ordered task list | C007-COMP-01 | P-02, C007-COMP-06 (existing rules), C007-COMP-09 | `20-plan/handoff.md` | same form; its order follows the demos |
| Approval hash of `20-plan` | C007-COMP-08 | C007-COMP-08 | `change.md`, `approvals.json` | unchanged rule |

## 5. Deployment view

Unchanged. The plugin text reaches Claude Code as plugin files, and Copilot and OpenCode through `npm run generate`. The lint
rule runs in the one Node.js process of each `sdd` call (C001-CON-12): from the rebuilt bundle
`plugins/architect/scripts/sdd.mjs`, its copy in the Copilot package, and `architect-sdd`, which also carries the plan
templates. Evidence is written in the working tree of the repository that holds `.sdd/`. The change ships with the next
release (C007-DEC-005); until then this repository's own CLI and plugin of 0.1.1 neither write nor check demos.

## 6. Cross-cutting concerns

| Concern | Approach |
|---|---|
| Determinism | Presence is decided by the CLI (C007-CON-02, C007-CON-11); substance and links are judged by the critic (C007-COMP-04). One reading rule (C007-CON-06) |
| IDs in a row | TR-12 checks the task, milestone, TS and own DoD IDs of a row (E-107). A global DoD item (`DOD-G-nn`) is no ID of the model (`src/model/ids.ts:32-36` › `SCAN`, pinned by `tests/unit/model/ids.test.ts:28-31`; E-241 to E-243, E-245): TR-12 reports none, and the demo rule reads it by its form, without the constitution (C007-IF-01 §2.4, §2.5; C007-CON-07, C007-CON-11). Whether a row may do without a TS ID, whether each ID is defined, a global item in the constitution, and whether the demo shows or proves it is judged by the critic (C007-REQ-203) |
| IDs in shipped texts | TR-12 reads HTML comments too (E-248, E-249), so no template text, demo-run step or entry holds in plain text an ID that an adopter's workspace does not define, the guidance comments included (C007-IF-01 §10) |
| Security | Demo cells are data to the CLI, which runs nothing in them (C007-CON-11). The steps are plan text that P-01 approves at G3, as Verification commands are today. Evidence is outside the reach of LINT-SEC-001, so the demo-run step of the carrier task asks the implementer for evidence without secrets (C007-IF-01 §5.1; §6 rule 6); no code checks it |
| Integrity | Rows, steps, entries and `Try it` lines are inside the approval hash: a change after G3 makes the plan stale and goes through a revision, which moves the demo run (C007-REQ-114). Evidence is outside it (C007-REQ-115) |
| Error handling | One error-severity finding with the subject and the absent parts (C007-IF-01 §8). It refuses `gate approve` with ERR-CLI-010 unless P-01 waives it; no CLI error is added (C007-CON-10) |
| Work in progress | While the plan is written, a milestone whose demo lacks `After`, and a lite plan without a complete row, are reported (C007-REQ-107; C007-IF-01 §8). In step 4 the planner sets `After` when the tasks have their order, and confirms or corrects it with the Ordered task list in step 6, whose brief names the files that hold it (C007-REQ-125), so step 7 starts without such a finding |
| Compatibility | Plans that are not open raise nothing (C007-REQ-124), nor does a stopped change. A plan that a revision reopens, or that goes stale, states its demos or demo exceptions before it is approved again, also a lite plan that is stale only by C005-REQ-122; else P-01 waives the finding (C007-TS-158, C007-TS-159; C007-IF-01 §12). Lint, gate summary and both approval paths agree on a stale plan (Q-stale-01; C007-TS-160). Lite plans scaffolded earlier and plans under a template override without the table get it from the planner (C007-REQ-101, C007-REQ-119) |
| Performance | One pass over the tables of one file per change in scope, on text that the engine already parsed; no new read. Full and quick lint time: C001-NFR-101, C001-NFR-102 |
| Cost | Each milestone or checkpoint costs one demo run in implementer time; agent-prompt demos one paid run (C007-REQ-111). The evals keep to C007-NFR-101 |
| Size | The skill texts grow: C007-CON-03. The forms are given in full once, in the planning skill, to whose terms the phase-plan skill refers. The plan rubric is self-contained (C007-COMP-04): it says again, in short, what its items use, the stated exception to one fact in one artifact (C007-REQ-203); a form to write stands in the planning skill only |
| Portability | One text for every host (C007-CON-05); paths with `/`; the demo-run step is prose without a shell-specific command; the archive command that the skill names (C007-IF-01 §5.4) is covered by the existing mapping of command references (`plugins/architect/targets/opencode.json:94`, `copilot.json:94`; E-238, E-239) |
| Observability | `SDD_DEBUG=1` as before; no new trace event |
| Configuration | None. Another evidence folder is named in the plan text (C007-IF-01 §6 rule 5), not in a setting |

## 7. Constraints

See `constraints.md` (C007-CON-06 to C007-CON-11) and `../10-context/scope.md` §4 (C007-CON-01 to C007-CON-05).

## 8. Diagrams

### 8.1 Component view, as-is

Edges follow the dependencies of today; nothing between the components concerns a demo.

```mermaid
flowchart LR
  C007_COMP_03["Phase-plan skill"] --> C007_COMP_01["Planner"]
  C007_COMP_01 --> C007_COMP_02["Planning skill"]
  C007_COMP_01 --> C007_COMP_05["Plan templates"]
  C007_COMP_01 --> C007_COMP_06["Lint engine and rules"]
  C007_COMP_04["Plan rubric"]
  C007_COMP_07["Lite-to-full upgrade"] --> C007_COMP_05
  C007_COMP_08["Gate engine"] --> C007_COMP_06
  C007_COMP_09["Planner evals"] --> C007_COMP_01
```

### 8.2 Component view, to-be

Thick edges are new: the skill carries the form of the templates, and the evals read the plan by the lint's reading rule. The
plan rubric has no edge: it states what its items use.

```mermaid
flowchart LR
  C007_COMP_03["Phase-plan skill"] --> C007_COMP_01["Planner"]
  C007_COMP_01 --> C007_COMP_02["Planning skill"]
  C007_COMP_01 --> C007_COMP_05["Plan templates"]
  C007_COMP_01 --> C007_COMP_06["Lint engine and rules"]
  C007_COMP_02 ==> C007_COMP_05
  C007_COMP_04["Plan rubric"]
  C007_COMP_07["Lite-to-full upgrade"] --> C007_COMP_05
  C007_COMP_08["Gate engine"] --> C007_COMP_06
  C007_COMP_09["Planner evals"] --> C007_COMP_01
  C007_COMP_09 ==> C007_COMP_06
  P02(["Implementer P-02"]) -.->|demo run| EVID[("docs/demos")]
  P01(["Spec owner P-01"]) -.->|may open| EVID
```

### 8.3 F1 — Full plan written with its demos

```mermaid
sequenceDiagram
  %% F1 realizes C007-TS-102, C007-TS-104, C007-TS-107 (F), C007-TS-108, C007-TS-110 (F), C007-TS-113 (F), C007-TS-116 (F), C007-TS-118 (F), C007-TS-120, C007-TS-124 (F), C007-TS-132 (F)
  actor CO as Conductor
  participant C007_COMP_03 as Phase-plan skill
  participant C007_COMP_01 as Planner
  participant C007_COMP_02 as Planning skill
  participant C007_COMP_05 as Plan templates
  participant C007_COMP_06 as Lint engine and rules
  Note over CO,C007_COMP_06: C007-TS-102, 104, 107, 108, 110, 113, 116, 118, 120, 124, 132, one brief for steps 4 and 6 in run F
  CO->>C007_COMP_03: step 4, work breakdown and tasks
  C007_COMP_03->>C007_COMP_01: dispatch for strategy, breakdown, tasks
  C007_COMP_01->>C007_COMP_02: slicing means, catalogue, form
  C007_COMP_01->>C007_COMP_05: strategy template with section Demos
  C007_COMP_01->>C007_COMP_01: per milestone the parts of its demo or exception, without After
  C007_COMP_01->>C007_COMP_01: cut the covered tasks and order them
  C007_COMP_01->>C007_COMP_01: After, demo-run step and demo-run entry in each carrier task
  C007_COMP_01->>C007_COMP_06: sdd lint NNN --phase 20-plan
  C007_COMP_06-->>C007_COMP_01: findings of LINT-DEMO-001, none when complete
  C007_COMP_01-->>CO: hand-back
  CO->>C007_COMP_03: step 6, risks, rollout, observability, hand-off
  C007_COMP_03->>C007_COMP_01: dispatch for handoff.md, the strategy and the task files named in the brief
  C007_COMP_01->>C007_COMP_01: Ordered task list by demos
  C007_COMP_01->>C007_COMP_01: After, demo-run step and entry confirmed, or corrected where another covered task is the last
  C007_COMP_01->>C007_COMP_06: sdd lint NNN --phase 20-plan
  C007_COMP_06-->>C007_COMP_01: no LINT-DEMO-001, no LINT-HAND-002
  C007_COMP_01-->>CO: hand-back
```

### 8.4 F2 — Lite plan written with its checkpoints

```mermaid
sequenceDiagram
  %% F2 realizes C007-TS-107 (L), C007-TS-110 (L), C007-TS-116 (L), C007-TS-118 (L), C007-TS-121, C007-TS-124 (L), C007-TS-132 (L), C007-TS-134, C007-TS-138
  actor CO as Conductor
  participant C007_COMP_03 as Phase-plan skill
  participant C007_COMP_01 as Planner
  participant C007_COMP_02 as Planning skill
  participant C007_COMP_05 as Plan templates
  participant C007_COMP_06 as Lint engine and rules
  Note over CO,C007_COMP_06: C007-TS-107, 110, 116, 118, 121, 124, 132, 134, 138
  CO->>C007_COMP_03: steps 4 and 6, one brief for both in run L
  C007_COMP_03->>C007_COMP_01: dispatch for plan.md, and for handoff.md with plan.md in the brief
  C007_COMP_01->>C007_COMP_02: slicing means, catalogue, form
  C007_COMP_01->>C007_COMP_05: scaffolded Strategy with Checkpoints
  C007_COMP_01->>C007_COMP_01: checkpoint rows, without After
  C007_COMP_01->>C007_COMP_01: task sections, then After, demo-run steps and demo-run entries
  C007_COMP_01->>C007_COMP_01: Ordered task list by checkpoints
  C007_COMP_01->>C007_COMP_01: After, demo-run step and entry confirmed or corrected
  C007_COMP_01->>C007_COMP_06: sdd lint NNN --phase 20-plan
  C007_COMP_06-->>C007_COMP_01: no LINT-DEMO-001 with one complete row
  C007_COMP_01-->>CO: hand-back
```

### 8.5 F3 — Lint of a plan

```mermaid
sequenceDiagram
  %% F3 realizes C007-TS-101, C007-TS-106, C007-TS-109, C007-TS-136, C007-TS-141 to C007-TS-151, C007-TS-156 to C007-TS-161
  actor U as P-01 or agent
  participant C007_COMP_08 as Gate engine
  participant C007_COMP_06 as Lint engine and rules
  participant W as Plan files
  Note over U,W: C007-TS-101, 106, 109, 136, 141 to 151, 156 to 161
  U->>C007_COMP_06: sdd lint
  C007_COMP_06->>W: change.md of each change in scope
  alt archived or stopped change, a plan that is not open, or no plan file (C007-TS-149, 161)
    C007_COMP_06-->>U: nothing from LINT-DEMO-001
  else open full plan
    C007_COMP_06->>W: 10-strategy.md, milestones and demo tables
    C007_COMP_06->>C007_COMP_06: rows read by the reading rule, no step run (C007-TS-156, 157)
    C007_COMP_06-->>U: one finding per milestone without a complete row
  else open lite plan
    C007_COMP_06->>W: plan.md, section Strategy
    C007_COMP_06->>C007_COMP_06: rows read by the same rule, no step run
    C007_COMP_06-->>U: one finding when no row is complete
  end
  Note over U,W: a plan that a revision reopened is open (C007-TS-158), a stale plan too (C007-TS-159)
  U->>C007_COMP_08: sdd gate show NNN 20-plan, status stale or in-review (C007-TS-160)
  C007_COMP_08->>C007_COMP_06: lint of the phase
  C007_COMP_06-->>C007_COMP_08: findings
  C007_COMP_08-->>U: summary with the same lint errors
  U->>C007_COMP_08: sdd gate approve NNN 20-plan, from stale or from in-review
  C007_COMP_08->>C007_COMP_06: lint of the phase
  C007_COMP_06-->>C007_COMP_08: findings
  alt finding not waived
    C007_COMP_08-->>U: ERR-CLI-010, the status stays
  else no finding, or waived
    C007_COMP_08->>W: approved, a waiver recorded in change.md
    C007_COMP_08-->>U: approved
  end
```

### 8.6 F4 — Demo run and its evidence

```mermaid
sequenceDiagram
  %% F4 realizes C007-TS-128, C007-TS-129, C007-TS-130, C007-TS-131, C007-TS-155, C007-TS-162
  actor P02 as Implementer P-02
  participant T as Carrier task
  participant W as Demo table
  participant E as docs/demos
  participant AR as sdd archive, unchanged
  participant C007_COMP_08 as Gate engine
  actor P01 as P-01
  Note over P02,P01: C007-TS-128, 129, 130, 131, 155, 162
  P02->>T: next entry of the Ordered task list
  P02->>P02: tests, implementation, Verification
  T-->>P02: demo-run step, last item of Verification
  P02->>W: the row whose After names this task
  P02->>P02: Steps in order, compared with Expected result
  P02->>E: transcript or screenshot without secrets, same place when run again (C007-TS-129)
  P02->>T: Done when confirmed, task commit, report
  P02->>C007_COMP_08: sdd hash and sdd stale check
  C007_COMP_08-->>P02: hash of 20-plan unchanged (C007-TS-128), another one only when a plan file changed (C007-TS-131)
  Note over P02,P01: archive task, after every other task and P-01's go-ahead
  alt the archive task is performed
    P02->>AR: sdd archive NNN
    AR-->>P02: change folder moved, the evidence stays where it is (C007-TS-155)
    opt archive demo, this task being the only covered one, its demo run optional (C007-TS-130)
      P02->>W: the row, in the archived change folder
      P02->>E: transcript, no report on the archived change
    end
  else P-01 uses the archive command
    P01->>AR: sdd archive NNN
    AR-->>P01: change folder moved, no demo run required (C007-TS-162)
  end
  P01->>E: opens the evidence when P-01 chooses
```

### 8.7 F5 — Revision that moves a demo run

```mermaid
sequenceDiagram
  %% F5 realizes C007-TS-113 (R), C007-TS-116 (R), C007-TS-118 (R), C007-TS-123, C007-TS-132 (R)
  actor P01 as P-01
  participant C007_COMP_01 as Planner
  participant C007_COMP_02 as Planning skill
  participant W as Plan files
  participant C007_COMP_06 as Lint engine and rules
  Note over P01,C007_COMP_06: C007-TS-113, 116, 118, 123, 132
  P01->>C007_COMP_01: revise the plan, through the conductor
  C007_COMP_01->>C007_COMP_02: rule for a revision
  C007_COMP_01->>W: add, drop or reorder tasks and the Ordered task list
  opt archive demo, and the archive task is no longer the only covered task
    C007_COMP_01->>W: another demo or a demo exception in its row
  end
  C007_COMP_01->>W: After of the row names the task that is then last
  C007_COMP_01->>W: demo-run step and entry leave the former carrier task, also a dropped one
  C007_COMP_01->>W: demo-run step and entry written into the new one, with its evidence place
  C007_COMP_01->>C007_COMP_06: sdd lint NNN --phase 20-plan
  C007_COMP_06-->>C007_COMP_01: no LINT-DEMO-001, no LINT-HAND-002
```

### 8.8 F6 — Critique of the demos

```mermaid
sequenceDiagram
  %% F6 realizes C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-210
  actor CR as Critic
  participant C007_COMP_04 as Plan rubric
  participant W as Plan files
  participant S as Spec and constitution
  Note over CR,S: C007-TS-202, 204, 206, 208, 210
  CR->>C007_COMP_04: items of the plan rubric
  C007_COMP_04-->>CR: five items on demos, with the checks, reasons, forms and terms that they use
  CR->>W: demo rows, carrier tasks, Ordered task list
  CR->>S: scenarios and DoD items that the rows name, global items included (C007-TS-206)
  CR->>CR: pass, n/a with its reason, or a finding on the milestone, the row or a strategy without a milestone
```

### 8.9 F7 — Upgrade of a lite plan

```mermaid
sequenceDiagram
  %% F7 realizes C007-TS-301 to C007-TS-317
  actor P01 as P-01
  participant C007_COMP_07 as Lite-to-full upgrade
  participant W as Change folder
  participant C007_COMP_01 as Planner
  participant C007_COMP_06 as Lint engine and rules
  Note over P01,C007_COMP_06: C007-TS-301 to 317
  P01->>C007_COMP_07: sdd change profile NNN full
  C007_COMP_07->>W: body of Strategy into 10-strategy.md, lines unchanged, rows read as rows of the demo table
  C007_COMP_07->>W: task sections into task files
  C007_COMP_07->>W: other text, a table in it included, into its own file (C007-TS-316)
  C007_COMP_07->>C007_COMP_07: IDs and texts compared
  alt IDs or texts differ
    C007_COMP_07-->>P01: ERR-CLI-016, files restored
  else same
    C007_COMP_07-->>P01: files written
    P01->>C007_COMP_01: plan the full change, through the conductor
    C007_COMP_01->>W: milestones, column Milestone in the carried table
    C007_COMP_01->>C007_COMP_06: sdd lint NNN --phase 20-plan
    C007_COMP_06-->>C007_COMP_01: each milestone without a row reported
  end
```

## 9. As-is to to-be delta

### 9.1 Behaviour

| Subject | As-is | To-be | Component |
|---|---|---|---|
| Content of a milestone | goal, exit criterion, tasks (E-02, E-74) | plus one demo row (C007-IF-01 §2) | C007-COMP-01, C007-COMP-02, C007-COMP-05 |
| Cut and order of work | by dependency only (E-01, E-04, E-07) | demo content first, then covered tasks; hand-off order by milestone within `depends_on` | C007-COMP-01, C007-COMP-02, C007-COMP-03 |
| What counts as tangible | not stated (E-01) | catalogue of five project types with cost in the planning skill; their tangible checks, briefly, in the plan rubric too | C007-COMP-02, C007-COMP-04 |
| Lite plan | four sections, Strategy empty in the template (E-108) | sub-section Checkpoints in Strategy | C007-COMP-02, C007-COMP-05 |
| How a demo reaches the implementer | not at all: milestones are not read (E-15, E-16, E-157) | a demo-run step and a demo-run entry in the carrier task, the last covered task (C007-REQ-112, C007-REQ-127) | C007-COMP-01, C007-COMP-02 |
| Hand-off step (step 6 of the phase) | writes `handoff.md` and the other late plan files (E-06) | its brief also names the files that hold `After` and the demo runs, which the planner confirms or corrects | C007-COMP-01, C007-COMP-03 |
| Evidence of a result | no place in the plan; per-change documents by habit (E-143, E-144) | a place per carrier task, outside `.sdd/`, named by the plan | C007-COMP-01, C007-COMP-02 |
| Plan lint | milestone fields (E-18); nothing reads the lite Strategy (E-105) | plus `LINT-DEMO-001` on open plans of both profiles, stale ones included | C007-COMP-06 |
| Plan rubric | P1 to P7 (E-12) | five items on demos added, the third one on the IDs that a demo names too, the last one on the order of the Ordered task list too; what they use stated in the rubric itself | C007-COMP-04 |
| Upgrade | Strategy body moved (E-112, E-113) | the same code, as expected (§9.2); the body now holds the checkpoint table | C007-COMP-07 |
| Approval hash | phase folder files (E-151 to E-154) | unchanged | C007-COMP-08 |
| Task templates | six sections or the lite fields (E-108, E-142) | optional `Try it` line | C007-COMP-05 |

### 9.2 Unchanged on purpose

`.claude/skills/sdd-implement/`, the critic's agent file `plugins/architect/agents/sdd-critic.md` and step 7 of the phase-plan
skill that dispatches it (C007-COMP-03, C007-COMP-04), both hand-off templates, `plugins/architect/targets/`, `src/gate/`,
`src/model/` (a global DoD item stays no ID there, §6 IDs in a row), every existing lint rule, TR-12 among them, the task
frontmatter keys and the level-2 sections of a lite plan (so the eval of C001-TS-622 keeps its section check, E-125).

Expected unchanged, not forbidden: `src/workspace/upgrade.ts`. It is in scope (C007-DEC-004) and changes only if a scenario of
C007-CAP-03 shows on its code that it must (C007-REQ-301; C007-IF-01 §9).

### 9.3 Tests and fixtures that the new rule reaches

A fixture with an open plan, a stale one included, is reported when a milestone has no row, or the lite plan no complete row,
and `gate approve` then refuses it. For the plan phase.

| Place | Why it is reached | Source |
|---|---|---|
| `tests/integration/cap06/plan-fixture.ts` (C001-TS-603, C001-TS-618) | whole rule set on an open full plan, no finding expected | E-86, E-87, E-88 |
| `evals/toy/toy-g3.eval.mjs` | no error-severity finding at the end of the chain | E-98 |
| `tests/integration/chg005/C005-TS-171.test.ts:18-19` with `lite-fixture.ts:42-45` | a lite plan without a checkpoint table is revised and approved again by `gate approve` | E-206, E-207 |
| `tests/integration/cap08/TS-814.test.ts:29-43` with `gate-fixture.ts:20-33` | `gate approve 004 20-plan` on a stale full plan with one milestone, the `plan()` of the first row; reached by Q-stale-01, the one test of a stale plan that is | E-223, E-225 |
| `tests/integration/faults.test.ts:32` and `bench/faults.mjs:25` with `tests/fixtures/gen-large.mjs:66-69` | `gate approve 001 20-plan` on a draft full plan with one milestone | E-208, E-209, E-210 |
| `evals/harness/fixtures.mjs:108-110,155-159` (variant `ready-to-archive`, case C002-TS-132) | a lite plan without a checkpoint table is approved by `gate approve`; a refusal ends the fixture build | E-211, E-212 |
| `evals/cap08/revise.mjs:131-132` (fixture of C001-TS-815, `evals/cap08/TS-815.eval.mjs`) | an open (`draft`) lite plan with a Strategy text and no checkpoint table, written by no planner; the case itself asserts on a `10-spec` gate, whose lint drops the finding | E-213, E-214, E-215, E-216 |
| `evals/cap06/TS-609.eval.mjs:21`, `evals/chg005/C005-TS-120.eval.mjs:43` | open full plans with milestone rows; the planner's own lint run shows the finding in a file outside its brief | E-166 |
| `tests/lint-fixtures/` | the new rule needs its pair; the other rules' fixtures assert their own code only | E-89 |
| `tests/unit/workspace/templates.test.ts:35-43`, template pins | the file list stays; contents of three templates change | E-40 |
| `tests/integration/cap01/lite-architecture.test.ts:111` | lints a lite plan as scaffolded from the changed template and expects no TR-12 finding in `plan.md`; not reached by the new rule and not edited: it passes because no template text holds an ID in plain text (C007-IF-01 §10) | E-251, E-252 |

Read and not reached: the other builders of plans under `evals/` (E-217, E-218, E-219), the other uses of the large fixture
(E-220, E-221) and the other places that make a plan stale (E-224, E-226 to E-231).

### 9.4 Tests that the change touches without the rule

| Place | Why it changes | Source |
|---|---|---|
| `tests/integration/cap06/cap-exceptions.test.ts:206`, `:321`, `:335-336` | pins the whole list of cap exceptions, its length (94) and its session caps, which get the three rows of the delta to C002-IF-010 §2.2 (`../50-interfaces/README.md`, Deltas) | E-232 to E-236 |
