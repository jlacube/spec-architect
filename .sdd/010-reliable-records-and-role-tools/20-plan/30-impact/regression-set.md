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
commands to run per area. It continues the numbering at E-245 (blast radius E-201 to E-244).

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
| Aggregate gate | `npm run check` | typecheck, plugin validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage (85 % lines, 75 % branches over `src/`; skipped on Node 20) |
| Benches | `node bench/guards.mjs`, `node bench/lint.mjs`, `node bench/lint-quick.mjs`, `node bench/mcp-refusals.mjs`, `node bench/faults.mjs` | `C010-DOD-018` names the first three; the thresholds are 300 ms (guards, p95 over 50 hook inputs), 5 s and 800 ms (lint, quick lint on `fx-large`) |
| Paid evals | `npm run eval` per case file, with the caps of section 6 | never per task except where the plan says |

## 3. Tests that fail by design

Each one reads a text, a table, a count or a line that the change edits. The edit is part of the task that changes the thing. "§9.3" marks
the rows that architecture §9.3 names; the others were found in this step and are missing from it.

| Test | What it holds | What it needs | Component | In §9.3 |
|---|---|---|---|---|
| `tests/integration/cli/frontend.test.ts:20-21`, `:25-39`, `:41-60`, `:74-84`, `:86-109` | lists of the `errors.md` and CLI contract files of CHG-001, CHG-002 and CHG-004; `PENDING_CODES`, `PENDING_COMMANDS`, `PENDING_OPTIONS`; catalogue equal to the rows both ways (E-245) | list `specFile("010", …)` for `errors.md` and `sdd-cli-delta.md`; the fourteen new codes (`ERR-CLI-024` to `ERR-CLI-036`, `WARN-CLI-005`) and the seven new commands start in the `PENDING_*` maps and leave them with their tasks; take message and fix from §3 of the CHG-010 `errors.md` for `ERR-CLI-012` and `ERR-CLI-018`; read the second synopsis block | C010-COMP-001 | yes |
| `tests/guards/writing-commands.test.ts:22-27`, `:36-40`, `:87-113` | `PENDING_*` maps; the §1.2 tables of CHG-002 and CHG-004; three corpus cases per `cwd` row (E-246) | add the table of `hooks-contract-delta.md` of CHG-010 (six names: `review register`, `item set`, `decision add`, `defect update`, `gate constitution`, `commit`; `now` has none); 18 corpus cases | C010-COMP-001, C010-COMP-012 | yes |
| `tests/integration/cap08/TS-801.test.ts:30`, `:35` | the summary lines `Files (n): <list>` and `Critic: 0 blocker · 1 major (CR-1) · 0 minor` (E-247) | the lines of C010-IF-006 §4; lines `Open markers`, `Stale`, `Lint`, `IDs` stay, and `Coverage` gets a label of its own for each `TR-05` | C010-COMP-006 | yes |
| `tests/integration/cap08/TS-808.test.ts:9`, `TS-810.test.ts:11`, `TS-805.test.ts:48` | waiving an ID alone; waivers in `change.md` and `registry.json`; approval needs a note | item `TR-03:<ID>`; waivers in the state log; `--note` as P-01's words | C010-COMP-006 | yes |
| `tests/integration/cap08/TS-814.test.ts:13-30` | the Revise row text of `change revise` | two labelled texts in the words cell | C010-COMP-006 | yes |
| `tests/integration/gate/record.test.ts:14`, `:17`, `:26` | both tests give `--note` to `gate record` on a phase whose gate is not open (E-248) | the phase goes to `in-review` first, or the text becomes `--reason`; the row text `**Revise** \| "spike S-07 findings"` changes with `C004-T-014` first | C010-COMP-006 | yes |
| `tests/integration/cap08/TS-819.test.ts:29` | a staged `README.md` refuses the gate commit | only staged content of a file that the commit takes refuses | C010-COMP-009 | yes |
| `tests/integration/cap08/TS-806.test.ts:20`, `tests/integration/chg005/C005-TS-169.test.ts:12` | golden `sha256:c9c7849f…` (E-249) | **pass unchanged**: rule 1 stays for stored hashes without a number | C010-COMP-007 | yes |
| `tests/integration/cap07/TS-716.test.ts:20` | exact rows of `85-open-items.md` | the column `Since` | C010-COMP-011 | yes |
| `tests/integration/cap01/TS-101.test.ts:15` to `TS-105.test.ts:15` | registry schema read from the archived CHG-001 (E-260) | read the defect delta `registry-defect.schema.json` of CHG-010 beside it | C010-COMP-010 | yes |
| `tests/integration/cap01/constructs.test.ts:163`, `:183`, `:278-279`, `:336-337`, `:364` | conductor lines 49, 64, 69; auditor line 13; a `Bash` diagnostic at conductor line 63 (E-250) | text above these lines keeps their numbers, or the constants move with the text and the anchors of both `targets/*.json` | C010-COMP-015 | partly: line 63 is not named |
| `tests/integration/cap01/wiring.test.ts:202-204`, `:275`, `:282`, `:304`, `:347-358` | CLI anchors on conductor line 19, auditor line 13, conventions line 13 and lines 16-18; gate-protocol line 99; the critic has exactly 26 lines (E-251, E-269) | same as above; the critic text of C010-COMP-016 must fit 26 lines, or the revised scenario of `C002-TS-673` and `CRITIC_LINE` change | C010-COMP-015 to C010-COMP-017 | yes |
| `tests/integration/cap02/agents-if09.test.ts:11` and `scripts/check/tools.mjs:7` | tool lists equal the rows of the archived CHG-001 agents table (E-265) | read the delta table of `agents-delta.md` after it | C010-COMP-017 | yes |
| `tests/integration/cap01/frontmatter.test.ts:252` | the auditor `Write, Bash` gets the Copilot server profiles `sdd-files` and `sdd-shell` (E-252) | tools `Bash, Read`: row becomes `["Bash"]` and profile `sdd-shell` only | C010-COMP-017 | **no** |
| `tests/integration/cap05/doctor-variants.test.ts:133` | SHA-256 of `commands/doctor.md` and its eight rows, three outcome lines (E-253) | the new hash, with the rows and outcome lines unchanged | C010-COMP-019 | **no** |
| `tests/integration/npm-build/npm-staging.test.ts:116-129` | lines 23 to 26 of both hand-off templates, byte for byte, in the source and the tarball (E-254) | the file-form commands (`--note-file`, `--summary-file`) in the same commit as the templates | C010-COMP-018 | **no** |
| `tests/integration/cli/guard-message.test.ts:33-40` | the `Allowed:` text of `npm install`, byte for byte (E-255) | the text of C010-IF-011 §5 for a caller that is not given | C010-COMP-012 | yes |
| `tests/guards/open-rows.ts:14`, `tests/guards/shell-forms.test.ts`, `shell-reasons.test.ts`, `tests/integration/cap03/hook-adapter.test.ts` | rows of `C013-TS-101`, `C013-TS-114`, `C013-TS-117` and `C013-TS-120` that C010-IF-011 changes (E-257) | entries in `OPEN_ROWS` naming `C010-REQ-501`, `C010-REQ-505`, `C010-REQ-506`; the hook-adapter test for `C013-TS-120` does not read the list and is edited | C010-COMP-012 | yes |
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
- The corpus test decides without a caller for the Claude Code hook: `bash-corpus.test.ts:81` calls `decideBash` with no option, line 97 with
  `{ expands: false }`, line 135 with `{ caller: "claude-hook" }`.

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
