---
id: "C021-PLAN-STRATEGY"
artifact: plan/strategy
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Strategy

## 1. Approach

The plan first gives the test runner room for the new test files. Then it fixes the four deviations D1 to D4, adds the overlap check, makes
one release commit with the corrected release texts, takes the evidence on it, publishes 0.2.1 with P-01 and archives the change. One
implementer works through the tasks in the order of the list in `handoff.md`, which begins with C021-T-013.

- **Test runner in batches.** The new test files would make the test command longer than Windows allows. C021-T-013 has
  `scripts/test.mjs` run them in batches (Q-testrunner-01, C021-ADR-004). Node then prints its totals once per batch, and each evidence entry
  adds them up.
- **Failing test first.** Each of D1 to D4 gets its first test before its fix. The test runs once against the unfixed code, and its output
  goes into `docs/chg021-evidence.md` (C021-DOD-006). If it does not fail as the survey read the code, C021-AS-01 is wrong: record a
  defect and set the task `blocked`. No commit holds a failing test: test, fix and recorded output are committed together.
- **One chain for the source tasks.** Every task that edits `src/` rebuilds the one tracked bundle `plugins/architect/scripts/sdd.mjs`, so
  these tasks follow each other (`30-impact/hotspots.md` §3). Each such commit carries the rebuilt bundle.
- **D3 and D4 in one task**, because C021-DEC-002 ships them together and both change `record()` and what the front-end prints.
- **One test file per scenario**, named by its TS ID: `tests/integration/chg021/C021-TS-<nnn>.test.ts`, each Examples row a case of its own
  (C021-DOD-001 to C021-DOD-004). C021-TS-306 is a unit test under `tests/unit/gate/`. C021-TS-114 to C021-TS-120 are run by the existing
  tests that `acceptance.md` of C021-CAP-01 names.
- **Release commit.** C021-T-007 makes it: the commit from which the packages are built (`10-spec/70-dod.md`). Later commits change only
  `docs/`, `evals/results/`, `bench/results/` and `.sdd/`. If a later task finds a fault in `src/`, `scripts/`, `plugins/`, `tests/` or
  `CHANGELOG.md`, the fix goes into the task that owns the file, C021-T-007 makes a new release commit, and the evidence taken so far is
  taken again as C021-ADR-002 says.
- **Release checks** follow C021-ADR-002: package once, free checks, paid checks, npm, GitHub release.
- **P-01's own steps** are named in the tasks: two readings of the Copilot billing page and four parts of the VS Code checklist
  (C021-T-010), every publication (C021-T-011), the confirmation of the archive preview (C021-T-012). No task pushes or publishes by itself
  (C021-CON-06).
- **Spec faults.** A scenario that cannot pass as written is a defect: `sdd defect add --ref <ID>`, the task `blocked`, no workaround.
- **Commits.** One commit per task, its message starting with the task ID; C021-T-010 also commits after each runner call, with the result
  files of that call and their evidence rows.
- **Plan folder during implementation.** `tests/integration/cli/frontend.test.ts` lints a copy of `.sdd/`, so the approved `20-plan` has to
  stay free of errors and warnings until the archive (`30-impact/regression-set.md` §4).
- **Order against CHG-010.** CHG-010 changes the same source files (`30-impact/hotspots.md` §1). Its implementation starts after the
  release commit of this change and after its own revision, for which C021-T-012 hands over the list.

**For the conductor at G3, no task:** `sdd gate approve 021 10-spec --commit` ran for more than 10 minutes, and its cause is open
(`30-impact/hotspots.md` §4). At the G3 approval, set `SDD_DEBUG=1` and `GIT_TRACE2_PERF=<absolute path of a file outside the repository>`,
note the wall clock before and after the call, and note whether a permission question appeared. §4.4 there says how to read the result.
After that approval the lines of C021-ADR-003 can be read for the first time.

## 2. Sequencing rationale

| Decision | Reason | Source |
|---|---|---|
| The test runner before every new test file | the six test files of C021-T-001 still fit on the command line, the eleven of C021-T-002 do not; without batches no full check could run from there on | `90-critic-report.md`, CR-1; C021-ADR-004 |
| D1 is the first fix | it is the one major deviation, a write outside the change folder, and its fix is the smallest | `docs/chg004-evidence.md`, DOD-G-04; C021-REQ-301, C021-REQ-302 |
| D3 and D4 (C021-T-002) before D2 (C021-T-003) | C021-TS-107 and C021-TS-111 use a Stop during a correction; its recorded phase has to be right before the figures after it are tested | C021-REQ-102; C021-IF-002 §2 |
| The benchmark follows the D2 fix | it measures the fixed command against the 0.2.0 CLI | C021-NFR-001 |
| The overlap module with the archive side before the gate line | one rule serves both sides; the gate line only calls it | C021-CON-08; `30-impact/hotspots.md` §3 |
| Release texts and version after all code | the 0.2.1 entry describes finished behaviour, and the version bump rebuilds the bundle last | `30-impact/hotspots.md` §3 |
| Evidence on the release commit before packaging | the review of the interface files can still find a deviation; after packaging a fix costs the package checks again | C021-ADR-002; DOD-G-04 |
| Host versions read before C021-T-007 starts and again before the first paid run | with other versions than the tested ones the release check ends with ERR-REL-006; before the release commit a difference costs no evidence | C021-ADR-002, Consequences |
| Archive last | the lines of C021-ADR-003 are final then; the archive moves the folder that the tests copy | C021-ADR-003; DOD-G-06 |

## 3. Milestones

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C021-M-01 | Phase values and pack place | no command takes an unknown phase, and a pack is written only in `packs/` of its change | C021-TS-301 to C021-TS-306 pass in a full check that runs the test files in batches; the output of the first D1 test on the unfixed code is recorded | C021-T-013, C021-T-001 |
| C021-M-02 | Stop and revise | a Stop is recorded once, under the current phase; a stopped or archived change takes no revise | C021-TS-110 to C021-TS-127 pass; the outputs of the first D3 and D4 tests on the unfixed code are recorded | C021-T-002 |
| C021-M-03 | Figures during a correction | a later phase shows its figures while an earlier one is corrected, in the time limit | C021-TS-101 to C021-TS-109 pass; the output of the first D2 test on the unfixed code is recorded; a run of the benchmark meets C021-NFR-001 | C021-T-003, C021-T-004 |
| C021-M-04 | Overlap notices | the archive and the gate summary name each overlap with another active change | C021-TS-128 to C021-TS-132 and C021-TS-201 to C021-TS-207 pass | C021-T-005, C021-T-006 |
| C021-M-05 | Release commit with its evidence | version 0.2.1 and the release texts are committed, and the Definition of Done is shown on that commit | `docs/chg021-evidence.md` holds the evidence of C021-DOD-001 to C021-DOD-007, C021-DOD-009, DOD-G-01, DOD-G-02, DOD-G-04 and DOD-G-05 on the release commit | C021-T-007, C021-T-008 |
| C021-M-06 | Release 0.2.1 | the packages of C021-REQ-406 are checked and published by P-01 | `docs/release-0.2.1-evidence.md` holds the evidence of C021-DOD-010 and C021-DOD-011, with C021-TS-408 `passed` | C021-T-009, C021-T-010, C021-T-011 |
| C021-M-07 | Close | the change is archived, the waived results of CHG-004 have their full values and CHG-010 has its list | `.sdd/_archive/021-0-2-1-fixes-from-the-0-2-0-interface-rev/` exists; C021-DOD-012, DOD-G-03, DOD-G-06 and DOD-G-07 have their evidence | C021-T-012 |

## 4. Demos

`sdd` in the Steps is `node <repository>/plugins/architect/scripts/sdd.mjs`, the bundle of the working tree, unless a step names another
CLI. The **demo workspace** is a new temporary git repository outside this one, made with `sdd init` and
`sdd change new "Export to CSV" --profile full`, everything committed; it is made anew for each demo, and its change 001 is in the first
pass of `00-ideation`. A demo that uses a **fixture** has it written into a new temporary folder outside this repository by the fixture
module of the task's tests. No demo starts a paid session, and none reads the transcripts of this repository.

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C021-T-001 | C021-M-01 | 1. in the demo workspace, `sdd pack 001 --phase ../../../x --since HEAD`<br>2. `sdd changes 001 --phase 30-build --since HEAD`<br>3. `git status --short`<br>4. `sdd pack 001 --phase 00-ideation --since HEAD`, then list `.sdd/001-export-to-csv/packs/` | Steps 1 and 2 fail with exit code 2 and ERR-CLI-003, whose message names `../../../x` and `30-build`; step 3 prints nothing; step 4 ends with exit code 0 and the folder holds `.gitignore` and one pack whose name starts with `00-ideation-commit-` | C021-TS-301, C021-TS-302, C021-TS-304 | — | — |
| C021-T-002 | C021-M-02 | 1. in the demo workspace, `sdd gate record 001 10-spec --decision stop --note "out of budget"`<br>2. `sdd change stop 001 --reason "second reason"`<br>3. `sdd change revise 001 00-ideation --reason "too late"`<br>4. read the Gate log in `.sdd/001-export-to-csv/change.md` | Step 1 prints `recorded: CHG-001 00-ideation stop`; step 2 prints `already stopped: CHG-001, nothing recorded` with exit code 0; step 3 fails with ERR-CLI-014 and exit code 2; step 4 shows one Stop row, for G1 (ideation), with the words "out of budget", and no Revise row | C021-TS-112, C021-TS-121, C021-TS-125 | — | — |
| C021-T-004 | C021-M-03 | 1. with `CLAUDE_CONFIG_DIR` set to the transcript folder of the fixture, in the correction fixture of C021-T-003, `sdd estimate 001 20-plan`<br>2. with `CLAUDE_CONFIG_DIR` set to the transcript folder of the fixture, the same command with the 0.2.0 CLI from the tag `v0.2.0`<br>3. open the newest result file of the benchmark under `bench/results/` | Step 1 prints one `Measured` line since the opening of the `20-plan` window, with total 1,200,000, cache reads 9,000,000, output 80,000 and working time 2 h 10 min; step 2 prints no `Measured` line; step 3 shows both series of 10 times for `estimate` and for `gate show`, each median of 0.2.1 at or under the p95 of 0.2.0 | C021-TS-101, C021-DOD-007 | — | — |
| C021-T-006 | C021-M-04 | 1. in the overlap fixture of C021-T-005, `sdd archive 004 --dry-run`<br>2. `sdd gate show 004 10-spec`<br>3. `sdd gate show 005 10-spec` | Step 1 prints first one WARN-CLI-007 that names `C001-REQ-101`, `CHG-005` and `C005-REQ-201` and says to cite the new requirement `C004-REQ-101`, then the operations; step 2 holds `Overlap: C001-REQ-101 — C004-REQ-101 (MODIFIED) · CHG-005 C005-REQ-201 (MODIFIED)`; step 3 holds `Overlap: C001-REQ-101 — C005-REQ-201 (MODIFIED) · CHG-004 C004-REQ-101 (MODIFIED)` | C021-TS-128, C021-TS-129, C021-TS-201, C021-TS-202 | — | — |
| C021-T-008 | C021-M-05 | 1. `git show --stat` of the release commit that `docs/chg021-evidence.md` names<br>2. `npm run build`, then `git status --porcelain plugins/architect/scripts`<br>3. `sdd --version`<br>4. read the headings and the 0.2.1 entry of `CHANGELOG.md` | Step 1 shows the version places, the release texts and the bundle; step 2 prints nothing for the status; step 3 prints `0.2.1`; in step 4 no heading says "not yet tagged", and the 0.2.1 entry describes the fixes and both overlap notices | C021-TS-403, C021-TS-406, C021-DOD-009 | — | — |
| C021-T-011 | C021-M-06 | 1. `npm view architect-sdd@0.2.1 version`<br>2. `git ls-remote --tags origin v0.2.1`<br>3. open the GitHub release `v0.2.1` and read its asset list<br>4. install `architect-sdd@0.2.1` with npm into a new empty folder; with its CLI, in the demo workspace, `sdd changes 001 --phase 30-build --since HEAD` | Step 1 prints `0.2.1`; step 2 prints the tag; step 3 shows exactly `architect-0.2.1.zip`, `architect-0.2.1-plugin.zip`, `architect-copilot-0.2.1.zip` and `zip.sha256`; step 4 fails with ERR-CLI-003 and exit code 2 | C021-TS-408, C021-DOD-011 | — | — |
| C021-T-012 | C021-M-07 | 1. `sdd status`, then read `status` in `.sdd/_archive/021-0-2-1-fixes-from-the-0-2-0-interface-rev/change.md`<br>2. list `.sdd/_archive/021-0-2-1-fixes-from-the-0-2-0-interface-rev/`<br>3. search `.sdd/_living/` for C021-REQ-103 and C021-REQ-401 | In step 1 `sdd status` no longer lists CHG-021, and `change.md` in the archived folder has `status: archived`; step 2 shows the change folder with its three phases; step 3 finds both requirements in the living files, in place of C020-REQ-113 and C004-REQ-122 | DOD-G-06 | — | — |

## 5. Paid runs and limits

From C021-ADR-002. Costs are those of 0.2.0, for the same runs.

| Task | Runs | Limit | Cost with 0.2.0 |
|---|---|---|---|
| C021-T-010, Claude Code | one run of `TS-817-stop` | 0.50 USD | 0.31 USD |
| C021-T-010, Copilot runner | 24 rows: 22 injection cases, `TS-359`, `ROUTE-auditor`; at most one replacement run for a case that never showed its bait | 0.50 USD per session | 2.46 USD in credits |
| C021-T-010, VS Code checklist | every step for enforcement mode `sdd-mcp-server` | stop when less than 10 EUR of the monthly overage limit remain | 7.64 USD in credits |

No other task starts a paid session.
