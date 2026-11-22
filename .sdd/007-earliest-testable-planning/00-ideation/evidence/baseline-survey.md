---
id: "C007-IDE-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-007"
phase: 00-ideation
status: draft
---
# CHG-007 — Baseline survey: how plans are cut today, and when past plans became demoable

Scope: the problem of `Q-meaning-01` and `Q-testable-01` in `../questions-log.md` (about 80% of the work packages
must be implemented before anything can be seen or tried; P-01 wants demoable increments along the milestones and
tasks). Commit surveyed: `b897028`. Layers: ripwire absent (`ripwire --version` exit 127, command not found), so
every entry carries `ripwire failed: exit 127`. Serena answered for the TypeScript reach question (E-14); the rest is
Markdown, JSON and test text read through grep and Read (layer 4, read to confirm). Nothing was run except read-only
`git`. No design is proposed; facts, measurements and candidate touch points only. Evidence is E-01 … E-33.

## 1. Baseline survey: what shapes a plan's cut and order

**Result in one line:** nothing in the planner's text, the templates, the rubric, the lint or the CLI mentions a demo,
a tangible result, a walking skeleton or testability as a criterion for milestone or task order. The only ordering
rules are dependency order and "milestone has a goal, an exit criterion and tasks". Grep of `plugins/architect`
(excluding the bundle) for `demo|tangible|walking|skeleton|vertical slice|checkpoint` finds nothing; `milestone`
appears only at the lines below. E-01.

| Layer of the workflow | What it says or enforces about order, testing, verification, demos | Where |
|---|---|---|
| Planning skill (planner's rules) | Plan says "how and in what order the change is built and verified, precisely enough that any implementer can start"; strategy has approach, "sequencing rationale", milestones each with goal, "exit criterion (checkable)" and task IDs; no rule on what the first milestone delivers | E-02 |
| Planning skill, tasks | Sections Intent, Targets, Preconditions, Step outline, **Verification (runnable commands)**, **Done when (checkboxes)**; task fits one session; every REQ has a task, every task a REQ/AC and a TS/TC; `depends_on` acyclic | E-03 |
| Planning skill, work breakdown, hand-off | Critical path = "longest chain of dependent tasks by estimate"; hand-off ordered list = "topological order of `depends_on`"; "Definition of change done" = all tasks done, DoD evidence, no open defect | E-04 |
| Planning skill, test plan | TS → TC with level (unit, integration, e2e, eval, manual); manual cases "name who executes them" | E-05 |
| Phase procedure `phase-plan` | Step 4 planner writes strategy, work breakdown and tasks; **step 5 test designer writes the test plan after it**; step 7 critic with the plan rubric; step 8 gate G3 | E-06 |
| Planner agent | Every requirement implemented by a task; `depends_on` acyclic; hand-off lists tasks "in dependency order"; the planner's skills are only `planning` and `sdd-conventions` | E-07 |
| Strategy template | Table "Sequencing rationale" (Decision, Reason, Source); table "Milestones" (ID, Name, Goal, Exit criterion, Tasks) | E-08 |
| Task template | Frontmatter incl. `milestone`; default Done-when boxes: "All test cases in `verified_by` pass", "Progress reported"; no demo/try-out slot | E-09 |
| Hand-off templates | Rules: tests of `verified_by` first, then implement, one commit per task; ordered task list "in topological order" | E-10 |
| Lite plan template | Sections Strategy, Tasks (fields Status … Done when), Test mapping, Risks; no milestone table (CHG-005 wrote one in prose inside Strategy) | E-11 |
| Plan rubric (critic) | P1 requirements covered · P2 targets, verification, done-checks · **P3 "dependency graph is acyclic and milestones are coherent"** · P4 scenario → planned test · P5 hotspots · P6 rollout · P7 ADRs | E-12 |
| Constitution quality bar | Test levels unit/integration/eval "at the tiers of `C001-ADR-003` (dev, milestone, release)"; no demo or manual-try rule | E-13 |
| Implementer skill `sdd-implement` | Picks "the first task that is `todo` and whose `depends_on` are all `done`" walking the ordered list; tests first; verify with the task's Verification; never reads `milestone` | E-15, E-16 |

### Lint rules for plans (`src/lint/rules/`, registry `index.ts:66-73`, E-14, E-17)

| Code | Severity | Checks | Does not check |
|---|---|---|---|
| `LINT-PLAN-001` | error | milestone row of `10-strategy.md` has non-empty goal, exit criterion, at least one task ID (E-18) | what the exit criterion says; whether it is runnable; lite plans (no strategy file) |
| `LINT-TASK-001` | error | Targets table has a row; Verification has **a list item** (any text); Done when has a checkbox (E-19) | that a step is runnable or visible |
| `LINT-TASK-004` | error | frontmatter keys (12), status and estimate values, six headings in order; lite fields (E-20) | a `milestone` that exists in the strategy; unknown extra keys are allowed |
| `LINT-TASK-002/003/005` | warn/warn/error | long code blocks; done without commit; more than one archive-task marker | — |
| `TR-06`, `TR-07`, `TR-11` | error | REQ has a task; task links REQ/AC and TS/TC; no dependency cycle, no missing dependency (E-21) | any order beyond acyclicity |
| `LINT-HAND-001/002/003` | error | hand-off sections; every non-dropped task listed once with its path and **after its dependencies**; install line (E-22) | order quality |
| `TR-14`, `TR-15`, `LINT-OBS-001` | warn/warn/error | risk and observability links | — |

- `TaskInfo` (the lint's model of a task) holds id, path, status, dependsOn, implements, satisfiesAc, verifiedBy,
  components, commit, lite, archiveTask: **no `milestone` field**, so the milestone of a task is never compared with
  the strategy table. Milestone IDs are defined only in `10-strategy.md` (`src/model/graph.ts:81`). E-23.
- The CLI `sdd task set` reads and writes only `status` and `report` (state machine
  `todo → in-progress → done`, `done → in-progress`); it warns on unfinished dependencies at `done`; it has no
  milestone or checkpoint concept. `sdd trace` coverage rows are TR-01 … TR-08 plus the TR-11 verdict (E-24).
- Lite → full upgrade copies a fixed field set into task frontmatter and maps only Strategy, Test mapping, Risks to
  files; a new lite task field or lite section is dropped on upgrade unless the map changes (E-25).
- Archive-task marker is the precedent for an optional task key added without breaking old plans: `archive_task: true`
  (full) / `- **Archive task:** true` (lite), at most one per change (E-03, E-26).

### Implementer skill and generated targets

- `sdd-implement` lives in the repository's own `.claude/skills/sdd-implement/` (tracked: `SKILL.md` and five
  `references/*.md`); it is **not** under `plugins/architect/` and no target mapping or wiring mentions it
  (grep: only its own two files). Its hand-off precedence: the change's `handoff.md` Rules and Reporting protocol
  override the skill (`SKILL.md:18-24`). E-15, E-27.
- Hosts: Copilot and OpenCode packages are generated from `plugins/architect/`; both mappings set agent
  `"skills": "inline"` (`copilot.json:33`, `opencode.json:33`), and the wiring folders hold no variant for `planning`,
  `phase-plan`, `critique-rubrics` or the templates (they rewrite only plugin-root paths, template reads become
  `sdd template show`). A text change in those skills and templates therefore reaches all three hosts with no mapping
  change. `skills-portability.test.ts:10` lists `planning` and `phase-plan`. E-28.

## 2. Measurement on past plans

**Method.** Hand-off order = the "Ordered task list" of each plan's `handoff.md` (the order an implementer works,
E-16). "Tasks before X" = entries listed before the task that delivers X; share = that count / entries in the list.
Tasks added by later revisions are included (the plans are the final archived state). Dates: `report.completed_at`
of the task files and `docs/milestone-log.md`; many tasks share one date, so dates show only coarse pace.
**All classifications below are inference from task titles, Intent, Targets and Verification text of the tasks cited;
no plan was re-run.**

**Criteria for "tangible" (stated explicitly).** Counted: something P-01 can run, open or connect to and read a
result from without reading test code.
- **A, runnable:** any shipped command, server or file produces output when run (a `--version` print counts).
- **B, own feature visible:** the first output that exercises something this change adds, on real input.
- **C, headline result:** the change's stated goal observable end to end, in the real host or environment.
- Not counted: test passes, spike or evidence records, internal refactors, documents, lint exit codes alone.

### 2.1 CHG-001 `001-architect-agent-suite` (full; 67 entries in hand-off order, 1 dropped; E-29)

| Milestone | Name | Tasks (hand-off #) | Completed | Exit criterion type (E-30) |
|---|---|---|---|---|
| `M-1` | Spikes and scaffolding | 7 (1-7) | 2026-10-10 | documents: spike verdicts |
| `M-2` | Deterministic CLI core | 19 (8-26) | 2026-10-10/11 | `sdd lint` exits 0 on the repo; tests |
| `M-3` | Conductor, ideation/spec agents | 11 (27-37) | 2026-10-11 | evals at milestone tier; **toy change reaches G2** |
| `M-4` | Code intelligence, architecture, planning agents | 4 (38-41) | 2026-10-11 | tests; **toy change reaches G3** |
| `M-5` | Hooks, guards, archive | 5 (42-46) | 2026-10-11 | corpora 100%, injection evals |
| `M-6` | Packaging and quality gates | 15 (47-61) | 2026-10-11 to 10-28 | `npm run check` green, routing, NFRs |
| `M-7` | Release and dogfood | 6 (62-67) | 2026-10-13 to 11-16 | release evidence, dogfood, archive |

| First tangible (tier) | Delivering task | Hand-off # | Tasks before | Share |
|---|---|---|---|---|
| A: `sdd version` prints a version | `T-001` scaffolding | 1 | 0 | 0% |
| B: first feature command, `sdd init` writes a workspace | `T-013` | 11 | 10 | 14.9% |
| B: `sdd lint` engine runs | `T-018` | 16 | 15 | 22.4% |
| B: `sdd lint` clean on this repository (M-2 exit) | `T-028` | 26 | 25 | 37.3% |
| C0: first agent can answer (conductor) | `T-030` | 28 | 27 | 40.3% |
| C: ideation → spec loop complete (M-3 exit: toy change to G2) | `T-039` | 37 | 36 | 53.7% |
| C: plan phase added (toy change to G3) | `T-043` | 40 | 39 | 58.2% |
| C: installable plugin finalised | `T-060` | 47 | 46 | 68.7% |
| C: proven on real changes (dogfood) | `T-073`, `T-074` | 65, 66 | 64 | 95.5% |

- The plan chose this order on purpose: option 1 of `C001-ADR-001` "Spikes → CLI core → agents → rest"; options
  "Agent vertical slice first" and "Thin slice of everything, then deepen" were listed and not chosen; consequence
  recorded: "no end-to-end agent demonstration before M-3" (E-31).
- Pace: 46 of 67 tasks (through `M-5`) were completed on 2026-10-10 and 10-11; the exit criteria of `M-3` and `M-4`
  (toy change to G2/G3, evals at milestone tier) were **deferred by P-01 on 2026-10-11** and closed on 2026-11-07 and
  2026-11-08, 27 to 28 days later (E-32). The demoable part of the exit criterion was the part that slipped.
- Inference: P-01's "80%" is not the first-output point (15% to 40%) but the point at which the headline can be tried
  by a person in the real host (54% to 95%).

### 2.2 CHG-002 `002-multi-platform-targets` (full; 83 entries in hand-off order, numbered 0-82; E-29)

| Milestone | Name | Tasks | Completed (`T-0nn` files) |
|---|---|---|---|
| `M-01` | Spikes S-07/S-08, npm name, eval auth | 4 | 2026-10-17 to 10-18 |
| `M-02` | Shared guard and CLI deltas | 14 | 2026-10-16 to 10-18 |
| `M-03` | MCP server and `architect-sdd` tarball ("tested without a host") | 9 | 2026-10-18 to 10-19 |
| `M-04` | Generator and the two target packages | 15 | 2026-10-18 to 10-19 |
| `M-05` | Workflow on every host | 3 | 2026-10-19 |
| `M-06` | Verification tooling, catch-up and fix tasks | 20 | 2026-10-18 to 10-28 |
| `M-07` | Release evidence and release | 20 (`T-051`, `T-052` have no completion date) | 2026-10-21 to 11-16 |

Counts by task frontmatter `milestone` (85 task files; `T-051` and `T-052` are not in the hand-off list, probably
dropped, status not read). Tasks
`T-053` and higher were allocated after the first block `T-001 … T-052` (strategy §1 narrates the revisions); how
many existed at first approval was not measured.

| First tangible (tier) | Delivering task | List position | Tasks before | Share |
|---|---|---|---|---|
| A: `sdd --version` bare form | `T-004` | 6 | 5 | 6.0% |
| A/B: Claude Code guard accepts bare `sdd` (closes `D-011`) | `T-008` | 10 | 9 | 10.8% |
| B: new CLI command `sdd template show` | `T-012` | 15 | 14 | 16.9% |
| B: MCP server a client can connect to (stub handlers) | `T-016` | 19 | 18 | 21.7% |
| B: `npm pack` tarball of `architect-sdd` | `T-022` | 25 | 24 | 28.9% |
| B: `npm run generate -- --target opencode` writes the package | `T-029` | 33 | 32 | 38.6% |
| B: `sdd install copilot` installs the Copilot package | `T-058` | 39 | 38 | 45.8% |
| C: first session of the generated package in a real host (OpenCode paid smoke run) | `T-044` | 51 | 50 | 60.2% |
| C: P-01-style manual VS Code checklist run | `T-050` | 80 | 79 | 95.2% |

- Dates: 2026-10-18 and 10-19 hold `M-02` to `M-05`; the first manual VS Code run is 2026-11-13 and the release
  2026-11-16, four weeks after the shared code (E-33). The spike `T-002` (list 4) did exercise Copilot in VS Code
  by hand on 2026-10-17, as a spike record, which tier C does not count.
- The `M-03` goal text says the tarball is "tested without a host"; its exit criteria are scenarios passing against
  the tarball (automated, E-30).

### 2.3 CHG-005 `005-0-1-1-fixes` (lite; 25 task sections in hand-off order; E-29)

Lite plans give milestones no ID: the plan names five milestones by number inside Strategy (`plan.md:73-83`).

| Milestone | Name | Tasks | Completed | Exit criterion type |
|---|---|---|---|---|
| 1 | Dogfood base | 2 (`T-001`, `T-002`) | 2026-11-17 | **a command output** (`stale check 005`) |
| 2 | CLI and template fixes | 8 | 2026-11-17/18 | scenarios pass in `npm run check` (automated) |
| 3 | Agent text and evals | 6 | 2026-11-18 | 25 eval scenarios meet the floor |
| 4 | Release 0.1.1 | 7 | 2026-11-19 to 11-22 | **command outputs** (`npm view … version`, release record) |
| 5 | Close | 2 | 2026-11-22 | evidence document, archive folder exists |

| First tangible (tier) | Delivering task | Hand-off # | Tasks before | Share |
|---|---|---|---|---|
| B: lite plan hash rule; `stale check` stays approved after `task set` (M1 exit, run in `T-002`) | `T-001`/`T-002` | 2 | 1 | 4.0% |
| B: `sdd template show` prints the versioned install line | `T-003` | 3 | 2 | 8.0% |
| B: archive precondition honours the marker | `T-008` | 8 | 7 | 28.0% |
| B: `sdd hash 001 10-spec` works on an archived change | `T-009` | 9 | 8 | 32.0% |
| C: all five fixes present and tryable by hand (last fix task is `T-012`) | `T-012` | 13 | 12 | 48.0% |
| C: eval floor proves the agent-text fixes | `T-014`, `T-015` | 15, 16 | 14 | 56.0% |
| C: manual Copilot VS Code runs | `T-018` | 20 | 19 | 76.0% |
| C: release 0.1.1 on both hosts | `T-021` | 23 | 22 | 88.0% |

- Fixes with agent behaviour (new-change round, pre-phase round) can be tried by hand once `T-010` and `T-012` are
  done (list 11 and 13); their proof is the paid eval floor, which the plan deliberately places after all text and
  code is final ("Evals once, on final text", Strategy rule 5; E-29). Dates: 12 of 25 tasks were done on 2026-11-17.
- Verification lines of `T-001` and `T-003` are `npm test` and `npm run check`; only `T-002` has runnable CLI
  commands in Verification. Inference: a runnable demonstration exists earlier than the plan asks anyone to run it.

### 2.4 Cross-plan facts

- Test plans: manual-level test cases are 4 of 251 table rows in CHG-001 and 20 of 325 in CHG-002 (1.6% and 6.2%;
  rows counted by `| manual |` and TC-ID pattern, approximate). Verification of nearly every CHG-001 task ends in
  the same line "Run `npm run check` … and `sdd lint`" (E-34).
- Milestone exit criteria across the three plans are mostly "tests/evals pass"; commands whose output is read
  appear in CHG-005 `M1`/`M4`, CHG-001 `M2`, and the toy-change criteria of CHG-001 `M3`/`M4` (E-30, E-32).
- No plan contains a field, section or checkpoint that names what P-01 can try at a milestone (inference from E-08,
  E-09, E-11 and the three plans).

## 3. Touched modules and blast radius preview

Languages and size (tracked files, refresh of the CHG-005/006 surveys): TypeScript CLI in `src/`, tests in `tests/`
(`*.test.ts`, run by `node --test`), evals in `evals/` (paid, `*.eval.mjs`), plugin text in `plugins/architect/`,
version `0.1.1` in `plugins/architect/.claude-plugin/plugin.json`. Commands (unchanged from the earlier surveys):
`npm run build` (bundles `src/cli.ts` into the tracked `plugins/architect/scripts/sdd.mjs`), `npm test` (build + tests),
`npm run check`, `npm run generate`, `npm run package`, `npm run eval`. E-35.

**Candidate touch points (facts, not a design).** Text only: `skills/planning/SKILL.md`, `skills/phase-plan/SKILL.md`,
`agents/sdd-planner.md`, `skills/critique-rubrics/SKILL.md` (P-rows), templates `full/20-plan/{10-strategy,
50-tasks/T-…,40-work-breakdown,handoff}.md` and `lite/20-plan/{plan,handoff}.md`, test designer (test plan levels),
and the repository-local `sdd-implement` (E-15). With fields or rules: `src/lint/rules/<new>.ts` + `index.ts`,
`src/lint/spec.ts` (`TaskInfo`), `task-004.ts` (keys), `src/workspace/upgrade.ts`, rebuilt bundle, `CHANGELOG.md`,
living spec `.sdd/_living/CAP-planning.md` (`C001-REQ-601`, `C001-REQ-602`).

| Area | Fact | Evidence |
|---|---|---|
| Hotspots (commits touching the file) | `src/lint/rules/index.ts` 10, `src/lint/spec.ts` 6, `planning/SKILL.md` 2, `critique-rubrics/SKILL.md` 2, `hand-off` full template 2, `sdd-planner.md` 1, `phase-plan/SKILL.md` 1, `upgrade.ts` 1 | E-36 |
| New lint rule | Needs a module, an entry in `RULES`, and `tests/lint-fixtures/<CODE>/{bad,good}/.sdd/…` (test fails for a rule without both; every fixture folder must belong to a rule) | E-37 |
| Existing lint tests | `TS-601`, `TS-602`, `TS-603`, `TS-604`, `TS-619`, `TS-620` (cap06) and `TS-907` (cap09) use `plan-fixture.ts`; `chg005/C005-TS-122…125`, `144`, `145`, `176` cover hand-off and archive-marker rules | E-38 |
| Worked-example tests | `plan-fixture.ts:79` `workedExample(code)` lints a copy of the archived CHG-001 plan; used by `TS-602`, `TS-611`, `TS-615`, `TS-617`, `TS-619`, `TS-620`. A new rule that flags plans lacking a new field would flag CHG-001 if it is added to such a test; an optional key (as `archive_task`) does not | E-39 |
| Template pins | `tests/unit/workspace/templates.test.ts:35-40` pins the file list of both profiles (a new template file needs the list updated); `npm-staging.test.ts:116-120` pins **line numbers** 23 and 26 of the full hand-off and 24 and 25 of the lite hand-off, so a line inserted above the Reporting protocol block breaks it; `tarball-check.test.ts:98-110` reads the lite plan and full hand-off from the tarball | E-40 |
| Skill/rubric text pins | no test pins `planning`, `phase-plan` or the plan rubric lines; `skills-portability.test.ts:10` only lists them; critic evals pin the requirement rubric (12 rows) but not `P1 … P7` | E-41 |
| Lite → full upgrade | `PLAN_MAP` maps only Strategy, Test mapping, Risks; `taskFile()` copies a fixed field list; `TS-125` exercises the upgrade | E-25 |
| Evals for the planner | `evals/cap06/planner.mjs` (relay and brief), `TS-609` (12 tasks, 3 milestones, WBS), `TS-622` (lite plan structure), `impact.eval.mjs`; `evals/chg005/C005-TS-141…143`, `plan-fixtures.mjs`, `archive-marker.mjs` (planner and archive marker); `evals/toy/toy-g3.eval.mjs`, `chain.mjs` (whole chain to G3, about 58 USD in 2026-11, E-32); routing evals `plugins/architect/evals/route-planner-01…03`, `notroute-planner-01`. Per-run cap 0.50 USD, 5 USD per task of the autonomy memory applies to any new eval | E-42 |
| Hosts | Shared text reaches Claude Code, Copilot and OpenCode with no mapping change (E-28); `sdd-implement` reaches none of the generated targets | E-27, E-28 |
| Size limits | `SKILL.md` body ≤ 24,000 characters, agent ≤ 64,000 (constitution NFR defaults) | E-13 |

Open facts for specification, not decided here: whether the lite template gets any milestone section (it has none);
whether a new task key is optional or required (existing archived plans, CHG-001 and CHG-002, lack it); whether
`sdd-implement` is in scope (see questions).

## Evidence

- **E-01** `plugins/architect/skills/planning/SKILL.md:1` › `-` — grep of `plugins/architect` (bundle excluded) for demo, tangible, walking skeleton, vertical slice, checkpoint finds no match; `milestone` appears only at E-02, E-03, E-08, E-09, E-12 lines and in README/agent descriptions.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-02** `plugins/architect/skills/planning/SKILL.md:8-14` › `Strategy (10-strategy.md)` — plan says how and in what order; milestones with goal, exit criterion (checkable) and task IDs.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-03** `plugins/architect/skills/planning/SKILL.md:35-47` › `Tasks (50-tasks)` — body sections incl. Verification (runnable commands) and Done when (checkboxes); size, TR-06, TR-07, TR-11 rules; archive task marker lines 44-47.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-04** `plugins/architect/skills/planning/SKILL.md:49-55` › `Work breakdown` — Mermaid per milestone, critical path by estimate (lines 51-54); hand-off ordered list in topological order (lines 83-85); Definition of change done (line 95).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-05** `plugins/architect/skills/planning/SKILL.md:56-59` › `Test plan` — levels unit, integration, e2e, eval, manual; manual cases name who executes them.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-06** `plugins/architect/skills/phase-plan/SKILL.md:31-49` › `Steps 4 to 7` — planner writes strategy, work breakdown, tasks; test designer writes the test plan after (step 5); critic with the plan rubric (step 7).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-07** `plugins/architect/agents/sdd-planner.md:8-24` › `-` — frontmatter `skills: planning, sdd-conventions`; rules: every requirement implemented, acyclic `depends_on`, hand-off in dependency order, digest lists milestones, task count, critical path.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-08** `plugins/architect/templates/full/20-plan/10-strategy.md:10-18` › `-` — sections Approach, Sequencing rationale (Decision, Reason, Source), Milestones (ID, Name, Goal, Exit criterion, Tasks).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-09** `plugins/architect/templates/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md:7` › `-` — `milestone` frontmatter key (line 7); default Done-when boxes at lines 36-37; sections lines 21-34.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-10** `plugins/architect/templates/full/20-plan/handoff.md:12-37` › `-` — Rules (tests of `verified_by` first; commit per task), Reporting protocol block (lines 21-27), ordered task list header (lines 34-37).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-11** `plugins/architect/templates/lite/20-plan/plan.md:10-34` › `-` — lite sections Strategy, Tasks, Test mapping, Risks; no milestone table; task fields Status to Done when.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-12** `plugins/architect/skills/critique-rubrics/SKILL.md:131-136` › `Rubric — plan` — P1 to P7; P3 "milestones are coherent".
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-13** `.sdd/_constitution/constitution.md:28-48` › `Quality bar` — test levels at tiers dev, milestone, release (line 35-36); skill and agent size limits (line 48).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-14** `src/lint/spec.ts:303` › `tasks()` — referenced by `hand-002`, `task-001`, `task-002`, `task-003`, `task-004`, `task-005`, `tr-06`, `tr-07`, `tr-11`, `tr-15` and `src/trace/matrix.ts`.
  - layer: serena · confidence: high
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based, 1 added
- **E-15** `.claude/skills/sdd-implement/SKILL.md:52-66` › `The loop` — select next ready task, load, start, tests first, implement, verify, commit, report; precedence lines 18-24 (hand-off Rules override); grep of the skill folder for milestone, demo, skeleton finds no match.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-16** `.claude/skills/sdd-implement/references/task-loop.md:12-24` › `1. Select` — walks the ordered task list top to bottom, first task `todo` with all `depends_on` done; archive task last; lines 53-62 tests first, 77-86 verify.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-17** `src/lint/rules/index.ts:66-73` › `RULES` — registry order: TR-01 to TR-15, generic, spec rules, then plan rules `plan001`, `task001` to `task005`, `tc001`, `risk001`, `roll001`, `hand001` to `hand003`, `obs001`, `gate001`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-18** `src/lint/rules/plan-001.ts:15-33` › `plan001` — checks only non-empty goal, exit criterion and a `-T-` ID per milestone row; skips changes without a started plan or without `10-strategy.md`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-19** `src/lint/rules/task-001.ts:19-22` › `emptySections()` — Verification passes with any list item, Done when needs a checkbox item, Targets needs a table row.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-20** `src/lint/rules/task-004.ts:7-13` › `KEYS` — 12 required keys incl. `milestone`; statuses; estimates S, M, L; six headings; no check of unknown keys.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-21** `src/lint/rules/tr-11.ts:14-55` › `tr11` — cycle detection and missing dependency; the only graph rule on `depends_on`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-22** `src/lint/rules/hand-002.ts:46-55` › `hand002` — order check compares each task's list position with its `depends_on`; lines 41-45 completeness and uniqueness.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-23** `src/lint/spec.ts:275-295` › `TaskInfo` — no milestone member; `src/model/graph.ts:81` defines `M` IDs in `10-strategy.md`; a grep of `src/` for `milestone` finds only `task-004.ts:7` and `upgrade.ts:92`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-24** `src/tracking/task.ts:12-21` › `TRANSITIONS` — statuses and transitions; `setTask()` (lines 113-143) writes `status` and `report`; unfinished dependencies at done are warned (line 140). `src/trace/matrix.ts:163-165` coverage rows TR-06 to TR-08.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-25** `src/workspace/upgrade.ts:52-56` › `PLAN_MAP` — maps Strategy, Test mapping, Risks; `taskFile()` (lines 75-106) writes the fixed frontmatter list.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-26** `src/model/archive-task.ts:4` › `-` — optional archive-task marker read by LINT-TASK-005 and the archive preconditions (precedent for an optional key).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-27** `.claude/skills/sdd-implement/references/hosts.md:1` › `-` — repository-local skill; `git ls-files .claude/skills` lists six files; a grep of the repository (archive, worktrees, eval results excluded) for `sdd-implement` finds only `SKILL.md` and `hosts.md` of the skill itself.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-28** `plugins/architect/targets/copilot.json:33` › `agent_fields` — `"skills": "inline"` (same at `opencode.json:33`); wiring folders hold no variant for planning, phase-plan, critique-rubrics; `tests/integration/cap02/skills-portability.test.ts:10` lists planning and phase-plan.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-29** `.sdd/_archive/001-architect-agent-suite/20-plan/handoff.md:82-150` › `Ordered task list` — 67 entries; CHG-002 list `.sdd/_archive/002-multi-platform-targets/20-plan/handoff.md` has 83 entries numbered 0-82; CHG-005 `.sdd/_archive/005-0-1-1-fixes/20-plan/handoff.md` has 25; CHG-005 Strategy rules at `plan.md:19-67` (rule 5 "Evals once, on final text" lines 53-55).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; entry counts from the numbered list rows; milestone of a task from its frontmatter `milestone` line
- **E-30** `.sdd/_archive/001-architect-agent-suite/20-plan/10-strategy.md:40-48` › `Milestones` — exit criteria of `M-1` to `M-7`; CHG-002 table at `.sdd/_archive/002-multi-platform-targets/20-plan/10-strategy.md:128-134` (`M-03` goal "tested without a host"); CHG-005 table at `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:77-83`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; some CHG-002 table lines are too long to print and were read in part (the first, fourth and seventh milestone rows were not read in full)
- **E-31** `.sdd/_archive/001-architect-agent-suite/20-plan/20-decisions/ADR-001-build-order.md:20-34` › `-` — five options, option 1 chosen; "Agent vertical slice first" and "Thin slice of everything, then deepen" not chosen; negative consequence "no end-to-end agent demonstration before M-3" (line 34).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-32** `docs/milestone-log.md:9-10` › `-` — P-01 deferred the exit criteria of `M-3` and `M-4` on 2026-10-11; closed 2026-11-07 and 2026-11-08; toy change reached G3 on cfg-full in 16 chained sessions, 58.17 USD notional.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-33** `.sdd/_archive/002-multi-platform-targets/20-plan/50-tasks/T-050-vscode-checklist-run.md:1` › `-` — `completed_at: 2026-11-13` for the manual VS Code run; `T-055` (Copilot release) and `T-075` (publish) 2026-11-16; tasks `T-004` to `T-049` 2026-10-18 to 10-21. Dates read with a grep of `completed_at` over `50-tasks/` of CHG-001, CHG-002 and the Completed-at lines of the CHG-005 plan.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; completion dates are report values entered by implementers
- **E-34** `.sdd/_archive/001-architect-agent-suite/20-plan/60-test-plan.md:1` › `-` — rows matching `| manual |`: 4 in CHG-001 and 20 in CHG-002 (`002-…/20-plan/60-test-plan.md`); rows matching a TC-ID row pattern: 251 and 325. Verification of CHG-001 tasks (for example `T-012`, `T-013`, `T-014`, `T-030`) ends with the shared line "Run `npm run check` … and `sdd lint`".
  - layer: grep · confidence: low
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; counts are line matches, not parsed tables
- **E-35** `package.json:12-22` › `scripts` — build, typecheck, test, check, replay, bench, eval, package, smoke:npm, generate; version 0.1.1 at `plugins/architect/.claude-plugin/plugin.json:3`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-36** `src/lint/rules/index.ts:1` › `-` — commits touching each file (`git log --oneline -- <file> | wc -l`): index.ts 10, spec.ts 6, planning SKILL 2, critique-rubrics SKILL 2, full hand-off template 2, sdd-planner 1, phase-plan SKILL 1, upgrade.ts 1.
  - layer: grep · confidence: high
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; churn proxy only; history of the repository may be shorter than the work done
- **E-37** `tests/unit/lint/fixtures.test.ts:31-50` › `-` — every registered rule needs `tests/lint-fixtures/<code>/{bad,good}/.sdd`; every fixture folder must belong to a rule; the bad fixture must report the code, the good must not.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-38** `tests/integration/cap06/TS-601.test.ts:1` › `-` — tests naming plan lint codes: `TS-601`, `TS-602`, `TS-603`, `TS-604`, `TS-619`, `TS-620`, `tests/integration/cap09/TS-907.test.ts`, `tests/integration/chg005/C005-TS-122` to `C005-TS-125`, `C005-TS-144`, `C005-TS-145`, `C005-TS-176` (count of code mentions: 57 in 15 files).
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; `--test-gate` unavailable, so reach is by grep of test folders
- **E-39** `tests/integration/cap06/plan-fixture.ts:74-93` › `workedExample()` — lints a copy of the archived CHG-001 folder; used by seven test files of cap06.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-40** `tests/integration/npm-build/npm-staging.test.ts:116-120` › `-` — pins line 23 and 26 of the full hand-off and lines 24 and 25 of the lite hand-off; `tests/unit/workspace/templates.test.ts:35-40` pins the template file list; `tests/integration/npm-build/tarball-check.test.ts:98-110` reads plan templates from the tarball.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; `--test-gate` unavailable
- **E-41** `evals/cap07/TS-711.eval.mjs:1-17` › `-` — pins 12 requirement-rubric rows R1 to R12; grep of tests and evals for the plan rubric (P1 to P7) and for planning-skill line numbers finds none.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; absence claim from grep
- **E-42** `evals/cap06/planner.mjs:1-22` › `plannerRun()` — planner eval relay; sibling evals `TS-609.eval.mjs`, `TS-622.eval.mjs`, `impact.eval.mjs`, `evals/chg005/C005-TS-142.eval.mjs` (archive marker) and the toy chain `evals/toy/toy-g3.eval.mjs`; routing evals `plugins/architect/evals/route-planner-01` to `-03`.
  - layer: grep · confidence: medium
  - commit: b897028 · pattern: none
  - disclosures: ripwire failed: exit 127; `--test-gate` unavailable

```json questions
{ "questions": [
  { "id": "Q-scope-01", "topic": "scope",
    "question": "Is the implementer side in scope: should CHG-007 also change the repository-local `sdd-implement` skill (for example, stopping at a milestone for P-01 to try the result), or only the plan side (planner text, templates, rubric, lint)?",
    "why_it_matters": "`sdd-implement` is not part of the shipped plugin or the Copilot and OpenCode packages (E-27), so it decides whether the change touches one more deliverable and a separate set of files; today the implementer follows hand-off order and never reads milestones (E-15, E-16).",
    "blocking": true, "material": true, "candidates_considered": 4,
    "options": [
      { "label": "Plan side only (Recommended)", "rationale": "Planner text, templates, rubric and lint change; the implementer keeps walking the ordered list, so the demoable order is carried by the plan itself and the change stays inside shipped artifacts.", "recommended": true },
      { "label": "Plan side and sdd-implement", "rationale": "Adds a checkpoint behaviour at milestones for P-01 to try the result; touches a repository-local skill that no target ships, and its proof needs an implementer session." }
    ],
    "rejected": [
      { "label": "sdd-implement only", "reason": "Does not change how plans are cut, which is the stated problem." },
      { "label": "A new shipped implementer skill in the plugin", "reason": "Larger scope than the problem; a dedicated implementation framework is already named as the successor of this stop-gap skill." }
    ],
    "source_refs": ["E-15", "E-16", "E-27"] },
  { "id": "Q-scope-02", "topic": "scope",
    "question": "Do lite plans fall under the change, given that the lite plan template has no milestone section and the milestone lint rule skips them?",
    "why_it_matters": "Decides whether the lite template, the lite task fields and the lite-to-full upgrade mapping are in scope or only the full profile (E-11, E-18, E-25).",
    "blocking": true, "material": true, "candidates_considered": 4,
    "options": [
      { "label": "Full and lite profiles (Recommended)", "rationale": "CHG-005, a lite plan, shows the same late-testable shape (all five fixes tryable only after about half the tasks), and its planner already wrote milestones by hand.", "recommended": true },
      { "label": "Full profile only", "rationale": "Smaller blast radius: the lite template, the lite fields and the upgrade mapping stay unchanged." }
    ],
    "rejected": [
      { "label": "Lite profile only", "reason": "The two largest plans measured are full plans." },
      { "label": "Guidance in the planning skill only, no template change", "reason": "Does not give lite plans a place to state the checkpoint; recorded as a possible later narrowing, not a separate scope." }
    ],
    "source_refs": ["E-11", "E-18", "E-25", "E-29"] }
] }
```
