---
id: "C010-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Hotspots

Churn, size and reach of the files that `blast-radius.md` and `regression-set.md` list; the files that several components of CHG-010 change
and that CHG-004 or CHG-013 also change; a proposed chain of edits; what must be finished first; and every place where today's code differs
from `../../10-spec/evidence/spec-evidence.md` or architecture §9. This is the repeated survey of the shared files that ideation §9 asks for
before G3. It continues the numbering at E-270; the refresh at `997780ad` (§1, last bullet) adds E-304 to E-307.

## 1. Method and disclosures

- Commit `c5159ac`. HEAD moved from `1cc0822` during this step (`C013-T-003` committed as `da6c61d`, `C013-T-004` in progress); the code
  areas equal HEAD in the working tree. **ripwire is absent** (exit 127), so `ripwire --hotspots` was not available; Serena failed to connect
  and no LSP tool was offered. Churn is the number of commits that touched the file (`git log --oneline -- <file>`, piped to `wc -l`; the
  repository has 1,164 commits); size is the number of non-empty lines (Grep count mode); fan-in comes from `blast-radius.md`. **Complexity was
  not measured**: no tool for it is on the ladder, so the column gives size and fan-in. Every entry carries `ripwire failed: exit 127; serena
  failed: not connected`.
- Character sizes of the plugin texts could not be measured (no tool counts characters); the sizes below are lines, and the budget
  figures are those of the CHG-004 hotspots file (E-271).
- A path is in the first table when CHG-010 touches it and it has at least 7 commits, or at least 10 importing or reaching files, or a size
  budget that its edit uses, or a line pin that its edit can break, or when CHG-004 or CHG-013 changes it too. **`TR-15` reads the column
  `File` of the first table**: a task whose Targets cell names one of these paths needs a risk that references the task or one of its
  components. The second table uses another header on purpose.
- The Component column names the realizing component (architecture §2); the planner replaces it by task IDs in step 4.
- "Also changed by" names the open tasks of CHG-004 (from `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/`, 10 of 53 done: `C004-T-001` to
  `C004-T-008`, `C004-T-010`, `C004-T-011`; `C004-T-012` blocked, the rest `todo`) and of CHG-013 (`C013-T-001` to `C013-T-003` done, `C013-T-004`
  in progress, `C013-T-005` to `C013-T-007` `todo`; E-279). Task IDs of both stand in backticks; E-278 holds the CHG-004 statuses.
- Uncommitted edits of other sessions (named, ignored): the `.sdd/` files listed in `blast-radius.md` §1.
- **Refresh at `997780ad` (revision of this plan: D-002 to D-005 and the overlaps with CHG-020).** "Also changed by" now names CHG-018 (archived at `d62f5116`, 2026-12-13; tasks
  `C018-T-001` to `C018-T-014` done) and CHG-020 (ships in 0.2.0; `C020-T-001` to `C020-T-005` done, `C020-T-006` in progress with an uncommitted edit of `src/cli/commands.ts`,
  `C020-T-007` to `C020-T-016` `todo`; E-304, E-305). Churn, size and line figures of the rows that name them were measured again at `997780ad` and show the old figure
  in brackets where the row changed; figures of the other rows are those of `c5159ac`. CHG-004 has since finished `C004-T-012` to `C004-T-019` (and `C004-T-053`), with `C004-T-009`
  `blocked` and `C004-T-020` to `C004-T-052` open (E-278 is the earlier status); this file's CHG-004 task lists are history and stay. The first table gains the rows `src/gate/commit.ts`
  and `src/io/agent-folder.ts` with `guard-path.ts`, which CHG-018 changed. ripwire is absent (exit 127); Serena answered `find_referencing_symbols` for `commitPreconditions` and
  `decideBash` (blast radius E-283, E-286); all other figures are grep, `git log … | wc -l` (one call per file) and `git diff --stat`.

## 2. Ranking

Order: number of other changes that edit the file, then churn, then fan-in, then pin or budget.

| File | Churn | Size and reach | Components | Also changed by | Risk |
|---|---|---|---|---|---|
| `src/cli/commands.ts` | 41 commits (31 at `c5159ac`) | 765 non-empty lines; `COMMANDS` read by `run.ts`, the guard (through the writing table), 4 test files; every `sdd` call runs through it | C010-COMP-001, C010-COMP-006, C010-COMP-009, C010-COMP-010, C010-COMP-013 | CHG-004: `C004-T-012`, `C004-T-013`, `C004-T-014`, `C004-T-015`, `C004-T-017` (rows, handlers `gateApprove`, `changeRevise`, `gateRecord`; all done); CHG-013: `C013-T-004` (`guardBash`, done: it passes `{ caller: "claude-hook" }`); CHG-018 (archived): `C018-T-006` (`gateApprove` hands `g.changeDir` to `commitPreconditions`, one line); CHG-020 (in 0.2.0): `C020-T-004` (rows `now` and `guard-schedule`, their handlers and `guardScheduleFault`, done), `C020-T-006` (the text check in `checkOptions()` :815-821, in progress, uncommitted) | **High.** Six new commands, `-file` options on about 20 rows, the replacement of the text check's own lists and five rewritten handlers in the file that CHG-004 edits in five more tasks and CHG-020 in its last CLI task; the most edited source file after the bundle. One chain, never two sessions at once |
| `plugins/architect/scripts/sdd.mjs` | 103 commits (81) | 16,632 non-empty lines, generated; run by `runBundled`, the hooks, the benches, the Copilot copy and `architect-sdd` | all code components | CHG-004: `C004-T-042`, `C004-T-049`; CHG-013: each guard task; CHG-018: `C018-T-005` to `C018-T-011` (archived); CHG-020: `C020-T-004`, `C020-T-006`, `C020-T-007` (in 0.2.0) | **High.** A source commit without the rebuild leaves the bundled tests on old code; `npm run build` takes the source of any other session's uncommitted work into the bundle (`C013-RISK-005`, `C020-RISK-002`): the uncommitted `commands.ts` of `C020-T-006` at `997780ad` is such a case |
| `tests/integration/cli/frontend.test.ts` | 31 commits (24) | 217 non-empty lines; three mirror tests, the SDD_DEBUG run of every row, a lint of a copy of this repository's `.sdd/` | C010-COMP-001 | CHG-004: `C004-T-012` to `C004-T-015`, `C004-T-017`, `C004-T-018` (each removed its entries from `PENDING_*`; done); CHG-020: `C020-T-004` (the `spec.md` of CHG-020 in `ERRORS_MD` and `SDD_CLI_MD`, done) | **Medium to high.** The three `PENDING_*` maps are empty at `997780ad`; C010-T-003 is the first to fill them and each C010 task empties its part; the lint of the live `.sdd/` also runs on every plan file written |
| `src/hooks/guard-bash.ts` | 24 commits (14) | 838 non-empty lines; three production callers, 10 test-side files (Serena); the anchors `if (entry) {` (:893) and `const dialect = dialectOf(tool);` (:861) once each | C010-COMP-012 | CHG-013: `C013-T-004` (done); CHG-018 (archived): `C018-T-007` to `C018-T-011` (session folder, path words, `--cwd` rules, `serena-launch`, the summary `ALLOWED`, places of Git Bash; +271 lines); CHG-008: the frozen comparison commit `C008-T-023`; CHG-020: none | **High.** The core of every guard decision; the order of the checks is a contract of CHG-013 and CHG-018 (rows 1 to 15 of its refusal texts stay word for word); a reason or list changed here changes the `Allowed:` text, the corpus, four replay reports and the OpenCode rules |
| `tests/guards/bash-corpus.json` | 20 commits (10) | 8,284 non-empty lines, 841 cases to `BG-841`; replayed per host | C010-COMP-012, C010-COMP-013 | CHG-013: `C013-T-004` (done); CHG-018 (archived): `BG-794` to `BG-841` (48 cases, the last of the corpus) and flips of `BG-360`, `BG-569`, `BG-577`, `BG-581`, `BG-664`, `BG-671` to `BG-673`; CHG-020: six cases of `sdd now` after `BG-841` (`C020-T-007`, todo) | **Medium to high.** One `expect` per case for all callers (E-266); a case added or flipped regenerates four reports under `0.0.1`; C010-T-031 and C010-T-033 start from the corpus after `C020-T-007` |
| `src/gate/gate.ts` | 7 commits | 185 non-empty lines; one production caller of each function; 17 test files approve through `gate-fixture.ts` | C010-COMP-006, C010-COMP-007 | CHG-004: `C004-T-014`, `C004-T-015`, `C004-T-016`, `C004-T-018` | **High by concentration.** The summary, the check order, waivers, the Gate log row, G0 and the commit are all in this file, and four tasks of CHG-004 land here first |
| `src/cli/errors.ts` | 13 commits (10) | 83 non-empty lines; mirrored by `frontend.test.ts` | C010-COMP-001 and all codes | CHG-004: `C004-T-012` (`ERR-CLI-023`), `C004-T-015` (`WARN-CLI-003`) (done); CHG-020: `C020-T-004` (the row `ERR-CLI-037` :40, done; C010-T-021 widens its condition only) | Medium. Fifteen rows are added (`ERR-CLI-024` to `ERR-CLI-036`, `WARN-CLI-005`, `WARN-CLI-006`); two existing rows change their message or fix, and the condition of `ERR-CLI-037` |
| `src/cli/writing-commands.ts` | 6 commits (3) | 49 non-empty lines; read by the guard, `COMMANDS` and the OpenCode generator | C010-COMP-001, C010-COMP-012 | CHG-004: `C004-T-012`, `C004-T-013`; CHG-018 (archived): `C018-T-010` (`serena-launch` guard `deny`, :47). `sdd now` has no row (C020-DOD-002) | Low to medium. Six rows; each needs three corpus cases |
| `src/gate/commit.ts` | 4 commits | 73 non-empty lines; one production caller (`commands.ts` :188, :205) and `commit-walk.test.ts` | C010-COMP-009 | CHG-018 (archived): `C018-T-006` (`walkChange()` :30 and its call :62, +43 lines) | **Medium to high.** C010-T-023 and C010-T-024 rewrite the file around a walk that stays first and unedited (D-004); its tests are the guard that nothing moved |
| `src/io/agent-folder.ts`, `src/hooks/guard-path.ts` | new (181 lines) and 6 commits | `coded` :48, `walk` :104, `readings` :147; `decidePath` :75 | C010-COMP-012 (reads), C010-COMP-009 (reads) | CHG-018 (archived): `C018-T-003` (the module), `C018-T-005` (path guard), `C018-T-006` (walk), `C018-T-007` to `C018-T-011` (guard); CHG-020: none | Low. C010 tasks use `coded()` for texts that name entries and change neither file except the path rules of C010-REQ-505 in `guard-path.ts` (step 10 of the chain) |
| `src/gate/revise.ts`, `src/model/graph.ts` | 1 and 4 commits | 34 lines, no direct test; graph read by 7 test files and every lint | C010-COMP-008, C010-COMP-011 | CHG-004: `C004-T-012`, `C004-T-016` | **Medium to high.** The change-set engine is rewritten by CHG-004 first and then changed to the rule of the stored hash |
| `tests/integration/cap01/wiring.test.ts` | 9 commits | 548 non-empty lines; line pins on conductor 19, auditor 13, conventions 13 and 16-18, gate-protocol 99, the 26-line critic | C010-COMP-015, C010-COMP-016, C010-COMP-017 | CHG-004: `C004-T-023`, `C004-T-026`; CHG-020: `C020-T-008`, `C020-T-009` (pins of lines 159-164, 187-191, 275; todo) | **High by coupling.** A text edit above a pinned line fails a test and an anchor of two `targets/*.json` unless all move in one commit |
| `tests/integration/cap01/constructs.test.ts` | 12 commits | 402 non-empty lines; conductor lines 49, 63, 64, 69 and auditor line 13 | C010-COMP-015 | CHG-004: `C004-T-023`, `C004-T-025`; CHG-020: `C020-T-008` (line 63 is named by the plan of CHG-020 and kept; by none of CHG-004) | **Medium to high.** One more pin than the plans know (E-250) |
| `plugins/architect/skills/sdd-conventions/SKILL.md` | 9 commits | 150 lines; inlined by all ten agents; anchors on lines 13 and 16-18 | C010-COMP-017 | CHG-004: `C004-T-020`; CHG-013: `C013-T-005` (a sentence after line 18); CHG-018 (archived): `C018-T-002` (the sentence on `--cwd` inside line 15; lines 13 and 16-18 kept; 12 commits now) | **High by multiplier.** Every added character is paid by every dispatch of every agent; three changes add text after the same anchor |
| `plugins/architect/agents/sdd-conductor.md` | 7 commits | 70 non-empty lines; preloads seven skills at 47,867 of 64,000 characters before CHG-004's additions (E-271); pins 19, 49, 63, 64, 69 | C010-COMP-015 | CHG-004: `C004-T-023`, `C004-T-025`, `C004-T-027`; CHG-020: `C020-T-002` (line 7, done: `CronCreate`, `CronList`, `CronDelete`, the usage tool), `C020-T-008` (lines 69 to 72 in place, rules below 72; todo; 8 commits now) | **High, size and pins.** Nine requirements of CHG-010 put conductor-side rules into the same six skills that CHG-004 fills; `PLG-SIZE-001` and `TGT-SIZE-001` bind |
| `plugins/architect/skills/gate-protocol/SKILL.md` | 3 commits | 88 non-empty lines; wiring section at :99 pinned; the shell-quoting sentence in three files | C010-COMP-015 | CHG-004: `C004-T-023`, `C004-T-026`; CHG-020: `C020-T-009` (§3 to §5 and the wiring section, line 99 pinned; todo) | Medium to high. The acceptance list, the fix check, record commits and the file form all land in a skill that CHG-004 enlarges for the correction path |
| `plugins/architect/agents/sdd-critic.md` | 1 commit | 26 lines, pinned by a count; tools line 7 | C010-COMP-016 | CHG-004: `C004-T-019` (one line, file stays 26 lines) | **High.** The new duties (one file per review, register, correct, fix check, results) have to fit 26 lines, or `C002-TS-673` and `CRITIC_LINE` are revised |
| `plugins/architect/agents/sdd-auditor.md` | 2 commits | 22 non-empty lines; line 13 anchors the `cli-auditor` variant; tools `Bash, Read, Write` | C010-COMP-017 | CHG-004: `C004-T-025` (body replaced by `sdd check`) | Medium. The tool list changes after the body; `frontmatter.test.ts:252` follows |
| `plugins/architect/targets/opencode.json`, `copilot.json` | 9 and 10 commits | anchors on exact source lines (:107-272); the OpenCode permission table at :276 | C010-COMP-014, C010-COMP-015 to C010-COMP-017 | CHG-004: `C004-T-027` (`copilot.json`); CHG-018 (archived): `C018-T-005` and `C018-T-007` to `C018-T-010` (`opencode.json`: deny rules, gap rows); CHG-020: `C020-T-002` (the four `[]` keys in both, done), `C020-T-009` (anchors kept); 12 and 11 commits now | Medium. An edited anchor line without the matching edit is `ERR-GEN-002`; the table must equal the generated rules (`ERR-GEN-004`) |
| `plugins/architect/README.md`, `README.md`, `CHANGELOG.md`, `SAFETY.md` | 8, 2, 2 and 3 commits | 172, 52, 82 and 82 non-empty lines | C010-COMP-019 | CHG-004: `C004-T-025`, `C004-T-040`, `C004-T-041`, `C004-T-049`; CHG-013: `C013-T-005` (`SAFETY.md` section 4); CHG-018 (archived): `C018-T-012` (`SAFETY.md` sections 3, 4, 8; `CHANGELOG.md` 0.2.0); CHG-020: `C020-T-011` (the same sections and the 0.2.0 entry; todo); `SAFETY.md` 7 commits now | Medium. Four sessions write the same few files; the CHANGELOG entry of 0.3.0 follows that of 0.2.0 |

### Other touched or reached files

| Touched file | Churn | Size and reach | Components | Remark |
|---|---|---|---|---|
| `src/cli/run.ts` | 7 commits | 150 non-empty lines; `execute` :116-149 | C010-COMP-001, C010-COMP-002 | no edit by CHG-004 remains; the `-file` read goes before `checkOptions` |
| `src/gate/hash.ts` | 3 commits | 102 non-empty lines; 12 test files and fixtures import it | C010-COMP-007 | the golden hashes stay (rule 1) |
| `src/gate/stale.ts`, `src/cli/check.ts` | 2 and 1 commits | 46 and 71 non-empty lines | C010-COMP-007 | `check.ts` is new since the spec evidence |
| `src/gate/critic-parse.ts` | 1 commit | 40 non-empty lines; two callers | C010-COMP-005 | `C004-T-013` adds a third reader |
| `src/tracking/task.ts`, `src/tracking/defect.ts` | 2 and 1 commits | 130 and 50 non-empty lines | C010-COMP-010 | no change by CHG-004 |
| `src/workspace/status.ts`, `src/workspace/change-md.ts`, `src/workspace/layout.ts` | 5, 2 and 2 commits | `DEFECT_FIELDS` :121, `appendGateLog` :107, `ROOT_DIRS` :3 | C010-COMP-011, C010-COMP-006, C010-COMP-010 | `layout.ts` gained `usage.jsonl` in `C004-T-003` |
| `src/lint/engine.ts` | 5 commits | texts :174-178, phase filter :217-218; read by `post-write.ts` | C010-COMP-011 | |
| `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`, `src/mcp/tools/files.ts`; `src/hooks/guard-path.ts` is in the first table with `src/io/agent-folder.ts` | 2, 4 and 3 commits | 246 non-empty lines; the two MCP tool modules | C010-COMP-012, C010-COMP-013 | `copilot.ts` and the two MCP files change by one argument each; the Copilot adapter does not call `decideSchedule()` (CHG-020) |
| `scripts/generate/emit/opencode-permissions.ts` | 6 commits (2) | `editRules` :51, `bashRules` :65, `GLOB_GAPS` :102 | C010-COMP-014 | CHG-018 (archived): `C018-T-005`, `C018-T-007` to `C018-T-010` (+27 lines: deny rules, gap rows, the `serena-launch` deny) |
| `plugins/architect/skills/interview-protocol/SKILL.md`, `critique-rubrics/SKILL.md`, `phase-ideation`, `phase-spec`, `phase-plan` | 7, 4, 3, 2 and 2 commits | wiring heading of `interview-protocol` pinned (136); `critique-rubrics` section `Rubric — plan` read by 6 tests | C010-COMP-015, C010-COMP-016 | CHG-004 edits the same files in `C004-T-019`, `C004-T-023`, `C004-T-025`, `C004-T-027`, `C004-T-029`; CHG-020: `C020-T-009` (§4 and the wiring section of `interview-protocol`, `commands/gate.md`, `commands/revise.md`, the two Copilot wiring files) |
| `scripts/check/tools.mjs`, `tests/integration/cap02/agents-if09.test.ts`, `tests/integration/cap02/TS-219.test.ts` | 2, 3 and not counted | row A0 of C020-IF-001 read at `tools.mjs:19`, `agents-if09.test.ts:34-39`, `TS-219.test.ts:27-30` | C010-COMP-017 | CHG-020: `C020-T-002` (done); C010-T-027 adds a third table to the first two |
| `src/hooks/schedule-marks.ts`, `src/hooks/guard-schedule.ts`, `plugins/architect/hooks/hooks.json`, `bench/guards.mjs` | new, new; `hooks.json` 1 and `bench/guards.mjs` 4 (taken from the impact files of CHG-020 at `e9c2c25`, not remeasured) | `decideSchedule` :24; six hook commands pinned by `TS-1122.test.ts:19` | none by default | CHG-020: `C020-T-003` (the two modules), `C020-T-005` (`hooks.json`), `C020-T-004` (`bench/guards.mjs`), all done. C010-T-036's stand-in `sdd` passes `guard-schedule` on; C010-T-035 runs `bench/guards.mjs` with the new input; neither edits these files |
| `plugins/architect/commands/doctor.md` | 3 commits | SHA-256 pinned (E-253) | C010-COMP-019 | the pin moves with the text |
| `plugins/architect/templates/*/20-plan/handoff.md`, `constitution/constitution.md`, `.sdd/_constitution/constitution.md` | not counted for the hand-offs; 3 commits for the template and 2 for the repository constitution | lines 23-26 pinned (E-254) | C010-COMP-018 | the constitution of this repository changes only through gate G0 |
| `evals/harness/caps.mjs`, `tests/integration/cap06/cap-exceptions.test.ts` | not counted | `CAP_EXCEPTIONS`, 97 rows | none by default | CHG-020: `C020-T-010` (the row `TS-226-blocking` goes, counts move; todo), then `C004-T-021` edits both |

## 3. Proposed chain of edits

One session writes at a time on each file below (C001-CON-11 does not lock files; `shared-workdir` practice of this repository: the conductor and
the implementer share one directory and one branch). The steps are in order; a step may split into tasks. Each guard step ends with the
`C013 closing steps` of `regression-set.md` §2; each CLI step ends with `npm run build` and the area commands.

| Step | Files | Edits | Needs first |
|---|---|---|---|
| 0 | none | Decide the form of a per-caller corpus case (a `caller` field in `tests/guards/fixture.ts`, or one case per caller) and record it in the plan (E-266) | the plan |
| 1 | `tests/integration/cli/frontend.test.ts`, `tests/guards/writing-commands.test.ts` | List the contracts of CHG-010 in the mirror tests beside the entry of CHG-020; fifteen codes (`ERR-CLI-024` to `ERR-CLI-036`, `WARN-CLI-005`, `WARN-CLI-006`), six commands (`now` is built, not pending) and the new synopsis options start in the pending maps; `ERR-CLI-037` keeps its row until its condition widens (step 8); the scenarios of `sdd now` are written here and build no verb | `C004-T-018` done; `C020-T-004` done (in 0.2.0) |
| 2 | `src/cli/text-options.ts`, `src/cli/text-input.ts`, `src/cli/run.ts`, `src/cli/commands.ts` (`ROWS` options), `src/workspace/layout.ts`, `src/workspace/init.ts` | the free-text table with its column "Mark", the `-file` form and its checks, `.sdd/_texts/`; the text check of CHG-020 in `checkOptions()` reads that column in place of its own two lists (`MARKED_TEXT_COMMANDS`, `MARKED_TEXT_OPTIONS`) | step 1; `C004-T-017` done; `C020-T-006` committed (the text check and `C020-TS-122` to `C020-TS-126`) |
| 3 | `src/records/` (log store, check, lock, states, sources, page), `src/records/review.ts`, `src/gate/critic-parse.ts` | the engine and the registrar with unit tests; no command yet | `C004-T-013` done (readers of `criticFindings`) |
| 4 | `src/cli/commands.ts`, `src/cli/errors.ts`, `src/cli/writing-commands.ts`, `src/hooks/guard-bash.ts` (the writing-table rows only, through the table) | rows `review register`, `item set`, `decision add` (the row `now` is built by CHG-020 and is no part of this step); their codes leave the pending maps; three corpus cases per `cwd` row | steps 2 and 3 |
| 5 | `src/gate/hash.ts`, `src/gate/stale.ts`, `src/cli/check.ts`, `src/gate/gate.ts` :88, `src/cli/commands.ts` `hashCmd` :361 and `staleCmd` :375 (:309 and :336 at `c5159ac`), `src/gate/revise.ts`, `src/gate/review-baseline.ts`, `src/gate/pack.ts` | rule 2 beside rule 1; every comparison by the rule of the stored record; golden hashes unchanged | `C004-T-012`, `C004-T-013`, `C004-T-016` done |
| 6 | `src/tracking/task.ts`, `src/tracking/defect.ts`, `src/workspace/status.ts`, `src/cli/commands.ts`, the registry delta | single-value `task set`, `defect update`, `--by`, evidence and cause in the registry | step 4 |
| 7 | `src/lint/engine.ts`, `src/model/graph.ts`, `src/trace/` | `reviews/` and the change questions log out of the graph; `state-log.jsonl` and review files to LINT-SEC-001; lint by the phase of the rule | `C004-T-012` done (graph) |
| 8 | `src/gate/gate.ts`, `src/cli/commands.ts`, `src/workspace/change-md.ts` | slices: check order and causes; waivers and decisions through the state log; summary lines; Gate log words; `gate constitution`; `--defect` and `--no-defect` | steps 3, 5, 6; `C004-T-014`, `C004-T-015`, `C004-T-016`, `C004-T-018` done |
| 9 | `src/gate/commit.ts`, `src/cli/commands.ts`, the constitution and its template | `commit` verb and gate commit from checked bytes; the two constitution rows; P-01 approves the text at G0 with the verb of step 8; the walk of CHG-018 (`walkChange()` :30, called first at :62) and its tests stay as they are, and the other causes follow it in one refusal | step 8; `C018-T-006` in 0.2.0 |
| 10 | `src/hooks/guard-path.ts`, `src/hooks/copilot.ts`, `src/mcp/tools/files.ts`, `tests/guards/path-corpus.json` | state-log and review-file rules; the sdd MCP server passes that the agent is not known | `C013-T-004` done; the freeze `C008-T-023` (C010-OA-004) |
| 11 | `src/hooks/guard-bash.ts`, `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`, `src/cli/commands.ts` `guardBash` :629 (:511 at `c5159ac`), `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json`, `tests/guards/bash-corpus.json`, four `0.0.1` reports | three commits: (a) the allowlist rows and the `-o` lift for `git grep`, with the `Allowed:` text per caller and the generated rules; (b) `PULL_REQUEST_VIEW` and the two new caller values; (c) the free-text check and the reasons that name the cause | step 2 for (c); `C013-T-004` and `C013-T-005` done; the freeze; the base is the guard as CHG-018 left it (refusal rows 1 to 15 and `ALLOWED` kept; the last step of `C018-TS-121.test.ts` is the one edited test of CHG-018) and the corpus after `C020-T-007` (six cases of `sdd now` after `BG-841`) |
| 12 | `plugins/architect/agents/sdd-critic.md`, `skills/critique-rubrics/SKILL.md`, the wiring tests | the strict form, registration, fix check, in 26 lines | steps 3 and 4; `C004-T-019` done |
| 13 | `agents/sdd-auditor.md`, `sdd-researcher.md`, `sdd-options-analyst.md`, `skills/sdd-conventions/SKILL.md`, `scripts/check/tools.mjs`, `agents-if09.test.ts`, `frontmatter.test.ts`, targets `cli-*` variants | tool lists by the delta table (read as a third table after row A0 of CHG-020 in `tools.mjs` and `agents-if09.test.ts`); rule on times; the file form and `sdd now` in conventions | `C004-T-020`, `C004-T-025` and `C013-T-005` done; `C020-T-002` in 0.2.0 |
| 14 | `agents/sdd-conductor.md`, `skills/gate-protocol`, `interview-protocol`, `phase-*`, `commands/gate.md`, `revise.md`, `decide.md`, `init.md`, the three gate-protocol wiring files, `targets/*.json`, `wiring.test.ts`, `constructs.test.ts` | the conductor rules in the existing steps, with the pins and anchors in the same commit | steps 8, 9, 11, 12; `C004-T-023`, `C004-T-026`, `C004-T-027`, `C004-T-029` done; the texts and pins as CHG-020 leaves them (`C020-T-008`, `C020-T-009`, in 0.2.0) |
| 15 | `templates/*/20-plan/handoff.md`, `skills/planning`, `npm-staging.test.ts` | the reporting commands in the file form | step 2 |
| 16 | `plugins/architect/README.md`, `README.md`, `SAFETY.md`, `CHANGELOG.md`, `commands/doctor.md`, `doctor-variants.test.ts` | text of the two commits, review files, text files, the read-only token, the release notes of 0.3.0 | steps 9, 14; `C013-T-005` and `C004-T-049` done |
| 17 | `evals/chg010/`, `evals/cap07/*`, `evals/cap08/*`, `evals/targets/gate/*`, `evals/harness/fixtures.mjs` | new cases, stand-ins and fixtures (`evals/chg010/`, `overlay.mjs` `build()`); graders that open `90-critic-report.md` or match `--note`; the harness as `C020-T-010` leaves it (`followUp`, the stub) | steps 12 to 14; `C020-T-010` committed |

## 4. What CHG-004, CHG-013, CHG-018, CHG-020 and CHG-008 must finish before CHG-010 starts

C010-CON-01 takes the finished CHG-004, CHG-013, CHG-018 and CHG-020 as the base, and `C010-OA-005` ships CHG-010 as its own release (0.3.0), after 0.2.0.
CHG-018 is archived (`d62f5116`, 2026-12-13) and its code is in the tree. **CHG-020 ships in 0.2.0**: its tasks `C020-T-001` to `C020-T-015` run before `C004-T-020` and
CHG-004 stays paused until `C020-T-015` is done (its plan, "Order with CHG-018, CHG-004 and CHG-010"); at `997780ad` `C020-T-001` to `C020-T-005` are done, `C020-T-006`
is in progress, `C020-T-007` to `C020-T-016` are `todo`, and its archive (`C020-T-016`) waits for `C004-T-052`. The release fence below therefore holds for both without a
further condition. Two kinds
of dependency follow. A **file dependency** says from which task of the other change on the file is stable; CHG-010 can be prepared (read,
test written in a scratch copy) but not committed before it. A **release fence** says that no CHG-010 commit that changes a file outside
`.sdd/` and `docs/` enters `main` before the 0.2.0 release commit (`C004-T-049`): CHG-004 rebuilds the bundle in `C004-T-042`, takes its evidence "on the
final implementation commit", and releases with CHG-013, so a CHG-010 source commit in between would ship in 0.2.0 or move the commit that the evidence names.
This is the plan's decision; the facts above are the reason.

| CHG-010 part | File dependency | Release fence and others |
|---|---|---|
| Steps 1, 2: mirror lists, text input | `C004-T-012` to `C004-T-015`, `C004-T-017`, `C004-T-018` (`commands.ts`, `errors.ts`, `frontend.test.ts`); `C020-T-004` (`now`, `ERR-CLI-037`, the CHG-020 entry in the mirror lists) and `C020-T-006` (the text check in `checkOptions()` with `C020-TS-122` to `C020-TS-126`) | after `C004-T-049` |
| Step 3: state log engine, registrar | none in code; `C004-T-013` for the readers of `criticFindings` | after `C004-T-049` |
| Step 5, 7: hash rule 2, change-set engine, graph | `C004-T-012` (`graph.ts`, `revise.ts`, `review-baseline.ts`; at HEAD blocked by `D-001`, which the uncommitted edit of `.sdd/004-…/change.md` closes), `C004-T-013` (`pack.ts`), `C004-T-016` (`revise.ts`) | after `C004-T-049`; DoD item `C010-DOD-011` needs a checkout of `43c37dd` |
| Step 8: gate engine | `C004-T-014` (`record()` kind), `C004-T-015` (usage steps in `gateApprove`, `WARN-CLI-003`), `C004-T-016`, `C004-T-018` (summary lines) | after `C004-T-049` |
| Step 9: committer | `C004-T-015` (order inside `gateApprove`); `C018-T-006` (the walk in `commit.ts`, done); `src/usage/history.ts:82` reads the gate subject (stable since `C004-T-008`) | after `C004-T-049` |
| Steps 10, 11: guards | `C013-T-004` committed (the caller name in `guardBash`, the PowerShell rows); `C013-T-005`, `C013-T-006` for `SAFETY.md` and the evidence of the corpus counts; `C018-T-007` to `C018-T-011` (guard, corpus, reports; done) and `C020-T-007` (the six cases of `sdd now`, the four reports) | freeze `C008-T-023` first (`C010-OA-004`); after `C013-T-007` for the archive; after `C004-T-049` |
| Steps 12 to 14: critic, agents, conductor | `C004-T-019`, `C004-T-020`, `C004-T-023`, `C004-T-025`, `C004-T-026`, `C004-T-027`, `C004-T-029` (the texts), and `C013-T-005` (conventions); `C020-T-002` (done: tool line, row A0 readers), `C020-T-008` and `C020-T-009` (conductor rules, gate and interview protocols, `revise.md`, Copilot wiring; the texts that C010-T-027 to C010-T-029 start from) | the paid runs `C004-T-030` to `C004-T-039` and the release evals measure these texts: no CHG-010 text commit before `C004-T-049` |
| Step 16: documentation | `C004-T-040`, `C004-T-041`, `C004-T-049` (README, CHANGELOG), `C013-T-005` (`SAFETY.md`), `C018-T-012` (done) and `C020-T-011` (`SAFETY.md` sections 3, 4, 8; the 0.2.0 entry of `CHANGELOG.md`; the final implementation commit of CHG-020) | the CHANGELOG entry of 0.3.0 follows the one of 0.2.0 |
| Step 17: evals | `C004-T-021` (rows in `caps.mjs` and `cap-exceptions.test.ts`), `C004-T-019` and `C004-T-025` (`TS-714`, `TS-715`); `C020-T-010` (the runner option `followUp`, the rows of `TS-226` and `TS-227`, the cap counts) | spend: the conductor asks P-01 before the sum passes 75 USD |

## 5. Differences between today's code and the spec

Each item names the place in the spec and what the code says now. Entries: E-270 onwards; the refresh at `997780ad` adds item 13 and notes on items 2, 3 and 4 (E-304 onwards).

1. **The code moved after the spec evidence.** The spec evidence and the architecture were taken at `55e3d0a`; HEAD is `c5159ac`. `git diff --stat
   55e3d0a HEAD` over the code areas shows 94 files and 23,520 added lines: CHG-004 `C004-T-003` to `C004-T-011` (`src/usage/` now tracked, `src/cli/check.ts`
   new, `commands.ts`, `errors.ts`, `run.ts`, `writing-commands.ts`, `layout.ts`, `ledger.ts`, `paths.ts`) and CHG-013 `C013-T-001` to `C013-T-003`
   (`guard-bash.ts`, corpus, tests, four reports) (E-270).
2. **Guard symbols moved, twice.** At `997780ad` (after CHG-018) `decideBash` is at :852, `VERSION_PROBES` :635, `GIT_READ` :781, `GIT_OUTPUT_OPTIONS` :787, `PIPE_ONLY_FORMS` :822,
   `ALLOWED` :40 and `BashOptions` :843, and CHG-018 put its session-folder check (:876-880) and path words (:888-891) before and after the allowlist (:881-886); the anchors
   `if (entry) {` (:893) and `const dialect = dialectOf(tool);` (:861) still occur once each (E-285). The text below is the position at `c5159ac`. Spec evidence E-117 and E-118 give `decideBash` at :400, `VERSION_PROBES` :292, `GIT_READ` :360, `GIT_OUTPUT_OPTIONS` :362,
   `AST_GREP_RUN` :337, `PIPE_ONLY_FORMS` :379 and the allow expression at :414. At HEAD they are at :592, :453, :521, :527, :498, :562 and :611-612; CHG-013 put its path
   rule (:607-610) before the allowlist and its word rule (:622-623) after the sdd rules. The anchors `if (entry) {` and `const dialect = dialectOf(tool);` still occur once
   each (:618, :601). `BashOptions` has three members, not one: `expands`, `windows`, `caller` (E-117 says "one option") (E-229 of the blast radius).
3. **The premise of C010-COMP-013 holds now.** The component says the Claude Code hook passes its name "as the Claude Code hook does since
   CHG-013". At `c5159ac` `guardBash` (`commands.ts:511`) passed no option and `caller` was read nowhere; at `997780ad` `guardBash` :629 passes `{ caller: "claude-hook" }`
   (:630, `C013-T-004` done) and `powershellFormReason()` reads it (E-285, E-286 of the blast radius). The values `copilot-hook` and `mcp-server` stay C010-T-031's.
4. **A fourth, fifth and sixth comparison site of the stored hash.** C010-COMP-007 names `staleCheck`. The code also compares the hash at
   `src/cli/check.ts:35` (new file), `src/gate/gate.ts:88` (`gateSummary` decides `Stale:` itself) and prints `approved (hash matches)` at `commands.ts:336`
   (`staleCmd` :375 at `997780ad`), besides `hashCmd` :309 (:361 at `997780ad`). `src/cli/check.ts` is named by no component (E-208 of the blast radius).
5. **Conductor line 63 is pinned.** Spec evidence §3.11 says the Bash rule at line 63 "is pinned by no test or target". `constructs.test.ts:364` asserts a
   diagnostic at `agents/sdd-conductor.md` line 63; the plans of CHG-004 and the architecture list only lines 19, 49, 64 and 69 (E-250).
6. **Tests that architecture §9.3 does not name** and that fail by design: `cap05/doctor-variants.test.ts:133` (SHA-256 of `commands/doctor.md`, which C010-COMP-019 edits),
   `npm-build/npm-staging.test.ts:116-129` (lines 23 to 26 of the hand-off templates, which C010-COMP-018 rewrites), `cap01/frontmatter.test.ts:252` (the auditor loses
   `Write`), `chg005/plugin-text.ts:43` (a README sentence), `chg005/C005-TS-150.test.ts:10` (`defect add` without `--by`) and `cli/exec-lookup.test.ts:49-73`
   (`--note ok --commit`) (E-253, E-254, E-252, E-261, E-268).
7. **The replay reports are a generated file that every guard commit regenerates.** §9.3 does not name the four reports under `docs/releases/{copilot,opencode}/0.0.1/`
   or the stub adapter `tests/replay/adapter.ts:191` (it passes `{ expands: !server }` only). `BG-487`, whose expected result flips, stands in all four (E-259, E-243 of the blast radius).
8. **The shell corpus has no field for the caller** (`tests/guards/fixture.ts:40`), so the "cases per row and caller" of §9.3 have no form yet (E-266).
9. **Error codes and the pending maps are smaller than the spec says.** Spec evidence §3.10 lists `ERR-CLI-023` and `WARN-CLI-002` to `WARN-CLI-004` as not yet in
   `errors.ts`; at HEAD `WARN-CLI-002` and `WARN-CLI-004` are there, `ERR-CLI-023` and `WARN-CLI-003` are pending, and `ERR-CLI-024` and `WARN-CLI-005` stay free (E-206 of
   the blast radius, E-245).
10. **Handler lines moved.** Spec evidence E-107 gives `gateApprove` at :145, the guard hooks at :488 and :496, `--waive` at :578; at HEAD `gateApprove` :146, `guardPath` :503,
    `guardBash` :511, `--waive` in `ROWS` :598. Not a difference of behaviour. The `gate.ts` lines of E-101, E-102 and E-109 (:138, :161, :184) point into the function
    bodies and hold.
11. **Things the spec says that hold at HEAD** (checked): `gate.ts:99` constant `Proposed waivers: (none)`; `commit.ts:25-30` nothing staged; `status.ts:121`
    `DEFECT_FIELDS`; `guard-path.ts:56` folder rule only with callers at `commands.ts:504`, `copilot.ts:198`, `files.ts:95`; `shell.ts:235` and :260; the
    plugin texts at the lines of E-125 to E-128 and E-143; the constitution template row at :50 with the new `## Usage` section at :56 from `C004-T-003`;
    `ROOT_FILES` with `usage.jsonl`.
12. **A rule that is half there.** Spec evidence cites `lintWorkspace` for "a finding counts by its path"; the engine has a `crossPhase` branch for rules with a `phase`
    (`engine.ts:217-218`), so C010-IF-006 §1 needs only the exclusion of those rules from other phases and a phase for the review files (E-223 of the blast radius).
13. **CHG-018 and CHG-020 changed the base after the spec evidence.** `sdd now` and `ERR-CLI-037` exist (`commands.ts:782`, `errors.ts:40`), so `C010-REQ-405` is built and the
    new commands of CHG-010 are six; `ALLOWED` is the summary of C018-IF-001 (`guard-message.test.ts:34-41`) and not the text of CHG-002; the gate commit starts with the walk
    (`commit.ts:62`); the text check has lists of its own (`commands.ts:825-826`, uncommitted); row A0 is read by three files; the corpus has 841 cases (E-281, E-282, E-283, E-285,
    E-290, E-291, E-302).

## 6. Risk reading

1. **One chain through `commands.ts`.** Eleven tasks of the two changes edit it, and the file holds every command. The chain of section 3 keeps one session on it at a time; a
   handler edit and its test edit go in one commit.
2. **The bundle and the reports.** A guard commit is incomplete until the bundle, the four `0.0.1` reports and the corpus agree (C013 closing steps); a second session's
   uncommitted source enters the bundle at `npm run build`.
3. **Line pins.** Conductor 19, 49, 63, 64, 69; auditor 13; conventions 13 and 16-18; gate-protocol 99; the critic at 26 lines; hand-off templates 23-26; the SHA of the
   doctor. A text task carries the test, the anchor and the target table in the same commit, or keeps the line count.
4. **Size.** `sdd-conventions` is inlined ten times and the conductor is near its budget; the number of characters must be measured with `node scripts/check/run.mjs`
   after `C004-T-029`, before CHG-010 text work is estimated.
5. **The gate engine is one file with six jobs.** Slice it (section 3, step 8); 17 test files approve through the fixture and must keep passing.
6. **Hardly any direct test of the change-set code.** `src/gate/revise.ts` has no test of its own (E-215 of the blast radius); the rule-2 comparison needs tests that call it.
7. **Old-report changes stay old.** CHG-004, CHG-008, CHG-010 and CHG-013 hold old reports; every test and eval fixture that writes `90-critic-report.md` stays an old-report change, so the
   new form is exercised by new fixtures only.

## 7. Evidence

- **E-270** `plugins/architect/scripts/sdd.mjs:1` › `-` — `git diff --stat 55e3d0a HEAD` over `src`, `tests`, `plugins`, `scripts`, `evals`, `bench` and `docs/releases` reports 94 files changed, 23,520 insertions and 1,087 deletions; the bundle changed by 1,621 lines.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-271** `.sdd/004-cost-and-token-efficiency/20-plan/30-impact/hotspots.md:45` › `-` — the conductor preloads seven skills at 47,867 characters of 64,000 and has about 16,100 characters of headroom before CHG-004's own additions; `sdd-conventions` is inlined by ten agents (:44).
  - layer: grep · confidence: medium
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected; characters could not be counted in this step
- **E-272** `src/cli/commands.ts:1` › `-` — 31 commits and 605 non-empty lines; `src/cli/errors.ts` 10 commits and 80 lines; `src/cli/run.ts` 7 commits and 150 lines; `src/gate/gate.ts` 7 commits and 185 lines; `src/gate/hash.ts` 3 commits and 102 lines; `src/gate/commit.ts` 2 commits and 37 lines.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-273** `src/hooks/guard-bash.ts:1` › `-` — 14 commits and 579 non-empty lines (625 in all); `src/hooks/guard-path.ts` 4 commits and 88 lines; `src/hooks/copilot.ts` 2 commits and 246 lines; `src/lint/engine.ts` 5 commits; `src/model/graph.ts` 4 commits; `src/workspace/status.ts` 5 commits.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-274** `tests/guards/bash-corpus.json:1` › `-` — 10 commits and 6,479 non-empty lines; `tests/guards/path-corpus.json` 2 commits and 2,309 lines; `tests/integration/cli/frontend.test.ts` 24 commits and 222 lines; `tests/integration/cap01/wiring.test.ts` 9 commits and 548 lines; `constructs.test.ts` 12 commits and 402 lines.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-275** `plugins/architect/scripts/sdd.mjs:1` › `-` — 81 commits and 15,687 non-empty lines, the highest churn of the files in this survey; `plugins/architect/targets/opencode.json` 9 commits and `copilot.json` 10.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-276** `plugins/architect/agents/sdd-conductor.md:1` › `-` — 7 commits and 70 non-empty lines; `skills/sdd-conventions` 9 commits and 150 lines; `skills/interview-protocol` 7 commits; `skills/critique-rubrics` 4; `skills/gate-protocol` 3; `agents/sdd-critic.md` 1 commit and 26 lines; `agents/sdd-auditor.md` 2 commits and 22 lines; `commands/doctor.md` 3 commits.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-277** `plugins/architect/README.md:1` › `-` — 8 commits and 172 non-empty lines; `SAFETY.md` 3 commits and 82 lines; `CHANGELOG.md` 2 commits and 82 lines (newest entry `0.1.1`); `README.md` 52 lines.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-278** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-012-change-set-engine.md:8` › `-` — status `blocked` with the note "open defect D-001 on C004-TS-410"; the tasks `C004-T-009` and `C004-T-013` to `C004-T-053` are `todo`, `C004-T-001` to `C004-T-008`, `C004-T-010` and `C004-T-011` `done` (grep of `^status:` over the task files).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-279** `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md:312` › `-` — `C013-T-001` to `C013-T-003` are `done` and `C013-T-004` is `in-progress` (grep of the Status lines at :170, :215, :261, :312); the precondition of `C013-T-004` says that `C004-T-012` and `C004-T-013` change `src/cli/commands.ts` too; `C013-T-005` to `C013-T-007` are `todo`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-280** `src/cli/writing-commands.ts:1` › `-` — churn of the remaining files of the second table: `writing-commands.ts` 3 commits, `src/gate/revise.ts` 1, `src/gate/critic-parse.ts` 1, `src/tracking/defect.ts` 1, `src/workspace/change-md.ts` 2, `src/workspace/layout.ts` 2, `src/gate/stale.ts` 2, `src/cli/check.ts` 1, `src/mcp/tools/files.ts` 3, `src/mcp/tools/shell.ts` 4, `skills/phase-ideation` 3, `phase-spec` 2, `phase-plan` 2, the constitution template 3, root `README.md` 2.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-304** `.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:312` › `-` — CHG-018 has tasks `C018-T-001` to `C018-T-014` (headings at :312 to :820; guard tasks `C018-T-007` to `C018-T-011`, walk `C018-T-006`, path guard `C018-T-005`, module `C018-T-003`); archived by `d62f5116`; `git diff --stat c066ed32 d62f5116 -- src plugins scripts bench` shows 13 files, 1,091 insertions: `guard-bash.ts` +271, the bundle, `agent-folder.ts` new (181), `commit.ts` +43, `opencode-permissions.ts` +27, `archive/plan.ts` +22, `guard-path.ts` +22, `opencode.json` +9, `writing-commands.ts` +7, `commands.ts` and `sdd-conventions/SKILL.md` one line each; tests: `bash-corpus.json` +626, `path-corpus.json` +130, `permissions.test.ts` +55, `shell-forms.test.ts`, `commit-walk.test.ts` and `agent-folder.test.ts` new.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena was not asked; the diff stat lists the folders `src plugins scripts bench` and the test folders named, not every path
- **E-305** `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md:467` › `-` — CHG-020 task statuses: `C020-T-001` to `C020-T-005` done (commits `5098ab6e`, `01a0f45c`, `4079677f`, `0ac3a935`, `e844fc95`), `C020-T-006` in-progress (:467), `C020-T-007` to `C020-T-016` todo; `git diff --stat 5098ab6e HEAD -- src plugins scripts bench evals` shows 14 files, 298 insertions; ships in 0.2.0 ("Rollout and rollback"), CHG-004 stays paused until `C020-T-015` is done; `git status --short -- src tests plugins scripts evals bench docs` lists only `src/cli/commands.ts`.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; `src/cli/commands.ts` is uncommitted work of `C020-T-006`
- **E-306** `src/cli/commands.ts:1` › `-` — churn and size measured at `997780ad` (one `git log --oneline -- <file> | wc -l` per file): `commands.ts` 41 commits and 765 non-empty lines, `plugins/architect/scripts/sdd.mjs` 103 and 16,632, `tests/integration/cli/frontend.test.ts` 31 and 217, `src/hooks/guard-bash.ts` 24 and 838, `tests/guards/bash-corpus.json` 20 and 8,284, `src/cli/errors.ts` 13 and 83, `src/gate/commit.ts` 4 and 73, `writing-commands.ts` 6, `guard-path.ts` 6, `opencode-permissions.ts` 6, `sdd-conductor.md` 8, `wiring.test.ts` 9, `constructs.test.ts` 12, `sdd-conventions/SKILL.md` 12, `gate-protocol/SKILL.md` 3, `targets/opencode.json` 12, `copilot.json` 11, `SAFETY.md` 7, `tools.mjs` 2, `agents-if09.test.ts` 3, `permissions.test.ts` 9.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; complexity not measured
- **E-307** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-001-git-facts-and-base-check.md:44` › `-` — the base check of C010-T-001 step 4 lists the parts of CHG-018 and CHG-020 that tasks name as base (`walkChange()` and its call in `commitPreconditions()`, `ALLOWED` and the refusal texts, the text check in `checkOptions()`, `sdd now`, the delta reader of row A0, the wiring sections) and the tests added after `c5159ac` that hold a form of "Changed forms"; this refresh gives the places of the first group at `997780ad` (blast radius E-283, E-285, E-290, E-291) and the second group in `regression-set.md` §3 and §4.
  - layer: grep · confidence: medium
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; reads a task file of this change
