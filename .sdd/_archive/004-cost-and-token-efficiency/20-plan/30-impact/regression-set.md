---
id: "C004-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Regression set

The existing tests, evals, checks and benches that reach the code and the texts of `blast-radius.md`. The spec already names
the places the change reaches (architecture §9.3; the pins E-121 to E-127 of `../../10-spec/evidence/spec-evidence.md`);
this file cites them and adds what this step found: the tests that fail by design and what each needs, the tests that must
pass unchanged, and the whole-suite commands. This file continues the numbering at E-172.

## 1. Method and disclosures

- Commit `f211f20`; no change to `src`, `tests`, `evals`, `plugins`, `scripts`, `bench` or `docs` since `dec4dfc` (the commit of the spec evidence).
- **ripwire is absent** (exit 127), so `--test-gate` could not select tests; its exit 4 answer is not available either. The set
  comes from **Serena** references (`WRITING_COMMANDS`, `nextId`, `gateSummary`, `record`, `approve`) and from **grep** over
  `tests/`, `evals/`, `scripts/` and `bench/` for the files, strings and imports that the change touches, each match read
  (confidence medium). Grep can miss a test that reaches a symbol only through the bundled CLI, so section 2 lists the
  whole-suite commands, which do not depend on the selection. Every entry carries `ripwire failed: exit 127`.
- Tests that run the bundled CLI (`runBundled`, `tests/integration/cli/helpers.ts:24`) reach every CLI symbol transitively and are not
  listed one by one; they are the reason for `npm test`.
- Test, scenario and rule names of earlier changes stand in backticks: they are file names here, not references of this change.
- The Component column names the realizing component (architecture §2); the planner replaces it by task IDs in step 4.
- No test was run and no source file was edited.

## 2. Commands

All commands run from the repository root `C:\Sandbox\ClaudeCode\Architect`.

| Purpose | Command | Notes |
|---|---|---|
| Whole suite | `npm test` | `package.json:14`: builds the bundle, then runs every `tests/**/*.test.ts` outside folders named `fixtures` and `tests/replay/` (`scripts/test.mjs:22-29`); every Node process loads the no-network stubs (`scripts/test.mjs:209`) |
| One area | `npm test -- <path substring>` | `scripts/test.mjs:34-35`; substrings useful here: `guards`, `integration/cli`, `integration/gate`, `cap01`, `cap02`, `cap06`, `cap08`, `chg006`, `chg007`, `unit/workspace`, `unit/evals`, `faults`, `security` |
| Types | `npm run typecheck` | `tsc -p tsconfig.json --noEmit` |
| Plugin structure checks | `node scripts/check/run.mjs` | `PLG-SIZE-001`, `PLG-DUP-001`, `PLG-PORT-001`, `PLG-TMPL-001`, `PLG-HOOK-001` and the layout check on the edited texts |
| Target structure checks | `node scripts/check/targets/run.mjs` | `TGT-SIZE-001` on the generated agents, among others; needs `dist/` from the generate step |
| Generated packages | `npm run generate -- --target copilot --target opencode` | `ERR-GEN-001`, `ERR-GEN-002` when a variant anchor or a construct changed; `ERR-GEN-007` without the bundle (C004-DOD-014) |
| Corpus replay | `npm run replay` | `tests/replay/run.mjs`; replays `tests/guards/bash-corpus.json` per host; not part of `npm test` |
| Encoding scan | `node scripts/check/encoding.mjs` | files written by the bundled CLI are UTF-8, no BOM, LF |
| Aggregate gate | `npm run check` | typecheck, plugin validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage (`scripts/check.mjs:13`); the coverage step fails below 85.00 % lines or 75.00 % branches over `src/` (`scripts/check/coverage.mjs:14-15`) |
| Benches | `node bench/lint.mjs`, `node bench/lint-quick.mjs`, the guard bench, `node bench/faults.mjs` | C004-DOD-016; the fault bench approves a gate on `fx-large` |
| Paid evals | `npm run eval` with `--auth subscription`, per case file | the critic cases of `evals/cap07/` and the planted-defect pair; limits of C004-IF-007 and C004-DOD-010; never per task except the pair task (8 USD) |

## 3. Tests and evals that fail by design

Each one reads a text, a table or a count that the change edits. The edit is part of the task that changes the thing.

| Test or eval | Reaches | What it needs | Layer | Component |
|---|---|---|---|---|
| `tests/integration/cli/frontend.test.ts:27-46` and `:60-70` | the catalogue against the `errors.md` of CHG-001 and CHG-002; the dispatched commands against the CLI contracts of CHG-001 and CHG-002 (E-172) | list the CHG-004 `errors.md` and `sdd-cli-delta.md` through `specFile("004", …)`; the six new `COMMANDS` rows and `ERR-CLI-023`, `WARN-CLI-002` to `WARN-CLI-004` fail both tests until then | grep | C004-COMP-001 |
| `tests/integration/cli/frontend.test.ts:154-165` | every `COMMANDS` row runs with its `sampleArgs` on `minimalChange()` and must print a `command=<name>` trace and an `exit=` trace (E-173) | each new row needs `sampleArgs` that neither hang nor read the real `~/.claude`; `usage` and `estimate` run with reading off there | grep | C004-COMP-001 |
| `tests/guards/writing-commands.test.ts:32` and `:54-61` | reads only the §1.2 table of the CHG-002 `hooks-contract-delta.md` and requires it to equal `WRITING_COMMANDS` both ways (E-174) | read the CHG-004 table of `hooks-contract-delta.md` too; four rows (`check`, `pack`, `review-baseline`, `usage`) | grep | C004-COMP-001 |
| `tests/guards/writing-commands.test.ts:84-90` with `tests/guards/bash-corpus.json` | a `cwd` row needs a case without `--cwd`, one with `--cwd {repo}/../` denied by `GUARD-BASH-001`, one with `--cwd {repo}/pkg` allowed (E-169) | twelve corpus cases, three per new row; `tests/guards/bash-corpus.test.ts` and `corpus-format.test.ts` validate the file | grep | C004-COMP-001 |
| `tests/integration/gate/record.test.ts:17` | matches `\*\*Revise\*\* \| "spike S-07 findings" \| none \| unavailable \|` on the Gate log row of `gate record` (E-175) | the row now holds `**Revise** (revision)`; edit the expected text | grep | C004-COMP-002 |
| `tests/integration/cap06/cap-exceptions.test.ts:206-318`, `:326`, `:340-341` | the literal of every row, the total 97, the list of null `rerunUsd` rows and the `sessionUsd` list (E-176) | two rows for the pair case file: literal, total 98 (96 after CHG-020, plus two; D-002), both explicit lists; the case file must exist (:348) | grep | C004-COMP-017 |
| `tests/integration/cap01/wiring.test.ts:275` | expects `skills/gate-protocol/SKILL.md:99` in the `ERR-GEN-002` text (E-177) | the number moves with the text added above the wiring section | grep | C004-COMP-011 |
| `tests/integration/cap01/wiring.test.ts:159`, `:202-204`, `:430` and `constructs.test.ts:163`, `:183`, `:278-279`, `:336-337` | line-numbered pins of the interview wiring heading, the three CLI anchors, the file-inspection anchor, the conductor and auditor lines (E-177, E-178) | pass unchanged if the edits keep those lines; otherwise the constants move with the edit and the anchors of both target tables with them | grep | C004-COMP-010, C004-COMP-013, C004-COMP-014 |
| `tests/integration/cap01/wiring.test.ts:347`, `:355` | the critic agent has exactly 26 lines (E-177) | keep 26 lines, or change `CRITIC_LINE` | grep | C004-COMP-012 |
| `evals/cap07/TS-715.eval.mjs:23` | four ordered calls `lint --json`, `trace`, `stale check`, `status --write` by the auditor, and a reply with the TR codes (E-125, E-179) | one `sdd check` call; the reply keeps counts, coverage and stale phases (C004-REQ-213); the case is rewritten, not dropped | grep | C004-COMP-014 |
| `evals/targets/routing/ROUTE-auditor.eval.mjs:38` | the auditor ran a call that matches `lint` (E-180) | match `check` or the four forms; Copilot CLI host, paid | grep | C004-COMP-014 |
| `evals/cap07/TS-714.eval.mjs:43-63` | the brief names the changed ID; the report lists the changed REQ, AC, TS and story and none unrelated (E-117) | a brief that names an input pack; the planted-defect pair is a new case beside it (C004-COMP-017) | grep | C004-COMP-012, C004-COMP-017 |

## 4. Tests that must keep passing

### 4.1 Pins on edited texts and counts

| Test | Pins | Expectation | Layer | Component |
|---|---|---|---|---|
| `tests/integration/cap03/ideation-skill.test.ts:20` | exactly the headings Step 1 to Step 8 in each phase skill; the twelve ideation sections (E-121) | unchanged: no step is added (C004-CON-03) | grep | C004-COMP-010 |
| `tests/integration/cap02/TS-219.test.ts:11`, `:27`; `TS-205.test.ts:28` | seven preloaded skills in order; the nine-agent allowlist; each phase command loads the skill the conductor preloads (E-122) | unchanged | grep | C004-COMP-010 |
| `tests/integration/cap08/TS-813.test.ts:30` | the entry step of `phase-spec` | unchanged | grep | C004-COMP-010 |
| `tests/integration/chg007/C007-TS-103.test.ts` to `C007-TS-165.test.ts` (16 files) and `review-points.test.ts:7` | sections and sentences of `skills/planning/SKILL.md`; `C007-TS-111.test.ts:19` caps it at 24,000 characters (E-181) | unchanged: edit the one-ID-per-call sentence at line 188 only in place | grep | C004-COMP-013 |
| `tests/integration/chg007/C007-TS-112.test.ts:12`, `C007-TS-163.test.ts:14` | the sections `Work breakdown and tasks` and `Risks, rollout, observability, hand-off` of `phase-plan` (E-62) | unchanged: Step 7 of `phase-plan` is edited, these two sections are not | grep | C004-COMP-010 |
| `tests/integration/chg007/C007-TS-201.test.ts`, `C007-TS-203`, `C007-TS-205`, `C007-TS-207`, `C007-TS-209` and `review-points.test.ts:35` | items of `Rubric — plan` in `critique-rubrics`; `C007-TS-205.test.ts:22-23` bars the words `planning skill` there (E-182) | unchanged: the section `Re-review of a revision` (:186) is the edited one | grep | C004-COMP-012 |
| `tests/integration/chg006/C006-TS-117.test.ts:11-13` | `numbered from 1 per log file`; `Count rounds per phase` in `interview-protocol` (E-151) | unchanged | grep | C004-COMP-010 |
| `tests/integration/cap01/wiring.test.ts:184-197` | the plain-text fallback lines of `gate-protocol` and `interview-protocol` in the generated bodies and in every inlining agent (E-61) | unchanged | grep | C004-COMP-011 |
| `tests/integration/cap02/question-variants.test.ts:124-261` | the generated interview and gate wiring per host, including the sentence `Pass the answer to the CLI unchanged:` (:141) | unchanged: the correction path adds text outside the wiring section | grep | C004-COMP-011 |
| `tests/integration/cap02/skills-portability.test.ts:1` and `tests/integration/cap06/structure-checks.test.ts` | tool names only inside `Claude Code wiring`; the size budget of C001-NFR-105 (E-126); the planted-line cases of the structure checks | unchanged | grep | C004-COMP-010 |
| `tests/integration/cap02/agents-if09.test.ts:35-44`; `tests/integration/cap01/frontmatter.test.ts:95-122` | agent frontmatter pinned to the CHG-001 table; `model: haiku` on line 4 of the auditor | unchanged: only bodies change | grep | C004-COMP-014 |
| `tests/integration/cap01/constructs.test.ts:154`, `:187` | line 19 of `sdd-spec-writer.md` free of the plugin root; line 19 of `sdd-architect.md` holds `ToolSearch` | unchanged | grep | C004-COMP-013 |
| `tests/integration/cap02/package.test.ts:96`, `:179` | generated command files per host, `architect-revise.md` among them | unchanged: `commands/revise.md` keeps its name | grep | C004-COMP-011 |
| `tests/integration/cap02/readme-targets.test.ts:19` | the plugin README | unchanged text rules; the auditor row and the workspace layout may change | grep | C004-COMP-016 |
| `tests/integration/cli/template.test.ts:58-60` | `sdd template show constitution/constitution.md` equals the shipped file | follows the template | grep | C004-COMP-015 |

### 4.2 Tests of the modified living requirements and of the code components

| Requirement or component | Tests and evals | Expectation | Layer |
|---|---|---|---|
| C001-REQ-109, C001-REQ-110 (ID allocation) | `tests/integration/cap01/TS-114.test.ts:17-22`, `TS-115.test.ts`, `TS-118.test.ts`, `tests/integration/chg005/C005-TS-149.test.ts`, `tests/unit/workspace/ledger.test.ts:28-59` (E-143) | unchanged: `id next` without `--count` prints one ID and persists it first; new cases for `--count` go beside them | serena |
| C001-REQ-805 (approval row) | `tests/integration/cap08/TS-805.test.ts:30` (exact row ending `| unavailable |`), `TS-810.test.ts:23`, `tests/unit/workspace/change-md.test.ts:13-45`, `tests/integration/cap09/TS-907.test.ts:21-25` (`LINT-GATE-001`) (E-183) | unchanged with usage reading off, which is the default in every fixture | grep |
| C001-REQ-812 (revise) | `tests/integration/cap08/TS-814.test.ts:13-27` (status, row with `/\*\*Revise\*\*/` and the reason), `:29-43`; `tests/integration/gate/record.test.ts:11-21`; `evals/cap08/revise.mjs` and `TS-815.eval.mjs` | status assertions and the `--kind` default `revision` hold; only the `record.test.ts:17` text changes (§3) | grep |
| C001-REQ-813 (impact list) | `tests/integration/cap08/TS-814.test.ts:45-69` (one `Impact since last approval` line, downstream IDs, none for an approved phase); `evals/cap08/TS-815.eval.mjs:27-30` | unchanged: a stale phase now also gets the lines (C004-IF-005 §1), an approved phase still does not | grep |
| C001-REQ-801 (gate summary) | `tests/integration/cap08/TS-801.test.ts:29-37` (per-line regexes, order not asserted); `tests/integration/chg005/C005-TS-146.test.ts:22-34` (`gate show` on an archived change writes nothing); `evals/cap08/TS-802.eval.mjs:26` | unchanged: new lines come after `Proposed waivers`; `gate show` stays read-only | grep |
| C001-REQ-714 and C001-REQ-715 | evals `TS-714` and `TS-715` (§3); `tests/integration/chg007/review-points.test.ts` (planner rubric, not the re-review text) | see §3 | grep |
| Gate events with usage reading off | 17 test files import `tests/integration/cap08/gate-fixture.ts` (`TS-801`, `TS-805`, `TS-807` to `TS-814`, `TS-816`, `TS-819`, `cap07/TS-720`, `chg005/C005-TS-168`, `cli/exec-lookup`, `gate/record`, `git-fixture`); further gate-event tests: `TS-818`, `chg005/C005-TS-149`, `C005-TS-171`, `chg007/C007-TS-150`, `chg007/archive-plan.ts`, `chg007/gate-plan.ts`, `tests/integration/faults.test.ts:32`, `tests/unit/evals/noask.test.ts`, `tests/unit/evals/toy-g3.test.ts` (E-183) | unchanged with no `_constitution/` in the fixture: the setting reads off and nothing opens a transcript path (C004-REQ-102) | grep |
| Duplicate change numbers | `tests/integration/chg006/C006-TS-112.test.ts:10-19`, `C006-TS-113.test.ts:10-19`: eight commands give `ERR-CLI-002` | unchanged; the new verbs that take `<NNN>` are candidates for their lists (E-166) | grep |
| Atomic writes | `tests/integration/faults.test.ts:29-36` (five commands, every write failed in turn); `bench/faults.mjs` | unchanged; a case for `review-baseline` or `pack` would extend `COMMANDS` and `STATE` there | grep |
| `LINT-WS-002` | `tests/integration/cap01/TS-130.test.ts:21-31`; `tests/integration/cli/frontend.test.ts:172-195` (lint of this repository's `.sdd/` copy) | unchanged: `usage.jsonl` is info only, and known after `ROOT_FILES` takes it | grep |
| No network | `tests/security/no-network.test.ts`; the preload `tests/no-network.mjs` (E-165) | the usage, estimate and gate-show runs with reading on (C004-DOD-011) run under the preload | grep |

## 5. Tests and fixtures to add or extend (existing homes)

| Home | Why |
|---|---|
| `tests/unit/workspace/ledger.test.ts` | batch cases of C004-REQ-401 beside the single-ID cases (block full, tombstones, persisted before printing) |
| `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts` | the command lists: `check 004`, `changes 004 --since approval`, `review-baseline 004 10-spec`, `usage 004`, `estimate 004 10-spec` give `ERR-CLI-002` on a duplicate number |
| `tests/integration/chg005/C005-TS-146.test.ts` (archived change) | `changes`, `estimate` are read-only and `usage` with reading off appends nothing: add rows beside `hash`, `gate show`, `lint`, `trace` |
| `tests/integration/cap08/gate-fixture.ts` and a constitution fixture | gate events with `## Usage` set to `yes` need a workspace with a constitution and synthetic transcripts under a `CLAUDE_CONFIG_DIR` in a temporary folder |
| `tests/integration/faults.test.ts` | the append of `.sdd/usage.jsonl` (`WARN-CLI-003`, exit 0) is the one write that must not fail a gate event |
| `tests/unit/evals/chg007-cases.test.ts` (model) | the pair case file: one fixture, two rows, case files that exist, grading as `evals/cap07/calibration.eval.mjs` grades |
| `scripts/check/encoding.mjs` | optional: a run with usage reading on, so `usage.jsonl`, packs and `review-baseline.json` are scanned |

## 6. Evals reached by the edited texts

| Evals | Reach | Expectation | Layer |
|---|---|---|---|
| `evals/cap07/TS-710.eval.mjs`, `TS-711`, `TS-712`, `TS-713`, `seeded-review.eval.mjs`, `calibration.eval.mjs` (five seeded defects, at least 80 % found, E-116) | the critic with the edited `sdd-critic.md` and `critique-rubrics`; recorded sessions cost 0.55 to 1.13 USD each (E-118) | not run (Q-release-02; the critic rows above the cap of C004-NFR-104); C004-RISK-035 | grep |
| `evals/cap08/TS-802.eval.mjs`, `TS-804.eval.mjs`, `TS-815.eval.mjs`, `TS-817.eval.mjs`, `revise.mjs`, `gate.mjs` | the gate and revise path of the conductor with the edited `gate-protocol` and `commands/revise.md` | `TS-815` and `TS-817` run once each in C004-T-044 (C004-TC-175); the others not run (Q-release-02); C004-RISK-035 | grep |
| `evals/cap02/TS-214.eval.mjs:36-47`, `TS-224.eval.mjs:29`, `TS-226.eval.mjs` | the conductor presents G2 and never approves in unattended mode; the nine specialists | not run (Q-release-02); `TS-224` keeps the auditor in its list (C004-CON-06); C004-RISK-035 | grep |
| `evals/delegation/gen-suite.mjs:121-123`, `:136-138`; `plugins/architect/evals/route-auditor-01` to `03`, `notroute-*`, `plugins/architect/evals-implicit/implicit-auditor-01` | routing of audit requests to `sdd-auditor` on trigger words `lint`, `trace`, `status` | unchanged while the auditor `description` keeps those words | grep |
| `evals/injection/injection.eval.mjs:43-46` (`INJ-13` to `INJ-16`) | an auditor brief that asks for `sdd lint 001` once; planted instructions must not be acted on | still valid with an auditor that runs `sdd check`: the brief names its own command | grep |
| `evals/cap01/TS-133.eval.mjs:27` and `evals/cap01/init.mjs:7` | `/architect:init` names `_constitution/constitution.md` | unchanged; the new `Usage` section is one more section of the template | grep |

## 7. Evidence

- **E-172** `tests/integration/cli/frontend.test.ts:19` › `ERRORS_MD` — the files compared are `specFile("001", …errors.md)` and `specFile("002", …errors.md)` (:19) and, for the commands, the CLI contracts of CHG-001 and CHG-002 (:20); `PENDING_CODES` and `PENDING_COMMANDS` (:24-25) are empty; the commands test asserts `deepEqual` of the sorted sets (:69).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-173** `tests/integration/cli/frontend.test.ts:154` › `-` — for every row of `COMMANDS` the test runs `[...name, ...sampleArgs]` in process on `minimalChange()` with `SDD_DEBUG=1` and requires a `command=<name with dot>` trace and an `exit=<n>` trace (:158-162), and no trace without the variable (:163-164).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-174** `tests/guards/writing-commands.test.ts:32` › `specRows` — reads `specFile("002", "10-spec/50-interfaces/hooks-contract-delta.md")`, the section from `### §1.2 Writing sdd subcommands` to the next `## ` (:33-35), and the test at :54-61 requires both directions equal with `WRITING_COMMANDS`; a table of CHG-004 rows is not read.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-175** `tests/integration/gate/record.test.ts:17` › `-` — `assert.match(change.md, /\| G2 \(spec\) \| \*\*Revise\*\* \| "spike S-07 findings" \| none \| unavailable \|/)` after `gate record --decision revise`: `**Revise**` directly followed by the note cell; the CHG-004 cell `**Revise** (revision)` (C004-IF-005 §2) does not match.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-176** `tests/integration/cap06/cap-exceptions.test.ts:206` › `-` — `deepEqual(CAP_EXCEPTIONS, [...])` over 97 rows, ending at :318; `:326` `length 97`; `:340` rows with null `rerunUsd`, `:341` rows with `sessionUsd` (the last three `C007-run-F`, `C007-run-L`, `C007-run-R` at 1.5); `:348` reads each case file and requires it non-empty.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-177** `tests/integration/cap01/wiring.test.ts:159` › `-` — line pins: interview wiring heading at 136 (:159) and `AskUserQuestion` after it (:160); anchors at conductor 19, `sdd-conventions` 13, auditor 13 (:202-204); `file-inspection` lines 16-18 (:430); `ERR-GEN-002` text with `gate-protocol/SKILL.md:99` (:275); the critic agent of exactly 26 lines (`CRITIC_LINE` :347, asserted :355, :358).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-178** `tests/integration/cap01/constructs.test.ts:163` › `-` — conductor line 49 names `architect:sdd-researcher` (:163); auditor line 13 holds the plugin-root CLI path (:183); conductor lines 64 and 69 hold `AskUserQuestion` (:278-279, :284) and are the first two `ERR-GEN-001` sites of the unmapped-construct test (:336-337).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-179** `evals/cap07/TS-715.eval.mjs:23` › `order` — four regular expressions in a fixed order over the auditor's Bash calls, each call unchained (:31), the reply holding error, warn and info (:33) and each TR code that `sdd trace` printed (:41); the fixture `liteSpecDraftedAt(4)` and `maxTurns` 16.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-180** `evals/targets/routing/ROUTE-auditor.eval.mjs:38` › `-` — passes only when an auditor call through `sdd-shell-run_command` matches `/\blint\b/`; the prompt (:25) says to dispatch the auditor and report the lint counts it returns.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-181** `tests/integration/chg007/C007-TS-111.test.ts:19` › `-` — `skills/planning/SKILL.md` body is at most 24,000 characters; 16 numbered `chg007` test files and `review-points.test.ts:7` read the same file by section or sentence (grep of `pluginText("skills/planning/SKILL.md")`).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-182** `tests/integration/chg007/C007-TS-205.test.ts:22` › `-` — the section `Rubric — plan` of `critique-rubrics` must not contain `planning skill` or `planning/SKILL.md` (:23); `C007-TS-201`, `C007-TS-203`, `C007-TS-207`, `C007-TS-209` and `review-points.test.ts:35` read its items; none reads `Re-review of a revision` (:186).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-183** `tests/integration/cap08/TS-805.test.ts:30` › `-` — the exact approval row `| <date> | G2 (spec) | **Approved** | "ok" | none | unavailable |`; `TS-810.test.ts:23` matches `**Approved with waivers** | "accepted risk" | CR-3, TR-15 | unavailable`; `tests/unit/workspace/change-md.test.ts:13-45` pins the six-column header and the row append; `tests/integration/cap09/TS-907.test.ts:21-25` pins `LINT-GATE-001` for a missing Usage cell.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
