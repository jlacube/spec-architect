---
id: "C008-PLAN-TEST"
artifact: plan/test-plan
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Test plan

Methods, tags and pass rules of each scenario: the head of each capability's `acceptance.md`. Tool commands and run rules:
`10-strategy.md` §1 (rules 9 to 12). Places: C008-ADR-001. Paths in the tables below are relative to `spikes/c008/`
unless they start with `.sdd/`, `.github/`, `tests/` or `bench/`.

## 1. Scope and levels

Every scenario of the four `acceptance.md` files (139) has one test case numbered like it: C008-TC-`<seq>` tests
C008-TS-`<seq>`. C008-TC-901 to C008-TC-915 are second test cases of a scenario: they re-run the checks of
`30-impact/regression-set.md` and take the evidence of the NFRs and of the DoD items that the scenario's own test case
does not carry; each names the scenario whose outcome depends on it. The **Level** column of §4 uses the workspace's
levels; the **Method** column gives the kind of test.

| Level | Meaning | Count | Runner |
|---|---|---|---|
| unit | an in-process computation of a tool with fixed inputs: the percentile computation of the bench, the conclusion step and the effort computation of the report generator; no process started | 7 | spike test command (`node --test`, C008-ADR-002 item 3) |
| integration | a test that starts processes: driver tests, Rust guard tests, parity runs, bench tests, generator tests, the suite test, the stretch server tests, and the repository checks of the regression set | 92 | spike test command; the Rust guard test suite `tools/guard-tests/run.ts` (C008-ADR-003); the parity driver `tools/parity/run.ts`; `npm test`, `npm run check`, `node scripts/check/run.mjs` |
| manual — record inspection | an executed review record of a recorded artefact (`@record`), or of a command output named by a DoD item | 40 | a reviewer who did not produce the record, or P-01 (C008-T-034, C008-T-035, C008-T-036); command checks by the implementer of the task or the conductor |
| manual — probe | a probe on REF-WIN with an executed probe record (`@probe`, C008-ADR-008) | 15 | P-01, or an agent session under P-01's review, in host sessions |

Breakdown by method: Rust guard test 22 (101 Examples rows, C008-T-005), parity run 5, driver test 22, bench test 15,
generator test 16, suite test 1, stretch server test 3, spike tool check 4, repository regression check 4, decision and
computation tests 7, record inspection 36, command check 4, probe 15.

Rules of the plan:

- **Task column.** The tasks that build the test case or run it for its evidence. Every test case run by the spike test
  command (`10-strategy.md` §1 rule 12) has its evidence in one run of that command at commit C in the measurement
  worktree, whose report C008-T-024 commits under `records/test-reports/` (DOD-G-02; C008-DOD-002, C008-DOD-006,
  C008-DOD-009, C008-DOD-010); the rows of §4 name the task that writes each test.
- **Finding test cases** (Q-parity-01). The Rust guard tests and the parity runs of the Rust guard (C008-TC-101 to
  C008-TC-120, C008-TC-149, C008-TC-153 to C008-TC-155) pass for this plan when they ran on REF-WIN and their result is
  in the guard test record or the parity result; a failing case is a finding, weighed by the report (C008-DOD-001,
  C008-DOD-003, C008-DOD-018). When the Rust guard has the REF-WIN build record "not-built", that record stands in their
  place. A reference miss is a spec defect, never a finding (C008-TC-913; C008-DOD-019).
- **Conditional cases.** A conditional `@record` or `@probe` case whose Given did not occur passes with the record that
  shows it; a stretch case passes with `records/stretch-step.md` when the stretch step is not reached (C008-CON-07).
  When the record states "reached, not completed" (Q-stretch-01), C008-TC-314 to C008-TC-318 hold the outcome as it
  stands and do not pass by this plan, and the last Then step of C008-TC-417 is recorded "not passed" (C008-T-035 step
  4); the stretch items, C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417,
  then go to P-01 together at the close as a waiver or a spec revision (C008-T-036; `10-strategy.md` §1 rule 1).
  C008-TC-144 reads its "reached" row in both reached outcomes: the effort record then states the `mcp_server` figure,
  0 when no `mcp_server` session ran (C008-T-014).
- **Not in this plan.** `npm run replay` runs only when a CHG-008 commit changes a corpus, which C008-TC-907 shows does not
  happen (`30-impact/regression-set.md` §4). No case is `@eval`.

## 2. Fixtures

| Fixture | What | Built by | Used by |
|---|---|---|---|
| F1 | Test corpora P1 to P5 and S1 to S3 committed at commit K of a temporary Git repository (CAP-01 acceptance, Shared terms), with the per-case changes the driver tests commit (commit J, uncommitted S4, `notes.txt`) | `tools/test/support/` (C008-T-002) | driver tests |
| F2 | Stub arms named by arm descriptors (C008-IF-010): a Node script that logs process ID, arguments, working folder, environment and standard input and ends as the test sets per case; variants allow-all, deny-all, exit 1, sleep 120 s and 55 s, read-only writer, junction maker, fixture lister, `--version` "stub 1.0.0"; the 13-byte non-program `stub.exe`; the two per-row stubs of the suite test | `tools/test/support/` (C008-T-002, C008-T-004) | driver tests, suite test, dev suite runs |
| F3 | The repository's corpora `tests/guards/path-corpus.json` and `tests/guards/bash-corpus.json` at commit C, with the path fixture of `buildFixture` and the shell fixture of the in-process shell test; before commit C exists, the HEAD of a dev worktree | `tools/lib/corpus.ts`, `tools/lib/fixtures.ts` (C008-T-002) | parity runs, driver tests on the repository's corpora |
| F4 | The row table `tools/guard-tests/rows.ts`: one entry per Examples row (101), Architect input or raw stdin, environment, working folder, expectation and the comparing flag; long values built by code | C008-T-004, C008-T-005 | Rust guard tests, row coverage |
| F5 | Arm descriptors of the measured arms: the Node arm (`sdd.mjs` of commit C, with and without the compile cache), the Bun arm, the Rust guard release build, the Node reference of the same commit | `tools/build/` (C008-T-008), written at commit C by C008-T-024 | parity runs, Rust guard tests, bench session, probes |
| F6 | Bench stub configurations (CAP-02 acceptance, Untagged): sleep and exit code per test, environment logging, a Bun toolchain stub printing "1.1.0" then "1.1.1", a Node stub that writes no cache file, a 13-byte non-program, and a holder process that keeps a file open without delete sharing | `tools/test/support/` (C008-T-006, C008-T-007) | bench tests |
| F7 | The copy of the eight hook inputs of `bench/guards.mjs` in `tools/bench/inputs.ts` (C008-ADR-007) | C008-T-006 | bench tests, bench session |
| F8 | Fixture records under `tools/test/fixtures/records/`, valid against their schemas, giving the base inputs of CAP-04 acceptance; each test varies the copy it uses | C008-T-012 | decision tests, generator tests |
| F9 | A recorded `cargo metadata` document with a procedural-macro chain, a fixture hours log, fixture stretch records of the three outcomes and the five-line sample Rust file, under `tools/test/fixtures/` | C008-T-009, C008-T-014 | licence tests, effort tests |
| F10 | Probe kit `probes/`: the probe repository template `probes/scratch/` (a Git repository with `.sdd/` and `src/`, made outside this repository), the four probe calls and fixed prompts, hook configurations per host and launch form, and the fail-safe stand-ins of C008-ADR-008 (missing executable, text file named `sdd-guard.exe`, EICAR test file created at probe time, Rust guard with `SDD_TEST_FAULT`, `c008-stand-in --sleep`, `probes/node/exit-3.mjs`, `probes/node/sleep.mjs`); fixture answers of the record helper | C008-T-015 | probes, probe-record tests |
| F11 | The measured records of commit C in `records/` (parity, guard tests, timing, build, licence, probes, effort, summary, report) | C008-T-024 to C008-T-033 | record inspections |
| F12 | `.sdd/008-rust-switch-assessment/go-no-go.md` and the message of P-01 that it cites | C008-T-036 | go/no-go inspections |
| F13 | Stretch step only: the Rust sdd-mcp release build and the TypeScript sdd MCP server bundled into `out/ts-mcp/`, each in its own copy of the path fixture | C008-T-022 | stretch server tests, OpenCode probes |

No fixture is written under `tests/`, `bench/` or `src/` (C008-DOD-014, C008-DOD-017). Records are written once, LF only,
with named roots (`10-strategy.md` §1 rule 7).

## 3. Environments

| Environment | Where | State | Used by |
|---|---|---|---|
| E1 | REF-WIN, dev worktree of the latest C008 commit | output into `out/dev/` (ignored), never into `records/`; shell without `NODE_OPTIONS` for bench tests | every test while it is written; dev parity and dev suite runs of the port; the repository checks of C008-TC-903, C008-TC-905 and C008-TC-906 in a dev worktree of the task's commit |
| E2 | REF-WIN, measurement worktree at commit C (`<repository folder>-c008-<8 hex>`, C008-ADR-001) | gate of `30-impact/regression-set.md` §5 passed; shell without `NODE_OPTIONS`; at least 3 GB free; the bench session alone on the machine | the evidence runs: test report, builds, parity results, guard test record, bench session |
| E3 | The six GitHub-hosted runners of C008-ADR-006 (`windows-2025`, `windows-11-arm`, `macos-15-intel`, `macos-15`, `ubuntu-24.04`, `ubuntu-24.04-arm`), workflow `.github/workflows/c008-spike.yml` dispatched with commit C | `main` pushed with P-01's approval (`10-strategy.md` §1 rule 8); pinned toolchains; artifacts kept 90 days | runner builds, runner parity results and warm runs, licence checks |
| E4 | REF-WIN, probe repository outside this repository | Claude Code (with `--debug`), Copilot CLI and, for the stretch step, OpenCode under P-01's own subscriptions; no security setting changed; P-01 told before the EICAR probe | probes |
| E5 | REF-WIN, main working tree | records committed under `records/`; review records under `reviews/`; holds CHG-004's uncommitted edits, so a check of what a CHG-008 task changed reads its commits (`10-strategy.md` §1 rule 6), and the repository checks run in a dev worktree (E1) | record inspections, command checks on commits |

**Cost.** No case is `@eval` and none starts a model session through an API key or the eval runner, so the plan has no
API spend. The host probes use P-01's own host subscriptions (`10-strategy.md` §1 rule 11): about 30 Claude Code and
Copilot CLI sessions of one or two tool calls each for the launch and fail-safe probes (C008-TC-301 to C008-TC-309),
plus repeats of sessions without a tool call, and 2 OpenCode sessions when the stretch step is reached (C008-TC-317,
C008-TC-318); this is subscription use, not API spend. The security probes start no host. The runner jobs run on the free
minutes of the public repository.

## 4. Test cases

### 4.1 C008-CAP-01 — Rust guard spike and parity

| TC | TS | Level | Method | Location | Data | Environment | Executor | Task |
|---|---|---|---|---|---|---|---|---|
| C008-TC-101 | C008-TS-101 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 12 rows; record in `records/guard-tests/` | F4 on the path fixture; F5 Rust guard release build and Node reference of the same commit | E1 during the port; E2 measured run | Rust guard test suite `tools/guard-tests/run.ts` | C008-T-005, C008-T-019, C008-T-025 |
| C008-TC-102 | C008-TS-102 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 raw stdin of path cases PG-245 to PG-248; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-017, C008-T-025 |
| C008-TC-103 | C008-TS-103 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 on the path fixture with its `{repo2}` and `{repolink}` links; F5 Rust guard and Node reference | E1; E2 | Rust guard test suite | C008-T-005, C008-T-018, C008-T-019, C008-T-025 |
| C008-TC-104 | C008-TS-104 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 5 rows; record in `records/guard-tests/` | F4 with the 240-character name built by code; F5 Rust guard and Node reference | E1; E2 | Rust guard test suite | C008-T-005, C008-T-018, C008-T-019, C008-T-025 |
| C008-TC-105 | C008-TS-105 | integration | parity run of the Rust guard (finding) | `tools/parity/run.ts`; result in `records/parity/` (Rust guard, windows-x64) | F3 path corpus at commit C; F5 Rust guard release build | E1 dev parity; E2 measured run | parity driver | C008-T-019, C008-T-021, C008-T-025 |
| C008-TC-106 | C008-TS-106 | integration | Rust guard test, 20 processes at once | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 on the path and shell fixtures, file lists taken before each row; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-020, C008-T-025 |
| C008-TC-107 | C008-TS-107 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 9 rows; record in `records/guard-tests/` | F4 on the shell fixture; F5 Rust guard and Node reference | E1; E2 | Rust guard test suite | C008-T-005, C008-T-020, C008-T-025 |
| C008-TC-108 | C008-TS-108 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 6 rows; record in `records/guard-tests/` | F4 inputs of shell cases BG-271 to BG-273, BG-276, BG-277; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-017, C008-T-020, C008-T-025 |
| C008-TC-109 | C008-TS-109 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 6 rows; record in `records/guard-tests/` | F4 with the 9,997-character command built by code; F5 Rust guard and Node reference | E1; E2 | Rust guard test suite | C008-T-005, C008-T-020, C008-T-025 |
| C008-TC-110 | C008-TS-110 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 input of shell case BG-374 with four `CLAUDE_PLUGIN_DATA` states; F5 Rust guard and Node reference | E1; E2 | Rust guard test suite | C008-T-005, C008-T-020, C008-T-025 |
| C008-TC-111 | C008-TS-111 | integration | Rust guard test, comparing | `tools/guard-tests/rows.ts`, 3 rows; record in `records/guard-tests/` | F4 with three working folders; F5 Rust guard and Node reference | E1; E2 | Rust guard test suite | C008-T-005, C008-T-020, C008-T-025 |
| C008-TC-112 | C008-TS-112 | integration | parity run of the Rust guard (finding) | `tools/parity/run.ts`; result in `records/parity/` (Rust guard, windows-x64) | F3 shell corpus at commit C; F5 Rust guard release build | E1 dev parity; E2 measured run | parity driver | C008-T-020, C008-T-021, C008-T-025 |
| C008-TC-113 | C008-TS-113 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 on the path and shell fixtures; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-020, C008-T-025 |
| C008-TC-114 | C008-TS-114 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 with the 1 MiB content built by code; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-025 |
| C008-TC-115 | C008-TS-115 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 1 row; record in `records/guard-tests/` | F4 with `SDD_DEBUG` "1" in the guard's environment; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-025 |
| C008-TC-116 | C008-TS-116 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 5 rows; record in `records/guard-tests/` | F4 on the path and shell fixtures; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-020, C008-T-025 |
| C008-TC-117 | C008-TS-117 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 2 rows; record in `records/guard-tests/` | F4 with long targets built by code; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-020, C008-T-025 |
| C008-TC-118 | C008-TS-118 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 3 rows; record in `records/guard-tests/` | F4 with line breaks in the target; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-020, C008-T-025 |
| C008-TC-119 | C008-TS-119 | integration | Rust guard test, fault seam | `tools/guard-tests/rows.ts`, 2 rows; record in `records/guard-tests/` | F4 with `SDD_TEST_FAULT` "hook-decision-throw" in the Rust slot only; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-016, C008-T-025 |
| C008-TC-120 | C008-TS-120 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 3 rows; record in `records/guard-tests/` | F4 with 0 bytes and a UTF-8 byte order mark on standard input; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-017, C008-T-025 |
| C008-TC-121 | C008-TS-121 | integration | driver test | `tools/test/driver-run.test.ts` | F1; F2 allow-all stub arm | E1; E2 in the test report run | spike test command | C008-T-002 |
| C008-TC-122 | C008-TS-122 | integration | driver test, 2 rows | `tools/test/driver-run.test.ts` | F1 with P5 raw stdin "" and a 1 MiB JSON object; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-123 | C008-TS-123 | integration | driver test | `tools/test/driver-run.test.ts` | F1; F2 non-program `stub.exe` of 13 bytes | E1; E2 | spike test command | C008-T-002 |
| C008-TC-124 | C008-TS-124 | integration | driver test | `tools/test/driver-run.test.ts` | F3 repository corpora; F2 stub arm | E1; E2 | spike test command | C008-T-002 |
| C008-TC-125 | C008-TS-125 | integration | driver test | `tools/test/driver-run.test.ts` | F3 path cases; F2 fixture-lister stub | E1; E2 | spike test command | C008-T-002 |
| C008-TC-126 | C008-TS-126 | integration | driver test | `tools/test/driver-run.test.ts` | F3; F2 two stub arms A and B | E1; E2 | spike test command | C008-T-002 |
| C008-TC-127 | C008-TS-127 | integration | driver test | `tools/test/driver-run.test.ts` | F1 with P5 raw stdin "{repo}"; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-128 | C008-TS-128 | integration | driver test | `tools/test/driver-run.test.ts` | F1 with the env object of S1; parent environment with `SDD_DEBUG`, `SDD_TEST_FAULT`, `PROBE_KEEP`, `PROBE_DROP`; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-129 | C008-TS-129 | integration | driver test, 3 rows | `tools/test/driver-run.test.ts` | F1 with three env variants of S1; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-130 | C008-TS-130 | integration | driver test | `tools/test/driver-run.test.ts` | F1 with `PROBE_X` on S1 only; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-131 | C008-TS-131 | integration | driver test, 16 rows | `tools/test/driver-run.test.ts` | F1; F2 stub set per row for S1 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-132 | C008-TS-132 | integration | driver test, about 2 minutes | `tools/test/driver-run.test.ts` | F1; F2 stub sleeping 120 s for S2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-133 | C008-TS-133 | integration | driver test, about 1 minute | `tools/test/driver-run.test.ts` | F1; F2 stub sleeping 55 s for S2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-134 | C008-TS-134 | integration | driver test, 4 rows | `tools/test/driver-result.test.ts`; listing of `sdd-guard-*` folders under the temporary folder before and after | F1; F2 allow-all, non-program, sleep 120 s and read-only writer | E1; E2 | spike test command | C008-T-003 |
| C008-TC-135 | C008-TS-135 | integration | driver test (C008-ERR-003) | `tools/test/driver-run.test.ts` | F1 with a shell corpus "{" committed at K; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-136 | C008-TS-136 | integration | driver test | `tools/test/driver-result.test.ts` | F1; F2 junction maker; folder D outside the temporary folder holding `keep.txt` | E1; E2 | spike test command | C008-T-003 |
| C008-TC-137 | C008-TS-137 | integration | driver test, 3 rows | `tools/test/driver-run.test.ts` | F1; F2 allow-all, deny-all and exit 1 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-138 | C008-TS-138 | integration | driver test | `tools/test/driver-run.test.ts` | F1 at commit K; F2 answering `--version` with "stub 1.0.0" | E1; E2 | spike test command | C008-T-002 |
| C008-TC-139 | C008-TS-139 | integration | parity run of the Node arm | `tools/test/driver-result.test.ts` (dev); result in `records/parity/` (Node arm, windows-x64) | F3 both corpora, case counts taken from the two files at the commit; F5 Node arm | E1 dev; E2 measured run | parity driver | C008-T-003, C008-T-025 |
| C008-TC-140 | C008-TS-140 | integration | two parity runs of the Node arm | `tools/test/driver-result.test.ts` (dev); two results in `records/parity/` | F3 at commit C; F5 Node arm | E1 dev; E2 measured runs | parity driver | C008-T-003, C008-T-025 |
| C008-TC-141 | C008-TS-141 | manual | record inspection | review record in `reviews/` | F11 REF-WIN parity results and build records of commit C, `records/assessment-summary.json` | E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-023, C008-T-025, C008-T-034 |
| C008-TC-142 | C008-TS-142 | manual | record inspection, 10 rows | review record in `reviews/` | F11 runner parity results and build records of the measured workflow run | E3 produced; E5 reviewed | reviewer: an agent session that did not produce the records, or P-01 | C008-T-010, C008-T-027, C008-T-034 |
| C008-TC-143 | C008-TS-143 | manual | record inspection, conditional | review record in `reviews/` | F11 runner build records and parity results | E3 produced; E5 reviewed | reviewer: an agent session that did not produce the records, or P-01 | C008-T-010, C008-T-027, C008-T-034 |
| C008-TC-144 | C008-TS-144 | manual | record inspection, 2 rows (one occurs) | review record in `reviews/` | F11 effort record of commit C; `records/hours-log.md` with its end-of-port line; `records/stretch-step.md`, whose outcome selects the row | E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-001, C008-T-014, C008-T-021, C008-T-032, C008-T-034 |
| C008-TC-145 | C008-TS-145 | manual | record inspection with recount | review record in `reviews/`; recount by the Grep count of "." | F11 effort record; `tools/effort/ported.ts`; checkout of the commit the record names | E2 recount; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-014, C008-T-021, C008-T-032, C008-T-034 |
| C008-TC-146 | C008-TS-146 | manual | record inspection with sample count | review record in `reviews/`; tool check in `tools/test/effort.test.ts` | F9 five-line sample Rust file; F11 effort record | E1 tool check; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-014, C008-T-032, C008-T-034 |
| C008-TC-147 | C008-TS-147 | manual | record inspection, 3 rows (row 2 occurs, Q-authoring-01) | review record in `reviews/` | F11 effort record; authoring line of `records/hours-log.md` | E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-001, C008-T-014, C008-T-032, C008-T-034 |
| C008-TC-148 | C008-TS-148 | manual | record inspection, 2 rows (row 2 when the stretch step is reached) | review record in `reviews/`; tool check in `tools/test/licence.test.ts` | F9 recorded `cargo metadata`; `cargo metadata` of each release build of commit C; `records/licence/`, `records/effort/` | E2, E3 builds; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-009, C008-T-014, C008-T-032, C008-T-034 |
| C008-TC-149 | C008-TS-149 | integration | Rust guard test, Node reference not run | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 on the path fixture with four argument vectors; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-016, C008-T-025 |
| C008-TC-150 | C008-TS-150 | integration | driver test, 4 rows (C008-ERR-005) | `tools/test/driver-run.test.ts` | F1; four faulty arm descriptors | E1; E2 | spike test command | C008-T-002 |
| C008-TC-151 | C008-TS-151 | integration | driver test, 2 rows (C008-ERR-004) | `tools/test/driver-result.test.ts` | F1 with an uncommitted case S4, and commit J without P5; F2 | E1; E2 | spike test command | C008-T-003 |
| C008-TC-152 | C008-TS-152 | integration | driver test (C008-ERR-006) | `tools/test/driver-run.test.ts` | F1; `TEMP` and `TMP` naming a file in test folder B; F2 | E1; E2 | spike test command | C008-T-002 |
| C008-TC-153 | C008-TS-153 | integration | Rust guard test | `tools/guard-tests/rows.ts`, 5 rows; record in `records/guard-tests/` | F4 with line breaks and U+2028 in the target; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-019, C008-T-020, C008-T-025 |
| C008-TC-154 | C008-TS-154 | integration | Rust guard test, fault seam | `tools/guard-tests/rows.ts`, 4 rows; record in `records/guard-tests/` | F4 with `SDD_TEST_FAULT` lists in the Rust slot; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-016, C008-T-025 |
| C008-TC-155 | C008-TS-155 | integration | Rust guard test, fault seam | `tools/guard-tests/rows.ts`, 7 rows; record in `records/guard-tests/` | F4 with seven `SDD_TEST_FAULT` values and argument vectors; F5 Rust guard | E1; E2 | Rust guard test suite | C008-T-005, C008-T-016, C008-T-019, C008-T-025 |
| C008-TC-156 | C008-TS-156 | integration | driver test | `tools/test/driver-result.test.ts` | F1 at K with an uncommitted `notes.txt`; F2 allow-all | E1; E2 | spike test command | C008-T-003 |

### 4.2 C008-CAP-02 — Measurement of the arms

| TC | TS | Level | Method | Location | Data | Environment | Executor | Task |
|---|---|---|---|---|---|---|---|---|
| C008-TC-201 | C008-TS-201 | manual | record inspection | review record in `reviews/`; tool check in `tools/test/build-record.test.ts` | F11 REF-WIN build records of the Bun arm and of `sdd.mjs`, with the `git status --porcelain -- src` output | E2 built; E5 reviewed | reviewer: an agent session that did not produce the records, or P-01 | C008-T-008, C008-T-023, C008-T-024, C008-T-034 |
| C008-TC-202 | C008-TS-202 | manual | record inspection | review record in `reviews/`; tool check in `tools/test/build-record.test.ts` | F11 Bun build record; main working tree with uncommitted CHG-004 edits under `src/` | E2 built; E5 reviewed | reviewer: an agent session that did not produce the records, or P-01 | C008-T-008, C008-T-024, C008-T-034 |
| C008-TC-203 | C008-TS-203 | manual | record inspection, conditional, 2 rows | review record in `reviews/` | F11 REF-WIN parity results, timing records and build records | E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-025, C008-T-026, C008-T-034 |
| C008-TC-204 | C008-TS-204 | manual | record inspection, conditional | review record in `reviews/` | F11 runner build record of the Bun arm for Linux arm64; REF-WIN records of the Bun arm | E3, E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-027, C008-T-034 |
| C008-TC-205 | C008-TS-205 | manual | record inspection | review record in `reviews/` | F11 warm timing records, one per configuration whose arm built (four when every arm built); export of the REF-WIN System event log (event 6005) over the session | E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-026, C008-T-034 |
| C008-TC-206 | C008-TS-206 | manual | record inspection, conditional | review record in `reviews/` | F11 warm timing records | E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-026, C008-T-034 |
| C008-TC-207 | C008-TS-207 | integration | bench test | `tools/test/bench-warm.test.ts` | F6 stub sleeping 200 ms; F7 | E1; E2 in the test report run | spike test command | C008-T-006 |
| C008-TC-208 | C008-TS-208 | integration | bench test | `tools/test/bench-warm.test.ts` | F6 stub sleeping 0 ms; F7 | E1; E2 | spike test command | C008-T-006 |
| C008-TC-209 | C008-TS-209 | manual | record inspection | review record in `reviews/` | F11 warm timing records of the bench session, one per configuration whose arm built (four when every arm built) | E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-026, C008-T-034 |
| C008-TC-210 | C008-TS-210 | integration | bench test | `tools/test/bench-warm.test.ts` | F5 Node arm `sdd.mjs` on REF-WIN's Node (v22.13.0 or the version then installed); empty cache folder F | E1; E2 | spike test command | C008-T-006 |
| C008-TC-211 | C008-TS-211 | integration | bench test | `tools/test/bench-warm.test.ts` | F5 Node arm; parent `NODE_COMPILE_CACHE` naming an empty folder G | E1; E2 | spike test command | C008-T-006 |
| C008-TC-212 | C008-TS-212 | unit | computation test, 5 rows | `tools/test/bench-warm.test.ts` | the run-time lists of the Examples rows | E1; E2 | spike test command | C008-T-006 |
| C008-TC-213 | C008-TS-213 | integration | bench test, 2 rows | `tools/test/bench-warm.test.ts`, `tools/test/bench-cold.test.ts` | F6 stub in a session with identifier S; F7 | E1; E2 | spike test command | C008-T-006, C008-T-007 |
| C008-TC-214 | C008-TS-214 | manual | record inspection | review record in `reviews/` | F11 eight REF-WIN timing records | E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-026, C008-T-034 |
| C008-TC-215 | C008-TS-215 | integration | bench test | `tools/test/bench-cold.test.ts` | F6 stub; listing of the copy folder before the run; F7 | E1; E2 | spike test command | C008-T-007 |
| C008-TC-216 | C008-TS-216 | integration | bench test | `tools/test/bench-cold.test.ts` | F5 the two Node configurations on REF-WIN's Node | E1; E2 | spike test command | C008-T-007 |
| C008-TC-217 | C008-TS-217 | manual | record inspection | review record in `reviews/` | F11 cold timing records, one per configuration whose arm built (four when every arm built) | E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-026, C008-T-034 |
| C008-TC-218 | C008-TS-218 | integration | bench test | `tools/test/bench-cold.test.ts` | F6 stub; F5 compile-cache configuration | E1; E2 | spike test command | C008-T-007 |
| C008-TC-219 | C008-TS-219 | integration | bench test | `tools/test/bench-cold.test.ts` | F6 stub ending with exit 1 | E1; E2 | spike test command | C008-T-007 |
| C008-TC-220 | C008-TS-220 | manual | record inspection | review record in `reviews/`; run page of `.github/workflows/c008-spike.yml` | F11 runner build records of the measured run at commit C (the dry run is no evidence) | E3; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-010, C008-T-011, C008-T-027, C008-T-034 |
| C008-TC-221 | C008-TS-221 | manual | record inspection | review record in `reviews/`; artifacts of the workflow run | F11 build records with the outcome "built"; the downloaded executables | E3, E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-008, C008-T-024, C008-T-027, C008-T-034 |
| C008-TC-222 | C008-TS-222 | manual | record inspection, conditional | review record in `reviews/`; job logs of the workflow run | F11 build records "not-built", or twelve built | E3, E2; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-008, C008-T-011, C008-T-024, C008-T-027, C008-T-034 |
| C008-TC-223 | C008-TS-223 | manual | record inspection, 3 rows | review record in `reviews/` | F11 runner warm timing records | E3; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-010, C008-T-027, C008-T-034 |
| C008-TC-224 | C008-TS-224 | integration | bench test (C008-ERR-007) | `tools/test/bench-warm.test.ts` | F6 Bun stub ending with exit 1, Rust stub; F5 two Node configurations | E1; E2 | spike test command | C008-T-006 |
| C008-TC-225 | C008-TS-225 | integration | bench test (C008-ERR-008) | `tools/test/bench-warm.test.ts` | F6 Node stub that writes no cache file; empty cache folder F | E1; E2 | spike test command | C008-T-006 |
| C008-TC-226 | C008-TS-226 | integration | bench test (C008-ERR-009) | `tools/test/bench-warm.test.ts` | F6 Bun toolchain stub printing "1.1.0", then "1.1.1" | E1; E2 | spike test command | C008-T-006 |
| C008-TC-227 | C008-TS-227 | integration | bench test, 3 rows | `tools/test/bench-cold.test.ts` | F6 stub and holder process; F5 compile-cache configuration | E1; E2 | spike test command | C008-T-007 |
| C008-TC-228 | C008-TS-228 | integration | bench test, 5 rows | `tools/test/bench-warm.test.ts`, `tools/test/bench-cold.test.ts` | F6 environment-logging stubs; parent environment with `NODE_COMPILE_CACHE`, `SDD_DEBUG`, `SDD_TEST_FAULT` | E1; E2 | spike test command | C008-T-006, C008-T-007 |
| C008-TC-229 | C008-TS-229 | integration | bench test (C008-ERR-007) | `tools/test/bench-cold.test.ts` | F6 13-byte non-program as the Rust configuration, and a stub timed after it | E1; E2 | spike test command | C008-T-007 |

### 4.3 C008-CAP-03 — Host launch and fail-safe probes

| TC | TS | Level | Method | Location | Data | Environment | Executor | Task |
|---|---|---|---|---|---|---|---|---|
| C008-TC-301 | C008-TS-301 | manual | probe, 8 rows | launch probe records in `records/probes/`, logs in `records/probes/evidence/`; configurations in `probes/claude-code/`, `probes/copilot-cli/` | F10 probe repository and probe calls; F5 REF-WIN builds of commit C, or their build records "not-built" | E4 | P-01 or an agent session under P-01's review | C008-T-028 |
| C008-TC-302 | C008-TS-302 | manual | probe, 4 rows, Claude Code `--debug`, exec and shell forms | `records/probes/`, `records/probes/evidence/` | F10; F5 REF-WIN builds | E4 | P-01 or an agent session under P-01's review | C008-T-028 |
| C008-TC-303 | C008-TS-303 | manual | probe, 4 rows, Copilot CLI with its log | `records/probes/`, `records/probes/evidence/` | F10; F5 REF-WIN builds | E4 | P-01 or an agent session under P-01's review | C008-T-028 |
| C008-TC-304 | C008-TS-304 | manual | probe record, conditional | `records/probes/`; review record in `reviews/` | F10; host logs of the launch probes | E4; E5 | P-01 or an agent session under P-01's review; reviewer for the review record | C008-T-028, C008-T-034 |
| C008-TC-305 | C008-TS-305 | manual | probe, 10 rows, native hook command (C008-ADR-008 table) | fail-safe records in `records/probes/`, evidence in `records/probes/evidence/`; steps in `probes/README.md` | F10 native stand-ins, the EICAR file created at probe time and never committed; F5 Rust guard REF-WIN build | E4 | P-01 or an agent session under P-01's review | C008-T-029 |
| C008-TC-306 | C008-TS-306 | manual | probe, 6 rows, Node hook command | `records/probes/`, `records/probes/evidence/` | F10 `probes/node/exit-3.mjs`, `probes/node/sleep.mjs`, a missing script path | E4 | P-01 or an agent session under P-01's review | C008-T-029 |
| C008-TC-307 | C008-TS-307 | manual | probe record, 4 rows (cannot-occur) | `records/probes/` | F10 | E4 | P-01 or an agent session under P-01's review | C008-T-029 |
| C008-TC-308 | C008-TS-308 | manual | probe-record inspection | review record in `reviews/`; tool check in `tools/test/probe-record.test.ts` | F10 fixture answers; the fail-safe probe records | E1 tool check; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-015, C008-T-029, C008-T-034 |
| C008-TC-309 | C008-TS-309 | manual | probe, 4 rows, timeout | `records/probes/`, `records/probes/evidence/` | F10 `c008-stand-in --sleep` 15 s, 660 s and 60 s; hook entries with and without a timeout | E4 | P-01 or an agent session under P-01's review | C008-T-029 |
| C008-TC-310 | C008-TS-310 | manual | probe, 4 rows, security; no host | security records in `records/probes/`, `Zone.Identifier` and the controls' messages in `records/probes/evidence/` | F5 REF-WIN builds; the `c008-windows-x64` artifact downloaded with a browser, extracted with Explorer and checked against the SHA-256 of its build record | E4 | agent session under P-01's review; P-01 for the browser download | C008-T-030 |
| C008-TC-311 | C008-TS-311 | manual | probe-record inspection | review record in `reviews/`; tool check in `tools/test/probe-record.test.ts` | F10 fixture answers; the four security probe records | E1 tool check; E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-015, C008-T-030, C008-T-034 |
| C008-TC-312 | C008-TS-312 | manual | probe | `Get-Item -Stream Zone.Identifier` output in `records/probes/evidence/`; review record in `reviews/` | the built and the downloaded Rust guard before their first run | E4; E5 | agent session under P-01's review; reviewer for the review record | C008-T-030, C008-T-034 |
| C008-TC-313 | C008-TS-313 | manual | probe record, conditional | `records/probes/`; review record in `reviews/` | Defender detection history (`Get-MpThreatDetection`), SmartScreen and Smart App Control messages | E4; E5 | agent session under P-01's review; reviewer for the review record | C008-T-030, C008-T-034 |
| C008-TC-314 | C008-TS-314 | integration | stretch server test | `tools/test/stretch-mcp.test.ts`; when not reached, `records/stretch-step.md` | F13 Rust sdd-mcp release build | E1; E2 in the test report run | spike test command | C008-T-022 |
| C008-TC-315 | C008-TS-315 | integration | stretch server test, 4 rows | `tools/test/stretch-mcp.test.ts`; when not reached, `records/stretch-step.md` | F13 both servers, each in its own copy of the path fixture | E1; E2 | spike test command | C008-T-022 |
| C008-TC-316 | C008-TS-316 | integration | stretch server test, 3 rows | `tools/test/stretch-mcp.test.ts`; when not reached, `records/stretch-step.md` | F13 both servers with hostile paths | E1; E2 | spike test command | C008-T-022 |
| C008-TC-317 | C008-TS-317 | manual | probe (stretch step) | OpenCode records in `records/probes/`, evidence in `records/probes/evidence/`; when not reached, `records/stretch-step.md` | F10 configuration in `probes/opencode/`; F13 Rust sdd-mcp build | E4 | P-01 or an agent session under P-01's review | C008-T-031 |
| C008-TC-318 | C008-TS-318 | manual | probe (stretch step) | `records/probes/`, `records/probes/evidence/`; when not reached, `records/stretch-step.md` | F10 the same configuration with the server's executable renamed away | E4 | P-01 or an agent session under P-01's review | C008-T-031 |

### 4.4 C008-CAP-04 — Assessment report and decision

| TC | TS | Level | Method | Location | Data | Environment | Executor | Task |
|---|---|---|---|---|---|---|---|---|
| C008-TC-401 | C008-TS-401 | unit | decision test, 9 rows | `tools/test/report-decide.test.ts` | F8 base inputs varied per row | E1; E2 in the test report run | spike test command | C008-T-012 |
| C008-TC-402 | C008-TS-402 | integration | generator test, 4 rows | `tools/test/report-render.test.ts` | F8 sets giving each conclusion | E1; E2 | spike test command | C008-T-013 |
| C008-TC-403 | C008-TS-403 | manual | record inspection | review record in `reviews/` | `records/assessment-report.md`; Gate log of `.sdd/008-rust-switch-assessment/change.md`; dates of the cited records | E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-404 | C008-TS-404 | unit | decision test, 15 rows | `tools/test/report-decide.test.ts` | F8 inputs of the Rust guard varied per row | E1; E2 | spike test command | C008-T-012 |
| C008-TC-405 | C008-TS-405 | unit | decision test, 7 rows | `tools/test/report-decide.test.ts` | F8 base inputs varied per row | E1; E2 | spike test command | C008-T-012 |
| C008-TC-406 | C008-TS-406 | integration | generator test, 3 rows (C008-ERR-012) | `tools/test/report-decide.test.ts` | F8 with mixed, changed or refused-reference sessions | E1; E2 | spike test command | C008-T-012 |
| C008-TC-407 | C008-TS-407 | unit | decision test, 6 rows | `tools/test/report-decide.test.ts` | F8 base inputs varied per row | E1; E2 | spike test command | C008-T-012 |
| C008-TC-408 | C008-TS-408 | integration | generator test, 2 rows (C008-ERR-012) | `tools/test/report-decide.test.ts` | F8 with a Bun record of another session, or a refused reference | E1; E2 | spike test command | C008-T-012 |
| C008-TC-409 | C008-TS-409 | unit | decision test, 7 rows | `tools/test/report-decide.test.ts` | F8 base inputs varied per row | E1; E2 | spike test command | C008-T-012 |
| C008-TC-410 | C008-TS-410 | integration | generator test | `tools/test/report-render.test.ts` | F8 set giving partial | E1; E2 | spike test command | C008-T-013 |
| C008-TC-411 | C008-TS-411 | integration | generator test | `tools/test/report-render.test.ts` | F8 complete set under a test folder | E1; E2 | spike test command | C008-T-013 |
| C008-TC-412 | C008-TS-412 | manual | record inspection | review record in `reviews/` | `records/assessment-report.md` at its commit and every record path it gives | E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-413 | C008-TS-413 | integration | generator test | `tools/test/report-render.test.ts` | F8 base inputs | E1; E2 | spike test command | C008-T-013 |
| C008-TC-414 | C008-TS-414 | integration | generator test, 2 rows | `tools/test/report-render.test.ts` | F8 sets giving Rust go and no-go | E1; E2 | spike test command | C008-T-013 |
| C008-TC-415 | C008-TS-415 | integration | generator test | `tools/test/report-render.test.ts` | F8 parity results with cases PG-120, BG-300 and BG-010 differing | E1; E2 | spike test command | C008-T-013 |
| C008-TC-416 | C008-TS-416 | integration | generator test | `tools/test/report-render.test.ts` | F8 parity results with 0 differing decisions | E1; E2 | spike test command | C008-T-013 |
| C008-TC-417 | C008-TS-417 | manual | record inspection, 2 rows (one occurs; with "reached, not completed" the "reached" row is read and its last Then step is recorded "not passed", C008-T-035 step 4) | review record in `reviews/` | `records/assessment-report.md`; `records/stretch-step.md` | E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-418 | C008-TS-418 | manual | record inspection | review record in `reviews/` | `records/assessment-report.md`; the build records it cites; C008-R-001, C008-R-002 | E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-419 | C008-TS-419 | unit | computation test, 3 rows | `tools/test/report-decide.test.ts` | the hours and line counts of the Examples rows | E1; E2 | spike test command | C008-T-012 |
| C008-TC-420 | C008-TS-420 | manual | record inspection with recount | review record in `reviews/`; recount of `src/` by the Grep count of "." | `records/assessment-report.md`; the effort record it cites; checkout of commit C | E2 recount; E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-421 | C008-TS-421 | manual | record inspection with recount | review record in `reviews/`; recount by the commands the report gives | `records/assessment-report.md`; checkout of commit C | E2 recount; E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-422 | C008-TS-422 | manual | record inspection, 3 rows (row 2 occurs) | review record in `reviews/` | `records/assessment-report.md`; the effort record | E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-033, C008-T-035 |
| C008-TC-423 | C008-TS-423 | manual | record inspection | review record in `reviews/` | F12 | E5 | conductor writes the record; reviewer checks it | C008-T-036, C008-T-037 |
| C008-TC-424 | C008-TS-424 | manual | record inspection | review record in `reviews/` | F12; the conversation or Gate log the record cites | E5 | reviewer: an agent session that did not write the record, or P-01 | C008-T-036 |
| C008-TC-425 | C008-TS-425 | manual | record inspection, conditional | review record in `reviews/` | F12 | E5 | reviewer: an agent session that did not write the record, or P-01 | C008-T-036 |
| C008-TC-426 | C008-TS-426 | manual | record inspection, conditional | review record in `reviews/` | F12 | E5 | reviewer: an agent session that did not write the record, or P-01 | C008-T-036 |
| C008-TC-427 | C008-TS-427 | manual | record inspection, conditional, 3 rows | review record in `reviews/` | F12 with its inheritance table | E5 | reviewer: an agent session that did not write the record, or P-01 | C008-T-036 |
| C008-TC-428 | C008-TS-428 | manual | record inspection, conditional | review record in `reviews/` | F12 | E5 | reviewer: an agent session that did not write the record, or P-01 | C008-T-036 |
| C008-TC-429 | C008-TS-429 | integration | generator test, 2 rows | `tools/test/report-decide.test.ts` | F8 with a REF-WIN build record "not-built" and the records it rules out removed | E1; E2 | spike test command | C008-T-012 |
| C008-TC-430 | C008-TS-430 | integration | generator test, 8 rows (C008-ERR-010, C008-ERR-011, C008-ERR-013) | `tools/test/report-decide.test.ts` | F8 complete set with the row's change | E1; E2 | spike test command | C008-T-012 |
| C008-TC-431 | C008-TS-431 | integration | generator test, 2 rows | `tools/test/report-decide.test.ts` | F8 with an effort record of 0 and of 1 ported line | E1; E2 | spike test command | C008-T-012 |
| C008-TC-432 | C008-TS-432 | integration | generator test | `tools/test/report-render.test.ts` | F8 with a guard test record of 40 rows, 2 failing | E1; E2 | spike test command | C008-T-013 |
| C008-TC-433 | C008-TS-433 | integration | generator test | `tools/test/report-render.test.ts` | F8 with a guard test record whose rows all pass | E1; E2 | spike test command | C008-T-013 |
| C008-TC-434 | C008-TS-434 | integration | generator test, 4 rows (C008-ERR-011, C008-ERR-013, C008-ERR-014) | `tools/test/report-decide.test.ts` | F8 with a guard test record of another build or commit, missing, or holding a reference miss | E1; E2 | spike test command | C008-T-012 |
| C008-TC-435 | C008-TS-435 | integration | generator test, 2 rows | `tools/test/report-decide.test.ts` | F8 with a refused warm record of a native arm | E1; E2 | spike test command | C008-T-012 |
| C008-TC-436 | C008-TS-436 | integration | suite test, 5 rows | `tools/test/guard-suite.test.ts` | F2 two per-row stubs, one in the Rust slot and one as the Node reference | E1; E2 | spike test command | C008-T-004 |

### 4.5 Regression set, NFR and DoD checks

| TC | TS | Level | Method | Location | Data | Environment | Executor | Task |
|---|---|---|---|---|---|---|---|---|
| C008-TC-901 | C008-TS-139 | integration | repository regression check (`30-impact/regression-set.md` §2, §5 item 2): the in-process corpus tests that the Node arm's parity result must match | `tests/guards/*.test.ts` by `npm test -- guards` | the corpora and `src/cli/writing-commands.ts` at the commit under test | E1 after the CHG-004 writing rows; E2 gate at commit C | implementer of the task | C008-T-021, C008-T-023 |
| C008-TC-902 | C008-TS-139 | integration | parity run of the Node arm without the compile cache, 0 differing decisions (C008-NFR-301, C008-DOD-013) | `tools/parity/run.ts`; result in `records/parity/`, dev result in `out/dev/` | F3 both corpora; F5 Node arm `sdd.mjs` of commit C | E1 dev; E2 measured run | parity driver | C008-T-003, C008-T-025 |
| C008-TC-903 | C008-TS-141 | integration | repository regression check (`30-impact/regression-set.md` §3, §4, §5 item 3): `sdd.mjs` is the restored shipped bundle of the commit | `npm run check` (its ten steps, the whole `npm test` included), then `git status --porcelain` empty, in a worktree, never in the main working tree, which holds CHG-004's uncommitted edits | a dev worktree of the C008-T-001 commit, with `spikes/c008/` present; at the gate, the measurement worktree at commit C | E1 dev worktree of the C008-T-001 commit; E2 once, before the first measured run | implementer of the task | C008-T-001, C008-T-023 |
| C008-TC-904 | C008-TS-202 | manual | command check (`30-impact/regression-set.md` §5 item 1) | `git status --porcelain -- src tests/guards plugins/architect/scripts/sdd.mjs`; output in `records/freeze.txt` | the measurement worktree at commit C | E2 | implementer of the task | C008-T-023 |
| C008-TC-905 | C008-TS-220 | integration | repository regression check (`30-impact/regression-set.md` §2, §3, §5 item 2) | `npm test -- cap11`: the files `TS-1101`, `TS-1103` to `TS-1105`, `TS-1120` and `TS-1125` under `tests/integration/cap11/` | `.github/workflows/c008-spike.yml` beside `check.yml`; the corpora at the commit under test | E1 dev worktree of the C008-T-010 commit and of each workflow fix commit of C008-T-011, before its push request; E2 gate at commit C | implementer of the task | C008-T-010, C008-T-011, C008-T-023 |
| C008-TC-906 | C008-TS-220 | integration | repository regression check, PLG-CI-001 (`30-impact/regression-set.md` §3) | `node scripts/check/run.mjs`; `git show --name-only --format= <commit>` of each commit of the task lists no `check.yml` | `.github/workflows/c008-spike.yml` with `workflow_dispatch` as its only trigger | E1 dev worktree of the task's commit; for C008-T-011, of each workflow fix commit before its push request | implementer of the task | C008-T-010, C008-T-011 |
| C008-TC-907 | C008-TS-201 | manual | command check (C008-NFR-401, C008-DOD-014, C008-DOD-017) | `git log --name-only --format=%s --grep="^C008-T-" <G3 approval commit>..HEAD -- src plugins scripts package.json`, then the same with `-- tests/guards bench`; outputs in `dod-evidence.md` | the C008 task commits from the G3 approval to the final implementation commit | E5 | implementer of the task | C008-T-036 |
| C008-TC-908 | C008-TS-148 | integration | spike tool check and licence runs (C008-NFR-801, C008-DOD-015) | `tools/licence/`, `tools/test/licence.test.ts`; outputs in `records/licence/` per platform target | F9 recorded `cargo metadata`; the release builds of commit C per target, the stretch server when built | E1 tool tests; E2; E3 | spike test command; licence tool | C008-T-009, C008-T-024, C008-T-027, C008-T-032 |
| C008-TC-909 | C008-TS-218 | manual | command check (C008-DOD-016) | listing of `sdd-guard-*` folders, fresh copies and cache folders under the temporary folder; `records/temp-listing.txt` | REF-WIN after the last parity run and the last cold run at commit C | E2 | implementer of the task | C008-T-026 |
| C008-TC-910 | C008-TS-423 | manual | command check (DOD-G-03, DOD-G-06) | `sdd lint 008`, `sdd status`, `sdd stale check 008`, `sdd archive 008 --dry-run` | `.sdd/008-rust-switch-assessment/` with `go-no-go.md`; no spike file in a phase folder | E5 | conductor | C008-T-036, C008-T-037 |
| C008-TC-911 | C008-TS-207 | integration | spike tool check, bench inputs (C008-ADR-007 item 2) | `tools/test/bench-inputs.test.ts` | F7; the blob of `bench/guards.mjs` at the commit under test | E1; E2 in the test report run | spike test command | C008-T-006, C008-T-024 |
| C008-TC-912 | C008-TS-436 | integration | spike tool check, row coverage (C008-ADR-003 item 4) | `tools/test/guard-rows-coverage.test.ts` | F4; the Examples tables of `10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md` | E1; E2 | spike test command | C008-T-004, C008-T-005 |
| C008-TC-913 | C008-TS-436 | integration | suite run, `reference_misses` 0 (C008-DOD-019) | guard test record of a full suite run; dev record in `out/dev/` | F4; F2 allow-all stub in the Rust slot (dev); F5 Rust guard and Node reference of commit C (measured) | E1 before the port; E2 measured run | Rust guard test suite | C008-T-005, C008-T-025 |
| C008-TC-914 | C008-TS-432 | manual | record inspection (C008-DOD-018) | review record in `reviews/` | F11 guard test record against `records/assessment-report.md` | E5 | reviewer: an agent session that did not write the report, or P-01 | C008-T-035 |
| C008-TC-915 | C008-TS-430 | manual | record inspection (DOD-G-04): interfaces C008-IF-001 to C008-IF-011 and error codes C008-ERR-001 to C008-ERR-014 against `10-spec/50-interfaces/` | interface review record in `reviews/` (C008-T-034); for C008-IF-009 §4, the review record of C008-TS-423 to C008-TS-428 (C008-T-036); row DOD-G-04 of `dod-evidence.md` | F11 records of commit C and the generator run of C008-T-033 without C008-ERR-010; for C008-IF-008, the reviewer's `--check-summary` run on the committed `records/assessment-summary.json` (C008-T-013, C008-T-033); the guard test record with failing rows read as findings (Q-parity-01; C008-DOD-018); the test report of C008-T-024 for the scenario of each error code; F12 | E5 | reviewer: an agent session that did not produce the records, or P-01 | C008-T-034, C008-T-036 |
