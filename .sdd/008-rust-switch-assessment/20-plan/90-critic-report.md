---
artifact: critic-report
change: CHG-008
phase: 20-plan
reviewed_ids: [C008-M-06, C008-M-07, C008-M-09, C008-M-10, C008-T-001, C008-T-011, C008-T-013, C008-T-016, C008-T-021, C008-T-022, C008-T-024, C008-T-031, C008-T-032, C008-T-033, C008-T-034, C008-T-035, C008-T-036, C008-TC-905, C008-TC-906, C008-TC-915, C008-TC-417, C008-RISK-016, C008-T-014, C008-T-017, C008-T-018, C008-T-019, C008-T-020, C008-T-023, C008-T-025, C008-T-026, C008-M-08, C008-TC-144, C008-TC-314, C008-TC-315, C008-TC-316, C008-TC-317, C008-TC-318, C008-DOD-005, C008-DOD-009, C008-DOD-011, C008-DOD-015]
---
# Critic report — CHG-008 20-plan

Round 1 (reviewed_ids: all) read every file under `20-plan/` (37 task files, C008-ADR-001 to C008-ADR-008, C008-OA-003 to
C008-OA-010, the impact files, test plan, risks, rollout, observability, questions log, hand-off, generated traceability
and open items), the approved `10-spec/` and `00-ideation/` as reference, the constitution, and
`.sdd/004-cost-and-token-efficiency/20-plan/handoff.md` with the change tables of the CHG-004 task files for the
cross-change dependency. `sdd lint 008 --phase 20-plan`: 0 errors, 0 warnings. `sdd trace 008`: TR-01 to TR-08 at
100 %, TR-11 acyclic. Paths in Evidence are relative to `.sdd/008-rust-switch-assessment/` unless they start with `.sdd/`.

Re-review 1 (2026-11-28) re-checks CR-1 to CR-14 against the fixed files and reviews the changed and linked items for new
defects; see the section "Re-review 1", which lists its set.

Re-review 2 (2026-11-28, the last allowed; the frontmatter lists its set) re-checks CR-15 to CR-18 against the fixed
files, reviews the changed and linked items for new defects, checks the plan against P-01's round-2 answers, and checks
that every branch of the port and of the stretch step can close the change; see the section "Re-review 2" at the end.

## Summary

Open findings after re-review 2:

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

Round 1 raised 0 blocker, 6 major, 8 minor (CR-1 to CR-14); all 14 were resolved in re-review 1. Re-review 1 added CR-15
to CR-18, all minor; all four are resolved in re-review 2. Re-review 2 adds CR-19 (major) and CR-20 to CR-22 (minor), all
open.

## Findings

### CR-1 — The Rust guard tests are booked outside the `rust_guard` bucket
- **Severity:** major
- **Refs:** C008-REQ-115, C008-REQ-412, C008-T-005, C008-T-004, C008-IF-007
- **Evidence:**
  - "**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`" — `20-plan/50-tasks/T-005-guard-test-rows.md:28` (the same line in `20-plan/50-tasks/T-004-guard-test-suite-engine.md:29`)
  - "the code, the tests and the parity fixes of the Rust guard, from the first line of" — `20-plan/10-strategy.md:35`
  - "rest_of_spike covers the parity driver, the spike bench, the builds, the probes and the report" — `10-spec/50-interfaces/effort-record.schema.json:13`
  - "runs the Rust guard tests, every Examples row of C008-TS-101 to C008-TS-120" — `10-spec/60-architecture/architecture.md:294`
  - "The Rust guard's hours total equals code + tests + parity fixes" — `10-spec/40-domain/domain-model.md:317`
- **Why it matters:** C008-REQ-115 and C008-INV-28 put the Rust guard's tests in the Rust guard's hours, and the
  effort record's schema lists what `rest_of_spike` covers without the Rust guard test suite. The 101 rows that
  C008-T-005 writes are those tests (C008-COMP-015 "runs the Rust guard tests"). Booked as `rest_of_spike`, they are
  missing from the numerator of the extrapolated effort that decides Rust go against the 12-week limit
  (C008-REQ-403, C008-REQ-412); at the ideation sizes of `20-plan/questions-log.md:16` (969 of about 10,400 lines)
  each spike hour left out is about 10.7 extrapolated hours. Rule 1 defines the bucket and the time box together,
  so the gap is built into the rule rather than a slip of one task.
- **Suggested fix:** Book C008-T-005 in `rust_guard`, and C008-T-004 too unless the plan states why the suite
  engine is tooling like the parity driver. Reword rule 1 so that the 45-hour box and the 90-hour stop count
  "`rust_guard` hours logged from the first line of C008-T-016 on": P-01's box for the port stays as answered in
  Q-timebox-01 while the effort record holds the tests. Align the time-box bullet of `handoff.md` and the
  start-of-box line of C008-T-016.
- **Status:** resolved (re-review 1; evidence in "Re-review 1")

### CR-2 — No rule says how the hours of an agent session or a review are measured
- **Severity:** major
- **Refs:** C008-REQ-115, C008-REQ-117, C008-T-001, C008-T-021
- **Evidence:**
  - "the kind (session or review) and the hours; session time and review time both count" — `20-plan/10-strategy.md:46-47`
  - "Two lanes run side by side after C008-T-002" — `20-plan/handoff.md:61`
  - "hours count session and review time" — `20-plan/questions-log.md:27` (P-01's answer is a decision; it is cited only for what it leaves to the plan)
- **Why it matters:** The `rust_guard` total decides whether the stretch step is reached (45 h), where the port
  stops (90 h) and, through C008-REQ-412, the extrapolated effort against the 480-hour limit. With agent authoring,
  "session time" can be read as the wall-clock of a session (test runs of about two minutes, builds, idle waits for
  P-01 included) or as attended time; P-01's review of a live session can be logged a second time as a review; two
  sessions in parallel double the clock. Two honest implementers can log figures a factor of two apart, which moves
  both the stretch decision and the conclusion, and the reviewer of C008-TS-144 has no rule to check a line against.
- **Suggested fix:** Add the measuring rule to rule 2 and to the header of the hours log (C008-T-001): a session's
  hours run from its first prompt to its last commit or hand-back, minus spans blocked on P-01, on C004-T-013 or on
  runner jobs; review hours are P-01's own review time outside any logged session span; at most one `rust_guard`
  session at a time; quarter-hour resolution. Have the effort record (C008-T-014, C008-T-032) state the rule.
- **Status:** resolved (re-review 1; P-01's answer Q-hours-01 supersedes the parts of the suggested fix it decides)

### CR-3 — The stretch step has no limit and no outcome when it is reached but does not finish
- **Severity:** major
- **Refs:** C008-T-022, C008-CON-07, C008-DOD-009, C008-M-07, C008-T-023
- **Evidence:**
  - "Reached: C008-TS-314 to C008-TS-316 pass on REF-WIN; or not reached: the record states it with the hours against the time box (C008-DOD-009)" — `20-plan/50-tasks/T-022-stretch-step.md:65`
  - "depends_on: [C008-T-007, C008-T-011, C008-T-013, C008-T-014, C008-T-022]" — `20-plan/50-tasks/T-023-freeze-comparison-commit.md:9`
  - "whether to stop the port before 90 hours (rule 1 (c)); the 90-hour stop itself needs no decision" — `20-plan/10-strategy.md:163`
  - "20-plan sets the time box and the effort limit that stops the spike" — `10-spec/10-context/scope.md:61`
- **Why it matters:** Once reached, C008-T-022 has no hour limit, no stop point for P-01 in `10-strategy.md` §5 and
  no exit other than passing tests. The freeze waits for it (`10-strategy.md` §2, "The stretch step runs before the
  freeze"), so a server that drags on, or cannot match the TypeScript server, holds back every measured record, the
  report and the go/no-go. C008-DOD-009 accepts passing tests or a not-reached record only, so a stretch that was
  reached but not completed leaves the change unable to close. A Could-priority step (C008-REQ-308) thus gates all
  the Must work after it.
- **Suggested fix:** Set a limit for the `mcp_server` bucket (a question for P-01 is in the critic's hand-back; the
  L ceiling of C008-T-022, 16 h, is one candidate). Add "Stop of the stretch step" to `10-strategy.md` §5. Give
  C008-T-022 a third branch: at the limit, `stretch-step.md` records "reached, not completed" with the hours, the
  server's code is committed as it stands, and a defect on C008-DOD-009 goes to P-01 for a waiver or a spec
  revision. Mirror it in the exit criterion of C008-M-07 and in C008-RISK-005 or C008-RISK-016.
- **Status:** resolved (re-review 1; the new branch carries two defects of its own: CR-15, CR-16)

### CR-4 — C008-T-015 does not carry the EICAR mitigation that C008-RISK-014 attributes to it
- **Severity:** major
- **Refs:** C008-RISK-014, C008-T-015, C008-ADR-008
- **Evidence:**
  - "no committed file of the kit holds the test string in one piece" and "C008-T-015 step 4, C008-T-029 step 2" — `20-plan/70-risks.md:31`
  - "4. Write the EICAR procedure: the file is written at probe time into the probe repository under the hook's executable" … "committed (Q-probe-01)." — `20-plan/50-tasks/T-015-probe-kit.md:58-60`
  - "no committed file holds the EICAR string in one piece (C008-RISK-014)" — `20-plan/20-decisions/ADR-008-probe-stand-ins.md:63`
- **Why it matters:** C008-T-015 commits the probe README and the script that writes the test file at probe time,
  so the kit must carry the test string in some form. Step 4's "nothing of it is committed" speaks of the file, not
  of the kit, and neither the Verification nor the Done-when checks the kit. A README or script holding the whole
  string can be quarantined by Defender on REF-WIN (a tracked file deleted in the main working tree beside another
  change's work) and is published by the push of C008-T-011 to every clone: the very case the risk names. The
  mitigation the risk register cites as "C008-T-015 step 4" is not in that step (the known point of the brief is
  confirmed).
- **Suggested fix:** Add to step 4: "the kit assembles the test string at probe time from at least two parts; no
  committed file holds it in one piece". Add a Done-when: a search of `spikes/c008/` for the whole string, with a
  pattern assembled the same way, finds nothing; repeat that search before the push of C008-T-011.
- **Status:** resolved (re-review 1)

### CR-5 — C008-T-001's verification checks the working tree, which holds CHG-004's uncommitted edits
- **Severity:** major
- **Refs:** C008-T-001, C008-TC-903, C008-RB-001, C008-NFR-401
- **Evidence:**
  - "`git status --porcelain -- src plugins scripts package.json tests bench .gitignore` prints nothing" — `20-plan/50-tasks/T-001-spike-folder-and-hours-log.md:55`
  - "modified: `plugins/architect/scripts/sdd.mjs` (285 lines), `src/cli/commands.ts`, `src/cli/writing-commands.ts` (2 lines)," — `20-plan/30-impact/blast-radius.md:73`
  - "`npm run check` (its ten steps, the whole `npm test` included), then `git status --porcelain` empty" — `20-plan/60-test-plan.md:254` (environment "E5 after the spike folder exists")
  - "Check that `git status --porcelain -- src plugins scripts package.json tests bench` prints nothing" — `20-plan/75-rollout.md:51`
- **Why it matters:** The plan's own impact files record that the main working tree holds CHG-004's uncommitted
  edits under `src/`, `plugins/` and `tests/` (`30-impact/blast-radius.md` §5), and C008-T-001 runs there. Its
  check fails whatever the task does, and by the hand-off rule a step that cannot be done as written stops the very
  first task. C008-TC-903 in E5 and step 3 of C008-RB-001 measure the same foreign state, and `npm run check` in E5
  tests another change's work in progress rather than the spike's effect.
- **Suggested fix:** Check the task's own commit, not the tree: `git show --name-only --format= HEAD` (or
  `git diff --cached --name-only` before the commit) lists only paths under `spikes/c008/`. Run the E5 part of
  C008-TC-903 in a dev worktree of the C008-T-001 commit. In C008-RB-001, check the removal commit with
  `git show --stat`.
- **Status:** resolved (re-review 1)

### CR-6 — No task or test case produces the review record of DOD-G-04
- **Severity:** major
- **Refs:** C008-T-036, C008-T-034, C008-IF-001, C008-IF-011
- **Evidence:**
  - "rows of C008-DOD-012, C008-DOD-014, C008-DOD-017 and DOD-G-01 to DOD-G-05, DOD-G-07" — `20-plan/50-tasks/T-036-go-no-go-and-final-evidence.md:38`
  - "**DOD-G-04** — applies to the interfaces of CHG-008 in `50-interfaces/`, C008-IF-001 to C008-IF-011, and to the error" — `10-spec/70-dod.md:68`
  - "| DOD-G-04 | Public interfaces (CLI, schemas, hooks, agents) match their contracts in `50-interfaces/` | review-record |" — `.sdd/_constitution/constitution.md:60`
- **Why it matters:** DOD-G-04 needs a review record. C008-T-036 fills its row, but none of its steps, no other task
  and no test case of `60-test-plan.md` §4.5 writes one, so the implementer would improvise the evidence at the last
  task. For C008-IF-001 the record must also say how a failing Rust guard row, a finding under Q-parity-01, relates
  to "matches its contract"; leaving that to the moment of the go/no-go invites an inconsistent reading.
- **Suggested fix:** Add a step to C008-T-034 (or C008-T-036) and a test case to §4.5: a review record that names,
  for C008-IF-002 to C008-IF-011, the generator run on the committed records without C008-ERR-010; for C008-IF-001,
  the guard test record with failing rows read as findings (Q-parity-01; C008-DOD-018); for C008-ERR-001 to
  C008-ERR-014, the scenario test that shows each code; and C008-DOD-014 for the shipped interfaces.
- **Status:** resolved (re-review 1; one evidence line of the new record is too weak for C008-IF-008: CR-18)

### CR-7 — The probe kit is not upstream of the freeze
- **Severity:** minor
- **Refs:** C008-T-023, C008-T-015, C008-M-05
- **Evidence:**
  - "C008-T-007, C008-T-011, C008-T-013, C008-T-014 and C008-T-022 done (and through them every tool task and the end of" — `20-plan/50-tasks/T-023-freeze-comparison-commit.md:39`
  - "recorder and the probe kit. The comparison commit then holds every tool" — `20-plan/10-strategy.md:25`
  - "| C008-M-05 | C008-T-015 | Probe kit and probe-record helper | M | C008-T-002 |" — `20-plan/40-work-breakdown.md:159`
- **Why it matters:** No path leads from C008-T-015 to C008-T-023 (its only successors are C008-T-028 to
  C008-T-031). With the port lane and the tool lane running side by side, commit C can be cut without
  `tools/probes/` and `tools/test/probe-record.test.ts`; the test report of C008-T-024 then lacks the probe-record
  tests that C008-TC-308 and C008-TC-311 rely on, and the precondition's claim is false.
- **Suggested fix:** Add C008-T-015 to the `depends_on` of C008-T-023, with the edge in the graph and the table of
  `40-work-breakdown.md`.
- **Status:** resolved (re-review 1)

### CR-8 — The commit-path rules disagree, and the files that `sdd` rewrites have no commit rule
- **Severity:** minor
- **Refs:** C008-NFR-401, C008-RISK-023, C008-T-037
- **Evidence:**
  - "commit only under `spikes/c008/`, `.github/workflows/c008-spike.yml` and, for C008-T-036," — `20-plan/handoff.md:44`
  - "lists only paths under `spikes/c008/`, `.github/workflows/c008-spike.yml` or `.sdd/008-rust-switch-assessment/`" — `20-plan/78-observability.md:21`
  - "| add | `.sdd/_living/` |" and "| modify | `.sdd/_constitution/glossary.md` |" — `20-plan/50-tasks/T-037-archive-chg008.md:35-36`
  - `sdd task set <task-id> --status done --commit <sha> --note "<summary>"` — `20-plan/handoff.md:116`
- **Why it matters:** Three different sets of allowed paths stand in the plan: the hand-off's (the spike, the
  workflow, `go-no-go.md`), the leading check of `78-observability.md` and the trigger of C008-RISK-023 (the whole
  change folder), and C008-T-037's (`.sdd/_living/`, the constitution's glossary, the archive). `sdd task set` and
  `sdd defect add` rewrite task frontmatter, `change.md`, `.sdd/registry.json` and `.sdd/SDD.md`, and no rule says
  when or how these are committed; read literally, the hand-off leaves them uncommitted beside CHG-004's changes to
  the same shared files until C008-T-037 step 3. CHG-004's hand-off has such a rule
  (`.sdd/004-cost-and-token-efficiency/20-plan/handoff.md:89-90`).
- **Suggested fix:** State one rule in `10-strategy.md` §1 rule 6 and cite it from the hand-off, the observability
  row and C008-RISK-023: task commits touch only `spikes/c008/` and the workflow (plus `go-no-go.md` in
  C008-T-036); the files that `sdd` rewrites are committed by path in commits of their own whose message starts with
  "CHG-008:", outside the `^C008-T-` filter; the archive commit of C008-T-037 is the named exception.
- **Status:** resolved (re-review 1)

### CR-9 — The "final implementation commit" is placed before the archive task's commits
- **Severity:** minor
- **Refs:** C008-T-036, C008-T-037, C008-DOD-014, C008-DOD-017
- **Evidence:**
  - "this task's last commit is the final implementation commit." — `20-plan/50-tasks/T-036-go-no-go-and-final-evidence.md:27`
  - "the last commit of a CHG-008 task; the evidence of every item is taken on it or on the records it holds" — `10-spec/70-dod.md:12`
  - "3. Commit the uncommitted state of the change folder with a message that starts with this task's ID." — `20-plan/50-tasks/T-037-archive-chg008.md:48`
- **Why it matters:** By the DoD's definition, the final implementation commit is C008-T-037's last commit, which
  comes after C008-T-036 step 5 takes the evidence of C008-DOD-014 and C008-DOD-017 "to that commit". The two
  definitions disagree, and the evidence range misses two commits whose message starts with a C008 task ID.
- **Suggested fix:** Give the commits of C008-T-037 messages that do not start with a task ID ("CHG-008: archive …",
  the form of the constitution's gate commits), so that C008-T-036's last commit is the last commit of a CHG-008 task
  as the DoD defines it.
- **Status:** resolved (re-review 1)

### CR-10 — C008-T-024 runs the stretch tests without building the server at commit C
- **Severity:** minor
- **Refs:** C008-T-024, C008-TC-314, C008-DOD-009
- **Evidence:**
  - "1. Run the build step in the worktree with `--commit <C>`" — `20-plan/50-tasks/T-024-refwin-builds-and-test-report.md:46`
  - "`cargo build --release --locked -p c008-rust-guard --manifest-path spikes/c008/rust/Cargo.toml`" — `20-plan/50-tasks/T-008-refwin-build-step.md:38`
  - "2. Reached: build the server in the worktree at commit C (`-p c008-rust-sdd-mcp`)" — `20-plan/50-tasks/T-031-opencode-probes.md:49`
- **Why it matters:** When the stretch step was reached, step 2 of C008-T-024 runs C008-TC-314 to C008-TC-316, whose
  fixture F13 is the server's release build; the build step builds the guard only, and the server is first built in
  the worktree by C008-T-031, later. "Every test must pass" then fails at commit C, and step 2 sends the conductor to
  decide whether to cut commit C again, for a missing build command.
- **Suggested fix:** Add to step 1 of C008-T-024: "when the stretch step was reached,
  `cargo build --release --locked -p c008-rust-sdd-mcp` in the worktree".
- **Status:** resolved (re-review 1; the check added for it is unconditional in the new branch: CR-16)

### CR-11 — The cold rows of C008-TS-213 and C008-TS-228 have no task done-check
- **Severity:** minor
- **Refs:** C008-T-006, C008-T-007, C008-TS-213, C008-TS-228
- **Evidence:**
  - "C008-TS-210 to C008-TS-213, C008-TS-224 to C008-TS-226 and C008-TS-228 pass on REF-WIN, each Examples row a case" — `20-plan/50-tasks/T-006-bench-warm-runs.md:67`
  - `--test-name-pattern "C008-TS-2(1[5689]|2[79])"` — `20-plan/50-tasks/T-007-bench-cold-runs.md:55`
  - "| cold | how the fresh copies were made |" — `10-spec/20-capabilities/CAP-02-arm-measurement/acceptance.md:222`
- **Why it matters:** Row 2 of C008-TS-213 and rows 2 and 4 of C008-TS-228 time cold runs, which exist only after
  C008-T-007. C008-T-006 claims every row before the cold path exists, while C008-T-007 lists C008-TC-213 and
  C008-TC-228 in `verified_by` but leaves them out of its test filter and its Done-when, so the cold rows are first
  checked in the run at commit C.
- **Suggested fix:** Limit C008-T-006's done-check to the warm rows of the two scenarios, and add `213` and `228`
  (cold rows) to the filter and the Done-when of C008-T-007.
- **Status:** resolved (re-review 1)

### CR-12 — The fallback of C008-RISK-008 cannot be run on the approved task texts
- **Severity:** minor
- **Refs:** C008-RISK-008, C008-T-021, C008-T-023
- **Evidence:**
  - "the conductor asks P-01 whether to cut the comparison commit at a quiet point instead (Q-sequence-01, option 2), with C008-T-023 run on that commit" — `20-plan/70-risks.md:25`
  - "the port); C004-T-013 committed." — `20-plan/50-tasks/T-023-freeze-comparison-commit.md:40`
  - "4. Dev parity is reached when, in a dev worktree of a C008 commit that holds C004-T-013, the parity driver shows 0" — `20-plan/50-tasks/T-021-parity-loop-and-end-of-port.md:54`
  - "Do not change approved spec or plan artifacts" — `20-plan/handoff.md:30`
- **Why it matters:** Option 2 contradicts the precondition and step 1 of C008-T-023 and the end-of-port rule of
  C008-T-021, which the implementer may not change. The mitigation therefore needs a revision of 20-plan, which the
  risk does not say, so P-01 would be offered a choice without its consequence (a new gate).
- **Suggested fix:** Add to C008-RISK-008: "option 2 needs a revision of 20-plan (rule 3, C008-T-021 steps 3 and 4,
  the precondition and step 1 of C008-T-023) before C008-T-023 runs".
- **Status:** resolved (re-review 1)

### CR-13 — Spec-gap handling: the `NODE_OPTIONS` rule stops at REF-WIN, and C008-T-018 points at the hand-off
- **Severity:** minor
- **Refs:** C008-REQ-214, C008-REQ-212, C008-T-010, C008-T-018, C008-IF-001
- **Evidence:**
  - "Every measured run on REF-WIN, and every bench test, starts from a shell in which" — `20-plan/10-strategy.md:76`
  - "2. On the five targets other than windows-x64, for each native arm whose build record says built: run the parity driver" — `20-plan/50-tasks/T-010-runner-workflow.md:48`
  - "Note it in the task report so that the hand-off lists it." — `20-plan/50-tasks/T-018-node-path-and-fs-rules.md:55`
- **Why it matters:** The runner jobs also time the Node configurations (C008-REQ-212) and their records enter the
  report, yet rule 9 and C008-T-010 put no `NODE_OPTIONS` check on them, so the plan's answer to the gap of
  C008-REQ-108 and C008-REQ-214 differs between the two measuring environments. For the hidden `=<drive>:`
  variables of C008-IF-001, keeping Node's behaviour (C008-ADR-004) is sound, but "so that the hand-off lists it"
  points at an approved file that the implementer may not edit; `10-strategy.md` §1 already names the observation.
- **Suggested fix:** Add a step to `c008-spike.yml` that prints `process.env.NODE_OPTIONS` before the parity and
  warm-run steps and keeps the output in the artifact, as rule 9 asks on REF-WIN. Reword C008-T-018 step 4 to "note
  it in the task report for the conductor".
- **Status:** resolved (re-review 1)

### CR-14 — Two tools read paths under `.sdd/008-rust-switch-assessment/` that the archive moves
- **Severity:** minor
- **Refs:** C008-T-004, C008-T-012, C008-T-037
- **Evidence:**
  - "reads the Examples tables of the listed scenarios from `.sdd/008-rust-switch-assessment/10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md`" — `20-plan/50-tasks/T-004-guard-test-suite-engine.md:38`
  - "against the schemas read in place from `.sdd/008-rust-switch-assessment/10-spec/50-interfaces/`" — `20-plan/50-tasks/T-012-report-decision-step.md:36`
  - "| rename | `.sdd/008-rust-switch-assessment/` | to `.sdd/_archive/008-rust-switch-assessment/`, by `sdd archive` |" — `20-plan/50-tasks/T-037-archive-chg008.md:37`
  - "the workflow file in place, as the evidence the archived change cites." — `20-plan/75-rollout.md:31`
- **Why it matters:** After `sdd archive 008` the row-coverage test and the generator's schema validation no longer
  find their inputs on `main`, so the spike's test command and `run report` fail there, although the rollout keeps
  `spikes/c008/` as the evidence of the archived change. A reader who re-runs the demo of C008-TS-402 after the
  archive meets a failure that says nothing about the records.
- **Suggested fix:** State in the README (C008-T-001, completed by C008-T-037) that the tools are re-run in a
  checkout of commit C, or let the tools find the change folder under `.sdd/` or `.sdd/_archive/` at run time.
- **Status:** resolved (re-review 1)

### CR-15 — The 16-, 45- and 90-hour checks have no cut-off for lines logged after them, and the stretch figure is checked as exactly 16 (re-review 1)
- **Severity:** minor
- **Refs:** C008-T-022, C008-M-07, C008-T-021, C008-T-031, C008-RISK-016
- **Evidence:**
  - "Once reached, the stretch step stops at 16 hours of `mcp_server`." — `20-plan/10-strategy.md:47`
  - "The session appends its own line before its hand-back" — `20-plan/10-strategy.md:59-60`
  - "the conductor or the next session of the task appends it with P-01's figure." — `20-plan/10-strategy.md:62-63`
  - "when reached, the `mcp_server` hours of the hours log are at most 16" — `20-plan/50-tasks/T-022-stretch-step.md:69`
  - "Completed: C008-TS-314 to C008-TS-316 pass on REF-WIN within 16 hours of `mcp_server`" — `20-plan/50-tasks/T-022-stretch-step.md:73`
  - "**Reached, not completed:** at 16 hours of `mcp_server`, or at P-01's" / "earlier stop" — `20-plan/50-tasks/T-022-stretch-step.md:28-29`
  - "or it states "reached, not completed" with 16 hours of `mcp_server` and the server's code committed as it stands" — `20-plan/10-strategy.md:174` (the same "with 16 hours of `mcp_server`" in the demo row, `20-plan/10-strategy.md:192`)
  - "**Hours bucket:** `mcp_server`" / "(reached); `rest_of_spike` (not reached)" — `20-plan/50-tasks/T-031-opencode-probes.md:31-32`
  - "C008-T-021 writes the end, its reason, the box count and the bucket total into the hours log." — `20-plan/10-strategy.md:42`
- **Why it matters:** Under Q-hours-01 a session's hours are known only at its hand-back and P-01's review lines are
  appended afterwards, so no session can stop "at 16 hours": the last session overruns by up to its own length and
  its review comes on top. T-022's Verification ("at most 16") then fails on a stop made by the rule; tests that pass
  at 16.25 hours fit neither "Completed … within 16 hours" nor "reached, not completed"; and P-01's earlier stop,
  which C008-T-022 and §5 allow, cannot meet the exit criterion of C008-M-07 or the demo, which name "16 hours".
  C008-T-031 also books `mcp_server` after the freeze, so the bucket total of the effort record no longer matches the
  figure in `stretch-step.md`. The same gap touches the 45-hour test: the end-of-port line takes the box count before
  P-01's review of the last port session is logged, so a later review line can put the box count over 45 after the
  stretch step was declared reached. The implementer must pick a reading at each limit, and the reviewer of
  C008-TS-144 and of C008-DOD-009 has no rule to check it against.
- **Suggested fix:** In rule 1, check each limit on the lines of the tasks it bounds (box count: `rust_guard` lines of
  C008-T-016 to C008-T-021; stretch limit: `mcp_server` lines of C008-T-022), with the review lines of earlier
  sessions logged before a session starts; a session starts only below the limit and plans its hand-back at the time
  left; the decision is taken on the figure written into the end-of-port line or `stretch-step.md`, and lines logged
  later do not change it. Replace "with 16 hours" (C008-M-07, §4 demo), "at most 16" and "within 16 hours" (C008-T-022)
  by "stopped at the first hand-back at or past 16 hours, or at P-01's stop, with the figure stated".
- **Status:** resolved (re-review 2; evidence in "Re-review 2"; the new limit rule has a gap of its own: CR-19)

### CR-16 — The "reached, not completed" branch is not carried into the report's limits, its review, C008-M-09 and the server build check (re-review 1)
- **Severity:** minor
- **Refs:** C008-T-031, C008-T-033, C008-T-035, C008-T-036, C008-REQ-410, C008-DOD-011, C008-M-09, C008-T-024
- **Evidence:**
  - "When the record states "reached, not completed" (Q-stretch-01), no OpenCode probe runs" — `20-plan/50-tasks/T-031-opencode-probes.md:28`
  - "And it states as probes not run the launch on macOS and Linux<stretch limit>" and "| reached     | , and not the stretch step |" — `10-spec/20-capabilities/CAP-04-assessment-report/acceptance.md:360`, `:364`
  - "A review record of C008-TS-403, C008-TS-412, C008-TS-417, C008-TS-418 and C008-TS-420 to C008-TS-422 gives the assessment report's path and commit, each recount with its command and output, and the result `passed` per Then step" — `10-spec/70-dod.md:43`
  - "so at the close the conductor brings that item to P-01 as a waiver of C008-DOD-009 or a spec revision" — `20-plan/10-strategy.md:50-51`
  - "write §7's limits, each in its own paragraph, beside the generated list of Bun failures and targets not built (C008-TS-417)." — `20-plan/50-tasks/T-033-assessment-report.md:51-52`
  - "A Then step that fails is a defect of the report or the generator, reported to the conductor; the task stays" / "`in-progress` until fixed." — `20-plan/50-tasks/T-035-review-records-of-report.md:53-54`
  - "the OpenCode records or the not-reached record" — `20-plan/10-strategy.md:176`
  - "Stretch step reached: `cargo build --release --locked -p c008-rust-sdd-mcp --manifest-path spikes/c008/rust/Cargo.toml` in the worktree" — `20-plan/50-tasks/T-024-refwin-builds-and-test-report.md:63`
  - "commit the server's code and its tests as they are" — `20-plan/50-tasks/T-022-stretch-step.md:60`
  - "\"stretch_reached\": { \"description\": \"Whether the stretch step was reached (C008-CON-07); when false the report states it as a limit (C008-REQ-410).\", \"type\": \"boolean\" }" — `10-spec/50-interfaces/assessment-summary.schema.json:205`
- **Why it matters:** In this branch the stretch step was reached but its OpenCode probes were not run. C008-TS-417
  has a row for "not reached" (list the stretch step as not run) and for "reached" (do not list it), and neither is
  true here; T-033 gives no wording and T-013 does not say how the generator sets `stretch_reached`. The reviewer of
  C008-T-035 either passes a report that hides two probes not run or fails a Then step that no fix of the report can
  pass, and step 6 keeps the task `in-progress`. That blocks C008-DOD-011, which is not part of the decision that
  C008-T-036 step 5 offers P-01, so a waiver of C008-DOD-009 alone does not close the change. CR-12 had the same shape:
  P-01 is offered a choice without its full consequence. Two checks also miss the branch. The exit criterion of
  C008-M-09 accepts only OpenCode records or the not-reached record. T-024's server build check is unconditional,
  although C008-T-022 commits the server "as it stands", which may not compile. The branch needs dev parity within
  45 hours and then a stop at 16 hours, so it is unlikely, which keeps this minor.
- **Suggested fix:** Pick one: (a) in "reached, not completed", run C008-T-031's two probes on the server as committed
  when it builds, and record the outcome (OpenCode starts it, or fails to), so that the "reached" row of C008-TS-417
  stays true; or (b) give T-033 step 3 the limits wording for this branch ("the stretch step was reached but not
  completed; its OpenCode probes were not run"), and extend T-036 step 5 and §5 so that P-01's waiver or the spec
  revision also covers C008-TS-417 and C008-DOD-011. Either way, state that the generator sets `stretch_reached` from
  `stretch-step.md` ("reached" in both reached outcomes). Add "or `stretch-step.md` states 'reached, not completed'"
  to the exit criterion of C008-M-09. Make T-024's server build check "built, or, with 'reached, not completed', the
  build failure noted in the test report".
- **Status:** resolved (re-review 2; option (b) taken; the decision leaves out DOD-G-01: CR-20; `stretch_reached` is
  derived from `hours.mcp_server`, which misses one case: CR-21)

### CR-17 — C008-T-011 changes the workflow file without rerunning the checks of C008-TC-906 before the new push (re-review 1)
- **Severity:** minor
- **Refs:** C008-T-011, C008-TC-906, C008-TC-905, C008-NFR-401
- **Evidence:**
  - "verified_by: [C008-TC-220, C008-TC-222, C008-TC-906]" — `20-plan/50-tasks/T-011-runner-dry-run.md:12`
  - "| modify | `.github/workflows/c008-spike.yml` | fixes that the dry run shows, if any |" — `20-plan/50-tasks/T-011-runner-dry-run.md:34`
  - "4. A job that failed for a workflow reason (not a finding) is fixed in the workflow file; a fix that changes the file" / "needs a new push and therefore a new approval of step 1." — `20-plan/50-tasks/T-011-runner-dry-run.md:52-53`
  - "`node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "build" "spikes/c008/tools/test/**/*.test.ts"` passes after any workflow fix" — `20-plan/50-tasks/T-011-runner-dry-run.md:60`
  - "| E1 dev worktree of the task's commit | implementer of the task | C008-T-010, C008-T-011 |" — `20-plan/60-test-plan.md:260`
- **Why it matters:** C008-TC-906 (PLG-CI-001 through `node scripts/check/run.mjs`) names C008-T-011 as a task that runs
  it in a dev worktree of the task's commit, and C008-T-011 lists it in `verified_by`. Yet the task's only check after a
  workflow fix is the spike's build tests, which never read the workflow file. A fix that breaks PLG-CI-001 or the
  workflow-trigger test of C008-TC-905 is pushed to the public repository with the second approval. It then shows
  first in the repository's own CI on that push, or at the freeze gate of C008-T-023, after a third push for the
  correction.
- **Suggested fix:** Add to step 4 of C008-T-011 the checks of C008-T-010 step 4 for a fix commit: in a dev worktree of
  that commit, `node scripts/check/run.mjs` reports no PLG-CI-001 finding and `npm test -- cap11` passes, before the
  new push is requested. Add both to its Verification.
- **Status:** resolved (re-review 2)

### CR-18 — The DOD-G-04 interface review cites, for C008-IF-008, a check that does not read the summary (re-review 1)
- **Severity:** minor
- **Refs:** C008-T-034, C008-TC-915, C008-IF-008, C008-T-033
- **Evidence:**
  - "for C008-IF-003 to C008-IF-008, C008-IF-010 and C008-IF-011, the run of the report generator on the committed" / "records (C008-T-033) that ended without C008-ERR-010" — `20-plan/50-tasks/T-034-review-records-of-measures.md:53-54`
  - "Report generator: a record file is not JSON or is not valid against its schema." — `10-spec/50-interfaces/errors.md:42`
  - "the files at the folder's top and the probe evidence are not records" — `20-plan/50-tasks/T-012-report-decision-step.md:36`
  - "Every summary the tests write is valid against C008-IF-008" — `20-plan/50-tasks/T-013-report-rendering.md:61`
  - "The summary and the report are committed; the report states one conclusion and every section of C008-IF-009 §2" — `20-plan/50-tasks/T-033-assessment-report.md:64`
- **Why it matters:** C008-ERR-010 is raised on the input records, and the loader skips the files at the top of
  `records/`, where `assessment-summary.json` lies. A generator run without C008-ERR-010 therefore says nothing about
  whether the summary it wrote matches C008-IF-008. Only the summaries of the generator tests are validated (C008-T-013),
  and no task validates the committed summary. The DOD-G-04 record would mark C008-IF-008 as matching its contract on
  evidence that does not show it, although the summary is the interface P-01 and the go/no-go record consume.
- **Suggested fix:** In C008-T-034 step 4 (or as a Done-when of C008-T-033), validate
  `spikes/c008/records/assessment-summary.json` against `assessment-summary.schema.json` with the repository's `ajv`
  2020-12 build, as the loader does for records. Cite that output for C008-IF-008 in the interface review record.
- **Status:** resolved (re-review 2)

### CR-19 — A port that ends by the 90-hour stop or by P-01 before C008-T-021 starts has no path to the end-of-port line (re-review 2)
- **Severity:** major
- **Refs:** C008-T-021, C008-T-019, C008-T-020, C008-T-016, C008-M-06, C008-RISK-016
- **Evidence:**
  - "(b) 90 hours of box count, the stop limit; (c) P-01 stops the port earlier." — `20-plan/10-strategy.md:41`
  - "A session of C008-T-016 to C008-T-022 starts only after P-01's review lines of the earlier sessions of" … "logged figure plus its planned length would pass the limit ahead" — `20-plan/10-strategy.md:61`, `:63`
  - "The end-of-port line (C008-T-021) and `stretch-step.md` (C008-T-022) are written by a closing" — `20-plan/10-strategy.md:73`
  - "depends_on: [C008-T-003, C008-T-019, C008-T-020]" — `20-plan/50-tasks/T-021-parity-loop-and-end-of-port.md:9`
  - "Every row of C008-TS-106 to C008-TS-111, C008-TS-113, C008-TS-116 to C008-TS-118 and C008-TS-153 that uses the `guard-bash` form passes, or is listed in the task report as a finding" — `20-plan/50-tasks/T-020-bash-guard-decision.md:65` (the same shape in `20-plan/50-tasks/T-019-path-guard-decision.md:59`; both verify with `cargo build --release`, `T-020-bash-guard-decision.md:59`)
  - "An agent session takes the next task whose dependencies" / "are `done`." — `20-plan/handoff.md:84-85`
  - "| End of the port by stop | C008-T-021 |" — `20-plan/10-strategy.md:228` (and "may stop the port early; waits for C004-T-013" only on the row of C008-T-021, `20-plan/handoff.md:109`)
  - "The six port tasks C008-T-016 to" / "C008-T-021 add up to 8 days at their ceilings" — `20-plan/40-work-breakdown.md:11-12`
  - "so a spike that stops before a Rust guard builds still closes the change" — `10-spec/70-dod.md:25`
- **Why it matters:** The box count starts in C008-T-016, so the 90-hour stop can fall inside C008-T-017 to C008-T-020
  (the slow port of C008-RISK-016), and P-01 may stop the port at any time (rule 1 (c)). From that point the start rule
  lets no further session of C008-T-016 to C008-T-022 start, the open port tasks cannot meet their Done-when or their
  `cargo build` Verification, and C008-T-021, whose closing session alone writes the end-of-port line, cannot start
  because it depends on C008-T-019 and C008-T-020 being `done`; C008-T-022, the freeze and every later task wait on it.
  The spec states that such a spike still closes the change, but the plan gives the implementer no step for it, and the
  start rule as written also covers the closing sessions that rule 1 plans after a limit (a closing session of
  C008-T-021 at 90 hours "would pass the limit ahead"). The implementer has to improvise the most likely early end of the
  port, at the point where the hours decide the extrapolated effort (C008-REQ-412).
- **Suggested fix:** Add to rule 1, and mirror in the hand-off, §5 and C008-T-021: "When the port ends by (b) or (c)
  before C008-T-021 starts, one closing session booked `rest_of_spike` commits the guard as it stands, lists in the task
  report of each open task of C008-T-016 to C008-T-020 the rows of its Done-when that do not pass (as findings, or as not
  run when the guard does not build) and sets those tasks `done` with the reason; C008-T-021 then runs only its step 5."
  State that closing sessions booked `rest_of_spike` are outside the start rule. Name C008-T-016 to C008-T-021 in the
  §5 row "End of the port by stop".
- **Status:** open

### CR-20 — DOD-G-01 is left out of the decision that P-01 takes after a stopped stretch step (re-review 2)
- **Severity:** minor
- **Refs:** C008-T-036, C008-DOD-009, C008-DOD-011, C008-RISK-016, C008-TC-314
- **Evidence:**
  - "| DOD-G-01 | Every acceptance scenario of the change is automated (unit, integration, eval) or listed as manual with an executed record, and passes;" — `.sdd/_constitution/constitution.md:57`
  - "C008-DOD-009 and C008-DOD-010 are its instances for the automated scenarios; C008-DOD-004, C008-DOD-005, C008-DOD-007," / "C008-DOD-008, C008-DOD-011 and C008-DOD-012 for the `@record` and `@probe` scenarios (manual, executed record). A" / "conditional scenario whose Given did not occur passes with the record that shows it." — `10-spec/70-dod.md:56-58`
  - "C008-TC-314 to C008-TC-318 hold the outcome as it" / "stands and do not pass by this plan" — `20-plan/60-test-plan.md:46-47`
  - "`passed`, so at the close the conductor brings both items to P-01 together, as a waiver of C008-DOD-009 and" — `20-plan/10-strategy.md:54`
  - "one decision on both items, a waiver of C008-DOD-009 and C008-DOD-011 at the close, or a spec revision" — `20-plan/10-strategy.md:235`
  - "rows of C008-DOD-012, C008-DOD-014, C008-DOD-017 and DOD-G-01 to DOD-G-05, DOD-G-07" — `20-plan/50-tasks/T-036-go-no-go-and-final-evidence.md:42`
  - "P-01 (may stop earlier; decides on C008-DOD-009)" — `20-plan/70-risks.md:33`
- **Why it matters:** In "reached, not completed" the Given of C008-TS-314 to C008-TS-318 (the stretch step reached)
  did occur, so these scenarios do not pass, and C008-TS-417 has a Then step "not passed". DOD-G-01 then fails on its
  own statement, not only through the two instances that the plan brings to P-01. C008-T-036 still fills the DOD-G-01
  row, and the hand-off's Definition of change done asks for every row's evidence, so the conductor either fills that
  row with evidence that does not show it or goes back to P-01 a second time. Any DoD item that cannot pass should reach
  P-01 explicitly; DOD-G-01 does not. The owner column of C008-RISK-016 names C008-DOD-009 only.
- **Suggested fix:** Name DOD-G-01, for C008-TS-314 to C008-TS-318 and C008-TS-417, beside C008-DOD-009 and
  C008-DOD-011 in rule 1 (Stretch limit), the §5 row, C008-T-036 (Intent, target row, step 5, Done-when), C008-T-031,
  C008-T-035, `60-test-plan.md` §1, the hand-off and the owner of C008-RISK-016; or state there that the waiver asked of
  P-01 covers DOD-G-01 for those scenarios.
- **Status:** open

### CR-21 — The effort recorder has no input for the stretch outcome, so a reached step without an `mcp_server` line, or a server that does not build, gives records at odds with `stretch-step.md` (re-review 2)
- **Severity:** minor
- **Refs:** C008-T-014, C008-T-013, C008-T-032, C008-T-033, C008-REQ-115, C008-DOD-005
- **Evidence:**
  - "`mcp_server` present only when the stretch step was reached, completed or not" — `20-plan/50-tasks/T-014-effort-recorder.md:36`
  - "| `effort` | `--commit <40-hex>`, `--hours <file>`, `--licence <folder>`, `--out <folder>` |" — `20-plan/10-strategy.md:163`
  - "P-01's earlier stop is a valid end at any time, with the figure of that time." — `20-plan/10-strategy.md:72`
  - "`stretch_reached` is `true` when the effort record holds `hours.mcp_server`" — `20-plan/50-tasks/T-013-report-rendering.md:36`
  - "(summary `stretch_reached` stays `true`, C008-T-013)" — `20-plan/50-tasks/T-033-assessment-report.md:55`
  - "| reached     | it states the hours spent on the Rust sdd-mcp server as a third figure     |" — `10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md:717`
  - "with the record path, and the task stays `in-progress` until the record is redone." — `20-plan/50-tasks/T-034-review-records-of-measures.md:70`
  - "for each binary built (`c008-rust-guard`, and `c008-rust-sdd-mcp` when the stretch step was" / "reached)" — `20-plan/50-tasks/T-014-effort-recorder.md:54-55`
  - "when the stretch step was reached and the server built: `licence-c008-rust-sdd-mcp-windows-x64.json`" — `20-plan/50-tasks/T-024-refwin-builds-and-test-report.md:37`
- **Why it matters:** The recorder reads only the hours log and the licence folder, so it can tell a reached step only
  by an `mcp_server` line. When P-01 stops the reached step before its first session, which rule 1 and §5 allow, the
  effort record has no `mcp_server`, the summary says `stretch_reached` false and the generated limits name the stretch
  step as not run, while `stretch-step.md` says "reached, not completed" and C008-T-033 tells the writer that
  `stretch_reached` stays true. The reviewer of C008-TS-144 reads the "reached" row, finds no third figure, and
  C008-T-034 step 5 keeps the task `in-progress` for a record that no rerun changes, so C008-DOD-005 cannot pass and is
  not among the items brought to P-01. Likewise the recorder keys the server's crate list and licence check to
  "reached", while C008-T-024 writes the server's licence check only when the server built, and C008-T-022 may commit a
  server that does not compile.
- **Suggested fix:** Give the effort tool the outcome: an option `--stretch <file>` in rule 12 and C008-T-014 (or a read
  of `records/stretch-step.md` through `tools/lib/roots.ts`); write `hours.mcp_server` (0 when the log has no line)
  whenever the record states a reached outcome; key the server's crate list and licence check to the build outcome
  ("when built"), as C008-T-032 and C008-DOD-015 do; add both cases to the effort tests.
- **Status:** open

### CR-22 — The milestone and the bench task of the measured runs still expect a Rust guard that built on REF-WIN (re-review 2)
- **Severity:** minor
- **Refs:** C008-M-08, C008-T-026, C008-T-025, C008-REQ-202, C008-DOD-001
- **Evidence:**
  - "one guard test record with `reference_misses` 0, four warm and four cold REF-WIN timing records of one session" — `20-plan/10-strategy.md:200`
  - "misses are findings (Q-parity-01; C008-CON-06), and a Rust guard that does not build gives build records "not-built"" — `20-plan/10-strategy.md:46`
  - "an arm not built on REF-WIN has no" / "configuration, its build record stands in its place." — `20-plan/50-tasks/T-026-refwin-bench-session.md:50-51`
  - "--config bun=<descriptor> --config rust=<descriptor>" — `20-plan/50-tasks/T-026-refwin-bench-session.md:63`
  - "Four warm timing records of one unchanged session and four cold timing records of commit C are committed" — `20-plan/50-tasks/T-026-refwin-bench-session.md:68`
  - "the guard test record exists with `reference_misses` 0, or the Rust guard's build record "not-built" stands in their place" — `20-plan/50-tasks/T-025-refwin-parity-and-guard-tests.md:65`
- **Why it matters:** A port that ends by the 90-hour stop or by P-01 may leave a Rust guard that does not build (rule
  1), and a Bun build can fail on REF-WIN as a finding (C008-REQ-202). C008-T-026 then times three configurations or
  fewer by its own step 1, but its Verification names four and its Done-when asks for four warm and four cold records,
  and C008-M-08 asks for a guard test record that C008-T-025 rightly does not write. The branch closes in the DoD
  (C008-DOD-001, C008-DOD-003, C008-DOD-019) and in C008-T-025, C008-T-028 to C008-T-030 and C008-M-09, but not in
  these two checks. Found by the branch check; both items predate this revision.
- **Suggested fix:** In C008-M-08 and in the Verification and Done-when of C008-T-026, write "one warm and one cold
  timing record per configuration whose arm built on REF-WIN, the build record 'not-built' in place of the others" and
  "the guard test record with `reference_misses` 0, or the Rust guard's build record 'not-built' in its place".
- **Status:** open

## Rubric
| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | CR-1 (TR-06 66 / 66; C008-REQ-115 is covered, but its bucket rule contradicts the spec) |
| plan | P2 Each task has targets, verification and done-checks | CR-2, CR-4, CR-5, CR-6, CR-10, CR-11, CR-13 |
| plan | P3 The dependency graph is acyclic and milestones are coherent | CR-3, CR-7, CR-12 (TR-11 acyclic; critical path recomputed: 19 days as stated) |
| plan | P4 Every scenario maps to a planned test | pass (TR-08 139 / 139; 153 test cases; the 101 Rust guard rows add up per table) |
| plan | P5 Risks cover the hotspots touched | pass (every first-table hotspot, every ideation risk and every ADR risk has a risk ID; mitigation fidelity: CR-4, CR-12) |
| plan | P6 Rollout and rollback stated | CR-8 (seven RBs with triggers and steps; RB-001 step 3 shares CR-5) |
| plan | P7 ADRs for every remaining technical decision | pass (C008-ADR-001 to C008-ADR-008 cover layout, runtime, suite, crates, licence, matrix, bench inputs and stand-ins; every weighted total and sensitivity figure of C008-OA-003 to C008-OA-010 recomputed and correct) |

## Checks of the brief
| Check | Result |
|---|---|
| Lint and trace | `sdd lint 008 --phase 20-plan` 0 errors; TR-01 18 / 18, TR-02 66 / 66, TR-03 72 / 72, TR-04 3 / 3, TR-05 66 / 66 and 3 / 3, TR-06 66 / 66, TR-07 37 / 37, TR-08 139 / 139; TR-11 acyclic |
| Strategy, earliest-testable order | pass: the driver runs on stub arms (C008-T-002, C008-T-003) and the 101 rows are checked on the Node reference (C008-T-004, C008-T-005) before the first Rust line (C008-T-016) |
| Task files | frontmatter complete in all 37 files; estimates 9 S + 22 M + 6 L = 38.5 days as stated; CR-5, CR-10, CR-11, CR-13 |
| Time box (Q-timebox-01) | rule 1 implements 45 h, the 90-hour stop and the stretch step only after dev parity within 45 h; CR-1, CR-2, CR-3 |
| Authoring mode (Q-authoring-01) | "agent sessions under P-01's review", no share (C008-TS-147 row 2); CR-2 |
| Sequencing on C004-T-013 (Q-sequence-01) | confirmed in the CHG-004 task tables: after C004-T-003 only C004-T-011, C004-T-012 and C004-T-013 add writing rows and corpus cases, and C004-T-013 empties the pending rows (`.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-013-input-packs.md:34`); 453 + 4 × 3 = 465 cases and 24 + 3 = 27 rows; no CHG-004 task edits `src/hooks/`, only C004-T-003 edits `src/io/paths.ts`; CR-12 |
| P-01 decision points | `10-strategy.md` §5 lists both pushes, the bench window, the EICAR notice, the browser download, the early port stop, the go/no-go and the archive; no task pushes, approves a gate or decides for P-01; the stretch stop is missing (CR-3) |
| ADRs and OAs | pass (P7) |
| Impact files | consistent with `git status` of this session and with the CHG-004 task tables |
| Test plan | 139 + 14 = 153 test cases; levels 7 + 92 + 39 + 15 = 153; methods add up; CR-6, CR-10, CR-11 |
| Risks (25), rollout (7 RBs), observability (3 NFRs) | complete in coverage; CR-4, CR-8, CR-12 |
| Hand-off order | each of the 37 tasks once, every entry after all its `depends_on` |
| Spec constraints | C008-CON-01 to C008-CON-11, C008-NFR-401 and C008-DOD-017 kept: no task targets `src/`, `plugins/`, `scripts/`, `bench/`, `tests/guards/` or `package.json`; records outside the phase folders; LF only (rule 7) |
| Decision rule | untouched: C008-T-012 applies C008-REQ-401 to C008-REQ-405, C008-REQ-412 and C008-REQ-418 as specified, and C008-T-033 types no computed value; CR-1 concerns an input of the rule, not the rule |
| Spec gaps | C008-IF-001 drive variables kept as Node keeps them (C008-ADR-004; C008-T-018); `NODE_OPTIONS` handled by rule 9 on REF-WIN; CR-13 |
| Known point C008-RISK-014 against C008-T-015 | confirmed: CR-4 |

## Re-review 1

Date 2026-11-28. Scope: `10-strategy.md` §1 rules 1, 2, 6 and 9, §2 (stretch row), §3 (C008-M-07, C008-M-09), §4 (demo
rows of C008-T-022) and §5; the set of re-review 1: C008-T-001, C008-T-002, C008-T-004, C008-T-005, C008-T-006,
C008-T-007, C008-T-010, C008-T-011, C008-T-012, C008-T-013, C008-T-014, C008-T-015, C008-T-016, C008-T-018, C008-T-021,
C008-T-022, C008-T-023, C008-T-024, C008-T-027, C008-T-031, C008-T-032, C008-T-033, C008-T-034, C008-T-035, C008-T-036,
C008-T-037, C008-TC-314 to C008-TC-318, C008-TC-417, C008-TC-903, C008-TC-905, C008-TC-906, C008-TC-915, C008-RB-001,
C008-RISK-008, C008-RISK-014, C008-RISK-016, C008-RISK-017, C008-RISK-023, C008-M-07, C008-M-09, C008-DOD-009 and
C008-DOD-011; the edge C008-T-015 → C008-T-023 of `40-work-breakdown.md`; `handoff.md`; and the linked items read for
the stretch branch (C008-T-013, C008-T-033, C008-T-035, C008-TC-314 to C008-TC-318, C008-TC-417, C008-DOD-009,
C008-DOD-011). `sdd lint 008 --phase 20-plan --json`: 0 errors, 0 warnings, 0 infos. `sdd trace 008`: TR-01 18 / 18,
TR-02 66 / 66, TR-03 72 / 72, TR-04 3 / 3, TR-05 66 / 66 and 3 / 3, TR-06 66 / 66, TR-07 37 / 37, TR-08 139 / 139, TR-11
acyclic; its 4 open items are the `[ASSUMPTION]` rows of `00-ideation/ideation.md:110-113`, none in 20-plan.

### Status of CR-1 to CR-14

| CR | Status | Evidence in the fixed files |
|---|---|---|
| CR-1 | resolved | C008-T-005 books `rust_guard`, part `tests`, in the bucket and the extrapolated effort but not the box count (`50-tasks/T-005-guard-test-rows.md:28-30`); C008-T-004 states why the engine is tooling (`50-tasks/T-004-guard-test-suite-engine.md:29-32`); rule 1 defines the box count from the first line of C008-T-016 (`10-strategy.md:34-38`); aligned in `handoff.md:40-41`, `50-tasks/T-016-workspace-and-binary-shell.md:28-29, 52-54` and `50-tasks/T-032-effort-record.md:50-51` |
| CR-2 | resolved | rule 2 gives the session line, review line, sums, split, parts and waits (`10-strategy.md:55-73`), faithful to Q-hours-01; the log header states the rule (`50-tasks/T-001-spike-folder-and-hours-log.md:36`); the recorder sums without deduction and refuses a header without the rule (`50-tasks/T-014-effort-recorder.md:36, 48-52`); the effort record names the log that holds it (`50-tasks/T-032-effort-record.md:51-52`). The critic's "one `rust_guard` session at a time" is superseded by P-01's "summed even when sessions run in parallel" |
| CR-3 | resolved | rule 1 "Stretch limit" (`10-strategy.md:47-51`); third branch of C008-T-022 (`50-tasks/T-022-stretch-step.md:28-30, 59-62`); §5 rows (`10-strategy.md:204, 210`); C008-M-07 (`10-strategy.md:174`); C008-RISK-016 (`70-risks.md:33`); C008-T-036 step 5 (`50-tasks/T-036-go-no-go-and-final-evidence.md:59-62`); `handoff.md:45-47, 146-147`. The new branch has two defects of its own: CR-15, CR-16 |
| CR-4 | resolved | `eicar.mjs` holds the string in parts and `check` searches with `git grep -F` (`50-tasks/T-015-probe-kit.md:40`); step 4 and Done-when (`50-tasks/T-015-probe-kit.md:59-63, 78`); the check before each push (`50-tasks/T-011-runner-dry-run.md:46-47`, `50-tasks/T-027-measured-runner-run.md:46-47`); C008-RISK-014 cites steps that exist (`70-risks.md:31`); rule 11 (`10-strategy.md:123-124`); `handoff.md:65-68` |
| CR-5 | resolved | C008-T-001 checks its commit (`50-tasks/T-001-spike-folder-and-hours-log.md:49-50, 61`) and runs `npm run check` in a dev worktree of its commit (`:51-56, 62`); C008-TC-903 runs in E1 and E2 only (`60-test-plan.md:257`); C008-RB-001 step 3 checks the removal commit (`75-rollout.md:53`); rule 6 states the commit-based check (`10-strategy.md:101-103`) |
| CR-6 | resolved | C008-T-034 step 4 writes the interface review record (`50-tasks/T-034-review-records-of-measures.md:27-28, 52-61, 74`); C008-TC-915 (`60-test-plan.md:269`); C008-T-036 fills the row with both records (`50-tasks/T-036-go-no-go-and-final-evidence.md:41, 57-58, 78`). One evidence line is too weak: CR-18 |
| CR-7 | resolved | C008-T-015 in `depends_on` and the precondition of C008-T-023 (`50-tasks/T-023-freeze-comparison-commit.md:9, 39-40`); edge and table row in `40-work-breakdown.md:110, 169`; the hand-off order still puts C008-T-015 (#20) before C008-T-023 (#23) |
| CR-8 | resolved | one commit rule in rule 6 (`10-strategy.md:87-103`), cited by `handoff.md:50-57, 132-134`, `78-observability.md:21` and C008-RISK-023 (`70-risks.md:40`) |
| CR-9 | resolved | C008-T-037 commits start with "CHG-008:" (`50-tasks/T-037-archive-chg008.md:48-53`); C008-T-036 states why its last commit is the final implementation commit (`50-tasks/T-036-go-no-go-and-final-evidence.md:27-29`); rule 6 "Archive commits" (`10-strategy.md:96-97`) |
| CR-10 | resolved | C008-T-024 step 1 builds the server when the stretch step was reached (`50-tasks/T-024-refwin-builds-and-test-report.md:48-50`). Its new Verification line misses the not-completed branch: CR-16 |
| CR-11 | resolved | C008-T-006 limits its rows to the warm ones (`50-tasks/T-006-bench-warm-runs.md:56-58, 69`); C008-T-007 adds 213 and 228 to its filter and Done-when (`50-tasks/T-007-bench-cold-runs.md:36, 55, 60`); rows checked against `10-spec/20-capabilities/CAP-02-arm-measurement/acceptance.md:220-222, 401-406` |
| CR-12 | resolved | C008-RISK-008 now says option 2 needs a revision of 20-plan and its gate (`70-risks.md:25`) |
| CR-13 | resolved | rule 9 covers the runner jobs (`10-strategy.md:115-117`); C008-T-010 step 2 and Done-when (`50-tasks/T-010-runner-workflow.md:51-53, 69`); C008-T-027 step 3 (`50-tasks/T-027-measured-runner-run.md:51-53`); C008-T-018 step 4 reworded (`50-tasks/T-018-node-path-and-fs-rules.md:55-56`). Observation, no finding: rule 9 and C008-RISK-017 speak of six outputs while T-010 step 2 prints on the five targets that run the Node arm; windows-x64 runs no measurement there, so nothing is unchecked |
| CR-14 | resolved | `tools/lib/roots.ts` finds the live or archived change folder (`50-tasks/T-002-tool-library-and-driver-run-path.md:42`); used by the coverage test and the loader (`50-tasks/T-004-guard-test-suite-engine.md:41`, `50-tasks/T-012-report-decision-step.md:36`); rollout step 4 (`75-rollout.md:31-33`) |

### Faithfulness to P-01's round-2 answers

| Answer | Result |
|---|---|
| Q-stretch-01 "16 h, then 'not completed' (Recommended)" (`questions-log.md:56-65`) | faithful: 16 hours of `mcp_server`, the L ceiling of C008-T-022 (`40-work-breakdown.md:13-14`); the stop is recorded in `stretch-step.md` (`50-tasks/T-022-stretch-step.md:40, 59-62`); the freeze proceeds (`10-strategy.md:47-49`); C008-DOD-009 goes to P-01 at the close as a waiver or a spec revision (`50-tasks/T-036-go-no-go-and-final-evidence.md:59-62`; `handoff.md:146-147`); the plan does not change the spec. Additions within P-01's authority: P-01 may stop the step earlier (§5); defects of the branch: CR-15, CR-16 |
| Q-hours-01 "Session time + review (Recommended)" (`questions-log.md:67-75`) | faithful: wall-clock of each session from first prompt to hand-back, waits inside included; P-01's review time as its own line; sums without deduction for parallel sessions and overlapping reviews (`10-strategy.md:58-65`; `handoff.md:35-39`; `50-tasks/T-014-effort-recorder.md:36, 40`). The quarter-hour rounding and the hand-back at a §5 or C004-T-013 wait (`10-strategy.md:59, 70-71`) set where a session ends and deduct nothing. When a limit is taken under this rule: CR-15 |

### Rubric (re-review set)

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass (TR-06 66 / 66; C008-REQ-115 now booked as the spec states, CR-1 resolved) |
| plan | P2 Each task has targets, verification and done-checks | CR-15, CR-16, CR-17, CR-18 |
| plan | P3 The dependency graph is acyclic and milestones are coherent | CR-15 (C008-M-07 exit wording), CR-16 (C008-M-09 exit criterion); TR-11 acyclic; edge C008-T-015 → C008-T-023 in graph and table; critical path recomputed, 19 days (17 without C008-T-022) |
| plan | P4 Every scenario maps to a planned test | pass (TR-08 139 / 139; 139 + 15 = 154 test cases; levels 7 + 92 + 40 + 15 = 154; methods 22 + 5 + 22 + 15 + 16 + 1 + 3 + 4 + 4 + 7 + 36 + 4 + 15 = 154; C008-TC-915 carries DOD-G-04) |
| plan | P5 Risks cover the hotspots touched | pass (C008-RISK-008, C008-RISK-014, C008-RISK-016, C008-RISK-017 and C008-RISK-023 cite steps that exist in the fixed tasks; C008-RISK-016 now holds the stretch overrun) |
| plan | P6 Rollout and rollback stated | pass (C008-RB-001 step 3 checks the removal commit; rollout step 4 states that the tools run after the archive) |
| plan | P7 ADRs for every remaining technical decision | pass (the fixes add no technical decision outside C008-ADR-001 to C008-ADR-008; the EICAR helper realises C008-ADR-008 under Q-probe-01; Q-stretch-01 and Q-hours-01 are P-01 decisions in the questions log) |

### Checks of the re-review

| Check | Result |
|---|---|
| Lint and trace | 0 errors, 0 warnings; TR-01 to TR-08 at 100 %, TR-11 acyclic |
| Task files of the set | frontmatter complete; estimates unchanged, 9 S + 22 M + 6 L = 38.5 days; C008-T-022 "L" matches the 16-hour limit |
| Hand-off | reading order, rules and list consistent with rules 1, 2, 6, 9 and 11; each task once, every entry after its `depends_on`; the stretch limit, the CLI state commits and the DOD-009 close are in its rules and its Definition of change done |
| P-01 decision points | §5 adds the stretch stop (inform only) and the C008-DOD-009 decision after a stopped stretch step; no task pushes, approves a gate, records a waiver or decides for P-01 |
| Commit rule against the repository | the CLI state commits of rule 6 follow the repository's practice: `git log -- .sdd/registry.json` shows "CHG-004: C004-T-002 done (03c0954)" and the CHG-008 gate commits |
| Spec constraints | still kept: no task of the set targets `src/`, `plugins/`, `scripts/`, `bench/`, `tests/guards/` or `package.json`; the checks of CHG-004-touched paths now read commits or run in worktrees |

## Re-review 2

Date 2026-11-28, the last allowed re-review. Scope: `10-strategy.md` §1 rule 1 (Stretch limit and Taking a limit) and
rule 12, §2 (stretch row), §3 (C008-M-06, C008-M-07, C008-M-09, C008-M-10), §4 (demo rows of C008-T-021 and C008-T-022)
and §5; the changed tasks, test cases and risk of the frontmatter list; `78-observability.md` (run signals);
`handoff.md`. Read as linked items: C008-T-014 (input of C008-T-013 and C008-T-032); C008-T-017 to C008-T-020 (sessions
under the start rule, `depends_on` of C008-T-021); C008-T-023, C008-T-025, C008-T-026 and C008-M-08 (branch check);
C008-TC-144, C008-TC-314 to C008-TC-318; C008-DOD-005, C008-DOD-009, C008-DOD-011, C008-DOD-015 and DOD-G-01 in
`10-spec/70-dod.md` and `.sdd/_constitution/constitution.md:57`; the questions log, round 2.
`sdd lint 008 --phase 20-plan --json`: 0 errors, 0 warnings, 0 infos. `sdd trace 008`: TR-01 18 / 18, TR-02 66 / 66,
TR-03 72 / 72, TR-04 3 / 3, TR-05 66 / 66 and 3 / 3, TR-06 66 / 66, TR-07 37 / 37, TR-08 139 / 139, TR-11 acyclic; 4 open
items, the `[ASSUMPTION]` rows of the ideation.

### Status of CR-15 to CR-18

| CR | Status | Evidence in the fixed files |
|---|---|---|
| CR-15 | resolved | rule 1 "Taking a limit": counted lines, start rule, overrun, end and closing session (`10-strategy.md:56-76`); only C008-T-022 logs `mcp_server`, C008-T-024 and C008-T-031 log `rest_of_spike` (`10-strategy.md:58-60`; `50-tasks/T-031-opencode-probes.md:32-34`); C008-T-022 checks "at most 16 hours plus the stated overrun" and takes the figure in a closing session (`50-tasks/T-022-stretch-step.md:59-69, 75, 79`); C008-T-021 takes the box count in a closing session after the last review line, final from then on (`50-tasks/T-021-parity-loop-and-end-of-port.md:51-57, 63-67, 74`); C008-M-06, C008-M-07 and the C008-T-022 demo use the figure, the limit and the overrun, P-01's stop included (`10-strategy.md:198-199, 217`); the log's note column holds the planned length (`50-tasks/T-001-spike-folder-and-hours-log.md:36`); the C008-TS-144 review recounts both figures (`50-tasks/T-034-review-records-of-measures.md:50-52`); C008-T-032 equates `mcp_server` with the stretch figure (`50-tasks/T-032-effort-record.md:49-51`); C008-RISK-016, the run-signal row and the hand-off follow (`70-risks.md:33`; `78-observability.md:30`; `handoff.md:45-50`). Gap of the new rule: CR-19 |
| CR-16 | resolved | option (b): T-033 step 3 writes the limits paragraph of the branch (`50-tasks/T-033-assessment-report.md:52-56`); T-035 step 4 records the last Then step of C008-TS-417 "not passed", not as a report defect (`50-tasks/T-035-review-records-of-report.md:50-56, 63, 68`); rule 1, §5, C008-T-036 Intent, preconditions, step 5 and Done-when bring C008-DOD-009 and C008-DOD-011 to P-01 together (`10-strategy.md:51-55, 235`; `50-tasks/T-036-go-no-go-and-final-evidence.md:29-31, 42, 46-47, 61-66, 83`); C008-T-013 sets `stretch_reached` for both reached outcomes (`50-tasks/T-013-report-rendering.md:36, 64`); C008-M-09 accepts `stretch-step.md` in both outcomes (`10-strategy.md:201`); C008-M-10 names the exception (`10-strategy.md:202`); C008-T-024 builds the server or notes its failure (`50-tasks/T-024-refwin-builds-and-test-report.md:48-56, 65-66, 71`); C008-T-031 checks the record (`50-tasks/T-031-opencode-probes.md:28-30, 51-55, 71`); C008-TC-417 and test plan §1 (`60-test-plan.md:46-49, 231`). Gaps left: DOD-G-01 (CR-20); `stretch_reached` derived from `hours.mcp_server` (CR-21) |
| CR-17 | resolved | T-011 step 4 reruns PLG-CI-001, `npm test -- cap11` and the `check.yml` check in a dev worktree of the fix commit before the new push request (`50-tasks/T-011-runner-dry-run.md:52-58`); Verification and Done-when (`:65-67, 73`); `verified_by` adds C008-TC-905 (`:12`); C008-TC-905 and C008-TC-906 name the fix commits (`60-test-plan.md:260-261`; E1 `:78`); hand-off rule "Workflow fixes" (`handoff.md:77-78`); the checks match C008-T-010 (`50-tasks/T-010-runner-workflow.md:62-64`) |
| CR-18 | resolved | rule 12 adds `--check-summary` (`10-strategy.md:164`); C008-T-013 writes it with the loader's validation and tests it (`50-tasks/T-013-report-rendering.md:37-38, 50-51, 57, 63`); C008-T-033 step 6, Verification and Done-when validate the committed summary (`50-tasks/T-033-assessment-report.md:60-62, 68, 73`); C008-T-034 step 4 cites the reviewer's own run for C008-IF-008 and drops it from the ERR-010 line (`50-tasks/T-034-review-records-of-measures.md:56-61, 76, 82`); C008-TC-915 (`60-test-plan.md:270`); C008-M-10 (`10-strategy.md:202`) |

### Faithfulness to P-01's round-2 answers

| Answer | Result |
|---|---|
| Q-stretch-01 "16 h, then 'not completed' (Recommended)" (`questions-log.md:56-65`) | faithful: 16 hours of `mcp_server` (`10-strategy.md:48`); the stop recorded as "reached, not completed" in `stretch-step.md`, the code committed as it stands, the freeze proceeding (`10-strategy.md:49-51`; `50-tasks/T-022-stretch-step.md:28-30, 59-69`); the item goes to P-01 at the close as a waiver or a spec revision, and the plan neither records the waiver nor changes the spec (`50-tasks/T-036-go-no-go-and-final-evidence.md:61-66`). Two readings to show P-01 at G3, both within the plan's authority: the 16 hours are taken as the limit plus the last session's stated overrun, which is recorded, not capped (`10-strategy.md:65-68`); and the decision covers C008-DOD-011 beside the C008-DOD-009 that the answer names, because C008-TS-417 cannot pass in that outcome (`10-strategy.md:51-55`). It leaves out DOD-G-01: CR-20 |
| Q-hours-01 "Session time + review (Recommended)" (`questions-log.md:67-75`) | faithful and unchanged: wall-clock per session, P-01's review time as its own line, sums without deduction for parallel sessions (`10-strategy.md:83-90`; `50-tasks/T-014-effort-recorder.md:36`). The start rule makes a counted session wait until P-01's review lines of the earlier ones are logged (`10-strategy.md:61-62`); a running session's review line cannot be logged, so the sessions of C008-T-016 to C008-T-022 run one at a time and P-01's reviews sit on the port lane's path. That is scheduling, not a deduction, and the tool lane still runs in parallel as the answer counts it; to show P-01 at G3 |

### Branch check

| Branch | How it closes | Result |
|---|---|---|
| Port ends by dev parity at the hand-back of a session started below 45 hours | closing session of C008-T-021 (step 5); stretch step reached | pass |
| Port ends by dev parity later | closing session; C008-T-022 and C008-T-031 write and check the not-reached record | pass |
| Port ends by 90 hours or by P-01 during C008-T-021 | closing session writes the end; guard frozen as it stands; not-built path through C008-DOD-001, C008-DOD-003, C008-DOD-018, C008-DOD-019 | pass, except the not-built case in C008-M-08 and C008-T-026: CR-22 |
| Port ends by 90 hours or by P-01 before C008-T-021 starts | no step closes the open port tasks; C008-T-021 cannot start | CR-19 |
| Stretch not reached | C008-T-022 (S), C008-T-031 check, C008-DOD-009 by the record, the "not reached" rows of C008-TS-417 and C008-TS-144, `stretch_reached` false | pass |
| Stretch completed | server built at commit C (C008-T-024 step 1), stretch tests in the test report, OpenCode probes (C008-T-031), C008-DOD-009 met | pass |
| Stretch reached, not completed | record and code as they stand (C008-T-022), build and tests noted (C008-T-024), no OpenCode probe (C008-T-031), limits paragraph (C008-T-033), last Then step of C008-TS-417 "not passed" (C008-T-035), C008-DOD-009 and C008-DOD-011 to P-01 (C008-T-036 step 5) | partly: DOD-G-01 is not brought to P-01 (CR-20); a stop before the first `mcp_server` session, or a server that does not build, gives effort and summary records at odds with `stretch-step.md` and blocks C008-DOD-005 (CR-21) |

### Rubric (re-review 2 set)

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass (TR-06 66 / 66; the changed tasks keep their `implements`; C008-REQ-308 to C008-REQ-311 stay with C008-T-022 and C008-T-031) |
| plan | P2 Each task has targets, verification and done-checks | CR-19 (the open port tasks after an early stop), CR-21, CR-22 |
| plan | P3 The dependency graph is acyclic and milestones are coherent | CR-19 (no path from a stop before C008-T-021 to the end-of-port line), CR-22 (C008-M-08 exit criterion); TR-11 acyclic; graph and table unchanged; critical path 19 days (17 without C008-T-022); the exits of C008-M-06, C008-M-07, C008-M-09 and C008-M-10 match their tasks |
| plan | P4 Every scenario maps to a planned test | pass (TR-08 139 / 139; 154 test cases; levels 7 + 92 + 40 + 15 = 154; methods add up to 154; C008-TC-905 and C008-TC-906 name the workflow fix commits; C008-TC-915 carries the `--check-summary` run; C008-TC-417 the "reached, not completed" reading) |
| plan | P5 Risks cover the hotspots touched | pass (C008-RISK-016 holds the start rule, the overrun bound and the stopped stretch step; its owner column names C008-DOD-009 only, part of CR-20) |
| plan | P6 Rollout and rollback stated | pass (no changed item touches `75-rollout.md` or a rollback step) |
| plan | P7 ADRs for every remaining technical decision | pass (the start rule and `--check-summary` add no technical decision outside C008-ADR-001 to C008-ADR-008; Q-stretch-01 and Q-hours-01 are P-01 decisions in the questions log) |

### Checks of re-review 2

| Check | Result |
|---|---|
| Lint and trace | 0 errors, 0 warnings, 0 infos; TR-01 to TR-08 at 100 %, TR-11 acyclic |
| Task files | frontmatter complete; estimates recounted from the 37 files: 9 S + 22 M + 6 L = 38.5 days, as stated |
| Limit arithmetic | with the start rule kept, the figure after the last counted session is the earlier figure plus its hours and its review line, so at most the limit plus its overrun; with every line in quarter hours, "less than a quarter hour left" means the limit itself; the checks of C008-T-021, C008-T-022 and C008-T-034 test the last session's start condition, as intended |
| Hand-off | the rules "Taking a limit", "Stretch limit" and "Workflow fixes" match rule 1, C008-T-011 and C008-T-036; the order is unchanged and respects `depends_on`; its Definition of change done carries the C008-DOD-009 and C008-DOD-011 exception (DOD-G-01: CR-20) and has no path for an early stop (CR-19) |
| Observability | the run-signal row of the hours log names the planned length, the overrun and the 16-hour figure; it names C008-T-021 and C008-T-022 as readers, while C008-T-016 step 1 applies the start rule from the first port session; rule 1 governs every task, no finding |
| P-01 decision points | §5 adds no decision at the stop of the stretch step (inform only) and one decision on C008-DOD-009 and C008-DOD-011 at the close; no task records a waiver, edits the spec or decides for P-01 (C008-T-036 step 5); the early port stop is attached to C008-T-021 only (CR-19) |
| Spec constraints | still kept: no changed task targets `src/`, `plugins/`, `scripts/`, `bench/`, `tests/guards/` or `package.json`; `--check-summary` writes nothing |
