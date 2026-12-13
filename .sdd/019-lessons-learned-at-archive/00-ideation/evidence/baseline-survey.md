---
id: "C019-EVD-001"
artifact: evidence/baseline-survey
change: "CHG-019"
phase: 00-ideation
status: draft
---
# CHG-019 — Baseline survey (00-ideation, step 3)

Survey for "Lessons learned at archive": the archive step, the records a collector can read, the parsers that exist, the living files,
transcript reading today, the overlap with open changes, and the size. Commit `db69529a` (HEAD at the start and end of the run). The
working tree has uncommitted `.sdd/` and `tests/integration/chg018/` changes (CHG-018 in progress); no file under `src/` or `plugins/` was
listed as modified at the start of the run, so the entries below describe HEAD.

**Layers.** ripwire absent (`ripwire --version` exit 127), so every question went to Serena. Serena worked for `get_symbols_overview`
(`src/archive/`); it has no verb for the file-level claims asked here, so the rest is grep and Read of the code, confirmed by reading
(confidence medium or high as stated). LSP not used (no `LSP` tool in this session). ast-grep not used (no syntactic-shape question).
No test, build or transcript content was read; transcript facts below come from the reader's code and the CHG-004 interface text.

## 1. Languages, size, tests

- TypeScript source under `src/` (CLI, hooks, MCP server), Node built-ins only; Markdown plugin texts under `plugins/architect/`; `.mjs`
  scripts and eval harness under `scripts/`, `bench/`, `evals/`. Archive code: 548 non-empty lines in 3 files (`src/archive/`); usage code:
  1,847 lines in 12 files (`src/usage/`); `src/cli/commands.ts`: 714 lines.
- Tests: `tests/integration/cap09/` (archive scenarios), `tests/integration/chg005/`, `tests/integration/chg007/`, `tests/integration/chg018/`,
  `tests/integration/faults.test.ts`; 19 test files mention `planArchive`, `applyArchive`, `archiveBlockers` or the `"archive"` verb
  (26 occurrences). The brief forbids running them; no run was made.

## 2. The archive step (question 1)

Today `sdd archive <NNN> [--dry-run]` is one pure planner plus one applier; the conductor command wraps them in preview, confirm, apply.

- **E-01** `src/archive/plan.ts:229` › `planArchive()` — a pure function (no file touched): checks blockers, merges each requirement of the
  change into the living files in memory (ADDED, MODIFIED, REMOVED, RENAMED), merges glossary rows, plans the `status: archived` write and the
  folder move, and returns `{change, ops, writes, move}` (`ArchivePlan`, line 24).
  - layer: serena · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); symbol list by Serena `get_symbols_overview`, body read in the working tree
- **E-02** `src/archive/plan.ts:121` › `archiveBlockers()` — three blockers: G3 not approved (`20-plan` phase status), every task not `done` or
  `dropped` (the task with the archive-task marker is skipped), every defect with status `open`. A lessons step needs no new blocker for these.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); Serena has no verb for this claim; read in the working tree
- **E-03** `src/archive/plan.ts:383` › `planArchive()` — all blockers (the three above, a capability name that would leave `_living/`, a requirement
  with a bad Delta, a cited requirement missing from `_living/`) are collected, then thrown once as `ERR-CLI-009` before the first write. The
  same planning runs for `--dry-run`, so a new blocker (for example "lessons not reviewed") would show in the dry run too.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-04** `src/archive/plan.ts:251` › `planArchive()` — living files are read only when the name matches `^CAP-.+\.md$`; every other file of
  `_living/` is invisible to the planner (never merged, never a blocker). A lessons file named otherwise is therefore ignored by the merge and
  would need its own read and write in the planner or a separate command.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-05** `src/archive/plan.ts:388` › `planArchive()` — order of the planned writes: living files (moves first, lines 388-396), glossary
  (398-413), `change.md` status (415-420), then the folder move (421-423). A "collect lessons" step has two natural places: read-only before the
  writes (after the blockers at line 383, so a failure blocks nothing already written), or as one more entry of `writes` next to the glossary
  (before the status write). Reading the change's own records is safe at either place because the folder moves last.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-06** `src/archive/apply.ts:17` › `applyArchive()` — writes every `plan.writes` entry atomically in order, then (test fault hook line 22) renames
  the change folder (line 25), then regenerates the status (line 26). A lessons write in `plan.writes` happens before the move; a re-run after an
  interruption re-plans (`resumed`, `plan.ts:237`), so a lessons write must be idempotent like the glossary rows (`plan.ts:398` skips a row that
  already matches).
  - layer: serena · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); symbols by Serena, body read
- **E-07** `src/cli/commands.ts:637` › `archiveCmd()` — prints `plan.ops` through `formatOp` and returns 0 on `--dry-run` before `applyArchive`; an
  `ArchiveOp` (`plan.ts:16`) is `{file, op, id, detail}`, so a lessons step shows up in the preview as extra op lines with no new output format.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-08** `src/cli/writing-commands.ts:43` › `-` — `archive` is a writing command "unless-dry-run" with a `cwd` guard; a new command (an
  on-demand `sdd lessons`) needs its own row here and in the command table (`src/cli/commands.ts:725` is the `archive` row; 701-740 hold the
  table).
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-09** `plugins/architect/commands/archive.md:10` › `-` — the conductor command: step 1 dry run, step 2 show the operations, step 3 one
  AskUserQuestion round "Apply the archive?", step 4 apply and recovery text. P-01's one-by-one approval of fix proposals fits as a step between 2
  and 3 with no CLI change; it is the only place that talks to P-01 at archive time.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-10** `src/cli/errors.ts:24` › `-` — `ERR-CLI-009` "Archive preconditions unmet" lists the unmet items; the catalogue is mirrored by the
  tests of CHG-001, CHG-002 and CHG-004 (`tests/integration/cli/frontend.test.ts:20` reads the `errors.md` of those archived changes, line 21 the
  `sdd-cli` rows), so every new `ERR-CLI` or WARN code and every new command must be added to a spec file those tests read.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-11** `tests/integration/cap09/TS-921.test.ts:15` › `-` — archive scenarios live in `tests/integration/cap09/` (nine files named by scenario, plus
  `TC-1131-archive-resume.test.ts` for the interrupted archive) with fixtures `archive-fixture.ts`; `tests/integration/chg005/archive-cases.ts`,
  `tests/integration/chg007/archive-plan.ts`, `tests/integration/chg018/` (two files for the capability-name blocker) and
  `tests/integration/faults.test.ts` add cases. These are the regression set of any change to `planArchive`.
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); file list by Grep count over `tests/`, one file read

## 3. What the records hold (question 2)

Parsers that exist, and the field each record gives a collector.

- **E-12** `src/gate/critic-parse.ts:27` › `criticFindings()` — parses a phase's critic report into `{id, title, severity, status, file, line}` from
  `### CR-<n> — <title>` sections; status is the first word of the Status field (`open`, `resolved`, `waived`; `open` when absent); the report is
  `90-critic-report.md`, or `critic-report.md` for ideation (`criticReportPath`, line 19). It does not read Refs, Evidence, Why it matters or
  Suggested fix.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-13** `.sdd/_archive/013-git-option-hole-in-the-command-filter/20-plan/90-critic-report.md:28` › `-` — a finding carries Severity (`major`,
  `minor`), Refs, Evidence, Why it matters, Suggested fix and Status (a resolved status ends with a commit of the full earlier text); the
  frontmatter holds `reviewed_ids`. Reports exist in 12 files of 7 archived changes (`90-critic-report.md` of `10-spec` and `20-plan`). The report
  is rewritten per round, so earlier rounds of one finding exist only in git history, not in the file.
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); one report read, the others counted by Glob
- **E-14** `src/tracking/defect.ts:25` › `addDefect()` — a defect is `{id, ref, summary, reporter, date, status, resolution, closed_at}` in the
  `defects` list of `change.md` frontmatter, plus `history` (earlier resolutions) on a reopen (`reopenDefect`, line 49). There is no category,
  cause or fix-target field; `summary` and `resolution` are free text (a sample: `.sdd/004-cost-and-token-efficiency/change.md:16`). A collector
  gets counts, reopen counts, open-to-close days and the `ref` (the ID a defect is against) without parsing prose.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-15** `src/tracking/task.ts:48` › `findTask()` — a task's `report` is `{commit, completed_at, notes}` (full: frontmatter `report:`; lite: the
  fields Commit, Notes, Completed at of its `plan.md` section, lines 62-67). `completed_at` is a date (`YYYY-MM-DD`), not a time, and the task
  files hold no start time, so the actual duration of a task is not in the records; the commit sha gives a commit time through git.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-16** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-001-cost-and-token-efficiency.md:15` › `-` — the task `estimate` field is a size
  class (`S`, `M`, `L`), present in all 53 task files of CHG-004; the report is on line 16. An estimate in time lives only in plan prose: the
  CHG-018 plan has the table "Milestone, Task, Title, Estimate, Agent hours, Depends on" (`.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:248`,
  table at 268). CHG-012's seed asks for task sizing in human days and time estimates in the status; neither exists as a field.
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); two files read, the other 52 task files counted
- **E-17** `src/usage/history.ts:29` › `gateLogRows()` — parses the Gate log table of `change.md` into `{date, gate, phase, event, opens}`; `event` is
  `approval`, `revise` or `stop`; a Revise opens a `correction` or a `revision` (the "(correction)" tag). The Words cell is free text and often
  names the reason as IDs (a defect or finding, for example `.sdd/004-cost-and-token-efficiency/change.md:36`). Counts of Revise rows per phase
  are the rework signal; the dates are days only.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-18** `src/usage/history.ts:69` › `readGitHistory()` — one `git log` call over `.sdd` (read-only, executable lookup `nativeExecutable("git")`):
  commit times of the gate approvals (subject `CHG-<NNN>: G<n> (<phase>) approved by …`) and of the first commit adding each `change.md`. This is the
  existing way to put times on gate events; per-task commit times (for an estimate against the actual) would be a second call of the same kind,
  from the commit sha in `report.commit`.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-19** `src/gate/gate.ts:258` › `-` — the Gate log row's Usage cell is `usageCell(entry)`, else the `--usage` text, else `unavailable`
  (`src/usage/index.ts:431`: "total … · cache reads … · output … · working time …"). CHG-004's own Gate log reads `unavailable` in every row
  (`.sdd/004-cost-and-token-efficiency/change.md:29`), because usage reading is off.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-20** `src/usage/record.ts:45` › `UsageEntry` — CHG-004's usage record: `.sdd/usage.jsonl` (`RECORD_FILE`, line 8), one entry per gate event
  `{schema, change, phase, event, time, kind, opens, baseline, host: "claude-code", window_opened, totals, by_role, unassigned, unreadable}`;
  `totals` hold `total`, `input`, `cache_creation`, `cache_reads`, `output`, `working_time`, `sdd_calls`, `requests`. The file does not exist in this
  repository today (Glob of `.sdd/usage.jsonl` finds nothing), so no change has recorded figures yet; CHG-004 is at 19 of 53 tasks done
  (`sdd status`).
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree; `sdd status` run once
- **E-21** `src/usage/estimate.ts:94` › `estimate()` — CHG-004's estimate is per phase, not per task: a range of tokens and working time from the
  usage record for the change's profile and revision kind (`rangeOf`, line 68; baseline changes `BASELINE_CHANGES`, line 16; thresholds, line 18),
  with the measured figures of the open window. "Estimates against actuals" for CHG-019 therefore has two sources: phase windows from `usage.jsonl`
  (once it exists) and task size classes or plan-prose hours against the commit times of the reports (E-15, E-16, E-18).
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-22** `.sdd/004-cost-and-token-efficiency/trace.json:2` › `-` — the generated trace holds `change`, `generated_at`, `nodes` (line 4: `id`, `type`,
  `file`, `line`, `title`, `content_hash`) and `edges` (line 5735). It has no review, rework or outcome data: it gives counts of IDs by type and
  the shape of the spec, nothing about what went wrong. A collector may use it for size (IDs per type) only.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); first 40 lines read, keys listed by Grep
- **E-23** `src/model/blocks.ts:72` › `parseBlocks()` — the shared block parser: headings, `- **Name:** value` fields (regex line 42), table rows,
  fences. `criticFindings`, `gateLogRows` and the lite task fields use it. The `00-ideation/questions-log.md` format (`### Q-<topic>-<nn>`, then
  Blocking, Material, Options, Answer, Extracted instructions fields; for example
  `.sdd/019-lessons-learned-at-archive/00-ideation/questions-log.md:17`) has no parser in `src/`: the template list in `src/workspace/templates.ts:20`
  only names the file, so a questions-log reader is new code on `parseBlocks`.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-24** `src/model/graph.ts:277` › `buildChangeGraph()` — parses every artifact of a change folder into nodes (with fields) and edges; with
  `splitFrontmatter` (`src/model/frontmatter.ts:28`) it is how every record above is read. Its work on a full change (about 137 Markdown files for
  CHG-004, per the option analysis) is the cost bound of a collector that walks all records.
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); the file count comes from the conductor's option analysis (`C019-OA-001`), not measured here

## 4. Living files (question 3)

- **E-25** `src/workspace/layout.ts:3` › `ROOT_DIRS` — `_living` is a known root directory; there is no rule on the names inside it. Today it holds
  18 files, all `CAP-<slug>.md` (frontmatter `capability`, `inventory_only`, `updated`; sections of requirement entries and a History table,
  for example `.sdd/_living/CAP-tracking-archive.md:1`).
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-26** `src/lint/engine.ts:155` › `-` — the lint parses every file under `_living/` (`filesOf`, any name) with `parseArtifact`; each definition
  found goes into the workspace definitions and the active definitions, which TR-13 uses to refuse an ID defined twice
  (`src/lint/rules/tr-13.ts:1`). A lessons file in `_living/` is therefore linted like a capability file: a lesson with an ID heading (`### C019-…`)
  becomes a definition and must stay unique; plain table rows do not.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-27** `src/lint/rules/liv-001.ts:1` › `-` — LINT-LIV-001 refuses requirement entries in a living file marked `inventory_only: true`; the other
  living rule is `delta-001.ts:16` (a Delta that cites a requirement missing from the living files). Neither knows a file kind other than the
  capability file, so a lessons file needs either a front matter flag that those rules skip or a rule of its own for its row format.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-28** `src/hooks/guard-path.ts:88` › `-` — agents may write anywhere under `.sdd/` (the allowed folders are `.sdd` and the caller's own memory
  folder), so the guard does not keep agents out of `_living/`; "only `sdd archive` writes `_living/`" is a convention in `SDD.md`
  (`src/workspace/sddmd.ts:29`) and the skill, not a guard rule. The registry (`src/workspace/status.ts`) and the status block do not list living
  files, so a new file needs no registry change.
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read the guard and the SDD.md text; the registry claim comes from a Grep with no `_living` match in `status.ts`

## 5. Transcript reading today (question 4)

- **E-29** `src/io/paths.ts:360` › `transcriptFolder()` — the one path discovery in the product: `<config>/projects/<slug>`, `<config>` being
  `CLAUDE_CONFIG_DIR` when absolute, else `<home>/.claude`, `<slug>` the repository root with every other character than a letter or digit
  replaced by `-`. It is Claude Code only. Called from `src/usage/index.ts:296`, `:371` and `:397` and nowhere else in `src/`.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-30** `src/usage/reader.ts:384` › `readTranscripts()` — lists the main sessions (`*.jsonl` directly in the folder) and the dispatches
  (`<session>/subagents/**/*.jsonl`, role from the `.meta.json` `agentType`, line 303), skips files by modification time (`since`, line 344), and
  streams each file line by line through one 1 MiB buffer (`forEachLine`, line 99), counting unreadable files and lines instead of failing.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-31** `src/usage/reader.ts:242` › `readMain()` — record fields used (names only): `type`, `timestamp`, `isSidechain`, `isMeta`,
  `isCompactSummary`, `origin`/`turnOrigin`, `message.id`, `message.usage.*`, `message.content[]` blocks of type `tool_use` (`name`, `id`,
  `input.command`) and, for `AskUserQuestion` only, `tool_result` (`tool_use_id`). The reader never looks at a tool result's error flag or text,
  so failed or refused tool calls (the 2026-12-12 review's material) are not extracted today; a failure collector is new code beside this reader,
  reading the `tool_result` blocks and keeping only a refusal code or a count (this repository's refusal codes are `GUARD-BASH-001`, `GUARD-PATH-001`,
  `ERR-CLI-nnn`, per `.sdd/_notes/2026-12-12-conductor-tool-gaps.md`).
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree; no transcript content read, field names from the reader code
- **E-32** `src/usage/setting.ts:52` › `usageReadingOn()` — transcript reading is opt-in: the constitution row `Read session usage` under `## Usage`
  must read `yes`; every command checks it first and opens no transcript otherwise. The template default is `no`
  (`plugins/architect/templates/constitution/constitution.md:60`) and this repository's own constitution has no such row (Grep finds none), so
  reading is off here. A collector that reads transcripts either reuses this setting or adds a second one; the same reading in two places with two
  switches would contradict the stated meaning of the first.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-33** `.sdd/004-cost-and-token-efficiency/10-spec/60-architecture/constraints.md:17` › `-` — `C004-CON-09`: no file the CLI writes holds text taken
  from a transcript (integers, IDs, phase names, enum values and ISO times only); `C004-NFR-201` and `C004-INV-01` say the same for the usage record
  (`.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-entry.schema.json:5`). Q-sources-01 of CHG-019 says "only counts and short
  quotes kept"; short quotes would need a Modified delta of `C004-CON-09` and `C004-NFR-201` (once CHG-004 is archived), or a rule that the
  lessons file holds codes and counts only. See the question block.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree; CHG-004 is not archived, so these IDs are not yet in `_living/`
- **E-34** `src/usage/record.ts:55` › `UsageEntry` — `host` is the literal type `"claude-code"`: no other host has a reader. Nothing in `src/` reads
  the OpenCode or Copilot session stores. The only code that normalises per-host session data is the eval harness, which builds its own transcript
  objects while it runs a case: `evals/harness/runners/opencode.mjs:243` (tool result with `is_error` from the state `error`) and
  `evals/harness/runners/copilot-cli.mjs:607` (tool result with `is_error: !d.success`); the assertions read those objects
  (`evals/harness/assert.mjs:12`, `toolCalls(transcript)`), not host files. So per-host path discovery exists for Claude Code only; the
  OpenCode and Copilot session stores need a researcher's finding first (is there a documented local store, and where).
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); three harness files read at the cited lines only; OpenCode and Copilot store locations not looked up (no code reads them)
- **E-35** `scripts/measure/session-usage.mjs:15` › `-` — the measuring script of CHG-004 reads the same folder by default
  (`~/.claude/projects/C--Sandbox-ClaudeCode-Architect`, `--projects` overrides it); `scripts/measure/backup-transcripts.mjs:23` copies it with
  the `CLAUDE_CONFIG_DIR` rule. Both are tracked scripts outside `src/`; the product reader (`src/usage/`) is the reuse target.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-36** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:14` › `-` — "The transcript format is not documented by Claude
  Code": §2 to §6 rest on the assumption `C004-AS-04` and the measuring script, so a collector extending the reader inherits that risk (the
  reader counts and skips what it cannot parse, `reader.ts:141`).
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree

## 6. Overlap with open changes (question 5)

All six are at `00-ideation`, not started, except CHG-004 (plan approved, implementation under way) and CHG-010 (plan approved, 4 open defects), per `sdd status`.

| Change | Title | Seed relevant to CHG-019 (file:line) |
|---|---|---|
| CHG-004 | Cost and token efficiency | Usage record, reader, estimates (E-17 to E-21, E-29 to E-36); no lessons seed. Constraint `C004-CON-09` binds a transcript-based collector |
| CHG-010 | Reliable records and role tools | Fixes in the records themselves: findings, waivers, decisions; "errata for archived changes"; "archive moving files that code reads" (`.sdd/010-reliable-records-and-role-tools/change.md:47-48`); time estimates in the status were handed to CHG-012 |
| CHG-011 | Implementation phase and coordination | **"Session rotation and the lessons file of that direction stay here"** (`.sdd/011-implementation-phase-and-coordination/change.md:35`): a lessons file is already in CHG-011's seed; notifications and the live dashboard (`.sdd/_notes/2026-12-12-conductor-tool-gaps.md:38-54`) |
| CHG-012 | Change size limits and class-wide checks | Task sizing in human days, time estimates in the status, class-wide sweeps against CHG-004's capped re-reviews (`.sdd/012-change-size-limits-and-class-wide-checks/change.md:33-37`) |
| CHG-015 | Compaction and session state | The state file; neighbours list "CHG-011 (session rotation, lessons file)" (`.sdd/015-compaction-and-session-state/change.md:40`) |
| CHG-016 | Code review and smallest blast radius | Reviewer of implementation code, "slop" findings (`.sdd/016-code-review-and-smallest-blast-radius/change.md:41-42`); its findings would be a source for lessons, not an overlap in mechanism |

- **E-37** `.sdd/011-implementation-phase-and-coordination/change.md:35` › `-` — the one direct overlap: the seed of CHG-011 keeps "the lessons file of
  that direction" (direction 13 of the external synthesis; its state-file half went to CHG-015). The ideation of CHG-019 must settle with P-01 which
  change owns a lessons file: a file kept by the conductor during a session (CHG-011, session rotation) or a file filled at archive from the records
  (CHG-019). They can be one file with two writers or two files; the question is not yet asked.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-38** `.sdd/012-change-size-limits-and-class-wide-checks/change.md:34` › `-` — "task sizing in human days" and "time estimates in the status" are
  CHG-012 and CHG-010 seeds; CHG-019's "estimate against actual" lesson consumes estimates and does not create them, so it depends on what those
  changes add (E-16). Today only the size class and plan-prose hours exist.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree
- **E-39** `.sdd/_notes/2026-12-12-conductor-tool-gaps.md:12` › `-` — the worked example for the target kinds: the note sorts 61 error results
  (about 31 distinct) into product gaps (table, lines 12-22, each with a proposal), own mistakes (lines 24-30), and correct refusals (lines 32-36).
  Gap 9 of the note (line 21) proposes a two-tier tool policy and a drift check of the installed copy; gaps 4 to 7 and 8 name CLI changes. These
  are the shape of a "fix proposal" with a target (guard, CLI, agent tool list, constitution), and the note itself says it is no artifact of any change.
  - layer: grep · confidence: high
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); read in the working tree

## 7. Size (question 6)

- **E-40** `src/cli/commands.ts:701` › `-` — touched modules for the recommended shape (`C019-OA-001` candidate A, a deterministic command run by
  the archive step and on demand), by area. Existing code to touch: `src/cli/commands.ts` and `src/cli/writing-commands.ts` (new command row;
  `archiveCmd` at 637 or `planArchive` at `src/archive/plan.ts:229` for the archive hook), `src/cli/errors.ts` (new codes), `src/lint/` (a rule or
  a skip for the lessons file), `src/workspace/templates.ts` and the constitution template (a setting, if transcripts are read),
  `plugins/architect/commands/archive.md` and the conductor text (the review step), and the generated Copilot and OpenCode texts. New code: a
  collector module (suggested `src/lessons/`) with one reader per source (critic reports, defects, Gate log, task reports, questions logs,
  transcripts), rules, the lessons file writer; reusing `criticFindings`, `gateLogRows`, `readGitHistory`, `parseBlocks`, `readTranscripts`.
  - layer: grep · confidence: low
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); an inference from E-01 to E-36, not a count; first-span line is the command table
- **E-41** `tests/integration/cli/frontend.test.ts:20` › `-` — pinned lists a new command or code must join: the `errors.md` and `sdd-cli` rows of
  archived CHG-001, CHG-002 and CHG-004 (lines 20-21 here); the targets' mapping and agent tool lists are pinned to archived specs
  (`scripts/check/tools.mjs`, per earlier surveys); the bash guard corpus `tests/guards/bash-corpus.json` holds every allowed `sdd` form, so a new
  verb needs corpus cases, and CHG-018 is editing that corpus and its tests now (modified in the working tree).
  - layer: grep · confidence: medium
  - commit: db69529a · pattern: -
  - disclosures: ripwire absent (exit 127); frontend.test.ts lines read; the other pins carried from the earlier surveys of this repository and not re-read

**Requirement-count estimate.** By analogy: CHG-013 (one lite spec) has 11 requirements and non-functional requirements; CHG-004, which adds a
reader, a record, an estimator and gate changes, has 65 (22 + 13 + 13 + 6 + 4 in five capabilities, plus 7 non-functional). CHG-019 adds one
command and one collector with five record readers, one transcript failure reader, a lessons file with a row format and a lint rule, an
archive-time review step, a setting, and a privacy rule. Estimate **28 to 40** requirements and non-functional requirements (about 22 to 32
requirements and 6 to 8 non-functional), in two or three capabilities (collector, lessons file and review step, privacy and setting), and 12 to
18 plan tasks, where the transcript failure reader and the host stores are the uncertain part. Without the transcript part (records only) the
estimate drops to 18 to 26 and 8 to 12 tasks. Counts are judgement, not measured.

## 8. Findings in short

1. **Where the step sits.** Best fit: a read-only collection in the conductor's archive command between preview and confirmation (E-09), calling a
   new on-demand command, with the archive planner needing no change except, at most, a new blocker such as "lessons not reviewed" (E-03) or a
   lessons write beside the glossary (E-05). The merge into `_living/` ignores files not named `CAP-*.md` (E-04).
2. **What is readable without a model.** Critic findings with severity and status (E-12), defect counts and reopen history (E-14), task reports
   with commit and day (E-15), Gate log rows with Revise counts (E-17), commit times (E-18). Not available: defect cause or category, task start
   time, per-task estimates in time, earlier critic rounds in the file (E-13, E-14, E-16).
3. **Transcripts.** One reader exists (Claude Code only, opt-in, no text kept, E-29 to E-32). Failed and refused tool calls are not extracted
   by it (E-31). Q-sources-01 collides with `C004-CON-09` (E-33). OpenCode and Copilot have no reader, only the eval harness's own capture (E-34).
4. **Living file.** Any name works in `_living/`; the lint parses it like a capability file (E-26, E-27), so a row format that defines no IDs
   is lint-neutral and an ID-bearing format must stay unique.
5. **Overlap.** CHG-011 still holds "the lessons file" in its seed (E-37); CHG-012 and CHG-010 own estimate fields (E-38).
