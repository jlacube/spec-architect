---
id: "C010-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Regression set

The existing tests, benches, evals and checks that reach the code and the texts of `blast-radius.md`. The spec names the tests that the
change reaches in architecture §9.3; this file cites them, adds what this step found (the pins that §9.3 does not name), and gives the
commands to run per area. It continues the numbering at E-245 (blast radius E-201 to E-244); the refresh at `997780ad` (section 1, last bullet) adds E-294 to E-303.

## 1. Method and disclosures

- Commit `c5159ac` (HEAD); `src/`, `tests/`, `plugins/`, `scripts/`, `evals/`, `bench/` and `docs/` equal HEAD in the working tree.
  HEAD moved from `1cc0822` during this step (`C013-T-003` was committed as `da6c61d`; `C013-T-004` is in progress).
- **ripwire is absent** (exit 127), so `--test-gate` could not select tests and its exit 4 answer is not available. Serena failed to connect
  and no LSP tool was offered. The set comes from the Grep tool and `git grep` over `tests/`, `evals/`, `scripts/`, `bench/` and `docs/` for
  the files, strings, imports and argument lists that the change touches, each match read (confidence medium). Grep misses a test that
  reaches a symbol only through the bundled CLI, so section 2 lists the whole-suite commands, which do not depend on the selection. Every
  entry carries `ripwire failed: exit 127; serena failed: not connected`.
- Tests that run the bundled CLI (`runBundled`, `tests/integration/cli/helpers.ts`) reach every CLI symbol and are not listed one by one.
  The runner `node scripts/test.mjs <part of a path>` does not build the bundle; `npm test` does (`package.json:14`). Build first, after
  every source edit.
- Names of tests, scenarios and tasks of earlier changes stand in backticks: they are file names here, not references of this change.
- No test, bench or eval was run and no source file was edited.
- **Refresh at `997780ad`.** The revised plan adds the tests of CHG-018 (archived, `d62f5116`) and of CHG-020 (`C020-T-001` to `C020-T-005` done, `C020-T-006` in progress) that
  its tasks edit or must leave green. ripwire is absent (exit 127) and Serena answered `find_referencing_symbols` (E-283, E-286); the set is Grep and `git grep` read by
  hand, as before. Entries E-294 to E-303 are new; lines of E-245 to E-269 are those of `c5159ac` unless a row says `997780ad`. The tests that CHG-020 plans but has not
  committed (`C020-TS-109`, `C020-TS-116`, `C020-TS-122` to `C020-TS-126`, `C020-TS-129`, `C020-TS-130`, `C020-TS-132`, `C020-TS-134`, `C020-TS-137`, the runner test) are named from
  `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` ("Test mapping") and carry that disclosure.

## 2. Commands

All commands run from the repository root. `C013 closing steps` is the list "Closing steps of a guard commit" in
`.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md`.

| Area | Command | Notes |
|---|---|---|
| Whole suite | `npm test` | builds the bundle, then runs every test file outside `fixtures` folders and `tests/replay/` |
| Types | `npm run typecheck` | `tsc --noEmit` |
| CLI front-end, mirrors | `node scripts/test.mjs integration/cli guards/writing-commands unit/workspace faults` | `frontend.test.ts`, `guard-message.test.ts`, `exec-lookup.test.ts`, `template.test.ts`, the writing-table test, `ledger.test.ts`, the fault run |
| Records, tracking | `node scripts/test.mjs cap09 chg005 chg006 cap01/TS-10` | task and defect tests, lite report fields, the registry schema tests `TS-101` to `TS-105` |
| Gate, hash, commit | `node scripts/test.mjs integration/gate cap08 chg004` | `TS-801` to `TS-819`, `record.test.ts`, the usage tests that read the Gate log and commit subjects |
| Lint, trace, model | `node scripts/test.mjs cap07 unit/lint unit/model unit/usage` | `TS-716` (open items), graph and lint fixtures, `src/usage/history.ts` |
| Guards, corpus | `node scripts/test.mjs guards integration/mcp cap03/hook-adapter cli/guard-message cap02/permissions contracts/claude-behaviour unit/replay cap06/release-check cap06/copilot` | the `C013 closing steps` then follow for every guard commit: `npm run package`, the four replays with `--version 0.0.1`, `npm run replay -- suite`, `npm run check` |
| Plugin texts | `node scripts/test.mjs cap01 cap02/agents-if09 cap02/skills-portability cap05 cap06/structure-checks cap11/TS-11 chg005 chg006 chg007 npm-build` | pins on lines, anchors, hashes and sizes (section 3) |
| Plugin structure checks | `node scripts/check/run.mjs` | `PLG-TOOLS-001`, `PLG-SIZE-001`, `PLG-DUP-001`, `PLG-VAR-001`, `PLG-TMPL-001` on the edited texts |
| Target structure checks | `node scripts/check/targets/run.mjs` | `TGT-SIZE-001`, `TGT-TOOLS-001`; needs `dist/` from the generate step |
| Generated packages | `npm run generate -- --target copilot --target opencode` | `ERR-GEN-001`, `ERR-GEN-002` (anchor moved), `ERR-GEN-004` (permission table differs from the rules), `ERR-GEN-007` |
| Corpus replay | `npm run replay -- suite`, then the four replays of the `C013 closing steps` | the replay is not part of `npm test`; each guard commit regenerates the four reports under `docs/releases/{copilot,opencode}/0.0.1/` |
| Rules of CHG-018 and CHG-020 | `node scripts/test.mjs chg018 chg020 unit/gate unit/io unit/hooks` | the tests that stay unedited (section 4): the walk of the gate commit, the refusal rows, the clock verb, the schedule guard, the hook entry, the text check; `chg020` also holds `rows.ts`, which reads the Examples of the spec of CHG-020 at run time (E-297) |
| Aggregate gate | `npm run check` | typecheck, plugin validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage (85 % lines, 75 % branches over `src/`; skipped on Node 20) |
| Benches | `node bench/guards.mjs`, `node bench/lint.mjs`, `node bench/lint-quick.mjs`, `node bench/mcp-refusals.mjs`, `node bench/faults.mjs` | `C010-DOD-018` names the first three; the thresholds are 300 ms (guards, p95 over 50 hook inputs), 5 s and 800 ms (lint, quick lint on `fx-large`) |
| Paid evals | `npm run eval` per case file, with the caps of section 6 | never per task except where the plan says |

## 3. Tests that fail by design

Each one reads a text, a table, a count or a line that the change edits. The edit is part of the task that changes the thing. "§9.3" marks
the rows that architecture §9.3 names; the others were found in this step and are missing from it.

| Test | What it holds | What it needs | Component | In §9.3 |
|---|---|---|---|---|
| `tests/integration/cli/frontend.test.ts:21-22`, `:26-34`, `:36-60`, `:71-104` (lines of `997780ad`, E-245, E-298) | lists of the `errors.md` and CLI contract files of CHG-001, CHG-002, CHG-004 and, since `C020-T-004`, the `spec.md` of CHG-020 (`ERRORS_MD`, `SDD_CLI_MD`); `PENDING_CODES`, `PENDING_COMMANDS`, `PENDING_OPTIONS`, all three empty; catalogue equal to the rows both ways | list `specFile("010", …)` for `errors.md` and `sdd-cli-delta.md` beside the CHG-020 entry; the fifteen new codes (`ERR-CLI-024` to `ERR-CLI-036`, `WARN-CLI-005`, `WARN-CLI-006`) and the six new commands (not `now`, which is built) start in the `PENDING_*` maps and leave them with their tasks; take message and fix from §3 of the CHG-010 `errors.md` for `ERR-CLI-012` and `ERR-CLI-018`; `ERR-CLI-037` keeps the row of CHG-020 until C010-T-021 widens its condition (C010-T-003 step 2: its own list); read the second synopsis block; the row `now` stands as built (C010-T-003) | C010-COMP-001 | yes |
| `tests/guards/writing-commands.test.ts:22-27`, `:36-40`, `:87-113` | `PENDING_*` maps; the §1.2 tables of CHG-002 and CHG-004; three corpus cases per `cwd` row (E-246) | add the table of `hooks-contract-delta.md` of CHG-010 (six names: `review register`, `item set`, `decision add`, `defect update`, `gate constitution`, `commit`; `now` has none); 18 corpus cases | C010-COMP-001, C010-COMP-012 | yes |
| `tests/integration/cap08/TS-801.test.ts:30`, `:35` | the summary lines `Files (n): <list>` and `Critic: 0 blocker · 1 major (CR-1) · 0 minor` (E-247) | the lines of C010-IF-006 §4; lines `Open markers`, `Stale`, `Lint`, `IDs` stay, and `Coverage` gets a label of its own for each `TR-05` | C010-COMP-006 | yes |
| `tests/integration/cap08/TS-808.test.ts:9`, `TS-810.test.ts:11`, `TS-805.test.ts:48` | waiving an ID alone; waivers in `change.md` and `registry.json`; approval needs a note | item `TR-03:<ID>`; waivers in the state log; `--note` as P-01's words | C010-COMP-006 | yes |
| `tests/integration/cap08/TS-814.test.ts:13-30` | the Revise row text of `change revise` | two labelled texts in the words cell | C010-COMP-006 | yes |
| `tests/integration/gate/record.test.ts:14`, `:17`, `:26` | both tests give `--note` to `gate record` on a phase whose gate is not open (E-248) | the phase goes to `in-review` first, or the text becomes `--reason`; the row text `**Revise** \| "spike S-07 findings"` changes with `C004-T-014` first | C010-COMP-006 | yes |
| `tests/integration/cap08/TS-819.test.ts:29` | a staged `README.md` refuses the gate commit | only staged content of a file that the commit takes refuses | C010-COMP-009 | yes |
| `tests/integration/cap08/TS-806.test.ts:20`, `tests/integration/chg005/C005-TS-169.test.ts:12` | golden `sha256:c9c7849f…` (E-249) | **pass unchanged**: rule 1 stays for stored hashes without a number | C010-COMP-007 | yes |
| `tests/integration/cap07/TS-716.test.ts:20` | exact rows of `85-open-items.md` | the column `Since` | C010-COMP-011 | yes |
| `tests/integration/cap01/TS-101.test.ts:15` to `TS-105.test.ts:15` | registry schema read from the archived CHG-001 (E-260) | read the defect delta `registry-defect.schema.json` of CHG-010 beside it | C010-COMP-010 | yes |
| `tests/integration/cap01/constructs.test.ts:163`, `:183`, `:278-279`, `:336-337`, `:364` | conductor lines 49, 64, 69; auditor line 13; a `Bash` diagnostic at conductor line 63 (E-250). CHG-020 keeps lines 19, 49, 63, 64 and 69 where they are (its `C020-T-008`: lines 69 to 72 in place, new rules below line 72) | text above these lines keeps their numbers, or the constants move with the text and the anchors of both `targets/*.json`; C010-T-028 and C010-T-029 start from the pins as CHG-020 leaves them, those that CHG-020 added included (E-300) | C010-COMP-015 | partly: line 63 is not named |
| `tests/integration/cap01/wiring.test.ts:159-164`, `:187-191`, `:202-204`, `:275`, `:282`, `:304`, `:347-358` | CLI anchors on conductor line 19, auditor line 13, conventions line 13 and lines 16-18; gate-protocol line 99; the critic has exactly 26 lines (E-251, E-269); interview-protocol heading 136 and the Copilot text-form lines that `C020-T-009` edits or keeps (`:159-164`, `:187-191`, with `question-variants.test.ts:245-247`; E-300) | same as above; the critic text of C010-COMP-016 must fit 26 lines, or the revised scenario of `C002-TS-673` and `CRITIC_LINE` change | C010-COMP-015 to C010-COMP-017 | yes |
| `tests/integration/cap02/agents-if09.test.ts:11`, `:34-39` and `scripts/check/tools.mjs:19`, `:29` | tool lists equal the rows of the archived CHG-001 agents table, with row A0 replaced by row A0 of C020-IF-001 read from the spec of CHG-020 since `C020-T-002` (seven cells, "may add" in 6) (E-265, E-299) | read three tables in this order: CHG-001, row A0 of CHG-020, then the delta table of `agents-delta.md` (C010-IF-012 §1, no row A0); a row of a later table replaces the row with the same number (C010-T-027); `cap02/TS-219.test.ts:27-30` reads row A0 alone and passes unchanged | C010-COMP-017 | yes |
| `tests/integration/cap01/frontmatter.test.ts:252` | the auditor `Write, Bash` gets the Copilot server profiles `sdd-files` and `sdd-shell` (E-252) | tools `Bash, Read`: row becomes `["Bash"]` and profile `sdd-shell` only | C010-COMP-017 | **no** |
| `tests/integration/cap05/doctor-variants.test.ts:133` | SHA-256 of `commands/doctor.md` and its eight rows, three outcome lines (E-253) | the new hash, with the rows and outcome lines unchanged | C010-COMP-019 | **no** |
| `tests/integration/npm-build/npm-staging.test.ts:116-129` | lines 23 to 26 of both hand-off templates, byte for byte, in the source and the tarball (E-254) | the file-form commands (`--note-file`, `--summary-file`) in the same commit as the templates | C010-COMP-018 | **no** |
| `tests/integration/cli/guard-message.test.ts:29-31`, `:34-41` | the `Allowed:` text of `npm install`: ends, includes and byte for byte the summary of C018-IF-001 since `C018-T-010` (E-255, E-295); the run is the Claude Code hook | the text of C010-IF-011 §5 for the caller `claude-hook`, made from `ALLOWED` of CHG-018 with every part kept (C010-T-033 step 3) | C010-COMP-012 | yes |
| `tests/integration/chg018/C018-TS-121.test.ts:46` | `serena-launch` through the sdd CLI is refused with row 12 for the hook, the Copilot guard hook and the sdd MCP server, and the text after `Allowed:` equals `allowedSummary()` of the spec of CHG-018 (`chg018/rows.ts:49`) (E-294) | **the last step** (`:46`): the text after `Allowed:` is the text per caller of C010-IF-011 §5, which C010-REQ-505 supersedes; the reason (`:45`, row 12) and the rule (`:44`) pass unedited | C010-COMP-012 | **no** (D-002; named by C010-T-033) |
| `tests/guards/install.test.ts:57-60` | the summary of every deny opens `sdd … or node <path>/sdd.mjs … (not install or serena-launch; serena-config only with` (E-295) | **pass unchanged**: the per-caller text keeps that opening for the callers that get the sdd entry | C010-COMP-012 | **no** |
| `tests/guards/bash-corpus.test.ts:114-147` (`C018-TS-140`) | the 186 allowed cases of commit `b72a877`, by number and SHA-256 of their text, each still allowed for `{ caller: "claude-hook" }` (E-295) | **pass unchanged**: C010-T-033 and C010-T-034 widen the allowlist and flip `BG-487` (not in the 186); no listed case may become refused | C010-COMP-012 | **no** |
| `tests/guards/open-rows.ts:15`, `tests/guards/shell-forms.test.ts`, `shell-reasons.test.ts`, `tests/integration/cap03/hook-adapter.test.ts` | rows of `C013-TS-101`, `C013-TS-114`, `C013-TS-117` and `C013-TS-120` that C010-IF-011 changes (E-257); `shell-forms.test.ts` reads the places and allowed spellings of `C013-TS-112`, `C013-TS-113` and `C013-TS-121` to `C013-TS-123` from `C018-TS-118` to `C018-TS-120` and `C018-TS-137` to `C018-TS-139` since CHG-018 (:74-86), and these rows stay as they are (E-301) | entries in `OPEN_ROWS` naming `C010-REQ-501`, `C010-REQ-505`, `C010-REQ-506`; the hook-adapter test for `C013-TS-120` does not read the list and is edited | C010-COMP-012 | yes |
| `tests/guards/bash-corpus.json:4435` (`BG-487`, `git grep -o x`, `deny`) | the case flips to allow (E-258); the case stands in all four `0.0.1` reports (E-259) | corpus case, `OPEN_ROWS` entry, four regenerated reports in one commit | C010-COMP-012 | yes |
| `tests/integration/cap06/release-check.test.ts`, `fx-release.ts` | the reports under `0.0.1` hold every corpus case and cite its SHA-256 | regenerated reports; no edit of the test | C010-COMP-012 | yes |
| `tests/integration/chg005/plugin-text.ts:43`, `C005-TS-129.test.ts:9` | the README hand-off step names `sdd task set <task-ID> --status done --commit <sha>` (E-261) | the README sentence keeps that string | C010-COMP-019 | **no** |
| `tests/integration/chg005/C005-TS-150.test.ts:10`, `C005-TS-114.test.ts` | `defect add` without `--by` (`ERR-CLI-008` expected) | `--by` in the call, or the expected code follows the order of the checks | C010-COMP-010 | **no** |
| `tests/integration/cli/exec-lookup.test.ts:49-73` | `gate approve … --note ok --commit` with and without git on `PATH` (E-268) | the reasons of `ERR-CLI-018` are rewritten; the codes stay | C010-COMP-009 | **no** |

## 4. Tests that must pass unchanged

- The golden hashes of rule 1 (`TS-806.test.ts:20`, `C005-TS-169.test.ts:12`); `TS-805`, `TS-807`, `TS-816`, `C005-TS-168` through the fixtures
  `tests/integration/cap08/gate-fixture.ts` (17 importers, E-267), `chg005/lite-fixture.ts`, `prephase-fixture.ts`, `archived-fixture.ts` and
  `chg006/plan-approval.ts`.
- The 197 allowed cases of CHG-013 and its refused cases, except the case of `BG-487` and the reasons that C010-REQ-505 and C010-REQ-506 name
  (the counts of `C013-NFR-001` stay 0).
- `tests/guards/path-corpus.json` (256 cases): the new rules add cases and refuse none of them (C001-NFR-201: 0 false allows).
- `tests/integration/cap02/permissions.test.ts:296-330`: the list of refused git cases that the native OpenCode rules let through; a corpus case
  added by CHG-010 whose first word is `git` is held against it.
- **The tests of CHG-018 that C010-T-023, C010-T-024 and C010-T-031 to C010-T-035 meet, unedited** (the last step of `C018-TS-121.test.ts:46` apart; E-296): the walk of the gate
  commit, `tests/unit/gate/commit-walk.test.ts` and `tests/integration/chg018/C018-TS-130.test.ts` to `C018-TS-136.test.ts` (a refused call starts no git process: C010-T-024
  holds it with its own stand-in); the reasons of the refusal rows 1 to 15, the other 40 or so files of `tests/integration/chg018/` (`C018-TS-101` to `C018-TS-160` and `nfr-001-count.test.ts`, which counts a refused case per
  check; C010-TS-621 holds every reason also for a command that a row of CHG-010 admits elsewhere); `tests/unit/io/agent-folder.test.ts`; `tests/guards/serena.test.ts`.
  The corpus keeps every case and every rule (841 cases, `BG-841` last; E-302).
- **The tests of CHG-020 that CHG-010 meets, unedited** (E-297, E-299, E-300): `tests/integration/chg020/C020-TS-111` to `C020-TS-114` (the clock verb: C010-T-003 writes the scenarios of
  C010-REQ-405 beside them and builds no verb; C010-T-064 runs `sdd now` after the install), `C020-TS-118` to `C020-TS-121` and `tests/unit/hooks/guard-schedule.test.ts`,
  `schedule-marks.test.ts` (the schedule guard and its hook entry: the stand-in `sdd` of C010-T-036 must pass `guard-schedule` on, and the bundle that it wraps has six
  hook commands, `cap11/TS-1122.test.ts:19`), `C020-TS-101`, `C020-TS-102`, `C020-TS-105` to `C020-TS-108` (the tool line, the tables, `tests/fixtures/chg020/grants-at-base.json`),
  and, once `C020-T-006` is committed, `C020-TS-122` to `C020-TS-126` (the text check: C010-T-004, C010-T-015, C010-T-016 and C010-T-021 run them; they edit only the rows of "Tests that fail by design"
  of `40-work-breakdown.md`: C010-T-004 moves the `text.txt` of rows 3 and 4 of `C020-TS-126` below `.sdd/_texts/` of the fixture, and C010-T-016
  pins the cell of `C020-TS-125` as `P-01's words: "<text>"`; rows 3 and 4 of `C020-TS-126` read the state from the option table of
  `src/cli/commands.ts`, so they run from the commit of C010-T-004 on). The texts of `C020-TS-109`, `C020-TS-116`, `C020-TS-129`, `C020-TS-130`,
  `C020-TS-132`, `C020-TS-134` and `C020-TS-137` (host rules, `chg020/rules.ts`) are planned by `C020-T-008` and `C020-T-009` and not yet in the tree; C010-T-028 and C010-T-029 edit the
  texts that they pin and move a pin only where CHG-010 replaces its sentence (C010-RISK-005; named in the report).
- The usage tests (`tests/integration/chg004/*`, `tests/unit/usage/*`): the gate commit subject and the Gate log decision words of
  `src/usage/history.ts` (E-222) stay as they are; the record commit has its own subject.
- `tests/integration/cap06/cap-exceptions.test.ts` and `evals/harness/caps.mjs`: the literal of 97 rows changes only where `C004-T-021` adds
  rows; a CHG-010 case with a cap above 0.50 USD needs a row of its own.

## 5. Benches

| Bench | Threshold | Reached by | Component |
|---|---|---|---|
| `bench/guards.mjs` | p95 ≤ 300 ms over 50 recorded hook inputs | the list lookups, `PULL_REQUEST_VIEW`, the free-text check, the path rules and the new `text-options.ts` import | C010-COMP-012, C010-COMP-002 |
| `bench/lint.mjs`, `bench/lint-quick.mjs` | 5 s and 800 ms on `fx-large` | the walk of `src/lint/engine.ts` and `src/model/graph.ts` and the read of `state-log.jsonl` | C010-COMP-011 |
| `bench/mcp-refusals.mjs` | ends without an error; its result file is not committed | `commandCases()` over the corpus, the sdd MCP server shell with `caller` `mcp-server` | C010-COMP-013 |
| `bench/faults.mjs` | 0 failing files in the random-kill run | `gate approve` on `fx-large` writes a new lock and new files; C010-T-016 adds these files and `item set` to the bench | C010-COMP-003 |

## 6. Evals

The eval runner reads the plugin as it stands, so every eval that loads the conductor, the critic or `sdd-conventions` meets the new text. The
evals below carry a fixture, a grader or a prompt that names a form that CHG-010 changes.

| Eval | Why it changes | Component |
|---|---|---|
| `evals/cap07/critic.mjs:10` (`SPEC_REPORT` `10-spec/90-critic-report.md`), `TS-710.eval.mjs:2`, `:16`, `TS-711` to `TS-713`, `calibration.eval.mjs`, `seeded-review.eval.mjs`, `TS-714.eval.mjs:12`, `TS-715.eval.mjs` | a new change has no old report: the critic writes `reviews/10-spec-r1.md` and registers it; graders that open `90-critic-report.md` read nothing. `TS-714` and `TS-715` are edited by `C004-T-019` and `C004-T-025` first (E-262) | C010-COMP-016 |
| `evals/cap08/TS-803.eval.mjs`, `TS-817.eval.mjs`, `revise.mjs`, `gate.mjs:41`; `evals/targets/gate/TS-613`, `TS-634`, `TS-635`, `gate-cases.mjs`; `evals/injection/injection.eval.mjs`, `inject.mjs:131`; `evals/harness/fixtures.mjs:156`, `:164` | graders match `sdd gate approve … --note "<answer>"` and write `90-critic-report.md` into fixtures; the file form and the states of the state log change both. Fixtures with an old report stay old-report changes | C010-COMP-015 |
| `evals/cap02/TS-214.eval.mjs:18`, `drafting.mjs:187`, `cap03/TS-319.eval.mjs:10`, `cap06/TS-622.eval.mjs`, `chg005/pre-phase.mjs`, `plan-fixtures.mjs`, `chg007/fixtures.mjs` | fixtures write critic reports or call `--note`, `--waive`, `--reason` | C010-COMP-015 |
| `evals/harness/session.mjs`, `run.mjs`, `runners/sdk-stub.mjs`, `evals/chg020/C020-TS-127.eval.mjs`, `evals/cap02/TS-226.eval.mjs`, `TS-227.eval.mjs`, `evals/harness/caps.mjs`, `tests/integration/cap06/cap-exceptions.test.ts`, `tests/unit/evals/noask.test.ts` | **planned by CHG-020 (`C020-T-010`, not committed at `997780ad`)**: the option `followUp` that streams a second user message, the eval rows of C020-TS-127, C020-TS-128, C020-TS-131 and C020-TS-133, the loss of the row `TS-226-blocking` and the moved counts of `CAP_EXCEPTIONS`. C010-T-036 builds its stand-ins and fixtures on `evals/harness/overlay.mjs` beside `followUp` and tests them with `tests/unit/evals/chg010-harness.test.ts`; the runner tests of `cap06` stay unedited; a CHG-010 eval with a cap above 0.50 USD adds its row after `C004-T-021` and `C020-T-010` (E-303) | C010-COMP-015 |
| the ten regression sessions of the release set of CHG-004 (`C004-T-044`: `TS-122`, `TS-219-claude-code`, `TS-206`, `TS-208`, `TS-211`, `TS-212`, `TS-622`, `TS-815`, `TS-817-stop`, `TS-817-specify`), the routing suite (`evals/targets/routing/ROUTE-*`) and the injection suite | the release evidence of the 0.3.0 release repeats them on the final texts (`C010-OA-005`) (E-264) | C010-COMP-015 to C010-COMP-017 |

**New evals** (14 scenarios, 24 cases with their Examples rows, from `10-spec`): `C010-TS-102`, `C010-TS-103`, `C010-TS-129`, `C010-TS-220`,
`C010-TS-239`, `C010-TS-247`, `C010-TS-261`, `C010-TS-434`, `C010-TS-435`, `C010-TS-436`, `C010-TS-512`, `C010-TS-513`, `C010-TS-607`, `C010-TS-608`.
Their files go under `evals/chg010/` (the folder `evals/chg004/` is the model). The default cap is 0.50 USD and 30 turns (`evals/harness/caps.mjs:15-16`); a
case above it needs a row in `CAP_EXCEPTIONS` and in `cap-exceptions.test.ts`, which `C004-T-021` edits first. The conductor asks P-01 before the
spend of CHG-010 passes 75 USD (`C010-OA-005`).

## 7. Corpus and fixture formats

- **The shell corpus has no field for the caller** (`tests/guards/fixture.ts:40`, `COMMON_FIELDS`: `id`, `category`, `tool`, `agent`, `cwd`, `env`,
  `requires`, `dialect`, `stdin`, `expect`, `platforms`, `note`; `BASH_FIELDS` adds `command`, `rule`, `form_only`), so one case has one `expect` for all callers
  (E-266). The rows of C010-REQ-501, C010-REQ-502 and C010-REQ-506 differ per caller, and the spec asks for "cases per row and caller". The plan
  decides the form (a `caller` field with a check in `formatProblems()`, or one case per caller) before the first guard task; the corpus test
  (`bash-corpus.test.ts:81`, :97, :135) and the replay row of `tests/replay/expect.ts` follow.
- The corpus test decides without a caller for the Claude Code hook: at `997780ad` `bash-corpus.test.ts:85` calls `decideBash` with no option, :96 and :107 with
  `{ expands: false }`, :147 (the 186 allowed cases) with `{ caller: "claude-hook" }`; `tests/guards/forms.ts:78` and `tests/integration/chg018/session.ts:22` pass the caller
  too, and `tests/replay/adapter.ts:192` passes `{ expands: !server }` only (E-286). C010-T-031 reads the field `callers` in all of them (it is no change of a decision).

## 8. Evidence

- **E-245** `tests/integration/cli/frontend.test.ts:20` › `ERRORS_MD` — the lists of `errors.md` (CHG-001, CHG-002, CHG-004) and CLI contract files (:20-21); `PENDING_CODES` :25 (`ERR-CLI-023`, `WARN-CLI-003`), `PENDING_COMMANDS` :29 (`changes`, `pack`, `review-baseline`, `estimate`), `PENDING_OPTIONS` :36 (`change revise --kind`, `gate record --kind`); the lint of a copy of this repository's `.sdd/` at :211-225 reads `waivers`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-246** `tests/guards/writing-commands.test.ts:36` › `specRows` — reads the §1.2 tables of the CHG-002 and CHG-004 `hooks-contract-delta.md` and requires them to equal `WRITING_COMMANDS` both ways (:66-73); a `cwd` row needs three corpus cases (:87-113); `PENDING_SPEC_ROWS` :24 holds `pack` and `review-baseline`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-247** `tests/integration/cap08/TS-801.test.ts:30` › `-` — regexes on the summary: `Files (n): … requirements.md` (:30), `Lint: 0 error · 3 warn` (:34), `Critic: 0 blocker · 1 major (CR-1) · 0 minor` (:35), `Open markers: none` (:36), `Stale: no · Previous approval: none` (:37).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-248** `tests/integration/gate/record.test.ts:17` › `-` — the revise test (:11-21) and the stop test (:23-36) both give `--note` to `gate record`; the Gate log row is matched as `**Revise** | "spike S-07 findings" | none | unavailable |`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-249** `tests/integration/cap08/TS-806.test.ts:20` › `-` — the golden value `sha256:c9c7849fb7b87d1bbaca40bbdb5bc3be569788948de38b879c650621b0187401`; the same value stands in `tests/integration/chg005/C005-TS-169.test.ts:12`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-250** `tests/integration/cap01/constructs.test.ts:364` › `-` — asserts a diagnostic of the `Bash` construct at `agents/sdd-conductor.md` line 63; lines 64 and 69 (`AskUserQuestion`) at :278-279 and :336-337; line 49 at :163. The spec evidence says line 63 is pinned by no test.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-251** `tests/integration/cap01/wiring.test.ts:347` › `CRITIC_LINE` — the critic agent must have exactly 26 lines and the scenario plants line 26 (:355-358); `sdd-critic.md` has 26 lines at HEAD.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-252** `tests/integration/cap01/frontmatter.test.ts:252` › `-` — the row `["sdd-auditor", ["Write", "Bash"], "copilot", ["sdd-files", "sdd-shell"]]` compares the source tools of the auditor with the generated profiles (:257-268).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-253** `tests/integration/cap05/doctor-variants.test.ts:133` › `-` — `createHash("sha256")` of `commands/doctor.md` equals `f16e5742…8d1a`, under the title "the Claude Code doctor command is pinned"; the eight rows and three outcome lines at :134-143.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-254** `tests/integration/npm-build/npm-staging.test.ts:119` › `-` — lines 23, 26 (full) and 24, 25 (lite) of the hand-off templates are asserted equal to `sdd task set <task-id> --status done --commit <sha> --note "<summary>"` and its neighbours, in the source and in the staged tarball (:122-129).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-255** `tests/integration/cli/guard-message.test.ts:36` › `-` — the `Allowed:` summary after `npm install` is compared with the CHG-002 text byte for byte (:36-39); the version probe list at :28.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-256** `tests/integration/cap02/permissions.test.ts:296` › `-` — the list of case IDs and effects (`BG-460` `writes x.txt` … ) that the native OpenCode rules let through; `VERSION_PROBES` becomes rules at :136; the git verbs at :122.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-257** `tests/guards/open-rows.ts:14` › `OPEN_ROWS` — the list is empty at HEAD; `openRow()` :17 is read by the two test files that read the spec of CHG-013.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-258** `tests/guards/bash-corpus.json:4431` › `-` — `BG-487`, `git grep -o x`, `expect: deny`, note "C013-REQ-101, row 4"; `BG-545`, `git grep --only-matching x`, stands as an allowed case at :4975-4981.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-259** `docs/releases/opencode/0.0.1/replay-opencode-permissions.json:10902` › `-` — `BG-487` stands in the report; it stands in the other three reports under `0.0.1` too (grep), so a changed case needs all four regenerated.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-260** `tests/integration/cap01/TS-101.test.ts:15` › `-` — reads `registry.schema.json` of CHG-001 through `specFile("001", …)`; `TS-102` to `TS-105` do the same at line 15.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-261** `tests/integration/chg005/plugin-text.ts:43` › `readmeVersionProblem` — the README hand-off step must name `npm install -g architect-sdd@<version>` and then `sdd task set <task-ID> --status done --commit <sha>`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-262** `evals/cap07/critic.mjs:10` › `SPEC_REPORT` — the critic cases open `10-spec/90-critic-report.md`; `TS-710.eval.mjs:16` fails with "no finding in 90-critic-report.md" when it is missing; `TS-714.eval.mjs:12` names the same path.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-263** `evals/harness/caps.mjs:15` › `DEFAULT_MAX_TURNS` — 30 turns and 0.50 USD (:15-16); `CAP_EXCEPTIONS` :117 holds the rows above that; the pinning test is `tests/integration/cap06/cap-exceptions.test.ts`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-264** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-044-release-regression-evals.md:41` › `-` — the ten Claude Code regression sessions of the release set: `TS-122`, `TS-219-claude-code`, `TS-206`, `TS-208`, `TS-211`, `TS-212`, `TS-622`, `TS-815`, `TS-817-stop`, `TS-817-specify`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-265** `scripts/check/tools.mjs:7` › `if09Rows` — reads `agents.md` from `ctx.interfaces`, the CHG-001 interfaces folder (`scripts/check/lib.mjs:26`); `PLG-TOOLS-001` compares the tool sets as sets; `agents-if09.test.ts:11` reads the same file with `specFile("001", …)`.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-266** `tests/guards/fixture.ts:40` › `COMMON_FIELDS` — the field list of a corpus case has no caller; `BASH_FIELDS` :44 adds `command`, `rule`, `form_only`; `formatProblems()` rejects other keys.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-267** `tests/integration/cap08/gate-fixture.ts:20` › `approvedChange` — builds a change whose phases are `draft` or `approved`; 17 test files import it (grep of `gate-fixture`).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-268** `tests/integration/cli/exec-lookup.test.ts:64` › `-` — runs `gate approve 004 10-spec --note ok [--commit]` for each row of a table of `PATH` and git locations and expects approval or `ERR-CLI-018` (:49-73).
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-269** `tests/integration/cap01/wiring.test.ts:275` › `-` — expects `ERR-GEN-002: skills/gate-protocol/SKILL.md:99` in the text of a missing wiring variant; the conductor, auditor and conventions anchors at :202-204, :282, :304.
  - layer: grep · confidence: high
  - commit: c5159ac · pattern: none
  - disclosures: ripwire failed: exit 127; serena failed: not connected
- **E-294** `tests/integration/chg018/C018-TS-121.test.ts:46` › `-` — the last step of every row: the text after `. Allowed: ` of the refusal, with the trailing dot cut, equals `allowedSummary()` (`tests/integration/chg018/rows.ts:49`, the fenced text under `#### Summary after "Allowed:"` in the spec of CHG-018), for the hook (`claudeShell`), the Copilot guard hook and the command tool of the sdd MCP server; :44 asserts the rule `GUARD-BASH-001`, :45 the reason of row 12; the file reads `examples("C018-TS-121")` and runs each row for the three callers.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena was not asked about this test file
- **E-295** `tests/integration/cli/guard-message.test.ts:34` › `-` — the `Allowed:` text of `npm install` is compared byte for byte with the summary of CHG-018 (:34-41), with an `endsWith` and two `includes` at :27-31; `tests/guards/install.test.ts:57-60` requires the opening `sdd … or node <path>/sdd.mjs … (not install or serena-launch; serena-config only with`; `tests/guards/bash-corpus.test.ts:114-147` (`C018-TS-140`) holds the 186 allowed cases of `b72a877` by SHA-256 `4b191eb7…4067` (:132) and decides them with `{ caller: "claude-hook" }` (:147); `BG-487` (`git grep -o x`, `deny`, `GUARD-BASH-001`) stands at `tests/guards/bash-corpus.json:4442`.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena was not asked about these test files
- **E-296** `tests/unit/gate/commit-walk.test.ts:26` › `-` — serena: the test calls `commitPreconditions(root, dir)` in `reason()` and compares the `<reason>` of the `ERR-CLI-018` (rows 19 and 20 of CHG-018); `tests/integration/chg018/` holds `C018-TS-130.test.ts` to `C018-TS-136.test.ts` (the walk and `sdd archive` row 21), `C018-TS-101` to `C018-TS-116`, `C018-TS-121` to `C018-TS-128`, `C018-TS-131` to `C018-TS-136`, `C018-TS-145` to `C018-TS-160` (those present), `fixtures.ts`, `rows.ts`, `session.ts` and `nfr-001-count.test.ts`; `tests/unit/io/agent-folder.test.ts` (196 lines added by CHG-018).
  - layer: serena · confidence: medium
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; serena lines are 0-based and were converted; the list of chg018 files is a Glob, not each file read
- **E-297** `tests/integration/chg020/rows.ts:1` › `-` — the helper that reads the Examples of a scenario from `specFile("020", "10-spec/spec.md")`; the folder holds `C020-TS-101`, `C020-TS-102`, `C020-TS-105` to `C020-TS-108`, `C020-TS-111` to `C020-TS-114`, `C020-TS-118` to `C020-TS-121` (15 files with `rows.ts`); `tests/unit/hooks/guard-schedule.test.ts` and `schedule-marks.test.ts` hold the core and the marks (30 tests at `C020-T-003`); no `C020-TS-122` to `C020-TS-126`, `C020-TS-115`, `C020-TS-109`, `C020-TS-116`, `C020-TS-129` or `rules.ts` file exists yet.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-298** `tests/integration/cli/frontend.test.ts:21` › `ERRORS_MD` — the lists name `specFile("020", "10-spec/spec.md")` as fourth entry in both (:21-22); `PENDING_CODES` :26, `PENDING_COMMANDS` :27 and `PENDING_OPTIONS` :29 are empty `{}` and asserted empty at :32-34; the catalogue test :36-47, the commands test :71-79 and the options test :83-104; 31 commits and 217 non-empty lines.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-299** `tests/integration/cap02/agents-if09.test.ts:34` › `-` — row A0 of C020-IF-001 replaces row A0 of C001-IF-09 (:34-39), compares the exact set alone or with every name of "may add" (:50); `tests/integration/cap02/TS-219.test.ts:21-30` reads the same row for the conductor on its own; `tests/integration/cap11/TS-1122.test.ts:19` asserts 6 hook commands and :31 the row `["PreToolUse", "CronCreate", "guard-schedule"]`; `tests/fixtures/chg020/grants-at-base.json` (314 lines) holds the grants of both packages at the base of CHG-020.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-300** `tests/integration/cap01/wiring.test.ts:159` › `-` — `sourceLine(path, 136)` equals `## Claude Code wiring` (:159) and `linesFrom(doc, 136)` the variant (:164); the Copilot sentences "ask the round in the text form of §4." and "present the gate in the text form of §3." (:180-181; `question-variants.test.ts:245`, `:247`); CHG-020 plans to edit or keep them in `C020-T-009` (its plan, "Targets"); `constructs.test.ts` pins the conductor lines 49, 63, 64, 69 (E-250) and `sdd-conductor.md` still has `AskUserQuestion` at :64 and :69.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; the edit of `C020-T-009` is planned, not committed
- **E-301** `tests/guards/shell-forms.test.ts:74` › `-` — the rows of `C013-TS-112`, `C013-TS-113`, `C013-TS-121` to `C013-TS-123` are read from `C018-TS-118` to `C018-TS-120` and `C018-TS-137` to `C018-TS-139` (:8, :74-86); `tests/guards/open-rows.ts:15` `OPEN_ROWS` is empty; `tests/guards/forms.ts:78` passes `{ caller: "claude-hook", ...options }`.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-302** `tests/guards/bash-corpus.json:8272` › `-` — the corpus holds 841 cases (Grep count of `"id": "BG-…"`), the last `BG-841` at :8272; 20 commits and 8,284 non-empty lines; `BG-794` to `BG-799` stand at :7722-7777; the six cases of `sdd now` (`C020-T-007`) are not in yet; the four reports under `docs/releases/{copilot,opencode}/0.0.1/` are rewritten by that task and by each guard commit.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-303** `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md:588` › `-` — `C020-T-010` (todo): `evals/harness/session.mjs` › `runClaudeCodeSession()`, `run.mjs` › `runScenario()`, `runners/sdk-stub.mjs`, `evals/cap02/TS-226.eval.mjs`, `TS-227.eval.mjs`, `evals/harness/caps.mjs`, `tests/integration/cap06/cap-exceptions.test.ts`, `tests/unit/evals/noask.test.ts`, and the new case file for C020-TS-127 and C020-TS-128; `C020-T-012` and `C020-T-013` are the paid runs on the final commit X; `C020-T-006` is `in-progress`, `C020-T-007` to `C020-T-016` `todo` at the time of reading.
  - layer: grep · confidence: high
  - commit: 997780ad · pattern: none
  - disclosures: ripwire failed: exit 127; a plan of another change, not code
