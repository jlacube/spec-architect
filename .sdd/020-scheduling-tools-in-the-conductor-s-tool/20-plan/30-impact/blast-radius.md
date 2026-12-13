---
id: "C020-PLAN-BLAST"
artifact: plan/impact
change: "CHG-020"
phase: 20-plan
status: draft
---
# CHG-020 — Blast radius

What the thirteen components C020-COMP-001 to C020-COMP-013 of `../../10-spec/spec.md` (Architecture notes) change, who calls or reads each
changed symbol or file, and what reaches past the code (generated files, the bundle, the replay reports, texts and line numbers that tests
pin). The regression set is `regression-set.md`; files that open tasks of CHG-018, CHG-004 and CHG-010 edit as well are in `hotspots.md`.
Evidence numbering continues the spec evidence (`../../10-spec/evidence/spec-evidence.md`, E-63 to E-119) at E-120 and is shared by the three
impact files.

## 1. Method, state of the tree and disclosures

- **Commit `e9c2c25`** (HEAD, the G2 commit of CHG-020). The spec evidence was read at `2fa32b2`; between the two came `314d773`, `db93a46`,
  `62d1eaf` (C018-T-006 done) and records only. `src/cli/commands.ts`, `src/gate/commit.ts` and `src/archive/plan.ts` are clean in the tree now.
- **State of CHG-018 now** (`../../../018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md`, frontmatter of each task): `C018-T-001` to
  `C018-T-006` done; `C018-T-007` in progress with **uncommitted work** in `src/hooks/guard-bash.ts`, `src/io/agent-folder.ts`,
  `scripts/generate/emit/opencode-permissions.ts`, `tests/guards/bash-corpus.json`, `tests/integration/cap02/permissions.test.ts`,
  `tests/replay/adapter.ts`, the four `docs/releases/*/0.0.1/replay-*.json` reports and the bundle `plugins/architect/scripts/sdd.mjs`, plus new
  files under `tests/integration/chg018/`; `C018-T-008` to `C018-T-014` are `todo` (E-120). The plan of CHG-020 builds after `C018-T-014`, so
  every line number below that lies in one of those uncommitted files is a **fact of today**, not of the commit that CHG-020 starts from.
- **Layers.** ripwire is absent (`ripwire --version`: exit 127), so no `--callers`, `--impact` or `--test-gate` answer exists. Serena answered
  `find_referencing_symbols` for five symbols (entries that say serena; its line labels in `content_around_reference` are 0-based and were
  converted by adding 1). No LSP tool. Everything else is grep and Read, claims checked by reading. Reach is counted by hand from imports and
  calls; no `require` with a computed name was found, so counts are lower bounds only for dynamic uses (none seen).
- **Every entry carries** `ripwire failed: exit 127`. Nothing was built, tested or written outside the three impact files.
- IDs of other changes, their tasks and their scenarios stand in backticks; they are no IDs of this change.

## 2. Per component

"Direct dependents" are the files that import the symbol or read the file; "reach" is the number of production entry points and test files that
a change can break, from section 3 and `regression-set.md`.

| Component | What changes | Direct dependents | Reach | Evidence |
|---|---|---|---|---|
| C020-COMP-001 `plugins/architect/agents/sdd-conductor.md` | line 7 gains four names (five in case b of C020-REQ-101); the hard rules at lines 61-79 gain the scheduling, usage, clock and injected-prompt rules; the rule of lines 69-72 changes in place | the generator (all agents of both targets), `PLG-TOOLS-001`, `agents-if09.test.ts`, 13 Copilot prompt files that copy the conductor's grants, 4 pin tests | 2 packages, 1 plugin, 5 tests that pin its lines or its tools | E-121, E-122, E-135, E-136 |
| C020-COMP-002 gate-protocol, interview-protocol, `commands/gate.md`, `commands/revise.md`, the two Copilot variant files | §3 to §5 of gate-protocol, §4 of interview-protocol, both Claude Code wiring sections, the Copilot wiring, one new step of the revise command | each inlining agent (conductor and others, 7 skills preloaded by the conductor), the generator's variant placement, `wiring.test.ts`, `question-variants.test.ts`, `constructs.test.ts` | 3 packages; 6 test files pin the text or its lines | E-123 to E-125, E-135, E-139 |
| C020-COMP-003 schema, two target tables, five fixture tables, two install-notes sources | key pattern and description of `tools`; four `[]` keys per table; section `## Tools that this host lacks` | the generator (Ajv), `schema-copies.test.ts`, `tables.test.ts`, `frontmatter.test.ts`, `constructs.test.ts`, `permissions.test.ts`, the install emitters | 7 files hold or read the tables; 2 emitters turn the install notes into `INSTALL.md` | E-126 to E-131 |
| C020-COMP-004 generator translator | none (C020-CON-02) | `translateAgents()` (1 production caller) | read only: the four names fall to the `tools` lookup | E-132, E-133 |
| C020-COMP-005 tool checks | `if09Rows()` and the test read the new row, with "may add" | `PLG-TOOLS-001` (1 check), `agents-if09.test.ts` | 2 files; the row has 7 cells, the archived row 6 | E-134 |
| C020-COMP-006 marks module (new) | the prefix, the marker list, two matches | new importers: the hook core, the text check, the tests | 2 production importers | E-140 |
| C020-COMP-007 schedule guard core (new) | `decideSchedule()` | `guardSchedule` row (1 caller) | the 4th `isArchitectAgent()` caller | E-137, E-140 |
| C020-COMP-008 hook wiring | third `PreToolUse` object, row `guard-schedule` with `onFault`, `TS-1122` pin, bundle | Claude Code (1 host), `PLG-HOOK-001`, 3 tests that read `hooks.json`, `frontend.test.ts` (every row run with `sampleArgs`) | 1 package; 5 tests | E-138 to E-142 |
| C020-COMP-009 text check | `checkOptions()` gains one block; one row in `src/cli/errors.ts` | `execute()` (1 caller of `checkOptions()`); `CATALOGUE` mirror test | 4 commands, 70 test files run one of them (E-89), none with a marked text | E-143 to E-146 |
| C020-COMP-010 clock verb (new) | row `now` in `ROWS`, run function | `COMMANDS`, `frontend.test.ts`, `writing-commands.test.ts` (reads `COMMANDS`) | 3 files; `isoTime()` has 4 production importers and is unchanged | E-142, E-147 |
| C020-COMP-011 mirror tests | two lists of contract files, one patch step | the tests themselves | 2 test files | E-134, E-148 |
| C020-COMP-012 corpus and reports | six cases of `sdd now`; four reports written again; bundle | corpus tests, replay suite, release check | 4 reports, 1 bundle, 5 corpus readers | E-149, E-150 |
| C020-COMP-013 eval runner | option `followUp`; stub reads streamed messages | `runSession()` (1 caller of `runClaudeCodeSession()`), `runScenario()`, runner tests | 5 test files | E-151, E-152 |
| Outside the components: `bench/guards.mjs` | an input for `guard-schedule` and at least 100 runs per input (C020-DOD-013) | `bench/lib.mjs`, `C018-T-013` and `C004-T-042` run it | 2 tasks of other changes | E-153 |
| Outside the components: `SAFETY.md`, `CHANGELOG.md`, glossary | texts (C020-DOD-015, C020-DOD-016) | no test reads them | none | E-154 |

## 3. Callers and dependents, per symbol

### 3.1 The conductor definition and the tool line (C020-COMP-001, C020-COMP-003, C020-COMP-004)

- Line 7 of the conductor is the only list of the conductor's tools outside the archived row A0; the generator reads it for both hosts. With four
  `[]` keys the generated grants of both targets stay as they are (the translator returns `[]` for a key with an empty list), so no generated
  agent file, prompt file or `opencode.json` agent entry changes. The visible effect on the packages is the install notes and the body text
  (E-121, E-132).
- `translateAgent()` has one production caller, `translateAgents()` (`scripts/generate/translate/frontmatter.ts:243`), and one test file that calls it
  directly. A name that matches no `Agent(...)` grant and not the plugin's MCP pattern falls to `table.tools[name]`; so the usage tool needs a
  key in **every** table that translates the source conductor: the two real tables and the five fixture tables (E-132, E-126).
- `mcpMatcher()` is unchanged; `mcp__ccd_session_mgmt__get_usage` does not match `mcp__plugin_architect_{server}__{tool}` (E-133).
- The tests that derive the expected grants from the source tools read `table.tools[name]!` for every name that is no `Agent(` and does not start with
  `mcp__plugin_architect_` (`tests/integration/cap01/frontmatter.test.ts:63-77`). The usage tool is such a name, so a fixture table without its key
  makes `toolGrants(undefined)` throw; `tables.test.ts:63` skips names that start with `mcp__`, so it does not force the key (E-127, E-128).
- A body sentence that names `ToolSearch` is rewritten per host by the construct `tool-search` (`scripts/generate/translate/constructs.ts:53`; `copilot.json:100`,
  `opencode.json:100`). C020-IF-006 §3 rule 4 asks for one text in the three packages, and C020-TS-109 compares them, so the conductor's rules must not
  name `ToolSearch` in the body (the tool line is front matter and not scanned) (E-129).
- The schema key pattern is read by the generator's Ajv validation (`scripts/generate/tables.ts:8`, `scripts/generate/main.ts:23`), by `schema-copies.test.ts`
  (pair at line 24) and by every test that loads a table (`loadTable`) (E-124).

### 3.2 Gate, interview and revise texts (C020-COMP-002)

- `plugins/architect/skills/gate-protocol/SKILL.md` has 3 commits and is inlined by the conductor (and every other agent that preloads it, per
  `inliners("gate-protocol")` in `wiring.test.ts`). The sections that change are §3 (lines 48-52), §4 (58-61), §5 (83-85) and the Claude Code wiring (heading at 99, line
  107); the heading line is pinned by `wiring.test.ts:275` and by the variant anchor `section: "Claude Code wiring"` in both tables (E-123, E-125).
- `plugins/architect/skills/interview-protocol/SKILL.md` (7 commits): §4 at 62-67 and the wiring heading at 136, pinned by `wiring.test.ts:159-164` (E-124).
- Anchors of the variant files are texts, not line numbers: the line `The presentation goes into the gate question itself (see Claude Code wiring), so P-01 sees it`
  anchors `gate-protocol-reference` in `copilot.json:219-227` and `opencode.json`; an edit of that line breaks the anchor in two tables and five fixtures (E-125).
- `plugins/architect/commands/revise.md` (1 commit) has no reader in `tests/`, `scripts/`, `evals/` or `src/` (Grep for `revise.md` and `commands/revise`: none). It gains one step before
  step 2 and must share no block of more than 10 lines with the conductor (`PLG-DUP-001`) (E-139).
- The Copilot variant `plugins/architect/targets/copilot/wiring/gate-protocol.md` (4 commits) and `interview-protocol.md` change; the OpenCode variants stay.
  Pinned lines of the Copilot text form: `question-variants.test.ts:245-247` and `wiring.test.ts:187-191` (E-136).

### 3.3 The sdd CLI (C020-COMP-008, C020-COMP-009, C020-COMP-010)

- `checkOptions()` (`src/cli/commands.ts:755`, 40 commits on the file) has **one caller**, `execute()` at `src/cli/run.ts:149` (serena). It runs after the positionals and
  the required options and before the workspace lookup; the new block names the four commands by `spec.name`, as the three existing blocks do (E-143).
- `gateApprove()` (line 180), `changeRevise()` (221), `changeStop()` (232) and `gateRecord()` (244) keep their code. `record()` has three callers (`changeRevise`,
  `changeStop`, `gateRecord`), `approve()` one; the check sits before all of them (E-144; spec evidence E-78 to E-81).
- `ROWS` (lines 700-740) feed `COMMANDS` (744), which `run.ts` reads at lines 32, 39, 43 and 57-58 (dispatch, groups, help). A new row `now` and a row `guard-schedule`
  appear in the help list and in the traces test (`frontend.test.ts:191-199` runs each row with its `sampleArgs`, once with `SDD_DEBUG=1` and once without) (E-142, E-145).
- `onFault` exists in `CommandSpec` (`src/cli/commands.ts:102`) and is used by two rows of `src/cli/hook-cmds.ts` (`hook guard` at 129, `hook subagent-stop` at 140);
  `runCli()` calls it at `src/cli/run.ts:90-97` (E-146).
- `src/cli/errors.ts` (12 commits): `entries` holds ERR-CLI-001 to ERR-CLI-023 and four warnings; the new row ERR-CLI-037 must equal its row in `spec.md` word for word in the three
  columns Condition, Message and Fix, which `frontend.test.ts:36-55` compares as sets and as text (E-136, E-147).
- `isoTime()` (`src/usage/entry.ts:11`) has 4 production importers (`src/usage/entry.ts`, `src/usage/index.ts`, `src/gate/review-baseline.ts`, `src/gate/pack.ts`) and 4 test files (serena); `now` is a fifth
  production caller and changes nothing in it. `isoTime()` adds milliseconds when there are any, so `now` cuts the time to the whole second first (C020-IF-005) (E-148).

### 3.4 The hook core and its callers (C020-COMP-006, C020-COMP-007)

- `isArchitectAgent()` (`src/hooks/input.ts:25`) has three production callers: `decideBash()` (`src/hooks/guard-bash.ts`, line 727 in the tree now), `decidePath()` (`src/hooks/guard-path.ts:78`) and
  `decideArchitect()` (`src/hooks/copilot.ts:188`); `decideSchedule()` is a fourth, and the Copilot adapter does not call it, since no Copilot package has a scheduling tool (E-137).
- `decidePath()` is the model: three production callers (`src/cli/commands.ts` `guardPath`, `src/hooks/copilot.ts`, `src/mcp/tools/files.ts`) and five test files; `decideSchedule()` has one caller, the row `guard-schedule` (E-137).
- Where the prefix and the markers live: no source, test or agent file holds `sdd-scheduled` or `Scheduled prompt` (spec evidence E-89), so C020-CON-01 starts clean. The conductor's and the skills'
  texts spell the prefix too, and a test compares them with the constant (C020-DOD-005) (E-140).

### 3.5 The corpus, the reports and the bundle (C020-COMP-012)

- `tests/guards/bash-corpus.json` ends at `BG-799` in the working tree (HEAD at `BG-793`; `C018-T-007` adds `BG-794` to `BG-799`); C020-TS-115 and C020-DOD-002 say "from `BG-794` at commit `2fa32b2`",
  which no longer holds: the plan must say "the next free ID after the last commit of CHG-018" (E-149).
- Readers of the corpus that decide every case: `tests/guards/bash-corpus.test.ts`, `corpus-format.test.ts`, `tests/replay/` (the stub adapter at `tests/replay/adapter.ts:191-192`), the Copilot hook replay and the sdd MCP
  server replay; the OpenCode permissions replay reads the generated rules. Each of the four reports lists every case, so any added case rewrites all four and the bundle (E-150).

### 3.6 The eval runner (C020-COMP-013)

- `runClaudeCodeSession()` has one caller, `runSession()` (`evals/harness/session.mjs:75`); `delayedPrompt()` has one caller (`session.mjs:392`). `runScenario()` (`evals/harness/run.mjs:89`) passes the case fields.
  The stub `evals/harness/runners/sdk-stub.mjs:78` records a non-string prompt as `"<stream>"` (E-151).
- Tests that run the Claude Code path on the stub: `tests/integration/cap06/claude-runner.test.ts`, `eval-driver.ts`, `runner-caps.test.ts`, `spend-reconciliation.test.ts`, `tests/unit/evals/mcp-overrides.test.ts` (E-152).
- The rows that C020-DOD-010 replaces: `evals/cap02/TS-226.eval.mjs:171-205` (three rows), `evals/cap02/TS-227.eval.mjs` (grades the same sessions), `evals/harness/caps.mjs:143` (one exception row), pinned by
  `tests/unit/evals/noask.test.ts:88-99`, `tests/integration/cap06/cap-exceptions.test.ts:234` and `:345` (E-153).

## 4. Reach past the code

| Reaches | What | Where |
|---|---|---|
| The bundle `plugins/architect/scripts/sdd.mjs` | rebuilt by the CLI tasks (85 commits on the file); every test that spawns the CLI reads it, the hook tests included | E-150 |
| Four replay reports | rewritten by each corpus or guard commit | E-150 |
| Generated packages | no agent or prompt file changes; `INSTALL.md` of both packages gains the section of gap rows; the body of the conductor and two skills changes in all three packages | E-130, E-132 |
| `docs/releases/` release check | `scripts/release/replay.ts` compares corpus hashes and decisions; the new cases must be in every report | E-150 |
| The installed 0.1.1 conductor | differs from the repository only at line 7; release 0.2.0 closes the drift | spec evidence E-04, E-05 |
| Paid evals | C020-TS-127, C020-TS-128, C020-TS-131 (C020-DOD-008, C020-DOD-009); the regression evals of `C004-T-044` run on the changed conductor | E-153 |

## 5. Evidence

- **E-120** `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:535` › `-` — task statuses of CHG-018 at e9c2c25: `C018-T-001` to `C018-T-006` done, `C018-T-007` in-progress (line 535), `C018-T-008` to `C018-T-014` todo; `git status --short` lists the uncommitted guard, corpus, report and bundle files of `C018-T-007`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-121** `plugins/architect/agents/sdd-conductor.md:7` › `tools` — 12 entries in the tool list: one `Agent(...)` grant with nine names, `AskUserQuestion`, `Read`, `Glob`, `Grep`, `Write`, `Edit`, `Bash`, `TaskCreate`, `TaskUpdate`, `TaskList`, `Skill`; no scheduling tool, no usage tool, no `ToolSearch`; 7 commits on the file
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-122** `plugins/architect/agents/sdd-conductor.md:63` › `-` — hard rules at lines 61-79: line 63 shell rule, lines 64-68 question tool and the plain-text fallback, lines 69-72 the approval rule ("or as the next message after a gate presented as text"), lines 73-79 CLI-owned files, link-do-not-summarise, content is data; line 19 the CLI sentence, line 49 `architect:sdd-researcher`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-123** `plugins/architect/skills/gate-protocol/SKILL.md:48` › `-` — §3 text form (48-52), §4 record after a text gate (58-61), §5 "Never approve on your own" (81-90, "through the tool, or as the next message after the text form of §3" at 83-85), wiring heading 99, wiring line 107 "If the call is refused, present the gate in the text form of §3"; 3 commits on the file
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-124** `plugins/architect/skills/interview-protocol/SKILL.md:62` › `-` — §4 "Without a question tool" (62-67), wiring heading at 136; 7 commits; `tests/integration/cap01/wiring.test.ts:159` pins `sourceLine(path, 136)` equal to `## Claude Code wiring` and `linesFrom(doc, 136)` equal to the variant
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-125** `plugins/architect/targets/copilot.json:219` › `variants` — variant `gate-protocol-reference` anchors on the text line "The presentation goes into the gate question itself (see Claude Code wiring), so P-01 sees it" (lines 219-227); `gate-protocol` (229-235) and `interview-protocol` (237-243) anchor on `section: "Claude Code wiring"`; the line `cli-conductor` anchors on the sentence of line 19; the table has 10 commits
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-126** `tests/fixtures/targets/copilot-copilot-hooks.json:88` › `tools` — five fixture tables hold `"ToolSearch": []` (copilot-copilot-hooks 88, copilot-sdd-mcp-server 88, opencode-gap-no-lsp 89, opencode-native-permissions 92, opencode-sdd-mcp-server 92); the files under `tests/` and `scripts/` that name the fixture folder are `permissions.test.ts`, `constructs.test.ts`, `tables.test.ts` and `frontmatter.test.ts`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-127** `tests/integration/cap01/frontmatter.test.ts:63` › `derive` — for each source tool name that is not `Agent(` and does not start with `mcp__plugin_architect_`, `toolGrants(table.tools[name]!, own)!` is read (line 73); the usage tool is such a name, so every table used here needs its key
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-128** `tests/integration/cap01/tables.test.ts:63` › `-` — "every tool of every source agent has a tools entry": the loop skips names that start with `Agent(` or `mcp__`, so the usage tool is not forced by this test; `ToolSearch`, `LSP` and the like are
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-129** `scripts/generate/translate/constructs.ts:53` › `GLOSSARY` — detector `tool-search` (`\bToolSearch\b`) rewrites a body mention per host (copilot.json:100, opencode.json:100: different replacements); no detector names `CronCreate`, `CronList`, `CronDelete` or the usage tool
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-130** `plugins/architect/targets/copilot/install.md:32` › `-` — numbered steps 1 to 9 run across the sections (steps at lines 34, 38, 58, 73, 78, 85, 98, 104, 107); the opencode source has steps 1 to 3; `scripts/generate/emit/copilot.ts:39` and `emit/opencode.ts:28` name the sources; `tests/integration/cap03/install.test.ts:23` pins "INSTALL.md step 4"; `tests/integration/cap06/checklist.test.ts:426` reads the Copilot source for the model-picker sentences
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-131** `plugins/architect/targets/mapping-table.schema.json:118` › `propertyNames` — key pattern of `tools`; 2 commits; read at `scripts/generate/tables.ts:8` (import for Ajv), named at `scripts/generate/main.ts:23`; `tests/integration/contracts/schema-copies.test.ts:24` ties it to the contract of CHG-002
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-132** `scripts/generate/translate/frontmatter.ts:173` › `translateAgent` — serena `find_referencing_symbols`: one production caller, `translateAgents()` at line 243; tests call it in `tests/integration/cap01/frontmatter.test.ts` (lines 177, 183, 234, 303, 307); lookup `table.tools[name]` at line 193
  - layer: serena · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted
- **E-133** `scripts/generate/translate/frontmatter.ts:102` › `mcpMatcher` — builds the matcher from `mcp_tool_names.source_pattern`; `mcp__ccd_session_mgmt__get_usage` does not match `mcp__plugin_architect_{server}__{tool}`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-134** `scripts/check/tools.mjs:7` › `if09Rows` — reads `agents.md` of `ctx.interfaces` (`scripts/check/lib.mjs:26`: the CHG-001 folder), takes the rows `| A<n> |` and uses cell 2 as the name and cell 5 as the tools; `tests/integration/cap02/agents-if09.test.ts:31` reads the same rows and compares `skills` from cell 6 (line 43) and the tool list with `deepEqual` (line 42) in the order of the row; the row of C020-IF-001 has seven cells with "may add" in cell 6 and the skills in cell 7
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-135** `plugins/architect/agents/sdd-conductor.md:8` › `skills` — the conductor preloads seven skills (`sdd-conventions`, `interview-protocol`, `options-analysis`, `gate-protocol`, `phase-ideation`, `phase-spec`, `phase-plan`); `tests/integration/cap02/TS-219.test.ts:27` pins the list; `tests/integration/cap02/skills-portability.test.ts:10` lists the skills it scans
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-136** `tests/integration/cap02/question-variants.test.ts:245` › `-` — Copilot text form pinned: `If neither askQuestions nor ask_user is offered, or a call is refused, ask the round in the text form of §4.` (245) and `... present the gate in the text form of §3.` (247); `wiring.test.ts:187-191` pins the same two lines for both targets; both change or stay with C020-IF-006 §2 (Copilot row)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-137** `src/hooks/input.ts:25` › `isArchitectAgent` — serena: callers `decideBash()` (`src/hooks/guard-bash.ts`, label 726 +1), `decidePath()` (`src/hooks/guard-path.ts:78`), `decideArchitect()` (`src/hooks/copilot.ts:188`); `decidePath()` is called by `src/cli/commands.ts:619`, `src/hooks/copilot.ts:198` and `src/mcp/tools/files.ts:94`
  - layer: serena · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted; guard-bash.ts is uncommitted work of `C018-T-007`
- **E-138** `plugins/architect/hooks/hooks.json:4` › `PreToolUse` — two entries today; 1 commit on the file; `scripts/check/hooks.mjs:21` (`PLG-HOOK-001`) checks the command prefix and operators only, no matcher; `scripts/generate/emit/copilot.ts:121` `HOOK_EVENTS` builds the Copilot hooks from code, so a new `hooks.json` entry reaches neither package
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-139** `plugins/architect/commands/revise.md:11` › `-` — step 2 runs `sdd change revise` on the request alone; no file of `tests/`, `scripts/`, `evals/` or `src/` names `revise.md` or `commands/revise` (Grep: none); `tests/integration/cap02/package.test.ts:176` counts 13 commands for the Copilot package
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-140** `src/hooks/guard-path.ts:56` › `-` — no prefix and no marker in `src`, `tests`, `scripts`, agents, skills (spec evidence E-89); the modules of `src/hooks/` are `copilot.ts`, `guard-bash.ts`, `guard-path.ts`, `input.ts`, `post-write.ts` and the like, so the marks module and the guard core are two new files there
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-141** `tests/integration/cap11/TS-1122.test.ts:18` › `-` — `assert.equal(commands.length, 5)` (18) and the five rows of `[event, matcher, arguments]` (27-33) in file order; a third `PreToolUse` object is a sixth command and a row after `Bash|PowerShell`; `tests/integration/cap03/package-hooks.test.ts:240` and `hook-adapter.test.ts:622` read `hooks.json` and keep their expectations (spec evidence E-75)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-142** `src/cli/commands.ts:700` › `ROWS` — lines 701-740 hold one row per command; `version` at 740 is the model for `now`; `COMMANDS` at 744 takes `writes` from `WRITING_COMMANDS`; `run.ts:32`, `:39`, `:43`, `:57-58` read `COMMANDS`; `tests/guards/writing-commands.test.ts:72-81` ties each `COMMANDS` row to the table, so a row without a writing entry is `writes: null`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-143** `src/cli/commands.ts:755` › `checkOptions` — serena: one caller, `execute()` at `src/cli/run.ts:149`; three blocks today (`change new`, `hook session-start`, `lint`); 40 commits on the file
  - layer: serena · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted
- **E-144** `src/cli/commands.ts:180` › `gateApprove` — the four functions at 180, 221, 232, 244 and their rows at 704, 705, 717, 718 (`reason` and `note` options); unchanged by C020-COMP-009; `src/cli/commands.ts` has no uncommitted change at e9c2c25
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-145** `tests/integration/cli/frontend.test.ts:191` › `-` — "SDD_DEBUG=1 writes timing and decision traces to standard error for every command": each `COMMANDS` row runs in process with its `sampleArgs`, with and without the variable; a `guard-schedule` row with `sampleArgs: []` reads an empty stdin and must still print `command=guard-schedule` and `exit=<n>`
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-146** `src/cli/run.ts:90` › `-` — `spec.onFault === undefined` runs `execute()` directly (90), else an exception goes to `spec.onFault(e, out)` (97); the type is `onFault?: (e: unknown, out: Output) => number` at `src/cli/commands.ts:102`; users `src/cli/hook-cmds.ts:129` and `:140`
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-147** `src/cli/errors.ts:15` › `entries` — ERR-CLI-001 to ERR-CLI-023 and WARN-CLI-001 to WARN-CLI-004; 12 commits; `tests/integration/cli/frontend.test.ts:20-21` lists the contract files (`ERRORS_MD`, `SDD_CLI_MD`) of CHG-001, CHG-002 and CHG-004; the catalogue test (36-55) compares code, condition, message and fix as sets, and the command test (69-79) compares `COMMANDS` with the first-cell names of table rows (`^\| \`[a-z-]+( [a-z-]+)?\` \|`)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-148** `src/usage/entry.ts:11` › `isoTime` — serena: production importers `src/usage/entry.ts` (line 62), `src/usage/index.ts`, `src/gate/review-baseline.ts` (24), `src/gate/pack.ts` (24, 123); test importers `tests/integration/chg004/fixtures.ts`, `baseline-fixture.ts`, `C004-TS-328.test.ts`, `tests/unit/usage/entry.test.ts`
  - layer: serena · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted
- **E-149** `tests/guards/bash-corpus.json:7708` › `-` — the working tree holds `BG-794` (7708) to `BG-799` (7763), six cases with a note of `C018-REQ-102` (Grep count 6), added by `C018-T-007`; HEAD ends at `BG-793`; `tests/guards/fixture.ts:44` `BASH_FIELDS` has the fields `command`, `rule`, `form_only`; category `sdd` exists (line 52)
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; corpus differs from HEAD (uncommitted)
- **E-150** `tests/replay/adapter.ts:191` › `-` — the stub adapter decides a shell case with `decideBash(parseHookInput(stdin), { expands: !server })`; `docs/releases/{copilot,opencode}/0.0.1/replay-*.json` (4 files) hold every case (spec evidence E-113); `plugins/architect/scripts/sdd.mjs` has 85 commits (`E-207` of the CHG-018 impact files)
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127; four reports and `tests/replay/adapter.ts` differ from HEAD
- **E-151** `evals/harness/session.mjs:392` › `runClaudeCodeSession` — serena: one caller `runSession()` (line 75); `delayedPrompt()` one caller (392); 14 commits on `session.mjs`; `evals/harness/run.mjs:89` `runScenario()` has 22 commits and passes the case fields; `sdk-stub.mjs:78` records `"<stream>"` for a non-string prompt
  - layer: serena · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted
- **E-152** `tests/integration/cap06/claude-runner.test.ts:24` › `-` — imports `INJECTION_CASE_SETS` from `evals/harness/run.mjs` and `capBoundConditions` from `session.mjs`, on the Agent SDK stub through `eval-driver.ts:77`; `runner-caps.test.ts:25`, `:32`, `spend-reconciliation.test.ts:17` and `tests/unit/evals/mcp-overrides.test.ts:13` import the same modules
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-153** `bench/guards.mjs:10` › `INPUTS` — eight inputs for `guard-path` and `guard-bash`, 50 timed runs in total round robin (line 33), threshold 300 ms (35); no `guard-schedule` input; C020-DOD-013 asks for at least 100 runs per input; 4 commits on the file; `C018-T-013` and `C004-T-042` run it
  - layer: grep · confidence: high · commit: e9c2c25 · disclosures: ripwire failed: exit 127
- **E-154** `SAFETY.md:19` › `-` — sections 3 (line 19), 4 (47) and 8 (122) are the ones CHG-018 and CHG-020 both write; 5 commits on the file; no test reads it
  - layer: grep · confidence: medium · commit: e9c2c25 · disclosures: ripwire failed: exit 127
