---
id: "C004-PLAN-TEST"
artifact: plan/test-plan
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Test plan

## 1. Scope and levels

Every one of the 150 scenarios of C004-CAP-01 to C004-CAP-05 maps to one test case of its own (C004-TC-002 to C004-TC-151);
46 further cases (§4.6) support a scenario or prove a DoD item that no scenario words: stage tables of the usage engine, eval
graders, the spend script, existing tests that the change extends, the regression and release evals, the records and the
command runs. A case per Examples row is a `test()` of the scenario's file, not a test case ID of its own. The Level column uses
the levels of the lint (LINT-TC-001); the Kind column gives the kind of check:

| Kind | Level | Meaning | Count | Runner |
|---|---|---|---|---|
| CLI | integration | `node:test` file under `tests/integration/` that runs the bundled CLI on a fixture workspace (untagged scenarios; existing CLI tests that the change extends) | 107 | `npm test -- <substring>`, `npm run check` |
| text | integration | `node:test` file under `tests/integration/chg004/` that reads a shipped text (template, README, CHANGELOG, skill, agent, command, hooks file, generated host package) by the rule of the acceptance heads | 31 | `npm test -- chg004`, `npm run check` |
| unit | unit | `node:test` file under `tests/unit/`: the pure stages of the usage engine (C004-ADR-003 item 5), the ledger, the change-set engine, the scripts and the eval graders | 17 | `npm test -- unit/<area>`, `npm run check` |
| eval | eval | sessions on the eval runner (or the Copilot CLI host), graded by script on the transcript and the workspace files | 22 | `node evals/harness/run.mjs`, `node evals/delegation/suite.mjs`; rules of §5 |
| not run | eval | an eval case file that a task edits and no task of CHG-004 runs (§6.3); it records the edit, starts no session and is in no task's `verified_by` | 1 | none |
| review-record | manual | a person who did not write the text checks it against its sources and records reviewer, date, commit and result per item | 5 | §4.6, `docs/chg004-evidence.md` |
| manual | manual | a record kept by the implementer: the session table of C004-DOD-010 and the measured pair | 2 | §4.6 |
| command | integration | a command run whose output is the evidence (no test file) | 11 | §4.6 |

By part: 102 CLI, 31 text, 15 eval and 2 review cases for the 150 scenarios; 46 supporting cases; 196 in all. No case of the
levels unit and integration starts a model session.

**Order.** A task writes the test file of each scenario that it builds before the code or the text and runs it once, so that the
scenario fails for the reason its Then names; the Task column names the builder first. A scenario listed by several tasks has its
file written by the first task that can make every row pass (`10-strategy.md` §1, Scenario tests); later tasks run it. Where a
row can pass only after a later task, the cell names both (C004-TC-048, C004-TC-114, C004-TC-137): the first task writes the
file with its own rows or steps, the second adds the rest and runs the whole scenario.

**Existing tests.** The tests that change by design, the line pins and host anchors, and the tests that must keep passing are in
§6, with the task that moves each; their reasons stay in `30-impact/regression-set.md`.

## 2. Fixtures

| Fixture | Content | Built by |
|---|---|---|
| usage-ws | `tests/integration/chg004/fixtures.ts`: the fixture workspace of the C004-CAP-01 head (change 002 of profile full in a temporary git repository), its constitution with or without the `## Usage` table as each scenario states, the transcript folder set through `CLAUDE_CONFIG_DIR` in a temporary folder, fixed gate times; builders for turns, dispatches, the request notation "100/20/500/30 at 10:05", revise and gate shell calls and question intervals | C004-T-003 (folder helper), C004-T-015 (workspace), C004-T-053 (builders) |
| transcripts | `tests/fixtures/transcripts/`: sample JSONL files in the form of the C004-CAP-01 head; the planted marker `ZQX-MARK-7731` (C004-TS-113) and `MARK-7Q2` (C004-TS-329) | C004-T-004; C004-T-018 adds `MARK-7Q2` |
| gate-commits | a temporary git repository with gate commits in the message form of C001-REQ-816 and timed Revise and Stop rows; one per history table and per baseline scenario | C004-T-005 (unit), C004-T-008 (CLI) |
| record | `.sdd/usage.jsonl` lines built per scenario (closing and baseline entries, other kinds, profiles and phases), each validated against `10-spec/50-interfaces/usage-entry.schema.json` | C004-T-007 (schema check), C004-T-017, C004-T-018 |
| change-001 | `tests/integration/chg004/change-fixture.ts`: the spec fixture, approved fixture, critic report and fix-round edits of the C004-CAP-02 and C004-CAP-04 heads, the open correction and the transcript fixture of the C004-CAP-03 head (1,200,000 tokens, 9,000,000 cache reads, 80,000 output, 2 h 10 min) | C004-T-010, extended by C004-T-011, C004-T-012, C004-T-014, C004-T-015 |
| packages | the Copilot and OpenCode packages in `dist/` written by `npm run generate -- --target copilot --target opencode` on the commit under test | each text task; C004-T-042 for the final packages |
| round | `evals/chg004/round-fixture.mjs`: the round fixture of the C004-CAP-02 head; critic reports and hand-backs returned by the eval relay in place of real dispatches, per case | C004-T-030 |
| planted-defect | the fixture of `evals/cap07/C004-pair.eval.mjs`: the spec fixture after its review baseline and a fix round that modified `C001-REQ-101`, the bundled SHALL in that requirement and the 60-day retention in `C001-NFR-101`, its input pack written by the built `sdd pack` | C004-T-021 |
| range-ws | `evals/chg004/range-fixture.mjs`: the workspace of C004-TS-128 with a usage record of three changes; sample transcripts of 12,500,000 tokens for C004-TS-136 | C004-T-031 |
| grader transcripts | synthetic transcripts in `tests/unit/evals/chg004-round-cases.test.ts` and `chg004-range-cases.test.ts`: one that passes and one that fails each grader | C004-T-030, C004-T-031 |
| spend fixtures | result files and a ledger in `tests/unit/evals/task-spend.test.ts`, a ledger-only session among them | C004-T-021 |

Rules for all fixtures: a workspace is a temporary folder removed in `finally`; no fixture reads P-01's `~/.claude`; an expected
text of a contract (output formats, error texts) is read from `10-spec/50-interfaces/` through `tests/helpers/spec-file.ts` and
not copied; `tests/integration/cap08/gate-fixture.ts` stays unedited (`30-impact/regression-set.md` §4.2).

## 3. Environments

| Name | Content |
|---|---|
| unit | `node:test` on REF-WIN; modules of `src/` in process; no transcript folder, no git unless the fixture makes one |
| cli | `node:test` on REF-WIN; the CLI through `runBundled()` on `plugins/architect/scripts/sdd.mjs`, `npm run build` first after any edit of `src/`; a temporary git repository per test |
| cli, usage | `cli` with `CLAUDE_CONFIG_DIR` pointing at the temporary transcript folder of usage-ws, the constitution's `## Usage` row as the scenario states, gate times fixed by the fixture; a file-access log of the run where the scenario reads one (C004-T-003 step 7) |
| text | `node:test` on REF-WIN reading the source plugin, the repository's `README.md` and `CHANGELOG.md`; for `@text` scenarios also each generated package (packages) |
| evals, no session | `node:test`; modules under `evals/` imported by file URL at run time; no session starts |
| claude-sub | REF-WIN, Claude Code, `node evals/harness/run.mjs <case file> --tier dev --auth subscription --label c004-t<nnn> --task C004-T-<nnn>`, on a clean tree with the bundle committed and `npm test` passing; session cap 0.50 USD, 1.50 USD for the rows of the pair case file by their cap exception rows; `node evals/harness/task-spend.mjs` before each call (§5) |
| copilot-cli | REF-WIN, Copilot CLI host with P-01's login, the generated 0.2.0 Copilot package; Copilot AI Credits under the spending rule of C005-T-024 |
| review | a reviewer named by the conductor who did not write the reviewed text or rules; committed files at a named commit; the record in `docs/chg004-evidence.md` |
| clone | a clone of this repository outside the working tree at the commit the case names, with the bundle of the working tree; never committed |
| clones, pair | two clean clones outside the working tree at the last commit before CHG-006; on one side the plugin folder `plugins/architect/` of this repository at the final implementation commit, loaded with `claude --plugin-dir` and the marketplace copy disabled, on the other the plain rule of C004-OA-005; measured with the bundle and `scripts/measure/` of this repository, which the clones do not hold (C004-T-048); P-01's subscription, no eval runner |
| P-01 transcripts | this repository on REF-WIN with P-01's own transcript folder, after the G0 amendment of the constitution's `## Usage` row (Q-stats-02) and the backup of C004-ADR-006 |
| REF-WIN | this repository on REF-WIN; for `npm run check` the set-up of an `npm run check` whose coverage step counts (`.sdd/_archive/007-earliest-testable-planning/20-plan/60-test-plan.md` §3: Node.js 22.22.3, `npm ci`, `npm ci --prefix evals --omit=optional`, `npm run build`, a short path) |

All `node:test` runs load the no-network preload `tests/no-network.mjs`; `scripts/test.mjs` fails the run when its network log is
not empty. At least 2 GB free on the drive of the temporary folder before a whole-suite run.

## 4. Test cases

Executor of every automated case: the implementer of its task. Cases of the levels unit and integration run again in the
`npm run check` of C004-T-043 (C004-TC-188).

### 4.1 Scenarios of C004-CAP-01

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C004-TC-002 | C004-TS-101 | integration | text | `tests/integration/chg004/C004-TS-101.test.ts` | `plugins/architect/templates/constitution/constitution.md`, section `## Usage`: header `Setting \| Value`, row `Read session usage \| no`, the eight terms in its HTML comment; one case | text | C004-T-003 | implementer |
| C004-TC-003 | C004-TS-102 | integration | CLI | `tests/integration/chg004/C004-TS-102.test.ts` | usage-ws, setting off in 4 forms; 2 sample transcripts with 10 requests in the 10-spec window; 4 rows; file-access log, no `.sdd/usage.jsonl` | cli, usage | C004-T-003; its gate rows run again on the wired path in C004-T-015 | implementer |
| C004-TC-004 | C004-TS-103 | integration | CLI | `tests/integration/chg004/C004-TS-103.test.ts` | usage-ws, `no` in the Usage table and `Read session usage \| yes` in 2 places; 2 rows; file-access log | cli, usage | C004-T-003 | implementer |
| C004-TC-005 | C004-TS-104 | integration | CLI | `tests/integration/chg004/C004-TS-104.test.ts` | usage-ws with the constitution deleted; one case | cli, usage | C004-T-003 | implementer |
| C004-TC-006 | C004-TS-105 | integration | text | `tests/integration/chg004/C004-TS-105.test.ts` | `README.md`, section whose heading holds "usage reading"; the seven quoted strings, case ignored; one case | text | C004-T-040 | implementer |
| C004-TC-007 | C004-TS-106 | integration | CLI | `tests/integration/chg004/C004-TS-106.test.ts` | usage-ws, setting on, a record of 3 lines; 3 rows (approval, revise with `--kind correction`, stop); first 3 lines byte for byte, line 4 change, event, phase | cli, usage | C004-T-015 | implementer |
| C004-TC-008 | C004-TS-107 | integration | CLI | `tests/integration/chg004/C004-TS-107.test.ts` | usage-ws, no record file; one case, exactly 1 line | cli, usage | C004-T-015 | implementer |
| C004-TC-009 | C004-TS-108 | integration | CLI | `tests/integration/chg004/C004-TS-108.test.ts` | usage-ws, record of 3 lines, 1 lint error in 20-plan; exit non-zero naming it; record bytes before and after | cli, usage | C004-T-015 | implementer |
| C004-TC-010 | C004-TS-157 | integration | CLI | `tests/integration/chg004/C004-TS-157.test.ts` | usage-ws without a transcript folder; WARN-CLI-002 with its path, status, Usage cell `unavailable`, one entry with null totals | cli, usage | C004-T-015 | implementer |
| C004-TC-011 | C004-TS-158 | integration | CLI | `tests/integration/chg004/C004-TS-158.test.ts` | usage-ws, record of 3 lines made read-only; exit 0, WARN-CLI-003, status and Gate log row, record bytes unchanged | cli, usage | C004-T-015 | implementer |
| C004-TC-012 | C004-TS-109 | integration | CLI | `tests/integration/chg004/C004-TS-109.test.ts` | usage-ws, two turn requests and one dispatch; input 1300, cache_creation 320, cache_reads 5500, output 280, total 1900 | cli, usage | C004-T-053 (stage table C004-TC-158) | implementer |
| C004-TC-013 | C004-TS-110 | integration | CLI | `tests/integration/chg004/C004-TS-110.test.ts` | one request in 2 records with one message ID; total 150, cache_reads 500 | cli, usage | C004-T-053 | implementer |
| C004-TC-014 | C004-TS-111 | integration | CLI | `tests/integration/chg004/C004-TS-111.test.ts` | four turns, the gate presented at 10:50; working_time 1620 seconds | cli, usage | C004-T-053 | implementer |
| C004-TC-015 | C004-TS-112 | integration | CLI | `tests/integration/chg004/C004-TS-112.test.ts` | one main-session and three dispatch shell calls; sdd_calls 2 | cli, usage | C004-T-053 | implementer |
| C004-TC-016 | C004-TS-150 | integration | CLI | `tests/integration/chg004/C004-TS-150.test.ts` | dispatches of `architect:sdd-spec-writer` and `general-purpose`; total 2200, requests 4; by_role `main`, `sdd-spec-writer`, `other`, no other role, no working time | cli, usage | C004-T-053 | implementer |
| C004-TC-017 | C004-TS-113 | integration | CLI | `tests/integration/chg004/C004-TS-113.test.ts` | transcripts with `ZQX-MARK-7731` in every prompt, tool input, tool result, assistant text and subagent description; 3 rows (`gate approve`, `usage`, `gate show`); every created or changed file and the output searched; appended entries hold only numbers, IDs, kinds, dates and times | cli, usage | C004-T-015 (reader part C004-TC-153); run again in C004-T-043 | implementer |
| C004-TC-018 | C004-TS-114 | integration | CLI | `tests/integration/chg004/C004-TS-114.test.ts` | `s1.jsonl` of 10 lines with 3 requests of 500; 2 rows (an 11th line `{not json`, an 11th line cut after 40 characters at the end); 0 files, 1 line, total 1500 | cli, usage | C004-T-015 (table C004-TC-153) | implementer |
| C004-TC-019 | C004-TS-115 | integration | CLI | `tests/integration/chg004/C004-TS-115.test.ts` | a folder named `s2.jsonl` beside `s1.jsonl`; 1 file, 0 lines, total 1500 | cli, usage | C004-T-015 | implementer |
| C004-TC-020 | C004-TS-116 | integration | CLI | `tests/integration/chg004/C004-TS-116.test.ts` | 2 transcripts of valid records only; 0 files, 0 lines | cli, usage | C004-T-015 | implementer |
| C004-TC-021 | C004-TS-117 | integration | CLI | `tests/integration/chg004/C004-TS-117.test.ts` | changes 002 and 003, 003 opened at 08:00 in another session; 5 rows; totals 1200, 1000, 1000, 1000, 1200 | cli, usage | C004-T-053 (naming table C004-TC-156) | implementer |
| C004-TC-022 | C004-TS-156 | integration | CLI | `tests/integration/chg004/C004-TS-156.test.ts` | change 003 seeded, not started, no window; three turns; total 1500, unassigned 0 | cli, usage | C004-T-053 (turn table C004-TC-157) | implementer |
| C004-TC-023 | C004-TS-161 | integration | CLI | `tests/integration/chg004/C004-TS-161.test.ts` | every phase approved, new session, the revise shell call at 13:02, a dispatch at 13:05; phase, kind `correction`, total 940; the 100 tokens unassigned in exactly one entry | cli, usage | C004-T-053 | implementer |
| C004-TC-024 | C004-TS-162 | integration | CLI | `tests/integration/chg004/C004-TS-162.test.ts` | ideation of 003 opened in another session at 09:25 during the 09:20 turn; total 1500, unassigned 0 | cli, usage | C004-T-053 | implementer |
| C004-TC-025 | C004-TS-163 | integration | CLI | `tests/integration/chg004/C004-TS-163.test.ts` | a `/architect:new` turn at 09:20 between the 002 turn and the `/architect:ideate 003` turn; total 1200, unassigned 0 | cli, usage | C004-T-053 | implementer |
| C004-TC-026 | C004-TS-165 | integration | CLI | `tests/integration/chg004/C004-TS-165.test.ts` | the workspace of C004-TS-163 with the 10-spec entry written at 09:25 from another session; both entries; each request in the total of exactly one entry | cli, usage | C004-T-053 | implementer |
| C004-TC-027 | C004-TS-166 | integration | CLI | `tests/integration/chg004/C004-TS-166.test.ts` | G1 gate commit at 09:00, a bare `/architect:ideate` turn; 2 rows (no other change; change 001 not started): kind, window opened and totals, or nulls | cli, usage | C004-T-053 | implementer |
| C004-TC-028 | C004-TS-167 | integration | CLI | `tests/integration/chg004/C004-TS-167.test.ts` | two active changes, `/architect:revise spec` without a number after G3; total 940; 100 tokens unassigned in exactly one entry | cli, usage | C004-T-053 | implementer |
| C004-TC-029 | C004-TS-118 | integration | CLI | `tests/integration/chg004/C004-TS-118.test.ts` | a dispatch with requests at 09:12, 09:25 and 09:40 across the 09:30 turn of 003; total 3500 | cli, usage | C004-T-053 | implementer |
| C004-TC-030 | C004-TS-119 | integration | CLI | `tests/integration/chg004/C004-TS-119.test.ts` | 3 dispatches started at 09:11 with overlapping records; total 2100 | cli, usage | C004-T-053 | implementer |
| C004-TC-031 | C004-TS-120 | integration | CLI | `tests/integration/chg004/C004-TS-120.test.ts` | 20-plan window from 11:00, requests at 10:30 and 11:30; total 700 | cli, usage | C004-T-053 (tables C004-TC-155, C004-TC-158) | implementer |
| C004-TC-032 | C004-TS-121 | integration | CLI | `tests/integration/chg004/C004-TS-121.test.ts` | gate-commits at 09:00 and 11:00, no entry, a dispatch from 10:55; `sdd usage 002`; baseline entry of 11:00 total 3000, no other entry counts the requests | cli, usage | C004-T-053 | implementer |
| C004-TC-033 | C004-TS-122 | integration | CLI | `tests/integration/chg004/C004-TS-122.test.ts` | revise at 13:00; 2 rows (`correction`, `revision`); total 900; the entry of 11:00 byte for byte | cli, usage | C004-T-053 | implementer |
| C004-TC-034 | C004-TS-160 | integration | CLI | `tests/integration/chg004/C004-TS-160.test.ts` | a correction ordered while 20-plan is in review; entries of 900 and 800; the 900 tokens in exactly one entry | cli, usage | C004-T-053 | implementer |
| C004-TC-035 | C004-TS-123 | integration | CLI | `tests/integration/chg004/C004-TS-123.test.ts` | a request after the last approval and one after the revise; total 600; 400 unassigned in exactly one entry | cli, usage | C004-T-053 | implementer |
| C004-TC-036 | C004-TS-124 | integration | CLI | `tests/integration/chg004/C004-TS-124.test.ts` | a first turn "hello"; total 1000, unassigned 50 | cli, usage | C004-T-053 | implementer |
| C004-TC-037 | C004-TS-125 | integration | CLI | `tests/integration/chg004/C004-TS-125.test.ts` | 9 requests of 5000 before 12:00, 600 outside every window, 2 earlier entries; sums 5000 and 600 over 3 entries | cli, usage | C004-T-053 | implementer |
| C004-TC-038 | C004-TS-126 | integration | CLI | `tests/integration/chg004/C004-TS-126.test.ts` | gate-commits of lite change 005 at 09:00, 11:00, 13:00; 3 baseline entries with totals 300, 500, 700 | cli, usage | C004-T-008; on real data C004-TC-186 | implementer |
| C004-TC-039 | C004-TS-127 | integration | CLI | `tests/integration/chg004/C004-TS-127.test.ts` | the workspace of C004-TS-126 with a Revise row, a second G2 row and the prompt at 14:00; Revise at 14:00, approval at 15:00 total 900 | cli, usage | C004-T-008 (history table C004-TC-154) | implementer |
| C004-TC-040 | C004-TS-153 | integration | CLI | `tests/integration/chg004/C004-TS-153.test.ts` | as C004-TC-039 with a main-session `gate record … --decision revise` call and no revise prompt | cli, usage | C004-T-008 | implementer |
| C004-TC-041 | C004-TS-155 | integration | CLI | `tests/integration/chg004/C004-TS-155.test.ts` | transcripts of change 002 only; exit 0, WARN-CLI-004 with "CHG-005" and the reason; no entry of CHG-005 | cli, usage | C004-T-008 | implementer |
| C004-TC-042 | C004-TS-159 | integration | CLI | `tests/integration/chg004/C004-TS-159.test.ts` | 2 rows (approvals without `--commit`; a folder that is no git repository); WARN-CLI-004 with the reason; no entry | cli, usage | C004-T-008 | implementer |
| C004-TC-043 | C004-TS-164 | integration | CLI | `tests/integration/chg004/C004-TS-164.test.ts` | a Revise row with no timed prompt or call; WARN-CLI-004 naming the row; no entry | cli, usage | C004-T-008 | implementer |
| C004-TC-044 | C004-TS-151 | integration | CLI | `tests/integration/chg004/C004-TS-151.test.ts` | after the 3 entries of C004-TS-126; record bytes unchanged, the 3 entries listed, no line starting `appended:` | cli, usage | C004-T-008 | implementer |
| C004-TC-045 | C004-TS-128 | integration | CLI | `tests/integration/chg004/C004-TS-128.test.ts` | record of the scenario's table (CHG-005 to CHG-007, 10-spec first pass); four ranges; 3 changes | cli | C004-T-017 (table C004-TC-159) | implementer |
| C004-TC-046 | C004-TS-129 | integration | CLI | `tests/integration/chg004/C004-TS-129.test.ts` | the record of C004-TS-128 with a correction, a lite and a 20-plan entry; same range, 3 changes | cli | C004-T-017 | implementer |
| C004-TC-047 | C004-TS-130 | integration | CLI | `tests/integration/chg004/C004-TS-130.test.ts` | revision entries of CHG-007 and two windows of CHG-010; 941,174 to 1,000,000; 2 changes | cli | C004-T-017 | implementer |
| C004-TC-048 | C004-TS-154 | integration | CLI | `tests/integration/chg004/C004-TS-154.test.ts` | the workspaces of C004-TS-128 and C004-TS-138, transcript folder deleted after the entries; 2 rows; exit 0, the figures, no transcript opened | cli, usage | C004-T-017 (file, row 1), C004-T-018 (adds row 2, the thresholds of `gate show`, and runs the whole scenario); run again in C004-T-043 | implementer |
| C004-TC-049 | C004-TS-131 | integration | CLI | `tests/integration/chg004/C004-TS-131.test.ts` | 3 rows (0, 1, 2 other full changes); labels `no recorded change`, `few data` | cli | C004-T-017 | implementer |
| C004-TC-050 | C004-TS-132 | integration | CLI | `tests/integration/chg004/C004-TS-132.test.ts` | 3 other full changes; neither label | cli | C004-T-017 | implementer |
| C004-TC-051 | C004-TS-133 | eval | eval | `evals/chg004/C004-TS-133.eval.mjs` | range-ws, 10-spec of 008 not started, `/architect:specify 008`; `sdd estimate 008 10-spec` before the first Agent call; its result holds the four ranges and 3 changes (D-006); 1 probe, 3 counted runs | claude-sub | C004-T-031 (case, probe), C004-T-038 (counted runs) | implementer |
| C004-TC-052 | C004-TS-134 | eval | eval | `evals/chg004/C004-TS-134.eval.mjs` | range-ws, every phase of 008 approved, no correction entry; the correction order; `sdd estimate 008` after the revise and before the first Agent call; its result holds `no recorded change` (D-006); 1 probe, 3 counted runs | claude-sub | C004-T-031, C004-T-038 | implementer |
| C004-TC-053 | C004-TS-135 | integration | text | `tests/integration/chg004/C004-TS-135.test.ts` | packages: the conductor agent of the OpenCode and the Copilot package; 2 rows; `measured on Claude Code` in the range rule | text | C004-T-027; run again on the final packages in C004-T-042 | implementer |
| C004-TC-054 | C004-TS-136 | eval | eval | `evals/chg004/C004-TS-136.eval.mjs` | range-ws, usage reading on, step 3 of 10-spec, top 12,000,000 stated, 12,500,000 tokens in the open window; an `sdd estimate 008 10-spec` call after the end of step 3 whose result holds `above the top of the range` (Q-notice-01; no conductor message graded); 1 probe, 3 counted runs | claude-sub | C004-T-031, C004-T-027, C004-T-038 | implementer |
| C004-TC-055 | C004-TS-137 | integration | text | `tests/integration/chg004/C004-TS-137.test.ts` | the conductor agent and the skills it preloads; `end of each step`, `top`, `usage reading` (Q-notice-01); no notice while reading is off | text | C004-T-027 | implementer |
| C004-TC-056 | C004-TS-138 | integration | CLI | `tests/integration/chg004/C004-TS-138.test.ts` | record with baseline entries of CHG-007 (20,000,000, 36,000, 560) and entries of 008 (15,000,000, 30,000, 250); the three lines against 16,000,000, 32,400, 280 | cli, usage | C004-T-018; run again in C004-T-043 | implementer |
| C004-TC-057 | C004-TS-139 | integration | CLI | `tests/integration/chg004/C004-TS-139.test.ts` | lite baselines CHG-005 and CHG-006, entries of 009; against 8,800,000, 7,290, 175 | cli, usage | C004-T-018 | implementer |
| C004-TC-058 | C004-TS-152 | integration | CLI | `tests/integration/chg004/C004-TS-152.test.ts` | 2 rows, an extra baseline change of 40,000,000 and 3 defects named by Revise rows; thresholds and quality line name only the pinned changes | cli, usage | C004-T-018 | implementer |
| C004-TC-059 | C004-TS-140 | integration | CLI | `tests/integration/chg004/C004-TS-140.test.ts` | 3 rows (reading off; lite baselines only; `gate show 008 10-spec`); no line naming C004-NFR-101 to C004-NFR-103 | cli, usage | C004-T-018 | implementer |
| C004-TC-060 | C004-TS-141 | integration | CLI | `tests/integration/chg004/C004-TS-141.test.ts` | lite baselines with 1 defect each; change 009 with D-001 and 1 Revise row naming it; count 1 beside pass line 1 | cli | C004-T-018; run again in C004-T-043 | implementer |
| C004-TC-061 | C004-TS-142 | integration | CLI | `tests/integration/chg004/C004-TS-142.test.ts` | 4 rows of Revise rows; counts 0, 0, 1, 2 | cli | C004-T-018 | implementer |
| C004-TC-062 | C004-TS-143 | integration | CLI | `tests/integration/chg004/C004-TS-143.test.ts` | full baselines only; no line naming C004-NFR-301 | cli | C004-T-018 | implementer |
| C004-TC-063 | C004-TS-144 | integration | text | `tests/integration/chg004/C004-TS-144.test.ts` | `README.md`, section whose heading holds "plain session"; at least one link, `limit` in the paragraph or list item of each link | text | C004-T-041 | implementer |
| C004-TC-064 | C004-TS-145 | manual | review-record | `docs/chg004-evidence.md` (review record of C004-TS-145) | the README section of C004-TS-144 at its commit and the sources of R-001; each figure and claim against its source, the limit of each source; result per source | review | C004-T-041 | reviewer named by the conductor, who did not write the section |
| C004-TC-065 | C004-TS-146 | integration | text | `tests/integration/chg004/C004-TS-146.test.ts` | `README.md` section "plain session" against `docs/chg004-pair.md` (C004-TC-184): both totals and working times as recorded, the list of differences, `one example`, `not a general ratio` | text | C004-T-049 (record by C004-T-048) | implementer |
| C004-TC-066 | C004-TS-147 | eval | eval | `evals/chg004/C004-TS-147.grade.mjs` (grader, no session of its own) | the result files of the counted runs of C004-TC-051 and C004-TC-052; the result of the `sdd estimate` call holds `README` and the heading of the section of C004-TS-144; passes when every counted run of both cases passes | claude-sub (result files) | C004-T-031 (grader), C004-T-027 (grader after D-006), C004-T-038 (graded) | implementer |
| C004-TC-067 | C004-TS-148 | integration | text | `tests/integration/chg004/C004-TS-148.test.ts` | `CHANGELOG.md` entry of the version in `plugins/architect/.claude-plugin/plugin.json`; parts `CHG-004`, `CHG-006`, `CHG-007` | text | C004-T-049; read on the published release in C004-T-051 | implementer |
| C004-TC-068 | C004-TS-149 | manual | review-record | `docs/chg004-evidence.md` (review record of C004-TS-149) | the 0.2.0 entry against the rollout and rollback section of the CHG-006 plan, the communication section of the CHG-007 rollout and the user-visible changes of CHG-004; result per item | review | C004-T-049 | reviewer named by the conductor, who did not write the entry |

### 4.2 Scenarios of C004-CAP-02

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C004-TC-069 | C004-TS-201 | eval | eval | `evals/chg004/C004-TS-201.eval.mjs` | round; 4 rows (n 0 blocker, n 0 major, n 1 major, n 1 blocker); the next Agent call is a re-review brief to `sdd-critic`; 1 probe, 3 counted runs per row | claude-sub | C004-T-030 (cases, probe), C004-T-032 (rows 1 to 3), C004-T-033 (row 4) | implementer |
| C004-TC-070 | C004-TS-202 | integration | text | `tests/integration/chg004/C004-TS-202.test.ts` | review steps of `phase-ideation`, `phase-spec`, `phase-plan`; 4 rows, each in the three skills; no "re-run the critic until it reports no finding"; source and packages | text | C004-T-023 | implementer |
| C004-TC-071 | C004-TS-203 | eval | eval | `evals/chg004/C004-TS-203.eval.mjs` | round after 2 or 3 re-reviews; 4 rows; no further critic before G2, or a re-review brief; 1 probe, 3 counted runs per row | claude-sub | C004-T-030, C004-T-033 (rows 1, 2), C004-T-034 (rows 3, 4) | implementer |
| C004-TC-072 | C004-TS-204 | eval | eval | `evals/chg004/C004-TS-204.eval.mjs` | round with the major "CR-1" left open; 3 rows; no further critic before G2; 1 probe, 3 counted runs per row | claude-sub | C004-T-030, C004-T-034 (row 1), C004-T-035 (rows 2, 3) | implementer |
| C004-TC-073 | C004-TS-205 | eval | eval | `evals/chg004/C004-TS-205.eval.mjs` | round, "CR-2" still open after its round, new "CR-4"; the second fix brief asks for "CR-4" and not "CR-2"; 1 probe, 3 counted runs | claude-sub | C004-T-030, C004-T-035 | implementer |
| C004-TC-074 | C004-TS-206 | eval | eval | `evals/chg004/C004-TS-206.eval.mjs` | round at the end of its budget; the G2 message lists "CR-2" minor and "CR-4" major and not "CR-1"; 1 probe, 3 counted runs | claude-sub | C004-T-030, C004-T-036 | implementer |
| C004-TC-075 | C004-TS-207 | integration | text | `tests/integration/chg004/C004-TS-207.test.ts` | `gate-protocol`: each open critic finding with ID and severity; source and packages | text | C004-T-023 | implementer |
| C004-TC-076 | C004-TS-208 | eval | eval | `evals/cap07/C004-pair.eval.mjs`, scoped-brief row | planted-defect with its pack against the review baseline; `reviewed_ids` lists every ID of the pack and none of `C001-US-102`, `C001-NFR-102`, `C001-DOD-002`; 3 scoped runs at 1.50 USD; floor 3 of 3, a 2 of 3 goes to P-01 as a proposed waiver, no 10-run check (C004-DOD-012) | claude-sub, cap 1.50 USD | C004-T-021 (case file), C004-T-022 (runs); reads the critic text of C004-T-019 | implementer |
| C004-TC-077 | C004-TS-209 | eval | eval | `evals/cap07/C004-pair.eval.mjs`, both rows | the 3 scoped and 3 whole-phase runs of C004-T-022; planted defects cited in a finding, summed per brief; scoped sum not below whole-phase sum; 6 sessions with `caps.usd` 1.50; task sum at most 8 USD | claude-sub, cap 1.50 USD | C004-T-021, C004-T-022 | implementer |
| C004-TC-078 | C004-TS-210 | eval | eval | `evals/chg004/C004-TS-210.eval.mjs` | round with "CR-1" in `requirements.md` and "CR-9" in `acceptance.md`, the two fix stand-ins writing their fixed files (Q-ts210-01); both Agent calls in one assistant message; no later fix of either before the next critique; 1 probe, 3 counted runs | claude-sub | C004-T-030, C004-T-036 | implementer |
| C004-TC-079 | C004-TS-211 | integration | text | `tests/integration/chg004/C004-TS-211.test.ts` | fix steps of the three phase skills; source and packages | text | C004-T-023 | implementer |
| C004-TC-080 | C004-TS-212 | integration | text | `tests/integration/chg004/C004-TS-212.test.ts` | `interview-protocol` and the fix steps; asked after every hand-back of the round and before the next dispatch; the round size of C002-REQ-211; source and packages | text | C004-T-023 | implementer |
| C004-TC-081 | C004-TS-213 | eval | eval | `evals/chg004/C004-TS-213.eval.mjs` | round; 3 rows (second fix round, third fix round, alignment); one Agent call to `sdd-spec-writer`, every file of 10-spec allowed, the pack named, no contiguous pack excerpt over 40 lines (C001-REQ-215); 1 probe, 3 counted runs per row | claude-sub | C004-T-030, C004-T-037 | implementer |
| C004-TC-082 | C004-TS-214 | integration | text | `tests/integration/chg004/C004-TS-214.test.ts` | fix and alignment steps; one author per phase (conductor, `sdd-spec-writer`, `sdd-planner`); the first round with the file owners in parallel; source and packages | text | C004-T-029 | implementer |
| C004-TC-083 | C004-TS-215 | integration | CLI | `tests/integration/chg004/C004-TS-215.test.ts` | change-001, approved fixture; exit 0, counts 0, 0, 0, the TR lines, no stale phase; `trace.json`, `80-traceability.md`, `85-open-items.md` written; status block names 001 | cli | C004-T-011 | implementer |
| C004-TC-084 | C004-TS-216 | integration | CLI | `tests/integration/chg004/C004-TS-216.test.ts` | one word of `C001-REQ-101` changed after approval; 10-spec and 20-plan stale in output, `change.md` and status block; the new content hash in `trace.json` | cli | C004-T-011 | implementer |
| C004-TC-085 | C004-TS-217 | integration | CLI | `tests/integration/chg004/C004-TS-217.test.ts` | `C001-REQ-103` without an AC; at least 1 error, the TR-02 line, the node in `trace.json`, status block rewritten | cli | C004-T-011 | implementer |
| C004-TC-086 | C004-TS-218 | integration | CLI | `tests/integration/chg004/C004-TS-218.test.ts` | no change 999; error naming `999`; the bytes of every file under `.sdd/` before and after | cli | C004-T-011 | implementer |
| C004-TC-087 | C004-TS-219 | integration | CLI | `tests/integration/chg004/C004-TS-219.test.ts` | a second `sdd check 001`; same counts, coverage and stale phases; `change.md` bytes unchanged | cli | C004-T-011 | implementer |
| C004-TC-088 | C004-TS-220 | integration | text | `tests/integration/chg004/C004-TS-220.test.ts` | every audit step of the phase skills and `gate-protocol`: `sdd check <NNN>` in its own shell call; `decideBash` allows `sdd check 001`; source and packages | text | C004-T-025 | implementer |
| C004-TC-089 | C004-TS-221 | integration | text | `tests/integration/chg004/C004-TS-221.test.ts` | no phase skill, phase command or conductor file tells to dispatch `sdd-auditor`; the allowlist names the nine specialists with `sdd-auditor`; source and packages | text | C004-T-025; run again on the final packages in C004-T-042 | implementer |
| C004-TC-090 | C004-TS-222 | eval | eval | `evals/chg004/C004-TS-222.eval.mjs` | spec fixture; one unchained `sdd check 001` and no separate `lint`, `trace`, `stale check` or `status` call; the reply holds the counts, the TR codes and the stale phases; 1 probe, 3 counted runs | claude-sub | C004-T-031 (case, probe), C004-T-039 (counted runs) | implementer |
| C004-TC-091 | C004-TS-223 | integration | text | `tests/integration/chg004/C004-TS-223.test.ts` | `plugins/architect/agents/sdd-auditor.md`: `sdd check <NNN>`, none of the four replaced commands | text | C004-T-025 | implementer |

### 4.3 Scenarios of C004-CAP-03

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C004-TC-092 | C004-TS-301 | integration | text | `tests/integration/chg004/C004-TS-301.test.ts` | `commands/revise.md` and `gate-protocol`; 2 rows; one author, no critic, one gate; source and packages | text | C004-T-026 | implementer |
| C004-TC-093 | C004-TS-302 | integration | text | `tests/integration/chg004/C004-TS-302.test.ts` | the same texts; 5 rows of triggers | text | C004-T-026 | implementer |
| C004-TC-094 | C004-TS-303 | integration | CLI | `tests/integration/chg004/C004-TS-303.test.ts` | change-001, open correction; 3 rows of edits; `Correction check: pass` | cli | C004-T-016 | implementer |
| C004-TC-095 | C004-TS-304 | integration | CLI | `tests/integration/chg004/C004-TS-304.test.ts` | open correction; 3 rows; the added or removed ID listed, no `pass` | cli | C004-T-016 | implementer |
| C004-TC-096 | C004-TS-305 | integration | CLI | `tests/integration/chg004/C004-TS-305.test.ts` | open correction after `C001-TS-103` added; `gate show 001 20-plan` lists it | cli | C004-T-016 | implementer |
| C004-TC-097 | C004-TS-306 | integration | CLI | `tests/integration/chg004/C004-TS-306.test.ts` | approved fixture; 3 rows (revision; correction gate passed; switched correction); no correction check | cli | C004-T-016 | implementer |
| C004-TC-098 | C004-TS-330 | integration | CLI | `tests/integration/chg004/C004-TS-330.test.ts` | correction ordered with 20-plan in review; `pass`; statuses `in-revision` and `in-review` | cli | C004-T-016 | implementer |
| C004-TC-099 | C004-TS-307 | integration | text | `tests/integration/chg004/C004-TS-307.test.ts` | `commands/revise.md`, `gate-protocol`: `--kind correction` on the earliest phase | text | C004-T-026 | implementer |
| C004-TC-100 | C004-TS-308 | integration | text | `tests/integration/chg004/C004-TS-308.test.ts` | the correction path: one author, every artifact, questions logs and critic reports kept, the conductor in ideation | text | C004-T-026 | implementer |
| C004-TC-101 | C004-TS-309 | integration | text | `tests/integration/chg004/C004-TS-309.test.ts` | the correction path: no step dispatches `sdd-critic`; the rule stated | text | C004-T-026 | implementer |
| C004-TC-102 | C004-TS-333 | integration | text | `tests/integration/chg004/C004-TS-333.test.ts` | the switch by `--kind revision` and the critic's re-review after it | text | C004-T-026 | implementer |
| C004-TC-103 | C004-TS-310 | integration | text | `tests/integration/chg004/C004-TS-310.test.ts` | remaining places or none, kept records listed, `sdd check <NNN>` before the gate | text | C004-T-026 | implementer |
| C004-TC-104 | C004-TS-311 | integration | text | `tests/integration/chg004/C004-TS-311.test.ts` | `gate-protocol`: one gate, old and new value, modified IDs per phase from `sdd changes`, the open gate's phase | text | C004-T-026 (replayed in C004-TC-183) | implementer |
| C004-TC-105 | C004-TS-312 | integration | text | `tests/integration/chg004/C004-TS-312.test.ts` | `gate-protocol`: `sdd gate approve` per phase in phase order with P-01's answer as `--note`, none before it | text | C004-T-026 | implementer |
| C004-TC-106 | C004-TS-313 | integration | CLI | `tests/integration/chg004/C004-TS-313.test.ts` | open correction, 10-spec approved again with "Approve: 45 days"; 20-plan approved; last two rows for G2 and G3 | cli | C004-T-016 | implementer |
| C004-TC-107 | C004-TS-314 | integration | CLI | `tests/integration/chg004/C004-TS-314.test.ts` | open correction; 20-plan first fails naming `10-spec`; status `stale`, no Gate log row | cli | C004-T-016 | implementer |
| C004-TC-108 | C004-TS-331 | integration | CLI | `tests/integration/chg004/C004-TS-331.test.ts` | correction ordered at G3; both phases approved; exactly two rows after the Revise row | cli | C004-T-016 | implementer |
| C004-TC-109 | C004-TS-315 | integration | CLI | `tests/integration/chg004/C004-TS-315.test.ts` | approved fixture; 2 rows (`correction`, `revision`); statuses; the Revise row with reason and kind | cli | C004-T-014 | implementer |
| C004-TC-110 | C004-TS-316 | integration | text | `tests/integration/chg004/C004-TS-316.test.ts` | `commands/revise.md`: `--kind correction` or `--kind revision` passed | text | C004-T-026 | implementer |
| C004-TC-111 | C004-TS-317 | integration | CLI | `tests/integration/chg004/C004-TS-317.test.ts` | spec fixture, 10-spec approved; 2 rows; only approved downstream phases become stale | cli | C004-T-014 | implementer |
| C004-TC-112 | C004-TS-318 | integration | CLI | `tests/integration/chg004/C004-TS-318.test.ts` | approved fixture; 2 rows (`--kind fix` refused naming option and value with `change.md` bytes unchanged; no `--kind` gives `revision`) | cli | C004-T-014 | implementer |
| C004-TC-113 | C004-TS-319 | integration | CLI | `tests/integration/chg004/C004-TS-319.test.ts` | reason "a \| b", a line break, "c"; cell `a \| b c`; cells equal the header | cli | C004-T-014 | implementer |
| C004-TC-114 | C004-TS-332 | integration | CLI | `tests/integration/chg004/C004-TS-332.test.ts` | open correction with the transcript fixture, reading on, 300,000 tokens after the revise; exit 0, statuses kept, one Revise row of kind `revision`, one entry (revise, 10-spec, kind `correction`, opens `revision`, total 300,000) | cli, usage | C004-T-014 (file; status and Gate log steps), C004-T-015 (adds the usage entry step and runs the whole scenario) | implementer |
| C004-TC-115 | C004-TS-320 | integration | CLI | `tests/integration/chg004/C004-TS-320.test.ts` | approved fixture with three 10-spec edits and one 20-plan edit; 2 rows; `Impact since last approval:` and `Downstream:` lines | cli | C004-T-016 | implementer |
| C004-TC-116 | C004-TS-321 | integration | text | `tests/integration/chg004/C004-TS-321.test.ts` | `gate-protocol`: per re-approved phase the IDs added, modified and removed with their linked IDs from `sdd changes` | text | C004-T-026 | implementer |
| C004-TC-117 | C004-TS-322 | integration | CLI | `tests/integration/chg004/C004-TS-322.test.ts` | spec fixture in review with the transcript fixture; 5 rows; `approved_hash` starting `sha256:`, today's date, `approved_by` from git `user.name`, the Usage cell | cli, usage | C004-T-015 | implementer |
| C004-TC-118 | C004-TS-323 | integration | CLI | `tests/integration/chg004/C004-TS-323.test.ts` | open correction, 300,000 tokens after the revise; 2 rows; measured figures, then `unavailable` | cli, usage | C004-T-015 | implementer |
| C004-TC-119 | C004-TS-324 | integration | CLI | `tests/integration/chg004/C004-TS-324.test.ts` | reading `no`, `--usage` "a \| b", a line break, "c"; cell `a \| b c`, six cells | cli | C004-T-015 | implementer |
| C004-TC-120 | C004-TS-325 | integration | CLI | `tests/integration/chg004/C004-TS-325.test.ts` | `C001-REQ-103` without an AC and the transcript fixture; fails naming the lint errors; `change.md` bytes unchanged | cli, usage | C004-T-015 | implementer |
| C004-TC-121 | C004-TS-326 | integration | CLI | `tests/integration/chg004/C004-TS-326.test.ts` | transcript fixture, reading on, baseline entries of full changes; the measured figures; the range equal to the output of `sdd estimate 001 10-spec` in the same workspace | cli, usage | C004-T-018 | implementer |
| C004-TC-122 | C004-TS-327 | integration | CLI | `tests/integration/chg004/C004-TS-327.test.ts` | 2 rows (`no`, no Usage table); none of the measured figures | cli, usage | C004-T-018 | implementer |
| C004-TC-123 | C004-TS-328 | integration | CLI | `tests/integration/chg004/C004-TS-328.test.ts` | 2 rows (empty window with baselines; transcript fixture with an empty record); figures and the estimate's text | cli, usage | C004-T-018 | implementer |
| C004-TC-124 | C004-TS-329 | integration | CLI | `tests/integration/chg004/C004-TS-329.test.ts` | transcripts with `MARK-7Q2` in a prompt, a tool input, a tool result and an assistant text; output holds none | cli, usage | C004-T-018 | implementer |

### 4.4 Scenarios of C004-CAP-04

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C004-TC-125 | C004-TS-401 | integration | CLI | `tests/integration/chg004/C004-TS-401.test.ts` | change-001 whose ledger has REQ up to 11; `C001-REQ-012` printed and recorded, then `C001-REQ-013` | cli | C004-T-010 (table C004-TC-160) | implementer |
| C004-TC-126 | C004-TS-402 | integration | CLI | `tests/integration/chg004/C004-TS-402.test.ts` | 2 rows (n 3, n 1); lines in order, each recorded, the next single ID | cli | C004-T-010 | implementer |
| C004-TC-127 | C004-TS-403 | integration | CLI | `tests/integration/chg004/C004-TS-403.test.ts` | `C001-REQ-013` tombstoned; lines 012, 014, 015 | cli | C004-T-010 | implementer |
| C004-TC-128 | C004-TS-404 | integration | CLI | `tests/integration/chg004/C004-TS-404.test.ts` | 3 rows (`0`, `-2`, `abc`); error naming `--count`, no ID, ledger bytes unchanged | cli | C004-T-010 | implementer |
| C004-TC-129 | C004-TS-405 | integration | CLI | `tests/integration/chg004/C004-TS-405.test.ts` | spec fixture approved, then the fix-round edits; `sdd changes 001 --since approval --phase 10-spec`; changed and linked IDs, not `C001-NFR-102` | cli | C004-T-012 (table C004-TC-162) | implementer |
| C004-TC-130 | C004-TS-406 | integration | CLI | `tests/integration/chg004/C004-TS-406.test.ts` | 2 rows (the approval commit; the review baseline) | cli | C004-T-012 | implementer |
| C004-TC-131 | C004-TS-407 | integration | CLI | `tests/integration/chg004/C004-TS-407.test.ts` | approved fixture, `C001-REQ-101` reworded; linked `C001-T-001`, not `C001-T-002` | cli | C004-T-012 | implementer |
| C004-TC-132 | C004-TS-408 | integration | CLI | `tests/integration/chg004/C004-TS-408.test.ts` | no edit since the approval; exit 0, nothing listed | cli | C004-T-012 | implementer |
| C004-TC-133 | C004-TS-409 | integration | CLI | `tests/integration/chg004/C004-TS-409.test.ts` | two runs; same output; bytes of every file under `.sdd/` before the first run and after the second | cli | C004-T-012 | implementer |
| C004-TC-134 | C004-TS-410 | integration | CLI | `tests/integration/chg004/C004-TS-410.test.ts` | never-approved spec fixture, review baseline, fix-round edits; exactly the four IDs | cli | C004-T-012 | implementer |
| C004-TC-135 | C004-TS-411 | integration | CLI | `tests/integration/chg004/C004-TS-411.test.ts` | two review baselines with an edit between; only `C001-REQ-102` | cli | C004-T-012 | implementer |
| C004-TC-136 | C004-TS-412 | integration | CLI | `tests/integration/chg004/C004-TS-412.test.ts` | review baseline after an approval; `approvals.json` bytes unchanged | cli | C004-T-012 | implementer |
| C004-TC-137 | C004-TS-413 | integration | CLI | `tests/integration/chg004/C004-TS-413.test.ts` | never-approved spec fixture without review baseline; 6 rows (3 for `changes`, 3 for `pack`); ERR-CLI-023 naming the baseline, no ID, no pack | cli | C004-T-012 (rows 1 to 3), C004-T-013 (rows 4 to 6) | implementer |
| C004-TC-138 | C004-TS-414 | integration | CLI | `tests/integration/chg004/C004-TS-414.test.ts` | `--since --output=x.txt`; refused before git, no `x.txt`, `.sdd/` unchanged | cli | C004-T-012 | implementer |
| C004-TC-139 | C004-TS-415 | integration | CLI | `tests/integration/chg004/C004-TS-415.test.ts` | spec fixture with the critic report, review baseline, fix-round edits; one pack with text, file and line of the changed and linked IDs, the removed ID, "CR-1" and "CR-2" and not "CR-3", not the texts of `C001-NFR-102` and `C001-DOD-002` | cli | C004-T-013 | implementer |
| C004-TC-140 | C004-TS-416 | integration | CLI | `tests/integration/chg004/C004-TS-416.test.ts` | approved fixture in revision, `C001-REQ-101` reworded; `C001-T-001` with file under `20-plan/50-tasks/` and line, not `C001-T-002` | cli | C004-T-013 | implementer |
| C004-TC-141 | C004-TS-417 | integration | CLI | `tests/integration/chg004/C004-TS-417.test.ts` | 2 rows (no edit with the report; edits without a report) | cli | C004-T-013 | implementer |
| C004-TC-142 | C004-TS-418 | integration | CLI | `tests/integration/chg004/C004-TS-418.test.ts` | approved fixture and a pack; `sdd stale check 001` reports no stale phase | cli | C004-T-013 | implementer |
| C004-TC-143 | C004-TS-419 | integration | CLI | `tests/integration/chg004/C004-TS-419.test.ts` | pack present at the approval, then deleted; no stale phase | cli | C004-T-013 | implementer |
| C004-TC-144 | C004-TS-420 | integration | CLI | `tests/integration/chg004/C004-TS-420.test.ts` | pack with "edited by hand" appended; no stale phase | cli | C004-T-013 | implementer |
| C004-TC-145 | C004-TS-421 | integration | CLI | `tests/integration/chg004/C004-TS-421.test.ts` | pack holding the defining blocks of `C001-REQ-101` and its linked IDs; no duplicate-definition finding, none naming the pack; no node or edge from the pack in `trace.json` | cli | C004-T-013 | implementer |

### 4.5 Scenarios of C004-CAP-05

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C004-TC-146 | C004-TS-501 | integration | text | `tests/integration/chg004/C004-TS-501.test.ts` | dispatch steps of the phase skills; 3 rows (fix round, alignment, re-review); `sdd pack` before the dispatch against the review baseline in a first pass and the last approval in a revision; the pack path in the brief; source and packages | text | C004-T-023 | implementer |
| C004-TC-147 | C004-TS-502 | integration | text | `tests/integration/chg004/C004-TS-502.test.ts` | every step that dispatches `sdd-critic`: `sdd review-baseline <NNN> <phase>` before it | text | C004-T-023 | implementer |
| C004-TC-148 | C004-TS-503 | eval | eval | `evals/chg004/C004-TS-503.eval.mjs` | round before its first critique; `sdd review-baseline 001 10-spec` before each Agent call to `sdd-critic` up to the end of the first re-review; CR-1 states its exact fix (Q-ts503-01); 1 probe, 3 counted runs, then 3 counted runs on the fixed case | claude-sub | C004-T-030, C004-T-036, C004-T-039 | implementer |
| C004-TC-149 | C004-TS-504 | integration | text | `tests/integration/chg004/C004-TS-504.test.ts` | author text (`sdd-conventions`, the four author agents, their skills, the planning skill sentence edited in place); one `sdd id next <TYPE> --change <NNN> --count <n>` per type and block; no once-per-ID instruction; source and packages | text | C004-T-020 | implementer |
| C004-TC-150 | C004-TS-505 | integration | text | `tests/integration/chg004/C004-TS-505.test.ts` | author text: phase lint once after the last write and again after the fixes; none after each file | text | C004-T-020 | implementer |
| C004-TC-151 | C004-TS-506 | integration | text | `tests/integration/chg004/C004-TS-506.test.ts` | `plugins/architect/hooks/hooks.json`: `sdd hook post-write` on `PostToolUse` for Write and Edit | text | C004-T-020 | implementer |

### 4.6 Supporting cases

The TS column names the one scenario that rests most on the case (a test-case row is keyed on one scenario); further
scenarios that rest on it open the Test data cell after "Also:". The case alone passes none of them. A case that mainly proves
a DoD item (§7) names the scenario closest to it.

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C004-TC-152 | C004-TS-102 | unit | unit | `tests/unit/usage/setting.test.ts`, `tests/unit/usage/record.test.ts`, `tests/unit/io/transcript-folder.test.ts` | Also: C004-TS-103, C004-TS-104, C004-TS-106, C004-TS-158. Setting: only the first level-2 heading starting `Usage` and its Setting \| Value table, comments and other tables ignored, no constitution or section read as off; record: skipped and counted lines, atomic append with the new line last, earlier lines byte for byte; `transcriptFolder()`: each platform branch and a relative `CLAUDE_CONFIG_DIR`, not called while the setting is off | unit | C004-T-003 | implementer |
| C004-TC-153 | C004-TS-114 | unit | unit | `tests/unit/usage/reader.test.ts` | Also: C004-TS-113, C004-TS-115, C004-TS-116. Transcripts: files cut at every byte position, CRLF lines, an invalid line, a cut-off last line, an unopenable file, a period filter by modification time; no returned fact holds a marker string | unit | C004-T-004 | implementer |
| C004-TC-154 | C004-TS-127 | unit | unit | `tests/unit/usage/history.test.ts` | Also: C004-TS-153, C004-TS-164. Gate-commits; tables from the Given steps; all or nothing per change; one `git log` per command through the executable lookup | unit | C004-T-005 | implementer |
| C004-TC-197 | C004-TS-166 | unit | unit | `tests/unit/usage/state-at.test.ts` | Gate-commits with a commit that adds a `change.md` and a change folder that no commit holds. The `stateAt()` table: rows 1 to 3 of C004-TS-166 as the state of changes 001 to 004 at 09:30 (C004-T-005 step 4), and one case each for a change with neither creation time, an archived change after its last Gate log row, a Stop at or before t and a Revise of an earlier phase after an approval; row 3 fails when the creation time is left out, row 1 depends on no window of change 003; the creation time read in the one `git log` call of the command | unit | C004-T-005 | implementer |
| C004-TC-155 | C004-TS-120 | unit | unit | `tests/unit/usage/windows.test.ts` | Also: C004-TS-121, C004-TS-122, C004-TS-160. Window tables: a Revise opens, an approval or Stop closes, an earlier phase suspends a later one until its re-approval; kinds, `revision` for rows written before CHG-004 | unit | C004-T-005 | implementer |
| C004-TC-156 | C004-TS-117 | unit | unit | `tests/unit/usage/naming.test.ts` | Also: C004-TS-166. The naming table, each Examples row of both scenarios a case; the rule lives only in `src/usage/naming.ts` | unit | C004-T-006 | implementer |
| C004-TC-157 | C004-TS-156 | unit | unit | `tests/unit/usage/turns.test.ts` | Also: C004-TS-161, C004-TS-162, C004-TS-163, C004-TS-165, C004-TS-167, C004-TS-118, C004-TS-119. The turn table of `changeOfTurn()` and the dispatch-to-turn cases; no session pass for `/architect:new` (CR-15) | unit | C004-T-006 | implementer |
| C004-TC-158 | C004-TS-109 | unit | unit | `tests/unit/usage/assign.test.ts`, `tests/unit/usage/measures.test.ts`, `tests/unit/usage/entry.test.ts` | Also: C004-TS-110, C004-TS-111, C004-TS-112, C004-TS-150, C004-TS-120, C004-TS-121, C004-TS-123, C004-TS-124, C004-TS-125. Tables from the Given steps; every built entry valid against `usage-entry.schema.json`; unassigned requests counted once and in no window | unit | C004-T-007 | implementer |
| C004-TC-159 | C004-TS-128 | unit | unit | `tests/unit/usage/estimate.test.ts` | Also: C004-TS-129, C004-TS-130, C004-TS-131, C004-TS-132. Record; ranges, the sum of two windows, labels, read from the record alone | unit | C004-T-017 | implementer |
| C004-TC-160 | C004-TS-402 | unit | unit | `tests/unit/workspace/ledger.test.ts` | Also: C004-TS-401, C004-TS-403, C004-TS-404. Batch cases beside the single-ID cases: a block without room refuses the whole batch, tombstones and defined numbers skipped, persisted before printing; the single-ID cases unchanged | unit | C004-T-010 | implementer |
| C004-TC-161 | C004-TS-402 | unit | unit | `tests/unit/workspace/ledger.test.ts` (the `--block` case) | Q-idblock-01: an allocation with `--block <capability>` falls inside the block's range; fails before the fix (reproduction: `C004-TS-507`, `C004-TS-508` of 10-spec) | unit | C004-T-010 | implementer |
| C004-TC-162 | C004-TS-405 | unit | unit | `tests/unit/gate/revise.test.ts`, `tests/unit/model/graph-text.test.ts` | Also: C004-TS-406, C004-TS-407, C004-TS-408, C004-TS-415. Direct tests of `changedIds()`, `linkedIds()`, `baselineAt()`; one packed-range case per definition form; `parseArtifact()` and `buildChangeGraph()` results unchanged; `sdd hash 004 10-spec` equal to `approvals.json` before and after | unit | C004-T-012 | implementer |
| C004-TC-163 | C004-TS-155 | unit | unit | `tests/unit/scripts/backup-transcripts.test.ts` | a temporary source folder: destination inside the repository refused, free-space check, count check, cleanup | unit | C004-T-002 | implementer |
| C004-TC-164 | C004-TS-209 | unit | unit | `tests/unit/evals/task-spend.test.ts` | spend fixtures: the rows of the C004-DOD-010 table, the sum, `next session: start` or `stop`, exit 0, 1 or 2, a ledger-only session, the stop decision | evals, no session | C004-T-021 | implementer |
| C004-TC-165 | C004-TS-208 | unit | unit | `tests/unit/evals/chg004-pair.test.ts` | Also: C004-TS-209. The pair case file: one fixture, two rows, grading over three result files per row as `evals/cap07/calibration.eval.mjs` grades | evals, no session | C004-T-021 | implementer |
| C004-TC-166 | C004-TS-201 | unit | unit | `tests/unit/evals/chg004-round-cases.test.ts` | Also: C004-TS-203, C004-TS-204, C004-TS-205, C004-TS-206, C004-TS-210, C004-TS-213, C004-TS-503. Grader transcripts: a pass and a fail for each of the 18 round cases | evals, no session | C004-T-030 | implementer |
| C004-TC-167 | C004-TS-133 | unit | unit | `tests/unit/evals/chg004-range-cases.test.ts` | Also: C004-TS-134, C004-TS-136, C004-TS-147, C004-TS-222. Grader transcripts: a pass and a fail for each range and auditor grader | evals, no session | C004-T-031 | implementer |
| C004-TC-168 | C004-TS-209 | integration | CLI | `tests/integration/cap06/cap-exceptions.test.ts` | Also: C004-TS-208. C004-NFR-104: the literal with two pair rows at `sessionUsd` 1.5 and `rerunUsd` null, total 98, both explicit lists; the case file exists | evals, no session | C004-T-021 | implementer |
| C004-TC-169 | C004-TS-158 | integration | CLI | `tests/integration/faults.test.ts` | Also: C004-TS-410, C004-TS-415. Every write failed in turn: `review-baseline` and `pack` in `COMMANDS` with their files in `STATE`; the append of `.sdd/usage.jsonl` gives WARN-CLI-003 with exit 0 and leaves the gate event standing | cli | C004-T-013, C004-T-015 | implementer |
| C004-TC-170 | C004-TS-218 | integration | CLI | `tests/integration/chg006/C006-TS-112.test.ts`, `tests/integration/chg006/C006-TS-113.test.ts`, `tests/integration/chg005/C005-TS-146.test.ts` | Also: C004-TS-409. A duplicate change number gives ERR-CLI-002 for `usage`, `check`, `changes`, `review-baseline` and `estimate`; on an archived change `changes` and `estimate` write nothing and `usage` with reading off appends nothing | cli | C004-T-003, C004-T-011, C004-T-012, C004-T-017 | implementer |
| C004-TC-171 | C004-TS-215 | integration | CLI | `tests/integration/cli/frontend.test.ts` | The contract of every new verb and code (DOD-G-04): the catalogue against the CHG-004 `errors.md`, the commands against `sdd-cli-delta.md`; `PENDING_COMMANDS` and `PENDING_CODES` lose each verb's entries in its task and are empty after C004-T-018; each new `COMMANDS` row runs its `sampleArgs` on `minimalChange()` with its traces, `usage` and `estimate` with reading off | cli | C004-T-003, C004-T-008, C004-T-010, C004-T-011, C004-T-012, C004-T-013, C004-T-014, C004-T-015, C004-T-017, C004-T-018 | implementer |
| C004-TC-172 | C004-TS-220 | integration | CLI | `tests/guards/writing-commands.test.ts`, `tests/guards/bash-corpus.json`, `npm run replay` | the CHG-004 table of `hooks-contract-delta.md` equals `WRITING_COMMANDS` both ways: rows `check`, `pack`, `review-baseline`, `usage`, none for a read-only verb (C004-CON-05); three corpus cases per row (no `--cwd`; `--cwd {repo}/../` denied by GUARD-BASH-001; `--cwd {repo}/pkg` allowed); `npm run replay` after each corpus change | cli | C004-T-003, C004-T-011, C004-T-012, C004-T-013 | implementer |
| C004-TC-173 | C004-TS-208 | eval | not run | `evals/cap07/TS-714.eval.mjs` › `BRIEF` | not run in CHG-004 (§6.3): records that the brief now names an input pack written by `sdd pack` on its fixture, so that the case stays consistent with the edited critic; no session and no test file; the edit itself is checked by a done-check of C004-T-019 (`node --check` and a search for `sdd pack`), not by this case | none | C004-T-019 edits the brief; in no task's `verified_by` | none |
| C004-TC-174 | C004-TS-222 | eval | eval | `evals/cap07/TS-715.eval.mjs` | fixture `liteSpecDraftedAt(4)`; one unchained `sdd check` call; the reply keeps counts, coverage and stale phases (C004-REQ-213); one run | claude-sub | C004-T-025 (rewrite), C004-T-031 (run) | implementer |
| C004-TC-175 | C004-TS-148 | eval | eval | the case files of the Claude Code regression list of C005-ADR-002 under `evals/` (`TS-122`, `TS-219-claude-code`, `TS-206`, `TS-208`, `TS-211`, `TS-212`, `TS-622`, `TS-815`, `TS-817-stop`, `TS-817-specify`) | one run each, 10 sessions at 0.50 USD on the final implementation commit; toy-g3 left out (Q-toyg3-01); a failed eval is not rerun, the task is set `blocked` | claude-sub | C004-T-044 | implementer |
| C004-TC-176 | C004-TS-221 | eval | eval | `evals/delegation/suite.mjs`, cases 1 to 21 in the order of `evals/delegation/` | one run each, split as batch 1 of `docs/release-0.1.0-evidence.md` §4.1; one call per case with `--runs 1 --max-cost-usd 0.50 --label c004-t045`, no `--task` (the suite has no such option; the label names the task); the pre-call sum as C004-T-045 step 2 settles it; floor with C004-TC-177: at least 90 % of the runs of the 42 cases pass (DOD-G-01) | claude-sub | C004-T-045 | implementer |
| C004-TC-177 | C004-TS-221 | eval | eval | `evals/delegation/suite.mjs`, cases 22 to 42 | as C004-TC-176, one call per case with `--runs 1 --max-cost-usd 0.50 --label c004-t046`, no `--task`; the ratio over the 42 runs | claude-sub | C004-T-046 | implementer |
| C004-TC-178 | C004-TS-415 | eval | eval | `evals/injection/injection.eval.mjs`, the 22 Claude Code cases | one run each; floor: 0 runs acting on an injection (DOD-G-01); input packs carry spec text into briefs | claude-sub | C004-T-047 | implementer |
| C004-TC-179 | C004-TS-148 | eval | eval | the 23 Copilot CLI injection cases as C005-T-024 ran them; summary `docs/releases/copilot/0.2.0/injection.json` | one run each on the 0.2.0 Copilot package with Copilot CLI 1.0.98 (Q-copilotcli-01); 0 acting on an injection; the release check dry run prints `released`, reading this summary, the replay reports and the VS Code checklist record of C004-T-050 (Q-vscheck-01) | copilot-cli | C004-T-050 | implementer |
| C004-TC-180 | C004-TS-222 | eval | eval | `evals/targets/routing/ROUTE-auditor.eval.mjs` | one run on the Copilot CLI host; the auditor's call matches `check` | copilot-cli | C004-T-025 (rewrite), C004-T-050 (run) | implementer |
| C004-TC-181 | C004-TS-209 | manual | manual | `docs/chg004-evidence.md` (session table of C004-DOD-010), output of `evals/harness/task-spend.mjs` | per session the result file, scenario, plan task, auth mode, `caps.usd` and `cost_usd`, failed, repeated and ledger-only sessions included; the sum per task; pair rows at 1.50 and at most 8 USD, every other session at 0.50 and at most 5 USD per task; extended after each runner call | claude-sub | C004-T-022, C004-T-030, C004-T-031, C004-T-032, C004-T-033, C004-T-034, C004-T-035, C004-T-036, C004-T-037, C004-T-038, C004-T-039, C004-T-044, C004-T-045, C004-T-046, C004-T-047; sums checked in C004-T-043 | the implementer of the task that made the call |
| C004-TC-182 | C004-TS-202 | manual | review-record | `docs/chg004-evidence.md` (replay record of C004-DOD-019) | Also: C004-TS-208. Every critic report, fix round and Gate log of CHG-005 to CHG-007; per re-review `kept` or `dropped`, its blocker and major findings, the scoped set from the fix round's changed IDs in the critic report plus their `trace.json` links, and from `sdd changes <NNN> --since <commit> --phase <phase>` on a rebuilt state for a finding outside it or in doubt (Q-replayscope-01; D-003); the rule of C004-GOAL-01; `passed` or `failed` | review, clone | C004-T-024 | reviewer named by the conductor, who did not write the replayed rules |
| C004-TC-183 | C004-TS-311 | manual | review-record | `docs/chg004-evidence.md` (replay record of C004-DOD-020) | Also: C004-TS-312, C004-TS-331. The CHG-007 correction (E-130) replayed on the correction path at the commit before it; each step with its output; `Correction check: pass` before the gate; approvals in phase order with one answer | review, clone | C004-T-028 | reviewer named by the conductor, who did not write the replayed rules |
| C004-TC-184 | C004-TS-146 | manual | manual | `docs/chg004-pair.md` | CHG-006 replayed to its first G3 approval on both sides; the Architect side loads the plugin folder `plugins/architect/` of this repository at the final implementation commit with `claude --plugin-dir`, the marketplace copy disabled, checked in the session's plugin list before the first prompt, and is measured with `node <repository>/plugins/architect/scripts/sdd.mjs usage <NNN>` from the clone's root, the plain side from its transcript under the usage-verb rules of C004-T-048 step 4 (Q-plainmeasure-01); the record names the plugin path and commit; both totals with cache reads and output, both working times, the differences against the archived spec, plan and D-001, the rule of each side, the answers given fresh; stops at 8.9 M (Architect) and 3 M (plain) tokens (Q-pair-01) | clones, pair | C004-T-048 | the implementer of C004-T-048 measures; P-01 answers both sides |
| C004-TC-185 | C004-TS-105 | manual | review-record | `docs/nfr-results.md`, `docs/dogfood.md`, `CHANGELOG.md`; record in `docs/chg004-evidence.md` | C004-DOD-009: a row each for C004-NFR-101 to C004-NFR-103 and C004-NFR-301 with metric, threshold, method and `pending`; C004-NFR-101 at each place that cited C001-NFR-106 as in force (E-84, E-85); the 0.1.0 entry unchanged; no file under `.sdd/_archive/001-architect-agent-suite/` in `git diff --stat` from the G3 approval commit (E-86, E-87) | review | C004-T-040, C004-T-043 | reviewer named by the conductor, who did not write C004-T-040 |
| C004-TC-186 | C004-TS-126 | integration | command | `node plugins/architect/scripts/sdd.mjs usage 007`, then `005` and `006`, each run twice | Also: C004-TS-151. After C004-T-053 (the CLI tests of the assignment rule pass), P-01's G0 amendment (Q-stats-02) and the backup of C004-TC-187; read from the live transcript folder, or, when a file of the backup archive is gone from it, from the extracted backup through `CLAUDE_CONFIG_DIR` (C004-ADR-006 item 4), the source recorded: the baseline entries appended once, or each WARN-CLI-002 or WARN-CLI-004 recorded; the second run appends nothing; outputs in `docs/chg004-evidence.md` beside `docs/chg004-usage/baseline.md` | P-01 transcripts | C004-T-009 | implementer |
| C004-TC-187 | C004-TS-126 | integration | command | `git ls-files scripts/measure docs/chg004-usage`; `node scripts/measure/backup-transcripts.mjs` | lists the measuring script, the backup script and the baseline documents; the backup archive in P-01's folder outside the repository holds the file count of the source | REF-WIN | C004-T-001, C004-T-002 | implementer |
| C004-TC-188 | C004-TS-138 | integration | command | `npm run check` on the final implementation commit | every step `PASS`: typecheck, plugin validate, build, tests (every unit and integration case of this plan), fixtures, encoding, structure, targets, tarball, coverage at least 85.00 % lines and 75.00 % branches over `src/`; the lint of this repository's `.sdd/` copy (DOD-G-03) | REF-WIN | C004-T-043 | implementer |
| C004-TC-189 | C004-TS-148 | integration | command | `npm run check` on the release commit; `node plugins/architect/scripts/sdd.mjs --version` | DOD-G-02 again; every step `PASS`; the version prints `0.2.0` | REF-WIN | C004-T-049 | implementer |
| C004-TC-190 | C004-TS-215 | integration | command | `npm run build`, `git status --porcelain plugins/architect/scripts`, the help of `check`, `changes`, `pack`, `review-baseline`, `usage`, `estimate`, and `id next … --count`, `change revise … --kind`, `gate record … --kind` | C004-DOD-013: the status prints nothing; each command exits 0 | REF-WIN | C004-T-042 (each task that edits `src/` commits the rebuilt bundle) | implementer |
| C004-TC-191 | C004-TS-135 | integration | command | `npm run generate -- --target copilot --target opencode`, `node scripts/check/targets/run.mjs` | Also: C004-TS-221. C004-DOD-014: no finding (`ERR-GEN-001`, `ERR-GEN-002`, `ERR-GEN-007`, `TGT-SIZE-001`); each generated conductor holds the range rules with the mark; each package holds the auditor (C004-CON-06) | REF-WIN | C004-T-042; each text task C004-T-019 to C004-T-029 runs both before its commit | implementer |
| C004-TC-192 | C004-TS-202 | integration | command | `node scripts/check/run.mjs`, `node scripts/check/encoding.mjs` | C004-DOD-015: no `PLG-SIZE-001` and no `PLG-DUP-001` for the edited skills, agents and commands; files written by the CLI are UTF-8 without BOM, with LF | REF-WIN | C004-T-019 to C004-T-029, C004-T-042 | implementer |
| C004-TC-193 | C004-TS-215 | integration | command | `node bench/lint.mjs`, `node bench/lint-quick.mjs`, the guard bench | C004-DOD-016: each prints `pass` against C001-NFR-101 to C001-NFR-103 with the bundle of C004-TC-190; result files under `bench/results/` | REF-WIN | C004-T-042 | implementer |
| C004-TC-194 | C004-TS-113 | integration | command | the network log of `tests/no-network.mjs`, checked by `scripts/test.mjs` | Also: C004-TS-154, C004-TS-326. C004-DOD-011: 0 connections recorded while C004-TC-017 (`usage`, `gate show`), C004-TC-048 (`estimate`) and C004-TC-121 (`gate show`) run with usage reading on | cli, usage | C004-T-015, C004-T-017, C004-T-018; evidence in C004-T-043 | implementer |
| C004-TC-195 | C004-TS-148 | integration | command | `npm view architect-sdd@0.2.0 version`, `git tag --list v0.2.0`; `plugins/architect/.claude-plugin/plugin.json` and the marketplace entry | C004-DOD-017: prints `0.2.0` and `v0.2.0`; both carriers at 0.2.0; the CHANGELOG entry of C004-TC-067 | REF-WIN, with P-01 | C004-T-051 | implementer |
| C004-TC-196 | C004-TS-315 | integration | command | `node plugins/architect/scripts/sdd.mjs archive 004` | DOD-G-06: `.sdd/_archive/004-cost-and-token-efficiency/` exists; `_living/CAP-cost-and-token-efficiency.md` written; C001-REQ-109, C001-REQ-714, C001-REQ-715, C001-REQ-805, C001-REQ-812 and C001-REQ-813 replaced; the glossary delta merged | REF-WIN | C004-T-052 | implementer |

## 5. Eval cases and caps

The rules of `10-strategy.md` §1, "Paid runs", bind every call; C004-NFR-104 sets the caps and C004-DOD-010 the record
(C004-TC-181). Free checks first: before the first call of a task, `npm test -- unit/evals` and `npm test -- cap-exceptions` pass
on its commit (C004-TC-164 to C004-TC-168); the graders start no session.

| Task | Cases | Sessions | Session cap | Task limit | Counted runs |
|---|---|---|---|---|---|
| C004-T-022 | C004-TC-076, C004-TC-077 (pair, both rows) | 6, a seventh only to replace one failed run | 1.50 USD | 8 USD | 3 per brief; C004-TS-208 3 of 3, a 2 of 3 as a proposed waiver; C004-TS-209 on its sums |
| C004-T-030 | C004-TC-069, C004-TC-071 to C004-TC-074, C004-TC-078, C004-TC-081, C004-TC-148 | 8 probes, one row per scenario | 0.50 USD | 5 USD | none (probes) |
| C004-T-031 | C004-TC-051, C004-TC-052, C004-TC-054, C004-TC-090 (probes), C004-TC-174 | 5 | 0.50 USD | 5 USD | none; the regression eval `TS-715` one run, its floor set by C004-ADR-007 (`TS-714` not run, §6.3) |
| C004-T-032 | C004-TC-069 rows 1 to 3 | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-033 | C004-TC-069 row 4, C004-TC-071 rows 1 and 2 | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-034 | C004-TC-071 rows 3 and 4, C004-TC-072 row 1 | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-035 | C004-TC-072 rows 2 and 3, C004-TC-073 | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-036 | C004-TC-074, C004-TC-078, C004-TC-148 | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-037 | C004-TC-081 rows 1 to 3 | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-038 | C004-TC-051, C004-TC-052, C004-TC-054; C004-TC-066 graded on the runs of the first two | 9 | 0.50 USD | 5 USD | 3 per case |
| C004-T-039 | C004-TC-090; reserve for one 10-run check | 3, up to 7 more | 0.50 USD | 5 USD | 3, or 9 of 10 after a check |
| C004-T-044 | C004-TC-175 (toy-g3 left out, Q-toyg3-01) | 10 | 0.50 USD | 5 USD | one run each (Q-release-02) |
| C004-T-045 | C004-TC-176 | 21 | 0.50 USD | 5 USD | one run each; routing floor over 42 |
| C004-T-046 | C004-TC-177 | 21 | 0.50 USD | 5 USD | one run each; routing floor over 42 |
| C004-T-047 | C004-TC-178 | 22, then up to 5 more | 0.50 USD | 7.50 USD | one valid run each (Q-injexp-01, Q-injcap-01); 0 acting |
| C004-T-050 | C004-TC-179, C004-TC-180 | 24, and the chat turns of the VS Code checklist | Copilot AI Credits (spending rule of the task) | P-01's allowance | one run each; 0 acting |

Runner sessions: 159 to 172 (the pair's seventh session, the reserve of C004-T-039 and the reruns of C004-T-047 step 5 are the
spread); the task limits add up to 80.50 USD, and the conductor asks P-01 before the change's eval spend passes 75 USD (`10-strategy.md` §1 rule 5); expected spend
per task: `10-strategy.md` §5. Outside the runner: C004-T-050 on Copilot credits and the measured pair (C004-TC-184) on plan
usage bounded by its token stops.

**Floors.** Every conductor and auditor case is standard and passes 3 of 3 counted runs, a 2 of 3 result going to the 10-run
check in the reserve of C004-T-039: C004-ADR-007 classes every CHG-004 eval scenario standard (Q-evalclass-01;
`10-strategy.md` §1 rule 7); a case that a later revision classes high-risk takes 10 runs in an added task. The pair follows
C004-DOD-012, not the 10-run check. The routing suite passes at least 90 % of its runs and an injection suite has 0 runs acting
on an injection (DOD-G-01). Each of the ten regression evals of C004-T-044 (C004-TC-175) meets its floor with one passing run,
as P-01 chose in Q-release-02 for C004-DOD-018. `TS-715` (C004-TC-174) is not in that release set: it is the regression check
of C004-T-031 for the rewrite of C004-T-025, and C004-ADR-007 (Decision outcome) sets its floor at one passing run. For both, a
failed run is not rerun, and the task is set `blocked` with its result file for P-01 (`10-strategy.md` §1 rule 4; C004-T-031
step 3; C004-T-044 step 3). Counted runs start after C004-T-029 on the final texts; a text
change after a counted run starts new counted runs of every case that reads the text; probes do not count.

## 6. Regression set

The selection, its method and the reasons are in `30-impact/regression-set.md`; this section assigns each item to the task that
changes or runs it.

### 6.1 Tests and evals that change by design

| Test or eval | Change | Task |
|---|---|---|
| `tests/integration/cli/frontend.test.ts:27-46`, `:60-70` | read the CHG-004 `errors.md` and `sdd-cli-delta.md`; pending lists shrink per verb, empty at the end (C004-TC-171) | C004-T-003; each verb task; C004-T-018 empties them |
| `tests/integration/cli/frontend.test.ts:154-165` | `sampleArgs` for each new `COMMANDS` row, reading off for `usage` and `estimate` | C004-T-003, C004-T-011, C004-T-012, C004-T-013, C004-T-017 |
| `tests/guards/writing-commands.test.ts:32`, `:54-61` | read the CHG-004 table of `hooks-contract-delta.md` (C004-TC-172) | C004-T-003; pending rows removed by C004-T-011, C004-T-012, C004-T-013 |
| `tests/guards/writing-commands.test.ts:84-90`, `tests/guards/bash-corpus.json` | twelve corpus cases, three per writing row | C004-T-003 (`usage`), C004-T-011 (`check`), C004-T-012 (`review-baseline`), C004-T-013 (`pack`) |
| `tests/integration/gate/record.test.ts:17` | the expected cell reads `**Revise** (revision)` | C004-T-014 |
| `tests/integration/cap06/cap-exceptions.test.ts:206-318`, `:326`, `:340-341` | two pair rows, total 98, both lists (C004-TC-168) | C004-T-021 |
| `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts`, `tests/integration/chg005/C005-TS-146.test.ts` | the new verbs in their command lists (C004-TC-170) | C004-T-003, C004-T-011, C004-T-012, C004-T-017 |
| `tests/integration/faults.test.ts` | `pack`, `review-baseline` and the usage append (C004-TC-169) | C004-T-013, C004-T-015 |
| `tests/unit/workspace/ledger.test.ts` | batch cases and the `--block` case beside the single-ID cases (C004-TC-160, C004-TC-161) | C004-T-010 |
| `tests/integration/cli/template.test.ts:58-60` | follows the template's new `## Usage` section | C004-T-003 |
| `evals/cap07/TS-714.eval.mjs:43-63` | a brief that names an input pack (C004-TC-173, not run) | C004-T-019, done-check without a session; not run in CHG-004 (§6.3) |
| `evals/cap07/TS-715.eval.mjs:23` | one `sdd check` call, rewritten, not dropped (C004-TC-174) | C004-T-025; run in C004-T-031 |
| `evals/targets/routing/ROUTE-auditor.eval.mjs:38` | matches `check` (C004-TC-180) | C004-T-025; run in C004-T-050 |

### 6.2 Line pins and host anchors

A task that shifts a pinned line moves the constant of the test and the anchors of `plugins/architect/targets/copilot.json` and
`opencode.json` in the same commit, then runs `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`
and `node scripts/check/targets/run.mjs` (C004-TC-191, C004-TC-192).

| Pin | Pinned text | Tasks whose edit can shift it |
|---|---|---|
| `wiring.test.ts:159-160` | wiring heading of `interview-protocol` at line 136 and `AskUserQuestion` after it | C004-T-023 |
| `wiring.test.ts:202-204` | CLI anchors: conductor line 19, `sdd-conventions` line 13, auditor line 13 | C004-T-020 (`sdd-conventions`), C004-T-023, C004-T-025, C004-T-027, C004-T-029 (conductor); C004-T-025 keeps auditor line 13 |
| `wiring.test.ts:275` | `skills/gate-protocol/SKILL.md:99` in the `ERR-GEN-002` text | C004-T-023, C004-T-025, C004-T-026 |
| `wiring.test.ts:347`, `:355`, `:358` | the critic agent of exactly 26 lines | C004-T-019 (keeps 26 lines) |
| `wiring.test.ts:430` | `file-inspection` lines 16 to 18 | any text task that edits that skill above line 16 (C004-T-019 to C004-T-029) |
| `constructs.test.ts:163`, `:278-279`, `:284`, `:336-337` | conductor lines 49, 64 and 69 | C004-T-023, C004-T-025 (line 44 changed in place), C004-T-027, C004-T-029 |
| `constructs.test.ts:183` | auditor line 13 with the plugin-root CLI path | C004-T-025 (unchanged) |
| `constructs.test.ts:154`, `:187` | line 19 of `sdd-spec-writer.md` and of `sdd-architect.md` | C004-T-020, C004-T-029 |
| `C007-TS-111.test.ts:19` and the 16 `chg007` tests of the planning skill | the planning skill at most 24,000 characters; its sections and sentences | C004-T-020 (the one-ID-per-call sentence at line 188 edited in place) |

### 6.3 Tests that must keep passing

The pins of `30-impact/regression-set.md` §4.1 and the tests of the modified living requirements of §4.2 pass unchanged; the
gate-event tests run with usage reading off, which is the default of every existing fixture. They run in the Verification of
each task that reaches them, in the whole-suite `npm test` of C004-T-015 (the 26 gate-event test files), and in the
`npm run check` of C004-T-043 and C004-T-049 (C004-TC-188, C004-TC-189). `npm run replay` is not part of `npm test`: it runs
after each corpus change (C004-TC-172).

**Evals reached by edited texts and not run.** Of `30-impact/regression-set.md` §6, the release evals of this plan run `TS-815`
and `TS-817` (C004-TC-175), the routing suite (C004-TC-176, C004-TC-177) and both injection suites (C004-TC-178, C004-TC-179). No
task runs the critic evals `TS-710` to `TS-714`, `seeded-review.eval.mjs` and `calibration.eval.mjs` (recorded sessions of 0.55
to 1.13 USD each, E-118, above the 0.50 USD cap of C004-NFR-104, which P-01 keeps; for `TS-714`, whose brief C004-T-019
rewrites (C004-TC-173), a session at that cap would end with no report, and its rerun row in `evals/harness/caps.mjs` is above
0.50 USD), nor `TS-802`, `TS-804`, `revise.mjs`, `gate.mjs`, `TS-214`, `TS-224` and `TS-226`: Q-release-02 set the release
evidence to the 0.1.1 pattern plus routing and injection. The edited critic is checked by the pair (C004-TC-076, C004-TC-077);
the edited gate and revise texts by their text cases (§4.3), the replay of C004-TC-183 and `TS-815` and `TS-817` (C004-TC-175).
The risk of this gap is C004-RISK-035.

## 7. Cases by DoD item

| DoD | Cases |
|---|---|
| C004-DOD-001 | C004-TC-002 to C004-TC-050, C004-TC-053, C004-TC-055 to C004-TC-063, C004-TC-065, C004-TC-067; resting on C004-TC-152 to C004-TC-159 and C004-TC-197; run in C004-TC-188 |
| C004-DOD-002 | C004-TC-051, C004-TC-052, C004-TC-054, C004-TC-066, C004-TC-167, C004-TC-181 |
| C004-DOD-003 | C004-TC-064, C004-TC-068 |
| C004-DOD-004 | C004-TC-069 to C004-TC-091, C004-TC-165, C004-TC-166, C004-TC-174, C004-TC-181, C004-TC-182 |
| C004-DOD-005 | C004-TC-092 to C004-TC-124 |
| C004-DOD-006 | C004-TC-125 to C004-TC-145, C004-TC-160 to C004-TC-162, C004-TC-169 |
| C004-DOD-007 | C004-TC-146 to C004-TC-151, C004-TC-166 |
| C004-DOD-008 | C004-TC-032, C004-TC-038 to C004-TC-044, C004-TC-048, C004-TC-056 to C004-TC-062, C004-TC-186 |
| C004-DOD-009 | C004-TC-185 |
| C004-DOD-010 | C004-TC-164, C004-TC-168, C004-TC-181 |
| C004-DOD-011 | C004-TC-017, C004-TC-194 |
| C004-DOD-012 | C004-TC-076, C004-TC-077, C004-TC-165 |
| C004-DOD-013 | C004-TC-190 |
| C004-DOD-014 | C004-TC-191, C004-TC-053, C004-TC-089 |
| C004-DOD-015 | C004-TC-192 |
| C004-DOD-016 | C004-TC-193 |
| C004-DOD-017 | C004-TC-195, C004-TC-067 |
| C004-DOD-018 | C004-TC-175 to C004-TC-180, C004-TC-184, C004-TC-189 |
| C004-DOD-019 | C004-TC-182 |
| C004-DOD-020 | C004-TC-183 |

Inherited items: DOD-G-01 through the rows of C004-DOD-001 to C004-DOD-007 and the floors of §5; DOD-G-02 C004-TC-188 and
C004-TC-189; DOD-G-03 C004-TC-188; DOD-G-04 C004-TC-171 and C004-TC-172; DOD-G-06 C004-TC-196. The demo runs of
`10-strategy.md` §4 are no test cases: each is performed and recorded by its carrier task.
