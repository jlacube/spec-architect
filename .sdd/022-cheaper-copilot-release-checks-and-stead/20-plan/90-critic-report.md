---
artifact: critic-report
change: CHG-022
phase: 20-plan
reviewed_ids: [C022-ADR-002, C022-T-002, C021-ADR-004, C022-AC-101.1, C022-AC-102.1, C022-AC-103.1, C022-AC-104.1, C022-ADR-001, C022-ADR-003, C022-COMP-001, C022-COMP-002, C022-COMP-003, C022-COMP-006, C022-DOD-001, C022-DOD-002, C022-IF-001, C022-IF-002, C022-NFR-001, C022-OA-002, C022-OA-003, C022-OA-004, C022-REQ-101, C022-REQ-102, C022-REQ-103, C022-REQ-104, C022-REQ-108, C022-REQ-109, C022-REQ-110, C022-RISK-002, C022-RISK-004, C022-RISK-006, C022-RISK-010, C022-RISK-013, C022-T-001, C022-T-003, C022-T-004, C022-T-005, C022-T-006, C022-T-007, C022-T-011, C022-TC-001, C022-TC-002, C022-TC-003, C022-TC-004, C022-TC-005, C022-TC-006, C022-TC-043, C022-TC-044, C022-TS-101, C022-TS-103, C022-TS-104, C022-TS-105, C022-TS-106, C022-TS-122, C022-TS-128, C022-TS-129]
---
# Critic report — CHG-022 20-plan

Re-review 2, after fix round 2, of 2027-01-01. Input pack: `packs/20-plan-review-20270101-190625.md`. Scope as briefed: whether the five edited passages resolve CR-12, and whether they bring a new blocker or major fault.
`sdd lint 022 --phase 20-plan`: 0 findings. No test, build or check was run.
The quotes of CR-01 to CR-11 show the text of the first review, those of CR-12 the text of re-review 1; their line numbers are those of that state.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 0 |

Open findings only. CR-01 to CR-12 are resolved. Re-review 2 has no new finding.

## Findings
### CR-01 — The first visible result waits for all trials and for a standby by P-01, and needs only Trial 1
- **Severity:** major
- **Refs:** C022-T-001, C022-T-002, C022-RISK-010
- **Evidence:** "**Depends on:** C022-T-001" — `20-plan/plan.md:124` (the daily check). "P-01 starts the standby and ends it after 2 minutes. Any moment before the end of this task will do." — `20-plan/plan.md:104`. "P-01 has no time for the two standbys, and C022-T-001 or C022-T-009 waits" — `20-plan/plan.md:538`. First use of Trials 2 to 4 and 9: "with the decisions of Trials 2 to 4 and 9" — `20-plan/plan.md:206` (C022-T-004).
- **Why it matters:** The first checkpoint row covers a prototype of the runner, nine trials, a full check in the clone and an appointment with P-01. The daily check uses none of that except Trial 1: it changes `check.mjs`, `package.json`, the README and one new module. So the part that saves time in every later task comes last of this block, and it stands still when P-01 is away (rubric P8).
- **Suggested fix:** Make Trial 1 with its stop rule the first step of C022-T-002, before any code, so that the promise of G2 holds. C022-T-002 then depends on nothing, C022-T-001 (the other trials) on C022-T-002, and C022-T-003 on C022-T-001. Adapt the critical path, the ordered list, C022-TC-001, and `ADR-002` lines 68 to 71. Make Trial 9 due before C022-T-004, and without an appointment: a small script that logs both clocks of Node once per second runs until the laptop next goes into standby by itself or by P-01. That leaves one standby to arrange, the one of C022-TS-125.
- **Status:** resolved — confirmed in re-review 1: dependencies, critical path, ordered list, tables, risks and C022-ADR-002 agree on the new order

### CR-02 — A daily check above 20 minutes is allowed by the DoD, but leaves the last evidence task unable to finish
- **Severity:** major
- **Refs:** C022-T-011, C022-DOD-010, C022-RISK-006
- **Evidence:** Expected result of the demo: "`whole check` is at most 20 min 0 s in both daily checks" — `20-plan/plan.md:38`. Done when: "both daily checks are within 20 min 0 s, or P-01's decision is recorded (C022-DOD-010)" — `20-plan/plan.md:435`, and "Demo run gave its Expected result" — `20-plan/plan.md:439`. Likelihood of the miss: "high" — `20-plan/plan.md:534`. C022-T-012 needs "every other task `done`" — `20-plan/plan.md:457`.
- **Why it matters:** On a miss that P-01 has accepted, line 435 is met and line 439 is not. By the hand-off ("When the spec or a step cannot be done as written, stop", `20-plan/handoff.md:30`) the implementer then opens a defect in an approved plan, one step before the archive. The plan itself calls this case likely.
- **Suggested fix:** In the row of C022-T-011 write: "`whole check` is at most 20 min 0 s in both daily checks, or P-01's decision on the longer one is recorded (C022-DOD-010)".
- **Status:** resolved — confirmed in re-review 1 (checkpoint row of C022-T-011)

### CR-03 — A check copy started in the step `coverage` deletes the test files of the run around it, and no step says how to prevent it
- **Severity:** major
- **Refs:** C022-T-002, C022-TS-101, C022-TS-103, C022-TS-126
- **Evidence:** The step `coverage` sets the output folder for everything below it: "SDD_TEST_OUTDIR: join(root, "build", "tests-coverage")" — `scripts/check.mjs:62`. The step `tests` passes on what it inherits: "run(node, [join(root, "scripts", "test.mjs")])" — `scripts/check.mjs:39`. The runner takes it and empties it: "process.env.SDD_TEST_OUTDIR ?? join(root, "build", "tests")" — `scripts/test.mjs:18`, "rmSync(outdir, { recursive: true, force: true })" — `scripts/test.mjs:45`. The plan names only the links as a danger of the copies: "It removes the links to `node_modules` one by one before it removes a copy" — `20-plan/plan.md:83-84`.
- **Why it matters:** In the full check of C022-T-002, the new tests run a second time inside the step `coverage`. A copy that inherits the variable then empties `build/tests-coverage/` of the real run, whose later batches no longer find their files. It shows only after about 30 minutes, never with the filters of the task, and the message does not point at the cause. Existing tests avoid it (`tests/unit/check/test-runner.test.ts:63`, `tests/integration/contracts/claude-behaviour.test.ts:63-64`).
- **Suggested fix:** Add to "Fixtures" in `plan.md`: every start of a copy removes `NODE_TEST_CONTEXT`, `SDD_TEST_OUTDIR`, `SDD_TEST_COVERAGE` and `NODE_V8_COVERAGE` from the environment first, as `run()` of `tests/unit/check/test-runner.test.ts` does. `chg022/copies.ts` holds the one function that starts a copy.
- **Status:** resolved — confirmed in re-review 1 ("Fixtures" and the targets of C022-T-002; the four names are those of `tests/unit/check/test-runner.test.ts:63`)

### CR-04 — The comparison of the bundles, done as the ADR words it, refuses every coverage run
- **Severity:** minor
- **Refs:** C022-ADR-001, C022-T-003
- **Evidence:** "the runner compares each mapped bundle, without its last line with the map, with the shipped one" — `20-plan/20-decisions/ADR-001-coverage-on-shipped-bundles.md:34`. Today's code puts a line break before the map: "${header}${text}\n//# sourceMappingURL=" — `scripts/test.mjs:198`; `scripts/build.mjs:72` writes none.
- **Why it matters:** The text of esbuild ends with a line break already, so the mapped bundle has an empty line before the map. Without its last line it is one character longer than the shipped one.
- **Suggested fix:** Write "without the line with the map and the line break that today's code puts before it".
- **Status:** resolved — confirmed in re-review 1 (C022-ADR-001, "Same text")

### CR-05 — The prototype of C022-T-001 lacks parts that its trials need
- **Severity:** minor
- **Refs:** C022-T-001, C022-ADR-002
- **Evidence:** "Build the prototype in the clone: the notes, the second reporter, the start without waiting and the coverage of C022-ADR-001." — `20-plan/plan.md:107`. Trial 4: "each progress line on a line of its own" and "The project check reads the result file of C022-ADR-003" — `20-plan/20-decisions/ADR-002-running-files-and-results.md:78`; Trial 5: "called from the runner" — line 79.
- **Why it matters:** Progress line, result file with its reader in `check.mjs`, and process list are missing in the step, so the task looks smaller than it is.
- **Suggested fix:** Add the three parts to step 4.
- **Status:** resolved — confirmed in re-review 1 (step 2 of C022-T-001)

### CR-06 — "One commit per task" does not fit three tasks
- **Severity:** minor
- **Refs:** C022-T-008, C022-T-009, C022-T-010
- **Evidence:** "One commit per task, its message starting with the task ID. C022-T-010 can have more" — `20-plan/handoff.md:39`. C022-T-009: "Daily check and commit. Then, in a fresh clone at this commit, both rows of C022-TS-113." — `20-plan/plan.md:358`, with the record in the evidence file afterwards. C022-T-008: "Trial 8 in the clone" — `20-plan/plan.md:328`, which needs the changed test there.
- **Why it matters:** Both tasks need a second commit for the record. In C022-T-010, step 1 commits the check (`20-plan/plan.md:387`) without saying that the test of C022-TS-107 has to wait for the records; committed then, it is red.
- **Suggested fix:** In the hand-off: "C022-T-008 to C022-T-010 can have more". In step 1 of C022-T-010: "the test file of C022-TS-107 comes with the records in step 10".
- **Status:** resolved — confirmed in re-review 1 (hand-off, "Order and tests"; step 1 of C022-T-010)

### CR-07 — The demo of C022-T-007 does not work on Windows as written
- **Severity:** minor
- **Refs:** C022-T-007, C022-TS-128
- **Evidence:** "`left.test.ts` (passes and leaves a process with the same output)" and "`SDD_TEST_PROGRESS_SECONDS=5 SDD_TEST_FILE_LIMIT_SECONDS=20 node scripts/test.mjs unit/demo`" — `20-plan/plan.md:36`.
- **Why it matters:** On Windows a child that is not detached ends with its parent ("libuv puts non-detached children in a job that kills them when the parent ends", `.sdd/023-fewer-processes-and-temp-folders-on-wind/00-ideation/research/R-001-fewer-processes-and-temp-folders.md:209`). Then nothing holds the output, and the last expected line does not come. The form with variables in front works in Git Bash only, not in PowerShell.
- **Suggested fix:** Write "leaves a detached process with the same output", and "in Git Bash" in the step and in "Try it" of C022-T-004.
- **Status:** resolved — confirmed in re-review 1 (checkpoint row of C022-T-007; "Try it" of C022-T-004)

### CR-08 — Two tasks with platform-dependent tests meet Node 20 only at the final commit
- **Severity:** minor
- **Refs:** C022-T-008, C022-T-009, C022-TS-115
- **Evidence:** The commands of C022-T-008 and C022-T-009 name no run with Node 20 (`20-plan/plan.md:330`, `:362`); the first one is "with Node 20: `npm test -- C022-TS unit/check/test-runner`" — `20-plan/plan.md:430`. The same clean-up already behaved differently there: "On Node 20.20.2 the cleanup of `tests/integration/mcp/shell.test.ts` "output caps and timeout" fails with `EPERM`" — `docs/nfr-results.md:353`.
- **Why it matters:** C022-TS-115 expects "EBUSY". If Node 20 reports another code, this shows after the series, reopens C022-T-008 and moves the final commit.
- **Suggested fix:** Add one run with Node 20 to each: C022-TS-114 and C022-TS-115 in C022-T-008, C022-TS-111 and C022-TS-112 in C022-T-009.
- **Status:** resolved — confirmed in re-review 1 (Verification and Done when of both tasks)

### CR-09 — How the mapped bundle gets into the clone is open, and the obvious way costs a coverage run
- **Severity:** minor
- **Refs:** C022-T-008, C022-T-010
- **Evidence:** "a coverage run leaves the mapped bundles" — `20-plan/plan.md:328`. "For `C001-TS-705` with no cause found, make the two trials under "Values" of the spec" — `20-plan/plan.md:391`, in a fresh clone in which no coverage run was made.
- **Why it matters:** A whole coverage run takes 26 to 27 minutes and is not listed under "Long runs".
- **Suggested fix:** Name the short way in both steps: after `npm run build`, coverage mode with one filter, such as `SDD_TEST_COVERAGE=1 node scripts/test.mjs unit/check/encoding`, builds both mapped bundles.
- **Status:** resolved — confirmed in re-review 1 (step 4 of C022-T-008, step 5 of C022-T-010; the filter matches `tests/unit/check/encoding.test.ts`)

### CR-10 — Two answers that P-01 can give at G3 are left for later
- **Severity:** minor
- **Refs:** C022-T-001, C022-RISK-006, C022-RISK-011
- **Evidence:** "which follows P-01's order: after the archive of CHG-021, or after its last code task" — `20-plan/handoff.md:13-14`, against "P-01 decides […] the start of the implementation of a further change" — `.sdd/_mailbox/PROTOCOL.md:61-62`. "above 1,130 s stop until P-01 has decided" — `20-plan/plan.md:106`, with the likelihood "high" at `:534`.
- **Why it matters:** The start stays open between two moments. An early start also puts Trials 1 and 7, which need the machine, beside the release checks of CHG-021. The stop at Trial 1 is likely and then waits for P-01.
- **Suggested fix:** Ask for the start at G3 and write one moment into the hand-off. Before G3, read the duration of the step `tests` from the last full checks of CHG-021, whose tests are in it. If it is near 1,130 s, ask at G3 as well what applies then. Node 20.20.2 is installed beside v22.22.3, so the clause on a missing Node 20 (`20-plan/plan.md:102`) can go.
- **Status:** resolved — confirmed in re-review 1 for the text (hand-off, "Start"; preconditions of C022-T-001 and C022-T-002). Reading the time of the step `tests` in the last full check of CHG-021 stays with the conductor before G3

### CR-11 — A full check in this tree also reads `.sdd/`, which the rule for other sessions leaves out
- **Severity:** minor
- **Refs:** C022-T-002, C022-RISK-011
- **Evidence:** "no build, test or check in this tree, by any session" — `20-plan/plan.md:64`. "cpSync(join(repoRoot(), ".sdd"), join(root, ".sdd"), { recursive: true })" — `tests/integration/cli/frontend.test.ts:211`; the test fails on any lint error or warning of a change whose current phase is approved (`:215-227`).
- **Why it matters:** The conductor works on other changes meanwhile. A gate, a revision or an edit of an approved phase during the check can make it red without a fault of the task.
- **Suggested fix:** Add to the cell: "and no gate, revision or edit of an approved phase under `.sdd/`".
- **Status:** resolved — confirmed in re-review 1 ("Long runs" in `plan.md` and in the hand-off)

### CR-12 — Trial 1 runs in a clone without a build, so its time is too short and its step is red
- **Severity:** major
- **Refs:** C022-T-002, C022-ADR-002, C022-TC-043
- **Evidence:** "Make the clone at the current commit and set it up, with the packages of `evals/`. Run the trial with nothing else running" — `20-plan/plan.md:144`. The set-up has no build: "Node, `PATH` and the two `npm ci` commands" — `20-plan/handoff.md:43`. The trial starts the step alone: "`node scripts/check.mjs --steps tests` with unchanged scripts and nothing else running" — `20-plan/20-decisions/ADR-002-running-files-and-results.md:76`, and that step builds nothing: "run(node, [join(root, "scripts", "test.mjs")])" — `scripts/check.mjs:39`. The server bundle is not tracked: "build/" — `.gitignore:5`. Without it the tests stop: "is missing: run \`npm run build\` first" — `tests/integration/mcp/client.ts:32`; the packed package needs it too: "copyFileSync(join(npmBuild, "sdd-mcp.mjs")" — `scripts/package.mjs:138`.
- **Why it matters:** In a fresh clone every test that starts the MCP server or uses the packed package (`tests/fixtures/fx-tgz.ts`) fails at once. Two of the ten slowest files depend on them: `serena-launch.test.ts` with 145.3 s and most of `shell.test.ts` with 90.5 s (`10-spec/measurements.md:48`, `:52`). The time comes out too low, and the table of trials does not ask for a green step. So the trial can stay below 950 s or 1,130 s although the real step does not, and P-01 is not asked. This trial is the promise of G2, and it is now the first action of the change. The 946.0 s that it is held against came from a full check, which builds first.
- **Suggested fix:** In "Set-up" of the hand-off: "In a clone, `npm run build` follows, because `build/` is not tracked." In step 1 of C022-T-002: "set it up, with the packages of `evals/` and the build". In the row of Trial 1 in C022-ADR-002: "after `npm run build`", and "The time counts only when the step passes; the known failure of an unsteady test does not matter."
- **Status:** resolved — confirmed in re-review 2: the build stands in all three places (`20-plan/handoff.md:45-46`, `20-plan/plan.md:144`, `20-plan/20-decisions/ADR-002-running-files-and-results.md:76`), and the time counts only for a step that passes or whose only failure is the known one of an unsteady test (same row)

## Rubric
Applied to the reviewed IDs.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: unchanged |
| plan | P2 Targets, verification and done-checks per task | pass: C022-T-002 can be done as written, CR-12 is resolved |
| plan | P3 Graph acyclic, checkpoints coherent | pass: unchanged |
| plan | P4 Every scenario maps to a planned test | pass: C022-TC-043 and C022-TC-044 still point to the changed rows |
| plan | P5 Risks cover the hotspots touched | pass: C022-RISK-006 and C022-RISK-010 fit the changed steps |
| plan | P6 Rollout and rollback stated | pass: unchanged |
| plan | P7 ADRs for every remaining technical decision | pass: the table of trials agrees with the tasks and the hand-off |
| plan | P8 First row is the thinnest end-to-end path | pass: unchanged |
| plan | P9 Each later row shows a new result | pass: unchanged |
| plan | P10 Demos tangible, IDs defined and shown | pass: unchanged |
| plan | P11 Demo exceptions justified | n/a: no demo exception |
| plan | P12 Order of the list, place of the demo runs | pass: unchanged |

## Why no further findings
**Plan rubric, re-review 2.** The five edited passages were read against each other and against the tasks that use them:

- **Build in every clone** (`handoff.md:45-46`). It also covers step 1 of C022-T-001, which brings the clone to another commit: "again after a change to another commit". It does not contradict the demo of C022-T-003, which names its own build.
- **Trial 1** (`plan.md:144`, `ADR-002:76`). Both name the build, the same command and the same limits. A red step with any other failure gives no time that counts, so it cannot pass the stop rule by mistake.
- **Trial 9** (`plan.md:145`, `handoff.md:89`, `ADR-002:85`). All three now ask for a standby of more than 60 s, which fits the definition of the standby gap. This settles the first point that re-review 1 had noted below the threshold. The hand-off asks for it outside a long run, so it does not meet keep-awake.

**Plan rubric, re-review 1, new order of the tasks.** Nothing in the edited passages changes what was found then: each task takes from earlier tasks only what they have produced; the count of full checks, the critical path, the baseline of `sdd lint` in C022-T-011 and the definition of change done fit the order.

**Below the threshold, no finding.**

- C022-ADR-002 lets the logger of Trial 9 run "from Trial 1 on" (`:85`), the hand-off beside "everything except Trial 1" (`handoff.md:53`). The order of the steps in C022-T-002 settles it: the logger starts after Trial 1.
- The specification asks for the check of the standby "with a test run going on" (`spec.md:1248`), and Trial 9 uses a logger. C022-TS-125 in C022-T-009 shows it with real runs.
