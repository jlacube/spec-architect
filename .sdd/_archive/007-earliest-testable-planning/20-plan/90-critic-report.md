---
artifact: critic-report
change: CHG-007
phase: 20-plan
reviewed_ids: [C007-T-001, C007-T-004, C007-T-007, C007-T-011, C007-T-012, C007-T-013, C007-T-014, C007-T-016, C007-T-017, C007-T-018, C007-T-019, C007-T-021, C007-ADR-002, C007-ADR-004, C007-ADR-005, C007-ADR-006, C007-OA-009, C007-M-01, C007-M-02, C007-M-03, C007-M-04, C007-M-05, C007-M-06, C007-M-07, C007-TC-097, C007-TC-098, C007-TC-099, C007-TC-100, C007-TC-101, C007-TC-128, C007-TC-130, C007-TC-131, C007-TC-132, C007-TC-133, C007-TC-135, C007-TC-138, C007-TC-139, C007-TC-140, C007-TC-141, C007-RISK-006, C007-RISK-012, C007-RISK-016, C007-RISK-018, C007-RISK-020, C007-RISK-025, C007-RISK-026, C007-RB-008, C007-COMP-04, C007-COMP-09, C007-CON-04, C007-NFR-101, C007-NFR-601, C007-DOD-001, C007-DOD-004, C007-DOD-007, C007-DOD-009, C007-DOD-011, C007-DOD-013, C007-TS-144, C007-TS-160, C007-TS-123, C007-REQ-122]
---
# Critic report — CHG-007 20-plan

First review: 2026-11-24, the whole plan (CR-1 to CR-12). Second edition: focused re-review of 2026-11-24 of CR-1 to CR-12, of what was
changed for them after P-01's answers of round 2 (`20-plan/questions-log.md`), and of the IDs linked to it (CR-13 to CR-16). Working tree at
`6ae804b` (the plan is not committed yet). No test and no paid process was run. Paths in Evidence are relative to the change folder or, for
code, tests and docs, to the repository root. The Evidence of CR-1 to CR-12 quotes the draft of the first review with its line numbers, that of
CR-13 to CR-16 the draft of the second edition; a Status line cites the files as they were when it was set. Status words are those that the
gate engine reads (`src/gate/critic-parse.ts:39`).

This edition: closing check of 2026-11-24 of CR-13 to CR-16 on the edited places, and of these edits for a new blocker or major. Read for it, each
in the list of `reviewed_ids` above: C007-T-011, C007-T-016, C007-T-019, C007-T-021, C007-RISK-012, C007-RISK-025, C007-TC-138, C007-ADR-006,
C007-OA-009 and C007-M-05, with the linked C007-T-017, C007-T-018, C007-ADR-004, C007-ADR-005, C007-RISK-026, C007-TC-135, C007-TC-139,
C007-TC-141, C007-CON-04, C007-NFR-101, C007-DOD-004, C007-DOD-009 and C007-DOD-011, and section 3 of the test plan, `handoff.md:60` and the
impact files. `sdd lint 007`: 0 errors, 0 warnings, 0 infos. `sdd trace 007`: every coverage row 100 % (21 tasks, 91 scenarios), DAG acyclic.

## Summary
Open findings; CR-1 to CR-16 are resolved:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 0 |

## Findings

### CR-13 — Two texts still give the record of the sweep to C007-T-018
- **Severity:** minor
- **Refs:** C007-T-011, C007-RISK-012, C007-T-018, C007-T-019, C007-ADR-005, C007-DOD-011
- **Evidence:** "The record of the sweep (C007-DOD-011) is taken by C007-T-018." — `20-plan/50-tasks/T-011-planner-eval-cases.md:26`; "C007-T-018 (the sweep on the final bundle, its record)" and, in the same cell, "C007-T-019 takes the record on the final implementation commit" — `20-plan/70-risks.md:40`; against "The record of C007-DOD-011 is the run of C007-T-019 in the clean checkout of the final" / "implementation commit" — `20-plan/20-decisions/ADR-005-eval-fixture-sweep.md:52-53`
- **Why it matters:** it is the leftover of CR-12 (3). The decision, C007-T-018, C007-T-019, C007-TC-135 and the demo of C007-M-07 agree, so the implementer takes the right record; a reader of C007-T-011 or of the risk gets the other one. C007-RISK-012 also names C007-T-019 in its mitigation and not in its Refs.
- **Suggested fix:** "The record of the sweep (C007-DOD-011) is taken by C007-T-019, its confirmation by C007-T-018"; in the risk "(the sweep on the final bundle, its confirmation)", and C007-T-019 in its Refs.
- **Status:** resolved (closing check 2026-11-24): `20-plan/50-tasks/T-011-planner-eval-cases.md:26` and C007-RISK-012 (`20-plan/70-risks.md:40`, mitigation and Refs) give the record to C007-T-019 and the confirmation to C007-T-018, as C007-ADR-005 item 8, C007-T-018 step 2 and C007-T-019 step 2 do; `20-plan/50-tasks/T-019-dod-evidence.md:14` names the risk

### CR-14 — The sentences of the approved spec on paid runs are not set against the reviewer processes, and C007-CON-04 is cited with other words
- **Severity:** minor
- **Refs:** C007-ADR-006, C007-T-017, C007-OA-009, C007-CON-04, C007-DOD-004, C007-DOD-009
- **Evidence:** "So C007-NFR-101" / "and the table of C007-DOD-009 do not count it, and it adds no run to those that C007-DEC-005 allows." — `20-plan/20-decisions/ADR-006-review-packets.md:60-61`; "constraint C007-CON-04 (no session of the eval runner)" — same file `:93`; against "CHG-007's own agent-behaviour proof runs at the dev tier, within the spend limits of DEC-005" — `10-spec/10-context/scope.md:60`; "No paid model run is needed (C007-DEC-005 limits those" / "to the planner)." — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:24-25`; "No item needs a paid run beyond the nine of the three planner eval cases" — `10-spec/70-dod.md:36`; "C — The critic agent on prepared workspaces: paid runs beyond those that C007-DEC-005 allows." — `20-plan/20-decisions/OA-009-review-packets.md:80`
- **Why it matters:** the spec calls the planner sessions paid although they run on the subscription too. Five processes on the critic's model are model runs of the same kind, and the option analysis rejects its candidate C for that reason. P-01 decided them (Q-reviewer-01, "it uses plan usage"; Q-reviewmech-01, "uses P-01's plan usage (not the eval runner or the API key)"), and "needed" leaves room, because a person could judge the rows; so there is no contradiction in substance. But the decision answers C007-NFR-101 and C007-DOD-009 only. An auditor who reads the three spec sentences, or C007-CON-04 as it stands, finds no answer to them, and no limit on cost applies to these processes: at most two per packet and one restart each before the conductor's answer, each uncapped.
- **Suggested fix:** in item 3 of C007-ADR-006 name the three sentences and say that P-01's two answers, given after the spec, allow these processes on plan usage; cite C007-CON-04 in its own words and say why the review of rubric text is no agent-behaviour proof of it; add to the reason for candidate C of C007-OA-009 what still holds (81 sessions, tools, the eval runner). No new answer of P-01 is needed.
- **Status:** resolved (closing check 2026-11-24): `20-plan/20-decisions/ADR-006-review-packets.md:62-73` quotes the three sentences word for word with their places, gives P-01's two answers and says why C007-CON-04 does not bind the review; `:105` points to that paragraph, and `20-plan/20-decisions/OA-009-review-packets.md:80-82` says what still holds against candidate C. A search of `10-spec/` found no fourth sentence of this kind. The use of the plan stands in the Consequences (`:100-101`); C007-T-017 step 7 bounds the number of processes

### CR-15 — The check of the test runner waits for an output that the runner does not print
- **Severity:** minor
- **Refs:** C007-TC-138, C007-T-021, C007-RISK-025
- **Evidence:** "ends with exit code 0, without `ENAMETOOLONG`" and "Fails with `ENAMETOOLONG` on REF-WIN before the edit of the script" — `20-plan/60-test-plan.md:271`; "a test run prints `ENAMETOOLONG` or no test result" — `20-plan/70-risks.md:23`; "the filters, the order, the batches and the printed lines stay" — `20-plan/50-tasks/T-021-test-runner-paths.md:51`; "process.exit((res.status ?? 1) || (timed.status ?? 1));", with no line that prints `res.error` — `scripts/test.mjs:274`, `:266`
- **Why it matters:** the failed spawn of the parallel run gives an empty result and exit code 1; then the timing test runs and prints one passed test. So "without `ENAMETOOLONG`" is always true, the trigger of the risk is never seen as stated, and the red run of step 2 looks the same as a copy in which a package link is missing. The green run after the edit still proves the edit, hence minor.
- **Suggested fix:** state what is seen (exit code 1 and no test but that of the timing file), and have the check spawn the absolute list itself and assert `error.code` as `ENAMETOOLONG` on Windows; in the risk "a test run that reports the timing test only".
- **Status:** resolved (closing check 2026-11-24): C007-T-021 step 2 (`20-plan/50-tasks/T-021-test-runner-paths.md:49-51`), C007-TC-138 (`20-plan/60-test-plan.md:271`) and the trigger of C007-RISK-025 (`20-plan/70-risks.md:23`) state what `scripts/test.mjs:266-267` and `:274` give: exit code 1 and the timing file only. The check spawns the absolute list itself, asserts `error.code` on Windows and then runs the copy, so the cause of the red run is shown; the same code is recorded in `docs/chg006-evidence.md:54`. Elsewhere the two sums are the check (`20-plan/60-test-plan.md:69`)

### CR-16 — Leftovers of the edits
- **Severity:** minor
- **Refs:** C007-M-05, C007-ADR-002, C007-T-016, C007-T-017, C007-TC-141, C007-T-019, C007-T-021, C007-RISK-025
- **Evidence:** (1) "and open its demo table" — `20-plan/10-strategy.md:93`, against "so the demos of C007-M-04 and C007-M-05 open no JSON file (CR-3)" — `20-plan/20-decisions/ADR-002-planner-eval-cases.md:72`; (2) "start one nowhere else, and by its step 7 only." — `20-plan/handoff.md:60`, against the starts of steps 2, 3 and 6, such as "Start one process per packet with `ask.mjs`" — `20-plan/50-tasks/T-017-blind-review.md:49`; (3) "no variable of the starting session reaches the stub, only the two that the ADR sets" — `20-plan/50-tasks/T-016-review-packets.md:52`, against "filter(([k]) => !/^(CLAUDE|ANTHROPIC)/.test(k))" — `evals/harness/env.mjs:52`; (4) "Node.js 20 or later in the" / "tasks; on Node 20 the coverage step is skipped." — `20-plan/60-test-plan.md:73-74`, against "on v22.13.0 the coverage step fails" — `20-plan/handoff.md:68`; (5) "C007-T-021, C007-T-019, C007-COMP-09" as Refs of C007-RISK-025 — `20-plan/70-risks.md:23`, against "risk_refs: [C007-RISK-001, C007-RISK-018, C007-RISK-019, C007-RISK-021]" — `20-plan/50-tasks/T-019-dod-evidence.md:14`; (6) "What the plan's tasks touch in the existing code, who calls or imports it" — `20-plan/30-impact/blast-radius.md:10`, without a row for `scripts/test.mjs`
- **Why it matters:** (1) the regrade command prints the table now; opening the saved plan shows the JSON that CR-10 was about. (2) Read literally, the rule that takes precedence forbids the probe start, the five starts and the start after a correction. (3) Every variable but the two families passes on, so a test to these words fails always; C007-TC-141 has the right words. (4) "20 or later" admits v22.13.0, on which `npm run check` fails in every task. (5) and (6) The two directions of the link, and the impact files, do not agree.
- **Suggested fix:** (1) "and read its demo table in the output"; (2) "start one nowhere else; a failed one again by its step 7 only"; (3) "no `CLAUDE…` or `ANTHROPIC…` variable of the starting session reaches the stub"; (4) "Node.js 22.22.3, or Node 20, on which the coverage step is skipped"; (5) add C007-RISK-025 to C007-T-019; (6) one row that points to `regression-set.md` §2 and E-297.
- **Status:** resolved (closing check 2026-11-24): (1) `20-plan/10-strategy.md:93`; (2) `20-plan/handoff.md:60`; (3) `20-plan/50-tasks/T-016-review-packets.md:52`, in agreement with `evals/harness/env.mjs:51-54` and C007-TC-141; (4) `20-plan/60-test-plan.md:73-74`; (5) `20-plan/50-tasks/T-019-dod-evidence.md:14`; (6) `20-plan/30-impact/blast-radius.md:54`, whose two places exist (`20-plan/30-impact/regression-set.md:36`, `20-plan/30-impact/hotspots.md:36` and `:111`)

### CR-1 — The 81 new test files push the test command above the Windows limit, so `npm run check` cannot start
- **Severity:** blocker
- **Refs:** C007-ADR-004, C007-T-007, C007-T-008, C007-T-015, C007-T-016, C007-T-018, C007-DOD-001, C007-DOD-006, C007-RISK-018
- **Evidence:** "1. **Files.** `tests/integration/chg007/<TS-ID>.test.ts`, one per untagged scenario of the three capabilities (71)" — `20-plan/20-decisions/ADR-004-outline-rows.md:28`; "So `npm run check` passes at each commit." — `20-plan/10-strategy.md:19-20`; "spawnSync(process.execPath, ["--test", ...flags, ...parallel], { stdio: "inherit", cwd: root, env })", with absolute paths — `scripts/test.mjs:198`, `:266`; "the checkout path had 108 characters, so the command line of the test run had 55,119, above the 32,767 that Windows allows" and "at `C:\Sandbox\ClaudeCode\Architect` it has 29,555 characters and starts" — `docs/chg006-evidence.md:54`
- **Why it matters:** the Targets add 81 test files: 75 in `tests/integration/chg007/`, one in `unit/lint`, five in `unit/evals`. At 74 to 86 characters each (absolute path and blank) that is about 6,760 characters on one command line. From the recorded 29,555 the total is about 36,300, and the limit is crossed in C007-T-007. My own count of the 331 parallel paths of today is lower, about 26,460; then the total is about 33,200, crossed in C007-T-015, with about 120 characters left after C007-T-011. Under both figures the step "unit and integration tests" ends with `ENAMETOOLONG` before the close, as the first regression run of CHG-006 did: no test runs. C007-T-015, C007-T-016 and C007-T-018, and by the recorded figure C007-T-007 to C007-T-011 too, then cannot pass their own Verification, and DOD-G-02 fails on REF-WIN. No task has `scripts/test.mjs` in its Targets, no risk names it, and the impact files list the whole-suite command without it.
- **Suggested fix:** give C007-T-001, or a task before it, the target `scripts/test.mjs` (file paths relative to the root, which is already the `cwd`: about 13,000 characters less; or batches as in coverage mode) with its own check, and add a risk. C007-DOD-013 does not exclude the file. Add it to `30-impact/regression-set.md` §2.
- **Status:** resolved (re-review 2026-11-24): C007-T-021 comes first and makes the three `node --test` calls relative at the call (`20-plan/50-tasks/T-021-test-runner-paths.md:32`, `:50-54`); C007-ADR-004 items 6 and 7, C007-RISK-025, C007-RB-008, `20-plan/30-impact/regression-set.md:36` and P-01's answer Q-testrunner-01 follow. With all 413 parallel files the line has about 20,000 to 23,200 characters at any checkout path, so every later task has about 9,500 to spare. New points: CR-15, CR-16 (4) to (6)

### CR-2 — The clean-checkout run of C007-T-019 repeats the set-up that failed in CHG-006
- **Severity:** major
- **Refs:** C007-T-019, C007-DOD-001, C007-DOD-007
- **Evidence:** "In a clean checkout of X outside the repository folder, with `node --version` printing a v22 version (on Node 20 the coverage step is" / "skipped): `npm ci`, `npm run build`," — `20-plan/50-tasks/T-019-dod-evidence.md:40-41`; "`evals/node_modules` is not installed by the root `npm ci`" and "Node v22.13.0; C001-NFR-502 is measured on Node 22.22.3" — `docs/chg006-evidence.md:55-56`; "assert.ok(existsSync(join(dir, "package.json")), "the Agent SDK is installed under evals/node_modules");" — `tests/integration/cap06/claude-runner.test.ts:418`
- **Why it matters:** with the steps as written, `npm run check` on X cannot end with `PASS` for every step. The test above fails without the install under `evals/`, and "a v22 version" admits v22.13.0, on which the coverage step failed. The third recorded cause, the length of the checkout path, is worse with 81 more files (CR-1). The handoff has a step that cannot be done as written end in a defect and a blocked task (`20-plan/handoff.md:29-31`). The same Node wording stands in `20-plan/60-test-plan.md:70-71` and `20-plan/handoff.md:63-64`.
- **Suggested fix:** state the set-up that passed: Node 22.22.3, a short checkout path, `npm ci`, then `npm ci --prefix evals --omit=optional`; put it into Preconditions and step 2, and correct the two other places.
- **Status:** resolved (re-review 2026-11-24): the set-up of R8 stands in the Preconditions, step 2 and the Verification (`20-plan/50-tasks/T-019-dod-evidence.md:35-37`, `:43-44`, `:61`), in `20-plan/60-test-plan.md:76-78` and `20-plan/handoff.md:68-69`. Leftover: CR-16 (4)

### CR-3 — The demo of C007-M-05 expects an output that no task builds
- **Severity:** major
- **Refs:** C007-M-05, C007-T-014, C007-T-011, C007-TC-128, C007-ADR-002
- **Evidence:** "Step 1 prints `pass` for each of the nine scenarios of run L and shows its checkpoint rows" — `20-plan/10-strategy.md:83`; "Write the regrade command: one line per scenario of the run, and for F the data of C007-DOD-008." — `20-plan/50-tasks/T-011-planner-eval-cases.md:55`; "one line per scenario, the data of C007-DOD-008 for F, a failing plan printed as such" — `20-plan/60-test-plan.md:252`
- **Why it matters:** step 1 of the demo is the regrade command alone. Built as C007-T-011, C007-TC-128 and C007-ADR-002 item 7 say, it prints no checkpoint row, so the demo run of C007-T-014 cannot give its Expected result, and the box of that task cannot be confirmed. The mismatch shows after six paid sessions.
- **Suggested fix:** have the regrade command print the demo table of the saved plan (for F, L and R, which also makes the M-04 and R steps readable) and add that to C007-T-011 step 4 and C007-TC-128; or add "and open its checkpoint table" to step 1 of the demo.
- **Status:** resolved (re-review 2026-11-24): the command prints the demo table of F, L and R as it stands in the plan (`20-plan/20-decisions/ADR-002-planner-eval-cases.md:54-61`, `20-plan/50-tasks/T-011-planner-eval-cases.md:56-57`, C007-TC-128). Leftover: CR-16 (1)

### CR-4 — The first two demos state an Expected result that the CLI does not print, and one step lacks what it needs
- **Severity:** major
- **Refs:** C007-M-01, C007-M-02, C007-T-001, C007-T-004, C007-TS-144, C007-REQ-102
- **Evidence:** "Step 1 prints two `LINT-DEMO-001` errors, for `C004-M-02` and `C004-M-04` only, each ending with `no row of the demo table names it`" — `20-plan/10-strategy.md:79`; "Step 2 prints one `LINT-DEMO-001` error that starts with `No complete checkpoint row`" and "3. write one complete checkpoint row into the section Strategy of `20-plan/plan.md`, then both commands again" — `20-plan/10-strategy.md:80`; "return `${f.severity} ${f.code} ${where}${ids} — ${message}. Fix: ${f.fix}`;" — `src/cli/output.ts:16`
- **Why it matters:** each printed error starts with `error LINT-DEMO-001 <path>` and ends with the Fix text. Only the message inside it starts or ends as stated (C007-TS-144 says "the message of each ends with"). A literal comparison fails both demo runs, the first of them in the first task, where the dogfood is to show that the unchanged implementer can follow a demo. In step 3 the plan is the scaffold of before C007-T-005, so its Strategy section is empty: one row without a header and a separator line is the header of the run (C007-IF-01 §2.4, rule 3) and gives no row, so the finding stays. Which row is written is left open too, and a row that names an undefined ID adds a TR-12 error, so that the Lint line does not count one error less.
- **Suggested fix:** "whose message ends with", "whose message starts with"; give the three lines (header, separator, row) in step 3, the row with IDs that the scaffold defines or an exception row. Do the same for "fill one row" in the demo of C007-M-03 (`20-plan/10-strategy.md:81`), where the header exists.
- **Status:** resolved (re-review 2026-11-24): the rows speak of the message and the printed form is stated (`20-plan/10-strategy.md:84-85`, `:89-91`); the three lines stand below the table (`:97-104`), with the task and the scenario that the lite templates define (`plugins/architect/templates/lite/20-plan/plan.md:14`, `plugins/architect/templates/lite/10-spec/spec.md:39`)

### CR-5 — The blind review has no mechanism: how an agent without a tool gets a packet of hundreds of lines is open
- **Severity:** major
- **Refs:** C007-T-017, C007-ADR-006, C007-DOD-004, C007-RISK-016
- **Evidence:** "Start one fresh agent per packet in the implementer's session. It gets the text of the packet and the question of its item, no tool, no path of the" / "repository and no text of this plan" — `20-plan/50-tasks/T-017-blind-review.md:40-41`; "It is the candidate in which the packet itself proves what the reviewer had." — `20-plan/20-decisions/ADR-006-review-packets.md:26`; "Bad: about 81 full plans are some 5,000 lines to read" — `20-plan/20-decisions/ADR-006-review-packets.md:53`
- **Why it matters:** without a tool and a path, the packet can reach the agent only inside the prompt that the implementer writes. The implementer is a model too: it would copy about 5,000 lines by hand, again in each round, and the hash that the script printed is that of the file and not of the copied text. "No tool" is not a setting of the call that starts an agent; it takes an agent definition without tools, and C007-T-017 has none in its Targets. An agent that has its tools can open `acceptance.md` with the results, so the record of C007-DOD-004 on the texts given would rest on an instruction, not on the packet.
- **Suggested fix:** name one mechanism that a host offers and that the record can show, for example a separate agent process that is started without tools in an empty folder and gets the packet file as its input, or an agent that may read one folder outside the repository that holds its packet only; store the exact input with its hash. State in the task why it is no session of the eval runner.
- **Status:** resolved (re-review 2026-11-24): one process per packet (Q-reviewmech-01) with input, options, environment, start record as proof, stored record and stop rule (`20-plan/20-decisions/ADR-006-review-packets.md:43-61`, `:76-80`; `20-plan/50-tasks/T-017-blind-review.md:43-69`; C007-T-016 step 5; C007-TC-140, C007-TC-141; C007-RISK-026). The three SDK options stand where they are cited, and `childEnv()` and `checkKeySource()` do what is said of them (`evals/harness/env.mjs:51-62`). New points: CR-14, CR-16 (2) and (3)

### CR-6 — Verification puts a check after the commit before the demo run, whose evidence belongs into that commit
- **Severity:** minor
- **Refs:** C007-T-001, C007-T-004, C007-T-014, C007-IF-01
- **Evidence:** "- `git status --porcelain plugins/architect/scripts` prints nothing after the commit and one more `npm run build`", followed by "- Demo run: perform the Steps" — `20-plan/50-tasks/T-001-demo-rule-full.md:83-84`; "Commit once per task, with the task ID at the start of the message, naming the files that you commit; the demo evidence is in that" / "commit." — `20-plan/handoff.md:67-68`; "set this task `blocked`" / "with that reason after the commit of step 4" — `20-plan/50-tasks/T-014-run-r.md:47-48`
- **Why it matters:** in list order the demo run comes after the commit that has to hold its evidence. C007-T-014 commits the results in step 4 and the evidence later, so it has two commits, and which one is reported as `--commit` is open.
- **Suggested fix:** say in the handoff that the demo run is made before the task commit and the post-commit check after it; name the commit that C007-T-014 reports.
- **Status:** resolved (re-review 2026-11-24): `20-plan/handoff.md:40-43` gives the order and the case of a failed check, `:111-112` the reported commit; `20-plan/50-tasks/T-001-demo-rule-full.md:71-72`, `T-004-open-plans-and-gate.md:47-48` and `T-014-run-r.md:47-49` follow

### CR-7 — C007-T-014 needs C007-T-013 for its demo run and does not depend on it
- **Severity:** minor
- **Refs:** C007-T-014, C007-T-013, C007-RISK-020
- **Evidence:** "depends_on: [C007-T-012]" — `20-plan/50-tasks/T-014-run-r.md:9`; "Make the demo run when C007-T-013 is `done` too: its row replays a saved plan of run L." — `20-plan/50-tasks/T-014-run-r.md:47`
- **Why it matters:** the graph, the work breakdown and the critical path leave out a real prerequisite of the Verification of this task, and a ready task is set `blocked` by design. The gain, run R while L waits for P-01, stands in C007-RISK-020 and is not weighed against that.
- **Suggested fix:** add C007-T-013 to `depends_on`, with the edge in the breakdown; or keep the trade-off and give its reason in `10-strategy.md` §2.
- **Status:** resolved (re-review 2026-11-24): `20-plan/50-tasks/T-014-run-r.md:9`, edge and table row (`20-plan/40-work-breakdown.md:67`, `:98`), the path through the paid runs (`:126`), the reason (`20-plan/10-strategy.md:59`) and C007-RISK-020

### CR-8 — A gap of the machine makes the sweep exit 1, and the tasks ask for exit 0
- **Severity:** minor
- **Refs:** C007-ADR-005, C007-T-011, C007-T-018, C007-DOD-011, C007-TC-135
- **Evidence:** "A build that fails for another reason (a tool that the machine lacks) is in the record and makes the code 1 too" — `20-plan/20-decisions/ADR-005-eval-fixture-sweep.md:41`; "A build that fails for another reason is named as the machine's gap and goes to the conductor." — `20-plan/50-tasks/T-011-planner-eval-cases.md:63`; "The first sweep exits 0" — `20-plan/50-tasks/T-011-planner-eval-cases.md:82`
- **Why it matters:** after such a gap neither task can be `done`, whatever the conductor answers, and the three paid tasks wait for C007-T-011. C007-DOD-011 asks for the result of each build and for no refused approval in the fixtures of role (c), not for exit 0.
- **Suggested fix:** let a named gap be accepted with the conductor's recorded answer (an option that names the row, or a done-check that reads the two role (c) conditions instead of the exit code).
- **Status:** resolved (re-review 2026-11-24): both conditions are read in the counts, and a named gap is accepted by the conductor's recorded answer, but for the four known fixtures (`20-plan/20-decisions/ADR-005-eval-fixture-sweep.md:41-51`; done-checks of C007-T-011 and C007-T-018; C007-TC-133, C007-TC-135; the demo of C007-M-07). It agrees with the words of C007-DOD-011

### CR-9 — No done-check of the paid tasks covers the sums, and the last session has no look at them
- **Severity:** minor
- **Refs:** C007-T-012, C007-T-013, C007-T-014, C007-DOD-009, C007-NFR-101, C007-M-04
- **Evidence:** "or when the sum has reached 3.00 USD. Else call the" / "second and then the third run, each followed by step 2's record." — `20-plan/50-tasks/T-012-run-f.md:45-46`; "Every session of the case stands in the table, has the auth mode `subscription` and the cap 1.00 USD, and none started between a stop and its answer" — `20-plan/50-tasks/T-012-run-f.md:62`
- **Why it matters:** C007-DOD-009 asks that both sums are within the threshold or within the limit of P-01's answer. Three passing sessions with an overshoot each can end above 3.00 USD; the done-checks of all three tasks and the exit criterion of C007-M-04 hold nothing on it (that of C007-M-05 does). The stop of `10-strategy.md` §1, rule 2, would apply, and step 3 does not say that it is read after the third session too.
- **Suggested fix:** add "the sums of the case and of the task are within C007-NFR-101 or P-01's limit" to the three Done-when lists, and "also after the last session" to step 3.
- **Status:** resolved (re-review 2026-11-24): the sums stand in the three Done-when lists and in the exit criteria of C007-M-04 and C007-M-05, and the look after the last session in `20-plan/10-strategy.md:40-41`, step 3 of the three tasks, `20-plan/handoff.md:61`, `20-plan/60-test-plan.md:290-292`, C007-TC-130, C007-RISK-006 and `20-plan/78-observability.md:17`. They agree with each other and with C007-NFR-101

### CR-10 — The Expected result of the C007-M-04 demo is narrower than the runs that it replays
- **Severity:** minor
- **Refs:** C007-M-04, C007-T-012, C007-TS-107, C007-TS-108, C007-NFR-601
- **Evidence:** "its first demo calls the entry point of the fixture change" and "with the entries before the first demo at one third of the list or less" — `20-plan/10-strategy.md:82`; "one entry before it being within the threshold in a list of any length" — `10-spec/30-nfr/nfr.md:37`
- **Why it matters:** a run may pass its eleven scenarios with an exception row first and another demo before the first entry-point demo, or with one entry before it in a short list. The demo would then fail on a plan that counts as passed. The saved plan is JSON, so "open the demo table" shows the text with escaped line ends.
- **Suggested fix:** "its first entry-point demo", "within the threshold of C007-NFR-601"; print the table with the regrade command (CR-3).
- **Status:** resolved (re-review 2026-11-24): both words stand in `20-plan/10-strategy.md:92`, and the command prints the table

### CR-11 — The command of the close demo proves none of the items that its row names
- **Severity:** minor
- **Refs:** C007-M-07, C007-T-019, C007-DOD-001, C007-DOD-011, C007-REQ-203, C007-REQ-105
- **Evidence:** "1. `git show --stat` of the final implementation commit that `docs/chg007-evidence.md` names<br>2. open that file and its demo folders" and "The commit exists, and the file gives for it the output of `npm run check` with every step `PASS`" — `20-plan/10-strategy.md:85`; "release and close milestones show a command output instead" — `10-spec/questions-log.md:28`
- **Why it matters:** the output of the command would be the same without C007-T-019; what stands for C007-DOD-001, C007-DOD-011 and DOD-G-02 is read in a file that the implementer wrote. It is no token demo, because that file comes from the covered tasks, but the close of the plan that introduces the rule is its weakest demo.
- **Suggested fix:** add one command whose output proves an item that is named, for example, after `npm run build`, `git status --porcelain plugins/architect/scripts` with no output and `node evals/harness/lint-fixtures.mjs` with exit 0 (C007-DOD-011).
- **Status:** resolved (re-review 2026-11-24): steps 2 and 3 of the row are these commands, the sweep read by its counts (`20-plan/10-strategy.md:95`)

### CR-12 — Three leftovers
- **Severity:** minor
- **Refs:** C007-T-017, C007-T-018, C007-T-004, C007-T-007, C007-ADR-005, C007-ADR-006, C007-DOD-011
- **Evidence:** (1) "Run `sdd` only through the bundle of this repository, from its root" — `20-plan/handoff.md:72`, against "in an empty folder outside the repository, `sdd init`" — `20-plan/10-strategy.md:80`; (2) "A failed row is first read for a fault of its packet, which C007-T-016 corrects." — `20-plan/50-tasks/T-017-blind-review.md:44`; (3) "Only the last run of C007-T-018 is the" / "record" — `20-plan/20-decisions/ADR-005-eval-fixture-sweep.md:53-54`, against "evidence of every item is taken on it, after `npm run build`" — `10-spec/70-dod.md:12`
- **Why it matters:** (1) the demos of C007-M-02 and C007-M-03 break a rule that takes precedence over the plan. (2) Only a rubric fault says what is due again; after a packet fix, made by someone who knows the expected result, nothing asks for a new agent, for the whole packet or for the earlier round in the record. (3) The run of C007-T-018 is made before the final implementation commit exists, because that commit holds its results; the run on that commit is the one of C007-T-019 step 2, which the ADR says is no record.
- **Suggested fix:** (1) exempt the demo steps in the rule; (2) a corrected packet is rendered whole and judged by a new agent, the earlier round stays in the record; (3) name the run of C007-T-019 as the record, or as its confirmation on the commit.
- **Status:** resolved (re-review 2026-11-24): (1) `20-plan/handoff.md:81-82`; (2) `20-plan/20-decisions/ADR-006-review-packets.md:65-71`, `20-plan/50-tasks/T-017-blind-review.md:56-60`; (3) `20-plan/20-decisions/ADR-005-eval-fixture-sweep.md:52-57`, C007-T-018 step 2, C007-T-019 step 2. Leftover of (3): CR-13

## Rubric

Applied to the reviewed IDs; a row without a finding was read again for them in the second edition, and the rows that name CR-13 to CR-16 in
the closing check.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 every requirement covered by a task | pass |
| plan | P2 each task has targets, verification and done-checks | pass (CR-13, CR-15, CR-16 resolved) |
| plan | P3 the dependency graph is acyclic and milestones are coherent | pass |
| plan | P4 every scenario maps to a planned test | pass |
| plan | P5 risks cover the hotspots touched | pass (CR-16 resolved) |
| plan | P6 rollout and rollback stated | pass |
| plan | P7 ADRs for every remaining technical decision | pass (CR-14 resolved) |
| dogfood | C007-REQ-201 first milestone thin and runnable | pass |
| dogfood | C007-REQ-202 each later milestone shows a result of its own | pass |
| dogfood | C007-REQ-203 demos differ, no token demo, Scenarios defined and shown or proven | pass |
| dogfood | C007-REQ-204 exceptions justified, smallest check | n/a: no demo exception in the plan |
| dogfood | C007-REQ-205 order of the list, demo run in the last covered task, archive demo | pass |
| brief | C007-T-021: relative paths, coverage mode, filters, length of the command | pass (CR-15 resolved) |
| brief | C007-T-016, C007-T-017, C007-ADR-006: process, sign-in, proof, no API key, stop rule | pass (CR-14, CR-16 resolved) |
| brief | C007-TC-138 to C007-TC-141 | pass (CR-15 resolved) |
| brief | sums and stop rules consistent | pass |
| brief | C007-T-014 depends on C007-T-013, work breakdown | pass |
| brief | record of the sweep against C007-DOD-011 | pass (CR-13 resolved) |
| brief | every demo row can be performed as written | pass (CR-16 resolved) |
| brief | commit and demo-run order in the hand-off | pass |
| brief | the approved spec is not contradicted | pass (CR-14 resolved) |
| brief | scope of ideation §5 widened by `scripts/test.mjs` only | pass |

## Why no further findings

The closing check has no new finding. It read the edits of CR-13 to CR-16 only.

- **Plan, P1 to P7.** P1, P3, P4 and P6: no edited place adds or removes a task, a dependency, a scenario or a revert, and lint and trace give the
  figures of the second edition. P2: the done-checks of C007-T-011, C007-T-016, C007-T-019 and C007-T-021 fit the edited steps. The red run of
  C007-T-021 is possible as described: on Windows the parallel call fails at its start, the runner goes on to the timing call
  (`scripts/test.mjs:266-267`) and ends with 1 (`:274`); after the edit the check's own spawn of the absolute list still fails as asserted, and the
  copy passes. P5: the Refs of C007-RISK-012 and C007-RISK-025 and the `risk_refs` of their tasks agree in both directions, and the figures of
  C007-RISK-025 (82 files, about 180 more) are those of C007-ADR-004 and C007-TC-139 with the test file of C007-T-021 itself. P7: the paragraph
  on paid runs in C007-ADR-006 adds a reason and no new decision.
- **Dogfood.** The row of C007-M-05 says "and read its demo table in the output". It is complete as it stands, its After is the last covered task,
  and the regrade command prints the table that the step reads (C007-ADR-002 item 7, C007-TC-128).
- **Spec.** The quotes of C007-ADR-006 were compared with `10-spec/20-capabilities/CAP-02-quality/acceptance.md:24-25`,
  `10-spec/70-dod.md:36`, `10-spec/10-context/scope.md:60` and `20-plan/questions-log.md:26`, `:53`, its two section names with
  `10-spec/20-capabilities/CAP-01-planning/acceptance.md:21-24` and `:40`. G2 was approved before the plan phase asked its questions. The reading of
  C007-CON-04 fits the level `@review`, which is manual with an executed record, and C007-DOD-004. "whose sessions C007-NFR-101 counts" in
  C007-OA-009 fits its Metric (`10-spec/30-nfr/nfr.md:24`).

## Checked and found sound

- **Test runner.** All three calls run with `cwd: root` (`scripts/test.mjs:248`, `:266`, `:267`), so `node --test` finds relative paths on Node 20
  and 22. The filters (`:38-40`) and the timing selection (`:215`) read other paths than the arguments and stay. `coverage-raw.mjs` keeps
  absolute paths, as `missingTestFiles()` needs them (`scripts/check/coverage.mjs:119-123`), with 16 files per call. `scripts/check.mjs` sets output
  folders under the root only (`:43`, `:62`). No test reads the source of the runner or a printed path. The two tests that start it match test names
  and one message. A whole `npm run check` with coverage on Node 22.22.3 is in the Verification of C007-T-021 and, with every file, in
  C007-T-019.
- **Scope.** No Target outside ideation §5 and `10-spec/10-context/scope.md` §1 was added but `scripts/test.mjs` and its own check, both in P-01's
  answer (`20-plan/questions-log.md:41`, `:46`). C007-DOD-013 does not exclude them.
- **Reviewer processes.** An empty configuration folder and the subscription token leave no API key to use, and the start record is checked before
  a packet is given. LF line ends of the stored packets hold through git (`.gitattributes:4`). The stop rule is the same in C007-T-017, the
  hand-off, C007-RISK-016, C007-RISK-026 and `10-strategy.md` §1.
- **Fixture repair.** The full rule of C007-T-001 reaches `STRATEGY` of `plan-fixture.ts` (both whole-rule tests and the three exit-code
  tests), `gen-large.mjs` and the strategies of `TS-609` and `C005-TS-120`, whose one-digit milestone IDs the model reads in full form
  (`src/model/ids.ts:69-71`). The lite rule of C007-T-003 reaches `litePlan()`, `FX_GATE_PLAN` and the plan of `revised()`. A search of `tests/`
  and `evals/` for lint and `gate approve` on a plan found no further place. No waiver, filter or other status is planned.
- **Paid runs.** Stop at once, the probe, `--auth subscription`, the cap of 1.00 USD by the three rows (`evals/harness/caps.mjs:263`), one case per
  task, three sessions per case, and now the sums with the look after the last session agree in the strategy, C007-ADR-002, C007-T-011 to
  C007-T-014, the test plan §5, the handoff, the observability file and C007-RISK-006.
- **Dogfood form.** One complete row per milestone in milestone order; seven `After` cells name the last covered task of the Ordered task list,
  C007-T-020 left out; each carrier task, and no other task, has the step of C007-IF-01 §5.1 as its last Verification item and the entry of
  §5.2, both with its own evidence place. The list gives the covered tasks by milestone. No `archive demo` is stated. The demo lines below the
  table stand in a fence, which the reader leaves out.
- **First result.** The first demo calls the entry point of the change after 1 of 21 entries. The planner's result, the headline of the
  ideation, comes with entry 13; `10-strategy.md` §2 gives the reasons, and P-01 sees it at G3.
- **Numbers.** 141 test cases (20 unit, 89 integration, 25 eval, 7 manual; 71, 25, 5 and 40 by part), 21 tasks and 21.5 days (7 S, 10 M, 4 L), the
  critical path of 13 tasks and 13 days and the 12 days of the path through the paid runs were counted again and agree.
