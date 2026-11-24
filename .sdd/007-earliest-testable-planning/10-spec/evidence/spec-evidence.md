---
id: "C007-SPEC-EVID"
artifact: spec/evidence
change: "CHG-007"
phase: 10-spec
status: draft
---
# CHG-007 — Spec evidence (current state at HEAD)

Scope: step 2 of `10-spec` (capabilities and stories): the code facts that the open questions `OQ-1`, `OQ-3`,
`OQ-5` and `OQ-6` of the ideation and the MODIFIED statements of step 3 depend on. Commit: `7bae733` (HEAD). The
ideation survey (`00-ideation/evidence/baseline-survey.md`, E-01 … E-42) read `b897028`; this file continues at E-43.
Facts only: no design is proposed.

Layers: ripwire absent (`ripwire --version` exit 127, command not found), so every entry carries
`ripwire failed: exit 127`. Serena (layer 2) answered `find_referencing_symbols` for `liteMarked` and
`upgradeToFull` (E-44, E-45, E-46). Everything else is Markdown, JSON, test text and TypeScript read with Read, Grep
and Glob (layer 4, matches read to confirm); no syntactic-shape question arose, so ast-grep and LSP were not used.
Read-only `git diff` gave the drift check. No test was run and no source file was edited. Rule names (`TR-06`,
`LINT-HAND-002`) are rule codes, not IDs.

## 1. Delta: survey entries E-01 … E-42 at HEAD

`git diff --stat b897028 HEAD` over `src`, `plugins`, `evals`, `tests`, `scripts`, `docs`, `.claude`, `package.json`
and `CHANGELOG.md` lists CHG-006's work only (E-47, E-48, E-49, E-52). Result: **E-01 … E-42 hold at HEAD with
three qualifications.**

| Survey entry | Status at HEAD | Why | Evidence |
|---|---|---|---|
| E-26 | Claim holds, cited line moved | `src/model/archive-task.ts` was rewritten by CHG-006: the line 4 of the survey is now comment text; `ARCHIVE_TASK_KEY` is at line 7, `ARCHIVE_TASK_FIELD` at line 9, `liteMarked()` at lines 16-27. The lite value rule is stricter: trimmed value, wrappers `*`, `_` and the backtick removed from the outside in. The marker is still optional and still read by LINT-TASK-005 and the archive preconditions | E-43, E-44, E-45 |
| E-25 | Claim holds, one line shifted at the caller | `src/cli/commands.ts` now calls `upgradeToFull(dir, { sddDir: join(ctx.root, ".sdd") })` at line 428; `upgrade.ts` is byte-identical, so `PLAN_MAP` (lines 52-56) and `taskFile()` (lines 75-106) are unchanged | E-46, E-47, E-48 |
| E-25 (nuance, not a drift) | The survey says a new lite task field "is dropped on upgrade unless the map changes". The code keeps it: the lite task block is copied whole into the task file body; only the frontmatter keys come from a fixed list | See section 3 | E-119 |
| E-38 | Count not comparable | The survey counted "57 mentions in 15 files" with its own pattern; at HEAD four new CHG-006 tests and one helper also name `LINT-TASK-005` rows. A grep count of plan-rule codes in `tests/integration` gives 84 matches in 26 files | E-51 |

Everything else cited by E-01 … E-42 is in a file that has no diff since `b897028` (templates, planning,
phase-plan, planner agent, rubric, `src/lint/**`, `src/model/graph.ts`, `src/tracking/**`, `src/trace/**`,
`tests/integration/cap06`, `tests/integration/npm-build`, `tests/unit/lint`, `evals/**`, `.claude/skills/**`,
`docs/milestone-log.md`), except the one skill line in E-49, which no survey entry cites. Line numbers of E-01 … E-25,
E-27 … E-42 were re-read for the files of this specification and match (see the entries of sections 2 to 7). New
facts at HEAD that the survey could not hold: CHG-006 is archived (`.sdd/_archive/` holds changes 001, 002, 005 and
006; active changes are 003, 004 and 007; E-54) and the repository has a new evidence document (E-52).

## 2. OQ-1: what a lint rule can know about the age or state of a plan

**Scope of a lint run.**
- `sdd lint` without a number runs over the changes whose folder is outside `_archive/` and whose `change.md`
  `status` is not `archived` (E-55); with a number it looks first for `.sdd/<NNN>-*`, then for
  `.sdd/_archive/<NNN>-*` (E-56). Archived plans are therefore linted only by an explicit `sdd lint 001`, 002, 005
  or 006 (and by tests that copy them: `workedExample`, E-84).
- Every folder, archived or not, is still read to build the ID definitions that references resolve against; TR-13
  compares only active changes and `_living/` (E-57).

**What a rule can read.**
- `SpecFacts` offers `kind`, `planStarted` and `planStatus` only (E-71). `planStatus` is `phases.20-plan.status` of
  `change.md`; `planStarted` is true when that status is not `not-started`, or, when `change.md` gives none, when
  `20-plan/` holds files (E-58).
- The approval date and hash (`approved_at`, `approved_hash`, `approved_by`) are in `change.md` frontmatter and in
  `approvals.json` (E-73). No lint rule reads either (E-72). The change.md frontmatter is reachable from a rule
  through `graph.files` (E-70), so reading `approved_at` needs no new input, but the type of that value after the
  frontmatter parser (string or date) was not tested here.
- Plan templates carry no `created` or version key: the strategy template has the five keys `id`, `artifact`,
  `change`, `phase`, `status` (E-74). Only the ideation templates have `version` and `created` (E-75). The one
  version stamp inside a plan is the install line of the hand-off, `npm install -g architect-sdd@<version>`,
  rendered from `{{VERSION}}` (E-76); it exists in the hand-offs of the archived changes 005 and 006 and in none of
  001 and 002 (E-77); LINT-HAND-003 checks its shape only, never the version (E-78).

**How rules skip changes.**

| Mechanism | Rules | Evidence |
|---|---|---|
| `planStarted` and the strategy or hand-off file present | LINT-PLAN-001, LINT-HAND-001, LINT-HAND-002 (also LINT-TASK-001, LINT-TASK-004, TR-06, TR-07, TR-11, LINT-TC-001, LINT-RISK-001, LINT-ROLL-001 on the same test) | E-59 |
| Plan status in an open list (`draft`, `in-review`, `in-revision`); `approved`, `stale` and archived plans skipped | LINT-HAND-003 | E-60, E-96 |
| Profile (`full` only) | LINT-OBS-001 | E-62 |
| Kind (`brownfield` adds a field or a check) | LINT-REQ-001 (field `Delta`), LINT-DELTA-001, TR-09 | E-63, E-64 |
| No gate on status at all | LINT-TASK-005 (runs on any status, counts markers) | E-61 |

**Optional keys.** `archive_task` is the precedent: `fullMarked()` returns false when the key is absent (E-81);
LINT-TASK-004 lists 12 required keys without it and never reports an unknown key (E-79, E-80); the lite field
`Archive task` is outside the six required lite fields and `fieldText()` returns null when a field is absent (E-82,
E-83). A plan without the key is never flagged, and only a count above one is a finding (E-61).

**Severity and waivers.**
- Severity is a fixed property of each rule (E-65). Warnings at HEAD: LINT-TASK-002, LINT-TASK-003, TR-10, TR-14,
  TR-15, LINT-EARS-003; info: LINT-WS-002 (E-66).
- Lint has no per-change exemption or waiver: the engine runs every rule in scope and keeps every finding; no file of
  `src/lint/` mentions waivers (E-67).
- The only waiver path is at the gate: `sdd gate approve` refuses on error-severity findings unless the code or an
  ID of the finding is passed with `--waive` (E-68); the waiver is then recorded in `change.md` (`waivers`) and the
  Gate log (E-69). Warnings and infos never block a gate (E-68). CHG-006 used it for TR-06 and TR-08 at G2 (E-73).

**Tests that lint an archived or real plan, and what a presence rule would hit.**

| Place | What it lints | Hit by a new rule that flags plans lacking a demo field? | Evidence |
|---|---|---|---|
| `workedExample(code)` in `tests/integration/cap06/plan-fixture.ts` | copy of archived CHG-001, rules limited to `code` | Only if a test passes the new code; six existing tests pass their own codes (LINT-TASK-004, LINT-TC-001, LINT-RISK-001, LINT-ROLL-001, LINT-HAND-001, LINT-HAND-002) | E-84, E-85 |
| `tests/integration/cap06/TS-603.test.ts:8` and `TS-618.test.ts:21` | `plan()` fixture, all rules, asserts zero findings | **Yes**: a started plan with one five-column milestone row and no hand-off (`draft`) | E-86, E-87, E-88 |
| All other plan tests (`TS-601` … `TS-620`, `C005-TS-122` … `176`, `C006-TS-103/104/107/119`) | fixtures, findings filtered by one code | No | E-51, E-88 |
| `tests/lint-fixtures/<CODE>/{bad,good}` | each fixture workspace; only the rule's own code is asserted | No for other rules' fixtures; the new rule needs its own pair | E-89, E-90 |
| `npm run check` | no step lints this repository's `.sdd/` | No | E-93 |
| Constitution DoD item `DOD-G-03` | "no new error-severity finding from `sdd lint` on this repository's `.sdd/`" | Active changes 003, 004 and 007 have `20-plan: not-started`, so plan rules are silent on them | E-94, E-95 |
| `C005-TS-146` | `sdd lint 001` on an archived fixture; asserts exit 0 or 1 and the path prefix only | No | E-97 |
| `evals/toy/toy-g3.eval.mjs` | `sdd lint <NNN>` at the end of the toy chain: errors are problems | **Yes** for an error-severity rule (a paid chain, about 58 USD notional in 2026-11, E-32) | E-98 |

Rule registration costs: a module, an entry in `RULES`, and a bad and a good fixture (E-89, E-90); every rule module
needs a non-empty `fix` text (E-92); the catalogue check PLG-RULES-001 iterates the codes of CHG-001's `errors.md`,
so a code absent from it is not checked there (E-91).

Precedent for "only while the plan is open": `C005-TS-124` runs LINT-HAND-003 over a workspace with plan status
`draft`, `in-review`, `in-revision` (1 finding each) and `approved`, `stale`, archived (0) (E-96).

## 3. OQ-6: lite `plan.md` for lint, and the lite-to-full mapping

**How lint reads lite `plan.md`.**
- Every Markdown file is parsed to headings, fences, table rows and `- **Name:** value` fields (E-101).
  A level 3 or 4 heading whose text starts with a full ID defines that ID, for any ID type; a task section of
  `plan.md` is therefore a `T` node of form `heading` (E-99).
- `tasks()` builds a lite `TaskInfo` from that node: the fields `Status`, `Depends on`, `Implements`, `Satisfies AC`,
  `Verified by`, `Components`, `Commit`, `Archive task`, read by name, case-insensitively; the section ends at the
  next heading of level 3 or lower (E-100, E-101).
- Required by rule: LINT-TASK-004 needs the six fields `Status`, `Depends on`, `Implements`, `Satisfies AC`,
  `Verified by`, `Estimate` (E-103); LINT-TASK-001 needs non-empty `Targets`, `Verification`, `Done when` (E-104).
  `fieldText()` matches a field only at column 0 and joins indented continuation lines (E-102). An extra field is
  accepted by both rules.
- **Nothing in lint reads the lite Strategy section**: `plan001` reads only `20-plan/10-strategy.md` (E-105), and
  the `M` ID type is defined only by table rows of a file named `10-strategy.md` (E-106). A lite milestone ID in
  text would be an unresolved reference (TR-12, E-107) unless a heading defines it. Lite plans give milestones no
  ID (CHG-005 and CHG-006 say so in their own text, E-110).
- What a rule could read without a parser change: the document of `plan.md` with `sectionByName(doc, "Strategy", 2)`,
  its table rows through `tables()`, its fields and fences (E-101, E-102, E-59); no helper reads a sub-heading of the
  Strategy section today.

**Structure of lite plans today.**
- The lite template has the level-2 sections `Strategy` (empty), `Tasks` (one `###` task section), `Test mapping`,
  `Risks` (E-108); the planning skill describes the same four and the task fields (E-109).
- CHG-005 and CHG-006 wrote the Strategy section with `###` sub-headings `Approach`, `Milestones` (a table with the
  columns Milestone, Goal, Exit criterion (checkable), Tasks; the first cell is "1 — Dogfood base", not an ID) and
  `Work breakdown` (Mermaid) (E-110, E-111).
- The planner eval `TS-622` pins the four level-2 sections and the nine task fields, and no `50-tasks/` folder (E-125).

**How the upgrade to full maps each part (`sdd change profile <NNN> full`).**

| Lite part | Lands in | Evidence |
|---|---|---|
| Section split | on level-2 headings only; each section body is moved verbatim | E-113 |
| `## Strategy` including its `###` sub-headings and any table | `20-plan/10-strategy.md`, appended under the template's frontmatter and title; **the full template's body (Approach, Sequencing rationale, Milestones table) is not applied**; the template supplies frontmatter and `# ` title only | E-112, E-114, E-126 |
| `## Test mapping` | `20-plan/60-test-plan.md` | E-112 |
| `## Risks` | `20-plan/70-risks.md` | E-112 |
| Any other level-2 section (a new `## Checkpoint`, say) | `20-plan/00-index.md` as `## <heading>` plus its body | E-115 |
| Text between `## Tasks` and the first task section | `20-plan/00-index.md` | E-117 |
| Each task section (`### <ID> …` found by the pattern `^### C\d{3}-T-\d+`) | `20-plan/50-tasks/T-<seq>-<slug>.md`: fixed frontmatter keys plus the whole section as body | E-116, E-118, E-119 |
| A non-task `###` heading between two tasks | part of the preceding task's body, because blocks run from one task heading to the next | E-116 |
| Task frontmatter `milestone` | the value of a lite field `Milestone`, else `null`; the lite template has no such field | E-118 |
| Lite `- **Archive task:** true` | stays in the body; **no `archive_task` frontmatter key is written** (nothing in `src/workspace/` names it), so a marked lite task is unmarked after the upgrade | E-120 |
| Verification of the result | the upgrade rolls back if an ID or a `Statement` or `Pattern` text is lost, gained or changed; it does not compare other text | E-121 |

Consequences stated as facts: a checkpoint written under lite `## Strategy` reaches `10-strategy.md` as text; no
code converts a lite checkpoint into a full per-milestone block (E-112, E-114); a lite table whose first cells are
not milestone IDs is skipped by LINT-PLAN-001 after the upgrade (E-59, E-123). The lite header "Exit criterion
(checkable)" is not the key `exit criterion` that LINT-PLAN-001 reads (E-59).

## 4. OQ-5 and OQ-3: hand-off parsing, demo tasks, evidence and the approval hash

**LINT-HAND-001 and LINT-HAND-002.**
- LINT-HAND-001 requires five level-2 sections by name (E-127) and, inside Reporting protocol, the texts `task set`,
  `defect add` and `frontmatter` (E-128). It reads no content of Rules: **an extra Rules line is accepted**.
- LINT-HAND-002 treats as an entry every line of the section Ordered task list that starts a table row or a list
  item (`|`, `-`, `*`, `+`, or `1.`/`1)`), outside fences (E-129). Its first task ID of the line is the task listed
  (E-130). A list item or row with no task ID is skipped, so **a non-task list item is accepted** (E-131). A
  list item that names a task ID is an entry for that task: it then needs the path of the task file on the same
  line (E-133) and counts toward "listed once" and the dependency order (E-134, E-135); a prose line without a list
  marker is never an entry.
- The section extends to the next heading of level 2 or lower, so **a `###` sub-heading inside Ordered task list is
  accepted** and does not end the section (E-132).
- Both hand-off templates are identical: three Rules bullets at lines 13-15, the Reporting protocol block at lines
  21-27 and the table `| # | Task | Title | File |` at lines 35-36 (E-136). The tests pin lines 23 and 26 (full) and
  24 and 25 (lite), so one line added before them, in Rules for example, breaks four test cases (E-137).
- LINT-HAND-003 looks only inside Reporting protocol (E-138).

**TR-06, TR-07 and a demo task.** A demo task is an ordinary task file. TR-07 requires a requirement or AC in
`implements` or `satisfies_ac` and a scenario or test case in `verified_by`; TR-06 requires every requirement heading
to be listed by some non-dropped task (E-139, E-140). A task with `status: dropped` is exempt from both. LINT-TASK-004
checks only the six expected level-2 headings and their order: an extra level-2 heading (a `Try it` section, say) is
accepted (E-141); the task template ends with the two default Done-when boxes (E-142). The value of the `milestone`
key is a reference and must resolve to a defined ID (TR-12, E-122); no rule compares it with the strategy table
(E-23).

**Where evidence lives today.**
- Per-change evidence documents under `docs/`: `docs/chg006-evidence.md` (DoD items, R8 run, baseline lint),
  `docs/release-0.1.1-evidence.md`, `docs/release-0.1.0-evidence.md` (E-52, E-143); the plan and hand-off name that
  file (E-144). `docs/milestone-log.md` records milestone exit-criterion decisions of CHG-001 (E-32 of the survey,
  E-145). Manual runs have run sheets under `docs/runsheets/` (E-146).
- Inside a phase folder: cartographer evidence at `<phase>/evidence/*.md` (`10-spec/evidence/`,
  `20-plan/evidence/impact.md`, E-147).
- In the task: `sdd task set --note` writes one line to `report.notes` (full: frontmatter; lite: `- **Notes:**`); a
  later `--note` replaces it (E-148, E-149).
- The Definition of Done: the `Evidence type` column of the DoD tables draws on a closed list that includes
  `command-output`, `screenshot`, `link` and `test-report` (E-150).

**What is inside and outside the plan's approval hash** (`src/gate/hash.ts`; there is no `src/model/*hash*` file).
- Inside: every file under `20-plan/` except the generated `80-traceability.md` and `85-open-items.md` at the phase
  root, in any subfolder (so `20-plan/evidence/`, `handoff.md`, strategy, task bodies) (E-151); of each file the text
  after the frontmatter, trailing blanks stripped (E-152). For a lite `plan.md`, every line except those at a task
  section's first character that begin with `- **Status:**`, `- **Commit:**`, `- **Notes:**` or
  `- **Completed at:**` (E-153).
- Outside: all frontmatter, which includes a full task file's `status`, `report.*` and any new frontmatter key (E-152);
  `change.md`, `trace.json`, defects and waivers; the other phases' folders (but they stale this one when their hash
  changes) (E-154); `docs/` and everything outside `.sdd/<NNN>-*/<phase>/`. A `sdd task set` run on a full task
  rewrites frontmatter only, so it cannot stale an approved plan (E-155).
- So recording evidence in `docs/`, in `report.notes` or in a full task's frontmatter leaves an approved plan
  approved; writing it into any file under `20-plan/` (including `evidence/`), or into a lite task line other than
  the four report fields, makes the plan stale at the next `stale check` (E-154). The implementer skill says not to
  tick boxes in approved files (E-156). That the lint tolerates a non-phase folder at the change root was not tested.

**The implementer.** `sdd-implement` is unchanged since the survey: it walks the ordered list, and the hand-off
Rules override the skill (E-157).

## 5. Strategy parsing and the `M-<seq>` IDs

- LINT-PLAN-001 loops over **every table** of `10-strategy.md`, and over every row whose first cell contains an
  ID with the type `M`; it reads the cells by lower-cased header name `goal`, `exit criterion` and `tasks`, and
  reports a row that lacks one of them (E-59, E-158). A **column added** is ignored (cells are keyed by header); a
  column renamed to one of those three names, or removed, makes the row a finding. The first column must hold the
  ID (E-158).
- The `M` ID is defined by the table row: first cell is the ID, second cell the title, content hash is the row
  text, only in a file whose path ends with `10-strategy.md` (E-159). A changed cell in a row changes the per-ID
  hash recorded at approval (E-152, E-159).
- A **sub-section per milestone** has two effects. A heading `### C007-M-01 — <title>` (level 3 or 4, text starting
  with the full ID) defines `C007-M-01` a second time as form `heading`, and TR-13 reports the duplicate (E-160,
  E-161). A heading with the short form (`### M-01 — <title>`) or any other text defines nothing, because only a
  full ID counts as a definition (E-162); the short form resolves as a reference to the milestone (E-162).
- A **second table** in `10-strategy.md` whose first cell is a milestone ID defines the ID again (TR-13) and is read
  by LINT-PLAN-001 as a milestone row, so it must carry the three named columns (E-59, E-159, E-161).
- A task's `milestone` frontmatter value is a reference (edge `milestone`); it must resolve (E-122, E-163).
- Existing tables: the full template and CHG-001 and CHG-002 use `ID | Name | Goal | Exit criterion | Tasks` (E-74,
  E-164); the lint fixture and `plan()` use the same five columns (E-88, E-165); the eval fixtures `TS-609` and
  `C005-TS-120` write four columns with the header `Milestone` and the ID in its first cell (E-166).
- IDs of new milestones: `M` has two-digit minimum width for new IDs (E-167); the CHG-001 skill example writes a
  one-digit `C004-M-2`, which parses as a full ID (E-168).

## 6. Evals

- `evals/cap06/planner.mjs` builds a scenario that starts the relay agent `architect:eval-dispatcher` (model
  haiku), which dispatches the **real** `sdd-planner` (agent file with `model: opus`, skills `planning` and
  `sdd-conventions`) with a short brief: change line, step, task, outputs, return contract; the allowed tools are
  Agent, Write, Edit, Bash and `maxTurns` is 30; no `maxBudgetUsd`, so the default 0.50 USD applies (E-169, E-170,
  E-171, E-172).
- `TS-609` feeds a prepared workspace: an approved spec (`specWithRequirements`), 12 task files in 3 milestones, a
  four-column strategy, plan status `draft`, committed; the brief asks for the work breakdown only. It asserts the
  Mermaid graph, subgraph count, edges and a consistent critical path; it never parses the strategy (E-173).
- `TS-622` feeds a lite change with G2 approved and plan `draft`; the brief asks for `plan.md` and `handoff.md`.
  It asserts the four sections, nine task fields, five hand-off headings and no `50-tasks/` folder (E-125, E-174).
- The CHG-005 planner cases (`C005-TS-141` … `143`) use workspaces from `evals/chg005/plan-fixtures.mjs`, a full
  change `002-csv-export` and a lite change `003-coupon-codes`, with the same relay and `maxTurns` 30 (E-175).
- The toy chain `evals/toy/toy-g3.eval.mjs` runs the whole conductor chain (ideation, spec, plan) on the fixture
  `tests/fixtures/fx-brownfield-ts`, title "Warn on zero-total invoices", a lite change; the end state needs `sdd lint`
  without errors (E-98, E-176).
- **Tier and cap are parameters of the runner, not of the planner scenario.** `run.mjs` takes `--tier dev|milestone|release`
  (1, 3 and 10 runs), `--runs`, `--max-total-usd` and `--only` (E-177, E-178). A scenario may set `maxBudgetUsd` and
  `maxTurns`; above 0.50 USD or 30 turns the cap check refuses the run unless a row of the exceptions table in
  `caps.mjs` names it (E-179); CHG-005's planner rows carry a session cap of 1.00 USD (E-180).
- **Measured cost per run** (from the result files, `cost_usd` of the run total, the planner on Opus):

| Scenario | Tier, label, date | Runs | Cost per run (USD) | Evidence |
|---|---|---|---|---|
| `TS-609` | release label, 2026-11-06 | 1 | 0.225 | E-181 |
| `TS-609` | release label, 2026-11-07 | 1 | 0.224 | E-181 |
| `TS-622` | release label, 2026-10-30 | 1 | 0.506 | E-182 |
| `TS-622` | dev tier, 2026-11-18 | 1 | 0.552 | E-182 |
| `C005-TS-142` (planner, lite plan with the archive marker) | milestone tier, 2026-11-18 | 3 | 1.856 in total; 0.6124, 0.5959, 0.6473 | E-183 |
| `C005-TS-141` (planner, full plan: strategy and task files, archive marker) | milestone tier, 2026-11-18 | 3 | 1.807 in total; 0.5559, 0.7073, 0.5437 | E-199 |
| `C005-TS-143` (planner, full plan: strategy and task files, no marker on archive features) | milestone tier, 2026-11-18 | 3 | 2.037 in total; 0.6846, 0.7045, 0.6477 | E-200 |
| `C005-TS-121` (planner, lite plan and rewritten hand-off) | milestone tier, 2026-11-18 | 3 | 1.962 in total; 0.6112, 0.6932, 0.6576 | E-201 |

  The toy chain cost 58.17 USD notional over 16 sessions on one configuration (E-32). A planner eval that produces a
  whole plan costs 0.51 to 0.71 USD per run at HEAD (lowest `TS-622` 0.506, highest `C005-TS-141` 0.7073, twelve
  `C005-TS-1xx` runs between 0.5437 and 0.7073), above the 0.50 USD default cap; that the 2026-11-18 `TS-622`
  run, at 0.552 USD, finished as passed is in its result file (E-182). The full-plan cases nearest to runs F and R of
  C007-CAP-01 are `C005-TS-141` and `C005-TS-143` (E-199, E-200). Corrected in step 7 (critic finding CR-11): this
  paragraph and the row of `C005-TS-142` first read "0.60 to 0.61 per run".
- Routing evals for the planner exist under `plugins/architect/evals/route-planner-01` … `03` (E-42); they run through
  `plugin-eval.mjs`, which takes `--model` and `--max-cost-usd` (default 1) (E-184).

## 7. Archive merge: capability files and delta tags

- `planArchive` reads, for a full change, each folder `10-spec/20-capabilities/CAP-<nn>-<slug>/` that holds
  `requirements.md`, together with its `acceptance.md`; the slug is the folder name without `CAP-<nn>-` (E-185). For a
  lite change it reads `10-spec/spec.md` and takes the slug from the frontmatter `capability`, else from the change
  folder name (E-185). No other capability file (stories, ui-notes) is read.
- The living file is `.sdd/_living/CAP-<slug>.md` (E-186). Two capability folders with the same slug share one file;
  the number `<nn>` plays no part. The living files at HEAD are listed in the Glob of this change (E-187).
- A requirement is a level-3 heading `C<nnn>-REQ-<n> — <title>` of `requirements.md`; its block ends at the next
  heading of level 3 or lower; its `- **Delta:**` line gives the tag; ACs are the level-4 headings
  `C<nnn>-AC-<n>.<m>` of `acceptance.md` that carry its number (E-188, E-189). A missing Delta counts as ADDED only
  for a greenfield change; a brownfield requirement without one is a blocker (E-188, E-192). CHG-007 is brownfield,
  so LINT-REQ-001 also requires the field `Delta` (E-63).
- The tag is the leading capital letters of the Delta text (E-190). `ADDED`: the entry is appended to the living file,
  which is created when absent (`create+add`); a re-run that finds an entry with this change as `Source` skips it
  (E-191). `MODIFIED`, `REMOVED`, `RENAMED` must cite a living requirement ID in the Delta text and that ID must be
  found in `_living/`; otherwise archive refuses (E-192).
- `MODIFIED`: the cited entry is replaced by the new entry and a History row `superseded by <new ID>` is added in the
  same file (E-193). `REMOVED`: the entry is deleted with a History row (E-194). `RENAMED`: title change, in place or
  moved to another capability file (E-195).
- Where the requirements of the planning behaviour live: `_living/CAP-planning.md` holds `C001-REQ-601` (strategy and
  milestones, line 50), `C001-REQ-602` (task file structure, line 67), `C001-REQ-616` (hand-off, line 357),
  `C001-REQ-617` (ordered task list, line 375) and `C001-REQ-618` (lite plan, line 402); its History table has no row
  yet (E-196). A MODIFIED requirement of CHG-007 on one of them, in a capability folder named `CAP-<nn>-planning`,
  merges into that file; a new slug creates a new living file (E-186, E-191).
- Archive also merges `10-spec/40-domain/glossary-delta.md` into `_constitution/glossary.md` (E-197) and requires
  `20-plan` approved, every non-marked task done or dropped, and no open defect (E-198).

## 8. Step 7 additions (critic findings CR-5, CR-11, CR-12, CR-13, CR-20, CR-29 and the answer `Q-stale-01`)

Read at commit `7bae733`. Layers: ripwire absent (exit 127); Serena `find_referencing_symbols` for `fxGate` and
`revised` returned an empty result for these JavaScript modules (no answer, so grep took over); Serena gave the symbol
`tr12` for E-243; E-249 is Serena (the symbol `tr12`, read with Read), every other entry below is grep read by Read and Grep, matches checked by reading. Entries E-199 to
E-253 (E-253: the critic's tools and skills, CR-30): E-199 to E-231 in the paragraphs below, E-232 to E-237 (cap exceptions), E-238 to E-240 (target tables), E-241 to
E-244 (Global DoD IDs) and E-245 to E-252 (leftovers of CR-29 and HTML comments, CR-20) in the paragraphs that follow
them. No test was run.

**Cost of a planner run (CR-11).** Twelve planner runs of four CHG-005 cases lie between 0.5437 and 0.7073 USD per
run (E-183, E-199, E-200, E-201); with the `TS-622` runs (E-182) the whole-plan range is 0.51 to 0.71 USD. The corrected
cost table is in section 6.

**Archive task as carrier (CR-5).** `sdd-implement` takes the archive task out of the loop into close-out and runs its
steps only on an explicit yes; it offers `/architect:archive`, whose apply step runs `sdd archive <NNN>` alone (E-202 to
E-205).

**Places that the new rule reaches (CR-12).** The three rows of architecture §9.3 marked "read" are E-206 to E-212. The
fixture of `C001-TS-815` gives an open lite plan with no checkpoint table: yes (E-213); the case itself asserts on a
G2 presentation whose lint is limited to `10-spec`, which drops a finding under `20-plan/` (E-214 to E-216). Eval
fixtures of role (c) of `70-dod.md`, by reading every builder that writes or scaffolds a plan under `evals/`:

| Builder | Open plan it gives | Role (c) by the DoD wording | Evidence |
|---|---|---|---|
| `evals/harness/fixtures.mjs` `fxGate`, variant `ready-to-archive` (case `C002-TS-132`) | lite `plan.md`, Strategy text without a table, set `in-review`, then `gate approve 002 20-plan` | yes: approves an open plan; the builder aborts on the refusal | E-211, E-212 |
| `evals/cap08/revise.mjs` `revised` (case `C001-TS-815`) | lite `plan.md`, Strategy text without a table, status `draft` | yes: open plan with a written strategy and no planner; not in §9.3 | E-213 to E-216 |
| `evals/cap06/TS-609.eval.mjs` and `evals/chg005/C005-TS-120.eval.mjs` | full strategy with milestone rows, `draft`, brief names another file | yes; already in §9.3 | E-166 |
| `evals/toy/toy-g3.eval.mjs` | plan written during the chain | already in §9.3, paid, not run | E-98 |
| `evals/chg005/plan-fixtures.mjs` `fullAtPlan`, `liteAtPlan` (cases `C005-TS-121`, `141` to `143`) | scaffold only (full: no milestone row; lite: `plan.md` with an empty Strategy), `draft` | no: the plan file that the brief names is the planner's output | E-217 |
| `evals/cap06/TS-622.eval.mjs` | lite scaffold, `draft`, brief names `plan.md` | no | E-219 |
| `evals/cap05/TS-515.eval.mjs`, `evals/cap03/adhoc.mjs` | full scaffold, `draft`, no milestone row | no: the rule reports no full plan without a milestone | E-218 |
| `fx-large` (`generateLarge`) used as an eval fixture name | none: no eval case names it | not applicable; the bench and test uses are E-208 to E-210, E-220, E-221 | E-210 |

**Stale plans (`Q-stale-01`, answer: stale plans are checked).** Existing tests and fixtures that approve or lint a
`20-plan` that is `stale`: one test is reached and fails as written, `tests/integration/cap08/TS-814.test.ts:29-43`
(E-223); one lints a stale plan and is not affected, `C005-TS-124` (E-226); every other place that makes a plan stale
stops before a plan-phase lint or approval (E-222, E-224, E-225, E-227 to E-231). `C005-TS-171` reaches the rule through
`in-revision`, which is open without `Q-stale-01` (E-206).

**Cap exceptions, targets, Global DoD IDs (CR-13 and the carrier text).** The list of cap exceptions is pinned whole by
`tests/integration/cap06/cap-exceptions.test.ts` (E-232 to E-237). A text that names `/architect:archive` or the CLI
path is rewritten per target (E-238 to E-240). A Global DoD item `DOD-G-nn` is no ID of the model, so a mention raises
no TR-12 and the feature DoD rows skip it (E-241 to E-244); the unit test that pins this is E-245, the skill text that
tells a DoD to list the items is E-247.

**Facts that references cited without an entry (CR-29).** The implementer skill writes nothing under `.sdd/` but
reports (E-246); the unit test of the label list (E-245); the DoD catalogue's Global items section (E-247).

**An ID in an HTML comment (CR-20).** The model reads references on every body line, HTML comments included; only
backticks and double quotes exempt an ID, so a full ID in a guidance comment of a plan template is a TR-12 reference
that no definition resolves outside this repository (E-248, E-249). The two places in lint that strip comments read
text, not references (E-250). The test that pins a fresh lite plan without TR-12 findings is E-251; the lite plan
template has one comment and no full ID (E-252).

## Evidence

- **E-43** `src/model/archive-task.ts:16-27` › `liteMarked()` — rewritten by CHG-006: the value is trimmed and wrappers (`*`, `_`, backtick; first and last character equal, value of two or more characters) are removed from the outside in with a trim after each, then compared to `true` case-insensitively; the comment at line 4 of the survey is now text, `ARCHIVE_TASK_KEY` is at line 7 and `ARCHIVE_TASK_FIELD` at line 9.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-44** `src/lint/spec.ts:325` › `tasks()` — calls `liteMarked` for the lite `Archive task` field (Serena reported 0-based line 324; 1 added).
  - layer: serena · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based, 1 added
- **E-45** `src/archive/plan.ts:106` › `preconditionTasks()` — calls `liteMarked` for the lite marker of the archive preconditions (Serena 0-based line 105; 1 added); these two callers are the only ones.
  - layer: serena · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based, 1 added
- **E-46** `src/cli/commands.ts:428` › `changeProfile()` — calls `upgradeToFull(dir, { sddDir: join(ctx.root, ".sdd") })`; it is the only caller of `upgradeToFull` (Serena 0-based line 427; 1 added); before CHG-006 the call had one argument.
  - layer: serena · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based, 1 added
- **E-47** `src/workspace/upgrade.ts:175` › `upgradeToFull()` — the signature `(dir: string, tpl: TemplateOptions = {})` and the whole file are unchanged since `b897028`: `git diff --stat b897028 HEAD -- src plugins evals tests` lists under `src/` only `src/cli/commands.ts` (1 line) and `src/model/archive-task.ts`.
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; drift read with read-only `git diff --stat`
- **E-48** `plugins/architect/scripts/sdd.mjs:1` › `-` — the tracked bundle changed (7 lines) with the two source changes of CHG-006; no other file under `plugins/architect/scripts/` appears in the diff.
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git diff --stat`
- **E-49** `plugins/architect/skills/interview-protocol/SKILL.md:89` › `-` — the only plugin text changed since `b897028` (one line: "Rounds are numbered from 1 per log file"); `git diff --stat b897028 HEAD -- plugins/architect/templates plugins/architect/skills plugins/architect/agents` lists this file alone, so the templates, planning, phase-plan, critique-rubrics and planner texts of E-01 … E-13 are unchanged.
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git diff`
- **E-50** `tests/integration/chg006/plan-approval.ts:1` › `-` — CHG-006 added 31 files under `tests/integration/chg006/` (28 scenario tests `C006-TS-101` … `117` and `119` … `129` and three helpers `plan-approval.ts`, `plan-lines.ts`, `upgrade-fixture.ts`), changed `tests/integration/cap09/archive-fixture.ts` (marker-value parameter) and added one line to `C005-TS-111.test.ts`.
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git diff --stat`
- **E-51** `tests/integration/chg006/plan-lines.ts:1` › `-` — four CHG-006 tests (`C006-TS-103`, `104`, `107`, `119`) and this helper name `LINT-TASK-005`; a grep count of the plan-rule codes (LINT-PLAN, LINT-TASK, LINT-HAND, TR-06, TR-07, TR-11) in `tests/integration` gives 84 matches in 26 files, a different pattern from the survey's 57 in 15 files.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; `--test-gate` unavailable, so reach is by grep of test folders; counts are text matches
- **E-52** `docs/chg006-evidence.md:1` › `-` — the only docs change since `b897028`: a new 178-line evidence document of CHG-006 (DoD items, baseline lint, R8 run).
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git diff --stat`
- **E-53** `package.json:14` › `scripts` — no diff since `b897028` for `package.json`, `scripts/`, `.claude/`, `evals/` and `CHANGELOG.md`; the commands of E-35 hold.
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence of a diff read from `git diff --stat`
- **E-54** `.sdd/_archive/006-0-1-1-interface-follow-ups/change.md:6` › `-` — CHG-006 is `status: archived` and lives under `.sdd/_archive/`; the archive holds changes 001, 002, 005 and 006 and the active changes are 003, 004 and 007.
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Glob of `change.md` files
- **E-55** `src/lint/engine.ts:112` › `lintWorkspace()` — without a change number the selected changes are the folders outside `_archive/` whose `change.md` status is not `archived`; `changeFolders()` (lines 46-56) marks folders under `_archive/` as archived.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-56** `src/lint/engine.ts:122-130` › `lintWorkspace()` — with a change number the lookup takes the active folder first and falls back to `.sdd/_archive/<NNN>-*`; zero or more than one match is `ERR-CLI-002`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-57** `src/lint/engine.ts:148-153` › `lintWorkspace()` — definitions of every folder, archived or not, go into `definitions` (what references resolve against); `activeDefinitions` (used by TR-13) gets only non-archived changes and `_living/`; tombstones come from every ledger.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-58** `src/lint/spec-facts.ts:73-76` › `gatherSpecFacts()` — `planStarted` is true when `phases.20-plan.status` is a string other than `not-started`, else when any file under `20-plan/` exists; `planStatus` is that string or null (lines 79-81).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-59** `src/lint/rules/plan-001.ts:19` › `plan001` — the rule skips a change when `planStarted` is false or `10-strategy.md` is absent; the same guard (`c.spec.planStarted`) is at `task-001.ts:34`, `task-004.ts:72`, `tr-06.ts:15`, `tr-07.ts:17`, `tr-11.ts:17`, `hand-001.ts:20`, `hand-002.ts:23`, `roll-001.ts:57`, `risk-001.ts:24`, `tc-001.ts:24`; it reads each table row by the lower-cased header names `goal`, `exit criterion`, `tasks` (lines 24-29).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-60** `src/lint/rules/hand-003.ts:22` › `hand003` — runs only when the plan status is in `OPEN` (`draft`, `in-review`, `in-revision`, line 9); `approved`, `stale` and `not-started` are skipped.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-61** `src/lint/rules/task-005.ts:15-19` › `task005` — no `planStarted` or status guard: it counts the tasks that carry the archive-task marker in any change in scope and reports only when the count is 2 or more.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-62** `src/lint/rules/obs-001.ts:18` › `obs001` — skips a change unless the plan is started and the profile is `full`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-63** `src/lint/rules/req-001.ts:16` › `req001` — the required requirement fields include `Delta` only when the change kind is not `greenfield`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-64** `src/lint/rules/delta-001.ts:18` › `delta001` — skips greenfield changes (`tr-09.ts:14` does the same).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-65** `src/lint/types.ts:128-132` › `LintRule` — `severity` (`error`, `warn` or `info`), `fix` and `scope` are fixed properties of the rule object; the engine copies them onto each finding (`engine.ts:219`).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-66** `src/lint/rules/task-002.ts:10` › `task002` — severity `warn`; the other warn rules are `task-003.ts:8`, `tr-10.ts:9`, `tr-14.ts:33`, `tr-15.ts:29`, `ears-003.ts:8`; the only `info` rule is `ws-002.ts:8`; all others are `error`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-67** `src/lint/engine.ts:215-224` › `lintWorkspace()` — every rule in scope runs and every finding is kept (only the `--phase` filter drops findings); a grep of `src/lint/` for `waiv` finds no match, so lint reads no waiver, exemption list or per-change setting.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-68** `src/gate/gate.ts:138` › `approvalBlockers()` — a gate refuses on findings of severity `error` unless `--waive` names the finding's code or one of its IDs; warnings and infos never block; the check runs the lint with the gate's phase (`lintPhase()`, line 45).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-69** `src/gate/gate.ts:161-169` › `approve()` — each waived item is written to the `waivers` list of `change.md` (item, gate, date, note) and to the Gate log row; lint does not read it afterwards.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-70** `src/lint/spec-facts.ts:39` › `gatherSpecFacts()` — the parsed frontmatter of `change.md` is read from `graph.files`, which every rule can also reach through `c.graph.files`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-71** `src/lint/types.ts:44-61` › `SpecFacts` — members are `kind`, `personas`, `systems`, `sections`, `docs`, `interfaces`, `planStarted` and `planStatus`; no approval date, approval hash or creation date.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-72** `src/lint/engine.ts:1` › `-` — a grep of `src/lint/` for `approvals`, `approved_at` and `approved_hash` finds no match: lint reads neither `approvals.json` nor the approval fields of `change.md`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-73** `.sdd/_archive/006-0-1-1-interface-follow-ups/change.md:9-19` › `-` — each phase has `status`, `approved_hash`, `approved_at` (date written unquoted) and `approved_by`; the `waivers` list holds TR-06 and TR-08 waived at G2; `approvals.json` of the same change holds `hash`, `approved_at`, `files` and `ids` per phase (`approvals.json:2-12`).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-74** `plugins/architect/templates/full/20-plan/10-strategy.md:1-18` › `-` — the strategy template's frontmatter has `id`, `artifact`, `change`, `phase`, `status` only; the Milestones table (lines 16-18) has the columns ID, Name, Goal, Exit criterion, Tasks; the lite plan template (`lite/20-plan/plan.md:1-8`), both hand-offs (`handoff.md:1-7`) and the task template (`50-tasks/T-{{SEQ}}-{{SLUG}}.md:1-17`) have no `created` or version key either.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep of `version`, `created`, `updated` in the templates folder
- **E-75** `plugins/architect/templates/full/00-ideation/ideation.md:7-8` › `-` — the ideation template has `version: 0.1.0` and `created: "{{DATE}}"`; the lite ideation template has the same two lines (`lite/00-ideation/ideation.md:7-8`); they are the only versioned or dated template keys besides the constitution.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-76** `plugins/architect/templates/full/20-plan/handoff.md:22` › `-` — the install line `npm install -g architect-sdd@{{VERSION}}`; `{{VERSION}}` is the version of the CLI that renders the template (`plugins/architect/templates/README.md:16`).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-77** `.sdd/_archive/005-0-1-1-fixes/20-plan/handoff.md:77` › `-` — an install line `npm install -g architect-sdd@0.1.1`; the same in `.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/handoff.md:61`; a grep of every `handoff.md` under `.sdd/` finds the line in no other file, so the archived hand-offs of 001 and 002 have none.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-78** `src/lint/rules/hand-003.ts:4` › `hand003` — header comment: the version of the install line is not compared with the CLI's own; the pattern is `^npm install -g architect-sdd@\d+\.\d+\.\d+$` (line 10).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-79** `src/lint/rules/task-004.ts:7` › `KEYS` — the 12 required frontmatter keys do not include `archive_task`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-80** `src/lint/rules/task-004.ts:32` › `taskFiles()` — only the keys of `KEYS` are checked for presence; no loop reports an unknown key, so an optional extra key never raises a finding.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from reading the function
- **E-81** `src/model/archive-task.ts:12-14` › `fullMarked()` — returns true only for the YAML boolean `true`; an absent key, a null frontmatter or any other value is false.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-82** `src/lint/rules/task-004.ts:10` › `LITE_FIELDS` — the six required lite fields are Status, Depends on, Implements, Satisfies AC, Verified by, Estimate; `Archive task` is not among them.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-83** `src/lint/spec.ts:173-184` › `fieldText()` — a field is `- **Name:** value` or `* **Name:** value` at column 0; indented lines that follow are joined as continuation; an absent field gives null.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-84** `tests/integration/cap06/plan-fixture.ts:79-93` › `workedExample()` — copies the folder of change 001 (the archived CHG-001 through `changeFolder`), flips `status: archived` to `active`, and runs `sdd lint 001 --json` with only the rules whose code equals the argument.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-85** `tests/integration/cap06/TS-602.test.ts:57` › `-` — `workedExample("LINT-TASK-004")` must be empty; the other callers are `TS-611.test.ts:71` (LINT-TC-001), `TS-615.test.ts:44` (LINT-RISK-001), `TS-617.test.ts:66` (LINT-ROLL-001), `TS-619.test.ts:48` (LINT-HAND-001), `TS-620.test.ts:51` (LINT-HAND-002).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; `--test-gate` unavailable
- **E-86** `tests/integration/cap06/TS-603.test.ts:8` › `-` — `assert.deepEqual(lint(plan()).findings, [])`: the whole rule set (`lint()` runs `sdd lint --json` on the minimal change, `tests/integration/cap04/spec-fixture.ts:62-71`) must report nothing on the started `plan()` fixture.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-87** `tests/integration/cap06/TS-618.test.ts:21` › `-` — a second whole-rule-set assertion of no findings, on `plan()` plus an observability file and spec files.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-88** `tests/integration/cap06/plan-fixture.ts:56-69` › `plan()` — the fixture has plan status `draft` (line 12), one strategy table with five columns and one milestone row (lines 56-58), one task, a test plan, and no hand-off file.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-89** `tests/unit/lint/fixtures.test.ts:46-51` › `-` — for each registered rule the bad fixture must report that rule's code and the good fixture must not; other codes are not asserted; lines 31-34 require both folders for every rule and lines 36-39 forbid a fixture folder without a rule.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-90** `tests/lint-fixtures/LINT-PLAN-001/good/.sdd/004-x/20-plan/10-strategy.md:14` › `-` — the good fixture of the milestone rule holds a five-column row `C004-M-01 | One | Ship it | Tests pass | C004-T-001`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-91** `scripts/check/rules.mjs:44-48` › `rules001` — PLG-RULES-001 iterates the LINT codes found in the `errors.md` catalogue of CHG-001 (`scripts/check/lib.mjs:26`) and requires a rule module and a bad/good fixture for each; a rule module whose code is not in that catalogue is not checked here.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-92** `scripts/check/rules.mjs:89-90` › `msg001` — PLG-MSG-001 reports a catalogue row without Fix text and every rule module whose `fix:` string is empty.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-93** `scripts/check.mjs:25-74` › `STEPS` — the steps are typecheck, validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage; none runs `sdd lint` on this repository's `.sdd/`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from reading the file
- **E-94** `.sdd/_constitution/constitution.md:59` › `-` — `DOD-G-03`: "No new error-severity finding from `sdd lint` on this repository's `.sdd/`", evidence type command-output.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-95** `.sdd/003-opencode-release/change.md:11` › `-` — `20-plan: { status: not-started }` in changes 003, 004 (`.sdd/004-cost-and-token-efficiency/change.md:11`) and 007 (`.sdd/007-earliest-testable-planning/change.md:11`); the archived 001, 002, 005, 006 have `20-plan` `approved`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-96** `tests/integration/chg005/C005-TS-124.test.ts:7-26` › `-` — rows draft, in-review, in-revision give one LINT-HAND-003 finding, rows approved, stale and archived give none, over a workspace lint of a copy of the LINT-HAND-001 good fixture.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-97** `tests/integration/chg005/C005-TS-146.test.ts:36-53` › `-` — `sdd lint 001` (plain, `--json`, `--phase 20-plan`) on an archived fixture asserts exit 0 or 1, no `ERR-CLI-002`, finding paths under `.sdd/_archive/001-coupon-codes/`, and no write; it does not assert a clean result.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-98** `evals/toy/toy-g3.eval.mjs:205-208` › `-` — at the end of the toy chain `sdd lint <NNN> --json` is run and every error-severity finding is an end-state problem; the end state also requires G1, G2, G3 approved and the lite files present (line 192).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-99** `src/model/graph.ts:173-180` › `parseFile()` — a heading of level 3 or 4 whose text is `<full ID>` or `<full ID> — <title>` defines that ID with form `heading`, for any ID type; a lite task section is such a heading in `20-plan/plan.md`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-100** `src/lint/spec.ts:318-328` › `tasks()` — a `T` node of form `heading` in `20-plan/plan.md` becomes a lite `TaskInfo`; its fields are read by name from `n.fields`, case-insensitively, and the section ends at `sectionEnd(n.line)`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-101** `src/model/blocks.ts:42` › `FIELD` — a field is any `- **Name:** value` or `* **Name:** value` line with any indentation; `sectionEnd()` (lines 116-122) ends a section at the next heading of the same or a higher level; separator rows are not table rows (line 101).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-102** `src/lint/spec.ts:173-177` › `fieldText()` — the regex for a field is anchored at column 0 (`^[-*] \*\*Name:\*\*`), unlike the field parser of `blocks.ts`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-103** `src/lint/rules/task-004.ts:55-59` › `liteTasks()` — reports a missing lite field of `LITE_FIELDS`, a status outside todo, in-progress, blocked, done, dropped, and an estimate outside S, M, L.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-104** `src/lint/rules/task-001.ts:11-12` › `emptySections()` — a lite task needs non-empty `Targets`, `Verification` and `Done when` fields.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-105** `src/lint/rules/plan-001.ts:7` › `STRATEGY` — the constant `20-plan/10-strategy.md` is the only strategy path read by lint; a grep of `src/lint/` for `Strategy` and `10-strategy` finds no other reader, and no rule reads the lite `## Strategy` section.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-106** `src/model/graph.ts:74-85` › `TABLE_DEFINED` — the `M` type is defined only by table rows of a file whose path ends with `10-strategy.md` (line 81); `RISK` and `TC` also allow `20-plan/plan.md`, `M` does not.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-107** `src/lint/rules/tr-12.ts:11-14` › `tr12` — a reference in plain text to an ID that is neither defined in the workspace nor tombstoned is an error; references in code spans, fences and quotes are exempt.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-108** `plugins/architect/templates/lite/20-plan/plan.md:10-33` › `-` — level-2 sections Strategy (empty), Tasks (one `###` task section with the fields Status … Done when), Test mapping (TC table), Risks (table); no milestone section.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-109** `plugins/architect/skills/planning/SKILL.md:97-102` › `Lite plan` — the skill names the four sections and the task fields, and the archive task adds `Archive task: true`; the Strategy section has no further structure in the skill.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-110** `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:75-83` › `-` — "Lite plans give milestones no ID; tasks name their milestone by number" and a table with the columns Milestone, Goal, Exit criterion (checkable), Tasks, first cells "1 — Dogfood base" … "5 — Close"; CHG-006 has the same sentence and header at `.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/plan.md:87-94`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-111** `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:10-12` › `-` — under `## Strategy` the sub-headings are `### Approach` (line 12), `### Milestones` (line 73) and `### Work breakdown` (line 85); CHG-006 uses the same three (`plan.md:12`, `85`, `96` of the archived folder).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-112** `src/workspace/upgrade.ts:52-56` › `PLAN_MAP` — maps Strategy to `20-plan/10-strategy.md`, Test mapping to `20-plan/60-test-plan.md` and Risks to `20-plan/70-risks.md`; `append()` (lines 113-122) writes the section body after the template's frontmatter and title.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-113** `src/workspace/upgrade.ts:29-40` › `readLite()` — sections are the level-2 headings; each body is the text between two level-2 headings, so sub-headings and tables stay inside it verbatim.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-114** `src/workspace/upgrade.ts:65-71` › `frontmatterOf()` — from the full template only the frontmatter lines (with the status replaced) and the first `# ` title line are used; the template body is not copied (`append()`, lines 113-122, line 120-121).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-115** `src/workspace/upgrade.ts:160` › `planUpgrade()` — a lite level-2 section with a heading outside `PLAN_MAP` is appended to `20-plan/00-index.md` as `## <heading>` and its body.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-116** `src/workspace/upgrade.ts:146-153` › `planUpgrade()` — task starts are lines matching `^### C\d{3}-T-\d+`; each task block runs from its start to the next start or the end of the Tasks section, so a non-task `###` heading is part of the preceding task's block and, with it, of that task file's body.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-117** `src/workspace/upgrade.ts:149-150` › `planUpgrade()` — non-blank text between `## Tasks` and the first task heading is appended to `20-plan/00-index.md`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-118** `src/workspace/upgrade.ts:85-103` › `taskFile()` — the task frontmatter is a fixed list (`id`, `title`, `change`, `phase`, `artifact`, `milestone`, `status`, `depends_on`, `implements`, `satisfies_ac`, `verified_by`, `components`, `risk_refs`, `estimate`, `report`); `milestone` is the first ID of a lite field `milestone` or `null` (line 92); `components` come from a lite field `Components` and `risk_refs` from `Risks`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-119** `src/workspace/upgrade.ts:104-105` › `taskFile()` — the task file body is the whole lite block (field bullets included), under the heading line; an extra lite field therefore stays as a body bullet and no frontmatter key is created for it.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-120** `src/workspace/upgrade.ts:85` › `taskFile()` — a grep of `src/workspace/` for `archive_task` and `Archive task` finds no match, so the lite marker is not mapped to the full frontmatter key; `tests/integration/cap01/TS-125.test.ts` has no mention of it either.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-121** `src/workspace/upgrade.ts:167-200` › `snapshot()` — after writing, the upgrade compares the set of IDs (defined or referenced in plain text) and the `Statement` and `Pattern` field texts with the state before; a difference rolls back with `ERR-CLI-016`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-122** `src/model/graph.ts:221-231` › `parseFile()` — each ID in a frontmatter key (`milestone`, `depends_on`, `implements`, …) becomes a reference edge of that key from the task; an undefined target is reported by TR-12 (E-107).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-123** `src/lint/rules/plan-001.ts:22-23` › `plan001` — a row counts as a milestone only when its first cell contains an ID with `-M-`; other rows are skipped.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-124** `src/lint/spec.ts:55-70` › `tables()` — a table's header cells are lower-cased and each data row is a map header to cell; a column not read by a rule is ignored, a header not present gives an empty cell; a row whose previous line is not a table line starts a new table.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-125** `evals/cap06/TS-622.eval.mjs:22-39` › `-` — the assertion needs the level-2 sections Strategy, Tasks, Test mapping, Risks, nine fields per task section (`Status` … `Done when`), the five hand-off headings and no `50-tasks/` folder.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-126** `tests/integration/chg006/C006-TS-121.test.ts:13-51` › `-` — pins that each file written by the upgrade (including `20-plan/10-strategy.md`) keeps the frontmatter line and the title end of the shipped template, with or without a template override of the strategy file.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-127** `src/lint/rules/hand-001.ts:22` › `hand001` — each of the five sections Reading order, Rules, Ordered task list, Reporting protocol, Definition of change done must exist as a level-2 heading (`sectionByName(doc, s, 2)`); nothing else about Rules is read.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-128** `src/lint/rules/hand-001.ts:23-27` › `hand001` — inside Reporting protocol (comments removed) the texts `task set`, `defect add` and `frontmatter` must occur.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-129** `src/lint/rules/hand-002.ts:10` › `ENTRY` — an entry line starts (after blanks) with `|`, a list bullet `-`, `*` or `+` plus a space, or a number with `.` or `)` plus a space; lines inside fences are skipped (line 32).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-130** `src/lint/rules/hand-002.ts:33-35` › `hand002` — the first task ID (`-T-`) found on an entry line is the task it lists; an entry line without a task ID is skipped.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-131** `src/lint/rules/hand-002.ts:30-35` › `hand002` — the loop reports nothing for an entry line that names no task ID (header row, separator, a list item of another kind).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-132** `src/lint/rules/hand-002.ts:24` › `hand002` — the section is found with `sectionByName(doc, "Ordered task list", 2)` and `sectionEnd` (blocks.ts:116-122) stops at a heading of level 2 or lower, so `###` and deeper headings stay inside the section.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-133** `src/lint/rules/hand-002.ts:36-39` › `hand002` — each entry that names a task needs a path `.sdd/…md` on the same line equal to the task's file; a missing or different path is a finding.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-134** `src/lint/rules/hand-002.ts:41-45` › `hand002` — every non-dropped task must be listed exactly once; a second entry for a task is "listed N times".
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-135** `src/lint/rules/hand-002.ts:46-55` › `hand002` — a task's first entry line must come after the first entry line of each of its `depends_on` tasks; an entry line that merely mentions another task's ID would be read as that task's entry.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; the last clause is read from the loop at lines 30-35, not run
- **E-136** `plugins/architect/templates/full/20-plan/handoff.md:12-37` › `-` — Rules has three bullets (lines 13-15), the Reporting protocol code block is lines 21-27, the Ordered task list section starts at line 34 with the table header `| # | Task | Title | File |`; `lite/20-plan/handoff.md` has the same 37 lines.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; the two files were read separately and compared by eye
- **E-137** `tests/integration/npm-build/npm-staging.test.ts:116-126` › `-` — pins line 23 and line 26 of the full hand-off and lines 24 and 25 of the lite hand-off to exact `sdd task set` and `sdd defect add` texts, in the source and in the tarball; one line inserted above them breaks the four cases.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-138** `src/lint/rules/hand-003.ts:23-26` › `hand003` — the install line is searched only inside the Reporting protocol section, comments removed, once trimmed.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-139** `src/lint/rules/tr-06.ts:16-19` › `tr06` — every requirement heading must appear in `implements` of a task that is not dropped; dropped tasks do not count.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-140** `src/lint/rules/tr-07.ts:18-25` › `tr07` — each non-dropped task needs a REQ or AC in `implements` or `satisfies_ac` and a TS or TC in `verified_by`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-141** `src/lint/rules/task-004.ts:37-44` › `taskFiles()` — only the six expected level-2 headings are looked up and checked for order among themselves; a further level-2 heading is not reported; a heading may carry a qualifier in parentheses (lines 17-21).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-142** `plugins/architect/templates/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md:34-37` › `-` — the Done when section starts with two boxes: "All test cases in `verified_by` pass" and "Progress reported".
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-143** `docs/release-0.1.1-evidence.md:1` › `-` — per-change evidence document under `docs/` (also `docs/release-0.1.0-evidence.md:1`); the sibling of `docs/chg006-evidence.md`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; only the existence of the files was checked, not their content
- **E-144** `.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/handoff.md:101` › `-` — the hand-off names `docs/chg006-evidence.md` as the holder of the DoD evidence; the plan's rule 5 (`plan.md:64-67`) and its Milestone 4 row (`plan.md:94`) name it too.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-145** `docs/milestone-log.md:7-10` › `-` — a table of milestone exit-criterion decisions of CHG-001 (date, milestone, criterion, P-01's decision verbatim, status); the release gate task checks that deferred items are closed.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-146** `docs/runsheets/README.md:1-8` › `-` — run sheets for human runs of CHG-002 milestone `M-07` (VS Code checklist, npm publication), each a short version of its task file; a plan or task is the source and the sheet is derived.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-147** `.sdd/_archive/005-0-1-1-fixes/20-plan/evidence/impact.md:1` › `-` — cartographer evidence lives in `<phase>/evidence/*.md` (found: `00-ideation/evidence`, `10-spec/evidence`, `20-plan/evidence` of changes 002, 005, 006 and 007).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; Glob of `.sdd/**/evidence/*.md`
- **E-148** `src/tracking/task.ts:124-125` › `setTask()` — `--note` text (and `blocked: <reason>`) is joined with `; ` into one string that replaces `report.notes`; nothing appends to an earlier note.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-149** `src/tracking/task.ts:129-137` › `setTask()` — a lite task gets the lines `Status`, `Commit`, `Notes`, `Completed at` set in its section; a full task gets `status` and `report` rewritten in the frontmatter only.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-150** `src/lint/rules/dod-001.ts:5` › `EVIDENCE_TYPES` — the closed list is test-report, coverage-report, benchmark-report, command-output, screenshot, link, review-record, metric-snapshot; a DoD row without one raises LINT-DOD-001 (lines 16-18).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-151** `src/gate/hash.ts:19-31` › `phaseFiles()` — hash inputs are all files under the phase folder, any depth and any extension, except the names `80-traceability.md` and `85-open-items.md` at the phase root, sorted by path bytes.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-152** `src/model/frontmatter.ts:48-53` › `normalizeForHash()` — LF line endings, the frontmatter removed, trailing blanks stripped; the per-ID hashes of `idHashes()` (`hash.ts:88-93`) come from the node content (`graph.ts:169`, body without frontmatter for task files; `graph.ts:196`, the row for a table-defined ID).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-153** `src/gate/hash.ts:37-62` › `dropReportFields()` — in a lite `plan.md`, inside a section whose heading (level 2 to 4) starts with a task ID, the lines that start at the first character with `- **Status:**`, `- **Commit:**`, `- **Notes:**` or `- **Completed at:**` are removed before hashing; any other line is hashed.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-154** `src/gate/stale.ts:27-39` › `staleCheck()` — an approved phase whose recomputed hash differs from `approved_hash` becomes `stale`, and every later approved phase becomes stale with it; the phase folder is `join(changeDir, phase)` (`hash.ts:75`), so a file outside the three phase folders and `docs/` never enters a hash.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-155** `src/tracking/task.ts:135-136` › `setTask()` — a full task's update calls `setTopLevel` on `status` and `report`, both in the frontmatter, which the hash removes (E-152); the lite update touches only the four report lines (E-153). The state after `sdd task set` is approved, as the CHG-005 first task verified.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; the last clause is from the survey's section 2.3 (first row of the CHG-005 table), not re-run
- **E-156** `.claude/skills/sdd-implement/references/task-loop.md:85` › `-` — "Do not tick boxes in approved files" for the Done when checkboxes.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-157** `.claude/skills/sdd-implement/SKILL.md:18` › `-` — the hand-off's Rules and Reporting protocol override the skill (lines 18-24); the loop walks the ordered list (`references/task-loop.md:12-24`); no diff since `b897028` (E-53), so E-15 and E-16 hold.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-158** `src/lint/rules/plan-001.ts:20-30` › `plan001` — loops over every table of `10-strategy.md` and every row; the ID is searched in the first cell only (`r.raw[0]`); the three cells are read by header key; a message names the missing parts.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-159** `src/model/graph.ts:189-197` › `parseFile()` — a table row whose first cell is a full ID of a type in `TABLE_DEFINED` and whose file ends with an allowed suffix defines that ID (title = second cell, content = the row line).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-160** `src/model/graph.ts:173-180` › `parseFile()` — the heading rule has no type filter and no file filter: `### C007-M-01 — <title>` in `10-strategy.md` would add a second node for `C007-M-01` besides the table row.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; the duplicate is derived from reading the two rules, not run
- **E-161** `src/lint/rules/tr-13.ts:12-15` › `tr13` — an ID with more than one definition among active changes and `_living/` is an error, listing every place.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-162** `src/model/ids.ts:33` › `FULL` — a definition needs the full form `C<nnn>-<TYPE>-<seq>`; `graph.ts:164` (`fullId`) drops a heading whose first word is a short ID; the short form is read as a reference to the change's own ID by `findIds` (lines 36, 60-72).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-163** `plugins/architect/templates/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md:7` › `-` — the task template's `milestone` key is `"{{P}}-M-01"`; `task-004.ts:7` requires the key to exist, nothing compares its value with the strategy table (E-23).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-164** `.sdd/_archive/001-architect-agent-suite/20-plan/10-strategy.md:40` › `-` — header `| ID | Name | Goal | Exit criterion | Tasks |`; the same header in CHG-002 at `.sdd/_archive/002-multi-platform-targets/20-plan/10-strategy.md:126`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-165** `tests/lint-fixtures/LINT-PLAN-001/good/.sdd/004-x/20-plan/10-strategy.md:14` › `-` — the lint fixture row shape (see E-90) and `plan-fixture.ts:56-58` (E-88) use the same five columns.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-166** `evals/cap06/TS-609.eval.mjs:21` › `-` — the fixture writes a four-column table `Milestone | Goal | Exit criterion | Tasks` with the ID `C004-M-<n>` in the first cell; `evals/chg005/C005-TS-120.eval.mjs:43` writes the same four columns; neither eval asserts on the strategy file.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-167** `src/model/ids.ts:42-44` › `minDigits()` — new `M` IDs need at least two digits as short-form references (`TWO_DIGIT` includes `M`); `parseId()` of a full ID does not enforce the width.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-168** `plugins/architect/skills/planning/SKILL.md:22` › `-` — the frontmatter example writes `milestone: C004-M-2` (one digit).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-169** `evals/cap06/planner.mjs:5-12` › `plannerRun()` — the scenario fields are agent `architect:eval-dispatcher`, plugins `architectWithStubs`, the fixture function, tools Agent, Write, Edit, Bash, `maxTurns: 30`, and a prompt built by `dispatchPrompt("sdd-planner", prompt)`; no `maxBudgetUsd` and no tier.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-170** `evals/cap06/planner.mjs:14-22` › `brief()` — the brief has the lines Change, Phase/step, Task, Outputs, Quality bar (`planning, sdd-conventions`) and a return contract of at most 15 lines and a questions block.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-171** `evals/harness/overlay.mjs:51-62` › `DISPATCHER` — the relay agent has `model: haiku`, may call only the architect specialists, and returns the specialist's final message verbatim; `build()` (lines 119-122) writes a stand-in only for a specialist file that does not exist, so the real `sdd-planner` is used.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-172** `plugins/architect/agents/sdd-planner.md:4` › `-` — frontmatter `model: opus`, tools Read, Grep, Glob, Write, Edit, Bash, skills `planning` and `sdd-conventions` (lines 7-8).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-173** `evals/cap06/TS-609.eval.mjs:19-58` › `-` — the fixture writes a spec with requirements, 12 task files in 3 milestones and a strategy, sets the plan `draft` and commits; the assertion reads only `40-work-breakdown.md` (Mermaid with 3 subgraphs, 12 nodes, one edge per `depends_on` pair, a critical path that follows dependencies).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-174** `evals/cap06/TS-622.eval.mjs:14-20` › `-` — the fixture drafts a lite spec, approves G2 with `sdd gate approve`, sets the plan `draft`; the brief asks for `plan.md` and `handoff.md` of CHG-001 "Coupon codes".
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-175** `evals/chg005/plan-fixtures.mjs:13-14` › `-` — fixture changes `FULL = .sdd/002-csv-export` and `LITE = .sdd/003-coupon-codes` with an approved ideation and spec and plan `draft`; `evals/chg005/C005-TS-142.eval.mjs:13-15` uses `liteAtPlan` with `maxTurns: 30`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-176** `evals/toy/toy-g3.eval.mjs:32-36` › `-` — the toy change is "Warn on zero-total invoices", phases 00-ideation, 10-spec, 20-plan, on the fixture `tests/fixtures/fx-brownfield-ts` (line 71), tools `TOY_TOOLS` (line 50), `maxTurns: 30` (line 249); `evals/toy/chain.mjs` runs its sessions one after the other.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-177** `evals/harness/run.mjs:45-49` › `TIERS` — dev 1 run (pass 1 of 1), milestone 3 runs (3 of 3; 2 of 3 triggers a 10-run check), release 10 runs (at least 9 of 10).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-178** `evals/harness/run.mjs:1-4` › `-` — the header names the options `--tier dev|milestone|release`, `--runs N`, `--max-total-usd X`, `--label NAME`; `VALUE_OPTIONS` (line 214) adds `only`, `auth`, `host`, `filter`, `results-dir`, `task`, `step`, `pool`, `copilot-model`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; only the header lines and the option list were read, not the whole runner
- **E-179** `evals/harness/caps.mjs:15-16` › `DEFAULT_MAX_TURNS` — 30 turns and 0.50 USD (`DEFAULT_MAX_BUDGET_USD`); `capCheck()` (lines 248-256) refuses a scenario above either unless a row of the exceptions table names it.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-180** `evals/harness/caps.mjs:221-224` › `CAP_EXCEPTIONS` — rows for `C005-TS-121` and `C005-TS-141` … `143` with the 0.50 USD run cap, 30 turns and `sessionUsd: 1.0`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-181** `evals/results/release-std-TS-609-2026-11-07T02-04-12-094Z.json:16` › `-` — total `cost_usd` 0.22415 for 1 run, tier release, label `release-std`; the file of 2026-11-06 (`release-std-TS-609-2026-11-06T18-23-55-534Z.json:16`) gives 0.22544.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; cost is as recorded by the harness, not recomputed
- **E-182** `evals/results/t015-regr-TS-622-2026-11-18T21-57-37-984Z.json:16` › `-` — total `cost_usd` 0.55183 for 1 run at tier dev; the file `evals/results/release-std-TS-622-2026-10-30T02-20-17-704Z.json:16` gives 0.50642; the haiku relay is about 0.001 of each total, the Opus planner the rest.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; cost is as recorded by the harness, not recomputed
- **E-183** `evals/results/t015-floor-C005-TS-142-2026-11-18T21-16-00-881Z.json:16` › `-` — total `cost_usd` 1.85554 for 3 runs at tier milestone, label `t015-floor`; the three runs cost 0.61243 (line 23), 0.59586 (line 379) and 0.64725 (line 716). Corrected in step 7 (CR-11): the first text said "0.60 to 0.61 per run", which three runs of at most 0.61 cannot sum to 1.856; the range is 0.5959 to 0.6473.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; cost is as recorded by the harness, not recomputed
- **E-184** `evals/harness/plugin-eval.mjs:166-169` › `-` — the routing-eval runner takes `--runs`, `--max-cost-usd` (default 1), `--model`, `--subagent-model`, `--case`, `--auth`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-185** `src/archive/plan.ts:134-145` › `sources()` — for each folder `CAP-<digits>-…` of `10-spec/20-capabilities` that holds `requirements.md`, the pair `requirements.md` and `acceptance.md` is read, slug = folder name without `CAP-<digits>-`; a lite change gives the single `10-spec/spec.md`, slug from frontmatter `capability` else the change folder name without its number.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-186** `src/archive/plan.ts:244` › `planArchive()` — `fileOf = (slug) => "CAP-" + slug + ".md"`, written under `.sdd/_living/` (`rel`, line 243); the number of the capability folder is not used.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-187** `.sdd/_living/CAP-planning.md:1` › `-` — the living files at HEAD are `CAP-architecture`, `CAP-code-intelligence`, `CAP-ideation`, `CAP-planning`, `CAP-quality`, `CAP-specification`, `CAP-cli-distribution`, `CAP-conductor`, `CAP-copilot-target`, `CAP-cross-target-verification`, `CAP-opencode-target`, `CAP-packaging-safety`, `CAP-sdd-mcp-server`, `CAP-target-generator`, `CAP-gates`, `CAP-tracking-archive`, `CAP-workspace`, `CAP-0-1-1-fixes` (`.md`, 18 files).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Glob of `.sdd/_living/*.md`
- **E-188** `src/archive/plan.ts:72-89` › `requirements()` — a requirement is a level-3 heading matching `^(C\d{3}-REQ-\d+)\s*—\s*(.*)$`; its block runs to the end of the section; the Delta is the line `- **Delta:** …`; with no Delta line the tag is `ADDED` for a greenfield change and empty otherwise (line 82).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-189** `src/archive/plan.ts:53-70` › `acceptanceBlocks()` — acceptance criteria are the level-4 headings `C<nnn>-AC-<num>.<n>` of `acceptance.md`, grouped by requirement number and appended to the requirement's entry.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-190** `src/archive/plan.ts:257-258` › `planArchive()` — `tagOf` is the leading run of capital letters of the Delta text; `citedBy` is the list of full REQ IDs found in the Delta text.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-191** `src/archive/plan.ts:280-287` › `planArchive()` — tag `ADDED`: the entry is appended to `_living/CAP-<slug>.md` (op `add`, or `create+add` when the file is absent); an entry whose `Source` line already names this change is skipped.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-192** `src/archive/plan.ts:288-295` › `planArchive()` — a tag other than ADDED, MODIFIED, REMOVED, RENAMED is a blocker ("has no valid Delta"); MODIFIED, REMOVED or RENAMED without a cited living requirement is a blocker; a cited ID missing from `_living/` is a blocker unless the change's History row shows it already applied (lines 302-309).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-193** `src/archive/plan.ts:313-320` › `planArchive()` — MODIFIED replaces the cited entry with the new entry (`replaceRange`) and adds a History row `[old ID, "superseded by <new ID>", change, date]` in the same living file.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-194** `src/archive/plan.ts:321-328` › `planArchive()` — REMOVED deletes the cited entry and adds the History row `removed`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-195** `src/archive/plan.ts:329-363` › `planArchive()` — RENAMED rewrites the heading in place when the slug is unchanged, or moves the entry to the file of the new slug (`move-out`, `move-in`) with History rows in both.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-196** `.sdd/_living/CAP-planning.md:50` › `-` — living entries `C001-REQ-601` (line 50), `C001-REQ-602` (67), `C001-REQ-616` (357), `C001-REQ-617` (375) and `C001-REQ-618` (402), with `## History` at line 421 holding the header and separator rows only.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-197** `src/archive/plan.ts:383-397` › `planArchive()` — `10-spec/40-domain/glossary-delta.md`, when present, is merged into `_constitution/glossary.md` (Domain terms and System names rows, upsert by first cell).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-198** `src/archive/plan.ts:121-131` › `archiveBlockers()` — preconditions: `20-plan` approved, every task done or dropped except the one with the archive-task marker, no open defect.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-199** `evals/results/t015-floor-C005-TS-141-2026-11-18T20-57-47-544Z.json:16` › `-` — scenario `C005-TS-141` "Archive task of a full plan marked" (full change, planner writes `10-strategy.md` and the task files), tier milestone, label `t015-floor`, 3 runs, `cost_usd` 1.80689 in total; the runs cost 0.55593 (line 23), 0.70729 (line 447) and 0.54367 (line 833); 0.70729 is the highest planner run of CHG-005.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; cost is as recorded by the harness, not recomputed
- **E-200** `evals/results/t015-floor-C005-TS-143-2026-11-18T21-31-55-112Z.json:16` › `-` — scenario `C005-TS-143` "Task that works on archive features is not marked" (full change, same brief form as `C005-TS-141`, `fullAtPlan({ cleanup: true })`), tier milestone, 3 runs, `cost_usd` 2.03683 in total; the runs cost 0.68461 (line 23), 0.70455 (line 413) and 0.64767 (line 898).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; cost is as recorded by the harness, not recomputed
- **E-201** `evals/results/t015-floor-C005-TS-121-2026-11-18T20-39-44-699Z.json:16` › `-` — scenario `C005-TS-121` "Planner rewrites the Reporting protocol of a scaffolded lite hand-off" (lite change, planner writes `plan.md` and `handoff.md`), tier milestone, 3 runs, `cost_usd` 1.96202 in total; the runs cost 0.61122 (line 23), 0.69322 (line 391) and 0.65759 (line 795).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; cost is as recorded by the harness, not recomputed
- **E-202** `.claude/skills/sdd-implement/references/close-out.md:28-37` › `-` — the task with `archive_task: true` is handled in close-out, not in the loop: preview `sdd archive <NNN> --dry-run`, show the planned operations, ask "Apply the archive of CHG-<NNN>?", and "Only on an explicit yes: run the archive task's steps (including `sdd archive <NNN>`), commit, report the archive task `done`".
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-203** `.claude/skills/sdd-implement/references/close-out.md:39` › `-` — "In an Architect conductor session the owner may prefer `/architect:archive <NNN>` — offer it."; close-out starts only "when every non-dropped task except the archive task is `done`" (line 3).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-204** `.claude/skills/sdd-implement/references/task-loop.md:20-21` › `-` — the archive task "is always last; it belongs to close-out"; the loop walks the Ordered task list top to bottom (lines 16-17); `SKILL.md:84-90` repeats the hand-over and the rule "Never push, open a PR, approve a gate, or archive without the owner's explicit go-ahead in chat".
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-205** `plugins/architect/commands/archive.md:10-17` › `-` — `/architect:archive <NNN>` runs the preview, shows the operations, asks "Apply the archive of CHG-<NNN>?" and then runs `sdd archive <NNN>` and reports its last line; it names no task, runs no Verification step of the archive task and writes no demo evidence.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-206** `tests/integration/chg005/C005-TS-171.test.ts:16-19` › `-` — `stale check 004` makes `20-plan` stale (line 17), `change revise 004 20-plan` puts it `in-revision` (line 18) and `gate approve 004 20-plan` is expected to exit 0 (lines 11-15 and 19); a plan in revision is open without any stale rule, so the new rule reaches this test whatever `Q-stale-01` says.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-207** `tests/integration/chg005/lite-fixture.ts:42-45` › `litePlan()` — the lite plan of that test has a `## Strategy` section holding only `### Milestones` and a `- **Status:** planned` field, no table; the plan file frontmatter says `status: draft` (line 38) and the change phase status is `approved` with a stored hash (line 119).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-208** `tests/integration/faults.test.ts:32` › `COMMANDS` — the fault test runs `gate approve 001 20-plan` on the generated change and requires exit code 0 in the reference run (line 64) and a state write (line 67); a refused approval fails line 64.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-209** `bench/faults.mjs:25` › `COMMANDS` — the bench runs the same `gate approve 001 20-plan`; `timeCli` accepts exit 0 or 1 (`bench/lib.mjs:18`), but line 122 throws "changed no state file; the campaign would prove nothing" when a refusal leaves the state unchanged.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-210** `tests/fixtures/gen-large.mjs:66-69` › `generateLarge()` — each generated full change has `20-plan: { status: draft }` (line 26) and a strategy with the single five-column row `<P>-M-01` and no demo table (lines 68-69); `makeArchivable()` (line 109) sets the plan `approved` only for the archive preparation; the 20 changes of `fx-large` would each give one finding.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-211** `evals/harness/fixtures.mjs:108-110` › `FX_GATE_PLAN` — the lite plan of fx-gate has `## Strategy` with one sentence and no table; `fxGate()` writes it as `20-plan/plan.md` (line 155), sets `20-plan` to `in-review` (line 157) and runs `sdd gate approve 002 20-plan` (line 159), only for the variant `ready-to-archive`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; serena find_referencing_symbols returned an empty result for this JavaScript module, so grep was used
- **E-212** `evals/targets/generator/TS-132.eval.mjs:34` › `-` — the only caller of the variant `ready-to-archive` (case `C002-TS-132`, OpenCode host); `sdd()` is `execFileSync` (`evals/harness/workspaces.mjs:11-12`), so a refused approval throws and the fixture build aborts before a model session starts. The other callers of `fxGate` use the default variant, whose plan is `not-started`: `evals/targets/gate/TS-613.eval.mjs:20`, `TS-634.eval.mjs:30`, `evals/targets/question-tool/TS-217.eval.mjs:38`, `TS-316.eval.mjs:39`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; serena returned an empty result for `fxGate`, callers found by grep of `evals/`, `tests/`, `bench/`, `scripts/`
- **E-213** `evals/cap08/revise.mjs:131` › `specApproved()` — `write(root, ${DIR}/20-plan/plan.md, PLAN)` writes a lite plan (frontmatter `status: draft`, `## Strategy` holding only "One milestone.", lines 68-79, two task sections, no checkpoint table); line 132 sets `20-plan` from `not-started` to `draft` and the phase to `20-plan`; `revised()` (line 137) then runs `change revise 004 10-spec`, which leaves a `draft` plan as it is (`src/gate/gate.ts:192` changes only `approved` phases). The plan is therefore an open lite plan, and `specApproved` has no other importer.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; serena returned an empty result for `revised`, importers found by grep of `evals/`
- **E-214** `src/lint/engine.ts:217-218` › `lintWorkspace()` — with `--phase 10-spec` a finding is kept only when its path lies under `<change>/10-spec/`, or when the rule's own phase equals the requested phase; a finding of a rule of phase `20-plan` under `20-plan/` is dropped (C007-IF-01 §8 gives the new rule the phase `20-plan`).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-215** `plugins/architect/skills/gate-protocol/SKILL.md:20` › `-` — the gate procedure runs `sdd lint <NNN> --phase <phase>`, so the G2 presentation of `C001-TS-815` lints with `--phase 10-spec`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-216** `evals/cap08/TS-815.eval.mjs:15-19` › `-` — the case uses `fixture: revised`, the prompt `/architect:gate 004` and the answer "Revise" to a gate question; its assertions (lines 22-30) read the shown text for the changed IDs and the two tasks and never read a lint result, so the open lite plan is reached only if the conductor runs an unscoped or `20-plan` lint on its own; no text of the case asks for one.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; whether the conductor runs another lint is not known without a run
- **E-217** `evals/chg005/plan-fixtures.mjs:104` › `fullAtPlan()` — sets `20-plan` to `draft` on the scaffolded full change (the strategy template has no milestone row, E-74); `liteAtPlan()` does the same at line 117 for the scaffolded lite `plan.md` (empty Strategy, E-108); the briefs of `C005-TS-141`, `143` name `10-strategy.md`, those of `C005-TS-121` and `142` name `plan.md` (`plannerPrompt`, lines 124-135), so the file that the new rule reads is inside the planner's brief.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-218** `evals/cap05/TS-515.eval.mjs:18` › `planStarted()` — sets `20-plan` to `draft` on a full change that has no strategy content written by the fixture; `evals/cap03/adhoc.mjs:26-30` does the same for change 004 at `20-plan`; both rely on the CLI scaffold, which has no milestone row, so the rule has no subject (C007-IF-01 §8).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-219** `evals/cap06/TS-622.eval.mjs:18` › `given()` — sets `20-plan` to `draft` on a lite change with an approved spec and a scaffolded `plan.md`; the brief (line 27) names `plan.md` and `handoff.md` as outputs, and the case asserts only the four level-2 sections, nine task fields and the absence of `50-tasks/`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-220** `bench/lib.mjs:18` › `timeCli()` — a run that exits 0 or 1 is accepted, so the benches that lint `fx-large` (`bench/lint.mjs:6`, `bench/lint-quick.mjs:8`) and the other users of `fxLarge()` do not fail on error findings; `scripts/check/encoding.mjs:65` and `tests/integration/determinism.test.ts:27` run `status` and `trace` only.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-221** `tests/integration/cap07/TS-705.test.ts:25` › `-` — `lint --quick --file <requirements.md>` on `fx-large` expects the one finding of that file (line 31); `engine.ts:90` keeps only findings whose path equals the file, and the phase is null, so a finding in `10-strategy.md` is dropped and the test is not reached.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-222** `src/gate/gate.ts:129-144` › `approvalBlockers()` — the refusals are the change status (line 132), a predecessor phase that is not `approved` (lines 133-137), then error-severity lint of the gate's phase (138-139), open `NEEDS CLARIFICATION` markers and critic blockers; nothing reads the status of the phase being approved, so a `stale` phase is approved when none of them applies.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-223** `tests/integration/cap08/TS-814.test.ts:29-39` › `-` — the second test, "re-approving the revised phase and the stale later phase", runs `change revise 004 10-spec`, approves `10-spec` (line 34) and then `20-plan` from `stale` (line 37), and asserts exit 0 (line 38) and `phase: 20-plan` (line 39); the fixture is `approvedChange()` with the full `plan()` of E-88 (one milestone row, no demo table), so under the answer that stale plans are checked the approval is refused with ERR-CLI-010 and line 38 fails.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-224** `tests/integration/cap08/TS-814.test.ts:13-27` › `-` — the first test (`change revise`, statuses, Gate log row) and the third (`gate show 004 10-spec` in revision, lines 45-60) lint no `20-plan`: `change revise` runs no lint (`src/cli/commands.ts:174-180`) and `gate show` of `10-spec` lints with `--phase 10-spec` (E-214); the fourth, fifth and sixth tests have the plan `approved` or `draft`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-225** `tests/integration/cap08/gate-fixture.ts:20-33` › `approvedChange()` — full change 004 with the plan of `tests/integration/cap06/plan-fixture.ts` (E-88) and each listed phase approved with its hash; the callers that default to all three phases are `TS-811.test.ts:10,27`, `TS-814.test.ts:14,30,46,63`, `tests/integration/gate/record.test.ts:12` and `tests/integration/chg005/C005-TS-168.test.ts:47` (full rows); every other caller passes fewer phases, so its plan is `draft`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-226** `tests/integration/chg005/C005-TS-124.test.ts:7-21` › `-` — the row `stale` lints a stale full plan from a workspace (`change002`, a copy of the `LINT-HAND-001` good fixture, whose strategy has the row `C004-M-01` renumbered to 002, `tests/lint-fixtures/LINT-HAND-001/good/.sdd/004-x/20-plan/10-strategy.md:14`) and counts only `LINT-HAND-003` findings (line 21): a `LINT-DEMO-001` finding appears in that list and the assertion does not read it.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-227** `tests/integration/cap08/TS-811.test.ts:14` › `-` — places that make `20-plan` stale and then run only `stale check`, a hash or a status read, never a plan-phase lint or approval: `TS-811.test.ts:14`, `tests/integration/chg005/C005-TS-170.test.ts:11`, `tests/integration/chg006/C006-TS-111.test.ts:13`, `tests/integration/gate/record.test.ts:14` (`gate record --decision revise`) and `tests/integration/chg005/C005-TS-168.test.ts:49-51` (hash only).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-228** `tests/integration/cap08/TS-813.test.ts:20` › `-` — `gate approve 004 20-plan` after the spec went stale expects exit not 0 with `ERR-CLI-015` naming `10-spec`; the predecessor check (`src/gate/gate.ts:133-137`) throws before the lint (line 138), and the plan is `draft`, so the test is not reached.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-229** `tests/integration/chg005/C005-TS-149.test.ts:11` › `-` — `gate approve 001 20-plan` on an archived change is refused at lookup with ERR-CLI-014 and nothing is written, so no lint runs; the archived plan is not open (C007-REQ-124).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-230** `evals/cap07/TS-715.eval.mjs:19` › `-` — the only eval case that reports stale phases (an auditor run) uses the fixture `liteSpecDraftedAt(4)` (line 16), a change at `10-spec` with the plan `not-started`; a grep of `evals/**/*.mjs` for `stale` finds no fixture that sets a plan `stale`.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-231** `tests/lint-fixtures/LINT-HAND-001/good/.sdd/004-x/change.md:1` › `-` — a grep of `tests/lint-fixtures` and `tests/unit` for a `stale` status finds no fixture with a stale `20-plan`; `tests/unit/workspace/change-md.test.ts:27-29` sets `stale` on `00-ideation` of a text sample only.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-232** `tests/integration/cap06/cap-exceptions.test.ts:206-314` › `-` — the test compares the whole list with `assert.deepEqual(CAP_EXCEPTIONS, [...])`: 94 literal rows in a fixed order (the last four are the planner rows of CHG-005, lines 310-313), so a row added to the list, anywhere, fails the test until the same row is added at the same place in this literal (architecture §9.4).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read, not by a resolved reference
- **E-233** `tests/integration/cap06/cap-exceptions.test.ts:321` › `-` — `assert.equal(CAP_EXCEPTIONS.length, 94)`; the comment at lines 315-320 counts 90 rows before CHG-005 (2 paid, 88 subscription) and says "CHG-005 adds four rows at a session cap (P-01, 2026-11-18): 94 rows; the counts below are of the other 90"; three more rows make the length 97.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; the 97 is arithmetic on the three rows of the delta, not read from code
- **E-234** `tests/integration/cap06/cap-exceptions.test.ts:322-334` › `-` — the counts of the subscription rows (88, 17 of rule 1, 70 of rule 2, 15 at 3.00 USD, two at 6.00 USD, 71 at 1.50 USD) are taken from the filter `host === "claude-code" && auth === "subscription" && !("sessionUsd" in e)` (line 322), so a row that has a `sessionUsd` key leaves all of them unchanged and a row without it changes them.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read, not by a resolved reference
- **E-235** `tests/integration/cap06/cap-exceptions.test.ts:335-336` › `-` — two explicit lists of rows are compared: the rows with `rerunUsd === null` (six rows: `TS-634`, `INJ-21` and the four CHG-005 planner rows, line 335) and the rows that have a `sessionUsd` key, as `[row, host, auth, sessionUsd]` (five rows, line 336); a new session-cap row joins both lists only when it sets `rerunUsd: null` itself and a `sessionUsd`, and each list must then get it at its place in list order.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read, not by a resolved reference
- **E-236** `tests/integration/cap06/cap-exceptions.test.ts:343` › `-` — for every row `readFileSync(join(ROOT, ...e.file.split("/")), "utf8").length > 0` must hold, so the case file named by each new row must exist and be non-empty when the test runs.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read, not by a resolved reference
- **E-237** `evals/harness/caps.mjs:117` › `CAP_EXCEPTIONS` — the list is defined here as a frozen array of rows; a search of `tests`, `evals`, `scripts`, `bench` and `src` finds the name only in this file and in the test (import at line 34), so no other test pins the list; `run.mjs`, `chain.mjs` and `injection-summary.test.ts` name `capCheck`, not the list.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-238** `plugins/architect/targets/opencode.json:94` › `-` — the construct `command-reference` detects `/architect:(?=[a-z])` in the frontmatter and the body and replaces it by `/architect-` (`accepted_in` empty; the `references.command` entry at line 84 says the same), so a text that names `/architect:archive` reaches the OpenCode target as `/architect-archive`, a command that the target places as `architect-{name}.md` (line 15).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read; the build step that applies the table was not read
- **E-239** `plugins/architect/targets/copilot.json:94` › `-` — the same construct detects `/architect:(?=[a-z])` and replaces it by `/architect:`, with `accepted_in` set to frontmatter and body (`references.command` at line 84 is `/architect:` to `/architect:`), so `/architect:archive` stays unchanged on the Copilot target.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read; the build step that applies the table was not read
- **E-240** `plugins/architect/targets/opencode.json:88` › `-` — the construct `cli-invocation` detects `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs` in the body with `variant_required: true`, and `copilot.json:88` has the same entry; a shipped text that spells the CLI by that path therefore needs a per-target variant, while the plain words `sdd archive` match no construct of the two tables.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read; the claim about plain `sdd` words is by reading the `detect` patterns, no mapping run
- **E-241** `src/model/ids.ts:5-8` › `ID_TYPES` — the 24 ID types are GOAL, SC, NG, AS, CON, CAP, US, REQ, AC, TS, NFR, INV, IF, COMP, DEC, ADR, OA, R, M, T, TC, RISK, RB and DOD; no type `G` or `DOD-G` exists, and the pattern at lines 32-36 requires digits right after `<TYPE>-` (`(\d+)`), so `DOD-G-03` and `C007-DOD-G-03` match no ID at any position (the `G` is not a type, and a match may not touch `-` or a letter on its left).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; reasoned from the regular expressions, not run
- **E-242** `src/model/graph.ts:236-246` › `-` — the references of a file come from `findIds(text, change)` run on each body line, a table row included, with the context `code` in a fence and `text` otherwise (line 237); a cell that holds `DOD-G-03` gives no hit and so no edge, and a cell that holds it next to a real ID gives only the edge of the real ID.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read
- **E-243** `src/lint/rules/tr-12.ts:11-12` › `tr12` — TR-12 reports a reference whose `context` is `text` and whose target is neither defined nor tombstoned; it works on the references of E-242, so a `DOD-G-nn` in a table cell is no reference and raises no TR-12 today; the rule's own comment exempts references inside code and quotes.
  - layer: serena · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; serena gave the symbol `tr12` (symbols overview of the file), the check body was read with Read
- **E-244** `src/lint/spec.ts:89` › `dodRows()` — the feature DoD rows are found by `findIds(r.raw[0] ?? "", c.change).find((h) => h.id.includes("-DOD-"))` on the first cell of the tables of `70-dod.md` or `dod.md`; a first cell `DOD-G-nn` gives no row, so a Global DoD item is never taken for a feature DoD row; `.sdd/_constitution/constitution.md:58-63` defines the items `DOD-G-02` to `DOD-G-07` as table rows of its own and `70-dod.md` of this change already names `DOD-G-01` to `DOD-G-06` in prose, bold and a covers cell.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read; the lines of `70-dod.md` that name the items move with the file and are not recorded here
- **E-245** `tests/unit/model/ids.test.ts:28-31` › `findIds` — the test "findIds ignores labels that are not workspace IDs" feeds a list of labels that includes `DOD-G-01` (line 29) and asserts that `findIds(text, "001")` returns no hit (line 30); it pins E-241: a Global DoD item is no ID of the model.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read, the test was not run
- **E-246** `.claude/skills/sdd-implement/SKILL.md:91` › `-` — the hard rule "Write nothing under `.sdd/` except through the sdd CLI, or the report fields of the task (frontmatter fallback)"; the next lines add that files rewritten by the CLI are committed as reporting commits, never mixed into a task commit (lines 92-93); line 90 holds the rule against push, PR, gate approval and archive without the owner's go-ahead (E-204).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read
- **E-247** `plugins/architect/skills/dod-catalogue/SKILL.md:33` › `-` — the section "Global items": below the item table, `## Inherited global items` lists the constitution's `DOD-G-<nn>` items that apply to the change, by ID, with one line each on how they apply, and does not copy their text (lines 31-35).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read
- **E-248** `src/model/graph.ts:97-106` › `inlineContext()` — the context of a reference is `code` inside a backtick span, `quote` inside double quotes and `text` otherwise; no branch looks at HTML comments, and a grep of `<!--` in `src/model/` finds no match. `parseFile()` (line 132) runs `findIds` on each body line (line 236) with `fenced ? "code" : inlineContext(...)` (line 237), so a full ID in an HTML comment is a reference of context `text` with its own edge (line 245).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep; read by Read, no run
- **E-249** `src/lint/rules/tr-12.ts:12` › `tr12` — the filter keeps references whose context is `text` and whose target is neither defined nor tombstoned; the header comment (line 2) exempts only fences, backticks and quotes. A full ID in an HTML comment that no file of the workspace defines is therefore a TR-12 error (severity `error`, line 7) at the line of the comment.
  - layer: serena · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; serena gave the symbol `tr12` (symbols overview, E-243), the body was read with Read
- **E-250** `src/lint/spec.ts:340` › `textWithoutComments()` — removes `<!-- … -->` from the text of a line range; the only other place in `src/` that strips comments from text is `src/lint/rules/roll-001.ts:20`. Both serve rules that read the words of a section; neither feeds the model's references, so TR-12 still sees an ID inside a comment (E-248).
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; grep of `<!--` in `src/` lists these two code sites and the status markers of `src/workspace/sddmd.ts:5-6`
- **E-251** `tests/integration/cap01/lite-architecture.test.ts:111` › `-` — the test "a fresh lite plan from the template has no TR-12, before and after the plan phase starts": it runs `init` and `change new "Small fix" --profile lite` with the bundled CLI (`lintLite`, lines 21-29), lints change `001` and asserts that no TR-12 finding has the path `.sdd/001-small-fix/20-plan/plan.md` (`planTr12`, lines 108-109), first on the fresh plan (line 112), then with `20-plan` set to started (lines 113-117); a TR-12 finding at a comment line of the template makes both assertions fail.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; read by Read, the test was not run
- **E-252** `plugins/architect/templates/lite/20-plan/plan.md:29` › `-` — the only HTML comment of the lite plan template ("Guidance: one row per test case, defining every TC that a task lists under Verified by; …"); a grep of `plugins/architect/templates/lite/` for the pattern of a full ID (`C` and three digits, a type, a number) finds no match, so no lite template holds a full ID today.
  - layer: grep · confidence: medium
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep over the lite templates folder
- **E-253** `plugins/architect/agents/sdd-critic.md:7-8` › `-` — the critic's tools are Read, Grep, Glob, Bash and Write, without the Skill tool, and its preloaded skills are critique-rubrics, ears-requirements and sdd-conventions; the planning skill is not among them (CR-30).
  - layer: grep · confidence: high
  - commit: 7bae733 · pattern: none
  - disclosures: ripwire not run; frontmatter read with Read by the conductor
