---
id: "C010-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Blast radius

What the components of `../../10-spec/60-architecture/architecture.md` touch in the existing code, the plugin texts, the host variants and
the bundle; who calls or reads each place; how far a wrong change reaches. Companion files: `regression-set.md` (tests, benches, evals,
checks) and `hotspots.md` (churn, size, the chain of edits, what CHG-004 and CHG-013 must finish first, and every difference between
today's code and the spec). The spec's own evidence (the baseline survey E-01 to E-56, `../../10-spec/evidence/spec-evidence.md` E-101 to
E-147) is cited by number and not repeated. This file adds E-201 onwards; the three impact files share one numbering (blast radius
E-201 to E-244, regression set from E-245, hotspots after it). The refresh at `997780ad` (section 1, last bullet) continues it: blast radius E-281 to E-293,
regression set E-294 to E-303, hotspots from E-304.

## 1. Method and disclosures

- **Commit `c5159ac` (HEAD).** HEAD moved during this step: it was `1cc0822` at the start, then the session of CHG-013 committed
  `da6c61d` (`C013-T-003`: words that Bash rewrites and Git Bash paths) and marked `C013-T-004` in progress. The spec evidence and the
  architecture were taken at `55e3d0a`. Every line number below is the line at `c5159ac`, read with `git grep … HEAD` or from the working
  tree, which equals HEAD for `src/`, `tests/`, `plugins/`, `scripts/`, `evals/`, `bench/` and `docs/` (`git status` is empty there).
- **ripwire is absent** (`ripwire --version`: exit 127, command not found) and **Serena failed to connect** at session start, so
  `--callers`, `--impact` and `--test-gate` and `find_referencing_symbols` could not be asked. No LSP tool was offered to this session.
  Every entry is of the layer grep: callers come from `git grep` and the Grep tool on the symbol name, each match read (confidence high
  where the match is a definition or an import, medium for a reach count). Every entry carries `ripwire failed: exit 127; serena failed:
  not connected`. A call that goes only through the bundled CLI (`runBundled`) is not a reference: such tests are named in
  `regression-set.md` as a group.
- "Transitive reach" counts production entry points and test files reached by following the references up to a CLI command, a hook, the MCP
  server, a generated package or a test file. It is a lower bound.
- Names of tests, scenarios, tasks, defects and rules of earlier changes stand in backticks: they are file names or history here, not
  references of this change. The column Component names the realizing component (architecture §2); the planner replaces it by task IDs in
  step 4.
- **Files with uncommitted edits of other sessions** (ignored here): `.sdd/003-opencode-release/trace.json`,
  `.sdd/004-cost-and-token-efficiency/change.md` and `trace.json`, `.sdd/008-rust-switch-assessment/trace.json`,
  `.sdd/010-reliable-records-and-role-tools/change.md` and `ids.json`, `.sdd/SDD.md`, `.sdd/registry.json`; untracked: the folders of
  CHG-009, CHG-011, CHG-012, CHG-014 to CHG-017, `.sdd/_notes/`, `.claude/agent-memory/`, `bash.exe.stackdump`, `out11.log`. The uncommitted
  edit of `.sdd/004-…/change.md` closes the defect `D-001` that blocks `C004-T-012`; at HEAD the task is still `blocked`.
- No test was run and no source file was edited.
- **Refresh at `997780ad` (revision of this plan after D-002 to D-005 and the overlaps with CHG-020).** CHG-018 is archived (`d62f5116`); of CHG-020 `C020-T-001` to
  `C020-T-005` are done and `C020-T-006` is in progress (`src/cli/commands.ts` has an uncommitted edit, the text check; its lines below are those of the working
  tree). The tables of section 2 keep the lines of `c5159ac` where no task of the revised plan reads them and carry the lines of `997780ad` for the components that
  the tasks named in the brief change (C010-T-001, C010-T-003, C010-T-004, C010-T-015 to C010-T-017, C010-T-019, C010-T-021, C010-T-023, C010-T-024, C010-T-027 to
  C010-T-029, C010-T-031, C010-T-033 to C010-T-036, C010-T-064); entries E-201 to E-244 stay as taken at `c5159ac`, E-281 onwards are new. **ripwire is absent** (exit 127)
  and the entries that say serena used `find_referencing_symbols` (it connected this time; its line labels are 0-based and were converted by adding 1); the rest is grep,
  each match read. Lines not read again at `997780ad` (the plugin texts other than the conductor's tool line, `gate.ts`, `hash.ts`, `status.ts`, the lint engine) are
  those of `c5159ac` and may have moved with CHG-004 tasks `C004-T-012` to `C004-T-019`, which are done.

## 2. Components

For each component: the files and symbols that change, who calls or reads them, what pins them, what follows from them. "Bundle" is
`plugins/architect/scripts/sdd.mjs` (built by `npm run build`; E-244).

| Component | Files and symbols to change (HEAD lines) | Direct callers and readers | Reach | Pinned by (fixed values, line anchors, byte-for-byte texts) | Follows |
|---|---|---|---|---|---|
| C010-COMP-001 CLI front-end | `src/cli/commands.ts`: `ROWS` :740-782, `COMMANDS` :786, handlers `gateApprove` :183, `changeRevise` :224, `changeStop` :235, `gateRecord` :247, `taskSet` :318, `defectAdd` :333, `guardBash` :629, and handlers for six new commands (`now` is built, row :782, handler :661); `checkOptions()` :797 with the text check of CHG-020 at :815-821 and its own lists `MARKED_TEXT_COMMANDS` and `MARKED_TEXT_OPTIONS` :825-826, which C010-T-004 replaces by the column "Mark" of `text-options.ts`; `src/cli/run.ts` `execute` :116-149 (positionals :137-147, required options :148, `checkOptions` :149); `src/cli/writing-commands.ts` :25; `src/cli/errors.ts` `entries` :15, the row `ERR-CLI-037` :40 (CHG-020), `CATALOGUE` :47; `src/cli/check.ts` :31, :35 (E-201, E-202, E-203, E-205, E-206, E-207, E-208; lines of the plan revision: E-281, E-282) | `run.ts` imports `COMMANDS` (:9) and reads it in `GROUPS` :32, `findCommand` :39 and :43, help :57-58; `guard-bash.ts` reads `WRITING_COMMANDS` (:191, :202-203); `opencode-permissions.ts` :70 | every `sdd` call on every host (one bundle); help text; the SDD_DEBUG test that runs each row with its `sampleArgs` (`frontend.test.ts:197`) | `frontend.test.ts:20-21` (error and CLI contract lists), `:25-39` (`PENDING_*` maps), `:74-84`, `:86-109`; `writing-commands.test.ts:22-27`, `:36-40`, `:87-113` (E-245, E-246); `permissions.test.ts:31` | bundle; help list; the corpus needs three cases per new `cwd` row |
| C010-COMP-002 Text input | new `src/cli/text-options.ts` (data) and `src/cli/text-input.ts`; `run.ts` `execute` reads the `-file` form before `checkOptions` :149; `checkOptions()` of `commands.ts` (:797-826, CHG-020) reads the column "Mark" of `text-options.ts` in place of its own two lists, each value of a repeated option, after the text files and the required options (C010-T-004; E-290); `src/workspace/init.ts` writes `.sdd/_texts/.gitignore` | `guard-bash.ts` imports data from `src/cli/` already (`writing-commands.ts`, :28), so the new data module must stay free of imports that cost start-up time (hook p95 limit 300 ms) | every command with a free-text option (22 rows of C010-IF-009 §4) and the bash guard | none yet; `frontend.test.ts` SDD_DEBUG run needs `sampleArgs` that do not read a real file | bundle; `README` text |
| C010-COMP-003 State log engine | new `src/records/`; no existing symbol changes | callers: `gate.ts`, `commit.ts`, the new handlers | gate events, `item set`, `decision add`, `review register`; `sdd archive` moves the whole folder (`src/archive/apply.ts:25`), so the log moves unchanged | `state-log-entry.schema.json`, `registry-defect.schema.json` of this change; no test exists | new files in every change folder; `.sdd/_archive` readers |
| C010-COMP-004 Review registrar | new `src/records/review.ts` | `review register` handler; `gate.ts` for the not-registered, changed and missing check | the review files of every later change; `src/lint/engine.ts` for LINT-SEC-001 | none yet | `reviews/` folder |
| C010-COMP-005 Old reader | `src/gate/critic-parse.ts` `criticFindings` :27, `criticReportPath` :19 (names `90-critic-report.md`, `critic-report.md`), new function for entries not read (E-217) | `gate.ts` :71 (`gateSummary`) and :142 (`approvalBlockers`) only; `C004-T-013` adds a third reader (`pack`) | every change of this repository that has a critic report (CHG-004, CHG-008, CHG-010 and CHG-013 among them); the summary and the approval | `tests/integration/cap08/TS-801.test.ts:24-25`, `TS-809.test.ts`, `TS-810.test.ts` write old reports; `tests/unit/workspace/templates.test.ts` | none |
| C010-COMP-006 Gate engine | `src/gate/gate.ts`: `gateSummary` :62 (constant `Proposed waivers: (none)` :99, stale by `phaseHash` :87-88, critic open count :71), `approvalBlockers` :129, `approve` :154 (waivers :161, :166-169; row :171-174), `record` :184 (row :197); `src/cli/commands.ts` handlers above; `src/workspace/change-md.ts` `appendGateLog` :107 (E-209, E-210, E-211, E-212, E-221) | `gateSummary`: `gateShow` :137; `approvalBlockers`: `commands.ts` :152 and `approve` :155; `approve`: `commands.ts` :158; `record`: `commands.ts` :178, :188, :198; readers of the Gate log: `src/usage/history.ts:29-45` (decision words `Approved`, `Revise`, `Stop`, `(correction)`) and `src/lint/rules/gate-001.ts:18` (E-222) | `sdd gate show`, `approve`, `change revise`, `change stop`, `gate record`; every conductor gate; 17 test files through `gate-fixture.ts`; `src/usage/` windows | `TS-801.test.ts:30`, `:35`; `TS-805`, `TS-808`, `TS-809`, `TS-810`, `TS-814`; `gate/record.test.ts:17` (row text); `chg005/C005-TS-168.test.ts` | bundle; `registry.json`, `SDD.md` and `trace.json` change with every approval |
| C010-COMP-007 Approval hash engine | `src/gate/hash.ts` `phaseHash` :74, `idHashes` :88, `readApprovals` :102, `recordApproval` :108; `src/gate/stale.ts` `staleCheck` :21 (compare :33); the comparison sites outside the file: `src/cli/check.ts:35`, `src/gate/gate.ts:88`, `src/cli/commands.ts:361` (`hashCmd`), `:375` (`staleCmd`) (:309 and :336 at `c5159ac`; E-281); `src/model/graph.ts` ID hash (E-213, E-214, E-208) | `phaseHash`: `gate.ts` :88 and :109, `stale.ts` :33, `check.ts` :35, `commands.ts` :309; `idHashes`: `hash.ts` :110, `revise.ts` :22; `staleCheck`: `commands.ts` :327, `check.ts` :31 | every approval and every stale check of every change; 12 test files and fixtures import `hash.ts` (`cap08`, `chg004`, `chg005`, `chg006`) | golden `sha256:c9c7849f…` in `TS-806.test.ts:20` and `C005-TS-169.test.ts:12` (rule 1 must keep it); `TS-805`, `TS-807`, `TS-816` | `approvals.json` of every change gains a rule number only at the next approval |
| C010-COMP-008 Change-set engine | `src/gate/revise.ts` `impact` :19, `impactLines` :34 and, once `C004-T-012` and `C004-T-013` are done, `src/gate/review-baseline.ts`, `src/gate/pack.ts`, `src/model/graph.ts` (E-215) | `impact`: `gate.ts` :20 and :58 only; no direct test of `revise.ts` | `gate show` of a phase in revision; `sdd changes`, `sdd pack` and `sdd review-baseline` of CHG-004 | `TS-814.test.ts:45-60`; the eval `TS-815` | none |
| C010-COMP-009 Record committer | `src/gate/commit.ts` `commitPreconditions` :61 (its first line `walkChange()` :62 is the walk of CHG-018, defined :30, kept as it is and first, C010-T-023, C010-T-024), `commitApproval` :71; `src/cli/commands.ts` :188 and :205 (E-216, E-283) | `commands.ts` only (and `tests/unit/gate/commit-walk.test.ts:26`); git started through `nativeExecutable` (`src/io/paths.ts`); the walk imports `coded`, `GIT`, `HEAD`, `sameName` of `src/io/agent-folder.ts` (E-284) | `gate approve --commit`; the new `commit` verb; `src/usage/history.ts:82` reads the gate commit subject back as the time of an approval (E-222) | `TS-818.test.ts`, `TS-819.test.ts:29` (staged `README.md` refuses), `cli/exec-lookup.test.ts:49-73`; `cap08/git-fixture.ts`; the tests of the walk, unedited: `tests/unit/gate/commit-walk.test.ts` and `tests/integration/chg018/C018-TS-130.test.ts` to `C018-TS-136.test.ts` (rows 19 and 20 of its refusal texts, before any git process) | the subject `CHG-<NNN>: <gate> approved by <name>` is a contract of `src/usage/history.ts`; the record commit must not match it |
| C010-COMP-010 Tracking engine | `src/tracking/task.ts` `setTask` :113 (`TaskSetOptions` :23, `TRANSITIONS` :15, lite lines :96); `src/tracking/defect.ts` `addDefect` :25, `write` :20, `closeDefect` :39; `src/workspace/status.ts` `DEFECT_FIELDS` :121, `registryDefect` :123 (E-218, E-219, E-220) | `commands.ts` :270 (`setTask`), :283 (`addDefect`), `defectClose` :290, `defectReopen` :298; `status.ts` :116 | `sdd task set` and `defect *` of every implementer session; `registry.json` of every change | `cap09/TS-901` to `TS-905`, `TS-908`, `TS-909`, `TS-911`, `TS-923`, `TS-924`; `faults.test.ts`; `chg005/C005-TS-167.test.ts`, `C005-TS-176`, `C005-TS-179`; `cap01/TS-101` to `TS-105` read the archived registry schema (`TS-101.test.ts:15`) | `registry.json`; `src/lint/rules/hand-001.ts:26` needs `task set` and `defect add` in the hand-off |
| C010-COMP-011 Workspace model and lint engine | `src/lint/engine.ts` `filesOf` :72, texts :174-178, phase filter :217-218; `src/model/graph.ts` `listMarkdown` :113-116; `src/trace/` (open items date); `src/workspace/layout.ts` `ROOT_DIRS` :3 (no `_texts`), `ROOT_FILES` :2; `src/workspace/status.ts`; `src/workspace/init.ts` (E-223, E-224, E-225) | `lintWorkspace`: `gate.ts` `lintPhase`, `lint` command, `check.ts`, `src/hooks/post-write.ts:27` (quick lint, `file` option); `buildChangeGraph`: 7 test files, `trace`, `gate`, `lint` | every lint, trace and gate run; the post-write hook; `LINT-WS-002` | `TS-716.test.ts:20` (open-items rows); `unit/lint/fixtures.test.ts`; `frontend.test.ts:211-225` lints a copy of this repository's `.sdd/` (reads `waivers`) | `80-traceability.md`, `85-open-items.md`, `trace.json` regenerate |
| C010-COMP-012 Guard cores | `src/hooks/guard-bash.ts` as CHG-018 left it (E-285, E-286; lines of `997780ad`): `decideBash` :852, `BashOptions` :843 (`expands`, `windows`, `caller: "claude-hook"` :849), `VERSION_PROBES` :635, `GIT_READ` :781, `GIT_OUTPUT_OPTIONS` :787, `refusedGitWord` :801, `gitRead` :813, `ALLOWED` :40 (the summary of C018-IF-001), `deny` :838; `src/io/agent-folder.ts` (new in CHG-018: `coded` :48, `walk` :104, `readings` :147, `firstInAgentFolder` :166), which the guard and the walk of the gate commit share; `src/hooks/guard-path.ts` `decidePath` :75 (E-226 to E-231, E-287) | `decideBash`: `commands.ts` :630 (passes `{ caller: "claude-hook" }` since CHG-013), `copilot.ts` :207, `shell.ts` :235 and tests in 10 files (Serena, E-286); `decidePath`: `commands.ts` :622, `copilot.ts` :198, `files.ts` :95; the callers that give the corpus a caller name are the hook (:630), `tests/guards/forms.ts:78`, `tests/integration/chg018/session.ts:22` and `bash-corpus.test.ts:147` (E-286) | the Claude Code hook, the Copilot hook, the sdd MCP server shell and write tools, the OpenCode rules, the corpus replay, the benches | anchors `if (entry) {` (:893) and `const dialect = dialectOf(tool);` (:861) exactly once each (`contracts/claude-behaviour.test.ts:87`, `:98`); the `Allowed:` text of CHG-018: `guard-message.test.ts:29-31` and `:34-41` (byte for byte), `tests/guards/install.test.ts:57-60` (its opening), `tests/integration/chg018/C018-TS-121.test.ts:46` (against `allowedSummary()` of the spec of CHG-018); `bash-corpus.test.ts:114-140` (the 186 allowed cases of `b72a877` by SHA-256: C010-T-033 keeps each of them allowed); `permissions.test.ts:296-330` (list of refused git cases) and `:136`; corpus `bash-corpus.json` (841 cases, 8,284 non-empty lines), `path-corpus.json` | bundle; four `0.0.1` replay reports (every corpus case, `BG-487` among them); OpenCode `edit` and `bash` rules |
| C010-COMP-013 Guard callers | `src/cli/commands.ts` `guardBash` :629 (passes `{ caller: "claude-hook" }` :630) and `guardPath` :621; the row `guard-schedule` :768 with `guardSchedule` :640 and `guardScheduleFault` :651 is a third guard caller of CHG-020 that no CHG-010 task changes; `src/hooks/copilot.ts` `decideArchitect` :174-211; `src/mcp/tools/shell.ts` :235; `src/mcp/tools/files.ts` :95 (E-204, E-232, E-233, E-281, E-286, E-289) | hooks: `hooks/hooks.json`; the MCP server dispatch | all three callers of the guard cores | `mcp/shell.test.ts`, `mcp/files.test.ts`, `cap03/hook-adapter.test.ts`, `cap06/copilot-hook-names.test.ts` | bundle; replay reports |
| C010-COMP-014 OpenCode rule generator | `scripts/generate/emit/opencode-permissions.ts` `editRules` :51, `bashRules` :65, `GLOB_GAPS` :102 (CHG-018 added deny rules for `.git`, `HEAD`, `.gitattributes` and gap rows; `serena-launch` is a `deny` row of `WRITING_COMMANDS` :47); `plugins/architect/targets/opencode.json` table list (E-234, E-292) | `scripts/generate/emit/opencode.ts`; `scripts/check/targets/perm.mjs`; `scripts/release/check.ts` | the generated OpenCode package; ERR-GEN-004 stops generation when the table differs | `permissions.test.ts:117-136`, `:265`; replay `opencode-permissions` mechanism | `dist/` packages (untracked); `docs/releases/opencode/*` |
| C010-COMP-015 Conductor and its skills | `agents/sdd-conductor.md` (70 non-empty lines), `skills/gate-protocol/SKILL.md` (wiring section :99-109; answer table :63-69), `interview-protocol`, `phase-ideation`, `phase-spec`, `phase-plan`, `commands/gate.md`, `revise.md`, `decide.md`, `init.md`, and the host wiring files `targets/copilot/wiring/gate-protocol.md` and `interview-protocol.md`; every one of them starts from the text that CHG-020 leaves (C020-T-008, C020-T-009: line 7 of the conductor already holds `CronCreate`, `CronList`, `CronDelete` and the usage tool; lines 69 to 72 and the wiring sections change in place, new rules go below line 72; the confirmation step of `revise.md`) (E-236, E-239, E-293) | the conductor on every host; `commands/*` generated as `architect-<name>.md` | `PLG-SIZE-001` (conductor 64,000 characters in total, each skill 24,000) | conductor lines 19, 49, 63, 64, 69 (`wiring.test.ts:203`, `constructs.test.ts:163`, `:278-279`, `:336-337`, `:364`); `wiring.test.ts:275` (gate-protocol line 99); `C006-TS-117.test.ts:10-13` (interview-protocol sentences) | `targets/copilot.json` and `opencode.json` anchors; the two host files `targets/*/wiring/gate-protocol.md` (the shell-quoting sentence, :29 and :16) |
| C010-COMP-016 Critic and critique rubrics | `agents/sdd-critic.md` (26 lines; file rule :14-15), `skills/critique-rubrics/SKILL.md` (E-235) | the critic; `critic-parse.ts` reads the old form | none by code | the critic is exactly 26 lines (`wiring.test.ts:347-358`); `chg007/C007-TS-201`, `C007-TS-203`, `C007-TS-205`, `C007-TS-207`, `C007-TS-209`, `review-points.test.ts:35` read the section `Rubric — plan` | the evals `cap07/*` that write or grade `90-critic-report.md` (`regression-set.md`) |
| C010-COMP-017 Other agents and `sdd-conventions` | `agents/sdd-auditor.md` (tools line 7), `sdd-researcher.md`, `sdd-options-analyst.md`, the author agents; skills `sdd-conventions` (CLI paragraph :13-18; files only the CLI writes :89-95), `research-protocol`, `options-analysis`; `scripts/check/tools.mjs` (`if09Rows` :29; row A0 of C020-IF-001 read by `c020RowA0` :19, which C010-T-027 follows with a third table, C010-IF-012 §1, with no row A0) and `tests/integration/cap02/agents-if09.test.ts` (:11, :34-39) (E-237, E-238, E-265, E-291) | `sdd-conventions` is inlined by all ten agents (`wiring.test.ts:438`) | every dispatch of every agent pays each added character | `wiring.test.ts:202` (line 13), `:204`, `:282`, `:304` (lines 16-18); `frontmatter.test.ts:252`; `agents-if09.test.ts:11`; `doctor-variants.test.ts:179` (researcher tools string) | `targets/*/wiring/cli-conventions.md`, `file-inspection.md`, `cli-auditor.md`; generated server profile of the auditor |
| C010-COMP-018 Templates and constitution | `templates/{full,lite}/20-plan/handoff.md` (Reporting protocol :17-26); `skills/planning`; `templates/constitution/constitution.md` (Version control :46, row :50); `.sdd/_constitution/constitution.md` (:86, row :90, Approval :107) (E-240, E-241) | `sdd init`, `sdd template show`, the tarball staging (`scripts/package.mjs`, `scripts/check/tarball.mjs`) | every new workspace and every new change | `npm-staging.test.ts:116-129` (lines 23 to 26 of both hand-offs); `hand-001.ts:26`; `chg005/plugin-text.ts:43`; `tests/integration/cli/template.test.ts` follows the file | `build/npm/templates`; the staged copy compared by SHA-256 (`npm-staging.test.ts:110-114`) |
| C010-COMP-019 Documentation and doctor | `plugins/architect/README.md` (`Optional tools` :51, `Workspace layout` :162), `README.md`, `CHANGELOG.md` (newest entry `0.1.1`), `SAFETY.md` (sections 3 and 4), `commands/doctor.md` (E-242) | `scripts/package.mjs:79` names the README | users and the tarball | the SHA-256 of `commands/doctor.md` (`doctor-variants.test.ts:133`); `chg005/C005-TS-129.test.ts:9` (README hand-off step); `cap11/TS-1101.test.ts:32` | doctor variants in `targets/*/wiring/doctor-*.md` |

## 3. Generated files and records that follow

| File | Written by | Why it follows |
|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | `npm run build` | every code component; tests that run `runBundled` and the hooks use it; a source commit without the rebuild leaves them on old code (E-244) |
| `docs/releases/copilot/0.0.1/replay-copilot-hooks.json`, `replay-sdd-mcp-server.json`; `docs/releases/opencode/0.0.1/replay-opencode-permissions.json`, `replay-sdd-mcp-server.json` | `npm run replay -- … --version 0.0.1` (closing steps of a guard commit in the plan of CHG-013) | each holds every corpus case, so a changed or added case needs a regenerated report in the same commit; `release-check.test.ts` fails otherwise (E-259) |
| `plugins/architect/targets/opencode.json` (permission table) | by hand, checked by ERR-GEN-004 | must equal `bashRules()` and `editRules()` |
| `dist/` packages, `build/` | `npm run generate`, `npm run package` | untracked; the server replay installs the tarball from `dist/` |
| `registry.json`, `SDD.md` status block, `trace.json`, `80-traceability.md`, `85-open-items.md` | `sdd status --write`, `sdd trace --write` | change with every gate event, task report and defect |
| `state-log.jsonl`, `state-log.head`, `state-overview.md`, `.sdd/_texts/.gitignore` | the new engine | new files in each change folder; the folder moves at archive |

## 4. What the plan should know

1. **Two guard callers are named by CHG-013, not by CHG-010.** `BashOptions.caller` is typed `"claude-hook"` (:849) and `guardBash` now passes it
   (`commands.ts:630`; at `c5159ac`, E-204, it passed nothing). It is read by `powershellFormReason()` :602 and :898 only. The values `copilot-hook`
   and `mcp-server`, and the reading of the option for the `Allowed:` text and the git rows, are CHG-010 work (C010-IF-011 §6; C010-T-031, C010-T-033)
   (E-229, E-285, E-286).
2. **The bash guard has one deny text for all callers** (`ALLOWED` :40, which is the summary of C018-IF-001 since `C018-T-010`; appended by `deny` :838, E-230,
   E-285). C010-IF-011 §5 gives a text per caller made from it, so `deny` needs the caller; `guard-message.test.ts:34-41` compares the text byte for byte
   and `C018-TS-121.test.ts:46` compares it with the spec of CHG-018 (E-286).
3. **Four sites compare a phase hash with the stored one**, not one: `stale.ts:33`, `check.ts:35`, `gate.ts:88` and the printout of
   `commands.ts` :309 and :336. A rule number that only `staleCheck` reads leaves `sdd check` and `gate show` on rule 1 (E-208, E-213, E-214).
4. **`src/model/graph.ts` and `src/lint/engine.ts` take every `.md` file** of a change folder (E-223, E-224), so `reviews/*.md`,
   `state-overview.md` and the change-level `questions-log.md` are parsed for IDs and linted unless the walk excludes them. LINT-SEC-001
   gets its texts only from graph files (engine :174-178), so `state-log.jsonl` and the review files need a second source in the engine.
5. **The Gate log is read by code** (`src/usage/history.ts:29-45`): the decision cell must still begin with `Approved`, `Revise` or `Stop` and
   keep `(correction)`; the gate commit subject is matched by `/^CHG-(\d{3}): (G[123]) \([a-z]+\) approved by ./` at `history.ts:82`.
6. **The auditor loses `Write`.** The generated Copilot server profile of the auditor is pinned as `Write, Bash` → `sdd-files`, `sdd-shell`
   (`frontmatter.test.ts:252`); with tools `Bash, Read` the profile `sdd-files` is gone (C010-IF-012 §1, C002-REQ-117).
7. **The walk of CHG-018 stands first in the gate commit** (D-004). `commitPreconditions()` :61 calls `walkChange()` :62 before its first git call; C010-T-023 and
   C010-T-024 change `commit.ts` around it and the other causes of C010-REQ-411 come after it, in one refusal. Three tests pin it: `commit-walk.test.ts`
   (no git process), `C018-TS-130` to `C018-TS-136`, and the reasons of rows 19 and 20 in `errors.ts` through `ERR-CLI-018` (E-283).
8. **The text check of CHG-020 has lists of its own** (`MARKED_TEXT_COMMANDS`, `MARKED_TEXT_OPTIONS` :825-826, with `waive-note` already named) and reads only
   `note`, `reason` and `waive-note` of four commands. C010-T-004 makes it read the column "Mark" of `text-options.ts`; C010-T-015, C010-T-016 and C010-T-021
   widen it to the new commands, so the lists go in the commit of C010-T-004 and no later task adds a name to them (C010-CON-10; E-290). The block is in the
   working tree and not yet committed (`C020-T-006` is in progress at `997780ad`).
9. **`sdd now` is built** (`commands.ts` row :782, `now` :661, `SDD_TEST_NOW`) and `ERR-CLI-037` stands at `errors.ts:40`: the commands of CHG-010 that are new are six, the
   codes 15 (`ERR-CLI-024` to `ERR-CLI-036`, `WARN-CLI-005`, `WARN-CLI-006`). C010-T-003 builds no verb (E-281, E-282).
10. **Row A0 is read by three files**, not two: `scripts/check/tools.mjs:19`, `agents-if09.test.ts:34-39` and `cap02/TS-219.test.ts:27-30`. The last is named by no task of
    CHG-010; it reads the conductor's row only and stays green when C010-T-027 adds a third table without a row A0 (E-291).

## 5. Evidence

- **E-201** `src/cli/commands.ts:585` › `ROWS` — the command table holds the rows `init` to `version` (:586-621; `usage` :620, `check` :596, `id next` with `--count` :591); `COMMANDS` is built at :625 and takes `writes` from `WRITING_COMMANDS`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-202** `src/cli/commands.ts:146` › `gateApprove` — `--note` is checked after `approvalBlockers` (:152-154); `--waive` is a repeated string and `--usage` and `--commit` exist already (:598); no usage step yet (`C004-T-015` adds it); the commit runs at :151 and :163-167.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-203** `src/cli/commands.ts:176` › `changeRevise` — `change revise` and `change stop` require `--reason` (:589-590), `gate record` requires `--decision` and `--note` (:599); each calls `record()` (:178, :188, :198) with one text.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-204** `src/cli/commands.ts:511` › `guardBash` — calls `decideBash(parseHookInput(ctx.stdin()))` without an option, so the hook passes no caller name at HEAD; `guardPath` :503 calls `decidePath` the same way.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-205** `src/cli/run.ts:116` › `execute` — Node `parseArgs` with `strict: true` (:119); positionals are checked in a fixed count (:137-147, "unexpected argument"), required options at :148, `checkOptions` at :149; nothing reads a `-file` option.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-206** `src/cli/errors.ts:15` › `entries` — rows `ERR-CLI-001` to `ERR-CLI-022` (the row of `ERR-CLI-018` at :33), `WARN-CLI-001`, `WARN-CLI-002`, `WARN-CLI-004`; `ERR-CLI-023` and `WARN-CLI-003` are not in the catalogue yet; `ERR-CLI-024` and `WARN-CLI-005` are free.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-207** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — read by `src/hooks/guard-bash.ts` (:191, :202-203), `src/cli/commands.ts:625`, `scripts/generate/emit/opencode-permissions.ts:70` and `tests/guards/writing-commands.test.ts`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-208** `src/cli/check.ts:35` › `-` — `sdd check` compares `phaseHash(dir, phase).hash !== p.approvedHash` itself and calls `staleCheck(dir, true)` at :31; the file is new since the spec evidence (`C004-T-011`) and is named by no component of the architecture.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-209** `src/gate/gate.ts:62` › `gateSummary` — one caller (`gateShow`, `commands.ts:137`); the line `Proposed waivers: (none)` is constant (:99); stale is decided by `phaseHash(...) !== approvedHash` (:87-88); the critic count comes from `criticFindings` (:71).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-210** `src/gate/gate.ts:129` › `approvalBlockers` — the checks run in the order stopped or archived, predecessor, lint errors (waived by code or any ID), markers, critic blockers (:142); callers `commands.ts:152` and `gate.ts:155`; it throws at the first refusal, so no function lists all causes.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-211** `src/gate/gate.ts:154` › `approve` — every waiver gets the one note (:161); `change.md` `waivers` are appended (:166-169); one Gate log row of six cells (:171-174) with the words as `"${o.note}"`; one caller, `commands.ts:158`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-212** `src/gate/gate.ts:184` › `record` — revise and stop run no check of the phase or of the change status; one Gate log row (:197) with the one text; three callers in `commands.ts` (:178, :188, :198).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-213** `src/gate/hash.ts:74` › `phaseHash` — hashes every file of the phase but the two generated ones (`GENERATED` :12), with the lite-plan normalisation (:77-80); `idHashes` :88 and `recordApproval` :108 store no rule number; callers: `gate.ts` :88 and :109, `stale.ts:33`, `check.ts:35`, `commands.ts:309`, `revise.ts:22`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-214** `src/gate/stale.ts:21` › `staleCheck` — compares `phaseHash` with the `approved_hash` of `change.md` (:30-33); callers `commands.ts:327` and `check.ts:31`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-215** `src/gate/revise.ts:19` › `impact` — added, modified and removed IDs from the per-ID hashes of `approvals.json` (:20-25); imported only by `gate.ts:20`; no test imports the file.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-216** `src/gate/commit.ts:25` › `commitPreconditions` — work tree, committer identity, and nothing staged at all (:28-30); `commitApproval` :34 runs `git add --` and `git commit -q -m … --` over the change folder, `SDD.md` and `registry.json`; git is started through `nativeExecutable` (:16).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-217** `src/gate/critic-parse.ts:27` › `criticFindings` — reads `90-critic-report.md` or `critic-report.md` (:19-24); readers `gate.ts:71` and `gate.ts:142`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-218** `src/tracking/task.ts:113` › `setTask` — `TaskSetOptions` (:23) has a required `status`; transitions at :15; lite plans get four field lines (`setLiteField` :96); one caller, `commands.ts:270`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-219** `src/tracking/defect.ts:25` › `addDefect` — the reporter is a free string (`commands.ts:283` falls back to the git user); `write` :20 rewrites the whole `defects:` key; `closeDefect` :39 and `reopenDefect` :49 have no text for evidence or a cause.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-220** `src/workspace/status.ts:121` › `DEFECT_FIELDS` — a fixed list of nine keys; `registryDefect` :123 projects them, so a new key never reaches `registry.json`; `waivers` pass through unchanged (:117).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-221** `src/workspace/change-md.ts:107` › `appendGateLog` — adds one row of the cells it is given; two callers (`gate.ts:171`, `:197`); `waiversYaml` :101 writes the `waivers` list.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-222** `src/usage/history.ts:29` › `gateLogRows` — reads the Gate log table: the decision cell must begin with `Approved`, `Revise` or `Revision opened`, or `Stop`, and `(correction)` marks the kind (:37-43); `readGitHistory` matches the subject by the pattern at :82; `src/lint/rules/gate-001.ts:18` reads the rows too.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-223** `src/lint/engine.ts:72` › `filesOf` — walks every `.md` file; the texts of a change come from `graph.files` (:174-178), a finding is kept by its path (`inScope` :89) or by `crossPhase` (:217-218, a rule with `phase` equal to the requested phase).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-224** `src/model/graph.ts:113` › `listMarkdown` — every `.md` file under a change folder enters the graph (:113-116), `reviews/` and the change-level `questions-log.md` included once they exist.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-225** `src/workspace/layout.ts:2` › `ROOT_FILES` — holds `SDD.md`, `registry.json` and `usage.jsonl` (committed since `C004-T-003`); `ROOT_DIRS` :3 has no `_texts`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-226** `src/hooks/guard-bash.ts:592` › `decideBash` — order: tokenise, path rule (:607-610), allowlist (:611-616), pipe check (:617), sdd rules (:618-621), word forms (:622-623); the anchors `if (entry) {` (:618) and `const dialect = dialectOf(tool);` (:601) occur once each; three production callers (`commands.ts:512`, `copilot.ts:207`, `shell.ts:235`).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-227** `src/hooks/guard-bash.ts:541` › `refusedGitWord` — every word after the read verb is compared; the word `-o` is refused for every verb at :549, `git grep` included; `gitRead` :553 only checks this; the lift of C010-IF-011 §1 stands here.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-228** `src/hooks/guard-bash.ts:453` › `VERSION_PROBES` — seven probes in one list (`node -v`, `node --version`, `git --version`, `claude --version`, `serena --version`, `ast-grep --version`, `uv --version`); no `HOOK_VERSION_PROBES`, no `PULL_REQUEST_VIEW`, no `git tag` or `git branch` shape; read by `versionProbe` :454, `opencode-permissions.ts:65` and `permissions.test.ts:136`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-229** `src/hooks/guard-bash.ts:583` › `BashOptions` — `expands`, `windows` and `caller?: "claude-hook"`; the comment of `caller` says "Not read before C013-T-004", and `decideBash` reads `options.expands` and `options.windows` only.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-230** `src/hooks/guard-bash.ts:37` › `ALLOWED` — one text for every caller; `deny` :578 appends it to each message as `Allowed: …`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-231** `src/hooks/guard-path.ts:56` › `decidePath` — folder rule only (lexical :79, real :88, physical :90, hard links :93); `PathOptions` :27 has `memoryFolder` only; three production callers (`commands.ts:504`, `copilot.ts:198`, `files.ts:95`); no rule on a file name or on the agent.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-232** `src/hooks/copilot.ts:207` › `decideArchitect` — calls `decideBash` for each dialect without a caller (:207); `decidePath` is called with the agent type in `core` (:186, :198) and `memoryFolder: false`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-233** `src/mcp/tools/shell.ts:235` › `run` — `decideBash` with the fixed agent type `architect:sdd-mcp-server` and `{ expands: false }`; the server then starts the executable that `resolveOnPath` finds (:260); `files.ts:26` holds `AGENT_TYPE`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-234** `scripts/generate/emit/opencode-permissions.ts:58` › `bashRules` — builds the rules from the exported lists (`GIT_READ` :60, `VERSION_PROBES` :65, `PIPE_ONLY_FORMS` :66, `GIT_OUTPUT_OPTIONS` :68, `WRITING_COMMANDS` :70); `editRules` :44 holds two rules; `GLOB_GAPS` :95-114 holds thirteen gap rows.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-235** `plugins/architect/agents/sdd-critic.md:14` › `-` — the file rule "Write exactly one file: the phase's critic report" (:14-16); 26 lines in all (24 non-empty); tools `Read, Grep, Glob, Bash, Write` (:7).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-236** `plugins/architect/agents/sdd-conductor.md:63` › `-` — "Use Bash only for `sdd`, read-only `git` and tool version checks" (:63); the answer rule "pass P-01's complete answer as `--note`" stands at :70-72; line 19 is the CLI anchor, line 49 the agent reference, lines 64 and 69 name `AskUserQuestion`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-237** `plugins/architect/agents/sdd-auditor.md:7` › `tools` — `Bash, Read, Write`; the commands at :15-18; line 13 anchors the `cli-auditor` variant.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-238** `plugins/architect/skills/sdd-conventions/SKILL.md:13` › `The CLI` — CLI paragraph :13-15, file inspection :16-18 (anchors of two host variants), files only the CLI writes :89-95; 150 lines; preloaded by all ten agents.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-239** `plugins/architect/skills/gate-protocol/SKILL.md:108` › `Claude Code wiring` — "Pass the answer to the CLI unchanged: quote it for the shell" at :108-109, and the same sentence in `targets/copilot/wiring/gate-protocol.md:29` and `targets/opencode/wiring/gate-protocol.md:16`; the answer table at :63-69; `--note` is the whole answer at :71.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-240** `plugins/architect/templates/lite/20-plan/handoff.md:24` › `Reporting protocol` — lines 23 to 26 of both hand-offs hold the `task set` and `defect add` commands in the argument form (`--note "<summary>"`, `--summary "<what is wrong>"`).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-241** `plugins/architect/templates/constitution/constitution.md:50` › `Version control` — the row `Commit .sdd/ at each gate approval | no`, then a `## Usage` section at :56 (since `C004-T-003`); the repository's `.sdd/_constitution/constitution.md` holds the row at :90 (`yes`) and `## Approval` at :107.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-242** `plugins/architect/commands/doctor.md:1` › `-` — the doctor text; its SHA-256 is asserted by `tests/integration/cap05/doctor-variants.test.ts:133` and its rows by :134-143.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-243** `tests/replay/adapter.ts:191` › `-` — the stub adapter passes `{ expands: !server }` only; the real adapters under `tests/replay/adapters/` run the product, so the caller name there comes from product code.
  - layer: grep · confidence: medium
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-244** `plugins/architect/scripts/sdd.mjs:1` › `-` — the tracked bundle (15,687 non-empty lines, 81 commits); built from `src/cli.ts`, run by `runBundled` in the tests, by the hooks and benches, and copied into the Copilot package and `architect-sdd`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-281** `src/cli/commands.ts:740` › `ROWS` — rows :740-782 (`check` :751, `guard-schedule` :768, `version` :781, `now` :782), `COMMANDS` :786; handlers `gateShow` :171, `gateApprove` :183, `changeRevise` :224, `changeStop` :235, `gateRecord` :247, `taskSet` :318, `defectAdd` :333, `hashCmd` :361, `staleCmd` :375, `checkCmd` :431, `guardPath` :621, `guardBash` :629, `guardSchedule` :640, `guardScheduleFault` :651, `now` :661; `run.ts:149` calls `checkOptions`; 41 commits and 765 non-empty lines; the working tree holds an uncommitted edit of `C020-T-006`.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; lines of the working tree, `commands.ts` differs from HEAD (uncommitted work of `C020-T-006`)
- **E-282** `src/cli/errors.ts:40` › `entries` — the row `ERR-CLI-037` (CHG-020) stands at :40 after `ERR-CLI-023` :39 and before `WARN-CLI-001` to `WARN-CLI-004` :41-44; `CATALOGUE` :47; `ERR-CLI-018` :33-34; 83 non-empty lines and 13 commits; no `ERR-CLI-024` to `ERR-CLI-036`, `WARN-CLI-005` or `WARN-CLI-006` yet.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-283** `src/gate/commit.ts:61` › `commitPreconditions` — serena `find_referencing_symbols`: referenced by `gateApprove` (`src/cli/commands.ts:188`, the call before `approvalBlockers`) and by `tests/unit/gate/commit-walk.test.ts:26`; its first line `walkChange(root, changeDir)` :62 (function :30-55) is the walk of C018-REQ-107, before the first git call; `commitApproval` :71 is called at `commands.ts:205`; 4 commits and 73 non-empty lines.
  - layer: serena · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted
- **E-284** `src/io/agent-folder.ts:48` › `coded` — new in CHG-018: `GIT` :23, `HEAD` :24, `GITATTRIBUTES` :25, `coded` :48, `walk` :104, `readings` :147, `firstInAgentFolder` :166; `src/gate/commit.ts:8` imports `coded`, `GIT`, `HEAD`, `sameName` from it, and `guard-bash.ts` uses `readings` and `firstInAgentFolder` in step 3 (:876).
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena was not asked for this symbol
- **E-285** `src/hooks/guard-bash.ts:852` › `decideBash` — order at :852-902: input and agent checks, tokenise :862, Windows path word :867-870, the session folder in an agent folder :876-880 (C018-REQ-102), entry and allowlist :881-886, ripwire and ast-grep path words :888-891, pipe check :892, `if (entry) {` :893 (deny rows, Serena, `--cwd`), word forms :897-900; `ALLOWED` :40; `deny` :838; `BashOptions` :843 (`caller?: "claude-hook"` :849, read only at :898 and by `powershellFormReason` :602, :620); `VERSION_PROBES` :635; `GIT_READ` :781; `GIT_OUTPUT_OPTIONS` :787; `refusedGitWord` :801; `gitRead` :813; `PIPE_ONLY_FORMS` :822; `const dialect = dialectOf(tool);` :861 and `if (entry) {` :893 once each; 24 commits and 838 non-empty lines.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: `caller`
  - disclosures: ripwire failed: exit 127
- **E-286** `src/hooks/guard-bash.ts:852` › `decideBash` — serena `find_referencing_symbols`: production callers `src/cli/commands.ts:630` (`{ caller: "claude-hook" }`), `src/hooks/copilot.ts:207` (no option), `src/mcp/tools/shell.ts:235` (`{ expands: false }`); test-side files: `tests/guards/bash-corpus.test.ts` (:85, :96, :107 and :147 with `{ caller: "claude-hook" }`), `forms.ts:78` (`{ caller: "claude-hook", ...options }`), `install.test.ts`, `serena.test.ts`, `writing-commands.test.ts:140`, `tests/integration/cap02/permissions.test.ts` (:143, :266), `tests/replay/adapter.ts:192` (`{ expands: !server }`), `tests/integration/chg018/session.ts:22`, `C018-TS-116.test.ts:24`, `tests/integration/mcp/error-results.test.ts:38`.
  - layer: serena · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted
- **E-287** `src/hooks/guard-path.ts:75` › `decidePath` — changed by CHG-018 (`git diff --stat c066ed32 d62f5116`: 22 lines added; the name test through `src/io/agent-folder.ts`); 6 commits; callers `commands.ts:622`, `copilot.ts:198`, `files.ts:95`. The same diff changed `src/gate/commit.ts` (+43), `src/archive/plan.ts` (+22, row 21), `src/cli/commands.ts` (1 line), `src/cli/writing-commands.ts` (+7), `scripts/generate/emit/opencode-permissions.ts` (+27), `plugins/architect/targets/opencode.json` (+9), `plugins/architect/skills/sdd-conventions/SKILL.md` (1 line, in line 15), `src/hooks/guard-bash.ts` (+271) and `src/io/agent-folder.ts` (new, 181 lines).
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; diff stat of `src plugins scripts bench` only
- **E-288** `plugins/architect/scripts/sdd.mjs:1` › `-` — `git diff --stat 5098ab6e HEAD -- src plugins scripts bench evals` (CHG-020, `C020-T-001` to `C020-T-005`): 14 files, 298 insertions; `src/cli/commands.ts` +41, `src/cli/errors.ts` +1, new `src/hooks/schedule-marks.ts` and `guard-schedule.ts`, `plugins/architect/agents/sdd-conductor.md` (line 7 only), `hooks/hooks.json` (+4), `targets/copilot.json`, `opencode.json` (+4 each), both `install.md`, `mapping-table.schema.json`, `scripts/check/tools.mjs`, `bench/guards.mjs` (+36) and the bundle; the bundle has 103 commits and 16,632 non-empty lines.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-289** `src/hooks/guard-schedule.ts:24` › `decideSchedule` — the hook core of CHG-020; `src/hooks/schedule-marks.ts` holds the prefix and the markers (`leadingMark` imported by `commands.ts:21`, `decideSchedule` by `commands.ts:20`); `plugins/architect/hooks/hooks.json` gained the third `PreToolUse` object, so the plugin names six hook commands (`tests/integration/cap11/TS-1122.test.ts:19`, row :31); no Copilot or OpenCode package holds a hook for it.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-290** `src/cli/commands.ts:815` › `checkOptions` — the block of the text check: `MARKED_TEXT_COMMANDS.includes(spec.name)` :815, each of `MARKED_TEXT_OPTIONS` :816-820 through `leadingMark()`, `CliError("ERR-CLI-037", …)` :819; the two lists :825-826 name `gate approve`, `gate record`, `change revise`, `change stop` and `note`, `reason`, `waive-note`; the function stands at :797 and has one caller (`run.ts:149`).
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; working tree, not committed (`C020-T-006` in progress)
- **E-291** `scripts/check/tools.mjs:19` › `c020RowA0` — reads row A0 of C020-IF-001 from the spec of CHG-020 in the active or the archived folder (:8-17 find the folder, :29 `if09Rows`); `tests/integration/cap02/agents-if09.test.ts:34-39` does the same (seven cells, "may add" in 6); `tests/integration/cap02/TS-219.test.ts:27-30` reads row A0 on its own for the conductor's frontmatter; 2 and 3 commits on the two first files.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-292** `scripts/generate/emit/opencode-permissions.ts:65` › `bashRules` — `editRules` :51, `bashRules` :65, `GLOB_GAPS` :102; 6 commits; `src/cli/writing-commands.ts:47` holds `serena-launch` with guard `deny`; the file has 6 commits and `WRITING_COMMANDS` stands at :25.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-293** `plugins/architect/agents/sdd-conductor.md:7` › `tools` — the tool line now ends `Skill, CronCreate, CronList, CronDelete, mcp__ccd_session_mgmt__get_usage` (case a of `docs/spikes/S-11-scheduling-live.md`); `AskUserQuestion` stays in lines 64 and 69; 8 commits; `sdd-conventions/SKILL.md` has 12 commits, `gate-protocol/SKILL.md` 3, `targets/opencode.json` 12, `copilot.json` 11, `SAFETY.md` 7.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
