---
id: "C020-PLAN-HOTSPOTS"
artifact: plan/impact
change: "CHG-020"
phase: 20-plan
status: draft
---
# CHG-020 — Hotspots

Files that CHG-020 changes and that are changed often or by an open task of another change; the overlap with CHG-018 (in progress), CHG-004 (paused,
resumes after this block) and CHG-010 (approved plan, code later) by file and by task; the order that follows for the planner; and the places where
the tree or the other plans differ from what the spec assumed. Evidence continues at E-171 (shared by the three impact files).

## 1. Method and disclosures

- Commit `e9c2c25`. **ripwire is absent** (exit 127), so `ripwire --hotspots` gave no answer; Serena answered reference queries for five symbols
  (`blast-radius.md`); no LSP tool. Churn is the number of commits that touched a file (`git log --oneline -- <file> | wc -l`, one call per file, measured now);
  size is not measured except where a count was cheap; complexity was not measured. Every entry carries `ripwire failed: exit 127`.
- **The working tree holds uncommitted work of CHG-018** (`C018-T-007`, see section 2). The conductor and the implementer share one directory and one branch.
- A path is in the first table when CHG-020 changes it and it has at least 7 commits, or an open task of another change changes it too, or a line pin or an anchor can break.
  **`TR-15` reads the column `File` of the first table**: a task whose Targets cell names one of these paths needs a risk that references the task or one of its components.
  The later tables use other headers on purpose.
- Task IDs of other changes stand in backticks; they are no IDs of this change.

## 2. State of the three other changes

| Change | Done | In progress | Todo | What it means for CHG-020 |
|---|---|---|---|---|
| CHG-018 | `C018-T-001` to `C018-T-006` | `C018-T-007` (uncommitted guard, corpus, tables, reports, bundle) | `C018-T-008` to `C018-T-014` | CHG-020 starts after the commit that records `sdd archive 018` (`C018-T-014`; C020-DOD-017) |
| CHG-004 | `C004-T-001` to `C004-T-008`, `C004-T-010` to `C004-T-019`, `C004-T-053` | none | `C004-T-020` to `C004-T-052`; `C004-T-009` is `blocked` (it waits for P-01's G0 amendment) | CHG-004 stays paused until the last task of CHG-020 is done (ideation §4.1 G-5) |
| CHG-010 | none | none | all; `C010-T-002` (docs only) may run beside | no code commit of CHG-010 before 0.2.0 is published and CHG-004 and CHG-013 are archived |

(E-171, E-172, E-173.)

## 3. Ranking

Order: number of other changes that edit the file, then churn, then reach, then pins.

| File | Churn | Size and reach | Components | Also changed by | Risk |
|---|---|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | 94 | tracked bundle; every test that spawns the CLI reads it | C020-COMP-008, C020-COMP-009, C020-COMP-010, C020-COMP-012 | CHG-018 `C018-T-007` to `C018-T-011` (now, uncommitted); CHG-004 `C004-T-042`, `C004-T-049`; every `src/` task of CHG-010 | a conflict is solved by a build, never by merging text; each commit that changes `src/` or the corpus carries the rebuilt bundle |
| `src/cli/commands.ts` | 40 | 774 lines; 1 caller of `checkOptions()`; `ROWS` read by `run.ts` and 3 tests | C020-COMP-008, C020-COMP-009, C020-COMP-010 | CHG-010 `C010-T-003`, `C010-T-004`, `C010-T-005`, `C010-T-006`, `C010-T-014` to `C010-T-016`, `C010-T-018`, `C010-T-019`, `C010-T-021`, `C010-T-023`, `C010-T-024`; none of CHG-018 or CHG-004 is open on it | highest churn; clean in the tree now; CHG-020 comes first, CHG-010 starts from it |
| `tests/integration/cli/frontend.test.ts` | 30 | mirror tests read contract files; runs every row | C020-COMP-011 | CHG-010 `C010-T-003` (the same lists), `C010-T-016` (waiver test) | both changes edit `ERRORS_MD` and `SDD_CLI_MD`; CHG-020's entry lands first |
| `evals/harness/run.mjs` | 22 | 5 test files import it | C020-COMP-013 | none open | the one place where the case field `followUp` is passed |
| `tests/guards/bash-corpus.json` | 15 | about 7,760 lines in the tree, 799 cases | C020-COMP-012 | CHG-018 `C018-T-007` to `C018-T-011`; CHG-010 `C010-T-031`, `C010-T-033` to `C010-T-035` | next free ID is known only after the last CHG-018 commit; each added case rewrites four reports and the bundle |
| `evals/harness/session.mjs` | 14 | 1 caller of `runClaudeCodeSession()` | C020-COMP-013 | none open | the stream input is the only place that sends a prompt |
| `src/cli/errors.ts` | 12 | catalogue mirrored by `frontend.test.ts` | C020-COMP-009 | CHG-010 `C010-T-004`, `C010-T-006`, `C010-T-012` to `C010-T-016`, `C010-T-019`, `C010-T-023`, `C010-T-024` (ERR-CLI-024 to ERR-CLI-036) | ERR-CLI-037 sits above the reserved range; no renumbering |
| `tests/integration/cap01/constructs.test.ts` | 12 | pins conductor lines 49, 63, 64, 69 | C020-COMP-001 | CHG-004 `C004-T-023`; CHG-010 `C010-T-028`, `C010-T-029` | an inserted line above 73 moves 4 pins |
| `plugins/architect/targets/copilot.json` (and `opencode.json`) | 10 | tables, anchors of 15 variants; five fixture copies | C020-COMP-003 | CHG-004 host-package tasks `C004-T-020`, `C004-T-023`, `C004-T-025`, `C004-T-026`, `C004-T-027`, `C004-T-029`; CHG-018 `C018-T-007` to `C018-T-010` (`opencode.json`); CHG-010 `C010-T-026` to `C010-T-029`, `C010-T-032`, `C010-T-033` | regenerate with `npm run generate -- --target copilot --target opencode`; neither side generates while the other has uncommitted generator rules or texts |
| `tests/integration/cap01/wiring.test.ts` | 9 | pins `interview-protocol` 136, `gate-protocol` 99, conductor 19 | C020-COMP-002 | CHG-004 `C004-T-023`, `C004-T-026`; CHG-010 `C010-T-026` to `C010-T-029`; CHG-018 `C018-T-002` (done: lines 13 and 16 to 18 of `sdd-conventions`) | every text edit above a pinned heading moves a constant |
| `plugins/architect/agents/sdd-conductor.md` | 7 | 80 lines; 5 pinned lines | C020-COMP-001 | CHG-004 `C004-T-023`, `C004-T-025`, `C004-T-027`; CHG-010 `C010-T-028` (a rule "on times" too) | see section 6 |
| `plugins/architect/skills/interview-protocol/SKILL.md` | 7 | wiring heading at 136; inlined by the conductor | C020-COMP-002 | CHG-004 `C004-T-023`; CHG-010 `C010-T-028` | `wiring.test.ts:159` constant |
| `evals/harness/caps.mjs` and `tests/integration/cap06/cap-exceptions.test.ts` | not measured (two files) | row at `caps.mjs:143`; counts pinned at `cap-exceptions.test.ts:326-338` | C020-COMP-013 | CHG-004 `C004-T-021` (two rows of `CAP_EXCEPTIONS`); CHG-010 `C010-T-037` runs the test | both changes move the same counts |
| `docs/releases/opencode/0.0.1/replay-opencode-permissions.json` (and three more reports) | 13 (CHG-018 evidence `E-209`) | four files, each lists every case | C020-COMP-012 | every corpus or guard commit of CHG-018 and CHG-010 | rewritten at each corpus commit; large diffs, no review value |
| `SAFETY.md` | 5 | sections 3, 4 and 8 | C020-DOD-015 (text) | CHG-018 `C018-T-012` (sections 3, 4, 8); CHG-010 `C010-T-035` (section 4) | CHG-018 writes first; no test reads it |
| `plugins/architect/targets/copilot/wiring/gate-protocol.md` | 4 | Copilot variant; pinned lines 28 | C020-COMP-002 | CHG-010 `C010-T-029`; CHG-004 `C004-T-026` ("host variants unchanged") | `question-variants.test.ts:245-247` |
| `plugins/architect/skills/gate-protocol/SKILL.md` | 3 | heading at 99; inlined by the conductor | C020-COMP-002 | CHG-004 `C004-T-023`, `C004-T-025`, `C004-T-026`; CHG-010 `C010-T-029` | `wiring.test.ts:275` |
| `plugins/architect/targets/mapping-table.schema.json` | 2 | read by the generator and one test | C020-COMP-003 | none open | a contract copy: the test compares it after the patch |
| `bench/guards.mjs` | 4 | 8 inputs, 50 runs | none (C020-DOD-013) | CHG-018 `C018-T-013` runs it; CHG-004 `C004-T-042` runs it | not named by a component; see section 8 |
| `plugins/architect/commands/revise.md` | 1 | no reader in tests | C020-COMP-002 | CHG-004 `C004-T-026`; CHG-010 `C010-T-029` | one new step; `PLG-DUP-001` |
| `plugins/architect/hooks/hooks.json` | 1 | pinned by `TS-1122.test.ts` | C020-COMP-008 | none open | one file, one pin |
| `CHANGELOG.md` | 2 | entry 0.2.0 | C020-DOD-015 (text) | CHG-018 `C018-T-012`; CHG-004 `C004-T-049`; CHG-010 `C010-T-062` (0.3.0) | the first change to reach the entry makes it |
| `.sdd/_constitution/glossary.md` | not measured | rows of Domain terms | C020-DOD-016 (text) | CHG-018 `C018-T-014`; CHG-004 `C004-T-052`; CHG-010 `C010-T-065` | written by hand after `sdd archive 020` |

## 4. Overlap with CHG-018 (open tasks `C018-T-007` to `C018-T-014`)

| Touched file | CHG-018 task | Status | What it does there | CHG-020 consequence |
|---|---|---|---|---|
| `tests/guards/bash-corpus.json` | `C018-T-007`, `C018-T-008`, `C018-T-009`, `C018-T-010`, `C018-T-011` | `C018-T-007` in progress, uncommitted (`BG-794` to `BG-799`) | cases for every rule; `BG-360`, `BG-569`, `BG-577`, `BG-581`, `BG-664`, `BG-671`, `BG-672`, `BG-673` change | the six cases of `sdd now` take the next free IDs after `C018-T-011`; the allowed list of 186 cases stays (E-174) |
| four replay reports, bundle | the same five tasks | the same | "closing steps of a guard commit" (build, package, four replays with `--version 0.0.1`, `npm run check`) | the corpus commit of CHG-020 runs the same closing steps, the OpenCode replay included (E-175) |
| `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json`, three fixture tables | `C018-T-007`, `C018-T-008`, `C018-T-010` | `C018-T-007` in progress | `GLOB_GAPS` rows, rules, the `serena-launch` row | CHG-020 adds `tools` keys to the same JSON files, not rules; both regenerate, so `npm run generate` leaves the tables unchanged after each commit (E-176) |
| `tests/integration/cap02/permissions.test.ts` | `C018-T-007`, `C018-T-010` | in progress | the "Check before the OpenCode replay" filter `/^C01[38]-/` and `REPLAYED_GIT` | CHG-020 cases are allowed `sdd now` and refused `sdd` cases, no refused `git` case, so the filter needs no entry (E-177) |
| `SAFETY.md`, `CHANGELOG.md` | `C018-T-012` | todo | sections 3, 4, 8; a line in the 0.2.0 entry | CHG-020 writes after it (C020-DOD-015) |
| `.sdd/_constitution/glossary.md`, `_living/` | `C018-T-014` | todo | the archive and the glossary rows | CHG-020's own archive comes later; the files differ in rows |
| `tests/replay/expect.ts`, `tests/replay/adapter.ts` | `C018-T-004` (done), `C018-T-007` (adapter, uncommitted) | adapter changed in the tree | rule 7a for a case with a session folder | CHG-020 cases carry no `cwd` and need no new rule |

CHG-018 changes no file that C020-COMP-001 to C020-COMP-005 or C020-COMP-013 name; it changes `src/hooks/guard-bash.ts`, which CHG-020 does not.

## 5. Overlap with CHG-004 (`C004-T-020` and later, `todo`)

| Touched file | CHG-004 task | What it does there | CHG-020 consequence |
|---|---|---|---|
| `plugins/architect/agents/sdd-conductor.md` | `C004-T-023`, `C004-T-025`, `C004-T-027` | the pack in the brief ("lines 19, 49, 64 and 69 keep their text and number"); line 44 changed in place; the host mark | CHG-020 keeps the lines 19, 49, 63, 64 and 69 where they are (new rules go below line 72) so that these three tasks start from the numbers they state (E-178) |
| `plugins/architect/skills/gate-protocol/SKILL.md` | `C004-T-023`, `C004-T-025` (§2), `C004-T-026` | open findings above the wiring section; `sdd check` in place of the auditor; the correction path | CHG-020 edits §3 to §5 and the wiring section; `C004-T-023` and `C004-T-026` move the line-99 constant of `wiring.test.ts:275` from the state CHG-020 leaves (E-178) |
| `plugins/architect/skills/interview-protocol/SKILL.md` | `C004-T-023` | the batching rule; "the pin at line 136 and its anchor move with the edit" | the state after CHG-020 is the start: whatever line 136 has become (E-178) |
| `plugins/architect/commands/revise.md` | `C004-T-026` | `--kind` passed through; the correction steps; at most 10 lines shared with an agent body | CHG-020 adds its confirmation step first; the text of `C004-T-026` goes around it (spec, "What the plan must know") (E-179) |
| `plugins/architect/targets/copilot.json`, `opencode.json`, `tests/integration/cap01/wiring.test.ts`, `constructs.test.ts` | `C004-T-020`, `C004-T-023`, `C004-T-025` to `C004-T-027`, `C004-T-029` | pins and anchors moved with each text edit; each runs `npm run generate` | CHG-020 does the same for its edits, in the same commit, and is done before the first of them (E-178) |
| `evals/harness/caps.mjs`, `tests/integration/cap06/cap-exceptions.test.ts` | `C004-T-021` | two rows of `CAP_EXCEPTIONS` with `sessionUsd` 1.5 and `rerunUsd` null | CHG-020 removes the row `TS-226-blocking`; the counts at `cap-exceptions.test.ts:326-338` (97 rows, 88, 17, 15) change in both tasks, CHG-020 first (E-180) |
| `plugins/architect/scripts/sdd.mjs`, bundle | `C004-T-042` (rebuild, final implementation commit), `C004-T-049` | `npm run build` | CHG-020 commits come before `C004-T-042`; a source or corpus commit after it moves it (`C004-RISK-024`) (E-181) |
| `evals/` paid runs | `C004-T-022`, `C004-T-030` to `C004-T-039`, `C004-T-044` to `C004-T-047` | sessions copy the plugin from the working tree and need a clean tree | CHG-020's own paid runs (C020-DOD-008, C020-DOD-009) run before `C004-T-020`, when none of these runs; the regression evals of `C004-T-044` then run on the changed conductor (E-182) |
| `SAFETY.md`, `CHANGELOG.md`, glossary | `C004-T-049`, `C004-T-052` | 0.2.0 entry; archive merge | CHG-020 adds its line to the 0.2.0 entry or makes it, as `C018-T-012` does (E-183) |
| `.sdd/_living/CAP-gates.md` | `C004-T-052` | the archive replaces `C001-REQ-805`, `C001-REQ-812` and `C001-REQ-813` by their MODIFIED requirements | **collision** with C020-REQ-113: section 8, point 1 (E-184) |

## 6. Overlap with CHG-010 (all `todo`)

CHG-010 starts its code only after 0.2.0 is published and CHG-004 and CHG-013 are archived (E-185), so there is no parallel edit of a file; the overlap is in content, and the
spec's "Items for CHG-010's revision" lists what CHG-010's revision must take over.

| CHG-010 task | Touched file (shared with CHG-020) | What CHG-020 has done by then |
|---|---|---|
| `C010-T-003` | `src/cli/commands.ts` row `now`; `frontend.test.ts` lists | `sdd now` and the list entry exist; the task shrinks |
| `C010-T-004`, `C010-T-016` | `src/cli/commands.ts`, `src/cli/errors.ts`, the four gate commands | the text check stands in `checkOptions()`; the options CHG-010 adds (`--reason`, `--waive-note`, file forms) take the check after the file form |
| `C010-T-023`, `C010-T-024` | `src/cli/errors.ts`, `gateApprove()` | ERR-CLI-037 is taken; no renumbering |
| `C010-T-027` | `scripts/check/tools.mjs`, `agents-if09.test.ts`, `plugins/architect/targets/*.json` | the delta reader exists; CHG-010's `C010-IF-012` §1 joins the readers after the table of C020-IF-001 |
| `C010-T-028`, `C010-T-029` | conductor, `interview-protocol`, `gate-protocol`, the two Copilot variants, `gate.md`, `revise.md`, pinned lines 19, 49, 63, 64, 69 and 99 | the texts start from CHG-020's; the rule "on times" of `C010-T-028` and the clock rule of C020-REQ-105 name the same verb |
| `C010-T-031`, `C010-T-033` to `C010-T-035` | corpus, `guard-bash.ts`, `SAFETY.md` section 4 | the snapshot `tests/fixtures/chg010/bash-corpus-before.json` of `C010-T-031` holds CHG-020's six cases |
| `C010-T-036`, `C010-T-064` | the stand-in `sdd` of `C010-ADR-005`; the clean-profile run of `sdd now` | the bundle has `now` and `guard-schedule` (spec, "Items for CHG-010's revision") |
| `C010-T-037` | `unit/evals`, `cap06/cap-exceptions` | runs the test whose counts CHG-020 and `C004-T-021` have changed |
| `C010-T-062`, `C010-T-065` | `CHANGELOG.md`, glossary | after the entries of CHG-018, CHG-020 and CHG-004 |

## 7. Order that follows, and what the plan must respect

1. **Start condition.** `C018-T-014` is committed (`sdd archive 018` done; C020-DOD-017). The tree is clean for `src/`, `tests/guards/`, `docs/releases/` and `plugins/`: no uncommitted work of another session
   (closing step 1 of a guard commit). Until then the plan of CHG-020 can be written and approved but no implementation commit of CHG-020 is made.
2. **First task: the live tests** (spec, "What the plan must know"; C020-DOD-011). Its record is committed before the first commit that changes the conductor's tool line or `plugins/architect/hooks/hooks.json`; it changes no file of the product.
3. **Contract and tool line before anything that reads them.** The wider key pattern and the `json patch` reader of `schema-copies.test.ts`, the five fixture tables and the two tables with four keys, the reader of row A0 (`scripts/check/tools.mjs`, `agents-if09.test.ts`) and the conductor's tool line belong in one
   commit or in this order, since each of them fails alone: the line without the keys stops the generator (`ERR-GEN-001`), the keys without the schema fail validation (`ERR-GEN-004`), the line without the reader fails `PLG-TOOLS-001`.
4. **The CLI block, one commit per link of the chain** on `src/cli/commands.ts`: marks module, `now` (with the mirror lists), the text check with ERR-CLI-037, the hook core and `guard-schedule` with `hooks.json` and `TS-1122.test.ts`. Each runs `npm run build` and commits the bundle. `frontend.test.ts` is edited once for the list of contract
   files, in the first of these tasks that needs it.
5. **The corpus commit** (six cases of `sdd now`): after the commit that builds `now`; it runs the closing steps of a guard commit of `C018-T-005` to `C018-T-011`, with the four reports and the OpenCode replay (exit non-zero allowed, every difference named by a row of `GLOB_GAPS`).
6. **Texts last among the code tasks**, as CHG-004 does (its strategy: "Plugin texts last among code tasks"): conductor, gate-protocol, interview-protocol, gate command, revise command, the two Copilot variant files, the install notes with the gap rows; each commit runs `npm run generate -- --target copilot --target opencode` and both structure checks and
   moves the pins it shifts. Keep conductor lines 19, 49, 63, 64 and 69 where they are; edit lines 69-72 in place and add lines below 72.
7. **Eval runner and rows** (`followUp`, the runner test at no cost, the rows of C020-TS-131 and C020-TS-133 under C020 IDs, the removal of `TS-226-blocking`) before the paid runs; the paid runs (C020-DOD-008, C020-DOD-009) on a clean tree and the committed bundle, on P-01's subscription with notional costs (Q-runauth-01 of 10-spec), at most $0.50 a run, no run while a paid session of CHG-004 is under way.
8. **Manual records** (C020-DOD-012) on the plugin built at the final commit; then `SAFETY.md` and `CHANGELOG.md`; then the review records; then the archive (`sdd archive 020`) and the glossary rows by hand.
9. **All of it before `C004-T-020`** (C020-DOD-017). The last implementation commit of CHG-020 is the one before that task's first commit; CHG-004's final implementation commit (`C004-T-042`) is later anyway.

## 8. Open points for the planner, and one for P-01

1. **Archive collision on `C001-REQ-812`.** C020-REQ-113 is `MODIFIED C001-REQ-812` (spec, line 289) and `C004-REQ-310` of CHG-004 is `MODIFIED C001-REQ-812` too
   (`.sdd/004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-03-gates/requirements.md:96`; `C004-T-052` lists `C001-REQ-812` among the entries its archive replaces). `sdd archive` replaces the cited living entry and writes a History row; for the
   second change the cited ID is absent and no row of that change exists, so `src/archive/plan.ts:318-325` adds the blocker "`C001-REQ-812` (cited by …) is not in `_living/`" and the archive stops. Whichever of the two archives second is blocked. The order of the work puts CHG-020's archive first (or later, if the plan places it after `C004-T-052`).
   The plan cannot settle this alone: one of the two approved specs must cite the entry that the other leaves (see the question below). No other living requirement is cited by two open changes (Grep of `MODIFIED C001-REQ-` over the active changes: CHG-010 cites 801, 803, 807, 808, 809, 816, 817; CHG-004 cites 805, 812, 813; CHG-020 cites 222, 223, 812) (E-184).
2. **`bench/guards.mjs` is outside the components.** C020-DOD-013 asks for at least 100 runs per input of `guard-schedule`; the bench has 8 inputs for the two other guards and 50 timed runs in total (E-186). The plan needs a task or a clause for the new inputs and the run count, and for `bench/results/` (a run writes a file that the guard tasks of CHG-018 delete after each run, `C018-T-007` step 3).
3. **Corpus ID.** The spec's "from `BG-794`" is a fact of `2fa32b2`; the working tree is at `BG-799` and `C018-T-008` to `C018-T-011` add more (E-174). The plan states the rule "the next free ID after the last commit of CHG-018" and the test of C020-TS-115 finds the cases by their note, not by number.
4. **The sixth hook command and `PLG-HOOK-001`.** `scripts/check/hooks.mjs` passes any command that starts with the prefix and holds no operator; the new row `guard-schedule` has none, so the check needs no change; `TS-1122.test.ts` does (E-187).
5. **Conductor and skill sizes.** `PLG-SIZE-001` and `TGT-SIZE-001` (24,000 characters per skill, 64,000 per agent with its preloaded skills) cannot be measured with the allowed commands here; the plan puts a measurement into the task that adds the texts (E-188).
6. **The rule "on times" of `C010-T-028`.** CHG-010 plans a hard rule on times in the conductor; C020-REQ-105 is the clock rule. One of them must refer to the other when CHG-010 starts; the plan of CHG-020 names `sdd now` as the only verb (E-189).

## 9. Where the tree or the other plans differ from the spec

- **Corpus count and next ID**: section 8 point 3.
- **`ToolSearch` in the conductor's body**: the detector `tool-search` rewrites it per host, so a body rule that names it differs in the three packages (C020-TS-109 compares them). The tool line is front matter and is not scanned (blast radius 3.1).
- **`tests/integration/cap01/tables.test.ts:63` does not force the usage tool's key** (it skips `mcp__` names); `frontmatter.test.ts:63-77` does, for every table it loads.
- **The row of C020-IF-001 has seven cells**, the archived row six; both readers (`scripts/check/tools.mjs`, `agents-if09.test.ts`) read cell 5 as the tools and the test reads cell 6 as the skills.
- **`cap-exceptions.test.ts` counts rows** (97 rows, 88 subscription rows, 17 of rule 1, 15 at 3.00 USD): the spec names the file but not these counts (C020-DOD-010 says "pin those rows and nothing else new").
- **Pins the spec names hold at `e9c2c25`**: conductor lines 19, 49, 63, 64, 69; `wiring.test.ts:159`, `:203`, `:275`; `constructs.test.ts:163`, `:278-279`, `:336-337`, `:364`; `question-variants.test.ts:245-247`; `TS-1122.test.ts:18`; `frontend.test.ts:20-21`; `schema-copies.test.ts:24` (E-190).

## 10. Evidence

- **E-171** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:535` › `-` — `C018-T-007` in-progress (535), `C018-T-008` (577), `C018-T-009` (615), `C018-T-010` (649), `C018-T-011` (693), `C018-T-012` (733), `C018-T-013` (761), `C018-T-014` (801) `todo`; `C018-T-001` to `C018-T-006` `done`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-172** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-020-author-ids-and-lint.md:8` › `-` — `status: todo`; frontmatter `status` of every task file: `done` for `C004-T-001` to `C004-T-008`, `C004-T-010` to `C004-T-019`, `C004-T-053`; `blocked` for `C004-T-009`; `todo` for `C004-T-020` to `C004-T-052`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-173** `.sdd/010-reliable-records-and-role-tools/20-plan/handoff.md:19` › `-` — `C010-T-002` changes only `docs/` and can run now; "C010-T-001 and all others: 0.2.0 is published, and CHG-004 and CHG-013 are archived"; Grep of the task files for `status: done|in-progress|blocked` finds none
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-174** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:546` › `-` — `C018-T-007` to `C018-T-011` edit `tests/guards/bash-corpus.json` (lines 550, 590, 627, 669, 705); the corpus ends at `BG-799` in the tree (`tests/guards/bash-corpus.json:7763`) and at `BG-793` at HEAD; the allowed list of 186 cases is pinned by `tests/guards/bash-corpus.test.ts`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; corpus differs from HEAD
- **E-175** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:115` › `-` — "Closing steps of a guard commit": status check (1), typecheck and build (2), `npm run package` (3), the four replays each with `--version 0.0.1` (4; the OpenCode replay needs the pinned OpenCode 1.18.31 and a non-zero exit is expected), reports check (5), `npm run check` (6), demo run, one commit and the byte check of the bundle (7)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-176** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:549` › `-` — `C018-T-007`, `C018-T-008` and `C018-T-010` edit `scripts/generate/emit/opencode-permissions.ts` (`GLOB_GAPS`, `bashRules()`), `plugins/architect/targets/opencode.json` and the three fixture tables under `tests/fixtures/targets/`; `C018-T-010` ends with "`npm run generate` leaves the four tables unchanged after the commit" (line 688)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-177** `tests/integration/cap02/permissions.test.ts:384` › `-` — the "Check before the OpenCode replay" filters notes with `/^C01[38]-/` and refused `git` commands; `REPLAYED_GIT` at 380 holds `BG-795` in the tree; CHG-020's six cases are `sdd` commands with notes of `C020-REQ-104`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; `permissions.test.ts` differs from HEAD (uncommitted)
- **E-178** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-023-conductor-round-rules.md:36` › `-` — `C004-T-023` edits the conductor ("lines 19, 49, 64 and 69 of the conductor keep their text and number"), `interview-protocol` ("the pin at line 136 … moves with the edit"), `gate-protocol` ("`SKILL.md:99` of `wiring.test.ts:275` moves with the edit"), `wiring.test.ts`, `constructs.test.ts`, `copilot.json`, `opencode.json` (lines 34-37); `T-025-audit-by-check-command.md:33` the conductor line 44; `T-027-range-rules.md:33` the conductor's host mark
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-179** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-026-correction-path.md:34` › `-` — modifies `commands/revise.md` ("`--kind` passed through; the correction steps; no more than 10 lines shared with an agent body (`PLG-DUP-001`)") and `gate-protocol` ("the wiring section and its host variants unchanged"; line 33); status todo
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-180** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-021-pair-case-and-spend-script.md:32` › `-` — modifies `evals/harness/caps.mjs` › `CAP_EXCEPTIONS`: two rows with `sessionUsd` 1.5 and `rerunUsd` null; `tests/integration/cap06/cap-exceptions.test.ts:326-341` pins 97 rows, 88 subscription rows, 17 of rule 1 and the list of rows with a session cap; `evals/harness/caps.mjs:143` is the `TS-226-blocking` row
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-181** `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md:56` › `-` — C004-T-042 is the final implementation commit; a commit of any other task that changes a file outside `.sdd/` and `docs/` after it moves it and runs `C004-T-042` and `C004-T-043` again (`C004-RISK-024`, lines 62-64)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-182** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:175` › `-` — "Paid sessions of CHG-004": each session copies the plugin from the working tree and needs a clean tree; the sessions are those of `C004-T-022`, `C004-T-030` to `C004-T-039`, `C004-T-044` to `C004-T-047`; `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-044-release-regression-evals.md:41` lists the ten regression evals of `C005-ADR-002` that run on the final implementation commit
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-183** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-049-release-commit.md:35` › `-` — `CHANGELOG.md` entry 0.2.0 for CHG-004, CHG-006, CHG-007; `T-052-archive-chg004.md:32` the glossary merge by `sdd archive`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-184** `.sdd/004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-03-gates/requirements.md:96` › `C004-REQ-310` — `Delta: MODIFIED C001-REQ-812` (also `C004-REQ-311` MODIFIED `C001-REQ-813` at 106 and `C004-REQ-312` MODIFIED `C001-REQ-805` at 116); `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md:289` C020-REQ-113 `Delta: MODIFIED C001-REQ-812`; `src/archive/plan.ts:312-326` blocks the second archive of a cited ID; `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-052-archive-chg004.md:32` lists `C001-REQ-812`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-185** `.sdd/010-reliable-records-and-role-tools/20-plan/handoff.md:19` › `-` — see E-173; the other CHG-010 tasks named in section 6 are read from `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/` (`T-003:29-31`, `T-004:32-34`, `T-016:32-33`, `T-024:31`, `T-027:31-32`, `T-028:29-32`, `T-029:29-33`, `T-031`, `T-033`, `T-035:31`, `T-062:31`)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-186** `bench/guards.mjs:10` › `INPUTS` — eight inputs, `guard-path` and `guard-bash` only; line 33 takes 50 timed runs round robin; 4 commits on the file; `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:558` deletes the result file of each bench run
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-187** `scripts/check/hooks.mjs:21` › `-` — `PLG-HOOK-001`: each command starts with `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"` and holds none of `&&`, `||`, `;`, `|`, `>`, `<`, `$(`, backtick (spec evidence E-66)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-188** `scripts/check/size.mjs:7` › `PER_SKILL` — the limits of `PLG-SIZE-001`; recorded sizes at 0.1.1 in the CHG-004 baseline (conductor preload 47,867 characters, `gate-protocol` 8,114): not re-measured on today's tree; characters are not measurable with the allowed commands
  - layer: grep · confidence: low · commit: e9c2c25 · disclosures: ripwire failed: exit 127; figures of an earlier survey
- **E-189** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-028-conductor-records.md:29` › `-` — the conductor gets "hard rules on the shell, on reviews, on times and on record commits"; pins on lines 19, 49, 63, 64 and 69 are named at line 32
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-190** `tests/integration/cap11/TS-1122.test.ts:18` › `-` — spot check of the pins that the spec names: `TS-1122.test.ts:18`, `wiring.test.ts:159`, `:203`, `:275`, `constructs.test.ts:163`, `:278`, `:336`, `:364`, `question-variants.test.ts:245-247`, `frontend.test.ts:20-21`, `schema-copies.test.ts:24` were read at these lines
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
