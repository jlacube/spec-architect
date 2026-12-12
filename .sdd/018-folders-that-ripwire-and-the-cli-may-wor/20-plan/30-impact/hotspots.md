---
id: "C018-PLAN-HOTSPOTS"
artifact: plan/impact
change: "CHG-018"
phase: 20-plan
status: draft
---
# CHG-018 — Hotspots

Files that CHG-018 changes and that are changed often or by another open change; the overlap with CHG-004 (in progress) and CHG-010 (approved plan,
code later) by file and by task; the order that follows for the planner; and the places where today's code or the other plans differ from what the
spec assumed. Evidence continues at E-205 (shared by the three impact files).

## 1. Method and disclosures

- Commit `256cc5c`. **ripwire is absent** (exit 127), so `ripwire --hotspots` gave no answer; Serena did not connect; no LSP tool. Churn is the number of
  commits that touched a file (`git log --oneline -- <file>`, one call per file, piped to `wc -l`); size is the number of non-empty lines (Grep count);
  complexity was not measured (no tool on the ladder). Every entry carries `ripwire failed: exit 127; serena failed to connect`.
- **The working tree holds uncommitted work of CHG-004** (`C004-T-013`: `src/cli/commands.ts`, `src/cli/writing-commands.ts`, `tests/guards/bash-corpus.json`,
  `tests/guards/writing-commands.test.ts`, the bundle, the four replay reports, `src/gate/pack.ts` and six new test files). CHG-018 starts from a tree that is not
  clean; the hand-off of CHG-004 says that the conductor and the implementer share one tree and branch and commit only their own files.
- A path is in the first table when CHG-018 changes it and it has at least 7 commits, or another open change changes it too, or a line pin or an anchor can break.
  **`TR-15` reads the column `File` of the first table**: a task whose Targets cell names one of these paths needs a risk that references the task or one of its components.
  The later tables use other headers on purpose.
- Task statuses are those of the files under `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/` at HEAD: 11 of 53 `done` (`C004-T-001` to `C004-T-008`, `C004-T-010` to
  `C004-T-012`), `C004-T-013` `in-progress`, the others `todo` (E-211). Task IDs of other changes stand in backticks.

## 2. Ranking

Order: number of other changes that edit the file, then churn, then reach, then pins.

| File | Churn | Size and reach | Components | Also changed by | Risk |
|---|---|---|---|---|---|
| `src/cli/commands.ts` | 33 | 655 lines; 1 caller of `commitPreconditions()` | C018-COMP-005 (one call in `gateApprove()`) | CHG-004 `C004-T-013` (now), `C004-T-014`, `C004-T-015`, `C004-T-017`; CHG-010 `C010-T-023`, `C010-T-024` and others | highest churn of the change; the edit is one line, so the risk is the order, not the size |
| `tests/guards/bash-corpus.json` | 14 | 7,708 lines, 793 cases in the working tree | C018-COMP-009 | CHG-004 `C004-T-013` (now); CHG-010 `C010-T-031`, `C010-T-033` to `C010-T-035` | each added case needs the four reports regenerated and the bundle rebuilt; edits run one task at a time (C018-NFR-001, CHG-004 rules) |
| `plugins/architect/scripts/sdd.mjs` | 85 | tracked bundle; read by every test that spawns the CLI | C018-COMP-009 | every `src/` task of CHG-004 and CHG-010 | a conflict is solved by a build, never by merging text (CHG-004 `C004-RB-001`, CHG-010 `C010-RB-001`) |
| `src/hooks/guard-bash.ts` | 17 | 688 lines; 3 production callers, 23 test files | C018-COMP-002 | CHG-010 `C010-T-031`, `C010-T-033`, `C010-T-034`, `C010-T-035`; CHG-008 `C008-T-020` (port to Rust, later) | the largest change of the work (steps 3 and 5 of `decideBash()`, 9 functions, the reasons); two anchors must stay once (E-133) |
| `tests/guards/writing-commands.test.ts` | 8 | 137 lines | C018-COMP-002, C018-COMP-009 | CHG-004 `C004-T-013` (now); CHG-010 `C010-T-023`, `C010-T-031` | reads archived tables; the `serena-launch` row needs an override (regression-set R1-13) |
| `docs/releases/opencode/0.0.1/replay-opencode-permissions.json` (and three more reports) | 13 | four files, each lists every case | C018-COMP-009 | every corpus or guard commit of CHG-004 and CHG-010 | regenerated at each corpus or guard commit; large diffs, no review value |
| `plugins/architect/targets/opencode.json` | 9 | generated rules at 331-336; host anchors at 253-270 | C018-COMP-008 | CHG-004 `C004-T-020`, `C004-T-025`, `C004-T-026` (anchors); CHG-010 `C010-T-032`, `C010-T-033` | regenerate with `npm run generate -- --target copilot --target opencode` |
| `plugins/architect/skills/sdd-conventions/SKILL.md` | 11 | 18 lines at the top are pinned; inlined by ten agents | C018-DOD-009 (text) | CHG-004 `C004-T-020`; CHG-010 `C010-T-027` | line 13 and lines 16 to 18 are anchors; `C004-T-022` and `C004-T-029` ask that it stay unchanged during the counted pair runs |
| `src/hooks/guard-path.ts` | 4 | 88 lines; 3 production callers | C018-COMP-004 | CHG-010 `C010-T-032` | small; two changes in `decidePath()` after the three readings |
| `scripts/generate/emit/opencode-permissions.ts` | 2 | 154 lines; 3 exports read by the tests | C018-COMP-008 | CHG-010 `C010-T-032`, `C010-T-033` | `editRules()` and `GLOB_GAPS` change in both plans |
| `tests/guards/bash-corpus.test.ts` | 6 | 138 lines | C018-COMP-009 | CHG-010 `C010-T-031` | the 197-case pin and its SHA-256 |
| `tests/guards/shell-forms.test.ts` | 4 | 220 lines | C018-COMP-009 | CHG-010 `C010-T-033`, `C010-T-035` | count of 86 places; reads archived C013 rows |
| `tests/integration/cap02/permissions.test.ts` | 5 | 400 lines or more; reads 3 exports | C018-COMP-008, C018-COMP-009 | CHG-010 `C010-T-032`, `C010-T-033` | serena rows, edit rules, gap needles |
| `tests/replay/expect.ts` | 4 | nine ordered rules | C018-COMP-009 | none open | a corpus case with a session folder has no row (§5 item 1) |
| `SAFETY.md` | 5 | sections 3, 4 and 8 change | C018-DOD-007, C018-DOD-008 (texts) | CHG-010 `C010-T-035` (section 4) | no test reads it; the sentences of two changes meet in section 4 |
| `.sdd/_constitution/glossary.md` | 5 | rows at 153 | C018-DOD-010 (text) | CHG-004 `C004-T-052` (archive merge); CHG-010 `C010-T-065` | written by hand after `sdd archive 018`; the archive of a lite change merges none |
| `CHANGELOG.md` | 2 | entry 0.2.0 | C018-DOD-011 (text) | CHG-004 `C004-T-049`; CHG-010 `C010-T-062` (0.3.0) | the first of CHG-004 and CHG-018 to reach it makes the entry |
| `src/gate/commit.ts` | 2 | 37 lines; 1 caller | C018-COMP-005 | CHG-010 `C010-T-023`, `C010-T-024` | small file, both plans rewrite its two functions |
| `src/archive/plan.ts` | 3 | 385 lines; 1 caller | C018-COMP-006 | CHG-010 `C010-T-010` (a stale precondition, "where it compares itself") | one entry into `blockers` |
| `tests/guards/path-corpus.json` | 2 | 256 cases; the replay fixture | C018-COMP-004, C018-COMP-009 | CHG-010 `C010-T-032` | adds at least 12 cases and `src/a.ts` to the fixture; changes the SHA-256 in all four reports |

New module `src/io/<name>.ts` (C018-COMP-001, file named by the plan; C018-ADR-001): no history; three importers.

## 3. Overlap with CHG-004

CHG-004 is in progress. Its plan keeps one chain for `src/cli/commands.ts`, `src/gate/gate.ts`, `tests/integration/cli/frontend.test.ts`,
`tests/guards/writing-commands.test.ts` and `tests/guards/bash-corpus.json` (`C004-RISK-002`, `C004-RISK-003`, `C004-RISK-007`; E-212). CHG-018 joins that chain at four files.

| Touched file | CHG-004 task | Status | What it does there | CHG-018 consequence |
|---|---|---|---|---|
| `src/cli/commands.ts` | `C004-T-013` | in progress, uncommitted | `packCmd`, row `pack`, import of `src/gate/pack.ts` | C018 edits wait until it is committed (E-147, E-213) |
| `src/cli/commands.ts` | `C004-T-014`, `C004-T-015`, `C004-T-017` | todo | `changeRevise`, `gateRecord` (`--kind`); `gateApprove`, `changeRevise`, `changeStop`, `gateRecord` (usage at gate events); row `estimate` | `gateApprove()` is edited by `C004-T-015` and by C018-COMP-005 (one line at the call of `commitPreconditions()`); the two edits do not overlap in lines (E-158, E-174) |
| `src/cli/writing-commands.ts`, `tests/guards/bash-corpus.json`, `tests/guards/writing-commands.test.ts` | `C004-T-013` | in progress, uncommitted | row `pack`; cases `BG-791` to `BG-793`; `PENDING_SPEC_ROWS` emptied | no CHG-004 task after it adds a writing row or a corpus case (E-213, E-214), so after `C004-T-013` is committed CHG-018 owns these files until CHG-010 |
| four replay reports, bundle | `C004-T-013`, then each `src/` task | in progress | regenerated and rebuilt | each CHG-018 task that changes a guard or a corpus regenerates both; no merge by text |
| `plugins/architect/skills/sdd-conventions/SKILL.md` | `C004-T-020` | todo | one sentence each for `--count` and the lint rule, "inside lines 14-15 or after line 18" (E-215) | the sentence of C018-DOD-009 is line 15 too: same file, same lines |
| `plugins/architect/targets/*.json`, `tests/integration/cap01/wiring.test.ts` | `C004-T-020`, `C004-T-025`, `C004-T-026` | todo | pins and anchors moved by text edits | only if CHG-018 adds a line to a pinned text |
| `CHANGELOG.md` | `C004-T-049` | todo | the 0.2.0 entry | C018-DOD-011 adds a line to the same entry, or makes it (E-218) |
| `.sdd/_constitution/glossary.md` | `C004-T-052` | todo | the archive merges the glossary delta of CHG-004 | different rows; both write the file |
| `bench/results/` | `C004-T-042` | todo | the result files of the guard bench | the bench measures decision time; CHG-018 changes it (reads of the file system) |

**Two ordering rules of CHG-004 reach CHG-018** (E-216, E-217):

1. `C004-T-042` is the final implementation commit. A commit that changes a file outside `.sdd/` and `docs/` after it, in a task that is no release task, moves it and runs `C004-T-042` and
   `C004-T-043` again (`C004-RISK-024`). CHG-018 ships in 0.2.0 (C018-DOD-012), so **its `src/`, test and bundle commits come before `C004-T-042`**, or each of them costs a rerun of those two tasks.
2. The counted pair runs of `C004-T-022` read `sdd-conventions`, the critic and `critique-rubrics`; they must stay unchanged until the last run, and `C004-T-029` repeats it. **The sentence of C018-DOD-009 goes in before
   `C004-T-022` starts** (best in or right after `C004-T-020`, which edits the same lines), or after the last counted run of CHG-004, where the rule of item 1 applies.

## 4. Overlap with CHG-010

CHG-010 has an approved plan and starts its code only after 0.2.0 is published and CHG-004 and CHG-013 are archived (E-218), so there is no parallel edit of the same file; the overlap is in content.
Its tasks name the same files; open defects of CHG-010 caused by CHG-018 (`D-002` to `D-005`, opened 2026-12-11, status `open`) say which texts of CHG-010 change **before** its tasks on the file start.

| CHG-010 task | Touched file (shared with CHG-018) | Defect | What must be settled first |
|---|---|---|---|
| `C010-T-033`, `C010-T-034` | `src/hooks/guard-bash.ts`, `tests/guards/shell-forms.test.ts`, `shell-reasons.test.ts`, `tests/integration/cli/guard-message.test.ts`, `cap02/permissions.test.ts`, `cap03/hook-adapter.test.ts` | `D-002` (`C010-IF-011` §5, "Allowed:" part allows `serena-launch`); `D-003` (`C010-REQ-505` reasons name the first word or character, against rows 1 to 14 of the refusal texts) | correct the two texts of CHG-010; its `Allowed:` text by caller grows on the summary of C018-IF-001 (E-220) |
| `C010-T-035` | `src/hooks/guard-bash.ts`, `SAFETY.md` section 4, corpus, `shell-forms.test.ts`, `shell-reasons.test.ts` | none open | a check between steps 5 and 6; CHG-018 rewrites steps 3 and 5 and the summary |
| `C010-T-031` | `tests/guards/bash-corpus.json`, `corpus-format.test.ts`, `bash-corpus.test.ts`, `fixture.ts`, `src/hooks/guard-bash.ts` (`BashOptions`) | none open | adds a field per caller, 18 cases and the snapshot `tests/fixtures/chg010/bash-corpus-before.json` of the corpus "as it stood before this task", which then holds CHG-018's cases (E-222) |
| `C010-T-032` | `src/hooks/guard-path.ts`, `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json`, `tests/guards/path-corpus.json`, `cap02/permissions.test.ts` | none open | two rules after the folder rule; "three rules after `.sdd/*`" in `editRules()`; two gap rows: with CHG-018 the `edit` list holds six deny rules (E-219) |
| `C010-T-023`, `C010-T-024` | `src/gate/commit.ts`, `src/cli/commands.ts` (`gateApprove()`), `src/cli/errors.ts` | `D-004` (`C010-REQ-411`, one error that names each cause, against the walk that ends at its first entry); `D-005` (`C010-REQ-410`, the glossary row "Gate commit") | settle the order of the walk and the message; align the row or the requirement (E-221) |
| `C010-T-027` | `plugins/architect/skills/sdd-conventions/SKILL.md` | none | new files in the layout; shares lines 13 to 18 with CHG-018 and CHG-004 |
| `C010-T-062`, `C010-T-065` | `CHANGELOG.md`, glossary | none | 0.3.0 entry after the 0.2.0 entry; the archive merge after CHG-018's rows (E-223) |

CHG-010 and CHG-018 both change `sdd gate approve --commit` (CHG-010 rebuilds the commit on git plumbing and may write a different commit; CHG-018 only refuses before any git call). The two archives work in either order
(`../../10-spec/spec.md`, Context, "Left to CHG-010"), so the plan of CHG-018 needs no task on CHG-010 files; the four texts of Scope, "Later, CHG-010" are corrected in CHG-010 by its own revision.

CHG-008 (a port of the guards to Rust, plan not started) takes the changed rules as new rows of its parity corpus (E-224); it comes after CHG-018 and is no overlap in time.

## 5. Order that follows, and open points for the planner

Proposed chain (the planner decides the task IDs):

1. **Before the first line of `src/`:** the record of the four facts of C018-NFR-002 (C018-DOD-003), and `C004-T-013` committed with its reports and bundle.
2. `src/io/<name>.ts` and its unit tests (names, agent-folder test; `C018-TS-148`, `C018-TS-149`); no corpus, no bundle conflict.
3. `src/hooks/guard-path.ts` with its corpus cases and `editRules()` (C018-COMP-004, part of C018-COMP-008): the smallest guard change, and it adds `src/a.ts` to the path-corpus fixture that the replay needs.
4. `src/gate/commit.ts`, `gateApprove()` (one line) and `src/archive/plan.ts` (C018-COMP-005, C018-COMP-006): independent of the guards, so they can go before or after 3. `gateApprove()` waits for `C004-T-015` if that task has begun.
5. `src/hooks/guard-bash.ts`, `src/cli/writing-commands.ts` and the shell corpus (C018-COMP-002, C018-COMP-009): the long task; splits into the session folder and path words, the `--cwd` rule and the places, Serena. Every part regenerates the reports and rebuilds the bundle.
6. `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json` and the three fixture tables, after 3 and 5.
7. Texts: the sentence of `sdd-conventions` before `C004-T-022` (§3 rule 2); `SAFETY.md`, `CHANGELOG.md`, the glossary rows after `sdd archive 018`.
8. All of it before `C004-T-042` (§3 rule 1).

**Open points** (none for P-01; they decide the shape of tasks):

1. **Replay expectation for the cases of C018-REQ-102.** C018-NFR-001 (c) puts cases with a session folder in the shell corpus. The Copilot hook adapter passes the `cwd` and gets a refusal; the sdd MCP server adapter starts one server from a run folder and passes no `cwd`, and
   the server judges the root; OpenCode lists a gap. `expectationOf()` has no row for "refused by the hooks, allowed by the server", and `form_only` cannot hold it (E-173, E-194, E-195). The plan has to choose a row (a rule in `tests/replay/expect.ts` and `C002-IF-009` §2.1 as the replay contract) or a
   place for these cases outside the replayed corpus; this decides the size of the task on the corpus.
2. **`tests/guards/writing-commands.test.ts` and the archived C002-IF-008 table.** The test compares the table of `src/cli/writing-commands.ts` with the archived §1.2, where `serena-launch` reads `§1.1`. The row cannot become `deny` without an exception in the test; the plan names where it stands (E-142, E-192).
3. **One summary text, five pins.** `ALLOWED` is read by `tests/integration/cli/guard-message.test.ts`, `tests/guards/serena.test.ts`, `tests/guards/install.test.ts`, `tests/guards/writing-commands.test.ts` and, through `Allowed:`, `shell-reasons.test.ts`; a single task that writes the new summary changes all five (E-191, E-189, E-190, E-192).
4. **The bundle and the reports at every commit.** With three CHG-018 tasks on the guards and one more on the corpus, each rebuilds the bundle and four reports; the plan should sequence them so that no two run in the same window of the shared tree.

## 6. Where the code or the other plans differ from the spec

- **Corpus count.** The spec says 787 cases (E-68, `C018-COMP-009` as-is); HEAD holds 790 and the working tree 793 (E-166). No other statement of the spec depends on it: `C018-NFR-001` counts by check and by case, and no test pins a total.
- **Pins named in the spec hold at HEAD**: `tests/guards/shell-forms.test.ts:225` (86), `tests/guards/corpus-format.test.ts:50-52`, `tests/integration/cap02/permissions.test.ts:144`, `tests/integration/contracts/claude-behaviour.test.ts:87` and `:98`, `tests/guards/forms.ts:34`, `tests/integration/cap11/TS-1125.test.ts:13`, `tests/replay/suite.ts:36`, `src/archive/plan.ts:144` and `:367`, `src/hooks/guard-bash.ts:165`, `:172`, `:237`, `:282`, `:301`, `:335`, `:592`, `:617`, `:708` (E-146, E-225).
- **Pins the spec does not name** are in `regression-set.md` §5 (R3-01 to R3-08); the two with a consequence for the task list are R3-02 (four generated tables) and R3-05 (the replay expectation).
- **`tests/integration/cli/guard-message.test.ts` lines 29 and 30** break with the new summary, not only line 38 (R1-12).
- **CHG-004's rule on the final commit** is not named in the spec (it says only "corpus edits run one task at a time beside CHG-004", E-66); §3 rule 1 is a new constraint for the plan.
- **C018-ADR-001 and C018-ADR-002** (proposed, written in parallel to this step) fix the comparison module and the kind of each entry in the walk; they change no file named here.

## 7. Evidence

- **E-205** `src/hooks/guard-bash.ts:708` › `-` — 17 commits (last `9b6b440`), 688 non-empty lines (Grep count `.`); the `src/hooks/` folder holds 1,123 non-empty lines in six files
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; complexity not measured
- **E-206** `tests/guards/bash-corpus.json:1` › `-` — 14 commits (last `efa261e`), 7,708 non-empty lines, 793 cases in the working tree
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree differs from HEAD
- **E-207** `src/cli/commands.ts:1` › `-` — 33 commits (last `efa261e`), 655 non-empty lines in the working tree; `src/cli/writing-commands.ts` 4 commits, `tests/guards/writing-commands.test.ts` 8, `plugins/architect/scripts/sdd.mjs` 85
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree differs from HEAD
- **E-208** `src/hooks/guard-path.ts:56` › `-` — 4 commits, 88 non-empty lines; `src/gate/commit.ts` 2 commits and 37 lines; `src/archive/plan.ts` 3 commits and 385 lines; `scripts/generate/emit/opencode-permissions.ts` 2 commits and 154 lines; `tests/guards/path-corpus.json` 2 commits
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; complexity not measured
- **E-209** `tests/guards/bash-corpus.test.ts:1` › `-` — 6 commits and 138 lines; `tests/guards/shell-forms.test.ts` 4 and 220; `tests/integration/cap02/permissions.test.ts` 5; `tests/guards/shell-reasons.test.ts` 3 and 271; `tests/replay/expect.ts` 4; `tests/integration/mcp/shell.test.ts` 11; `plugins/architect/skills/sdd-conventions/SKILL.md` 11; `plugins/architect/targets/opencode.json` 9; `SAFETY.md` 5; `.sdd/_constitution/glossary.md` 5; `CHANGELOG.md` 2; `docs/releases/opencode/0.0.1/replay-opencode-permissions.json` 13
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-210** `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-020-bash-guard-decision.md:36` › `-` — CHG-008 ports `decideBash` to Rust with its `--cwd` checks; a changed rule is a new row of its parity corpus (the survey entry at `../../00-ideation/evidence/baseline-survey.md`, E-54)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-211** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-013-input-packs.md:8` › `-` — `status: in-progress`; `T-009` and `T-014` to `T-053` are `todo`, `T-001` to `T-008` and `T-010` to `T-012` are `done` (frontmatter `status` of each task file)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-212** `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md:35` › `-` — "Sequenced hot files": every task that edits `src/cli/commands.ts`, `src/gate/gate.ts`, `tests/integration/cli/frontend.test.ts`, `tests/guards/writing-commands.test.ts` or `tests/guards/bash-corpus.json` is a link of one chain; the hand-off repeats it at lines 45-47
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-213** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-013-input-packs.md:33` › `-` — targets: `src/cli/commands.ts` row `pack`; `src/cli/writing-commands.ts` and `tests/guards/bash-corpus.json` writing row `pack` with three corpus cases, "the pending rows are now empty" (34)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-214** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-017-estimator.md:34` › `-` — `C004-T-017` adds the row `estimate` ("read-only, no writing row"); `C004-T-014` (line 32) and `C004-T-015` (line 34) edit rows and functions of `src/cli/commands.ts`; no later CHG-004 task names `src/cli/writing-commands.ts` or `tests/guards/bash-corpus.json` (Grep over `50-tasks/`)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-215** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-020-author-ids-and-lint.md:32` › `-` — `sdd-conventions/SKILL.md`: one sentence each for `--count` and the lint rule, "inside lines 14-15 or after line 18; lines 13 and 16 to 18 unchanged (host anchors)"; done-check at line 60
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-216** `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md:62` › `-` — a commit of any other task that changes a file outside `.sdd/` and `docs/` after `C004-T-042` moves the final implementation commit; `C004-T-042` and `C004-T-043` run again (`C004-RISK-024`); hand-off lines 71-75 say the same
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-217** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-022-planted-defect-pair.md:37` › `-` — "the critic, `critique-rubrics` and `sdd-conventions` committed and unchanged until the last run"; `T-029-single-author.md:48` repeats it
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-218** `.sdd/010-reliable-records-and-role-tools/20-plan/handoff.md:19` › `-` — start conditions: `C010-T-002` runs now (docs only); every other task after 0.2.0 is published and CHG-004 and CHG-013 are archived; `.sdd/010-reliable-records-and-role-tools/change.md:17` to `:20` hold the defects `D-002` to `D-005`, `open`; `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-049-release-commit.md:35` is the 0.2.0 CHANGELOG entry and `T-052-archive-chg004.md:32` the glossary merge
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-219** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-032-closed-log-and-review-files.md:29` › `-` — targets: `src/hooks/guard-path.ts` `decidePath()`, `PathOptions` (29); `scripts/generate/emit/opencode-permissions.ts` `editRules()`, `GLOB_GAPS` and `plugins/architect/targets/opencode.json`, "three rules after `.sdd/*`; two gap rows" (31); `tests/guards/path-corpus.json`, `cap02/permissions.test.ts`, the bundle and the reports (32)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-220** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-033-read-only-rows-and-causes.md:29` › `-` — `src/hooks/guard-bash.ts`: git shapes, lift, probe lists, "the reasons of §5", "the `Allowed:` part by caller" (29); `tests/guards/shell-forms.test.ts`, `shell-reasons.test.ts`, `guard-message.test.ts`, `cap02/permissions.test.ts`, `cap03/hook-adapter.test.ts` (31-32); `T-034-pull-request-view.md:29` and `T-035-free-text-the-shell-could-alter.md:29` edit the same file
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-221** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-024-switch-the-gate-commit.md:29` › `-` — `src/gate/commit.ts` `commitPreconditions()` and `commitApproval()` ("the old `git add` way goes"); `src/cli/commands.ts` `gateApprove()` and `src/cli/errors.ts` (31); `T-023-record-commit-verb.md:30` edits `src/gate/commit.ts` and `:31` `src/cli/writing-commands.ts`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-222** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-031-corpus-cases-per-caller.md:33` › `-` — adds `tests/fixtures/chg010/bash-corpus-before.json`, "the corpus as it stood before this task, for `C010-TS-506`"; 18 cases for six rows at line 32; edits `tests/guards/bash-corpus.json`, `writing-commands.test.ts` (pending list empty) and `src/hooks/guard-bash.ts` `BashOptions` (31)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-223** `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-027-agent-tools-and-conventions.md:30` › `-` — edits `sdd-conventions/SKILL.md` (rules that name the agents with a shell; new files in the layout); `T-035-free-text-the-shell-could-alter.md:31` edits `SAFETY.md` section 4; `T-062-release-commit.md:31` the CHANGELOG entry of 0.3.0; `T-065-archive-chg010.md:30` the glossary
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-224** `.sdd/008-rust-switch-assessment/20-plan/50-tasks/T-020-bash-guard-decision.md:36` › `-` — see E-210; the port keeps the `--cwd` checks and takes a changed rule as a new parity row
  - layer: grep · confidence: medium · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-225** `tests/guards/shell-forms.test.ts:225` › `-` — `assert.equal(wanted.length, 86)` stands at 225; the other pins named in the spec stand at the lines it gives (checked by reading: `corpus-format.test.ts:50-52`, `permissions.test.ts:144`, `claude-behaviour.test.ts:87` and `:98`, `forms.ts:34`, `TS-1125.test.ts:13`, `suite.ts:36`)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
