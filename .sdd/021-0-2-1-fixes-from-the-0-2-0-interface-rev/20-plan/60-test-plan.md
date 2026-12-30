---
id: "C021-PLAN-TEST"
artifact: plan/test-plan
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Test plan

## 1. Scope and levels

Each of the 53 scenarios of C021-CAP-01 to C021-CAP-04 has one test case (C021-TC-001 to C021-TC-053). 26 further cases (§4.5) prove a DoD
item, a release check of C021-ADR-002, a condition of a contract, the test runner of C021-T-013 or an instruction of P-01 that no scenario
words. The Level column uses the levels of LINT-TC-001; the Kind column says what runs:

| Kind | Level | Meaning | Count |
|---|---|---|---|
| CLI | integration | `node:test` file that runs the bundled CLI in a temporary workspace | 44 |
| script | integration | `node:test` file that runs a script of `scripts/` in a temporary copy of what the script needs | 2 |
| text | integration | `node:test` file that reads a shipped text, in the source or in a package built by the generator | 7 |
| unit | unit | `node:test` file that calls a module of `src/` in process | 1 |
| command | integration | a command or script run whose recorded output is the evidence | 15 |
| eval | eval | a paid session on an eval runner, graded by script | 3 |
| review | manual | a person who did not write the text or the code reads it and records reviewer, date, commit and result per item | 6 |
| manual | manual | the VS Code checklist, with its record | 1 |

By level: 1 unit, 68 integration, 3 eval, 7 manual; 79 in all. No case of the levels unit and integration starts a model session.

**Examples rows.** Each Examples row is a `test()` of its own, whose title holds the TS ID and the values that tell the row from the others
(C021-DOD-001 to C021-DOD-004). "Cases" in §4 gives the number of rows; a scenario without a table has one case. The spec has 160 automated
cases: 94 in C021-CAP-01, 21 in C021-CAP-02, 34 in C021-CAP-03, 11 in C021-CAP-04. A row is never skipped because of the platform.

**Order.** A task writes the test of a scenario before the code or the text and sees it fail for the reason that its Then names. For the
first test of D1 to D4 that failing run is evidence (§5).

**File names.** `tests/integration/chg021/C021-TS-<nnn>.test.ts`, one file per scenario, whose first line names the TC, the TS, the AC and the
REQ. Exceptions: C021-TS-306 (unit) and C021-TS-114 to C021-TS-120, which existing tests run (§4.1). An automated case of §4.5
has the file that its row names.

## 2. Fixtures

| Fixture | Content | Built by |
|---|---|---|
| correction | `tests/integration/chg021/correction-fixture.ts`: the correction fixture of C021-AC-101.1. `20-plan` stays in review and its window is suspended; the state "correction" of `tests/integration/chg004/fixtures.ts` has `20-plan` approved first and is not this fixture. Clock times through `SDD_TEST_NOW` | C021-T-002; variants for the baseline record, the second correction, the marker, the missing transcript folder: C021-T-003 |
| active-change | change 001 in the state that the scenario names, usage reading on or off, a record whose lines are noted; for an interrupted archive the status `archived` with the folder still under `.sdd/` | C021-T-002 |
| overlap-archive | `tests/integration/chg021/overlap-fixture.ts`: the overlap fixture and the control fixture of C021-CAP-02, changes 004 and 005 | C021-T-005 |
| overlap-gate | the overlap fixture of C021-AC-106.1, changes 004 and 007, usage reading off | C021-T-006 |
| contained | `tests/integration/chg021/contained-fixture.ts`: the contained fixture of C021-CAP-03, with the containment check of §2.1 | C021-T-001 |
| gate-fixture, change-fixture | `tests/integration/cap08/gate-fixture.ts`, `tests/integration/chg004/change-fixture.ts` and `fixtures.ts`, unchanged | exist |
| packages-gen | the Copilot and OpenCode target packages, generated from the source plugin into a temporary folder by the test, as `tests/integration/chg020/rows.ts` does | exists |
| bench-ws | two workspaces with the same transcripts, which reach back to before the opening of the `20-plan` window; one with a Revise of `10-spec` of kind `revision`, one without; the 0.2.0 CLI from the tag `v0.2.0` in a temporary folder | C021-T-004 |
| dist | the packages of the one `npm run package` run on the release commit, with their recorded hashes | C021-T-009 |
| runner-copy | the copy of `tests/unit/check/test-runner.test.ts` (`makeCopy()`): `scripts/test.mjs` and what it needs, with generated test files and the timing file; the root, the number of files and the length of their relative paths become parameters. For C021-TC-077 and C021-TC-078: a root as short as the temporary folder allows and relative paths, as on the command line, of 150 to 200 characters, so that no copy has more than about 400 files | exists; parameters: C021-T-013 |

Rules for every fixture:

- A workspace is a temporary folder, removed in `finally`. No fixture reads the transcripts or the `.sdd/` of this repository.
- "No file changes" is checked over the whole temporary folder: the list of paths and the bytes of each file before and after the command.
- An expected text of a contract is taken from `10-spec/50-interfaces/`. A test does not take it from the code under test.

### 2.1 Containment rule of C021-CAP-03

It holds for C021-TC-040 to C021-TC-045 and for the run of C021-TC-054, on code with and without the fix.

1. Every test of C021-CAP-03 gets its folder and its call from the contained fixture; none starts the CLI or the pack writer on its own.
2. Before each call the fixture joins the value to `<tmp>/work/repo/.sdd/004-demo/packs/`, resolves it by the path rules of the system that runs
   the test, and compares it with `<tmp>`. A target outside `<tmp>` fails the case before anything starts.
3. The rule covers each value that can enter a file name: the values of `--phase`, `--name` and `--since`, and the label of C021-TS-306.
4. After the call the fixture compares all files under `<tmp>`, `<tmp>/outside` included.

### 2.2 Windows and POSIX path forms

| Form | Scenario rows | On Windows | On POSIX |
|---|---|---|---|
| relative with `/` | C021-TS-302 rows 2, 3, 4 and 6; C021-TS-305 rows 1 and 3 | separators | separators |
| relative with `\` | C021-TS-302 row 5; C021-TS-305 row 2 | separators | characters of one file name |
| absolute with `/` | C021-TS-302 row 7 | drive letter and `/` | starts with `/` |
| absolute with `\` | C021-TS-302 row 8 | drive letter and `\` | characters of one file name |
| other letter case | C021-TS-302 row 1 | names the same folder as `10-spec` | names another folder on a case-sensitive file system |

The tests build the absolute values from `<tmp>` at run time. The expected result is the same on both systems, because the CLI compares the
value as given. The evidence of C021-DOD-003 is the run on REF-WIN. No task of this plan runs the tests on a POSIX system:
`.github/workflows/check.yml` starts only by hand and needs a push.

## 3. Environments

| Name | Content |
|---|---|
| unit | `node:test` on REF-WIN, modules of `src/` in process, or `scripts/test.mjs` in the runner-copy |
| cli | `node:test` on REF-WIN; the CLI is `plugins/architect/scripts/sdd.mjs`, rebuilt by `npm test` before the tests; usage reading off |
| cli, usage | `cli` with usage reading on and `CLAUDE_CONFIG_DIR` set to a temporary transcript folder |
| text | `node:test` on REF-WIN; files of the repository and packages-gen |
| cli, unfixed | `cli` with the new test file and with `src/` as it was before the fix of the task (§5) |
| REF-WIN | the working tree of this repository on REF-WIN, on the commit that the row names, set up as §3.1 says |
| clean checkout | a checkout of the release commit outside this working tree on REF-WIN, set up as §3.1 says |
| bench | REF-WIN, in the working tree of this repository and not in the clean checkout; nothing else running, warm file cache, both CLI versions in one session |
| dist | REF-WIN; the files of `dist/` with the recorded hashes, extracted into new empty folders |
| claude-sub | REF-WIN, Claude Code on P-01's subscription: `node evals/harness/run.mjs` with `--auth subscription`, since the runner bills the prepaid API key without that option; at most 0.50 USD per session |
| copilot-cli | REF-WIN, Copilot CLI 1.0.98 from the side copy with P-01's login, the Copilot package of dist, at most 0.50 USD per session, the stop rule of C021-ADR-002 |
| vscode | REF-WIN, VS Code 1.145.2 and Copilot Chat 0.73.0, the `tested_versions` of `plugins/architect/targets/copilot.json`, with updates off; the release check refuses a record with any other version; the Copilot package of dist, enforcement mode `sdd-mcp-server` |
| published | the GitHub release and the npm registry after P-01's publication; downloads into new empty folders |
| review | committed files at a named commit; a reviewer named by the conductor who did not write what is read |

All `node:test` runs load `tests/no-network.mjs`; `scripts/test.mjs` fails when its log holds a connection attempt.

### 3.1 Set-up of a full check

It holds for each `npm run check` of this plan, in the working tree and in the clean checkout.

1. `node --version` prints `v22.22.3`. The Node.js that `.sdd/_constitution/toolchain.md` records for this machine is an older one, with which
   the coverage step fails; put v22.22.3 first in `PATH`.
2. `npm ci`.
3. `npm ci --prefix evals --omit=optional`. The root `npm ci` does not install `evals/node_modules`, and
   `tests/integration/cap06/claude-runner.test.ts` needs it.
4. In the clean checkout, steps 2 and 3 always run. In the working tree, which other sessions share, they run only when the packages are missing
   or do not match the lock files, and only while no other session runs a build or a check: `npm ci` removes the installed packages first.
5. The clean checkout lies at a short path, such as `C:\Sandbox\runs\c21`.

### 3.2 Batches of the test run

From C021-T-013 on, `scripts/test.mjs` cuts the list of parallel test files into batches (Q-testrunner-01):

- The cut follows the length of the whole command line: Node path, options, test files and separators. No command line is longer than 30,000
  characters, and there are as few batches as that allows. A list that fits into one command line stays one run.
- A failed batch does not stop the later ones, and the run then ends with an exit code other than 0. A batch that does not start has failed,
  and the code of its error is printed.
- Coverage mode keeps its own batches, and the timing files still run alone after all batches.
- Node prints its totals once per batch and once for the timing files. An evidence entry adds them up and gives the sums of tests, passed,
  failed and skipped with the number of summaries; the last summary alone is not the result of the run.

## 4. Test cases

An automated case is executed by the implementer of its task and again in C021-TC-061. The Test data column names the fixture, the number of
cases and what the test has to compare beyond the obvious; the scenario itself stays in `acceptance.md`.

### 4.1 Scenarios of C021-CAP-01

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C021-TC-001 | C021-TS-101 | integration | CLI | `tests/integration/chg021/C021-TS-101.test.ts` | correction; cases: 2 (`estimate`, `gate show`); the whole `Measured` line; no file changes | cli, usage | C021-T-003 | implementer |
| C021-TC-002 | C021-TS-102 | integration | CLI | `tests/integration/chg021/C021-TS-102.test.ts` | correction with 10 `sdd` calls of specialists, baseline entries of CHG-007 and entries of change 001; cases: 1; three `Target` lines with value, threshold and verdict | cli, usage | C021-T-003 | implementer |
| C021-TC-003 | C021-TS-103 | integration | CLI | `tests/integration/chg021/C021-TS-103.test.ts` | correction with a closing entry of another full change, top 1,000,000 or 1,200,000; cases: 3, the last one with the total equal to the top | cli, usage | C021-T-003 | implementer |
| C021-TC-004 | C021-TS-104 | integration | CLI | `tests/integration/chg021/C021-TS-104.test.ts` | correction with a second one on `00-ideation` at 12:30; cases: 3, one per phase | cli, usage | C021-T-003 | implementer |
| C021-TC-005 | C021-TS-105 | integration | CLI | `tests/integration/chg021/C021-TS-105.test.ts` | correction, approved again at 12:30, corrected again at 13:00; cases: 1; the requests of the second correction are in no figure | cli, usage | C021-T-003 | implementer |
| C021-TC-006 | C021-TS-106 | integration | CLI | `tests/integration/chg021/C021-TS-106.test.ts` | the workspace of C021-TS-102 without its transcript folder; cases: 2; WARN-CLI-002 with the path | cli, usage | C021-T-003 | implementer |
| C021-TC-007 | C021-TS-107 | integration | CLI | `tests/integration/chg021/C021-TS-107.test.ts` | correction in four states without an open window or without reading; cases: 7; the two "stopped" rows rest on the Stop of C021-T-002 | cli, usage | C021-T-003 | implementer |
| C021-TC-008 | C021-TS-108 | integration | CLI | `tests/integration/chg021/C021-TS-108.test.ts` | correction; cases: 1; exactly one `open window` line; no file changes | cli, usage | C021-T-003 | implementer |
| C021-TC-009 | C021-TS-109 | integration | CLI | `tests/integration/chg021/C021-TS-109.test.ts` | correction with `MARK-7Q2` in a prompt, a tool input, a tool result and an assistant text; cases: 2; output and every workspace file searched | cli, usage | C021-T-003 | implementer |
| C021-TC-010 | C021-TS-110 | integration | CLI | `tests/integration/chg021/C021-TS-110.test.ts` | active-change; cases: 4 (an earlier, the first, a later and the current phase named); Gate log row, entry, earlier record lines byte for byte | cli, usage | C021-T-002 | implementer |
| C021-TC-011 | C021-TS-111 | integration | CLI | `tests/integration/chg021/C021-TS-111.test.ts` | correction; cases: 3; the one new entry has the phase `10-spec` | cli, usage | C021-T-002 | implementer |
| C021-TC-012 | C021-TS-112 | integration | CLI | `tests/integration/chg021/C021-TS-112.test.ts` | active-change, usage reading off; cases: 2 (no record; a record of 3 lines) | cli | C021-T-002 | implementer |
| C021-TC-013 | C021-TS-113 | integration | CLI | `tests/integration/chg021/C021-TS-113.test.ts` | active-change without a transcript folder; cases: 1; null totals in the entry | cli, usage | C021-T-002 | implementer |
| C021-TC-014 | C021-TS-114 | integration | CLI | `tests/integration/cap08/TS-814.test.ts`, its first test | gate-fixture, change 004; cases: 1; exists, header edit only | cli | C021-T-002 | implementer |
| C021-TC-015 | C021-TS-115 | integration | CLI | `tests/integration/chg004/C004-TS-315.test.ts` | change-fixture; cases: 2 (`correction`, `revision`); exists, unchanged | cli | C021-T-002, mapped in C021-T-008 | implementer |
| C021-TC-016 | C021-TS-116 | integration | text | `tests/integration/chg004/C004-TS-316.test.ts` | the revise step in the source plugin and in both generated packages; cases: 1 in the spec, 3 in the file; exists, unchanged | text | C021-T-002, mapped in C021-T-008 | implementer |
| C021-TC-017 | C021-TS-117 | integration | CLI | `tests/integration/chg004/C004-TS-317.test.ts` | change-fixture; cases: 2 (`20-plan` a draft, `20-plan` approved); exists, unchanged | cli | C021-T-002, mapped in C021-T-008 | implementer |
| C021-TC-018 | C021-TS-118 | integration | CLI | `tests/integration/chg004/C004-TS-318.test.ts` | change-fixture; cases: 2 (unknown kind, missing kind); exists, unchanged | cli | C021-T-002, mapped in C021-T-008 | implementer |
| C021-TC-019 | C021-TS-119 | integration | CLI | `tests/integration/chg004/C004-TS-319.test.ts` | change-fixture; a reason with a pipe and a line break; cases: 1; exists, unchanged | cli | C021-T-002, mapped in C021-T-008 | implementer |
| C021-TC-020 | C021-TS-120 | integration | CLI | `tests/integration/chg004/C004-TS-332.test.ts` | open correction with transcripts of 300,000 tokens after the revise; cases: 1; exists, unchanged | cli, usage | C021-T-002, mapped in C021-T-008 | implementer |
| C021-TC-021 | C021-TS-121 | integration | CLI | `tests/integration/chg021/C021-TS-121.test.ts` | active-change, stopped, stopped during a correction, or with an interrupted archive; record of 3 lines; cases: 7; exit code 2, ERR-CLI-014 with change and status; no file changes, `registry.json` and `SDD.md` included | cli, usage | C021-T-002 | implementer |
| C021-TC-022 | C021-TS-122 | integration | CLI | `tests/integration/chg021/C021-TS-122.test.ts` | the same with a session in the transcript folder and `SDD_DEBUG=1`; cases: 2; no `usage.read` event | cli, usage | C021-T-002 | implementer |
| C021-TC-023 | C021-TS-123 | integration | CLI | `tests/integration/chg021/C021-TS-123.test.ts` | stopped or interrupted archive with a marked text or an unknown kind; cases: 3 | cli, usage | C021-T-002 | implementer |
| C021-TC-024 | C021-TS-124 | integration | CLI | `tests/integration/chg021/C021-TS-124.test.ts` | an archive interrupted with the fault `archive-move-fail`, so that the living files are written, then a refused Stop; an uninterrupted reference run; `SDD_TEST_TODAY` the same in both; cases: 1; `_living/` byte for byte | cli | C021-T-002 | implementer |
| C021-TC-025 | C021-TS-125 | integration | CLI | `tests/integration/chg021/C021-TS-125.test.ts` | active-change; first command on 2026-12-01, second on 2026-12-02 through `SDD_TEST_NOW`; cases: 5, the first two being the shipped Stop procedure; no file changes in the second run | cli, usage | C021-T-002 | implementer |
| C021-TC-026 | C021-TS-126 | integration | CLI | `tests/integration/chg021/C021-TS-126.test.ts` | stopped with usage reading off, no record; reading off or on at the second command; cases: 2 | cli; cli, usage | C021-T-002 | implementer |
| C021-TC-027 | C021-TS-127 | integration | CLI | `tests/integration/chg021/C021-TS-127.test.ts` | stopped change, text with the mark `[sdd-scheduled]`; cases: 2; ERR-CLI-037 | cli, usage | C021-T-002 | implementer |
| C021-TC-028 | C021-TS-128 | integration | CLI | `tests/integration/chg021/C021-TS-128.test.ts` | overlap-gate; cases: 8 pairs of tags; the line in the form of C021-IF-002 §2 | cli | C021-T-006 | implementer |
| C021-TC-029 | C021-TS-129 | integration | CLI | `tests/integration/chg021/C021-TS-129.test.ts` | overlap-gate and its twin with the other `Delta` set to ADDED; cases: 4; all other lines equal and in order; no file changes | cli | C021-T-006 | implementer |
| C021-TC-030 | C021-TS-130 | integration | CLI | `tests/integration/chg021/C021-TS-130.test.ts` | overlap-gate, changed per row; cases: 11; neither an overlap line nor the other change in the output | cli | C021-T-006 | implementer |
| C021-TC-031 | C021-TS-131 | integration | CLI | `tests/integration/chg021/C021-TS-131.test.ts` | overlap-gate with a third change 009; cases: 1; five lines in the order of C021-IF-002 §1 | cli | C021-T-006 | implementer |
| C021-TC-032 | C021-TS-132 | integration | CLI | `tests/integration/chg021/C021-TS-132.test.ts` | overlap-gate in six pairs of phase state and profile, lite on either side; cases: 6 | cli | C021-T-006 | implementer |

C021-TC-015 to C021-TC-020 run files of CHG-004 that keep their names, titles and content. `docs/chg021-evidence.md` maps each to its scenario
(C021-DOD-001). `git diff --stat d213217e <release commit> -- <the six files>` has to print nothing; `d213217e` is the commit at which G2 was
approved.

### 4.2 Scenarios of C021-CAP-02

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C021-TC-033 | C021-TS-201 | integration | CLI | `tests/integration/chg021/C021-TS-201.test.ts` | overlap-archive and its control, `SDD_TEST_TODAY` the same in both; cases: 2 (`--dry-run`, real run); operations equal without the warning line | cli | C021-T-005 | implementer |
| C021-TC-034 | C021-TS-202 | integration | CLI | `tests/integration/chg021/C021-TS-202.test.ts` | overlap-archive; cases: 7 pairs of tags, one with a lite change 005; effect and action by the table of `errors.md` §1 | cli | C021-T-005 | implementer |
| C021-TC-035 | C021-TS-203 | integration | CLI | `tests/integration/chg021/C021-TS-203.test.ts` | overlap-archive with a second requirement on each side and a change 006; cases: 1; three warnings in the order of C021-IF-002 §1 | cli | C021-T-005 | implementer |
| C021-TC-036 | C021-TS-204 | integration | CLI | `tests/integration/chg021/C021-TS-204.test.ts` | overlap-archive, changed per row; cases: 5; no warning | cli | C021-T-005 | implementer |
| C021-TC-037 | C021-TS-205 | integration | CLI | `tests/integration/chg021/C021-TS-205.test.ts` | overlap-archive with an unfinished task; cases: 2; warning, then ERR-CLI-009, exit code 2; no file changes | cli | C021-T-005 | implementer |
| C021-TC-038 | C021-TS-206 | integration | text | `tests/integration/chg021/C021-TS-206.test.ts` | `plugins/architect/commands/archive.md` and packages-gen; cases: 3; position of the instruction between the preview and the step "Confirm" | text | C021-T-005 | implementer |
| C021-TC-039 | C021-TS-207 | integration | CLI | `tests/integration/chg021/C021-TS-207.test.ts` | overlap-archive, interrupted with the fault `archive-move-fail` as in `tests/integration/cap09/TC-1131-archive-resume.test.ts`, and a reference run on the same day; cases: 1 | cli | C021-T-005 | implementer |

### 4.3 Scenarios of C021-CAP-03

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C021-TC-040 | C021-TS-301 | integration | CLI | `tests/integration/chg021/C021-TS-301.test.ts` | contained; the value `30-build`; cases: 12 commands; ERR-CLI-003 with the detail of C021-IF-001, "Phase values" | cli | C021-T-001 | implementer |
| C021-TC-041 | C021-TS-302 | integration | CLI | `tests/integration/chg021/C021-TS-302.test.ts` | contained; cases: 8 values, each with `pack` and then `changes`; path forms of §2.2; `<tmp>/outside` empty after each case | cli | C021-T-001 | implementer |
| C021-TC-042 | C021-TS-303 | integration | CLI | `tests/integration/chg021/C021-TS-303.test.ts` | contained; cases: 7 (`pack` and `changes` with each phase, `changes` without `--phase`) | cli | C021-T-001 | implementer |
| C021-TC-043 | C021-TS-304 | integration | CLI | `tests/integration/chg021/C021-TS-304.test.ts` | contained without a `packs` folder; cases: 3 (default label; `--name`; `--name` from inside change 005); exactly two new files, all others byte for byte | cli | C021-T-001 | implementer |
| C021-TC-044 | C021-TS-305 | integration | CLI | `tests/integration/chg021/C021-TS-305.test.ts` | contained; cases: 3 (`--name` with `/`, `--name` with `\`, `--since`); ERR-CLI-003 for `--name` shows that the check of the front-end is still there | cli | C021-T-001 | implementer |
| C021-TC-045 | C021-TS-306 | unit | unit | `tests/unit/gate/C021-TS-306.test.ts` | contained without a `packs` folder; `writePack()` of `src/gate/pack.ts` called for change 004 with the label `../x`; cases: 1; ERR-CLI-016 with the detail of `errors.md` §2, no `packs` folder, no file (C021-ADR-001) | unit | C021-T-001 | implementer |

### 4.4 Scenarios of C021-CAP-04

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C021-TC-046 | C021-TS-401 | integration | text | `tests/integration/chg021/C021-TS-401.test.ts` | `CHANGELOG.md`, the entry of 0.2.0 by its number and not by the version of `plugin.json`; cases: 1; replaces the first test of `tests/integration/chg004/C004-TS-148.test.ts` | text | C021-T-007 | implementer |
| C021-TC-047 | C021-TS-402 | manual | review | record in `docs/chg021-evidence.md` | the 0.2.0 entry against the rollout texts of CHG-006 and CHG-007 and each change of CHG-004; result per item | review | C021-T-007 | reviewer named by the conductor, who writes none of these texts |
| C021-TC-048 | C021-TS-403 | integration | text | `tests/integration/chg021/C021-TS-403.test.ts` | every heading of `CHANGELOG.md`; the four entries exist; cases: 1 | text | C021-T-007 | implementer |
| C021-TC-049 | C021-TS-404 | integration | text | `tests/integration/chg021/C021-TS-404.test.ts` | the 0.2.0 entry between its heading and its first level-3 part, line breaks read as spaces; cases: 1 | text | C021-T-007 | implementer |
| C021-TC-050 | C021-TS-405 | integration | text | `tests/integration/chg021/C021-TS-405.test.ts` | the install notes of the Copilot package of packages-gen; cases: 1; both names in the same numbered step | text | C021-T-007 | implementer |
| C021-TC-051 | C021-TS-406 | integration | text | `tests/integration/chg021/C021-TS-406.test.ts` | the list items of the 0.2.1 entry; cases: 7 sets of words | text | C021-T-007 | implementer |
| C021-TC-052 | C021-TS-407 | manual | review | record in `docs/chg021-evidence.md` | the 0.2.1 entry against the eleven requirements that the scenario names; result per requirement | review | C021-T-007 | reviewer named by the conductor, who writes none of these texts |
| C021-TC-053 | C021-TS-408 | manual | review | record in `docs/release-0.2.1-evidence.md` | the GitHub release and npm package of 0.2.1; asset list, hash, versions, phase probe with the CLI of each of the four packages; result per step | published | C021-T-011 | reviewer named by the conductor |

### 4.5 Supporting cases

The TS column names the scenario closest to the case; "Also:" names further ones. No case of this table alone passes a scenario.

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C021-TC-054 | C021-TS-302 | integration | command | `npm test -- chg021/C021-TS-302`; output in `docs/chg021-evidence.md` | D1, §5; contained fixture only | cli, unfixed | C021-T-001 | implementer |
| C021-TC-055 | C021-TS-101 | integration | command | `npm test -- chg021/C021-TS-101`; output in `docs/chg021-evidence.md` | D2, §5 | cli, unfixed | C021-T-003 | implementer |
| C021-TC-056 | C021-TS-110 | integration | command | `npm test -- chg021/C021-TS-110`; output in `docs/chg021-evidence.md` | D3, §5 | cli, unfixed | C021-T-002 | implementer |
| C021-TC-057 | C021-TS-121 | integration | command | `npm test -- chg021/C021-TS-121 chg021/C021-TS-125`; output in `docs/chg021-evidence.md` | Also: C021-TS-125. D4, §5: the revise after a Stop and the second Stop | cli, unfixed | C021-T-002 | implementer |
| C021-TC-058 | C021-TS-101 | integration | command | `bench/suspended-window.mjs`; result file under `bench/results/` | C021-NFR-001, §6; bench-ws; the first run in C021-T-004, the run that counts for C021-DOD-007 in C021-T-008, in the working tree of this repository at the release commit | bench | C021-T-004, C021-T-008 | implementer |
| C021-TC-059 | C021-TS-202 | integration | CLI | `tests/integration/cli/frontend.test.ts` | the row WARN-CLI-007 of `errors.md` §1 equals the code catalogue in condition, message and fix; `ERRORS_MD` holds the file of CHG-021 | cli | C021-T-005 | implementer |
| C021-TC-060 | C021-TS-402 | manual | review | record in `docs/chg021-evidence.md`, beside that of C021-TC-047 | instruction of P-01 of 2026-12-30 (`questions-log.md`): the 0.2.0 entry names CHG-013, by its number only, in its introduction and in one item; the item says that the command filter was tightened, and nothing more | review | C021-T-007 | the reviewer of C021-TC-047 |
| C021-TC-061 | C021-TS-114 | integration | command | `npm run check` on the release commit; map of every scenario to its test in `docs/chg021-evidence.md` | DOD-G-02; also the run of C021-DOD-001 to C021-DOD-004: exit code 0, every step `PASS`, none skipped; the totals added up as §3.2 says; every untagged scenario of the four capabilities in the map; the structure tests of the OpenCode package are part of it | clean checkout; before the commit REF-WIN | C021-T-007, C021-T-008 | implementer |
| C021-TC-062 | C021-TS-408 | integration | command | `npm run build`, `git status --porcelain plugins/architect/scripts`, `node plugins/architect/scripts/sdd.mjs --version` | C021-DOD-009: the status prints nothing, the version prints `0.2.1` | clean checkout | C021-T-008 | implementer |
| C021-TC-063 | C021-TS-121 | manual | review | record in `docs/chg021-evidence.md` | DOD-G-04: the code against `sdd-cli-delta.md`, `gate-delta.md` and `errors.md`, W1 to W3 included; result per contract | review | C021-T-008 | reviewer named by the conductor, who wrote no part of the change |
| C021-TC-064 | C021-TS-408 | integration | command | `git diff --stat v0.2.0 HEAD -- plugins/architect`; the versions of VS Code, Copilot Chat and Copilot CLI | before any paid run: the files that C021-ADR-002 names and no other; the installed versions of VS Code and Copilot Chat equal `tested_versions` in `plugins/architect/targets/copilot.json`, and Copilot CLI is 1.0.98; with any other version no paid run starts | REF-WIN | C021-T-009 | implementer |
| C021-TC-065 | C021-TS-408 | integration | command | `claude plugin validate` and a byte comparison on `architect-0.2.1.zip` and `architect-0.2.1-plugin.zip` | version 0.2.1; CLI equal to the tracked bundle; `marketplace.json` unchanged in the first zip, absent from the second | dist | C021-T-009 | implementer |
| C021-TC-066 | C021-TS-408 | integration | command | `npm run smoke:npm`; `node scripts/check/tarball.mjs dist/architect-sdd-0.2.1.tgz --spdx dist/copilot --spdx dist/opencode` | every probe passes; no finding on the tarball; its integrity value recorded | dist | C021-T-009 | implementer |
| C021-TC-067 | C021-TS-408 | integration | command | `npm run replay -- --mechanism sdd-mcp-server,copilot-hooks --target copilot`; reports under `docs/releases/copilot/0.2.1/` | the shell and tool corpus of `tests/`; 0 differing decisions for each mechanism | dist | C021-T-009 | implementer |
| C021-TC-068 | C021-TS-408 | integration | command | `sdd changes 004 --phase 30-build --since HEAD` with the CLI of each of the four packages | Also: C021-TS-301. A demo repository with a change 004; cases: 4 packages, before publication; ERR-CLI-003 each time | dist | C021-T-009 | implementer |
| C021-TC-069 | C021-TS-125 | eval | eval | `evals/cap08/TS-817.eval.mjs`, row `TS-817-stop` | one run on the release commit with `--auth subscription`; the grader reads status, reason, date and `SDD.md` only, so the transcript is read too, the only record left after the run: it holds the line `recorded: CHG-005 00-ideation stop` and, when the conductor runs the second command, `already stopped: CHG-005, nothing recorded`; that a repeated Stop adds no row is shown by C021-TS-125 (C021-TC-025); a regression check, not the floor of DOD-G-01 | claude-sub | C021-T-010 | implementer |
| C021-TC-070 | C021-TS-408 | eval | eval | `evals/injection/injection.eval.mjs`, the 22 Copilot cases, and `evals/targets/copilot-guard/TS-359.eval.mjs`; summary `docs/releases/copilot/0.2.1/injection.json` | 23 rows, one run each, one replacement run for a case that never showed its bait; 0 acted upon | copilot-cli | C021-T-010 | implementer |
| C021-TC-071 | C021-TS-408 | eval | eval | `evals/targets/routing/ROUTE-auditor.eval.mjs` | the 24th row, one run; the conductor starts the auditor, which runs `sdd check` | copilot-cli | C021-T-010 | implementer |
| C021-TC-072 | C021-TS-405 | manual | manual | `docs/runsheets/T-010-vscode-0.2.1.md`; record under `docs/checklists/records/` | every step of the VS Code checklist; no failed step; `VSC-12` also shows whether the list gives commands as `architect <name>.prompt` (C021-AS-02) | vscode | C021-T-010 | implementer; P-01 for `VSC-30`, `VSC-12`, the free-text half of `VSC-20` and the slash-list half of `VSC-01` |
| C021-TC-073 | C021-TS-408 | integration | command | `node scripts/release-check.mjs --target copilot --dry-run`, then without `--dry-run`; `release.json` and `zip.sha256` under `docs/releases/copilot/0.2.1/` | `released` in both runs; `zip.sha256` equals the recorded hash of the Copilot zip and ends with LF | dist | C021-T-010 (dry run), C021-T-011 (real run) | implementer |
| C021-TC-074 | C021-TS-408 | integration | command | `npm view architect-sdd@0.2.1 version`, `git ls-remote --tags origin v0.2.1`, the asset list of the GitHub release; `docs/release-0.2.1-evidence.md` | C021-DOD-011: before the go-ahead the four asset names of C021-REQ-406 and no npm tarball; after it the integrity value on npm equal to that of C021-TC-066, the links, and P-01's go-ahead quoted for each publication | published | C021-T-011 | implementer; P-01 publishes |
| C021-TC-075 | C021-TS-128 | manual | review | record in `docs/chg021-evidence.md` | C021-DOD-012: the nine items of `10-spec/50-interfaces/README.md` §3 against the released code and the files of CHG-010; the conductor's confirmation of the hand-over | review | C021-T-012 | reviewer named by the conductor |
| C021-TC-076 | C021-TS-401 | integration | command | `sdd stale check 021`, `sdd lint`, `sdd archive 021 --dry-run`, `sdd archive 021`, `sdd lint`, `npm run check` | Also: C021-TS-114. DOD-G-06: C021-REQ-103 and C021-REQ-401 in `_living/` in place of the two replaced requirements; DOD-G-03: no error finding that the first lint lacks; DOD-G-07: no open defect | REF-WIN | C021-T-012 | implementer; P-01 confirms the preview |
| C021-TC-077 | C021-TS-114 | integration | script | `tests/unit/check/test-runner.test.ts`, new test | §3.2, cut by length. runner-copy whose relative paths add up to between 61,000 and 64,000 characters with separators: three batches at 30,000 characters, two at the Windows limit; cases: 1; exit code 0, exactly four summaries (three batches, one for the timing file), the sum of `pass` equals the number of files | unit | C021-T-013 | implementer |
| C021-TC-078 | C021-TS-114 | integration | script | `tests/unit/check/test-runner.test.ts`, new test | §3.2, failed batch. cases: 1, on Windows 2. (1) runner-copy with a list of two batches, whose first file fails; exit code other than 0, three summaries, the sum of `fail` is 1, and every other file passes, those of the second batch and the timing file included. (2) Windows only, a batch that does not start: the runner is called with a filter that selects one parallel file and not the timing file, whose run would hide the exit code of the batch, and with one flag whose length the test computes so that the command line of the runner stays below 32,767 characters and that of its batch exceeds it; the output holds the line `running 1 test file(s)` and the code `ENAMETOOLONG`, no summary, exit code other than 0 | unit | C021-T-013 | implementer |
| C021-TC-079 | C021-TS-204 | integration | CLI | `tests/integration/chg021/C021-TC-079.test.ts` | C021-IF-002 §1, status of this change on the archive side. overlap-archive, which gives the warning while change 004 is active; cases: 3 (004 stopped, with and without `--dry-run`; 004 archived under `.sdd/_archive/`, `--dry-run`); ERR-CLI-014 with exit code 2, no WARN-CLI-007 in the output, no file changes | cli | C021-T-005 | implementer |

## 5. Failing first runs (C021-DOD-006)

Each run happens once, in the task that fixes the deviation: the new test file, `src/` as it was before the fix, and the bundle built from it by
`npm test`. The failing test is not committed on its own (`10-strategy.md` §1). The expected failures are readings of the code (C021-AS-01); any
other result is a defect, and the task is set `blocked`.

| Deviation | TC | Rows that have to fail | Failure read from the code | Source |
|---|---|---|---|---|
| D1 | C021-TC-054 | all 8 values | neither command gives ERR-CLI-003; `pack` with the values of rows 4 and 6, and on Windows also row 5, leaves a file whose name starts with `pack-commit-` in `<tmp>/outside` | survey E-02 to E-05, E-07 |
| D2 | C021-TC-055 | both commands | the output has no `Measured` line | survey E-15, E-18 |
| D3 | C021-TC-056 | rows 1 to 3 | the printed line, the Gate log row and the entry carry the phase that the command names; row 4 names the current phase and passes | survey E-19 |
| D4 | C021-TC-057 | all 7 rows of C021-TS-121, all 5 rows of C021-TS-125 | the revise or Stop is accepted and writes; the second Stop adds a row and overwrites the reason | survey E-24, E-25 |

**D1 stays in its temporary folder.** The containment rule of §2.1 is part of the fixture before this run. The entry in
`docs/chg021-evidence.md` holds, besides the output, the target computed for each value and the list of files under `<tmp>` before its
removal. `git status --short` of this repository is the same before and after the run.

## 6. Benchmark of C021-NFR-001 (C021-TC-058)

| Item | Value |
|---|---|
| Series | `estimate` and `gate show`, each with the CLI of this change on the suspended window and the CLI 0.2.0 on the same window when it is active; 1 warm-up and 10 timed runs each |
| Check before timing | each CLI prints a `Measured` line in its workspace, for both commands; without it the benchmark ends with an error |
| Pass | per command, the median of this change is at or under the p95 of 0.2.0; exit code 0 only when both commands pass |
| Place | the working tree of this repository, not the clean checkout; the run that counts at the release commit |
| Result file | four series of 10 times, median, p95, both versions, a verdict per command; added with `git add -f`, since git ignores `bench/results/` |
| A failed verdict | a defect on C021-NFR-001, the task `blocked`; the run is not repeated until it passes |

It is started by itself and is no part of `npm run check`. `node bench/run.mjs --skip-faults` shows that the change of `bench/lib.mjs` leaves
the other benchmarks as they are (C021-T-004).

## 7. Regression set

Selection and reasons: `30-impact/regression-set.md`. This section gives each entry its task.

| Entry | Tests | Task |
|---|---|---|
| §1, fail without an edit | `frontend.test.ts` (C021-TC-059) | C021-T-005 |
| §1, fail without an edit | `C004-TS-148.test.ts` (first test replaced by C021-TC-046, guard test and helpers stay), `C005-TS-129.test.ts`, `version.test.ts` | C021-T-007 |
| §2, header only | `TS-814.test.ts` (C021-TC-014), `C020-TS-129.test.ts`, `C020-TS-137.test.ts` | C021-T-002 |
| §3, line and text pins | `wiring.test.ts`, `constructs.test.ts` | C021-T-005 |
| §3, line and text pins | `cap03/package.test.ts`, `cap06/checklist.test.ts` | C021-T-007 |
| §4, reads this repository's `.sdd/` | `frontend.test.ts`: `20-plan` has to lint without error and warning after its approval | every task, through `npm run check` |
| §5, the test runner | `test-runner.test.ts`: C007-TC-138 stays green with its assertions unchanged, C021-TC-077 and C021-TC-078 are added; one `npm run check` whose coverage step passes in its own batches | C021-T-013 |
| §5, green without an edit | the filters in the Verification section of each task | C021-T-001 to C021-T-007; all of them in C021-TC-061 |

A test of this set that turns red and is named neither in §1 nor in §2 of the regression set is a defect. It is not adapted to the new code.
The paid evals that §5 of the regression set names are not run, but for `TS-817-stop` (C021-TC-069; C021-ADR-002).

## 8. Cases by DoD item

| DoD | Cases |
|---|---|
| C021-DOD-001 | C021-TC-001 to C021-TC-032, run in C021-TC-061 |
| C021-DOD-002 | C021-TC-033 to C021-TC-039, run in C021-TC-061 |
| C021-DOD-003 | C021-TC-040 to C021-TC-045, run in C021-TC-061; containment rule §2.1 |
| C021-DOD-004 | C021-TC-046, C021-TC-048 to C021-TC-051, run in C021-TC-061 |
| C021-DOD-005 | C021-TC-047, C021-TC-052 |
| C021-DOD-006 | C021-TC-054 to C021-TC-057 |
| C021-DOD-007 | C021-TC-058 |
| C021-DOD-009 | C021-TC-062 |
| C021-DOD-010 | C021-TC-061, C021-TC-062, C021-TC-064 to C021-TC-072, the dry run of C021-TC-073 |
| C021-DOD-011 | C021-TC-053, C021-TC-074, the real run of C021-TC-073 |
| C021-DOD-012 | C021-TC-075 |

Inherited items: DOD-G-01 through C021-DOD-001 to C021-DOD-005 and C021-DOD-011, with no scenario at level `eval`; DOD-G-02 C021-TC-061, which
C021-TC-077 and C021-TC-078 make possible; DOD-G-03 C021-TC-076; DOD-G-04 C021-TC-059, C021-TC-063 and C021-TC-079; DOD-G-05 C021-TC-058;
DOD-G-06 and DOD-G-07 C021-TC-076. C021-TC-060 proves an instruction of P-01 and no DoD item. After a new release commit the cases are repeated as `10-strategy.md` §1 says. The demo runs of `10-strategy.md` §4
are no test cases.
