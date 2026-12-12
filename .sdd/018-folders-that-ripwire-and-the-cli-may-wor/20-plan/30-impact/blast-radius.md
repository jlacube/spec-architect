---
id: "C018-PLAN-BLAST"
artifact: plan/impact
change: "CHG-018"
phase: 20-plan
status: draft
---
# CHG-018 — Blast radius

What the nine components C018-COMP-001 to C018-COMP-009 of `../../10-spec/spec.md` (Architecture notes) change, who calls or reads each changed
symbol, and what reaches past the code (generated files, the bundle, the replay reports, texts that tests pin). The regression set that follows
from this is `regression-set.md`; files that other open changes edit as well are in `hotspots.md`. Evidence numbering continues the spec evidence
(`../../10-spec/evidence/spec-evidence.md`, E-69 to E-131) at E-132 and is shared by the three impact files.

## 1. Method and disclosures

- **Commit `256cc5c`** (HEAD, the G2 commit of CHG-018). The spec evidence was read at `be27acb`; two commits came between, `efa261e` (the
  `sdd review-baseline` and `sdd changes` work of CHG-004) and `d4445e3`/`256cc5c` (records only). None of them touches
  `src/hooks/guard-bash.ts`, `src/hooks/guard-path.ts`, `src/gate/commit.ts`, `src/archive/plan.ts` or `scripts/generate/`, so every line number of the spec
  for those files still holds (E-146).
- **The working tree is not clean for CHG-004.** `C004-T-013` (`sdd pack`) is in progress and uncommitted: `src/cli/commands.ts` (+22 lines, the
  function `packCmd` and its row), `src/cli/writing-commands.ts` (+2), `tests/guards/bash-corpus.json` (+28, three cases), `tests/guards/writing-commands.test.ts`,
  the bundle and the four replay reports. Lines of `src/cli/commands.ts` below 400 are cited at HEAD; the working tree shifts them by 21 to 22 (E-147).
- **Layers.** ripwire is absent (`ripwire --version`: exit 127), so no `--callers`, `--impact` or `--test-gate` answer exists; Serena did not connect
  (the MCP server `plugin:architect:serena` failed to start); no LSP tool was offered. Every entry is layer grep, confidence medium where a name
  was only matched and high where the matched lines were read. Reach is counted by hand from imports, so **counts of reach are lower bounds only
  for dynamic uses** (none found: no `require` with a computed name, no string-built import in `src/`, `scripts/` or `tests/`).
- **Every entry carries** `ripwire failed: exit 127; serena failed to connect`.
- Test IDs and tasks of other changes stand in backticks; they are no IDs of this change.

## 2. Per component

Direct dependents are the files that import the symbol or read the file. "Reach" is the count of production entry points and of test files that
a change to the symbol can break, from section 3 and `regression-set.md`.

| Component | Symbols that change | Direct dependents (production) | Reach | Evidence |
|---|---|---|---|---|
| C018-COMP-001 (new) | none exist; the module takes over `AGENT_FOLDER` and the case folding of `pathKey()` for refusals | new importers: `src/hooks/guard-bash.ts`, `src/hooks/guard-path.ts`, `src/gate/commit.ts`; it imports `src/io/paths.ts` (23 importers today, none of them changes) | 3 files import it; the file it replaces (`AGENT_FOLDER`) has one use | E-148, E-149, E-150 |
| C018-COMP-002 | `decideBash()`, `sddCli()`, `scriptWord()` use, `cwdViolation()`, `cwdWords()`, `serenaViolation()`, `deniedCommand()`, `changedPath()`, `ripwire()`, `astGrep()`, `ALLOWED`, the reasons; rows of `WRITING_COMMANDS` | `decideBash()`: `src/cli/commands.ts` (`guardBash`), `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`; the exported lists: `scripts/generate/emit/opencode-permissions.ts` | 3 production callers of `decideBash()`, i.e. 3 entry points (Claude Code hook, Copilot guard hook, sdd MCP server); 1 emitter; 23 test files reach the guard cores (12 import them, 12 run the bundled `sdd guard-bash` or `sdd guard-path`, 2 do both, and `shell-forms.test.ts` reaches them through `forms.ts`) | E-132 to E-145, E-151 to E-153 |
| C018-COMP-003 | none (unchanged, C018-CON-02) | the five symbols that call the cores | read only: a change in the cores reaches the three entry points above | E-132, E-133, E-154 |
| C018-COMP-004 | `decidePath()` | `src/cli/commands.ts` (`guardPath`), `src/hooks/copilot.ts`, `src/mcp/tools/files.ts` | 3 production callers, 3 entry points (the three writers of C018-REQ-106) | E-155, E-156 |
| C018-COMP-005 | `commitPreconditions()` (signature takes the change folder), its one caller `gateApprove()` | `src/cli/commands.ts` (one call) | 1 caller; 2 test files run `gate approve --commit` through the bundle or in process | E-157, E-158 |
| C018-COMP-006 | `sources()`, `planArchive()` | `src/cli/commands.ts` (`archive`, one call); `planArchive()` is the only reader of `sources()` | 1 caller; 39 test files name `archive` or `planArchive` | E-159, E-160 |
| C018-COMP-007 | none (read, not changed) | 11 call sites in 10 files | read by the new step 3 of C018-IF-001; unchanged, so no reach (11 call sites in 10 files stay as they are) | E-161 |
| C018-COMP-008 | `bashRules()`, `editRules()`, `GLOB_GAPS`; `plugins/architect/targets/opencode.json` | `scripts/generate/` emitters; 3 fixture tables; 1 test file reads the functions | 5 generated or fixture files hold the rules; 1 test file imports the three exports | E-162 to E-165 |
| C018-COMP-009 | the two corpora, five fixtures, four replay reports, the bundle | tests only | see `regression-set.md` | E-166 to E-172 |

## 3. Callers and dependents, per symbol

### 3.1 `src/hooks/guard-bash.ts` (C018-COMP-002)

- `decideBash()` is one function of 36 lines (708 to 743) with the six steps of C018-IF-001 in order. Its three production callers pass different
  options: the Claude Code hook `{ caller: "claude-hook" }`, the Copilot hook none, the sdd MCP server `{ expands: false }` with `cwd: ctx.root` (E-132,
  E-154). So a rule that reads the session folder (C018-REQ-102) sees the repository root on the server and the `cwd` of the hook input elsewhere (E-173).
- Inside the file: `sddEntry()` is the one caller of `sddCli()` (E-134); `scriptWord()` has two callers, `sddCli()` and `changedPath()`, so the
  "one function for the script word" of the spec already exists and the new path-word functions copy that pattern (E-135); `AGENT_FOLDER` has one
  use, at line 180, and goes (E-133). `cwdViolation()`, `serenaViolation()` and `deniedCommand()` are called once each, in the `if (entry)` block
  of `decideBash()` (E-136). `writingCommand()` has three callers: `deniedCommand()`, `cwdViolation()` and `changedPath()` (E-137).
- Exports that other files read: `RULE_ALLOWLIST`, `RULE_COMPOUND`, `tokenise`, `toolOfDialect` (`src/mcp/tools/shell.ts`, `src/hooks/copilot.ts`), and the lists
  `AST_GREP_RUN`, `GIT_OUTPUT_OPTIONS`, `GIT_READ`, `PIPE_ONLY_FORMS`, `RIPWIRE_FLAG_VERBS`, `RIPWIRE_MAP_BOUND`, `RIPWIRE_VALUE_VERBS`, `VERSION_PROBES`
  (`scripts/generate/emit/opencode-permissions.ts`, `tests/integration/cap02/permissions.test.ts`). `ALLOWED` is not exported; its text is read only
  through a refusal message (E-138).
- Two exact-text anchors stay: `if (entry) {` at line 734 and `const dialect = dialectOf(tool);` at line 717, each once, planted by
  `tests/integration/contracts/claude-behaviour.test.ts` (E-139). A new step that adds a second `if (entry) {` or moves the first out of
  `decideBash()` breaks that test.
- `src/cli/writing-commands.ts` is read by `src/hooks/guard-bash.ts` (lines 28, 200, 211), `src/cli/commands.ts` (line 679, `COMMANDS` takes `writes` from it) and
  `scripts/generate/emit/opencode-permissions.ts` (`firstWords("deny")`, `firstWords("serena")`). Turning the `serena-launch` row to `deny`
  moves it from the second loop of `bashRules()` to the first, and `firstWords("serena")` keeps only `serena-config` (E-140, E-141). The test
  `tests/guards/writing-commands.test.ts` reads the table in both directions against the archived tables of C002-IF-008 and C004-IF-006, whose
  `serena-launch` row reads `§1.1`, so the row cannot change without a change in that test (E-142).

### 3.2 `src/hooks/guard-path.ts` (C018-COMP-004)

- `decidePath()` is one function of 41 lines (56 to 96). The name test goes between line 91 and the hard-link count at line 93, so every earlier
  refusal keeps its reason (C018-IF-002). `RULE` and `deny()` are imported by `src/mcp/tools/files.ts` and `src/hooks/copilot.ts`; both stay (E-155, E-156).
- `pathKey()` is used on 9 lines of `src/` besides its definition; three are in the path guard's allow test (lines 33, 34, 85), two in `src/hooks/post-write.ts` and three in `sddCli()`
  (lines 179 to 181, which the new test replaces). The first five stay (C018-CON-01). The plant of
  `claude-behaviour.test.ts` anchors on `const lexical = normalisePath(raw, { cwd });` at line 79 (once) (E-139, E-149).

### 3.3 `src/gate/commit.ts` and `src/cli/commands.ts` (C018-COMP-005)

- `commitPreconditions(root)` has one caller, `gateApprove()` (HEAD line 153), and no test imports it: the tests run `gate approve --commit` through the CLI (E-157, E-158).
  The new parameter is read by that one call, so the signature change reaches one file. `commitApproval()` is untouched.
- `gateApprove()` is edited by `C004-T-015` as well (it passes the gate event and prints warnings): see `hotspots.md` (E-174).

### 3.4 `src/archive/plan.ts` (C018-COMP-006)

- `sources()` (line 130 to 145) is called once, from `planArchive()` (line 229); `planArchive()` is called once, from the `archive` command of `src/cli/commands.ts`
  (HEAD line 555). The blockers list at line 226 and the throw at line 367 are shared with every archive precondition (C005-REQ-112), so a new entry
  changes the text of an existing error and no other path (E-159, E-160).

### 3.5 Generated and mirrored files (C018-COMP-008)

- `bashRules()` is read by `tests/integration/cap02/permissions.test.ts` (3 calls) and by the emitter's own table check; `plugins/architect/targets/opencode.json` holds its output at lines 331 to
  336, and three fixture tables hold copies (`tests/fixtures/targets/opencode-native-permissions.json`, `opencode-sdd-mcp-server.json`, `opencode-gap-no-lsp.json`); in each, the rule block ends with
  `sdd serena-launch *` deny, `sdd serena-launch --user-data *` allow and `sdd *--cwd*` deny (E-162 to E-164).
- `editRules()` returns `[*, deny]` and `[.sdd/*, allow]` and the test `C002-TC-208` asserts exactly that pair for all ten agents; three new deny rules
  change that assertion and the `edit` lists of the same four files (E-165).
- `GLOB_GAPS` has 13 rows; the test of the table names eight needles that must stay (`links resolved`, `redirection`, `trailing ;`, `pipe position`,
  `script form`, `--cwd`, `ripwire`, `PowerShell`). New rows add; the row of the Serena data folder (line 102) changes its text (E-164).

### 3.6 Corpora, fixtures and reports (C018-COMP-009)

- `tests/guards/bash-corpus.json`: 790 cases at HEAD (BG-001 to BG-790), 793 in the working tree (BG-791 to BG-793, `C004-T-013`); the last id at HEAD is BG-790, so the next free ids are BG-791 at HEAD and BG-794 in the working tree
  (E-166). The spec read 787 (E-68); the three added by `efa261e` are `sdd review-baseline` cases and none is in a list that C018 changes.
- `tests/guards/path-corpus.json`: 256 cases, two commits in its history, unchanged since `13146b3` (E-167).
- Counts of the cases that C018 flips, taken at HEAD: 16 commands name `serena-launch`; 91 commands hold `--cwd` and only one of them names an agent folder as the folder
  (`BG-360`); 118 commands start with `ripwire` or `ast-grep` (82 and 36); one case has a `cwd` field and it is `null`, so no case yet has a session folder (E-168 to E-170).
- The four replay reports under `docs/releases/{copilot,opencode}/0.0.1/` state the corpus counts and SHA-256 values in their header (path 256, shell 790 at HEAD, 793 in the
  working tree) and list each case; they are rewritten by every commit that changes a corpus or a guard (E-171).
- `plugins/architect/scripts/sdd.mjs` has 85 commits and is rebuilt by each task that edits `src/` (E-172).

### 3.7 Texts that tests or anchors pin (items of `dod.md`, not components)

- `plugins/architect/skills/sdd-conventions/SKILL.md`: the `--cwd` sentence is part of line 15; line 13 and lines 16 to 18 are host anchors (`targets/opencode.json` 253 to 270, `targets/copilot.json`
  the same) and `tests/integration/cap01/wiring.test.ts` pins line 13 (`cli-conventions`) and line 16 (`file-inspection`). An edit inside line 15 moves nothing; a line added moves a pin (E-175).
- `SAFETY.md` has no test that reads it; `docs/releases/regression-CHG-002.md` lists the `--cwd` sentence among the texts it checked (record, not test).
- `.sdd/_constitution/glossary.md:153` (rows "Repository root" and "`--cwd` option") is written by hand after `sdd archive 018` (C018-DOD-010).

## 4. Evidence

- **E-132** `src/hooks/guard-bash.ts:708` › `decideBash` — exported; three production callers: `src/cli/commands.ts:542` (HEAD, `guardBash`, option `caller: "claude-hook"`), `src/hooks/copilot.ts:207` and `src/mcp/tools/shell.ts:235` (option `expands: false`, `cwd: ctx.root`); no other `src/` or `scripts/` file calls it
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-133** `src/hooks/guard-bash.ts:717` › `decideBash` — the anchor `const dialect = dialectOf(tool);` stands once at 717 and `if (entry) {` once at 734; `claude-behaviour.test.ts` plants a line after each
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-134** `src/hooks/guard-bash.ts:190` › `sddEntry` — the one caller of `sddCli()` (line 172), called once from `decideBash()` at 727
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-135** `src/hooks/guard-bash.ts:155` › `scriptWord` — two callers, `sddCli()` at 173 and `changedPath()` at 336
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-136** `src/hooks/guard-bash.ts:735` › `decideBash` — `deniedCommand()`, `serenaViolation()` and `cwdViolation()` are each called once, in this expression inside `if (entry) {`, in that order
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-137** `src/hooks/guard-bash.ts:207` › `writingCommand` — called from `deniedCommand()` (283), `cwdViolation()` (303) and `changedPath()` (340); finds a row of `WRITING_COMMANDS` by name, with the group rule for `install`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-138** `src/hooks/guard-bash.ts:38` › `ALLOWED` — a module constant, not exported; its text is read in tests only through a refusal message
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-139** `tests/integration/contracts/claude-behaviour.test.ts:87` › `ROWS` — plants after `if (entry) {` (`src/hooks/guard-bash.ts`, line 87 of the test), after `const dialect = dialectOf(tool);` (line 98) and after `const lexical = normalisePath(raw, { cwd });` of `src/hooks/guard-path.ts` (line 76 of the test); the guard-path anchor stands once at `src/hooks/guard-path.ts:79`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-140** `scripts/generate/emit/opencode-permissions.ts:70` › `bashRules` — `firstWords("deny")` yields `install`; `firstWords("serena")` yields `serena-config` and `serena-launch`; the `--user-data` allow of line 75 is written for both, with the form `sdd serena-launch --user-data *` for launch
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-141** `src/cli/writing-commands.ts:46` › `WRITING_COMMANDS` — the row `serena-launch` has `guard: "serena"`; three readers of the table: `src/hooks/guard-bash.ts:28`, `src/cli/commands.ts:679` and the generator at `scripts/generate/emit/opencode-permissions.ts:23`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-142** `tests/guards/writing-commands.test.ts:50` › `tableRows` — reads the archived tables of C002-IF-008 and C004-IF-006 (`specFile("002", …)`, `specFile("004", …)`); a decision that starts `§1.1` becomes guard `serena`, one that starts `deny` becomes `deny`; the test compares both directions with `WRITING_COMMANDS`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-143** `src/hooks/guard-bash.ts:219` › `SERENA_COMMANDS` — `["serena-config", "serena-launch"]`; with `serena-launch` a `deny` row this constant keeps one live word
  - layer: grep · confidence: medium · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-144** `src/hooks/guard-bash.ts:592` › `ripwire` — one caller (`decideBash()` line 728); `astGrep()` at 617, one caller at 728; neither reads a file or the file system today; both are skipped for PowerShell
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-145** `src/hooks/guard-bash.ts:301` › `cwdViolation` — one caller (735); reads only a writing row of the table (`guard: "cwd"`), so a reading subcommand's `--cwd` is never judged; `cwdWords()` at 287 is read by `cwdViolation()` and `changedPath()` (340)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-146** `src/hooks/guard-bash.ts:708` › `decideBash` — `git diff --stat be27acb HEAD -- src tests plugins scripts docs` lists 31 files and none of `src/hooks/`, `src/gate/commit.ts`, `src/archive/`, `scripts/generate/`; `git log --oneline -- src/hooks/guard-bash.ts` has 17 commits, the last `9b6b440`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; read-only git, no ripwire hotspots
- **E-147** `src/cli/commands.ts:404` › `packCmd` — uncommitted in the working tree (function and row of `pack`, import of `src/gate/pack.ts`, which is untracked); `git diff --stat` lists 22 modified files, among them `src/cli/commands.ts` (+22), `src/cli/writing-commands.ts` (+2), `tests/guards/bash-corpus.json` (+28), `plugins/architect/scripts/sdd.mjs` and the four replay reports
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree, uncommitted CHG-004 edits
- **E-148** `src/io/paths.ts:69` › `normalisePath` — the functions the new module builds on, `normalisePath()` (69), `pathKey()` (86), `realPath()` (93), `physicalPath()` (121) and `ambiguousWindowsPath()` (153), all stay; 23 files import `src/io/paths.ts`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-149** `src/io/paths.ts:86` › `pathKey` — used on 9 lines of `src/` besides its definition: `src/hooks/guard-bash.ts:179` to `:181` (in `sddCli()`), `src/hooks/guard-path.ts:33`, `:34`, `:85`, `src/hooks/post-write.ts:23`, `:24` and `src/io/paths.ts:334`; the refusing rules of this change take none of the allow uses over (C018-CON-01)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-150** `src/hooks/guard-bash.ts:165` › `AGENT_FOLDER` — used once, at 180 in `sddCli()`; it has a trailing `/`, so the folder itself does not match (the widening of C018-REQ-101 to C018-REQ-103)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-151** `src/hooks/guard-bash.ts:282` › `deniedCommand` — one fixed reason for every `deny` row: "sdd install writes outside .sdd/; P-03 runs it in their own terminal"; with a second `deny` row (`serena-launch`) the single reason text is wrong for it and the row needs its own reason (C018-IF-001 rows 12 and 15)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-152** `src/hooks/guard-bash.ts:335` › `changedPath` — places today: the script word, the `--cwd` words of a writing row (`cwdWords()`), and the data folder of a Serena command; C018-REQ-104 drops the third, widens the second to every subcommand and adds the ripwire and ast-grep path words
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-153** `src/hooks/guard-bash.ts:237` › `serenaViolation` — one caller (735); its rule 1 on `--read-only` and the data-folder test stay for `serena-config` only
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-154** `src/hooks/copilot.ts:174` › `decideArchitect` — calls `decideBash()` at 207 with the tool of the dialect and `cwd` from the hook input, and `decidePath()` at 198 with `{ memoryFolder: false }`; no option `caller`, no option `expands`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-155** `src/hooks/guard-path.ts:56` › `decidePath` — three production callers: `src/cli/commands.ts:534` (HEAD, `guardPath`), `src/hooks/copilot.ts:198` and `src/mcp/tools/files.ts:95`; `RULE` and `deny` are exported and imported by the last two
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-156** `src/hooks/guard-path.ts:79` › `decidePath` — the three readings: `lexical` (79), `real` (88) and `physical` (90); the hard-link count follows at 93; the name test of C018-IF-002 goes between 91 and 93
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-157** `src/gate/commit.ts:25` › `commitPreconditions` — one caller, `src/cli/commands.ts:153` (HEAD) inside `gateApprove()` (148); no file under `tests/` imports it; `commitApproval()` (34) is called once, at 167
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-158** `src/cli/commands.ts:148` › `gateApprove` — the preconditions run before `approvalBlockers()` and before `approve()`; edited by `C004-T-015`; at the working tree the function starts at 149
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree differs by one line
- **E-159** `src/archive/plan.ts:144` › `sources` — the lite branch takes `capability` unchecked; one caller, `planArchive()` at 229
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-160** `src/archive/plan.ts:216` › `planArchive` — one caller, `src/cli/commands.ts:555` (HEAD); `blockers` at 226, throw `ERR-CLI-009` at 367; `ERR-CLI-009` is built from the catalogue row at `src/cli/errors.ts:24` with placeholders `<NNN>` and `<list>`, which stay
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-161** `src/workspace/find.ts:6` › `findWorkspace` — 11 call sites in 10 files: `src/cli/commands.ts:352`, `src/cli/hook-cmds.ts:31`, `src/cli/run.ts:154`, `src/cli/template-cmd.ts:16`, `src/hooks/copilot.ts:156` and `:192`, `src/hooks/guard-bash.ts:177`, `src/hooks/guard-path.ts:66`, `src/hooks/post-write.ts:21`, `src/hooks/session-start.ts:24`, `src/mcp/server.ts:76`; unchanged by this change
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-162** `scripts/generate/emit/opencode-permissions.ts:58` › `bashRules` — read by `tests/integration/cap02/permissions.test.ts` (imports at line 24) and by the emitter's own diagnostics (`permissionTableDiagnostics`, which compares the table with these rules: ERR-GEN-004)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-163** `plugins/architect/targets/opencode.json:333` › `-` — the generated rules `sdd serena-launch *` deny (333), `sdd serena-config --user-data` allow (334), `sdd serena-launch --user-data *` allow (335), `sdd *--cwd*` deny (336); the three tables under `tests/fixtures/targets/` hold the same rules (`opencode-native-permissions.json:639-651`, `opencode-sdd-mcp-server.json:639-651`, `opencode-gap-no-lsp.json:636-648`)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-164** `scripts/generate/emit/opencode-permissions.ts:95` › `GLOB_GAPS` — 13 rows; read at runtime by the generator for the mode choice and by `tests/integration/cap02/permissions.test.ts:389-396` for eight needles; the row of line 102 names `serena-launch` and the `--user-data` forms
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-165** `scripts/generate/emit/opencode-permissions.ts:44` › `editRules` — returns `[*, deny]` and `[.sdd/*, allow]`; asserted exactly by `tests/integration/cap02/permissions.test.ts:108` for all ten agents, and by the table check; `plugins/architect/targets/opencode.json` and the three fixtures hold the same `edit` lists
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-166** `tests/guards/bash-corpus.json:7652` › `BG-788` — HEAD holds 790 cases (`git grep -c` of the id key), the last `BG-790`; the working tree holds 793, `BG-791` to `BG-793` being the `sdd pack` cases of `C004-T-013`; the spec's 787 (E-68) is stale by the three `sdd review-baseline` cases of `efa261e`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree adds 3 uncommitted cases
- **E-167** `tests/guards/path-corpus.json:17` › `fixture` — 256 cases at HEAD, two commits in its history (`3e2aa18`, `13146b3`, none since); the fixture holds `src/app.ts` and no `src/a.ts`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-168** `tests/guards/bash-corpus.json:3164` › `BG-360` — the only case whose command holds a `--cwd` naming an agent folder (`--cwd {repo}/.sdd`); 91 commands hold `--cwd` in all
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-169** `tests/guards/bash-corpus.json:2387` › `-` — the one case with a `cwd` field, and its value is `null`; no corpus case has a session folder, so the cases for C018-REQ-102 need the field `cwd` with a string (supported by `tests/guards/fixture.ts:245` and by `tests/replay/suite.ts:85`)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-170** `tests/guards/bash-corpus.json:3369` › `BG-381` — 16 commands name `serena-launch`; ten of them are among the 197 allowed cases (381, 382, 384, 386, 387, 389, 391, 392, 404, 414), two lie outside it (`BG-675`, `BG-768`), the other four are denied
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-171** `docs/releases/copilot/0.0.1/replay-copilot-hooks.json:8` › `corpora` — header lists `path` 256 cases with SHA-256 and `shell` 790 cases at HEAD (793 in the working tree, its own SHA-256); three more reports of the same version (`replay-sdd-mcp-server.json` for each of the two targets, `replay-opencode-permissions.json`)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree differs from HEAD
- **E-172** `plugins/architect/scripts/sdd.mjs:1` › `-` — the tracked bundle; 85 commits in its history; changed in the working tree by `C004-T-013`; `npm run build` must leave it unchanged at the final commit (C018-DOD-005)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree differs from HEAD
- **E-173** `src/mcp/tools/shell.ts:235` › `run` — the server's session folder is `ctx.root` (the repository root found from the server's start folder), so a corpus case with a `cwd` is refused by the hook callers and judged against the root by the server (C018-IF-001, "Callers"); `tests/replay/adapters/sdd-mcp-server.ts` starts the server with `cwd` of the run folder and passes no case `cwd` for a shell case
  - layer: grep · confidence: medium · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-174** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-015-usage-at-gate-events.md:34` › `-` — `C004-T-015` modifies `gateApprove`, `changeRevise`, `changeStop` and `gateRecord` of `src/cli/commands.ts` (target row at line 34); `C004-T-014` (line 32) edits `changeRevise` and `gateRecord`; neither task touches `src/gate/commit.ts`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-175** `plugins/architect/skills/sdd-conventions/SKILL.md:15` › `-` — the `--cwd` sentence is inside line 15; line 13 is the `cli-conventions` anchor and lines 16 to 18 the `file-inspection` anchor (`plugins/architect/targets/opencode.json:253-270`); `tests/integration/cap01/wiring.test.ts:202` pins line 13 and `:304` pins line 16
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
