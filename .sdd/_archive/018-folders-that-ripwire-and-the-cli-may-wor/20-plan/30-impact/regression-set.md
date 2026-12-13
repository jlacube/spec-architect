---
id: "C018-PLAN-REGRESSION"
artifact: plan/impact
change: "CHG-018"
phase: 20-plan
status: draft
---
# CHG-018 — Regression set

The existing tests, corpus and replay suites that read what C018-COMP-001 to C018-COMP-009 change (`blast-radius.md`), sorted by what a
task has to do with them: change them in the task that changes the code (R1, R2), check and probably change them (R3), or keep them green
(R4). R5 lists the suites that run them, R6 the tests that are new. Evidence continues at E-176 (shared by the three impact files).

## 1. Method and disclosures

- Commit `256cc5c`; the working tree holds uncommitted CHG-004 work (`C004-T-013`, `sdd pack`), named where it matters (E-147). ripwire is absent
  (`ripwire --version`: exit 127), so `--test-gate` gave no answer; Serena did not connect; no LSP tool. Each entry is layer grep, found
  by importing file, test name, test ID and the strings of the pinned texts, and read where it says "pins". **The set is by name and import, not by
  execution**: a test that reaches a guard only through the bundle (`runBundled`) is found by the string `"guard-bash"` or `"guard-path"` and
  by the corpus it loads. Dynamic reach (a test that builds a command from parts) was looked for with the corpus file names and found only in
  the replay scenarios, which are listed.
- The tests named in the spec evidence are marked **S** (spec: `../../10-spec/evidence/spec-evidence.md`, `../../10-spec/spec.md` "What the plan
  must know", `../../10-spec/dod.md` C018-DOD-006); **N** marks a pin found in this step that the spec does not name. Test IDs of other changes
  stand in backticks.
- **Every entry carries** `ripwire failed: exit 127; serena failed to connect`.

## 2. Counts re-checked since the spec evidence

The spec read `be27acb`. Between it and HEAD, `efa261e` added `sdd review-baseline` and `sdd changes` with three corpus cases; the working tree
holds three more (`sdd pack`).

| Fact | In the spec | At HEAD `256cc5c` | Working tree | Effect on the plan |
|---|---|---|---|---|
| Cases of `tests/guards/bash-corpus.json` | 787, last `BG-787` (E-68) | 790, last `BG-790` | 793, last `BG-793` | next free id `BG-791` at HEAD, `BG-794` in the working tree; no count is pinned in a test (`\b(787|790|793)\b` finds none in `tests/`); the replay reports state it (E-166, E-171) |
| Cases of `tests/guards/path-corpus.json` | 256 | 256 | 256 | none; C018-DOD-004 asks at least 12 more, so 268 or more (E-199) |
| Cases that `ALLOWED_AT_B72A877` lists | 197 | 197 | 197 | 11 leave: `BG-360` and ten `serena-launch` cases, so 186 stay (E-176) |
| Commands that name `serena-launch` | 12 allowed (E-111) | 16, of which 12 allowed | 16 | the same 12 flip; the new corpus cases of C018-REQ-110 add to the 16 only where no flipped case gives the four forms (E-170) |
| Commands with `--cwd` naming an agent folder | 1 (`BG-360`) | 1 | 1 | none (E-168) |
| Rows of `WRITING_COMMANDS` | not stated | 25 | 26 | `serena-launch` is the 21st row at HEAD; `pack` joins in the working tree, and `PENDING_SPEC_ROWS` of `tests/guards/writing-commands.test.ts` is empty there (E-141, E-192) |
| Places of the `place` column counted in `shell-forms.test.ts` | 86 | 86 | 86 | C018-REQ-104 adds places; the number grows by the new `C018-TS-118` rows (E-185) |
| Cases with a `cwd` field | one, `null` | one | one | cases of C018-REQ-102 are the first with a session folder (E-169) |
| Cases that start with `ripwire` or `ast-grep` | not stated | 118 (82 and 36) | 118 | the population that C018-REQ-103 reads; 79 cases carry the category `ripwire` (E-170, E-200) |

## 3. R1 — Pins that the spec names, changed in the task that changes the code

| # | Test or file | What it pins (lines) | Change | Component | Evidence |
|---|---|---|---|---|---|
| R1-01 **S** | `tests/guards/bash-corpus.test.ts` | the list `ALLOWED_AT_B72A877` (106-120), its size 197 (126) and `ALLOWED_SHA256` (121, 129) | remove 360, 381, 382, 384, 386, 387, 389, 391, 392, 404, 414; size 186; compute the digest again over the 186 texts; the title and the comment at 103 say "197" | C018-COMP-009 | E-176 |
| R1-02 **S** | same file, `inRepository()` (51-69) | the fixture holds `.sdd/`, `.git/`, `link-out`, `-link`; no `src` | add `src/` and `src/a.ts` | C018-COMP-009 | E-177 |
| R1-03 **S** | `tests/guards/forms.ts` `guardFixture()` (34-53) | `.sdd/` and `.git/` only; used by `shell-forms.test.ts`, `shell-reasons.test.ts` | add the folders of the guard fixture of the spec ("Fixtures": `src/a.ts`, `lib/`, `app/[id]/`, the change folders, links) | C018-COMP-009 | E-178 |
| R1-04 **S** | `tests/integration/cap11/TS-1125.test.ts` | `mkdirSync(join(repo, ".sdd"))` only (13); the row `ripwire --test-gate src/a.ts` expects exit 0 (22) and `ripwire . --test-gate=src/checkout/payments.ts …` has the path word `.` | add `src` and `src/a.ts` to the temporary repository; reads the bundle, so the bundle is built first | C018-COMP-009 | E-179 |
| R1-05 **S** | `tests/replay/suite.ts` `buildReplayFixture()` (36-59) and the `fixture` of `tests/guards/path-corpus.json` (17-45) | the replay fixture is the path-corpus fixture plus `shell-outside` and two links; `src/app.ts` exists, `src/a.ts` does not | add `src/a.ts` to the path corpus `fixture.files`; changes the path-corpus SHA-256 in all four reports | C018-COMP-009 | E-180 |
| R1-06 **S** | `tests/guards/corpus-format.test.ts` (50, 51) | the `C002-TS-610` rows `sdd serena-launch --user-data -- start-mcp-server` and `sdd serena-launch {repo}/../fx-data -- start-mcp-server` expect `allow` | expect `deny`; the corpus holds a case with each exact command and the new decision (the test looks them up by command and decision); row 52 stays `deny` | C018-COMP-009 | E-181 |
| R1-07 **S** | `tests/integration/cap02/permissions.test.ts` (144, 148) | the allowed list holds `sdd serena-launch --user-data --read-only -- start-mcp-server --context ide` and `sdd serena-launch --user-data -- start-mcp-server`; each also asserted allowed by `guard()` | move both to the denied list (148) | C018-COMP-008 | E-182 |
| R1-08 **S** | `tests/guards/shell-forms.test.ts` (72-75, 83, 205-209, 225) | rows of `C013-TS-112`, `C013-TS-113`, `C013-TS-121` to `C013-TS-123` read from the archived spec; `wanted.length` is 86 | read the rows of `C018-TS-118` to `C018-TS-120` and `C018-TS-137` to `C018-TS-139` that replace them; count grows by the new places | C018-COMP-009 | E-185, E-186 |
| R1-09 **S** | `tests/guards/shell-reasons.test.ts` (175-196) | `C013-TS-117`: the text after `Allowed:` equals that of `npm install` | stays as it is (it compares the live text with the live text); reads the fixture of `forms.ts` | C018-COMP-009 | E-188 |
| R1-10 **S** | `tests/guards/serena.test.ts` (40-44) | the reason `sdd serena-launch with an argument the guard cannot resolve (--cwd)` and the summary prefix `(not install; serena-config and serena-launch only with --user-data or a data folder outside the repository; --cwd of` | row 12 of the refusal texts for the first; the new summary for the second | C018-COMP-002 | E-189 |
| R1-11 **S** | `tests/guards/install.test.ts` (59) | the summary prefix `Allowed: sdd … or node <path>/sdd.mjs … (not install; serena-config and serena-launch only with` | the new summary: `(not install or serena-launch; serena-config only with …` | C018-COMP-002 | E-190 |
| R1-12 **S** | `tests/integration/cli/guard-message.test.ts` (29, 30, 38) | the summary byte for byte (38), its end `head -n N, tail -n N, wc -l, sort, uniq only after |.\n` (29) and the part `, ripwire read verbs or the bounded default map, ast-grep run --pattern, ` (30) | all three change: the new summary has the ripwire and ast-grep parts with paths and ends with the sentence on the session folder (**N**: lines 29 and 30 are not named in the spec, only the file) | C018-COMP-002 | E-191 |
| R1-13 **S** | `tests/guards/writing-commands.test.ts` (39-61, 101-106, 134-138) | the table is compared with the archived tables (the `serena-launch` row is read as guard `serena`); every `deny` row needs a case without `--cwd` and one with `--cwd {repo}/../` and no case allowed; the summary suffix `; --cwd of a writing subcommand only with a folder inside the repository)` (135) | the `serena-launch` row becomes `deny`, so the test needs an override of that one row against C002-IF-008 and a `--cwd {repo}/../` corpus case for `serena-launch`; line 135 takes the new summary text (**N**: the override and line 135) | C018-COMP-002 | E-192 |

## 4. R2 — Tests that read the rows of a scenario that C018 replaces

C018 replaces `C013-TS-112` and `C013-TS-113` (by `C018-TS-118` to `C018-TS-120`), `C013-TS-121` to `C013-TS-126` (by `C018-TS-137` to `C018-TS-142`) and
`C002-TS-610`, `C002-TS-636` (by `C018-TS-143`, `C018-TS-144`). The archived C013 and C002 specs stay as they are, so each reader below reads the replaced rows
unless it is changed (C018-DOD-006, last clause).

| # | Reader | Scenario read | Evidence |
|---|---|---|---|
| R2-01 **S** | `tests/guards/shell-forms.test.ts` (72-75, 83, 205-209) | `C013-TS-112`, `C013-TS-113`, `C013-TS-121`, `C013-TS-122`, `C013-TS-123` | E-185, E-186 |
| R2-02 **N** | `tests/integration/mcp/shell.test.ts` (285-310) | `C013-TS-125` (18 rows, asserts that the server refuses nothing for a form alone) and `C013-TS-126` (4 rows) | E-187 |
| R2-03 **S** | `tests/guards/corpus-format.test.ts` (38-63) | `C002-TS-610` rows, as R1-06 | E-181 |
| R2-04 **S** | `tests/guards/writing-commands.test.ts` (84-110) | `C002-TS-636` (a case per writing row), as R1-13 | E-192 |
| R2-05 **N** | `tests/integration/cap03/hook-adapter.test.ts` (258-294) | reads `C013-TS-104`, `C013-TS-120`, `C013-TS-131`, `C013-TS-132` of the archived spec; none is replaced | E-187 |

R2-05 is listed so that nobody changes it: a reader of a scenario that stays keeps reading the archive.

## 5. R3 — Pins found in this step that the spec does not name (check, probably change)

| # | File | Pin | Why it breaks or may break | Evidence |
|---|---|---|---|---|
| R3-01 **N** | `tests/integration/mcp/shell.test.ts` (343, 386) | rows `sdd serena-launch "${CLAUDE_PLUGIN_DATA}" -- start-mcp-server` (env set) and `sdd serena-launch src -- start-mcp-server` (PowerShell) expect `GUARD-BASH-001` | rule number stays; the test checks the code, so it passes; the reason text changes and a test that names it must follow | E-187 |
| R3-02 **N** | `tests/fixtures/targets/opencode-native-permissions.json` (639-651), `opencode-sdd-mcp-server.json` (639-651), `opencode-gap-no-lsp.json` (636-648) and `plugins/architect/targets/opencode.json` (333-336) | the permission table, which `permissionTableDiagnostics()` compares with `bashRules()` and `editRules()` (ERR-GEN-004); `C002-TC-208` (`edit` equals `[*, deny]` and `[.sdd/*, allow]` for ten agents, permissions.test.ts:108); `C002-REQ-207` (the test at 115-156) | the order of rules changes (`sdd serena-launch *` moves up with the `deny` rows; the `--user-data` allow loses launch) and three `edit` deny rules follow `.sdd/*`; the four JSON files are regenerated, the two tests are changed | E-163, E-165, E-182, E-193 |
| R3-03 **N** | `tests/integration/cap02/permissions.test.ts` (389-396) | `GLOB_GAPS` needles `links resolved`, `redirection`, `trailing ;`, `pipe position`, `script form`, `--cwd`, `ripwire`, `PowerShell` | the new rows (C018-TS-111, C018-TS-117, C018-TS-129) add; none of the eight may be renamed away; the row of line 102 names `serena-launch` and the `--user-data` forms and its text changes | E-164, E-184 |
| R3-04 **N** | `tests/replay/expect.ts` (109-121) and `tests/unit/replay/expect.test.ts` (96-111) | rule 6: a `serena-config` or `serena-launch` command with the literal `${CLAUDE_PLUGIN_DATA}` expects `deny` on the sdd MCP server only; the test names ten ids (`BG-374`, `BG-379`, `BG-384`, `BG-389`, `BG-402` to `BG-407`) | after C018-REQ-105 `BG-384` and `BG-389` (`serena-launch`) are refused by every caller, so the rule is redundant for them; the test still holds (the expected value equals the corpus value); decide in the plan whether the regular expression keeps `serena-launch` | E-194 |
| R3-05 **N** | `tests/replay/expect.ts` (the rule table) and `tests/replay/adapters/sdd-mcp-server.ts` | a corpus case with a `cwd` in an agent folder (C018-NFR-001 (c), C018-REQ-102): the hook callers refuse it, the Copilot hook adapter passes the `cwd` (`copilot-hooks.ts:78`), the sdd MCP server adapter passes none (its session folder is the server root), and OpenCode lists a gap | **no rule of `expectationOf()` gives such a case "allow on the server only"**; `form_only` is no fit (its test asks the core with `expands: false`, which keeps the same `cwd` and still refuses). The plan needs one expectation row or another way to hold these cases (see `hotspots.md` §5) | E-173, E-194 |
| R3-06 **N** | `plugins/architect/skills/sdd-conventions/SKILL.md` (15) and `tests/integration/cap01/wiring.test.ts` (202, 282, 304) | line 13 is the `cli-conventions` anchor, lines 16 to 18 the `file-inspection` anchor; `targets/opencode.json` 253-270 and `targets/copilot.json` hold them | C018-DOD-009 edits the `--cwd` sentence: inside line 15 nothing moves; one added line moves the pin of line 16 (and a size budget that every agent inlines) | E-175 |
| R3-07 **N** | `tests/integration/contracts/claude-behaviour.test.ts` (71-105) | three plants: after `const lexical = normalisePath(raw, { cwd });` of `guard-path.ts`, after `if (entry) {` and after `const dialect = dialectOf(tool);` of `guard-bash.ts`; the planted copy must fail the named tests | each anchor must stay once; the planted failures must still be the failures the test names (`BG-001`, `C002-TS-528`, `PG-096`) | E-133, E-139, E-201 |
| R3-08 **N** | `tests/guards/open-rows.ts` and `tests/guards/shell-forms.test.ts` (232-235) | `OPEN_ROWS` lists the rows that wait for a decision; empty today | a row of `C018-TS-118` that waits for the spelling facts (`C018-NFR-002`) would go here | E-185 |

## 6. R4 — Tests that reach the changed symbols and must stay green unchanged

Grouped by the component they reach. "Via bundle" means `runBundled(["guard-bash"])` or `runBundled(["guard-path"])`, which need `npm run build` first.

| Group | Tests | Count | Reaches | Evidence |
|---|---|---|---|---|
| Bash guard, in process | `tests/guards/bash-corpus.test.ts` (the three other tests: whole corpus 71, `form_only` 94, ids 143), `tests/guards/shell-forms.test.ts` (rows not replaced: `C013-TS-101` to `C013-TS-110`, `C013-TS-131`, `C013-TS-132`), `tests/guards/shell-reasons.test.ts`, `tests/guards/serena.test.ts` (rest), `tests/guards/writing-commands.test.ts` (rest), `tests/integration/mcp/shell.test.ts`, `tests/integration/mcp/error-results.test.ts` | 7 files | `decideBash()` | E-132, E-176, E-200 |
| Bash guard, via bundle | `TS-1103`, `TS-1104`, `TS-1105`, `TS-1107`, `TS-1108`, `TS-1122` (`tests/integration/cap11/`), `tests/integration/cap09/TS-913.test.ts`, `tests/integration/cli/guard-message.test.ts` (rest), `tests/guards/install.test.ts` (rest) | 9 files | `sdd guard-bash`, `sdd guard-path` as built | E-200 |
| Copilot guard hook | `tests/integration/cap03/hook-adapter.test.ts`, `tests/integration/cap06/copilot-hook-names.test.ts`, the Copilot replay in `tests/replay/` | 3 files | `decideArchitect()` | E-154, E-187 |
| Path guard | `tests/guards/path-corpus.test.ts` (256 cases at HEAD, plus the new ones), `tests/integration/cap11/TS-1104.test.ts`, `TS-1105.test.ts`, `tests/integration/mcp/files.test.ts`, `tests/replay/scenarios/suite.test.ts` (`PG-048`, `PG-135`, `PG-136`, `PG-163`, `PG-205`, `PG-224`, `PG-253`, `PG-254`, `PG-256`) | 5 files | `decidePath()`, hard-link rows `PG-052` and `PG-101` keep their reason | E-155, E-156, E-199 |
| Gate commit | `tests/integration/cap08/TS-818.test.ts`, `TS-819.test.ts` (refusals `ERR-CLI-018`, state unchanged), `tests/integration/cli/exec-lookup.test.ts` (8 rows through `gate approve --commit`), `tests/integration/chg004/C004-TS-159.test.ts` | 4 files | `commitPreconditions()`, `commitApproval()` | E-157, E-197 |
| Archive | `tests/integration/cap09/TS-914.test.ts` to `TS-922.test.ts`, `TC-1131-archive-resume.test.ts`, `archive-fixture.ts`, `tests/integration/cap01/TS-128.test.ts`, `tests/integration/cap04/TS-411.test.ts`, `TS-412.test.ts`, `tests/integration/cap07/TS-701.test.ts`, `tests/integration/chg005/` (`C005-TS-135` to `C005-TS-138` and `C005-TS-140`, which name `ERR-CLI-009` or `ERR-CLI-018`; `C005-TS-146`, `C005-TS-147`, `C005-TS-149`; `archive-cases.ts`, `archived-fixture.ts`), `tests/integration/chg006/` (`C006-TS-102`, `C006-TS-106`, `C006-TS-113`, `C006-TS-114`), `tests/integration/chg007/archive-plan.ts` with `C007-TS-149`, `C007-TS-154`, `C007-TS-209`, `tests/integration/faults.test.ts`, `tests/unit/workspace/ledger.test.ts` | 35 files | `sources()`, `planArchive()` | E-159, E-160, E-198 |
| OpenCode generation | `tests/integration/cap02/permissions.test.ts` (rest: 16 tests), `tests/integration/cap02/package.test.ts`, `tests/integration/cap03/package.test.ts`, `tests/integration/cap01/tables.test.ts`, `tests/unit/replay/opencode-decision.test.ts`, `tests/replay/scenarios/opencode-host.test.ts` | 6 files | `bashRules()`, `editRules()`, `GLOB_GAPS`, `targets/opencode.json` | E-162 to E-165 |
| Replay suite | `tests/replay/scenarios/suite.test.ts`, `tests/unit/replay/expect.test.ts`, `tests/unit/replay/adapters.test.ts`, `tests/integration/cap06/release-check.test.ts`, `tests/integration/cap06/copilot-hook-names.test.ts` | 5 files | corpora, `buildReplayFixture()`, `scripts/release/replay.ts` | E-180, E-194, E-204 |
| Text and pins | `tests/integration/cap01/wiring.test.ts`, `tests/integration/contracts/claude-behaviour.test.ts`, `tests/integration/cap02/skills-portability.test.ts` | 3 files | `SKILL.md`, `targets/*.json`, anchors in the guards | E-175, E-201 |

Totals: R1 changes 11 test files (9 of them named in the spec, as are `forms.ts` and `TS-1125.test.ts`) and R2 adds `tests/integration/mcp/shell.test.ts`: **12 test files
change**. R3 adds 6 that are checked and may change (`tests/replay/expect.ts`, `tests/unit/replay/expect.test.ts`, `tests/integration/cap01/wiring.test.ts`,
`tests/integration/contracts/claude-behaviour.test.ts`, `tests/guards/open-rows.ts`, `tests/replay/suite.ts`) and 4 JSON tables that are regenerated (`plugins/architect/targets/opencode.json` and three
files of `tests/fixtures/targets/`); the two corpora change besides. R4 holds about **73 test files** that must stay green (7 + 9 + 3 + 5 + 4 + 35 + 6 + 5 + 3 = 77 rows,
less 4 files that two groups share; the archive group is a count by file name, not by run). **The regression set is about 90 test files and 4 tables in all** (12 changed, 6 checked, about 73 kept green; a count by file name, with some overlap between groups).

## 7. R5 — Suites and commands that run the set

- `npm run check` (`scripts/check.mjs`): steps `typecheck`, `validate`, `build`, `tests`, `fixtures`, `encoding`, `structure`, `targets`, `tarball`, `coverage`; `tests` runs `scripts/test.mjs` over
  `tests/**`; the steps `build` and `targets` rewrite the bundle and the generated packages and must leave them unchanged (C018-DOD-005) (E-202).
- `npm run build` before any test that spawns the CLI (`runBundled`): R4 groups "via bundle", `TS-1125`, `tests/integration/cap08/TS-818.test.ts` and the replay of the sdd MCP server run the **built** bundle, not `src/`.
- `npm run replay` (`tests/replay/run.mjs`) writes the four reports; `scripts/release/replay.ts` (`CORPUS_FILES`, line 15) reads both corpora for the release check, and `C018-DOD-005` asks it to report nothing for `copilot-hooks` and `sdd-mcp-server` (E-204).
- `npm run generate -- --target copilot --target opencode` writes `plugins/architect/targets/*.json` outputs after R3-02 (the same step that `targets` checks).
- `node bench/guards.mjs`: decision time of a hook, p95 at most 300 ms with the new reads of the file system (C018-DOD-002, DOD-G-05); its input list already holds a `sdd serena-launch .sdd/serena -- start-mcp-server` case (E-203).
- The mutation test `tests/integration/contracts/claude-behaviour.test.ts` copies the repository and runs `scripts/build.mjs` and `scripts/test.mjs` on it with a plant; it takes minutes (timeout 600000 ms) and is the slowest member of the set.

## 8. R6 — New tests that the spec asks for

`C018-TS-101` to `C018-TS-152` (52 scenarios; `../../10-spec/spec.md`, Acceptance, "Coverage"), none of them at level `eval`. Their files follow the layout of CHG-004 (`tests/integration/chg004/` holds one file per scenario);
a directory `tests/integration/chg018/` and a helper for the guard fixture ("Fixtures") would match it. Two of them, `C018-TS-148` and `C018-TS-149`, run in three Node processes that report `win32`, `linux` and `darwin`
(C018-DOD-001). Rows that need 8.3 short names or a file symbolic link report as skipped on a machine that cannot make them, and a skipped row fails C018-DOD-001.
Corpus cases to add: at most 29 shell cases by the counts of C018-NFR-001 (c) and C018-REQ-110 (8 for C018-REQ-101, 6 for C018-REQ-102, 5 for C018-REQ-103, 3 Windows spellings, 3 places of C018-REQ-104, 4 `serena-launch`),
fewer where a flipped case already gives the form; at least 12 path cases (C018-DOD-004).

## 9. Evidence

- **E-176** `tests/guards/bash-corpus.test.ts:106` › `ALLOWED_AT_B72A877` — 197 numbers; `360` (line 116) and the ten of E-111 (`381`, `382`, `384`, `386`, `387`, `389`, `391`, `392` in line 117; `404`, `414` in lines 118-119) are all in it; `ALLOWED_SHA256` at 121; the test asserts size 197 at 126 and that each case expects `allow` at 127
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-177** `tests/guards/bash-corpus.test.ts:51` › `inRepository` — makes `.sdd/` and `.git/`, the link `link-out` and `{repo}-link`; no `src`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-178** `tests/guards/forms.ts:34` › `guardFixture` — `.sdd/` and `.git/` only; `decide()` passes `{ caller: "claude-hook", ...options }`; `SPEC` is the archived CHG-013 spec (line 14)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-179** `tests/integration/cap11/TS-1125.test.ts:13` › `examples` — the temporary repository has `.sdd/` only; the row `ripwire --test-gate src/a.ts` expects exit 0 at line 22 and the table has 18 rows; each row is also looked up in the corpus (line 48)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-180** `tests/replay/suite.ts:36` › `buildReplayFixture` — builds from `Corpus["fixture"]` (the path corpus), drops the memory folder files, and adds `shell-outside`, `link-out` and `{repo}-link`; `tests/guards/path-corpus.json:21` holds `src/app.ts` and no `src/a.ts`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-181** `tests/guards/corpus-format.test.ts:50` › `TS_610_SHELL` — three `serena-launch` rows (50 to 52) expect `allow`, `allow`, `deny`; `C002-TS-610` at line 38; each row is looked up by command and expectation in the corpus (61)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-182** `tests/integration/cap02/permissions.test.ts:144` › `C002-REQ-207 @mode-native` — the allowed list holds two `sdd serena-launch` commands and each is asserted allowed by the generated rules and by the guard (145, 146); the denied list at 148 holds `sdd trace 001 --write --cwd ../other-repo` and `ast-grep run src`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-183** `tests/integration/cap02/permissions.test.ts:108` › `C002-TC-208` — asserts `edit` equals `[["*","deny"],[SDD_PATTERN,"allow"]]` for the ten agents, and denies `src/app.ts`, `README.md`, a memory file and `src/.sdd/a.md`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-184** `tests/integration/cap02/permissions.test.ts:389` › `glob gaps` — asserts `GLOB_GAPS` is non-empty, equals `globGaps("native-permissions")`, is `[]` for the server mode, and names eight needles
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-185** `tests/guards/shell-forms.test.ts:216` › `wanted` — 86 places (225): 9 of `REQ-101`, 36 of `REQ-102`, 18 of `REQ-103`, 4 of `REQ-104`, 4 of `REQ-108` and `REQ-109`, 12 rows of `REQ-106` and 3 of its row 13; the rows of `C013-TS-112` at 72 and 205, of `C013-TS-113` at 83, of `C013-TS-121` to `C013-TS-123` at 73-75 and 208
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-186** `tests/guards/forms.ts:14` › `SPEC` — `readFileSync(specFile("013", "10-spec/spec.md"))`; `tests/helpers/spec-file.ts` reads archived changes, so the C013 scenarios cannot be edited
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-187** `tests/integration/mcp/shell.test.ts:287` › `C013-TS-125` — reads the 18 rows of `C013-TS-125` (289) and 4 of `C013-TS-126` (303) from the archived spec; rows at 341-344 and 386-388 expect `GUARD-BASH-001` for Serena commands; `tests/integration/cap03/hook-adapter.test.ts:260` reads `C013-TS-104`, `C013-TS-120`, `C013-TS-131` and `C013-TS-132` of the same archive, none replaced
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-188** `tests/guards/shell-reasons.test.ts:175` › `allowedList` — `C013-TS-117` compares `Allowed:` of ten commands with that of `npm install`; passes on any summary text
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-189** `tests/guards/serena.test.ts:40` › `decide` — `sdd serena-launch --user-data --cwd . -- start-mcp-server` expects the reason text `sdd serena-launch with an argument the guard cannot resolve (--cwd)` (41) and the summary prefix (44)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-190** `tests/guards/install.test.ts:59` › `the Allowed: summary of every deny opens the sdd CLI entry with not install;` — `includes("Allowed: sdd … or node <path>/sdd.mjs … (not install; serena-config and serena-launch only with")`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-191** `tests/integration/cli/guard-message.test.ts:36` › `C002-TS-505` — byte-for-byte summary at 38; `endsWith("head -n N, tail -n N, wc -l, sort, uniq only after |.\n")` at 29; `includes(", ripwire read verbs or the bounded default map, ast-grep run --pattern, ")` at 30; the new summary of C018-IF-001 breaks all three
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-192** `tests/guards/writing-commands.test.ts:39` › `tableRows` — a decision cell that starts `§1.1` gives guard `serena` (50), `deny` gives `deny`; the corpus test at 101-106 asks every `deny` row for a refused case without `--cwd`, one with `--cwd {repo}/../` and no allowed case; 135 holds the summary suffix; `PENDING_SPEC_ROWS` is empty in the working tree (`pack` row added, uncommitted)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect; working tree differs from HEAD in lines 21-24
- **E-193** `tests/fixtures/targets/opencode-native-permissions.json:639` › `-` — the rules `sdd serena-launch *` deny (639), `sdd serena-launch --user-data *` allow (647) and `sdd *--cwd*` deny (651); the `sdd-mcp-server` and `gap-no-lsp` tables hold the same three
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-194** `tests/replay/expect.ts:109` › `expectationOf` — nine rules in order; rule 6 matches `serena-config|launch` with the literal `${CLAUDE_PLUGIN_DATA}`; `tests/unit/replay/expect.test.ts:96` holds the ten ids; there is no rule for a case whose `cwd` the server ignores
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-195** `tests/replay/adapters/copilot-hooks.ts:78` › `-` — the Copilot hook adapter writes `doc["cwd"] = input.cwd` for each case, so a case with a session folder in an agent folder reaches the hook as the corpus says
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-196** `tests/integration/cap01/wiring.test.ts:202` › `-` — pins `skills/sdd-conventions/SKILL.md` line 13 (`cli-conventions`, 202) and line 16 (`file-inspection`, 304, 282 as a fixture)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-197** `tests/integration/cap08/TS-819.test.ts:13` › `-` — `gate approve 004 10-spec --note Approve --commit` refused with `ERR-CLI-018` and the state unchanged; `TS-818.test.ts:15` runs the passing case through the bundle; `tests/integration/cli/exec-lookup.test.ts:49` runs eight rows with and without `--commit`; none builds an entry `.git` or `HEAD` below the change folder
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-198** `tests/integration/cap09/archive-fixture.ts:1` › `-` — the archive fixture; `capability` appears in `archive-fixture.ts`, `TS-915`, `tests/integration/cap04/TS-411.test.ts`, `TS-412.test.ts`, `tests/integration/cap01/TS-128.test.ts`, `tests/integration/cap07/TS-701.test.ts` and `tests/unit/workspace/ledger.test.ts`; 39 test files name `archive` or `planArchive`; none gives a `capability` with `/`, `\` or `:`
  - layer: grep · confidence: medium · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-199** `tests/guards/path-corpus.test.ts:81` › `-` — asserts the shape of the deny message for the corpus (`GUARD-PATH-001: Write on … denied — the path is outside .sdd/. Allowed: files under …`); 256 cases at HEAD; C018-DOD-004 asks four refused names twice, three other letter cases and one allowed `head`, at least 12 new
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-200** `tests/integration/cap11/TS-1107.test.ts:16` › `-` — rows `ripwire . --for="payment method" --token-budget=4000`, `ripwire . --callers=createIntent --limit=50`, `ripwire . --max-tokens=4000`, `ripwire . --test-gate=src/checkout/payments.ts --limit=50` and `ast-grep run --pattern 'app.get($A, $B)'` all have the path word `.` or none, so they pass with the new rule; `tests/guards/bash-corpus.json` holds 79 cases of category `ripwire` (count of the category key)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-201** `tests/integration/contracts/claude-behaviour.test.ts:71` › `ROWS` — three plants and the control copy; each runs `scripts/build.mjs` and `scripts/test.mjs` on a copy (timeout 600000)
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-202** `scripts/check.mjs:13` › `STEPS` — steps `typecheck`, `validate`, `build`, `tests`, `fixtures`, `encoding`, `structure`, `targets`, `tarball`, `coverage`; `package.json:15` `check`, `:14` `test` (build then tests), `:16` `replay`, `:22` `generate`
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-203** `bench/guards.mjs:19` › `-` — the guard bench holds `sdd serena-launch .sdd/serena -- start-mcp-server` (already refused: a folder inside the repository) among its inputs
  - layer: grep · confidence: high · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
- **E-204** `scripts/release/replay.ts:15` › `CORPUS_FILES` — reads `tests/guards/path-corpus.json` and `tests/guards/bash-corpus.json`; the release check compares a report's corpus SHA-256 and case count with them (`tests/integration/cap06/release-check.test.ts`, which uses its own fixture folders and corpora)
  - layer: grep · confidence: medium · commit: 256cc5c · disclosures: ripwire failed: exit 127; serena failed to connect
