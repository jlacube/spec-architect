---
id: "C020-PLAN-REGRESSION"
artifact: plan/impact
change: "CHG-020"
phase: 20-plan
status: draft
---
# CHG-020 — Regression set

The existing tests, checks, corpus and eval files that read what C020-COMP-001 to C020-COMP-013 change (`blast-radius.md`), sorted by what a task
has to do with them: change them in the task that changes the code (R1), move a pin that an edit shifts (R2), keep them green with no change (R3),
the suites to run (R4), the tests that are new (R5). Evidence continues at E-155 (shared by the three impact files).

## 1. Method and disclosures

- Commit `e9c2c25`. ripwire is absent (`ripwire --version`: exit 127), so `--test-gate` gave no answer; Serena answered `find_referencing_symbols` for the symbols of
  `blast-radius.md`; no LSP tool. Each entry is layer grep, found by importing file, test name, test ID and the strings of the pinned texts, and read where it says "pins".
  **The set is by name and import, not by execution** (an implementer works in the tree; no test, build or generator was run). A test that reaches a hook only through the
  bundle (`runBundled`) is found by the strings `"guard-path"`, `"guard-bash"` or the command name.
- Marks: **S** = named by the spec (`../../10-spec/spec.md` "What the plan must know", Requirements, `../../10-spec/dod.md`); **N** = a pin found in this step that the spec does not name.
- Test IDs and files of other changes stand in backticks. The line numbers are those of `e9c2c25`; files that `C018-T-007` has changed in the working tree are marked.
- **Every entry carries** `ripwire failed: exit 127`.

## 2. Counts re-checked since the spec evidence

| Fact | In the spec | At `e9c2c25` | Effect on the plan |
|---|---|---|---|
| Next free corpus ID | `BG-794` at `2fa32b2` (C020-TS-115, C020-DOD-002) | HEAD ends at `BG-793`, the working tree at `BG-799`; `C018-T-008` to `C018-T-011` add more | the plan says "the next free ID after the last commit of CHG-018", never a number (E-155) |
| Commands pinned in `hooks.json` | five (E-64, E-65) | five | six after C020-COMP-008 (E-156) |
| Rows of `COMMANDS` that `frontend.test.ts` runs with `sampleArgs` | not stated | every row, with and without `SDD_DEBUG=1` | two new rows are run (E-157) |
| Conductor lines pinned | 19, 49, 63, 64, 69 (E-26, E-96) | same lines, same content | an edit above line 73 that adds lines moves 4 pins (E-158) |
| Fixture tables that translate the source conductor | "the fixture tables" (C020-DOD-001) | five files | all five get the four keys (E-126) |
| Archived readers of row A0 | `scripts/check/tools.mjs`, `agents-if09.test.ts` | the row has 6 cells, the new one 7 | both readers change (E-134) |

## 3. R1 — Tests and files that change in the task that changes the code

| # | Test or file | What it pins (lines) | Change | Component | Evidence |
|---|---|---|---|---|---|
| R1-01 **S** | `tests/integration/cap11/TS-1122.test.ts` | `commands.length` 5 (line 18); the five rows `[event, matcher, arguments]` (27-33), file order | 6 and a row `["PreToolUse", "CronCreate", "guard-schedule"]` after the row of `Bash|PowerShell`; the operator checks (19-22) stay | C020-COMP-008 | E-156 |
| R1-02 **S** | `scripts/check/tools.mjs` `if09Rows()` (7-13) and `PLG-TOOLS-001` (15-33) | rows `\| A<n> \|` of `agents.md` of CHG-001; `want` = the row's tool set, compared as sets | read row A0 of C020-IF-001 from this change's `10-spec/spec.md` (active or archived folder) after the archived table; accept the exact set alone or with the names of "may add"; the row has 7 cells (tools in cell 5, "may add" in 6, skills in 7), the archived row 6 | C020-COMP-005 | E-134, E-159 |
| R1-03 **S** | `tests/integration/cap02/agents-if09.test.ts` | `specFile("001", …/agents.md)` (11); `deepEqual(list(fm.tools), list(r[5]))` in order (42); skills from cell 6 (43) | the same reading of the C020 row; the comparison of the conductor accepts the exact set or the set plus `ToolSearch`; the order is that of C020-IF-001 | C020-COMP-005 | E-134 |
| R1-04 **S** | `tests/integration/cli/frontend.test.ts` | `ERRORS_MD` and `SDD_CLI_MD` (20-21): the contract files of CHG-001, CHG-002, CHG-004; catalogue test (36-55); command test (69-79) | add `specFile("020", "10-spec/spec.md")` to both lists; the catalogue then holds ERR-CLI-037 word for word in Condition, Message and Fix; `COMMANDS` then holds `now`, `guard-schedule` and the four gate commands already there (`gate approve`, `gate record`, `change revise`, `change stop` are first cells of C020-IF-005) | C020-COMP-011 | E-147, E-160 |
| R1-05 **S** | `tests/integration/contracts/schema-copies.test.ts` | `PAIRS` entry at line 24 (`change: "002"`, the contract of CHG-002); `canonicalJson` compare (44-50) | the copy equals the CHG-002 contract **after** the `json patch` block of C020-IF-002 (RFC 6902, `test` then `replace`); the other two pairs stay | C020-COMP-011 | E-131 |
| R1-06 **S** | five fixture tables `tests/fixtures/targets/*.json` | `tools` holds `ToolSearch: []` at 88-92; loaded by `tables.test.ts:123-126` and `frontmatter.test.ts:63-77` | four keys with `[]` (`CronCreate`, `CronList`, `CronDelete`, `mcp__ccd_session_mgmt__get_usage`); `opencode-gap-no-lsp.json` keeps its missing `LSP` | C020-COMP-003 | E-126, E-127 |
| R1-07 **S** | `plugins/architect/targets/copilot.json` (`tools` at 46) and `opencode.json` (47) | `ToolSearch: []` precedent | four keys with `[]`; `tests/integration/cap01/tables.test.ts:60-72` and `scripts/check/targets/tools.mjs` follow the tables | C020-COMP-003 | E-125, E-128 |
| R1-08 **S** | `tests/integration/cap06/cap-exceptions.test.ts` (234, 345, 394) and `evals/harness/caps.mjs:143` | the exception row `TS-226-blocking` of `evals/cap02/TS-226.eval.mjs`; line 345 asserts the file's only row; line 394 builds a case `TS-226-gate` from the same file | the row goes (C020-DOD-010: no `TS-226-blocking`, no exception for a row of CHG-020); lines 234 and 345 move with it, and so do the counts of 326-338 (97 rows, 88 subscription rows, 17 of rule 1, 15 at 3.00 USD); the same counts move again with the two rows that `C004-T-021` adds; line 394 follows the new row id; the test at 351-360 (rows of the 3-run class of the archived ADR of CHG-001) is to be read for `TS-226` (**N**) | C020-COMP-013 | E-153, E-161 |
| R1-09 **S** | `tests/unit/evals/noask.test.ts` | the three rows of `TS-226` with their prompts (88-93), the synthetic passes (101-135), the detour check (159) | two rows (gate, interview round) under their C020 IDs, `blockingPass()` (78-86) and the third row go; the rows of `TS-227` stay `[]` or follow C020-TS-133 | C020-COMP-013 | E-161 |
| R1-10 **S** | `evals/cap02/TS-226.eval.mjs` (171-205) and `TS-227.eval.mjs` | three Claude Code rows, every `AskUserQuestion` refused; `TS-227` grades the same sessions | the rows of C020-TS-131 and C020-TS-133 under C020 IDs; no blocking-ask row | C020-COMP-013 | E-161 |
| R1-11 **S** | `tests/integration/cap08/TS-814.test.ts` | header lines 1-4 name `C001-TS-814`, `C001-AC-812.1`, `C001-REQ-812` | only the header lines change, to C020-TS-139, C020-AC-113.1, C020-REQ-113 (C020-DOD-018); the body (13-22 and on) stays | C020-COMP-002 | E-162 |
| R1-12 **S** | `tests/integration/cap01/wiring.test.ts` (159-164, 178-197, 275) | interview-protocol wiring heading at line 136; the fallback lines of both skills for both targets; `skills/gate-protocol/SKILL.md:99` in the `ERR-GEN-002` text | follow the lines that move; the fallback lines of the Copilot variants change with C020-IF-006 §1 and §2 | C020-COMP-002 | E-124, E-136 |
| R1-13 **S** | `tests/integration/cap02/question-variants.test.ts` (216-217, 245-247) | Copilot: P-01's free text with no label is the answer; the text-form fallback lines | line 216-217 stay (the free text through the dialog counts); 245-247 follow the Copilot variant text | C020-COMP-002 | E-136 |
| R1-14 **N** | `tests/guards/bash-corpus.json` and `tests/guards/corpus-format.test.ts` (23) | at least 277 shell cases; format and categories | six cases of C020-TS-115, each with a note naming C020-REQ-104, fields `id, category, tool, agent, command, expect`, category `sdd`; no edit of the 186-case list | C020-COMP-012 | E-149, E-163 |
| R1-15 **S** | `docs/releases/{copilot,opencode}/0.0.1/replay-*.json` (4) | every case with its decisions, the corpus hash | rewritten from the bundle and the corpus; Copilot hook and sdd MCP server report 0 differing; the OpenCode report may name `sdd now > now.txt` through the existing gap row for redirection | C020-COMP-012 | E-150, E-164 |

## 4. R2 — Pins that an edit of a text shifts

A pin here is a test that holds a line number of the conductor or of a skill, or a text anchor. The plan places the new text so that the pins stay, or moves them in the same commit.

| # | Test | Line pinned | Holds if | Evidence |
|---|---|---|---|---|
| R2-01 **S** | `tests/integration/cap01/constructs.test.ts:163` | conductor line 49 names `architect:sdd-researcher` | no line is added above 49 | E-158 |
| R2-02 **S** | `constructs.test.ts:278-279`, `:336-337` | conductor lines 64 and 69 name `AskUserQuestion` (the Copilot and OpenCode generation reports exactly these two lines) | lines 64 and 69 keep a `AskUserQuestion` mention and no third line names it; the rule of lines 69-72 is edited in place, with the extra lines **below** 72 | E-158 |
| R2-03 **S** | `constructs.test.ts:364` | conductor line 63 is the `Bash` prose line | no line is added above 63 | E-158 |
| R2-04 **S** | `tests/integration/cap01/wiring.test.ts:203` | conductor line 19 is the `cli-conductor` anchor | no line is added above 19 | E-158 |
| R2-05 **S** | `wiring.test.ts:159`, `:275` | interview-protocol wiring heading at 136; gate-protocol heading at 99 | any line added above them moves the constant in the same commit | E-124, E-123 |
| R2-06 **N** | `plugins/architect/targets/copilot.json:219-227` and `opencode.json`, plus the five fixture tables | the text anchor "The presentation goes into the gate question itself (see Claude Code wiring), so P-01 sees it" in gate-protocol | the sentence is edited only together with the anchor in two tables and five fixtures | E-125 |
| R2-07 **N** | `tests/integration/cap02/skills-portability.test.ts:10`, `scripts/check/port.mjs:7` | no `AskUserQuestion`, `Agent(`, `TodoWrite` or `mcp__` in a skill outside its wiring section | the usage tool's name stays out of the skills outside wiring (C020-IF-006 §3 rule 1, rule 4) | E-165 |
| R2-08 **N** | `PLG-SIZE-001`, `TGT-SIZE-001` (`scripts/check/size.mjs:7`, `scripts/check/targets/size.mjs:9`); `tests/integration/cap06/structure-checks.test.ts:172-185` | 24,000 characters per skill, 64,000 per agent with its preloaded skills | the added texts stay in budget; sizes were not measured (characters are not measurable with the allowed commands) | E-166 |
| R2-09 **N** | `PLG-DUP-001` | no block of more than 10 lines shared by a command and an agent body | the new step of `commands/revise.md` refers to the wiring section and repeats no conductor lines | E-139 |
| R2-10 **N** | `tests/integration/cap03/install.test.ts:23`; `tests/integration/cap06/checklist.test.ts:426-428` | "INSTALL.md step 4"; the model-picker and footer sentences of the Copilot install source | the new section `## Tools that this host lacks` carries no numbered step and stands after step 9 (Copilot) or after the start section (OpenCode) | E-130 |
| R2-11 **N** | `tests/integration/cap02/TS-219.test.ts:27`, `TS-205.test.ts:29` | the seven skills of the conductor in order | no skill is added to the `skills` line | E-135 |

## 5. R3 — Tests that run the four commands or the hooks and stay green with no change

| # | Tests | Why they reach the change | Evidence |
|---|---|---|---|
| R3-01 **S** | `tests/integration/cap08/TS-805.test.ts`, `TS-808`, `TS-809`, `TS-810`, `TS-814` (body), `TS-816`, `TS-818`, `TS-819`; `tests/integration/gate/record.test.ts`; `tests/integration/chg004/revise-kind.test.ts`, `gate-usage.test.ts`; 70 test files in all call one of `gate approve`, `gate record`, `change revise`, `change stop` | the text check runs before them; no note or reason of these tests starts with a mark (no file holds the prefix or a marker, E-89 of the spec evidence); C020-DOD-004 asks that their expectations stay | E-167 |
| R3-02 **S** | `tests/integration/faults.test.ts` (`gate approve` with `--note ok`, line 39) | write-failure injection through the bundle | E-167 |
| R3-03 **S** | `tests/guards/writing-commands.test.ts` (72-81) | ties `COMMANDS` to `WRITING_COMMANDS`; a row without a writing entry has `writes: null`; `now` and `guard-schedule` add no entry (C020-DOD-002: passes with no change) | E-142 |
| R3-04 **S** | `tests/guards/bash-corpus.test.ts`, `shell-forms.test.ts`, `shell-reasons.test.ts`, `serena.test.ts`, `install.test.ts`, `tests/integration/cli/guard-message.test.ts`, `tests/integration/mcp/shell.test.ts`, `cap03/hook-adapter.test.ts`, `cap02/permissions.test.ts` | decide the corpus or read the refusal summary; CHG-020 changes no guard code, so none of them moves; the summary after `Allowed:` is untouched | E-163 |
| R3-05 **S** | `tests/integration/cap11/TS-1103.test.ts`, `TS-1107`, `TS-1125`; `scripts/check/hooks.mjs` (`PLG-HOOK-001`) | run `guard-path` and `guard-bash` through the bundle; the new command follows the prefix rule of `PLG-HOOK-001` | E-156 |
| R3-06 **S** | `tests/integration/cap03/package-hooks.test.ts:125-128` and `:240`, `hook-adapter.test.ts:622` | the Copilot package keeps `PreToolUse`, `SessionStart`, `SubagentStop` and one `PreToolUse` entry; a third entry of the source `hooks.json` does not reach it | E-156 |
| R3-07 **S** | `tests/integration/cap01/frontmatter.test.ts` (87-104, 249-269), `constructs.test.ts` (other tests), `tables.test.ts` (60-129), `generator-frame.test.ts:370`, `package-flow.test.ts` | derive the grants from the tables and the source tools; the four `[]` keys leave every generated grant as it was (C020-TS-106) | E-127, E-128 |
| R3-08 **S** | `tests/integration/cap02/package.test.ts:115`, `:176`, `tests/integration/cap03/package.test.ts` | one primary agent, nine subagents, 13 prompt files holding the conductor's grants | E-139 |
| R3-09 **S** | `tests/integration/cap06/claude-runner.test.ts`, `runner-caps.test.ts`, `spend-reconciliation.test.ts`, `copilot-runner.test.ts`, `tests/unit/evals/mcp-overrides.test.ts`, `cap06/eval-driver.ts` | run the Claude Code runner on the SDK stub; a row without `followUp` must produce the same messages as before (C020-DOD-007) | E-152 |
| R3-10 **N** | `tests/integration/cap02/readme-targets.test.ts:77-78`, `tests/integration/cap01/generator-frame.test.ts:370-372` | the install-notes file is named and carries the version token | E-130 |
| R3-11 **N** | `tests/integration/chg005/C005-TS-133.test.ts`, `tests/integration/chg006/C006-TS-117.test.ts` | the first reads the interview-protocol skill (rounds numbered from 1, the two `chg006` sentences); the second reads the conductor for the CLI path and for machine paths (`PLG-PATH-001`): the new rules write no absolute path | E-168 |
| R3-12 **N** | `tests/integration/cap10/TS-1008.test.ts:14` | the Serena agents keep `ToolSearch`; unrelated agents, the conductor keeps none unless case (b) | E-169 |

## 6. R4 — Suites and checks to run per task

Folders for `node scripts/test.mjs <folders>` (the form that `C018-T-007` uses): `tests/guards`, `integration/cap01`, `integration/cap02`, `integration/cap03`, `integration/cap06`,
`integration/cap08`, `integration/cap11`, `integration/cli`, `integration/contracts`, `integration/gate`, `integration/mcp`, `integration/chg004`, `integration/faults`, `unit/evals`, `unit/replay`,
`replay`. Checks: `npm run check` (`scripts/check/run.mjs`), `node scripts/check/targets/run.mjs` and `node scripts/check/encoding.mjs` after `npm run generate -- --target copilot --target opencode`,
the byte check of the bundle after `npm run build`, `npm run replay -- suite` after any corpus case. The tests that spawn the CLI need the bundle built first (spec evidence E-72).

## 7. R5 — Tests that are new

| Scenarios | Level | Kind of file | Evidence |
|---|---|---|---|
| C020-TS-101, C020-TS-102 | integration | reads the conductor's line 7 and the live-test record; runs `PLG-TOOLS-001` and the test of R1-03 | E-134 |
| C020-TS-105 to C020-TS-108 | integration | runs the generator on both targets and on a copy of `copilot.json` without the usage key; patched schema validation | E-131, E-132 |
| C020-TS-109, C020-TS-116, C020-TS-129, C020-TS-130, C020-TS-132, C020-TS-134, C020-TS-137 | integration | compares the conductor's and the skills' texts per package with the constant of C020-CON-01 | E-140, E-165 |
| C020-TS-111 to C020-TS-114 | integration | runs the bundle with `TZ` and `SDD_TEST_NOW` set | E-142, E-148 |
| C020-TS-115 | integration | six corpus cases; the corpus test and the two replays decide them | E-149, E-150 |
| C020-TS-118 to C020-TS-121 | integration | runs `guard-schedule` through the bundle, the shape of `TS-1103.test.ts` | E-156 |
| C020-TS-122 to C020-TS-126 | integration | the CLI fixture of C020-AC-107.1; rows of the four commands | E-167 |
| C020-TS-127, C020-TS-128, C020-TS-131, C020-TS-133 | eval | Claude Code runner, `followUp`, on P-01's subscription with notional costs (Q-runauth-01 of 10-spec), at most $0.50 a run | E-151, E-161 |
| runner test of `followUp` (C020-DOD-007) | integration, no cost | the stub `evals/harness/runners/sdk-stub.mjs` records each streamed message | E-151, E-152 |
| C020-TS-103, C020-TS-104, C020-TS-110, C020-TS-117, C020-TS-135, C020-TS-136, C020-TS-138 | manual | executed records in live sessions (C020-DOD-012) | E-170 |

## 8. Evidence

- **E-155** `tests/guards/bash-corpus.json:7763` › `-` — `BG-799` at line 7763 is the last id of the working tree (six cases `BG-794` to `BG-799`, note `C018-REQ-102`); `BG-793` at 7699 is the last at HEAD; the spec's "from `BG-794`" (C020-TS-115) is stale
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; corpus differs from HEAD (uncommitted work of `C018-T-007`)
- **E-156** `tests/integration/cap11/TS-1122.test.ts:18` › `-` — five commands (18) and five ordered rows (27-33); `scripts/check/hooks.mjs:21` checks only the prefix and operators; `tests/integration/cap03/package-hooks.test.ts:128` pins the Copilot package's three event keys; `tests/integration/cap11/TS-1103.test.ts:11` is the hook-test pattern through `runBundled`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-157** `tests/integration/cli/frontend.test.ts:191` › `-` — every `COMMANDS` row is run with `sampleArgs` and checked for a trace `command=<name>` and `exit=<n>` with `SDD_DEBUG=1`, and for no trace without it; the new rows `now` and `guard-schedule` take `sampleArgs: []`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-158** `tests/integration/cap01/constructs.test.ts:163` › `-` — pins the conductor lines 49 (163-164), 64 and 69 (278-279, 336-337) and 63 (364); `wiring.test.ts:203` pins line 19; all five read the lines at `e9c2c25` (lines 19, 49, 63, 64, 69 of `plugins/architect/agents/sdd-conductor.md` match)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-159** `scripts/check/lib.mjs:26` › `-` — `interfaces` is the `10-spec/50-interfaces` folder of the CHG-001 change (archived); `scripts/check/tools.mjs:19` loops over the rows of that folder's `agents.md` only, so the row of C020-IF-001 in `spec.md` (a lite change keeps its interfaces inside `spec.md`) is read by no check today; `tests/helpers/spec-file.ts` `specFile(nnn, rel)` locates a file in the active or the archived folder
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-160** `tests/integration/cli/frontend.test.ts:36` › `-` — the catalogue test builds its rows from `^\| (ERR|WARN)-CLI-\d{3} \|` lines of every listed file and asserts the CATALOGUE equals them as `{code, condition, message, fix}` sets, and that a code is defined once; spec.md has one such row (ERR-CLI-037, spec line 1295) and the command test reads the rows of C020-IF-005 (spec lines 1250-1255)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-161** `evals/cap02/TS-226.eval.mjs:171` › `common` — three Claude Code rows at 176, 187, 197 (`TS-226-gate`, `TS-226-round`, `TS-226-blocking`), each with `answer: refuseAsk`; `evals/harness/caps.mjs:143` holds the exception for `TS-226-blocking`; `tests/integration/cap06/cap-exceptions.test.ts:234`, `:345`, `:394`; `tests/unit/evals/noask.test.ts:88-99`; `evals/cap02/TS-227.eval.mjs:61` says its rows are the rows of `TS-226`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; paid evals, not run
- **E-162** `tests/integration/cap08/TS-814.test.ts:1` › `-` — header names `C001-TC-814`, `C001-TS-814`, `C001-AC-812.1`, `C001-REQ-812`; line 16 runs `change revise 004 10-spec --reason "defect D-001"` through `runBundled`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-163** `tests/guards/corpus-format.test.ts:23` › `-` — at least 277 shell cases; `formatProblems` checks unique ids, known categories and fields (`tests/guards/fixture.ts:44`, `:51-54`); the allowed list of 186 cases lives in `bash-corpus.test.ts` and names existing ids only, so appended cases need no edit there (spec evidence E-112)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-164** `tests/integration/cap02/permissions.test.ts:392` › `-` — the table of glob gaps holds rows that name `redirection`, `trailing ;`, `pipe position`, `script form` (397-398); an existing precedent for a refused redirection of an allowed `sdd` command is `sdd status > out.txt` at `tests/guards/corpus-format.test.ts:42`; the OpenCode replay therefore reads `sdd now > now.txt` as a decision that a gap row names (reading, not a run)
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-165** `scripts/check/port.mjs:7` › `TOOL_NAMES` — `PLG-PORT-001` scans skills and templates, not agents, for `AskUserQuestion`, `Agent(`, `TodoWrite`, `mcp__` outside the "Claude Code wiring" section; `tests/integration/cap02/skills-portability.test.ts:10` lists the skills
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-166** `scripts/check/size.mjs:7` › `PER_SKILL` — 24,000 characters per skill and 64,000 per agent (skills only); `scripts/check/targets/size.mjs:9` the same on inlined skills; `tests/integration/cap06/structure-checks.test.ts:172-185` builds fixtures at the limits; the real sizes were not measured
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127; sizes not measurable with the allowed commands
- **E-167** `tests/integration/cap08/TS-805.test.ts:1` › `-` — tests that run the four commands with `--note` or `--reason`: `TS-805` (five calls), `TS-808`, `TS-809`, `TS-810`, `TS-814`, `TS-816`, `TS-818`, `TS-819`, `tests/integration/gate/record.test.ts`, `tests/integration/chg004/revise-kind.test.ts`, `gate-usage.test.ts`; `tests/integration/faults.test.ts:39` runs `gate approve --note ok`; 70 files in all (spec evidence E-89); the revise-related files of `tests/integration/chg004/` (40 files name `revise` or `/revise`) call `sdd change revise` or `gate record` through the bundle
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-168** `tests/integration/chg006/C006-TS-117.test.ts:9` › `-` — reads `plugins/architect/skills/interview-protocol/SKILL.md` and checks the numbering of rounds from 1 per log file; `tests/integration/chg005/C005-TS-133.test.ts:10-14` reads the conductor and asserts it holds `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs` and that `scanPluginPaths()` reports no machine path in it
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-169** `tests/integration/cap10/TS-1008.test.ts:14` › `-` — "Serena grants by explicit read-only name, ToolSearch present" for the Serena agents; the conductor is not among them
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-170** `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/dod.md:33` › `-` — C020-DOD-012 lists the seven manual scenarios and the executed record each needs; C020-DOD-011 (line 32) requires the live-test record before the first commit that changes the conductor's tool line or `plugins/architect/hooks/hooks.json`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
