---
id: "C007-SPEC-GLOSSARY"
artifact: spec/glossary-delta
change: "CHG-007"
phase: 10-spec
status: draft
---
# C007 — Glossary delta

This change has no domain model and no state machine. A demo block, a demo exception and a checkpoint row are text parts
of a plan artifact: they have no ID, no stored state and no lifecycle of their own. Their parts are stated in the
requirements named below, and their syntax in C007-IF-01.

## 1. Domain terms
| Term | Definition |
|---|---|
| Tangible check | A check whose result a person sees, calls or runs (Q-testable-01); the catalogue per project type: C007-REQ-111 |
| Project type | What the work of a milestone or checkpoint row produces: UI, API or backend, CLI, library, or agent prompts (C007-DEC-003) |
| Demo | A tangible check of the result that a milestone of a full plan, or a checkpoint row of a lite plan, delivers; an automated test report can be one but is not the main point (Q-testable-01; C007-DEC-002) |
| Demo table | The table of a plan, in the form of C007-IF-01 §2, that holds its demo blocks and demo exceptions, one row each; in a lite plan it is the checkpoint table. Where the lint finds it: C007-IF-01 §2.4 |
| Demo block | One row of the demo table of a full plan that states a demo, the demo of the milestone that it names (C007-DEC-002); parts: C007-REQ-102. A row that the upgrade carried into a full plan is a demo block too and names no milestone until the planner gives it one (C007-REQ-301; C007-IF-01 §9) |
| Demo exception | What a milestone or a checkpoint row states instead of a demo (C007-DEC-003), one row of the demo table; parts: C007-REQ-109 and, with the reason `foundation`, C007-REQ-110 |
| Listed reason | A reason on the closed list of C007-REQ-109 (Q-reasons-01) |
| Smallest check | The check that runs at the end of a foundation milestone or checkpoint row, which has a demo exception and so no demo (C007-DEC-003); parts: C007-REQ-110 |
| Checkpoint table, checkpoint row | The demo table of a lite `20-plan/plan.md`, which takes the place of the milestone demos of a full plan, and one row of it (Q-lite-01; C007-REQ-119); parts of a row: C007-REQ-120; its place: C007-IF-01 §2.3 |
| DoD ID, global DoD item | The ID of an item of a Definition of Done (DoD) that holds for the change, of one of two kinds: an item of the change's own DoD (`10-spec/70-dod.md`; lite: `10-spec/dod.md`), such as `C004-DOD-006` (Q-reldemo-01), or a global DoD item (in short, global item), an item of the constitution's Global DoD, such as `DOD-G-06` (the conductor's reading of Q-reldemo-01, not P-01's words: assumption in C007-REQ-102). How the lint reads both: C007-IF-01 §2.4, rule 6 |
| Complete (demo block, demo exception, checkpoint row) | Present in all its parts, as the lint reads them. A demo block is complete when none of its four parts is empty, its `After` holds a task ID and its `Scenarios` holds a TS ID or a DoD ID of either kind, one being enough (C007-IF-01 §2.1). A demo exception is complete when its `Reason` is a listed reason and its `Why` is not empty. A checkpoint row is complete when its parts are those of a complete demo block or of a complete demo exception. Completeness says nothing about the quality of a text or about its links (C007-CON-02) |
| Covered tasks | Full plan: the tasks in the Tasks cell of a milestone that are not dropped. Lite plan: the tasks that are not dropped and whose results the `Steps` of a checkpoint row use |
| Last covered task | Of the covered tasks of a milestone or checkpoint row, the one that C007-REQ-112 has `After` name: the last in the Ordered task list section of `handoff.md`, the archive task left out unless it is the only covered task and the demo is an archive demo |
| Archive demo | A demo whose `Expected result` shows the archive itself, what `sdd archive` writes or prints when it archives the change; the output of `sdd archive --dry-run` is none. Only a milestone or checkpoint row whose only covered task is the archive task may state one (C007-REQ-127), and it is the only demo that an archive task carries (Q-archive-01; C007-REQ-112). Such a milestone or row is a close, so its `Scenarios` may hold DoD IDs alone, for example that of a global DoD item on the archive (C007-IF-01 §5.4) |
| Release or close milestone | A milestone of a full plan, or a checkpoint row of a lite plan, whose covered tasks publish, prove or archive the change and add no behaviour that a scenario of the change describes (Q-reasons-01, Q-reldemo-01). The `Scenarios` of its demo hold TS IDs, DoD IDs of either kind, or a mix of them (C007-REQ-102) |
| Feature milestone | Every other milestone of a full plan, and every other checkpoint row of a lite plan (Q-reldemo-01). The `Scenarios` of its demo hold one or more TS IDs and may hold DoD IDs of either kind beside them (C007-REQ-102) |
| Demo run | Performing the `Steps` of a demo block, of a checkpoint row or of a smallest check and comparing what they give with the `Expected result` |
| Carrier task | The task that the `After` of a demo block, of a checkpoint row or of a smallest check names; it carries the demo run (Q-demorun-01; C007-REQ-112, C007-REQ-113) |
| Demo-run step, demo-run entry | The item of a carrier task's Verification that makes the demo run, and the item of its Done when that the demo run gave its `Expected result` (C007-REQ-113); forms: C007-IF-01 §5.1 and §5.2 (Done-when entry) |
| Demo evidence | The transcript or the screenshot of a demo run (C007-DEC-002) |
| Evidence place | Where demo evidence is recorded, named by the plan (C007-REQ-116); stated in C007-IF-01 §6 within C007-REQ-115 |
| Token demo | A demo whose `Expected result` would be the same without the covered tasks, such as the print of a version that they do not change (ideation §9). A release or close milestone that shows a version which its covered tasks change is no token demo (Q-reldemo-01) |
| Self-contained (plan rubric) | Said of the plan rubric when its section states, briefly and in its own words, the checks and the meanings that C007-REQ-201 to C007-REQ-205 name, and refers to no other text for them, neither to the planning skill nor to this glossary (reason: C007-REQ-203) |
| Entry-point demo | A demo whose `Steps` perform the entry point that the spec of the change names, with the input of one of the scenarios in its `Scenarios`; a call that prints only a help text, a usage text or a version is none (C007-NFR-601) |
| Thinnest end-to-end path | The smallest part of a change that runs from its entry point to a result that a user can see, call or run, stand-ins included; a walking skeleton where the project allows it (ideation §4.1 G-2; C007-R-001, part A) |
| Vertical slice | Work that goes through every layer that one result needs, so that the result can be seen, called or run when the work is done; the opposite of work on one layer (C007-R-001, part A) |
| Stand-in | Dummy data, a console or an API call in place of a UI, or another substitute that lets a path run before a part of it is built (ideation §8; C007-R-001, part C) |
| `Try it` line | An optional line of a task with a tangible check of that task's own result (C007-DEC-002) |
| Open plan | The plan of a change that is neither stopped nor archived and whose `20-plan` phase is `draft`, `in-review`, `in-revision` (the statuses of C005-REQ-108; Q-legacy-01) or `stale` (Q-stale-01). A plan that is `not-started` or `approved`, and every plan of a stopped or archived change, is not open. For this term a change is stopped when the `status` in its `change.md` is `stopped`, and archived when that `status` is `archived` or its folder is under `.sdd/_archive/`, each alone being enough (C007-IF-01 §8) |

## 2. System names (allowed after `THE` in EARS statements)
| Name | Component |
|---|---|
| planning skill | `plugins/architect/skills/planning/SKILL.md`, the planner's rules |
| phase-plan skill | `plugins/architect/skills/phase-plan/SKILL.md`, the procedure of the planning phase |
| plan rubric | The section "Rubric — plan" of `plugins/architect/skills/critique-rubrics/SKILL.md` |
| plan templates | The templates of phase `20-plan` of both profiles, `plugins/architect/templates/full/20-plan/` and `plugins/architect/templates/lite/20-plan/` |
| strategy template | The plan template `full/20-plan/10-strategy.md` |
| lite plan template | The plan template `lite/20-plan/plan.md` |
