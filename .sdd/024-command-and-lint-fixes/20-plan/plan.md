---
id: "C024-PLAN"
artifact: plan/lite
change: "CHG-024"
phase: 20-plan
status: draft
---
# CHG-024 — Plan (lite)

## Strategy

### Approach

"Spec" is `../10-spec/spec.md`, "evidence file" is `docs/chg024-evidence.md`. Impact: `30-impact/`. No ADR: the spec settles every choice.

- **Untouched templates first.** They are the fault that every new lite change shows, and the fixtures built for them serve all later tasks.
- **Exception and gate together.** C024-T-001 changes the lint and C024-T-002 the coverage. Each gives the gate its full judgement in the same commit,
  so no commit lets a gate judge less than today.
- **Refusals before the new forms.** `sdd defect add --change` has to refuse a change at rest, so both stand in C024-T-003.
- **Option before texts.** The seven texts use `--report` only when the CLI of this tree knows it.
- **Evidence last,** at the final commit: the last commit of C024-T-006, or of a task that is reopened later. Every later commit holds only
  `docs/`, `bench/results/` and `.sdd/`.

One implementer works through the tasks one after the other. Critical path: C024-T-001, C024-T-002, C024-T-004, C024-T-005, C024-T-006, C024-T-007,
C024-T-008.

**Rollback.** Nothing is released, and no stored format changes. Revert the commit of the faulty task, later commits of this change first, rebuild the
bundle, run `sdd status --write` once and reopen the task.

### Checkpoints

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C024-T-002 | In an empty folder outside the repository:<br>1. `sdd init`<br>2. `sdd change new "Small fix" --profile lite`<br>3. `sdd lint 001`<br>4. `sdd trace 001`<br>5. `sdd check 001`<br>6. `sdd status`<br>7. add a space at the end of a line of `10-spec/spec.md` of the new change, then `sdd lint 001` | Step 3 prints `lint: 0 errors, 0 warnings, 0 info`. Step 4 gives `0 / 0 (100%)` on its six coverage lines. Step 5 reports no error, no gap and nothing stale. Step 6 shows `0/0` under "Tasks done". Step 7 lists the errors of that `spec.md` | C024-TS-101, C024-TS-104, C024-TS-110, C024-TS-111, C024-TS-116 | — | — |
| C024-T-004 | In a folder after steps 1 and 2 of the first row:<br>1. `sdd change stop 001 --reason demo`<br>2. `sdd id next REQ --change 001`<br>3. `sdd status 001`<br>4. `sdd status 001 --brief`<br>5. `sdd change new "Second fix" --profile lite`<br>6. `sdd defect add --change 002 --ref REQ-101 --summary demo`<br>7. `sdd defect --help` | Step 2 is refused with `ERR-CLI-014`. Steps 3 and 4 show change 001 alone, as `stopped`. Step 6 prints `D-001: open on C002-REQ-101 (CHG-002)`. Step 7 prints the usage of `defect add`, `defect close` and `defect reopen` | C024-TS-118, C024-TS-123, C024-TS-124, C024-TS-129, C024-TS-132 | — | — |
| C024-T-006 | 1. in Git Bash, in a new empty folder outside the repository, after steps 1, 2 and 7 of the first row: `sdd check 001; echo "exit $?"`<br>2. `sdd check 001 --report; echo "exit $?"`<br>3. in the repository: `node scripts/generate.mjs --target copilot --out <empty folder outside the repository>`<br>4. open `copilot/prompts/lint.prompt.md` in that folder | Steps 1 and 2 print the same findings, then `exit 1` and `exit 0`. Step 3 reports no error. The prompt of step 4 holds `sdd lint --report the text P-01 typed after the command` and `sdd trace <NNN> --write --report` | C024-TS-136, C024-TS-141 | — | — |
| C024-T-007 | In a fresh clone at the final commit, one after the other:<br>1. `npm run check`<br>2. `node bench/lint.mjs`<br>3. `node bench/lint-quick.mjs`<br>4. `node bench/session-start.mjs` | Step 1 gives `PASS` for every step, `coverage` among them. Each benchmark line ends with `pass` | C024-DOD-007, DOD-G-02 | — | — |
| C024-T-008 | 1. `sdd status 024` in the repository<br>2. open `.sdd/_archive/024-command-and-lint-fixes/change.md` | Step 1 prints one row, with `archived` under "Status". The file has `status: archived` | DOD-G-06 | — | — |

`sdd` in this table is `node <repository>/plugins/architect/scripts/sdd.mjs`, with the full path of the repository. Rows 1 to 3 are feature
checkpoints, row 4 proves the change, row 5 archives it.

### When which check runs

| Task | Before its commit |
|---|---|
| C024-T-001, C024-T-003, C024-T-005, C024-T-006 | the daily check |
| C024-T-002, C024-T-004 | the full check, as the end of a checkpoint |
| C024-T-007 | the full check at the final commit. It also closes the checkpoint of C024-T-006 and is the one before the archive |
| C024-T-008 | the daily check, with the change folder in the archive |

- These are three full checks. The daily check is `npm run daily-check`, the full check `npm run check` (C022-REQ-102, C022-REQ-104).
- **Time.** After each daily check hold its time report against the baseline, and tell the conductor at the first one above 20 min 0 s.
- **Red check.** A failure is fixed before the commit. If the only failure is the known failure of a test in `docs/unsteady-tests.md`, its output goes into
  the evidence file, section "Checks", and the whole check runs again. In C024-T-007 the conductor is told first.

### Long runs

| Run | Duration | Beside it |
|---|---|---|
| Daily check | at most 20 minutes is the limit of C022-NFR-001 | no build, test or check in this tree, by any session, and no gate, revision or edit of an approved phase under `.sdd/` |
| Full check in this tree | about 50 minutes before CHG-022 | the same |
| Full check in the clone and the three benchmarks, C024-T-007 | as above, plus fewer than 100 short CLI runs | no other build, test, check or benchmark on the machine |

CHG-022 changes both durations. C024-T-001 takes the figures of its last time reports as the baseline.

### Names and places

- **Names, not lines.** The impact files give lines at commit `a0a19336`, and CHG-022 is built before this change. This plan names symbols.
- **Test files.** `chg024/` stands for `tests/integration/chg024/`. One file per scenario, `C024-TS-<nnn>.test.ts`. They run the built CLI as
  `runBundled()` of `tests/integration/cli/helpers.ts` does.
- **Fixtures.** `chg024/workspaces.ts` is the one builder of the workspaces of the spec (Acceptance, "Fixtures"): "after G1", "after G2" and the planned change
  with its states. It also holds the comparison behind "no file changes". A test file makes each workspace once with the built CLI and copies it;
  rows that write nothing share a copy. This keeps the number of started processes, and so the daily check, small.
- **Spec texts in tests.** A test that compares with the spec finds it through `specFile()` of `tests/helpers/spec-file.ts`, so that it still works after the
  archive.

### Evals

The plan names no eval run for C024-DOD-006. Every scenario is an integration test, no rule of the repository asks for an eval on a changed text, and
no eval expects the old wording (`30-impact/blast-radius.md` §5). This departs from ideation §9, which expected the plan to name a tier: the run of `TS-715` moves to
the next release. The evidence entry of C024-DOD-006 says so: no run, no spend.

### What the next release takes over

CHG-024 has no release of its own (P-01, `questions-log.md`, Q-release-01). The plan of the release that carries it takes this list as input:

1. **Evals.** The texts of `sdd-conventions`, which every agent preloads, and of `sdd-auditor` change. Under C001-ADR-003, "Reuse of earlier results", no
   eval result from before C024-T-006 counts for a scenario that spawns an agent. `TS-715` is the case that runs the changed call of the auditor.
2. **Changelog.** The entry "Next release — not yet released" gets its version heading and its intro from the release task.
3. **CLI and texts together.** A CLI without `--report` refuses the new calls, so no package carries the texts with an older CLI.
4. **CHG-010.** The spec, "What the plan must know", names what its revision carries over.

## Tasks

### C024-T-001 — Lint leaves untouched templates out, the gate still judges them
- **Status:** todo
- **Depends on:** none
- **Implements:** C024-REQ-101
- **Satisfies AC:** C024-AC-101.1, C024-AC-101.2, C024-AC-101.3
- **Verified by:** C024-TS-101, C024-TS-102, C024-TS-103, C024-TS-104, C024-TS-105, C024-TS-106, C024-TS-107, C024-TS-108, C024-TS-109, C024-TC-001, C024-TC-002, C024-TC-003, C024-TC-004, C024-TC-005, C024-TC-006, C024-TC-007, C024-TC-008, C024-TC-009, C024-TC-010
- **Components:** C024-COMP-001, C024-COMP-002, C024-COMP-006
- **Risk refs:** C024-RISK-002, C024-RISK-003, C024-RISK-005, C024-RISK-006, C024-RISK-008
- **Estimate:** L
- **Intent:** build the one answer to "is this an untouched template of a phase that has not started?" (C024-IF-002) and let the lint use it. The gate asks for the full judgement in the same commit.
- **Targets:**
  - add `docs/chg024-evidence.md`: sections "Baseline", "Checks" and one entry per DoD item
  - add one module in `src/workspace/`: the template comparison
  - modify `src/workspace/change.ts` › `createChange()`: the filled-in values come from a function that the comparison uses too. What the command writes stays byte for byte
  - modify `src/lint/engine.ts` › `lintWorkspace()` and its options: the findings of untouched templates are left out, unless the caller asks for the full judgement
  - modify `src/gate/gate.ts` › `lintPhase()`: asks for it
  - modify `plugins/architect/scripts/sdd.mjs`, by the build
  - add `chg024/workspaces.ts` and the test files of the cases above
- **Preconditions:** CHG-022 is archived, CHG-023 is not started, `package.json` has the script `daily-check`, and the conductor has given the go.
- **Steps:**
  1. Write the baseline: the commit before the first commit of CHG-024, the error findings of `sdd lint` on this repository, and the last time reports of CHG-022 from `docs/chg022-evidence.md`.
  2. Hold `30-impact/` against the code: every symbol of `blast-radius.md` §1 and §2, the three pins of `regression-set.md` §1 and the seven call lines of `blast-radius.md` §4. Moved lines need no action. If a symbol is gone, or its callers differ so that a step cannot be done, stop (`handoff.md`, "Spec and plan").
  3. Write the fixture builder, then the tests, and see them fail. Cases on what stays (C024-TS-107 to C024-TS-109 and the rows of C024-TS-104) pass from the start.
  4. Build the comparison row by row of C024-IF-002. It reads only, and no error leaves it: a file that it cannot compare is judged as today.
  5. Filter in the lint after the rules have run and before the counts, by the path of the finding. Definitions and references stay, so C024-TS-103 holds.
  6. Let `lintPhase()` ask for the full judgement. Its two users, the gate summary and the approval, need no change.
- **Verification:**
  - `npm test -- integration/chg024 integration/cap01/TS-124 integration/chg005/C005-TS-175`
  - the commands of `30-impact/regression-set.md` §3 for C024-COMP-001, C024-COMP-002 and C024-COMP-006
  - `npm run daily-check`: exit 0
- **Done when:**
  - [ ] The cases above pass with every row
  - [ ] No expectation in the tests of C001-TS-124 and C005-TS-175 has changed
  - [ ] `plugins/architect/templates/lite/` is unchanged
  - [ ] The baseline stands in the evidence file, and the daily check passes

### C024-T-002 — Trace coverage and task count leave untouched templates out
- **Status:** todo
- **Depends on:** C024-T-001
- **Implements:** C024-REQ-102, C024-REQ-103
- **Satisfies AC:** C024-AC-102.1, C024-AC-102.2, C024-AC-103.1, C024-AC-103.2
- **Verified by:** C024-TS-110, C024-TS-111, C024-TS-112, C024-TS-113, C024-TS-114, C024-TS-115, C024-TS-116, C024-TS-117, C024-TS-143, C024-TC-011, C024-TC-012, C024-TC-013, C024-TC-014, C024-TC-015, C024-TC-016, C024-TC-017, C024-TC-018, C024-TC-019, C024-TC-020
- **Components:** C024-COMP-003, C024-COMP-004, C024-COMP-006
- **Risk refs:** C024-RISK-002, C024-RISK-003, C024-RISK-007
- **Estimate:** M
- **Intent:** let coverage and task count use the same answer, so that `lint`, `trace`, `check` and `status` agree on a new lite change. Then measure what the comparison costs.
- **Targets:**
  - modify `src/trace/matrix.ts` › `specCoverage()` and its caller `renderSpecMatrix()`, and `src/trace/write.ts` › `trace()`
  - modify `src/gate/gate.ts` › `coverageFor()`: asks for the full judgement
  - modify `src/workspace/status.ts` › `taskStates()`, called by `changeEntry()`
  - modify `plugins/architect/scripts/sdd.mjs`, by the build
  - modify `bench/lib.mjs` › `fxLarge()`: after the generated changes, one lite change made with the CLI, before the registry is built
  - modify `bench/lint-quick.mjs`: measures the untouched `10-spec/spec.md` of that change too, under the same limit
  - add the test files of the cases above
- **Steps:**
  1. Write the tests and see them fail. C024-TS-113 to C024-TS-115, C024-TS-117 and C024-TS-143 describe what stays.
  2. Filter in the coverage count only. `ids()` of `matrix.ts` also feeds the tables with the IDs, and these keep them (C024-TS-112).
  3. An untouched `dod.md` covers nothing (C024-IF-002, "Effect"), also when a workspace template gives it a row (C024-TC-015).
  4. Leave the tasks of an untouched `plan.md` out of the one count that all forms of the status share.
  5. Leave `tests/fixtures/gen-large.mjs` as it is: several tests count its files. Run the three benchmarks once, and write the results into the evidence file as a first reading. The result files of this reading are not committed.
- **Verification:**
  - `npm test -- integration/chg024 integration/cap09/TS-906`
  - the commands of `30-impact/regression-set.md` §3 for C024-COMP-003, C024-COMP-004 and C024-COMP-006
  - `node bench/lint.mjs`, `node bench/lint-quick.mjs` and `node bench/session-start.mjs`: each line ends with `pass`
  - `npm run check`: exit 0
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/024-command-and-lint-fixes/C024-T-002/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The cases above pass with every row, and no expectation in the test of C001-TS-906 has changed (with C024-T-001: C024-DOD-001)
  - [ ] The three benchmarks are within their limits
  - [ ] The full check passes
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/024-command-and-lint-fixes/C024-T-002/`

### C024-T-003 — New work refused on a change at rest, and the change number for a new defect
- **Status:** todo
- **Depends on:** C024-T-001
- **Implements:** C024-REQ-104, C024-REQ-108, C024-REQ-109
- **Satisfies AC:** C024-AC-104.1, C024-AC-104.2, C024-AC-108.1, C024-AC-109.1
- **Verified by:** C024-TS-118, C024-TS-119, C024-TS-120, C024-TS-121, C024-TS-122, C024-TS-132, C024-TS-133, C024-TS-134, C024-TC-021, C024-TC-022, C024-TC-023, C024-TC-024, C024-TC-025, C024-TC-026, C024-TC-027, C024-TC-028, C024-TC-029
- **Components:** C024-COMP-005
- **Risk refs:** C024-RISK-001, C024-RISK-003
- **Estimate:** M
- **Intent:** six commands refuse a stopped change and one archived in place, however the change is found. `sdd defect add` takes `--change` in the same commit, because its refusals have an order of their own (C024-IF-001).
- **Targets:**
  - modify `src/cli/writing-commands.ts` › `WritingCommand`, `WRITING_COMMANDS`: each row states its treatment of a change at rest, and the type requires it
  - modify `src/cli/commands.ts` › `resolveChange()`, `changeOfId()`, `defectAdd()`, the row `defect add`
  - modify `plugins/architect/scripts/sdd.mjs`, by the build
  - add the test files of the cases above; `chg024/C024-TS-121-treatments.test.ts` compares every row of the list with the table "Change at rest" of C024-IF-001, in both directions
- **Steps:**
  1. Write the tests and see them fail. C024-TS-121 and C024-TS-122 describe what stays.
  2. Give each row of the list its treatment, one value per row of that table.
  3. Build one check that reads the status in `change.md` and refuses for the commands that the list marks as refusing. A missing status or a missing `change.md` counts as active, as today.
  4. Call it on every way in which a change is found. `lookupChange()` alone is not enough (`30-impact/blast-radius.md` §2): `resolveChange()` also returns the folder of the working directory and the only change; `task set` with a full ID comes through `changeOfId()`; `defect add` finds its folder by itself.
  5. The check comes directly after the change is found. So `change profile` refuses before it answers "already", and `id next` before it looks at type and count.
  6. In `defect add` follow "Order after `ERR-CLI-001`" of C024-IF-001 line by line. A change under `.sdd/_archive/` keeps `ERR-CLI-008`.
- **Verification:**
  - `npm test -- integration/chg024 guards/writing-commands`
  - the command of `30-impact/regression-set.md` §3 for C024-COMP-005
  - `npm run daily-check`: exit 0
- **Done when:**
  - [ ] The cases above pass with every row
  - [ ] C024-TC-026 fails when a row of the list has no treatment or another one, shown once by hand and noted in the evidence file (C024-DOD-002)
  - [ ] The daily check passes
- **Try it:** in a workspace with the stopped change 001, `sdd task set C001-T-001 --status in-progress` prints the line of `ERR-CLI-014`

### C024-T-004 — Status of one change, and help after a command group
- **Status:** todo
- **Depends on:** C024-T-002, C024-T-003
- **Implements:** C024-REQ-105, C024-REQ-106, C024-REQ-107
- **Satisfies AC:** C024-AC-105.1, C024-AC-105.2, C024-AC-106.1, C024-AC-107.1
- **Verified by:** C024-TS-123, C024-TS-124, C024-TS-125, C024-TS-126, C024-TS-127, C024-TS-128, C024-TS-129, C024-TS-130, C024-TS-131, C024-TC-030, C024-TC-031, C024-TC-032, C024-TC-033, C024-TC-034, C024-TC-035, C024-TC-036, C024-TC-037, C024-TC-038
- **Components:** C024-COMP-004, C024-COMP-005
- **Risk refs:** C024-RISK-001, C024-RISK-003, C024-RISK-009
- **Estimate:** M
- **Intent:** `sdd status <NNN>` shows one change in three forms, and `--help` after a group prints the usage of its commands. Without a number the output stays.
- **Targets:**
  - modify `src/workspace/status.ts` › `changeEntry()`, `renderStatusBlock()`: one change can be asked for, and a row can say `archived`
  - modify `src/hooks/session-start.ts` › `changeLine()`: for one change at rest, its status stands in the place of the phase status
  - modify `src/cli/commands.ts` › `status()`, `checkOptions()`, the row `status`
  - modify `src/cli/run.ts` › `findCommand()`, `runCli()`, `execute()`
  - modify `plugins/architect/scripts/sdd.mjs`, by the build
  - add the test files of the cases above
- **Steps:**
  1. Write the tests and see them fail. C024-TS-127 and C024-TS-131 describe what stays.
  2. Find the change through the normal lookup; the command stays read-only without `--write`. A folder without `change.md` gives `ERR-CLI-002`.
  3. Build the entry of that change only, then the three forms. The table and the brief without a number, and the session-start brief, still leave out what they leave out today.
  4. Refuse a number beside `--write` before the workspace lookup. `checkOptions()` sees only the options today, so it has to get the arguments too.
  5. Build the group help from the command table, in its order, before the second word is looked up as a command.
- **Verification:**
  - `npm test -- integration/chg024`
  - the commands of `30-impact/regression-set.md` §3 for C024-COMP-004 and C024-COMP-005
  - `npm run check`: exit 0
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/024-command-and-lint-fixes/C024-T-004/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The cases above pass with every row (with C024-T-003: C024-DOD-003)
  - [ ] The full check passes
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/024-command-and-lint-fixes/C024-T-004/`

### C024-T-005 — Report option of lint, trace and check
- **Status:** todo
- **Depends on:** C024-T-004
- **Implements:** C024-REQ-110
- **Satisfies AC:** C024-AC-110.1, C024-AC-110.2
- **Verified by:** C024-TS-135, C024-TS-136, C024-TS-137, C024-TS-138, C024-TC-039, C024-TC-040, C024-TC-041, C024-TC-042
- **Components:** C024-COMP-005
- **Risk refs:** C024-RISK-001, C024-RISK-003
- **Estimate:** S
- **Intent:** with `--report`, findings end the three commands with exit code 0. Nothing else differs, and without it nothing changes.
- **Targets:**
  - modify `src/cli/commands.ts` › `lint()`, `traceCmd()`, `checkCmd()` and their three rows, with `--report` as the last option
  - modify `src/cli/check.ts` › `checkExit()`
  - modify `plugins/architect/scripts/sdd.mjs`, by the build
  - add the test files of the cases above
- **Steps:**
  1. Write the tests and see them fail. C024-TS-135 and C024-TS-138 describe what stays.
  2. Let one place decide the exit code of findings for the three commands. Refused calls, internal errors and failed writes do not pass through it.
  3. `trace --active` accepts the option without effect.
- **Verification:**
  - `npm test -- integration/chg024 integration/cap07/TS-704 integration/chg004/check-command`
  - the command of `30-impact/regression-set.md` §3 for C024-COMP-005
  - `npm run daily-check`: exit 0
- **Done when:**
  - [ ] The cases above pass with every row, and no expectation in the test of C001-TS-704 has changed (C024-DOD-004)
  - [ ] The daily check passes
- **Try it:** `sdd lint 001 --report` on a change with an error prints the finding and ends with exit code 0

### C024-T-006 — Shipped texts use the report option, and the changelog
- **Status:** todo
- **Depends on:** C024-T-005
- **Implements:** C024-REQ-111
- **Satisfies AC:** C024-AC-111.1, C024-AC-111.2
- **Verified by:** C024-TS-139, C024-TS-140, C024-TS-141, C024-TS-142, C024-TC-043, C024-TC-044, C024-TC-045, C024-TC-046
- **Components:** C024-COMP-007
- **Risk refs:** C024-RISK-004
- **Estimate:** M
- **Intent:** the conductor's own calls no longer look like failed commands. The user-visible changes of CHG-024 get their lines in the changelog.
- **Targets:**
  - modify the seven texts of C024-IF-003 under `plugins/architect/`
  - modify `tests/integration/chg004/conductor-texts.ts` › `CHECK_RULE`, `tests/integration/chg004/correction-texts.ts` › `CHECK_FIRST` and the regular expression in `tests/integration/chg004/C004-TS-223.test.ts`: the same call with `--report`
  - modify `CHANGELOG.md`: the entry "## Next release — not yet released" above the newest version
  - modify `SDD-CLI.md`, section 2: the rows `status`, `lint`, `trace` and `defect`, and a new row for `check`
  - add the test files of the cases above
- **Steps:**
  1. Write the tests and see them fail. C024-TS-142 describes what stays.
  2. Change each call in its line, as C024-IF-003 writes it. Add, remove or move no line: the host tables and two tests pin lines of these files (`30-impact/regression-set.md` §2).
  3. Change the three pins in the same commit, and nothing else in these test files.
  4. Leave the texts outside the seven as they are, `skills/critique-rubrics/SKILL.md` and the agent files included. The sentence in `sdd-conventions` covers them.
  5. Write the changelog entry with the points of C024-DOD-010 and the fix for new lite changes. If CHG-022 has already opened an entry for a version that is not released, use that one.
  6. In `SDD-CLI.md` write the new forms of C024-IF-001, "Usage lines", into the rows named above. Other rows of this file are out of date too; leave them.
- **Verification:**
  - `npm test -- integration/chg024`
  - the command of `30-impact/regression-set.md` §3 for C024-COMP-007
  - `node scripts/generate.mjs --out <empty folder outside the repository>`: both packages written, no `ERR-GEN-` line
  - `npm run daily-check`: exit 0
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/024-command-and-lint-fixes/C024-T-006/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The cases above pass with every row (C024-DOD-005)
  - [ ] In the three test files of CHG-004 only the quoted call has changed
  - [ ] The changelog entry names every point of C024-DOD-010 and no version number
  - [ ] The daily check passes at this commit, the final commit
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/024-command-and-lint-fixes/C024-T-006/`

### C024-T-007 — Evidence at the final commit
- **Status:** todo
- **Depends on:** C024-T-006
- **Implements:** C024-REQ-101, C024-REQ-103, C024-REQ-111
- **Satisfies AC:** C024-AC-101.1, C024-AC-103.2, C024-AC-111.1
- **Verified by:** C024-TS-116, C024-TS-141, C024-TC-047, C024-TC-048, C024-TC-049, C024-TC-050, C024-TC-051
- **Components:** C024-COMP-001, C024-COMP-005, C024-COMP-007
- **Risk refs:** C024-RISK-003, C024-RISK-006, C024-RISK-007, C024-RISK-009
- **Estimate:** M
- **Intent:** prove the Definition of Done at the final commit. This task changes no code.
- **Targets:**
  - modify `docs/chg024-evidence.md`: one entry per DoD item except C024-DOD-011 and DOD-G-06
  - add the result files of the three benchmarks under `bench/results/`
- **Steps:**
  1. Reviews first, because they can still change the code. The conductor appoints a reviewer for C024-DOD-010 and DOD-G-04.
  2. A review finding, or a failure in steps 3 to 6 that needs a change of code or text, reopens the task that it concerns. Its commit is then the new final commit: what it touches is reviewed again, and steps 3 to 6 are repeated.
  3. Fresh clone at the final commit with its set-up (`handoff.md`). Run the tests of this change once with Node 20.
  4. At the agreed time: the full check, then the three benchmarks, one after the other.
  5. In the clone: compare the lite templates with the commit of the baseline, build, and write both packages (C024-DOD-008).
  6. In this repository: one run of `sdd status --write`, directly followed by `sdd lint`. Look for `LINT-REG-001` (C024-DOD-009), and hold the error findings against the baseline (DOD-G-03).
  7. Hold the time report of the last daily check against the baseline. Above 20 min 0 s, give the conductor the report for P-01.
  8. Copy the three result files of step 4 from the clone into `bench/results/` of this repository and add them with `git add -f`, because git ignores the folder.
  9. Write the entries, that of C024-DOD-006 as "Evals" above words it.
- **Verification:**
  - with Node 20, in the clone: `npm test -- integration/chg024`
  - `git diff --stat <commit of the baseline> <final commit> -- plugins/architect/templates/lite` prints nothing
  - `git status --porcelain -- plugins/architect/scripts/sdd.mjs` prints nothing after `npm run build`
  - `git diff --stat <final commit> HEAD` lists files under `docs/`, `bench/results/` and `.sdd/` only
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/024-command-and-lint-fixes/C024-T-007/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The full check has passed in the clone (DOD-G-02), and the three benchmarks are within their limits (C024-DOD-007)
  - [ ] Both reviews name their reviewer and their result
  - [ ] The last daily check is within 20 min 0 s, or P-01's decision is recorded
  - [ ] Every DoD item except C024-DOD-011 and DOD-G-06 has its entry, and no defect of CHG-024 is open (DOD-G-07)
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/024-command-and-lint-fixes/C024-T-007/`

### C024-T-008 — Archive CHG-024 with its glossary rows
- **Status:** todo
- **Archive task:** true
- **Depends on:** C024-T-007
- **Implements:** C024-REQ-101, C024-REQ-103, C024-REQ-110
- **Satisfies AC:** C024-AC-101.2, C024-AC-103.1, C024-AC-110.1
- **Verified by:** C024-TS-107, C024-TS-115, C024-TS-135, C024-TC-052, C024-TC-053
- **Components:** C024-COMP-004
- **Risk refs:** C024-RISK-009
- **Estimate:** S
- **Intent:** move the eleven requirements into the living specification, three of them in place of older ones, and add by hand the glossary rows that the archive of a lite change does not carry (C024-DOD-011).
- **Targets:**
  - modify `.sdd/_living/`, and rename the change folder to `.sdd/_archive/024-command-and-lint-fixes/`, both by `sdd archive`
  - modify `.sdd/_constitution/glossary.md`: the three rows of "Domain terms" of the spec
  - modify `docs/chg024-evidence.md`: C024-DOD-011, DOD-G-03, DOD-G-06
- **Preconditions:** every other task `done`, no open defect, and P-01's go for the archive, given in the implementer's own session.
- **Steps:**
  1. Set this task `in-progress`; it keeps that status in the archive.
  2. Ask the conductor to confirm that the plan of the next release will take "What the next release takes over" as its input. Note the answer in the evidence file.
  3. Run `sdd stale check 024`, `sdd lint` and `sdd archive 024 --dry-run`. P-01 sees the preview and every warning, and confirms.
  4. Commit the state of the change folder. Run `sdd archive 024`, then `sdd lint` again and compare the errors.
  5. Write the glossary rows. A reviewer appointed by the conductor holds each row against the archived spec.
  6. Run the daily check, then commit archive, glossary and evidence together. On a fault commit nothing, leave the files as they are and tell the conductor.
- **Verification:**
  - `node plugins/architect/scripts/sdd.mjs archive 024 --dry-run`: exit 0 before step 4
  - `npm run daily-check`: exit 0 with the change folder in the archive
  - Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/024-command-and-lint-fixes/C024-T-008/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive.
- **Done when:**
  - [ ] In `.sdd/_living/`, C024-REQ-101, C024-REQ-103 and C024-REQ-110 stand in place of C001-REQ-118, C001-REQ-905 and C001-REQ-704, and the other eight are added (DOD-G-06)
  - [ ] `sdd lint` has no new error finding (DOD-G-03)
  - [ ] The glossary holds the three rows, and the reviewer has found no fault (C024-DOD-011)
  - [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/024-command-and-lint-fixes/C024-T-008/`; not required when P-01 archives the change by /architect:archive

## Test mapping

Environment of all automated cases: REF-WIN with Node 22. Test data: the fixtures of the spec (Acceptance, "Fixtures"). A case for a DoD item or for
a rule of an interface names the scenario closest to it.

| TC | TS | Level | Location | Covers | Task | Executor |
|---|---|---|---|---|---|---|
| C024-TC-001 | C024-TS-101 | integration | `chg024/C024-TS-101.test.ts` | both rows | C024-T-001 | automated |
| C024-TC-002 | C024-TS-102 | integration | `chg024/C024-TS-102.test.ts` | every row | C024-T-001 | automated |
| C024-TC-003 | C024-TS-103 | integration | `chg024/C024-TS-103.test.ts` | the scenario | C024-T-001 | automated |
| C024-TC-004 | C024-TS-104 | integration | `chg024/C024-TS-104.test.ts` | every row | C024-T-001 | automated |
| C024-TC-005 | C024-TS-105 | integration | `chg024/C024-TS-105.test.ts` | every row | C024-T-001 | automated |
| C024-TC-006 | C024-TS-105 | integration | `chg024/C024-TS-105.test.ts` | C024-IF-002, "Template": untouched files of a change under `.sdd/_archive/`, linted by its number | C024-T-001 | automated |
| C024-TC-007 | C024-TS-106 | integration | `chg024/C024-TS-106.test.ts` | the scenario | C024-T-001 | automated |
| C024-TC-008 | C024-TS-107 | integration | `chg024/C024-TS-107.test.ts` | the scenario | C024-T-001 | automated |
| C024-TC-009 | C024-TS-108 | integration | `chg024/C024-TS-108.test.ts` | the scenario | C024-T-001 | automated |
| C024-TC-010 | C024-TS-109 | integration | `chg024/C024-TS-109.test.ts` | both rows | C024-T-001 | automated |
| C024-TC-011 | C024-TS-110 | integration | `chg024/C024-TS-110.test.ts` | both rows | C024-T-002 | automated |
| C024-TC-012 | C024-TS-111 | integration | `chg024/C024-TS-111.test.ts` | both rows | C024-T-002 | automated |
| C024-TC-013 | C024-TS-112 | integration | `chg024/C024-TS-112.test.ts` | the scenario | C024-T-002 | automated |
| C024-TC-014 | C024-TS-113 | integration | `chg024/C024-TS-113.test.ts` | the scenario | C024-T-002 | automated |
| C024-TC-015 | C024-TS-113 | integration | `chg024/C024-TS-113.test.ts` | C024-IF-002, "Effect": the gap stays when the untouched `dod.md` comes from a workspace template with a row that covers the requirement | C024-T-002 | automated |
| C024-TC-016 | C024-TS-143 | integration | `chg024/C024-TS-143.test.ts` | the scenario | C024-T-002 | automated |
| C024-TC-017 | C024-TS-114 | integration | `chg024/C024-TS-114.test.ts` | the scenario | C024-T-002 | automated |
| C024-TC-018 | C024-TS-115 | integration | `chg024/C024-TS-115.test.ts` | every row | C024-T-002 | automated |
| C024-TC-019 | C024-TS-116 | integration | `chg024/C024-TS-116.test.ts` | every row | C024-T-002 | automated |
| C024-TC-020 | C024-TS-117 | integration | `chg024/C024-TS-117.test.ts` | both rows | C024-T-002 | automated |
| C024-TC-021 | C024-TS-118 | integration | `chg024/C024-TS-118.test.ts` | every row | C024-T-003 | automated |
| C024-TC-022 | C024-TS-119 | integration | `chg024/C024-TS-119.test.ts` | every row | C024-T-003 | automated |
| C024-TC-023 | C024-TS-120 | integration | `chg024/C024-TS-120.test.ts` | every row | C024-T-003 | automated |
| C024-TC-024 | C024-TS-121 | integration | `chg024/C024-TS-121.test.ts` | every row | C024-T-003 | automated |
| C024-TC-025 | C024-TS-122 | integration | `chg024/C024-TS-122.test.ts` | every row | C024-T-003 | automated |
| C024-TC-026 | C024-TS-121 | integration | `chg024/C024-TS-121-treatments.test.ts` | C024-DOD-002: the list of writing commands against the table "Change at rest" | C024-T-003 | automated |
| C024-TC-027 | C024-TS-132 | integration | `chg024/C024-TS-132.test.ts` | every row | C024-T-003 | automated |
| C024-TC-028 | C024-TS-133 | integration | `chg024/C024-TS-133.test.ts` | every row | C024-T-003 | automated |
| C024-TC-029 | C024-TS-134 | integration | `chg024/C024-TS-134.test.ts` | every row | C024-T-003 | automated |
| C024-TC-030 | C024-TS-123 | integration | `chg024/C024-TS-123.test.ts` | every row | C024-T-004 | automated |
| C024-TC-031 | C024-TS-124 | integration | `chg024/C024-TS-124.test.ts` | every row | C024-T-004 | automated |
| C024-TC-032 | C024-TS-125 | integration | `chg024/C024-TS-125.test.ts` | both rows | C024-T-004 | automated |
| C024-TC-033 | C024-TS-126 | integration | `chg024/C024-TS-126.test.ts` | every row | C024-T-004 | automated |
| C024-TC-034 | C024-TS-127 | integration | `chg024/C024-TS-127.test.ts` | every row | C024-T-004 | automated |
| C024-TC-035 | C024-TS-128 | integration | `chg024/C024-TS-128.test.ts` | every row | C024-T-004 | automated |
| C024-TC-036 | C024-TS-129 | integration | `chg024/C024-TS-129.test.ts` | every row | C024-T-004 | automated |
| C024-TC-037 | C024-TS-130 | integration | `chg024/C024-TS-130.test.ts` | every row | C024-T-004 | automated |
| C024-TC-038 | C024-TS-131 | integration | `chg024/C024-TS-131.test.ts` | every row | C024-T-004 | automated |
| C024-TC-039 | C024-TS-135 | integration | `chg024/C024-TS-135.test.ts` | every row | C024-T-005 | automated |
| C024-TC-040 | C024-TS-136 | integration | `chg024/C024-TS-136.test.ts` | every row | C024-T-005 | automated |
| C024-TC-041 | C024-TS-137 | integration | `chg024/C024-TS-137.test.ts` | every row | C024-T-005 | automated |
| C024-TC-042 | C024-TS-138 | integration | `chg024/C024-TS-138.test.ts` | every row | C024-T-005 | automated |
| C024-TC-043 | C024-TS-139 | integration | `chg024/C024-TS-139.test.ts` | every row | C024-T-006 | automated |
| C024-TC-044 | C024-TS-140 | integration | `chg024/C024-TS-140.test.ts` | the scenario | C024-T-006 | automated |
| C024-TC-045 | C024-TS-141 | integration | `chg024/C024-TS-141.test.ts` | both rows | C024-T-006 | automated |
| C024-TC-046 | C024-TS-142 | integration | `chg024/C024-TS-142.test.ts` | the scenario | C024-T-006 | automated |
| C024-TC-047 | C024-TS-101 | manual | evidence file, C024-DOD-007 | the three benchmarks in the clone | C024-T-007 | implementer |
| C024-TC-048 | C024-TS-129 | manual | evidence file, C024-DOD-010 | review of the help, of `plugins/architect/README.md`, of `CHANGELOG.md` and of the changed rows of `SDD-CLI.md` | C024-T-007 | reviewer appointed by the conductor, who wrote none of them |
| C024-TC-049 | C024-TS-118 | manual | evidence file, DOD-G-04 | review of code and texts against C024-IF-001 to C024-IF-003 | C024-T-007 | reviewer appointed by the conductor, who wrote none of them |
| C024-TC-050 | C024-TS-141 | manual | evidence file, C024-DOD-008 | templates unchanged, bundle equal to the build, both packages written | C024-T-007 | implementer |
| C024-TC-051 | C024-TS-116 | manual | evidence file, C024-DOD-009 | registry of this repository after one status write | C024-T-007 | implementer |
| C024-TC-052 | C024-TS-140 | manual | evidence file, DOD-G-06 | the daily check with the change folder in the archive | C024-T-008 | implementer |
| C024-TC-053 | C024-TS-101 | manual | evidence file, C024-DOD-011 | review of the glossary rows | C024-T-008 | reviewer appointed by the conductor, who wrote none of the rows |

## Risks

| ID | Risk | Likelihood | Impact | Mitigation | Concerns |
|---|---|---|---|---|---|
| C024-RISK-001 | Hotspot `src/cli/commands.ts`: the refusal misses one way in which a change is found, or reaches a command that has to work on a stopped change | medium | high | C024-T-003 names every way; C024-TS-119, C024-TS-121 and C024-TS-122 test them; C024-TC-026 ties the list to the table of the contract | C024-T-003, C024-T-004, C024-T-005 |
| C024-RISK-002 | Hotspot `src/gate/gate.ts`: a call without the full judgement lets a gate approve an empty specification | low | high | C024-T-001 and C024-T-002 change the gate in the commit that brings the exception; C024-TS-108, C024-TS-109 and C024-TS-114 | C024-T-001, C024-T-002 |
| C024-RISK-003 | Hotspot `plugins/architect/scripts/sdd.mjs`: the committed bundle is not the build of the sources, because another session builds too | low | medium | One task at a time; source and bundle in one commit; C024-T-007 compares them in a clone (C024-DOD-008) | C024-T-001, C024-T-002, C024-T-003, C024-T-004, C024-T-005, C024-T-007 |
| C024-RISK-004 | Hotspots `skills/sdd-conventions/SKILL.md` and `skills/gate-protocol/SKILL.md`: an edit moves a line that the host tables pin, or passes the size limit | low | medium | C024-T-006 edits inside the lines only; the structure checks and the generation of both packages run in that task | C024-T-006 |
| C024-RISK-005 | A half-filled file passes as untouched, and its errors stay hidden until the gate | low | high | C024-T-001 treats every difference beyond C024-IF-002 as an edit; the ten rows of C024-TS-104; the gate does not use the exception | C024-T-001 |
| C024-RISK-006 | The 44 new test files lengthen the daily check beyond the 20 minutes of C022-NFR-001, which CHG-022 itself expects to meet narrowly | high | medium | The shared fixtures of C024-T-001; the time reports of each daily check against the baseline; C024-T-007 gives a miss to the conductor for P-01 | C024-T-001, C024-T-007 |
| C024-RISK-007 | Another session runs the installed release, which still counts the placeholder task of a new lite change, and writes `registry.json` back to the old count. `LINT-REG-001` then returns | medium | low | C024-T-007 runs status write and lint directly one after the other; the finding goes away with the next status write, and for good with the next release | C024-T-002, C024-T-007 |
| C024-RISK-008 | CHG-022 has changed a file or test that the impact files describe | medium | low | The second step of C024-T-001 holds them against the code before anything is built | C024-T-001 |
| C024-RISK-009 | Another session builds, tests, commits or passes a gate during a long check, and the run is lost | medium | medium | Times agreed through the conductor; the final full check runs in a clone; `handoff.md`, "Long runs" | C024-T-004, C024-T-007, C024-T-008 |
