---
id: "C010-SPEC-EVIDENCE"
artifact: spec/evidence
change: "CHG-010"
phase: 10-spec
status: draft
---
# CHG-010 — Current-state evidence for the specification

Cartographer record of 2026-12-09, brownfield, step 2 of `10-spec`, HEAD `55e3d0a` (only `.sdd/` differs from `43c37dd` of the survey). Continues `00-ideation/evidence/baseline-survey.md` (E-01 to E-56, cited as the survey's E-nn, not repeated). Layers: ripwire absent (exit 127), Serena failed to connect at session start, so Read, Grep and read-only git (grep layer) answered every question. **Working tree:** the CHG-004 session has uncommitted edits. `src/gate/`, `src/hooks/`, `src/tracking/`, `src/mcp/`, `change-md.ts`, `status.ts`, `plugins/architect/agents|skills|targets` equal HEAD. `src/cli/commands.ts` (+15 lines: `usage` row; line numbers below are the working tree's, HEAD is 1 lower before line 243 and 2 lower after), `src/cli/writing-commands.ts`, `src/io/paths.ts`, `src/workspace/layout.ts`, `tests/guards/*`, `tests/integration/cli/frontend.test.ts` and `src/usage/` (untracked) are CHG-004 work in progress; entries on them say so. Facts only; no design.

Path keys: `G` = `.sdd/_living/CAP-gates.md`, `Q` = `CAP-quality.md`, `W` = `CAP-workspace.md`, `T` = `CAP-tracking-archive.md`, `P` = `CAP-packaging-safety.md`, `M` = `CAP-sdd-mcp-server.md`, `X` = `CAP-cli-distribution.md` (all in `.sdd/_living/`); `A1` = `.sdd/_archive/001-architect-agent-suite/10-spec/`, `A2` = `.sdd/_archive/002-multi-platform-targets/10-spec/`; `C4` = `.sdd/004-cost-and-token-efficiency/10-spec/`. Tests are under `tests/`. `X:n` = file X, line n.

## 1. Findings that change the ideation or its decisions (read first)

| # | Finding | Touches | Entries |
|---|---|---|---|
| F-1 | The tool lists of the agents are pinned by the **archived** CHG-001 table C001-IF-09 (`A1 50-interfaces/agents.md`), read by `PLG-TOOLS-001` and `agents-if09.test.ts`; `sdd` refuses writes to an archived change. Item 8 needs a delta table that both read, or both changed to read one, as `frontend.test.ts` does for errors. The researcher list is also pinned as a string in `doctor-variants.test.ts` | scope item 8, C001-NFR-204 | E-123, E-124 |
| F-2 | DEC-003 says the hash of an ID follows the phase rule, so CHG-004's changed-ID lists name a task whose links changed. The baselines it compares with (`approvals.json` per-ID hashes, `review-baseline.json`) carry no rule number, and C004-CON-11 says the approval hash algorithm "does not change". Without a rule number on the per-ID record, every frontmatter-defined ID (T, ADR, OA, DEC, R) of a phase approved before the release reads `modified` | DEC-003, C004-CON-11, C004-IF-004 §2 | E-141, E-142 |
| F-3 | The registry schema (C001-IF-02) has `additionalProperties: false` for `defect` and `waiver`, and `registryDefect` projects a fixed field list. A cause state, defect evidence, per-item waiver words and a finding reference need the schema (archived, read by `TS-101` to `TS-105`) and `DEC` fields changed. `waiver.gate` already allows `constitution`; `phase.hash_scope` exists and nothing writes it | items 1, 3, 5; DEC-004, DEC-005 | E-103, E-104 |
| F-4 | `--waive` accepts any string, records one shared note for all items, never checks that an item names anything, and a waiver does not change a finding's status. DEC-004 ("accepting is a waiver with P-01's words") needs per-item words and a finding reference in the record | DEC-004 | E-101, E-102 |
| F-5 | CHG-004's usage record skips and counts bad lines, has no tamper check and no lock; its atomic rewrite protects against crashes, not against two sessions appending. The state log needs the opposite reading rule (refuse on a changed earlier line) | DEC-001, C001-CON-11 | E-133, E-147 |
| F-6 | C004-IF-005 §1 counts post-gate errors from defect IDs named in the **text of Revise rows** of the Gate log. A `--defect` option of `change revise` (DEC-005) must still print the D-id into the row text, or C004-NFR-301 loses its measure | DEC-005, C004-NFR-301 | E-139 |
| F-7 | The commit verb's subject must not match `CHG-<NNN>: <gate> approved by <name>`: C004-IF-003 §9 takes the k-th such subject as the time of the k-th approval | scope item 6 | E-140 |
| F-8 | Survey correction: the CHG-004 working tree adds **3** cases (28 lines) to `bash-corpus.json` (HEAD 453 ids, working tree 456), not "28 rows" | survey, Pins | E-120 |
| F-9 | The `gh` data must not flow into `bashRules()` unmarked: the table list `permissions.native-permissions.bash` of `opencode.json` must equal the generated rules (ERR-GEN-004), and the MCP shell runs any allowed executable it finds on PATH | scope item 7, ideation §8 | E-117, E-119 |

No decision is contradicted outright. F-1, F-2 and F-3 are gaps the ideation did not name.

## 2. A. Delta map (what is MODIFIED or REMOVED, by scope item)

CHG-004 rows are what its approved specification adds or changes; "MOD" = CHG-010 modifies, "REM" = removes, "KEEP" = must be kept as is.

| # | Scope item | Living and archived statements that state today's behaviour | CHG-004 statements that touch it | Tests and corpora pinned (beyond survey Pins) |
|---|---|---|---|---|
| 1 | Records | **MOD** `C001-REQ-710` Q:225 (report file name, fields), `C001-REQ-713` Q:274 (critic writes only its own report), `C001-REQ-714` Q:291 (re-review lists IDs), C001-IF-11 §2 `A1 50-interfaces/reports.md:28-52` (Status `open \| resolved (by <change>) \| waived (gate)`; the parser reads the first word), `C001-REQ-808` G:225, `C001-REQ-809` G:242 (waiver = gate, date, one note), `C001-REQ-805` G:140; C001-IF-03 §2 and §4 `A1 50-interfaces/artifact-frontmatter.md:27-97` (waiver and defect objects, `approvals.json`); C001-IF-02 `registry.schema.json:29,57`; C001-CON-14 `A1 60-architecture/constraints.md:19` (files only the CLI writes), C001-CON-11 `:16` (one session writes a change, no locking), `C001-REQ-1103` P:103 and `C001-REQ-1104` P:135 (path guard: any file below `.sdd/`), C002-REQ-403 M:85 (MCP write tools), C001-NFR-301 `A1 30-nfr/nfr.md:152` (crash-safe state files), C001-NFR-201 `nfr.md:100` (path corpus, 0 false allows over ≥ 200 cases), C001-REQ-108 W:225 and C001-REQ-124 W:584 (layout, unknown entries) | C004-REQ-205 `C4 20-capabilities/CAP-02-quality/requirements.md:49` (list open findings with ID and severity), C004-REQ-206 `:58` (critic reads the pack), C004-REQ-201 to C004-REQ-204 `:13-43` (round budget, fixed-then-resolved flow), C004-REQ-405 `CAP-04-workspace/requirements.md:51` (pack holds the open findings), C004-IF-004 §4 `C4 50-interfaces/input-pack.md:59-62` (reads the old status words; "a fixed finding carries `resolved`"; DEC-001 names the delta), C004-REQ-306 (no critic during a correction, so no review file to read) | `tests/integration/cap08/TS-808.test.ts`, `TS-810.test.ts` (waivers); `tests/integration/cap01/TS-101.test.ts` to `TS-105.test.ts` (registry schema from the archive); `tests/guards/path-corpus.json` (256 cases at HEAD, none names a state file); `tests/lint-fixtures/LINT-GATE-001` |
| 2 | Approval hash | **MOD** C001-IF-13 §2 `A1 50-interfaces/gate.md:43-59` (frontmatter removed; per-ID hash of the defining block), `C005-REQ-121` G:157 with `C005-AC-121.1` G:168 (scenarios `C005-TS-167` to `C005-TS-169`; row 3 of `C005-TS-168`, "change frontmatter status", stays identical; no row for a changed ID key), `C001-REQ-810` G:259 (stale on hash change), `C001-REQ-813` G:322 and `C001-REQ-814` G:341 (per-ID hashes), `C005-REQ-122` `CAP-0-1-1-fixes.md:655` (precedent: plans approved under an older CLI), `C001-REQ-125` W:603 and C001-IF-03 §2 (`hash_scope` key absent); history `C001-REQ-806` superseded by C005-REQ-121 (G:422). **KEEP** the golden G1 hash of `C005-TS-169` | C004-CON-11 `C4 60-architecture/constraints.md:19` ("the approval hash algorithm does not change"), C004-IF-004 §1 and §2 `input-pack.md:15-44` (baseline hashes without a rule number; "the first definition wins"), C004-REQ-402 `CAP-04-workspace/requirements.md:24`, C004-REQ-403 `:33`, C004-REQ-311 `CAP-03-gates/requirements.md:105`; `C004-T-012` keeps hashes equal | `tests/integration/cap08/TS-806.test.ts` (golden), `TS-805`, `TS-807`, `TS-816`; `tests/integration/chg005/C005-TS-146.test.ts` (modified in the working tree); fixtures `chg004/fixture.ts`, `chg005/lite-fixture.ts`, `chg006/plan-approval.ts` |
| 3 | Gates | **MOD** `C001-REQ-801` G:52 with C001-IF-13 §1 `gate.md:12-37` (constant "Proposed waivers: (none)", coverage label, file list), `C002-REQ-212` G:69 (the four choices), `C001-REQ-803` G:102 (`--note` equals the answer), `C001-REQ-805` G:140, `C001-REQ-807` G:207 (lint errors block; E-14), `C001-REQ-808` G:225, `C001-REQ-809` G:242, `C001-REQ-720` Q:402, `C001-REQ-701` Q:58 (lint scopes), `C001-REQ-127` W:641 with `C001-AC-127.1` (G0 has no CLI), `C001-REQ-811` G:286; Gate log columns C001-IF-03 §2 and LINT-GATE-001 (Usage must be the last cell). **KEEP** `C001-REQ-804` G:118 (no self-approval) | C004-IF-005 §1 and §2 `C4 50-interfaces/gate-delta.md:15-83` (lines added after "Proposed waivers", six Gate log columns stay, Revise row kind), C004-REQ-303, C004-REQ-311 to C004-REQ-313, C004-REQ-308 and C004-REQ-309 `CAP-03-gates/requirements.md:77-89` (one gate, one answer, one approve call per affected phase), C004-REQ-205 | `tests/integration/cap08/TS-801.test.ts:33-37` (regexes on the lines), `TS-808`, `TS-809`, `TS-810`, `TS-811`, `TS-813`, `TS-814`; `src/lint/rules/gate-001.ts:11` |
| 4 | Free text | **MOD** `C001-REQ-803` G:102 (answer passed as an argument), C001-IF-01 `A1 50-interfaces/sdd-cli.md:30-45` (eleven options take text), `C002-REQ-405` M:136 (MCP command tool: no stdin), `C001-REQ-1107` P:169 (compound commands; `$(` and backticks denied, `$0` passes: survey E-30), `C002-REQ-503` P:159, C002-IF-008 §1 deny summary `A2 50-interfaces/hooks-contract-delta.md:41-45`, C001-NFR-404 `nfr.md:224` (UTF-8, LF), C001-NFR-601 `nfr.md:268` (messages name the fix) | C004-IF-001 synopsis `C4 50-interfaces/sdd-cli-delta.md:21-34` (adds options without free text; `--reason` of revise keeps the argument form), C004-REQ-309 (the same answer is passed once per phase) | `tests/guards/bash-corpus.json` (453 cases at HEAD); `tests/integration/cli/guard-message.test.ts:33`; `tests/integration/cli/frontend.test.ts` (rows of C001-IF-01 and C004-IF-001 against `COMMANDS`, both ways) |
| 5 | Task and defect records | **MOD** `C001-REQ-901` T:55 (set writes status, commit, note, `completed_at`), `C001-REQ-903` T:97, `C001-REQ-906` T:155 (done without commit: `LINT-TASK-003`), `C001-REQ-922` T:510 (transitions; a note alone is `ERR-CLI-013`), `C001-REQ-907` T:172, `C001-REQ-908` T:189, `C001-REQ-909` T:205 (conductor proposes revise for an open defect), `C001-REQ-910` T:223, `C001-REQ-923` T:534, `C001-REQ-812` G:304 (any reason), C001-IF-02 defect object, C001-IF-03 §3 task `report: {commit, completed_at, notes}`, `C005-REQ-127` `CAP-0-1-1-fixes.md:685` (lite report-field line place) with `REPORT_FIELDS` of `src/gate/hash.ts:42` | C004-REQ-310 `CAP-03-gates/requirements.md:95` and C004-IF-001 rows `change revise`, `gate record` `sdd-cli-delta.md:52-53` (`--kind`; refusal checks come first in "Gate events"), C004-IF-005 §1 (post-gate errors read defect IDs from Revise row text), C004-REQ-104 (usage entry at revise), C004-REQ-304 and C004-REQ-302 | `tests/integration/cap09/TS-901.test.ts` to `TS-905.test.ts`, `TS-908`, `TS-909`, `TS-911`, `TS-923`, `TS-924` (they call `setTask` and the defect functions or verbs); `tests/integration/faults.test.ts`; `tests/integration/cap06/TS-619.test.ts`; `C005-TS-167`; `src/lint/rules/hand-001.ts:26` (hand-off must name `task set` and `defect add`) |
| 6 | Clock, commit verbs, gate commits | **MOD** `C001-REQ-816` G:375 (change folder, `SDD.md`, `registry.json`; subject `CHG-<NNN>: <gate> approved by <approver>`), `C001-REQ-817` G:395 (`ERR-CLI-018` when anything else is staged), `C001-AC-816.1` and `C001-AC-817.1` (`C001-TS-818`, `C001-TS-819`), constitution "Version control" `.sdd/_constitution/constitution.md:86-94`, C001-CON-01 `A1 10-context/scope.md:52` (agents never modify files outside `.sdd/`), C001-CON-11, `C002-REQ-521` X:150 (`--cwd` of writing subcommands), table C002-IF-008 §1.2 `hooks-contract-delta.md:124` (every writing verb gets a row). A clock verb is read-only: no row, like `changes` and `estimate` | C004-IF-003 §9 `C4 50-interfaces/usage-reading.md:265-270` (gate commits found by subject), C004-IF-006 §1.2 `hooks-contract-delta.md:21-35`, C004-REQ-111, C004-CON-10 (`git` through the executable lookup, read verbs only, for CHG-004's own verbs), `usage.jsonl` and `packs/` stay out of the gate commit (`usage-reading.md:203`, `input-pack.md:57`) | `tests/integration/cap08/TS-818.test.ts`, `TS-819.test.ts`, `git-fixture.ts`; `tests/guards/writing-commands.test.ts:36` (both-way tie of rows) |
| 7 | Guard | **MOD** C001-IF-07 §3 `A1 50-interfaces/hooks-contract.md:47-63` (git read row, tool-versions row), C002-IF-008 §1 `A2 …hooks-contract-delta.md:30-56`, `C002-REQ-503` P:159, `C001-REQ-1107` P:169, `C002-REQ-207` `CAP-opencode-target.md:144` (rules from the allowlist data), `C002-REQ-209` `:211`, `C002-REQ-405` M:136, `C002-REQ-607` `CAP-cross-target-verification.md:272` (corpus cases for new risks), C002-NFR-202 and C002-NFR-205 `A2 30-nfr/nfr.md:104,134`, C001-NFR-202 `A1 nfr.md:110` (no network from the CLI), C001-NFR-103 `nfr.md:58` (p95 300 ms), C001-NFR-201 | C004-IF-006 (adds four rows to the writing table; "no allowlist row, deny message or decision changes"), 3 new corpus cases (E-120) | `tests/guards/bash-corpus.test.ts`; `tests/integration/cap02/permissions.test.ts:117-136`; `tests/integration/cli/guard-message.test.ts:33-40` (the `Allowed:` text byte for byte); `tests/integration/cap06/copilot-hook-names.test.ts`; replay `tests/replay/scenarios/suite.test.ts` |
| 8 | Agents | **MOD** C001-NFR-204 `A1 nfr.md:130` (0 differences with C001-IF-09), C001-IF-09 rows A1, A3, A8, A9 (`A1 50-interfaces/agents.md`), `C001-REQ-713` Q:274, `C001-REQ-715` Q:309, `C002-REQ-108` `CAP-target-generator.md:281` (least-privilege grants per target), `C002-REQ-117` `:630` (server profiles by source tool) | C004-REQ-213 `CAP-02-quality/requirements.md:122` (auditor runs the check command), C004-REQ-211 and C004-REQ-212 (conductor runs it, no auditor dispatch); tasks `C004-T-019` (critic rule at line 22, file stays 26 lines), `C004-T-025` (auditor lines 15 to 18, line 13 and its anchor kept), `C004-T-023` (conductor lines 19, 49, 64, 69 kept), `C004-T-029` step 3 (do not edit the critic: counted pair runs read it) | E-123 to E-126 |
| 9 | Constitution | **MOD** Quality bar `.sdd/_constitution/constitution.md:32` ("blockers resolved or waived" names no rejection), Version control `:86-94`, principles 1 to 3 `:15-20` (survey E-55), `C001-REQ-127` W:641 (G0), `C001-REQ-114` W:340 (constitution content); shipped template `plugins/architect/templates/constitution/constitution.md:50` and `plugins/architect/commands/init.md:27` | the template gains a `## Usage` section (working tree, 14 lines) read by `src/usage/setting.ts`: a precedent for a CLI reader of one table row | `tests/integration/chg004/fixture.ts:35` (fixture row); no source reader of the "Version control" row exists (E-145) |

## 3. B. Format facts

### 3.1 `change.md`, `registry.json`, `SDD.md`, task file: who writes which line

| File | Written by the CLI (command → lines) | Written by hand (conductor) | Distinguishable in a diff? |
|---|---|---|---|
| `change.md` | `gate approve`: the `<phase>:` line rewritten in flow form (`status`, `approved_hash`, `approved_at`, `approved_by`), `phase:` when moved forward, `waivers:` block (one flow map per item), one Gate log row. `gate record` and `change revise`: the `status:` token of the phase line (`in-revision`, later phases `stale`), `phase:`, one Gate log row; `stop`: `status: stopped`, `stopped:` line. `stale check`: `status: stale` token. `defect add\|close\|reopen`: the `defects:` block, one flow map per line, only the touched defect's line changes. `change new` and `change profile`: creation and `profile:` | the `status:` token `draft` (phase start, and again after Revise), `in-review` (gate presented), and `phase:` (E-114). Nothing else | By **line class**, yes: CLI values are `approved`, `in-revision`, `stale`, `stopped`; hand values are `draft`, `in-review`, `not-started`. `phase:` is written by both with the same shape (a phase name), so its writer cannot be told, but both are legitimate. A Gate log row or a `waivers`/`defects` line has the same shape whoever typed it: no marker, no author. Any hunk outside these line classes (title, kind, owners, prose, Index, Inherited scope) is neither |
| `registry.json` | `status --write` (also called by approve, record, revise, stop, stale check, task set, defect verbs): rebuilt whole from every change's `change.md` and task files; written only when it drifts from the rebuild | none | Derived. One object per change, in change order, so a hunk belongs to a change by its block; `generated_at` moves with any drift. The test of origin is regeneration: stored file equals `rebuildRegistry` (already `LINT-REG-001`, `C001-REQ-106`). Its diff mixes the effects of both sessions (task counts of CHG-004, phase of CHG-010) |
| `SDD.md` | the table between `<!-- sdd:status:begin -->` and `<!-- sdd:status:end -->` only (same `status --write`) | none | Derived, one row per change; any hunk outside the markers is not the CLI's |
| task file (full) | `task set`: the `status:` line and the `report: { … }` line of the frontmatter | the planner writes the file; the implementer edits nothing by hand | Yes: the two keys are the CLI's, every other hunk is not (DEC-003 leaves the same two keys out of the hash) |
| `plan.md` (lite) | `task set`: `- **Status:**`, `- **Commit:**`, `- **Notes:**`, `- **Completed at:**` lines inside a task section (the four lines `dropReportFields` removes from the hash) | planner | Yes, by those four line prefixes inside a task heading |

Evidence: E-108 to E-114. The real diff of CHG-010's own `change.md` (E-113) shows one hand edit (`phase:`, `status: draft`) that `status --write` mirrored in `registry.json` and `SDD.md`.

### 3.2 `commitApproval` today and CHG-004's changes

| Question | Today (`src/gate/commit.ts`, `src/cli/commands.ts:145-168`) | CHG-004 |
|---|---|---|
| Order in `gate approve --commit` | `commitPreconditions` first; then `approvalBlockers`; then the `--note` check (`ERR-CLI-003` when empty); then `approve` (writes `approvals.json`, `change.md`); then `writeStatus`; then `commitApproval` (E-107) | none; "Gate events" adds the usage steps after the `change.md` write (`sdd-cli-delta.md:58-66`) |
| Checks before the commit | git work tree, a committer identity, and **nothing staged at all** (`git diff --cached --name-only` empty); otherwise `ERR-CLI-018` before anything is recorded (E-105) | none |
| Files taken | `git add --` then `git commit -q -m <msg> --` over: the change folder (everything in it, untracked drafts and critic reports included), `.sdd/SDD.md`, `.sdd/registry.json` (E-106). Staged files of others are refused up front, not left out | `packs/` is excluded by its own `.gitignore` (`*`); `.sdd/usage.jsonl` lies outside the paths; `review-baseline.json` is taken with the folder (no exclusion specified) |
| Message and result | `CHG-<NNN>: <gate> approved by <approver>`, prints `committed: <short sha>`; a failure after the approval gives `ERR-CLI-018` "approval recorded, but git add failed" and the approval stands | the subject is read back as the approval time (F-7) |
| Opt-in | `--commit` only; the skill passes it when the constitution row says yes (`gate-protocol/SKILL.md:72`) | none |

### 3.3 The critic's report in practice (three real reports)

| Part | `C4 90-critic-report.md` (CHG-004 spec, 3 rounds) | `.sdd/008-rust-switch-assessment/10-spec/90-critic-report.md` | `.sdd/010-…/00-ideation/critic-report.md` |
|---|---|---|---|
| Frontmatter | `artifact`, `change`, `phase`, `reviewed_ids` as a 49-ID list | same, an 87-ID list | same, `reviewed_ids: all` |
| Header | `# Critic report — CHG-nnn <phase>`, then three prose paragraphs: first review, re-review 1, re-review 2, each with date, scope, lint and trace result | one paragraph and a path convention (`CAP-0n/`) | one paragraph, path convention, `## Limitations` |
| Summary | `## Summary`: open counts table `\| blocker \| major \| minor \|` and prose "All findings of this report: 0 blocker, 12 major, 5 minor" with per-round counts | table of open counts and a line of totals | table, "24 findings in total: 19 resolved, 5 open" |
| Re-review | no heading: folded into the header paragraphs and the Status text ("resolved — re-review 1: …"); `## Reviewed sets` lists IDs per round | `## Re-review 1 — <date>` **before** `## Findings`, with scope and a table `Finding \| Status \| Evidence` for each earlier finding; new findings appended as CR-11, CR-12 | `## Re-review 1` **after** the findings, bullets "Earlier findings", "New findings", "Seen, not raised" |
| Finding | `### CR-n — title` then six bullets: `Severity`, `Refs`, `Evidence`, `Why it matters`, `Suggested fix`, `Status` (one field per line, none combined) | same six | same six |
| Status words | `open`, `resolved — <where fixed>` (the parser reads the first word) | `resolved (re-review 1) — …`, `open` | `resolved — …`, `open` |
| Tail | `## Checked without finding`, `## Rubric`, `## Why no further findings (re-review 1)` | `## Rubric`, `## Why no further findings (re-review 1)` | `## Rubric` (4 columns), `## Verdict` (`**go**` and bullets) |

What a strict review file must keep, read from the three reports, the skill (`critique-rubrics/SKILL.md:20-64`) and the parser (E-01 to E-05): the three frontmatter keys and `reviewed_ids`; a `## Summary` with the open counts; one `### CR-n — title` per finding with the six bullet fields on separate lines (a finding on one line or in a table is invisible to today's parser); `Refs` with full-form IDs; `Evidence` as a verbatim quote with a backticked `path:line`; a `Status` whose first word is one of the parser's. What varies today and a strict form must fix: where the re-review goes (before, after or inside the findings), the rubric table width (2 columns in `reports.md:49`, 3 in the skill, 4 in CHG-010), `Limitations` and `Checked without finding` (in no template), and in-place edits of `Status` (all three reports are edited after the review, against "a file that nobody edits"). Summary counts are written by the critic by hand and can disagree with the findings.

### 3.4 Waiver record

| Aspect | Fact |
|---|---|
| Fields | `{ item, gate, date, note }` in `change.md` `waivers:` and the registry mirror; `gate` is the phase name; `note` is the one `--note` of the approval, shared by every item; no author, no source (E-102) |
| Schema | `registry.schema.json:57`: all four required, no other key allowed; `gate` enum includes `constitution` (E-104) |
| Matching in `--waive` | an error lint finding is waived when its rule code or any of its IDs equals an item (`gate.ts:138`); a `[NEEDS CLARIFICATION]` marker by its reference; a critic blocker by finding ID. An item that matches nothing is recorded all the same. A major or a minor needs no waiver today (E-101) |
| Effect on records | none on the finding: its `Status` stays `open`; the next `gate show` counts it again |
| Readers of `waivers` | `gate.ts:167` (copies the list at the next approval) and `status.ts:117` (registry mirror); no lint rule, no summary line (E-103) |
| Gate log | the Waivers cell lists the item names; the note is in the words cell |

### 3.5 How `gate approve` gets its answer

The conductor runs `sdd gate approve <NNN> <phase> --note "<answer>" [--waive <item>]… [--by <name>]`. `--note` must be non-empty after trimming, nothing else is checked; the CLI cannot tell whose words they are (E-107). The skill (`gate-protocol/SKILL.md:63-71`, E-143) says: Approve → `--note` is the whole answer, character for character; Approve with waivers → if the items are not named, ask one round, then one `--waive` per item; self-approval is a rule of the conductor text only (`C001-REQ-804`), the CLI has no session check. The "quote it for the shell" line exists three times: the skill wiring section (`:108-109`) and the two host variants (`targets/opencode/wiring/gate-protocol.md:16`, same in `copilot`). CHG-004's correction gate: one answer, then one `gate approve` call per affected phase in phase order, each with that answer as its words (C004-REQ-309, E-144).

### 3.6 The record file of CHG-004, as a pattern for the state log

| Rule | Fact (all working tree, untracked `src/usage/`) |
|---|---|
| File and place | `.sdd/usage.jsonl`, workspace root; added to `ROOT_FILES` so `LINT-WS-002` ignores it (E-135) |
| Format | UTF-8, LF, one JSON object per line, schema `usage-entry.schema.json` (exact key set, `schema: 1`, `change` `^CHG-\d{3}$`, ISO times with offset) |
| Append | one atomic whole-file rewrite: earlier bytes kept, an LF added when missing, new lines last; created by the first append; no command edits, removes or reorders (E-133, E-134) |
| Validation | on read only: a line that does not parse or does not match is skipped and counted (`record lines skipped: n`); nothing refuses |
| Not covered | no tamper check (no chain, no hash of earlier lines), no lock between sessions (C001-CON-11), not in any phase hash, not committed by `gate approve --commit`, left in place by `sdd archive` |
| Failure | a failed append after the gate write is `WARN-CLI-003`, exit 0, the gate stands (C004-CON-01) |

### 3.7 The path guard

| Question | Fact |
|---|---|
| What the rule decides | folder membership only: an Architect agent may write below `.sdd/` or its own memory folder, after lexical, real and physical resolution and a hard-link check; a call for any other caller is allowed at once (E-115) |
| What a name rule needs | the normalised target is already computed in `decidePath` (`lexical`, `real`); no place checks a file name, a create-versus-overwrite difference or the tool (`Write` replaces a whole file, `Edit` and `MultiEdit` change a span) |
| Callers | three: `sdd guard-path` hook (`commands.ts:488`, Claude Code), the Copilot hook for each path of a write tool (`copilot.ts:198`, `memoryFolder: false`), the MCP write tools `write_file` and `replace_text` (`files.ts:95`, `memoryFolder: false`). OpenCode native `edit` rules are the glob `.sdd/*` and cannot name a file (`opencode-permissions.ts:36`); the current OpenCode mode is `sdd-mcp-server` (`opencode.json:5`) |
| `ids.json`, `approvals.json` | **not refused** anywhere: `C001-CON-14` is a convention, no code or corpus case names `ids.json`, `approvals.json`, `registry.json` or `change.md` (E-116). The same holds for the Bash guard only through `>` being denied |
| Pins | `tests/guards/path-corpus.json` (256 cases, `PG-nnn`), `path-corpus.test.ts`, `tests/integration/mcp/files.test.ts`, `copilot-hook-names.test.ts`; `GUARD-PATH-001` message form `guard-path.ts:47` |

### 3.8 The Bash guard's table form

| Question | Fact |
|---|---|
| Entries with fixed flags | data exported next to the predicate: `VERSION_PROBES` (exact word lists, "exact word count" so `node --version --eval=x` stays denied), `GIT_READ` (second word), `GIT_OUTPUT_OPTIONS` (`{ option, prefix }`), `AST_GREP_RUN` (`{ subcommand, pattern[] }`), `RIPWIRE_*` lists, `PIPE_ONLY_FORMS` (`N` stands for a number) (E-118). A `gh` row with fixed flags would be one more exported list plus one predicate in the `allowed` expression (`guard-bash.ts:414`) |
| The OpenCode generator | `bashRules()` builds, in order: catch-all deny, `sdd *`, one allow per `GIT_READ` verb, ripwire verbs, `ast-grep run *--pattern*`, each version probe as an exact string, the pipe forms, then deny patterns for git output options, ast-grep rewrite options, `deny` rows of `WRITING_COMMANDS`, Serena forms, `sdd *--cwd*` (E-119). It reads the exported lists, never a copy (C002-CON-06) |
| What follows | an exported list is picked up by the generator only if `bashRules()` reads it; the table `permissions.native-permissions.bash` in `opencode.json` (line 276) must equal the generated list or generation stops with `ERR-GEN-004`; `GLOB_GAPS` (`opencode-permissions.ts:95`) records each guard rule a glob cannot follow and one gap selects `sdd-mcp-server` |
| Limiting to hook callers | `decideBash(input, options)` has one option, `expands`, set `false` by the MCP shell (`shell.ts:235`) and unset by the Claude Code hook (`commands.ts:496`) and the Copilot hook (`copilot.ts:207`); `serenaViolation` is the existing per-caller rule. The MCP shell runs whatever the guard allows by `resolveOnPath` (`shell.ts:260`), so an allowed `gh` would run there unless a caller option denies it. The `Allowed:` text (`guard-bash.ts:32`) is shared by every caller and pinned byte for byte (E-120) |
| Refusal reasons | `deny()` takes a reason; compound forms give a specific reason, the allowlist gives "`<word> … is not on the allowlist`" for every cause (`guard-bash.ts:416`, survey E-44) |

### 3.9 `defect add|close|reopen`, `change revise`, `task set`

| Command | Fields written | Refusals (code) | Contract (living, CHG-001/CHG-004) |
|---|---|---|---|
| `defect add --ref <ID> --summary "<t>" [--by <name>]` | `id` `D-nnn` (max+1), `ref`, `summary`, `reporter` (`--by`, else git user name, else `unknown`), `date`, `status: open`, `resolution: null`, `closed_at: null` | `ERR-CLI-008` when the ref is not defined in a non-archived change; missing option `ERR-CLI-003` | `C001-REQ-907` T:172, `C001-REQ-908` T:189; no CHG-004 change |
| `defect close <D-id> --change <NNN> --resolution "<t>"` | `status: closed`, `resolution`, `closed_at` | `ERR-CLI-003` unknown defect or already closed; `ERR-CLI-014` archived | `C001-REQ-910` T:223; no CHG-004 change |
| `defect reopen <D-id> --change <NNN>` | `status: open`; resolution and closing date move into `history` | `ERR-CLI-003` when not closed | `C001-REQ-923` T:534 |
| `change revise <NNN> <phase> --reason "<t>"` (same as `gate record --decision revise --note`) | phase `status: in-revision`, later approved phases `stale`, `phase:`, one Gate log row (`**Revise**`, the reason in the words cell); no refusal for a stopped change or a phase that is not approved (`gate.ts:184-199`) | `ERR-CLI-003` missing `--reason`; `ERR-CLI-014` archived only | `C001-REQ-812` G:304; CHG-004 adds `--kind correction\|revision` and a usage entry, refusal checks first (C004-IF-001) |
| `task set <T-ID> --status <s> [--commit] [--note] [--reason]` | `status` and `report: { commit, completed_at, notes }` (lite: four field lines); `completed_at` set when done, cleared on reopening; `notes` replaced by note and `blocked: <reason>`, never kept | `ERR-CLI-005` bad status, `ERR-CLI-006` blocked without reason, `ERR-CLI-013` transition not in the table (`task.ts:15`; blocked to blocked, done to done), `ERR-CLI-003` task not found, `ERR-CLI-002` unknown change; `WARN-CLI-001` unfinished dependencies | `C001-REQ-901`, `C001-REQ-902` T:80, `C001-REQ-903`, `C001-REQ-904` T:113, `C001-REQ-922`; no CHG-004 change |

### 3.10 Error codes in use

| Range | Where | Next free |
|---|---|---|
| `ERR-CLI-001` to `ERR-CLI-022` (013 task transition, 014 change not active, 018 commit at approval, 019 to 022 CHG-002) and `WARN-CLI-001` | `src/cli/errors.ts:16-39` | |
| CHG-004 adds `ERR-CLI-023` (missing baseline), `WARN-CLI-002`, `WARN-CLI-003`, `WARN-CLI-004` | `C4 50-interfaces/errors.md:20-28`; not yet in `errors.ts` (`PENDING_CODES` of `frontend.test.ts:25`) | **`ERR-CLI-024`, `WARN-CLI-005`** |
| Mirror test | `frontend.test.ts:20` reads the `errors.md` of changes 001, 002 and 004 and `sdd-cli.md` / `sdd-cli-delta.md` of the same three, and fails on a code defined twice; CHG-010 needs its own `errors.md` and CLI delta in both lists, and `PENDING_*` maps while its tasks are open (working-tree form) | |
| Other catalogues | `GUARD-PATH-001`, `GUARD-BASH-001`, `GUARD-BASH-002` (`guard-*.ts`); lint codes need a rule module with `fix:` and `tests/lint-fixtures/<CODE>/{bad,good}` (`scripts/check/rules.mjs`, reading CHG-001's `errors.md`) | |

### 3.11 Where agent tool lists and rule texts are pinned

| Text | Pinned by |
|---|---|
| `tools:` of every agent (line 7) | the C001-IF-09 table of the archived CHG-001 via `scripts/check/tools.mjs:7-33` (as sets) and `agents-if09.test.ts:31-44` (name, model, effort, tools, skills); `constructs.test.ts:221` and `package-flow.test.ts:47` (line 7 is the tools field) |
| researcher tools | the exact string `RESEARCHER_TOOLS`, `doctor-variants.test.ts:179,236-240` |
| critic | 26 lines, line 26 the last (`wiring.test.ts:347-358`), `tools` matches `Glob` (`:395`) |
| auditor | line 13 anchors the `cli-auditor` variant (`wiring.test.ts:204`, `constructs.test.ts:206`); description `agents/sdd-auditor.md:3` ("no edits to artifacts") is free text |
| conductor | line 19 anchors `cli-conductor` (`wiring.test.ts:203`); the rule at line 63 ("Use Bash only for `sdd`, read-only `git` and tool version checks") is pinned by no test or target |
| conventions and gate texts | `skills/sdd-conventions/SKILL.md:13` and `:16-18` are anchors of `opencode.json:253-273` and `copilot.json`; `gate-protocol/SKILL.md:29` is an anchor (`opencode.json:223`), and the `## Claude Code wiring` section (line 99) is replaced per host and named in `wiring.test.ts:275`; the `Files only the CLI writes` text (`:89-95`) has no anchor |
| hand-off | `plugins/architect/templates/*/20-plan/handoff.md:23-26` must hold `task set` and `defect add` (`hand-001.ts:26`) |

## 4. Evidence entries

The numbers E-122, E-132, E-136 and E-146 are not used (checked and dropped); the survey's E-01 to E-56 are cited as the survey's E-nn.

- **E-101** `src/gate/gate.ts:138` › `approvalBlockers` — the waive set matches an error lint finding by rule code or any of its IDs, a marker by its reference (line 140) and a critic blocker by finding ID (line 142); only a blocker with status open refuses; no check that an item names anything.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-102** `src/gate/gate.ts:161` › `approve` — each waiver is `{ item, gate, date, note }` with the one approval note; existing waivers are copied (line 167-169); the words go to the Gate log row (line 172) and `by` defaults to the git user (line 158).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-103** `src/workspace/status.ts:117` › `changeEntry` — `waivers` is copied to the registry as is; `defects` pass through `registryDefect` and its field list `DEFECT_FIELDS` (line 121); only `gate.ts:167` and this line read the `waivers` list.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-104** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/registry.schema.json:29` › `defect` — `additionalProperties: false` for defect (line 32) and waiver (line 60); waiver `gate` enum includes `constitution` (line 63); phase has `hash_scope` (line 24); `tests/integration/cap01/TS-101.test.ts:15` reads this file.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-105** `src/gate/commit.ts:25` › `commitPreconditions` — git work tree, committer identity, and an empty `git diff --cached --name-only`; the first five staged names go into the `ERR-CLI-018` reason.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-106** `src/gate/commit.ts:34` › `commitApproval` — `git add --` and `git commit -q -m <msg> --` over the change folder, `.sdd/SDD.md` and `.sdd/registry.json` (line 35); a failure after the approval is `ERR-CLI-018` "approval recorded, but …".
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-107** `src/cli/commands.ts:145` › `gateApprove` — order: commit preconditions (150), `approvalBlockers` (151), non-empty `--note` (152-153), `approve`, `writeStatus` (159), `commitApproval` (164); `--waive` is a repeated string option (line 578).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected; file differs from HEAD by CHG-004 work (lines are the working tree's)
- **E-108** `src/workspace/change-md.ts:33` › `setPhase` — rewrites the phase line in flow form keeping existing keys (so a `hash_scope` key would survive); `setPhaseStatus` (line 56) changes only the status token; `setTopLevel` (line 77) replaces a key and its indented lines; `appendGateLog` (line 107) adds one row.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-109** `src/gate/gate.ts:184` › `record` — revise sets the phase `in-revision` and `phase:`, later approved phases `stale` (line 188-192), with no check of the phase or change status; stop sets `status: stopped` and `stopped:` (194-195); one Gate log row (197).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-110** `src/tracking/defect.ts:20` › `write` — the whole `defects:` key is rewritten with `listYaml`, one flow map per line; closing a defect changes only that defect's line.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-111** `src/tracking/task.ts:113` › `setTask` — a full task file gets `status:` and `report:` lines only (line 135-136); a lite plan gets the four field lines (130-133); the transition table is at line 15.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-112** `src/workspace/status.ts:206` › `writeStatus` — rewrites `registry.json` only when it drifts from the rebuild (line 211) and splices only the status block of `SDD.md` (221-223).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-113** `.sdd/010-reliable-records-and-role-tools/change.md:7` › `-` — the working-tree diff against HEAD is two hand edits (`phase: 10-spec`, `10-spec: { status: draft … }`); `registry.json` and `SDD.md` show the same two values and a new `generated_at`, written by `status --write`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; read with `git diff HEAD`
- **E-114** `plugins/architect/skills/sdd-conventions/SKILL.md:91` › `-` — the conductor sets a phase `draft` and `in-review` and `phase:` by hand, then runs `sdd status --write`; `gate-protocol/SKILL.md:25` and `:67` set `in-review` and, after Revise, `draft`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-115** `src/hooks/guard-path.ts:56` › `decidePath` — folder rule with three readings (lexical 79, real 88, physical 90) and a hard-link check (93); callers `src/cli/commands.ts:488`, `src/hooks/copilot.ts:198`, `src/mcp/tools/files.ts:95` (grep of `decidePath`).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-116** `tests/guards/path-corpus.json:2` › `-` — 256 `PG-` cases at HEAD; no case or source line under `src/hooks` and `src/mcp` names `ids.json`, `approvals.json`, `registry.json` or `change.md`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-117** `src/hooks/guard-bash.ts:400` › `decideBash` — one option `{ expands }`; the allow expression is at line 414; callers `commands.ts:496`, `copilot.ts:207` (no option), `shell.ts:235` (`expands: false`); after an allow the MCP shell runs the executable found on PATH (`shell.ts:260`).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-118** `src/hooks/guard-bash.ts:292` › `VERSION_PROBES` — exported data forms: probes (292), `GIT_READ` (360), `GIT_OUTPUT_OPTIONS` (362), `AST_GREP_RUN` (337), `PIPE_ONLY_FORMS` (379), ripwire lists (297-304).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-119** `scripts/generate/emit/opencode-permissions.ts:58` › `bashRules` — builds the OpenCode rules from the exported lists (lines 59-76); `permissionTableDiagnostics` (128) requires the table list to equal them; `plugins/architect/targets/opencode.json:5` sets mode `sdd-mcp-server`, the table list is at line 276.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-120** `tests/integration/cli/guard-message.test.ts:33` › `-` — the `Allowed:` summary equals the text of `guard-bash.ts:32` byte for byte; `bash-corpus.json` has 453 `BG-` ids at HEAD and 456 in the working tree (3 cases, 28 lines, of CHG-004).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected; corpus count at HEAD by `git grep -c`
- **E-121** `tests/integration/cap02/permissions.test.ts:117` › `-` — the generated bash rules equal the guard data (lines 117-136 for git verbs and version probes, 265 for the table).
  - layer: grep · confidence: medium
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-123** `scripts/check/tools.mjs:7` › `if09Rows` — reads `agents.md` from `ctx.interfaces`, which `scripts/check/lib.mjs:26` sets to the CHG-001 interfaces folder; `tests/integration/cap02/agents-if09.test.ts:11` reads the same file by `specFile("001", …)`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-124** `tests/integration/cap05/doctor-variants.test.ts:179` › `RESEARCHER_TOOLS` — the researcher's tools as one exact string, compared at line 238.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-125** `tests/integration/cap01/wiring.test.ts:204` › `-` — auditor line 13, conductor line 19 and conventions line 13 anchor the CLI variants; the critic must keep 26 lines (347-358); `constructs.test.ts:221` and `package-flow.test.ts:47` need `tools:` on line 7.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-126** `plugins/architect/targets/opencode.json:223` › `-` — anchors: gate-protocol line 29 (223), sdd-conventions lines 13 (257) and 16-18 (267-269), the `Claude Code wiring` section of gate-protocol is the replaced section (232); `wiring.test.ts:275` names it as line 99.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-127** `plugins/architect/agents/sdd-conductor.md:63` › `-` — "Use Bash only for `sdd`, read-only `git` and tool version checks"; critic `:17` lists the read-only `sdd` commands; auditor description `:3` and tools `:7` (`Bash, Read, Write`); critic tools `:7` (`Read, Grep, Glob, Bash, Write`).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-128** `plugins/architect/skills/critique-rubrics/SKILL.md:33` › `-` — the strict form: six bullet fields, `Refs` in full form, `Status open`, the Rubric table of three columns, `Verdict` last for ideation.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-129** `.sdd/004-cost-and-token-efficiency/10-spec/90-critic-report.md:42` › `-` — sections `Summary` (42), `Findings` (53), `Checked without finding` (191), `Reviewed sets` (217), `Rubric` (233), `Why no further findings` (348); the Status of CR-1 to CR-12 reads "resolved — re-review 1: …" (lines 61-141), three stay open (173-189).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-130** `.sdd/008-rust-switch-assessment/10-spec/90-critic-report.md:24` › `-` — `Re-review 1 — 2026-11-28` precedes `Findings` (96) and holds a status table per earlier finding; sections `Summary` (16), `Rubric` (194), `Why no further findings` (278).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-131** `.sdd/010-reliable-records-and-role-tools/00-ideation/critic-report.md:230` › `-` — `Re-review 1` (230) follows the findings; `Limitations` (15), `Summary` (21), `Rubric` (241, four columns), `Verdict` (259); open findings CR-20 to CR-24 keep `Status: open`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-133** `src/usage/record.ts:111` › `readRecord` — skips and counts a line that does not parse or fails `isUsageEntry` (75-100: exact key set); `appendEntries` (141-148) rewrites the whole file atomically; no tamper check, no lock. Untracked file of CHG-004 work in progress.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected; file not in HEAD
- **E-134** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:200` › `-` — record rules of §7: UTF-8, LF, append rewrites the file with earlier lines byte for byte, no command edits a line, `sdd archive` leaves it, no phase hash covers it, the gate commit does not take it, readers skip and count bad lines.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-135** `src/workspace/layout.ts:2` › `ROOT_FILES` — lists `usage.jsonl` besides `SDD.md` and `registry.json` (working tree; HEAD has two); `src/lint/rules/ws-002.ts:13` reports unknown root entries only; no lint rule looks at unknown files inside a change folder.
  - layer: grep · confidence: medium
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected; file differs from HEAD by CHG-004 work
- **E-137** `src/cli/errors.ts:16` › `CATALOGUE` — rows `ERR-CLI-001` to `ERR-CLI-022` and `WARN-CLI-001` (lines 16-39); `ERR-CLI-023` and `WARN-CLI-002` to `WARN-CLI-004` exist only in `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/errors.md:20-28`; no `ERR-CLI-024` or `WARN-CLI-005` in `.sdd/`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-138** `tests/integration/cli/frontend.test.ts:20` › `ERRORS_MD` — lists the `errors.md` (001, 002, 004) and the CLI contract files; `PENDING_CODES` (25), `PENDING_COMMANDS` (31), `PENDING_OPTIONS` (39); `tests/guards/writing-commands.test.ts:36` reads the `### §1.2 Writing sdd subcommands` table of each change's `hooks-contract-delta.md`. Both are uncommitted CHG-004 edits.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected; files differ from HEAD
- **E-139** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/gate-delta.md:65` › `-` — the post-gate error count is the number of distinct defect IDs of `defects` that the text of at least one Revise row names; the six Gate log columns stay (line 75); `src/lint/rules/gate-001.ts:11` needs the Usage cell last.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-140** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:268` › `-` — the k-th approval row takes the committer time of the k-th commit whose subject is `CHG-<NNN>: <gate> approved by <name>`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-141** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/input-pack.md:30` › `-` — baseline hashes are those `gate approve` stores in `approvals.json` or `review-baseline.json` (§1, §2); no rule number; open findings are read with today's status words and "a fixed finding carries `resolved`" (line 62).
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-142** `src/gate/hash.ts:74` › `phaseHash` — hashes every file of the phase folder but the two generated ones (`phaseFiles`, line 19); `idHashes` (88) and `recordApproval` (108) store no rule number; `status.ts:88` passes `hash_scope` through.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-143** `plugins/architect/skills/gate-protocol/SKILL.md:63` › `-` — answer table (63-69), `--note` is the whole answer (71), `--commit` when the constitution says yes (72-73), self-approval rule (81-90), wiring section (99-109); host variants `plugins/architect/targets/opencode/wiring/gate-protocol.md:16`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-144** `.sdd/004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-03-gates/requirements.md:86` › `-` — C004-REQ-309: on approval of a correction gate the conductor approves every affected phase in phase order, with P-01's answer as the words of each Gate log row.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-145** `.sdd/_constitution/constitution.md:86` › `-` — Version control: one row "Commit `.sdd/` at each gate approval | yes" and a sentence naming the three paths; no `src/` line reads it (grep of "Version control" in `src/` is empty); the template row is `plugins/architect/templates/constitution/constitution.md:50`.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-147** `.sdd/_archive/001-architect-agent-suite/10-spec/60-architecture/constraints.md:16` › `-` — C001-CON-11: one conductor session writes a change at a time, no file locking, concurrent writers unsupported; C001-CON-14 (line 19): only the CLI writes `registry.json`, `ids.json`, `approvals.json` and the SDD.md status block.
  - layer: grep · confidence: high
  - commit: 55e3d0a · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
