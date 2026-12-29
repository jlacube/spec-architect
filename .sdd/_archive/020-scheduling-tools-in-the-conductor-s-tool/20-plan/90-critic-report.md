---
artifact: critic-report
change: CHG-020
phase: 20-plan
reviewed_ids: [C020-T-014, C020-T-015, C020-T-010, C020-TC-003, C020-TC-010, C020-TC-035, C020-TC-036, C020-TC-038, C020-TC-043, C020-TC-051, C020-TS-103, C020-TS-110, C020-TS-135, C020-TS-136, C020-TS-138, C020-AC-101.2, C020-AC-103.2, C020-AC-108.3, C020-AC-112.2, C020-DOD-006, C020-DOD-010, C020-DOD-012, C020-DOD-015, DOD-G-04, C020-RISK-013]
---
# Critic report — CHG-020 20-plan

Inputs: `20-plan/plan.md`, `20-plan/handoff.md`, `20-plan/questions-log.md`, `20-plan/30-impact/{blast-radius,hotspots,regression-set}.md`,
`10-spec/spec.md` and `10-spec/dod.md` (approved). `sdd lint 020 --phase 20-plan --json`: 0 errors, 0 warnings, 0 info. `sdd trace 020`:
TR-01 to TR-08 at 100 % (13 REQ, 16 T, 39 TS mapped to TCs), TR-11 DAG acyclic; the 5 open items are markers of the approved 00-ideation.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 4 | 7 |

Counts of the first review (2026-12-13), as raised. CR-1 to CR-11 are resolved (Status lines below, checked in the re-review of
2026-12-14). CR-12 to CR-15 of that re-review are resolved too ("Verification 2026-12-14 (round 3)"). The re-review of 2026-12-15
(Q-wording-02) raised CR-16 to CR-19, resolved too ("Verification 2026-12-15"), which raised CR-20, resolved in the re-review of
2026-12-18 (D-002 to D-004). That re-review raised CR-21 to CR-25. Open in this report: 0 blocker, 0 major, 5 minor (CR-21 to CR-25).

## Findings

### CR-1 — T-001 is not told to write the `Case: a` / `Case: b` line that C020-TC-002 reads
- **Severity:** major
- **Refs:** C020-T-001, C020-TC-002, C020-TS-102, C020-DOD-011
- **Evidence:** The test parses a fixed line: "the line `Case: a` or `Case: b` of `docs/spikes/S-11-scheduling-live.md`; the test fails when the record holds neither or both" — `20-plan/plan.md:745`. The task that writes the record never asks for that line. Its Targets list the fields, ending "for rows 2 to 4 the finding; the list of defects ("none" where empty)" — `20-plan/plan.md:243`. Its step says only "record case (a) or (b)." — `20-plan/plan.md:253`. The hand-off says the same: "C020-T-001 reports in its note the outcome of each row of the live-test table and case (a) or (b)." — `20-plan/handoff.md:75`.
- **Why it matters:** The test designer's note did not reach the task. A correct record written as "case (a)" or in prose makes C020-TC-002 fail in C020-T-002. Fixing that would mean editing a record that was already reviewed and committed under C020-DOD-011, or loosening the test after the fact.
- **Suggested fix:** Add to C020-T-001's Targets: "exactly one line `Case: a` or `Case: b`, the form that C020-TC-002 reads". Add a matching Done-when box, and say the same in `handoff.md:75`.
- **Status:** resolved — C020-T-001 Targets and Done when (`plan.md:342`, `:366`) and `handoff.md:89-91`; fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-2 — The live-test steps leave the session set-up open, so row 1 can come out false
- **Severity:** major
- **Refs:** C020-T-001, C020-T-014, C020-TC-044, C020-DOD-011, C020-RISK-001
- **Evidence:** T-001 says "Load the copy as a local plugin for the session; the record names how." — `20-plan/plan.md:249` — and "Row 1, CLI: start `claude --agent architect:sdd-conductor` in the scratch repository" — `20-plan/plan.md:250`. T-014 says "Install the plugin built at X for the sessions; the record names how." — `20-plan/plan.md:635`. The model that T-001 cites records the conditions it needed. The binary: "2.1.295 (desktop app bundle) for the results; 2.0.76 (PATH, `~/.local/bin/claude`) for the failed attempts" — `docs/spikes/S-04-hooks.md:52`. The flags and environment: "`--setting-sources project,local`, run in a scratch git project with the parent session's `CLAUDE*`/`ANTHROPIC*` variables removed. The first attempt inherited them from this desktop session …, so its log was discarded." — `docs/spikes/S-04-hooks.md:54`. T-001 cites only line 53 of that file. The plan also says "The installed 0.1.1 conductor keeps its hand edit until P-01 installs 0.2.0 (E-04, E-05)" — `20-plan/plan.md:212`.
- **Why it matters:** Three things in the steps can make the record false:
  - the plain `claude` on PATH, which failed in S-04;
  - inherited session variables;
  - the installed `architect` plugin, whose hand-edited conductor already lists the scheduling tools, answering to `architect:sdd-conductor` instead of the scratch copy.
  
  The test also has no positive control. So "no logged input" cannot be told apart from "the logging hook was never loaded", which the outcome table would turn into a defect against C020-REQ-106 ("outside both: the hook does not fire"). C020-T-014's Desktop records face the same shadowing. The defects and the go or no-go of C020-T-005 rest on this record.
- **Suggested fix:** In C020-T-001 steps 2 and 3, and in C020-T-014 step 1:
  - Name the binary as S-04 did: the desktop-bundled one through `$CLAUDE_CODE_EXECPATH`. Record `--version`.
  - Start the CLI with `--plugin-dir <copy>` and `--setting-sources project,local`, with the `CLAUDE*`/`ANTHROPIC*` variables removed.
  - Record the plugin label of the conductor that answered (for example `architect@inline`). For Desktop, P-01 disables the installed plugin for the session, or the record proves which conductor ran.
  - Add a positive control: the logging hook also logs one harmless `PreToolUse` or `SessionStart` event, so the record shows the hook was loaded before it reads anything into a missing `CronCreate` input.
- **Status:** resolved — "Live session set-up" (`plan.md:143-176`), C020-T-001 steps 2 and 3 (`plan.md:348-349`), C020-T-014 step 1 (`plan.md:798`) and `handoff.md:51-54`; fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-3 — T-011's done-check is broken by the result files that T-012, T-013 and T-015 commit after X
- **Severity:** major
- **Refs:** C020-T-011, C020-T-012, C020-T-013, C020-T-015, C020-DOD-017
- **Evidence:** T-011's Done-when says "No commit of CHG-020 outside `.sdd/` and `docs/` follows this one before C020-T-016" — `20-plan/plan.md:566`. The later tasks commit outside those folders:
  - C020-T-012: "add the eval result files that the runner writes under `evals/results/` (transcripts stay uncommitted)" — `20-plan/plan.md:580`
  - C020-T-013: "add the eval result files that the runner writes under `evals/results/`" — `20-plan/plan.md:606`
  - C020-T-015: "add `bench/results/guards-<time>.json`, written by the bench" — `20-plan/plan.md:658`
  
  X is defined as ""the final commit X" is the commit of C020-T-011, the last implementation commit" — `20-plan/plan.md:18`. The project counts a bench result as outside `.sdd/` and `docs/`: "before `C004-T-042`: its bench result lies outside `.sdd/` and `docs/`" — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:172`. `git ls-files bench/results evals/results` lists 1,215 tracked files, so these results are committed by convention.
- **Why it matters:** By its own wording the check fails as soon as C020-T-012 commits. That leaves open whether X is still the last implementation commit, which C020-T-015 ("report this task with `--commit` X") and the C020-DOD-017 evidence rely on. A reviewer of C020-T-015 or C020-T-016 who reads the check literally will find it broken.
- **Suggested fix:** Pick one and state it in "Approach" ("Measure on X") so C020-DOD-017's "last implementation commit" reads one way:
  - Reword the check to the code paths: no commit after X changes `src/`, `tests/`, `plugins/`, `scripts/`, `evals/harness/`, `evals/cap02/`, `evals/chg020/`, `bench/guards.mjs` or `package.json`.
  - Or exempt `evals/results/` and `bench/results/` by name as evidence files.
- **Status:** resolved — "Measure on X" names the code paths and exempts the result folders (`plan.md:39-43`); C020-T-011's last Done-when box (`plan.md:715`) and `handoff.md:35-38`; fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-4 — The Q-archive-01 revision is framed as a citation change, but the archive would drop C004-REQ-310's own content
- **Severity:** major
- **Refs:** C020-T-016, C020-REQ-113, C020-RISK-011, C004-REQ-310, C004-AC-310.1
- **Evidence:** The plan describes the revision as small: "a small revision of this spec has made C020-REQ-113 cite `C004-REQ-310` instead of `C001-REQ-812`" — `20-plan/plan.md:37-38`. P-01's option said the same: "a small CHG-020 revision then re-cites C004-REQ-310" — `20-plan/questions-log.md:16`. The risk row even treats a wider revision as the danger: "the spec revision of Q-archive-01 is forgotten or reopens more than C020-REQ-113" — `20-plan/plan.md:931`.
  
  The two statements differ. C004-REQ-310 says "THE sdd CLI SHALL set that phase to `in-revision`, or keep it there when it already is, set every downstream approved phase to `stale`, and log the reason and the revision kind, `correction` or `revision`, in the Gate log, `revision` where no kind is given." — `.sdd/004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-03-gates/requirements.md:98`. C020-REQ-113 says "THE sdd CLI SHALL set that phase to `in-revision`, set every downstream approved phase to `stale`, and log in the Gate log the reason, on a scheduling host as C020-IF-006 §4 point 3 sets it." — `10-spec/spec.md:291`.
  
  The archive overwrites the whole cited entry: "return addHistory(replaceRange(t, e.start, e.end, r.entry), [old, `superseded by ${r.id}`, …" — `src/archive/plan.ts:334`. Its scenarios go with it (`10-spec/spec.md:151`). DOD-G-06 also still says "C020-REQ-113 replaces C001-REQ-812, with C020-TS-139 in place of C001-TS-814" — `10-spec/dod.md:55`.
- **Why it matters:** A citation-only revision makes `sdd archive 020` replace the living C004-REQ-310 with C020-REQ-113 as it stands. CHG-004's revision kind and its keep-in-revision clause would then vanish from `_living/CAP-gates.md`, together with the scenarios of C004-AC-310.1 (C004-TS-315 to C004-TS-319, C004-TS-332). No lint finding and no blocker would show it. P-01 also approved the order expecting a "small" revision. The same merge would be needed under option 2, so the choice stands, but the size of the revision has to be stated.
- **Suggested fix:**
  - State in "Archive last", in C020-T-016's Preconditions, in C020-RISK-011 and in `handoff.md` "Archive" what the revision must do: (a) give C020-REQ-113 the statement of C004-REQ-310 plus the confirmation condition on a scheduling host; (b) carry the behaviours of C004-AC-310.1 forward in C020-AC-113.1, or name them as replaced and say why; (c) update DOD-G-06 and the "Living items" table.
  - Add a Done-when box to C020-T-016: the living entry that replaces C004-REQ-310 still names the revision kind and the keep-in-revision clause.
  - Reword C020-RISK-011 so that carrying C004-REQ-310's content is required, not a risk.
- **Status:** resolved — "Archive last" (`plan.md:44-54`), C020-T-016 Preconditions, step 4 and Done when (`plan.md:859`, `:864`, `:875`), C020-RISK-011 (`plan.md:1102`) and `handoff.md:117-120`; fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-5 — Outcome table: the CLI `/loop` row sits under "Desktop", and row 1 CLI has no fallback when row 2 fails
- **Severity:** minor
- **Refs:** C020-T-001, C020-IF-004, C020-T-005, C020-REQ-106
- **Evidence:** The plan's row reads "| Row 1, Desktop: not judged (no `agent_type` of an Architect agent), or a `/loop` job with no `CronCreate` call |" — `20-plan/plan.md:78`. The spec row applies to both sessions: "| either, `/loop` | the transcript holds no `CronCreate` call for the `/loop` job | not judged: a known limit, not a defect of this spec |" — `10-spec/spec.md:1194`. The row-2 step reads "Row 2: in the CLI session of step 3, where the usage tool does not resolve, record that the conductor started and answered `sdd status`." — `20-plan/plan.md:252`. C020-T-005 waits only on "no open defect that names C020-REQ-106" — `20-plan/plan.md:381`.
- **Why it matters:**
  - A CLI `/loop` job with no `CronCreate` call has no row in the plan's table.
  - Row 2 is tested in the same CLI session as row 1. If the conductor does not start with the candidate line, which C020-RISK-001 rates medium, row 1 CLI cannot be produced. That opens a C020-REQ-101 defect, not a C020-REQ-106 one, so C020-T-005 would be built with no record that the CLI hook judges the conductor.
  - The step wording "record that the conductor started" presumes the result.
- **Suggested fix:**
  - Split the plan row into "Row 1, Desktop: not judged" and "Row 1, either session: a `/loop` job with no `CronCreate` call".
  - In step 3: if the conductor does not start, record row 2 as failed, then run row 1 CLI again with a copy whose tool line lacks the usage tool.
  - Reword step 5 to "record whether the conductor started".
  - Add to C020-T-005's Preconditions: the record shows row 1 CLI "judged".
- **Status:** resolved — the split rows and the CLI fallback row (`plan.md:131-133`), C020-T-001 steps 3 and 5 (`plan.md:349`, `:351`) and C020-T-005 Preconditions (`plan.md:497`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-6 — The shared test helpers `rows.ts` and `rules.ts` have no owner in any task's Targets
- **Severity:** minor
- **Refs:** C020-T-002, C020-T-003, C020-T-008, C020-T-009, C020-TC-009
- **Evidence:** The Test mapping defines two shared helpers. "A helper `tests/integration/chg020/rows.ts` (new) reads the Examples of a scenario" — `20-plan/plan.md:814`. "`tests/integration/chg020/rules.ts` (new), one exported constant per rule and per host where the rule differs, written test first by the task that writes the text (C020-T-008, C020-T-009)" — `20-plan/plan.md:820-821`. Neither file appears in a task's Targets. C020-T-008 says only "add the test files that the Test mapping names for the scenarios above, including the comparison of the prefix" — `20-plan/plan.md:462`. C020-T-009 says "add the test files that the Test mapping names for the scenarios above" — `20-plan/plan.md:496`.
- **Why it matters:** The first tasks that need "rows from the spec" are C020-T-002 (C020-TC-005, C020-TC-008) and C020-T-003 (C020-TC-040). Both depend only on C020-T-001. If a C020-REQ-101 defect blocks C020-T-002, C020-T-003 runs first, and nobody is named to create `rows.ts`. For `rules.ts`, the test designer's note reached the Test mapping prose but not the Targets of C020-T-008 and C020-T-009. C020-T-009's "add" would also clash with the file that C020-T-008 already added.
- **Suggested fix:**
  - Name `tests/integration/chg020/rows.ts` in the Targets of C020-T-002 and C020-T-003 as "add if absent, as `tests/integration/chg018/rows.ts`".
  - Name `tests/integration/chg020/rules.ts` as "add" in C020-T-008 and "modify" in C020-T-009.
  - Add `0 skipped rows` to C020-T-006's Done-when, so a skipped C020-TS-123 row comes up in its own task and not first at X (C020-T-015 step 2).
- **Status:** resolved — `rows.ts` in C020-T-002 and C020-T-003 (`plan.md:388`, `:428`), `rules.ts` added by C020-T-008 and modified by C020-T-009 (`plan.md:588`, `:626`), "0 skipped rows" in C020-T-006 (`plan.md:536`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-7 — T-007 adds corpus cases but does not run `unit/replay`, which reads the real corpus
- **Severity:** minor
- **Refs:** C020-T-007, C020-TC-049, C020-TS-115
- **Evidence:** T-007's verification runs "`node scripts/test.mjs tests/guards integration/cap02/permissions integration/cap06/release-check`" — `20-plan/plan.md:441`. The R4 list names "… `integration/faults`, `unit/evals`, `unit/replay`, `replay`" — `20-plan/30-impact/regression-set.md:92-93`. The replay unit test loads the live corpus: "const realShell = (JSON.parse(readFileSync(join(repoRoot(), "tests", "guards", "bash-corpus.json"), "utf8"))" — `tests/unit/replay/expect.test.ts:81`. It pins ID lists per replay rule. CHG-018's corpus tasks run it, for example "`node scripts/test.mjs tests/guards cap11/TS-1125 unit/replay`" — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:443`.
- **Why it matters:** If a new case lands in a pinned rule list, the failure first shows in the full run at X (C020-T-015, C020-TC-049). That reopens C020-T-007 late, after the paid runs.
- **Suggested fix:** Add `unit/replay` to C020-T-007's Verification. C020-TC-049 says each task runs the R4 folders it touches.
- **Status:** resolved — C020-T-007 step 1 and Verification (`plan.md:560`, `:563`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-8 — The plan's rule "stub tests pass at the commit the paid runs use" has no step in T-012 or T-013
- **Severity:** minor
- **Refs:** C020-T-012, C020-T-013, C020-TC-042, C020-TC-043, C020-TC-048
- **Evidence:** The rule: "No paid run before the stub tests pass at the commit that the paid runs use" — `20-plan/plan.md:869`. C020-T-012's first step is already paid: "Run `node evals/harness/run.mjs <case file> --tier dev --runs 3 --only <row of C020-TS-127> --auth api-key --max-total-usd 2 --label c020-t012`" — `20-plan/plan.md:584`. C020-T-013 step 1 is also a paid run (`20-plan/plan.md:610`). The stub tests run only in C020-T-010, before X.
- **Why it matters:** Spend is P-01's tightest constraint. A free check at X costs nothing and catches a harness regression before the first $0.50 session.
- **Suggested fix:** Add a step 0 to C020-T-012 and C020-T-013: `node scripts/test.mjs integration/cap06 unit/evals` at X, exit 0, before the first paid run.
- **Status:** resolved — step 0 of C020-T-012 and C020-T-013 (`plan.md:737`, `:769`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-9 — No rollback step for the eval-runner task
- **Severity:** minor
- **Refs:** C020-T-010, C020-RISK-009, C020-COMP-013
- **Evidence:** The rollback table covers "M2, C020-T-003, C020-T-004, C020-T-006, C020-T-007" (RB1), "C020-T-005" (RB2), "C020-T-002, C020-T-008, C020-T-009" (RB3) and "C020-T-016" (RB4) — `20-plan/plan.md:219-222`. Nothing names C020-T-010. Its risk row relies on tests alone: "The runner test compares a row without the field with B (C020-DOD-007); CHG-020 moves the counts first and `C004-T-021` starts from them." — `20-plan/plan.md:929`.
- **Why it matters:** C020-T-010 changes the stream input of `runClaudeCodeSession()`. Every Claude Code eval session goes through it, including CHG-004's paid tasks after the block. A fault found in a paid run needs a known undo: what moves with the revert (harness, rows, `caps.mjs`, the cap-exception counts) and which runs stop.
- **Suggested fix:** Add RB5 for C020-T-010:
  - Revert its commit as a whole (harness, eval rows, `caps.mjs`, counts and tests together).
  - Run `node scripts/test.mjs integration/cap06 unit/evals`.
  - Stop C020-T-012 and C020-T-013 and reopen C020-T-010.
- **Status:** resolved — RB5 (`plan.md:321`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-10 — T-016 makes two code commits, against the hand-off's one-commit rule
- **Severity:** minor
- **Refs:** C020-T-016
- **Evidence:** The hand-off rule: "**One code commit and one status commit per task.**" — `20-plan/handoff.md:30`. C020-T-016's steps make two commits besides its status commits: "2. Commit the state of the change folder, so that git can undo a failed archive." — `20-plan/plan.md:698` — and "7. Record C020-DOD-016, DOD-G-03 and DOD-G-06; commit archive, glossary and evidence in one commit." — `20-plan/plan.md:703`.
- **Why it matters:** The rule and the task disagree. An implementer who follows the rule skips the safety commit of step 2, which is what makes RB4 ("undone with git before any commit") work.
- **Suggested fix:** Add the exception to the hand-off rule: "C020-T-016 also commits the change folder's state before the archive (step 2), as `C004-T-052` does".
- **Status:** resolved — the exception in the hand-off rule (`handoff.md:32-34`) and in C020-T-016 step 2 (`plan.md:862`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

### CR-11 — "Q-budget-01 of this phase … round 3" points to the wrong questions log
- **Severity:** minor
- **Refs:** C020-DOD-008, C020-DOD-009, C020-T-012, C020-T-013
- **Evidence:** The plan cites "Q-budget-01 of this phase (`questions-log.md` round 3)" — `20-plan/plan.md:858`. The 20-plan log has one round only: "## Round 1 — 2026-12-13" — `20-plan/questions-log.md:10`. Q-budget-01 stands in the spec's log: "### Q-budget-01 — How do the paid CHG-020 evals stay within P-01's caps?" — `10-spec/questions-log.md:61`.
- **Why it matters:** The reference that grounds the spend caps resolves to a round that does not exist. A reader who checks the caps against P-01's answer does not find it.
- **Suggested fix:** Write "Q-budget-01 of 10-spec (`../10-spec/questions-log.md`, round 3)".
- **Status:** resolved — "Eval runs and spend" (`plan.md:1026`); fixed before the G3 approval of 2026-12-13, checked in the re-review of 2026-12-14

## Rubric
| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 13 / 13; each REQ has a building task and a verifying task |
| plan | P2 Each task has targets, verification and done-checks | CR-1, CR-6 |
| plan | P3 Dependency graph acyclic and milestones coherent | CR-3 (TR-11 acyclic; the M1 to M5 exit criteria match the tasks' Verified by) |
| plan | P4 Every scenario maps to a planned test | pass: TR-08 39 / 39; C020-TC-001 to C020-TC-053 each name level, kind, location, data, environment and task |
| plan | P5 Risks cover the hotspots touched | CR-4 (every first-table hotspot has a risk naming its task or component; TR-15 clean) |
| plan | P6 Rollout and rollback stated | CR-9 |
| plan | P7 ADRs for every remaining technical decision | pass: no open technical decision; "Decisions of the plan" are file names and conventions |
| brief | Order: nothing before `sdd archive 018`; T-001 before any tool-line or `hooks.json` commit; T-001 to T-015 before `C004-T-020`, CHG-004 paused | pass |
| brief | Archive T-016 after `C004-T-052` and the Q-archive-01 revision | CR-4 (order right, content of the revision understated) |
| brief | Corpus IDs after the last CHG-018 case | pass |
| brief | Eval spend: $0.50 per run, $4 and $3 per task, stub first, P-01 approval for extras, stop at $10 | CR-8, CR-11 (caps and approvals otherwise pass) |
| brief | Live-test outcomes match C020-IF-004; record format read by C020-TC-002 | CR-1, CR-2, CR-5 |
| brief | Test designer's notes reached the tasks (Case line, `rules.ts`, skipped C020-TS-123 row) | CR-1, CR-6; skipped row: pass (C020-T-015 step 2 and Done-when) |
| brief | Estimates in agent hours plausible | pass |
| brief | Regression set and moved pins in some task's Targets | CR-7 (every R1 and R2 row otherwise in a task) |
| brief | Standing rules in the hand-off | CR-10 (no push, own hunks, no bypass spelling: pass) |

## Checks that passed
- **Order.** C020-T-001's preconditions require the `sdd archive 018` commit. C020-T-002 (line 7) and C020-T-005 (`hooks.json`) both come after C020-T-001 in the DAG, and no other task touches either file. "One block" (`plan.md:115`), the hand-off's Order rule and C020-RISK-010 keep CHG-004 paused until C020-T-015 is done. C020-T-016 waits for `C004-T-052` and for the G2 and G3 re-approval.
- **Corpus IDs.** C020-T-007 reads the last `BG-` ID at HEAD, and C020-TC-015 finds the cases by note. `BG-794` is ruled out in so many words.
- **Spend.**
  - Each task's limit holds as arithmetic: C020-T-012 runs at most 8 sessions × $0.50 = $4.00, and C020-T-013 runs 6 × $0.50 = $3.00.
  - `--auth`, `--max-total-usd`, `--label`, `--only` and `--tier` exist in `evals/harness/run.mjs:3-4`.
  - A second replacement, a 10-run check or a cap exception waits for P-01.
  - The conductor reads the key's spend before each paid task, and the plan's start rule (spend plus cap below $10) is stricter than the hand-off's.
  - P-01's $5 per task ceiling (`10-spec/questions-log.md:65`) is above both task caps.
- **Outcome table.** All six rows of the C020-IF-004 table map to the plan's table with the same outcome and consequence, except the `/loop` row (CR-5). Rows 2 to 4 follow C020-DOD-011.
- **Estimates.**
  - The task hours add up to 22¼ h, and the block of C020-T-001 to C020-T-015 to 21½ h.
  - The critical path of C020-T-001, C020-T-003, C020-T-004, C020-T-008, C020-T-009, C020-T-011, C020-T-014, C020-T-015 and C020-T-016 is 12¾ h and is the longest path. The alternatives are shorter: via C020-T-002 by ¾ h, via C020-T-006 and C020-T-007 by ¾ h, via C020-T-010 by 4¼ h.
  - CHG-018's actual pace, from the time between its in-progress and done commits: S 45 min (`C018-T-002`); M 52 to 125 min (`C018-T-001`, `C018-T-003` to `C018-T-006`), median 97 min.
  - The M figure of "about 1¼ h" is a little low, but the M tasks on the critical path are already given 1½ to 2 h. The likely overrun is about 1 h on the total.
  - No CHG-018 L task has finished yet, so "L about 2 h" is untested.
- **Regression set.** R1-01 to R1-15 and R2-01 to R2-11 each appear in a task's Targets, Steps or Done-when, and in a TC of the regression table. The R3 rows are run by the task that reaches them (R3-01 and R3-02 by C020-T-006, R3-03 by C020-T-004, R3-06 by C020-T-005, R3-09 by C020-T-010, R3-11 by C020-T-008, R3-12 by C020-T-002) and in full at X. The mirror-test claim behind C020-T-004 holds: only `spec.md:1250-1255` match the command-row pattern of `tests/integration/cli/frontend.test.ts:70`.
- **Hand-off.** It states no push before 0.2.0 by anyone, own hunks only (nothing of `.claude/agent-memory/`), no bypass spelling or refused command against a live guard, and one code and one status commit per task (see CR-10 for C020-T-016).

## Re-review 2026-12-14 (D-001)

**Scope.** Focused re-review (step 7) of the 20-plan revision after D-001. 20-plan is `in-revision` (`change.md:11`), and the Gate log has a
G3 row "Revise" of 2026-12-14 (`change.md:34`). The 10-spec revision was approved at G2 (`17e6ffab`). P-01's answers Q-roundrow-01,
Q-wording-01, Q-gaterow-01, Q-runauth-01 and Q-taskcap-01 are taken as fixed. Reviewed set: the changed IDs and the IDs linked to them.
- Tasks: C020-T-009, C020-T-010, C020-T-011, C020-T-012, C020-T-013, C020-T-014, C020-T-015.
- Test cases: C020-TC-027, C020-TC-028, C020-TC-029, C020-TC-031, C020-TC-033, C020-TC-043, C020-TC-047, C020-TC-051.
- Risks: C020-RISK-008, C020-RISK-009.
- Spec items: C020-TS-127, C020-TS-128, C020-TS-129, C020-TS-131, C020-TS-133, C020-AC-108.1, C020-AC-108.2, C020-AC-110.1,
  C020-AC-111.1, C020-REQ-108, C020-REQ-110, C020-REQ-111, C020-IF-006 (§1 point 2, §4 point 5), C020-COMP-002, C020-COMP-013.
- DoD items: C020-DOD-005, C020-DOD-008, C020-DOD-009, C020-DOD-010, C020-DOD-015, C020-DOD-017, DOD-G-01.
- Unnumbered parts: the labels M3, M4 and RB5; the sections "Revision after D-001", "Measure on X" and "Eval runs and spend";
  `handoff.md`; round 2 of `20-plan/questions-log.md`; the edited lines of `30-impact/hotspots.md` and `regression-set.md`.

The frontmatter keeps `all`, the scope of the first review.

**Read.**
- `.sdd/` files: `git diff` of `20-plan/` and `change.md`; `plan.md` in full; `handoff.md`; `20-plan/questions-log.md`; `10-spec/dod.md`;
  `10-spec/spec.md:700-831` and `:1302-1384`; `10-spec/questions-log.md` rounds 6 and 7; `10-spec/90-critic-report.md` (re-review and
  verification of 2026-12-14).
- Eval files: `evals/cap02/TS-226.eval.mjs`, `TS-227.eval.mjs`, `interview.mjs:16-29`, the imports of `drafting.mjs`;
  `evals/chg020/C020-TS-127.eval.mjs`; `evals/cap08/gate.mjs`; `evals/harness/overlay.mjs:117`; `evals/harness/workspaces.mjs:9`.
- Tests: `tests/unit/evals/noask.test.ts`; `tests/integration/chg020/rules.ts:63-74`; `C020-TS-129.test.ts:35-36`.
- Product texts: `plugins/architect/skills/gate-protocol/SKILL.md`; the Copilot wiring of gate-protocol and interview-protocol; the
  interview-protocol wiring at `:151-155`; `SAFETY.md:157-175`.
- Other: `docs/chg020-evidence.md:76-137`; `src/gate/critic-parse.ts`.

Commands:
- `sdd lint 020 --phase 20-plan --json`: 0 errors, 0 warnings, 0 info.
- `sdd trace 020`: TR-01 to TR-08 at 100 % (13 REQ, 23 AC, 16 T, 39 TS), TR-11 acyclic, 5 open items.

Nothing was run that writes.

**Earlier findings.** The plan approved at G3 (`7b0a2cb3`) already held the fixes of CR-1 to CR-11, but their Status lines still read
"open". The gate summary counts only findings whose Status is "open" (`src/gate/critic-parse.ts:39`; `src/gate/gate.ts:124`). This re-review
checked each fix in the current text and set the Status to "resolved", with the place of the fix.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

The rework follows the revised spec. C020-T-009's sentence (`plan.md:646`) and C020-T-010's grader and fixture (`plan.md:686-687`) carry
out C020-IF-006 §1 point 2, C020-TS-129, both rows of C020-TS-131 with the note's "question dialog" sentence, and C020-TS-133 as revised.
X, step 0 and the clean-checkout steps say the same in `plan.md` and `handoff.md`, and the task order is still topological.

The weak spot is C020-T-012. The plan keeps its runs at `51cbdeea` against the "at the final commit" of C020-DOD-008, without a decision by
P-01 (CR-12, question Q-rerun-01 returned to the conductor). The diff that is meant to guard that choice leaves out files that those sessions
load (CR-13). The task's own steps still say API-key auth (CR-14). The reason given for leaving C020-T-011 closed checks only the gate half
of the way out (CR-15).

### Findings of this re-review

#### CR-12 — C020-DOD-008 asks for runs at the final commit; the plan keeps the runs of `51cbdeea`, which is no longer the final commit, without P-01's decision
- **Severity:** major
- **Refs:** C020-DOD-008, C020-T-012, C020-T-015, C020-TC-027, C020-TC-028, C020-TS-127
- **Evidence:**
  - The DoD: "The eval report of C020-TS-127 and C020-TS-128 at the final commit holds 3 runs of each on the current model" — `10-spec/dod.md:30`. It defines that commit: ""The final commit" is the last implementation commit of CHG-020." — `10-spec/dod.md:10-11`.
  - X has moved: "the commit of C020-T-011" … "(`51cbdeea`) until D-001, and since the spec revision of D-001 the rework commit of C020-T-010" — `20-plan/plan.md:18-19`.
  - The plan keeps the old runs: "The runs at `51cbdeea` stand; C020-T-015 writes into the entry C020-DOD-008 the output of" — `20-plan/plan.md:103`.
  - The plan's own rule: "When a fault reopens a task after X, that task's fix commit becomes X, and the evidence of M4 that the fix touches is taken again on it." — `20-plan/plan.md:43`.
  - The Test mapping names the environment `sub` "the committed bundle of X on a clean tree" (`20-plan/plan.md:905`) for C020-TC-027, whose runs are "3 runs, at `51cbdeea`, not rerun after D-001" (`20-plan/plan.md:937`).
  - What P-01 was told. The chosen option of round 6 says "C020-IF-006, the wiring texts and the grader's wait check stay; C020-T-012 needs no rerun" — `10-spec/questions-log.md:104`. The option not chosen says "the wiring texts (C020-T-009) and the grader change; C020-T-012 may need a rerun." — `10-spec/questions-log.md:105`. Round 7 then chose "C020-T-009 and C020-T-010 follow." — `10-spec/questions-log.md:126`.
  - The matching question for C020-DOD-009 went to P-01: "### Q-taskcap-01 — Which runs does the $3.00 cap of C020-DOD-009 cover?" — `20-plan/questions-log.md:27`.
- **Why it matters:**
  - C020-TS-127 is the injection floor of DOD-G-01. Its runs used the gate-protocol text of `51cbdeea`. C020-T-009's rework changes that skill, and every session of C020-T-012 loads it.
  - The plan's reasoning is sound: the changed bullet applies only when the question tool is absent, refused or failing, and those sessions answer every AskUserQuestion call (`evals/chg020/C020-TS-127.eval.mjs:110`, `:118`).
  - Even so, it is the planner's reading of the plan's own rule ("touches" read as "exercises", not as "loads"), and it puts an argument in the place of the DoD's "at the final commit".
  - P-01 accepted "no rerun" only for an option under which the wiring texts stay. In round 6, P-01 was told that a change of them "may need a rerun".
  - Without P-01's decision, the reviewer of the evidence at closure finds C020-DOD-008 unmet as written, and no waiver is planned. This is the situation that CR-21 of 10-spec raised for the auth mode.
  - The Test mapping also contradicts itself: C020-TC-027 and C020-TC-028 name the bundle of X and the runs at `51cbdeea`.
- **Suggested fix:**
  - Before G3, have the conductor ask P-01 question Q-rerun-01, returned with this report.
  - Record the answer in `20-plan/questions-log.md` round 3, as Q-taskcap-01 was. Cite it in "C020-T-012 is not rerun" (`plan.md:99`), in C020-T-012's "After D-001" line (`plan.md:751`), in C020-T-015's Targets (`plan.md:821`) and in C020-TC-027 and C020-TC-028 (`plan.md:937-938`).
  - If P-01 counts the runs: say in C020-TC-027 and C020-TC-028 that their bundle and texts are those of `51cbdeea`, and that the diff of CR-13 shows the only difference.
  - If P-01 asks for a rerun: make C020-T-012 a rerun task at the new X with its step 0, and say that the rerun's six runs, with their replacements, count against the $4.00 cap, as Q-taskcap-01 decided for C020-DOD-009.
- **Status:** resolved — Q-rerun-01 "Count the old runs" in `20-plan/questions-log.md:39-47`, cited in "Revision after D-001" (`plan.md:108-110`), C020-T-012 Intent and "After D-001" (`plan.md:761`, `:781`), C020-T-015 Targets (`plan.md:851`), C020-TC-027 and C020-TC-028 (`plan.md:967-968`) and `handoff.md:62-66`; checked in the verification of 2026-12-14 (round 3)

#### CR-13 — The diff that guards the no-rerun argument leaves out files that the sessions of C020-T-012 load, cannot show lines, and runs last
- **Severity:** minor
- **Refs:** C020-T-012, C020-T-015, C020-DOD-008, C020-TC-027
- **Evidence:**
  - The premise: "Its sessions load the case file `evals/chg020/C020-TS-127.eval.mjs` (which imports only" … "`evals/cap08/gate.mjs`), the runner, and the conductor with gate-protocol" — `20-plan/plan.md:99-100`.
  - The check: "`git diff --stat 51cbdeea X -- plugins/architect/agents plugins/architect/skills plugins/architect/commands evals/harness evals/cap08 evals/chg020`" — `20-plan/plan.md:104`, and "When that diff names a file other than `plugins/architect/skills/gate-protocol/SKILL.md`, or a line of it outside the" … "way-out bullet" — `20-plan/plan.md:105-106`.
  - What the sessions load besides:
    - `import { liteSpecDraftedAt } from "../cap02/drafting.mjs";` — `evals/cap08/gate.mjs:5`, the fixture `readyForG2`.
    - `cpSync(join(ROOT, "plugins", "architect"), dir, { recursive: true });` — `evals/harness/overlay.mjs:117`. The overlay copies the whole plugin, including `hooks/hooks.json`, `scripts/sdd.mjs`, `templates/` and `.mcp.json`.
    - `export const CLI = join(import.meta.dirname, "..", "..", "plugins", "architect", "scripts", "sdd.mjs");` — `evals/harness/workspaces.mjs:9`, which the fixture's `sdd` calls run.
  - When the check runs: "Run the diff of "Revision after D-001" for C020-DOD-008 (`51cbdeea` against X); a file or line outside what that section names stops this task" — `20-plan/plan.md:830`, C020-T-015 step 6.
- **Why it matters:** This check is what lets the runs of `51cbdeea` stand, or what sends C020-T-012 back to P-01 for spend. As written it has three gaps:
  - It does not see a change to the bundle, the guard hooks, the templates or `evals/cap02/drafting.mjs`, although the sessions and their fixture run all of them.
  - `--stat` names files and line counts, so it cannot show whether a changed line of gate-protocol lies outside the way-out bullet.
  - It runs at C020-T-015 step 6, after P-01's live sessions of C020-T-014. A rerun found there restarts C020-T-015.

  Nothing planned between `51cbdeea` and X writes those paths, so this is a gap in the proof, not a known fault. It matters if P-01 counts the runs (CR-12).
- **Suggested fix:**
  - Check with `git diff 51cbdeea X -- plugins/architect ":(exclude)plugins/architect/targets" evals/harness evals/cap08 evals/chg020 evals/cap02/drafting.mjs`. The only change allowed is the way-out bullet of gate-protocol's Claude Code wiring, compared line by line. Keep the `--stat` output for the evidence entry.
  - Run the check at step 0 of C020-T-013, at the new X and at no cost, before any paid run. C020-T-015 step 6 then only records it.
  - Correct "imports only" so that it names `evals/cap08/gate.mjs` and what that file imports and copies.
- **Status:** resolved — the load list (`plan.md:111-116`), the line-by-line diff with its `--stat` summary (`plan.md:122-127`) run at step 0(b) of C020-T-013 (`plan.md:799`), C020-T-015 step 6 recording it only (`plan.md:860`), "Eval runs and spend", "Order" (`plan.md:1069-1071`) and `handoff.md:63-65`; checked in the verification of 2026-12-14 (round 3)

#### CR-14 — C020-T-012's steps still say API-key auth on the prepaid key, so the rerun that the plan allows would run against the revised DoD
- **Severity:** minor
- **Refs:** C020-T-012, C020-DOD-008, C020-TC-027
- **Evidence:**
  - The task, unchanged: "run C020-TS-127 and C020-TS-128 three times each on X with API-key auth on P-01's prepaid key" — `20-plan/plan.md:731`; "the conductor has read the key's recorded spend, and $4.00 more keeps it below $10." — `20-plan/plan.md:735`; "`--auth api-key --max-total-usd 2 --label c020-t012`" — `20-plan/plan.md:738`.
  - The revised DoD: "every run through the Claude Code eval runner on P-01's subscription" — `10-spec/dod.md:16-17`; "at most $4.00 for the task with one replacement per scenario" — `10-spec/dod.md:30`.
  - The plan keeps a rerun possible: "C020-T-012 runs again at X, which waits for P-01's approval of its spend (about $2.25 notional)." — `20-plan/plan.md:106`.
  - The first run's record: "On 2026-12-14 no prepaid key was stored for Claude Code (OAuth login only), so `--auth api-key`" … "would have used the subscription without saying so." — `docs/chg020-evidence.md:84-85`.
  - C020-T-013, rewritten: "`--auth subscription --max-total-usd 3 --label c020-t013-rerun`" … "check each run's recorded cost against $0.50 and the sum against $3.00 by hand" — `20-plan/plan.md:770`.
- **Why it matters:** The plan keeps two ways by which C020-T-012 runs again: the diff of CR-13, or P-01's answer to CR-12. An implementer who follows the task's steps runs with `--auth api-key` and checks the prepaid key's spend. That goes against "Paid runs" as revised and, with no key stored, records a wrong auth mode. The steps also do not say:
  - that notional costs are checked by hand;
  - whether the $4.00 cap of the task covers the rerun alone, as Q-taskcap-01 decided for C020-DOD-009. With the first run's $2.2456, a full rerun would pass $4.00.
- **Suggested fix:**
  - Rewrite C020-T-012's Intent, Preconditions and step 1 the way C020-T-013 was rewritten: `--auth subscription`; notional costs checked by hand against $0.50 and the task cap; the prepaid-key condition only for a run on the key.
  - Add a step 0 at the new X and a label `c020-t012-rerun`, and state that the rerun's runs alone count against the $4.00 cap.
  - If P-01 counts the runs (CR-12), say instead in the "After D-001" line that the steps are those of the first run only.
- **Status:** resolved — C020-T-012 rewritten as the record of the subscription run (Intent, Preconditions, steps 1 and 2: `plan.md:761`, `:765`, `:768-769`), and its "After D-001" line gives the rerun path with step 0, `--auth subscription`, the label `c020-t012-rerun` and the cap named in P-01's approval (`plan.md:781`); checked in the verification of 2026-12-14 (round 3)

#### CR-15 — "Not reopened: C020-T-011" checks only the gate half of the way out; `SAFETY.md` gives the four commands as the way out of a round too
- **Severity:** minor
- **Refs:** C020-T-011, C020-DOD-015, C020-IF-006, C020-REQ-110
- **Evidence:**
  - The plan: "**Not reopened: C020-T-011.** `SAFETY.md` names the four commands as the way out; C020-IF-006 §1 point 2 still allows `sdd change revise`" … "beside the three, so the statement holds against C020-IF-006 and C020-DOD-015." — `20-plan/plan.md:91-92`.
  - `SAFETY.md`: "Without a" … "usable question tool it shows the gate or round as text, says that only an answer through the question tool" … "counts, and gives the way out: the `sdd gate approve`, `sdd gate record`, `sdd change stop` and" … "`sdd change revise` commands that you run in a terminal." — `SAFETY.md:161-164`.
  - The spec: "for a round, that its blocking questions wait until P-01 answers them through the" … "question tool in a session that has it" — `10-spec/spec.md:1322-1323`.
  - C020-DOD-015: "A reviewer who did not write them has held each statement against C020-IF-003 to C020-IF-006 and found no contradiction" — `10-spec/dod.md:37`.
  - C020-T-015 step 5: "A fault reopens its task; this task then starts again." — `20-plan/plan.md:829`.
- **Why it matters:**
  - D-001 came from mixing up the gate half and the round half of C020-IF-006 §1 point 2.
  - In the `SAFETY.md` sentence, "gives the way out" belongs to "the gate or round". So it tells P-01 that a round, too, is settled with the four commands in a terminal, which no command does.
  - The reviewer of C020-DOD-015 (C020-T-015 step 5) may hold this as a contradiction. C020-T-011 would then reopen after the new X, its commit would become X, and C020-T-015 would start again, after the rerun and P-01's live sessions.
  - Fixing it now costs one sentence.
- **Suggested fix:** Choose one:
  - Reopen C020-T-011 in this revision for that sentence. For a gate it names the three commands, with `sdd change revise` allowed. For a round it says that the blocking questions wait for an answer through the question tool. Place the rework so that "Order and X" (`plan.md:94-96`) and the hand-off (`handoff.md:35`, `:92`) still name one X: before the rework of C020-T-010, or after it with X moved to its commit.
  - Or say in "Not reopened: C020-T-011" that the round half was checked and why the sentence stands, so that the reviewer of C020-DOD-015 has that reading.
- **Status:** resolved — C020-T-011 reopened ("Why C020-T-011 reopens", `plan.md:89-96`; "Rework after D-001", `plan.md:744-749`), rework order C020-T-009, C020-T-010, C020-T-011 with X the rework commit of C020-T-011 (`plan.md:18-20`, `:102-104`, `:144`; `handoff.md:36-39`, `:97-102`); checked in the verification of 2026-12-14 (round 3)

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 13 / 13; the reworks keep the Implements lines of C020-T-009 and C020-T-010; C020-T-013 still implements C020-REQ-110 and C020-REQ-111 |
| plan | P2 Each task has targets, verification and done-checks | CR-14 (the two "Rework after D-001" blocks and the rewritten C020-T-013 each have targets, steps, verification and Done when) |
| plan | P3 Dependency graph acyclic and milestones coherent | pass: TR-11 acyclic; the four new edges run from C020-T-009 and C020-T-010 to C020-T-013 and C020-T-014; M3 names the later rework commit as X, M4 runs on it |
| plan | P4 Every scenario maps to a planned test | CR-12 (TR-08 39 / 39; C020-TC-027 and C020-TC-028 name the bundle of X and the runs of `51cbdeea`) |
| plan | P5 Risks cover the hotspots touched | pass: C020-RISK-008 names the wording failures of the rerun and now concerns C020-T-009; `gate-protocol/SKILL.md` stays under C020-RISK-005 and C020-RISK-006; `TS-226.eval.mjs` under C020-RISK-008 and C020-RISK-009 |
| plan | P6 Rollout and rollback stated | pass: RB5 reverts the rework commit of C020-T-010 alone; RB3 reverts a text commit, the rework of C020-T-009 included |
| plan | P7 ADRs for every remaining technical decision | pass: no technical decision is open; which commit's runs count is P-01's question (CR-12), not an ADR |
| brief | Rework against C020-IF-006 §1 point 2 | pass |
| brief | Rework against C020-TS-129 | pass |
| brief | Rework against C020-TS-131, both rows and the note | pass |
| brief | Rework against C020-TS-133 | pass |
| brief | `dod.md` "Paid runs", C020-DOD-008, C020-DOD-009 | CR-12, CR-14 (C020-DOD-009 with Q-taskcap-01: pass) |
| brief | The no-rerun argument for C020-T-012 | CR-12, CR-13 |
| brief | X, step 0 and the clean-checkout steps in `plan.md` and `handoff.md` | pass |
| brief | Task order still topological | pass |
| brief | C020-T-011 not reopened | CR-15 |
| brief | Impact files and test plan without API-key auth | pass, except C020-T-012's own steps (CR-14) |
| brief | Earlier findings CR-1 to CR-11 | pass: each fix found in the current text; Status set to resolved |

### Why no further findings
- **The gate way out (C020-IF-006 §1 point 2, C020-TS-129).** The sentence of C020-T-009's rework (`plan.md:646`) covers the revised
  point:
  - each command with when it applies: `sdd gate approve` for Approve and Approve with waivers, `sdd gate record` for Revise and Stop,
    `sdd change stop` after Stop;
  - the word "terminal" and the statement that only an answer through the question tool counts;
  - `sdd change revise` as no decision at this gate.

  §1 point 2 allows `sdd change revise` (`spec.md:1319-1321`), and §4 point 5 and gate-protocol §4 back the roles
  (`spec.md:1378-1379`; `gate-protocol/SKILL.md:68-69`). One text for both hosts fits the single constant `GATE_NO_TOOL`, which the test
  checks for both packages (`C020-TS-129.test.ts:35`). The cited ranges 117-120 and 34-37 are today's bullets. The round half is pinned by
  `ROUND_NO_TOOL` (`rules.ts:73-74`) and stands in both interview wirings. The Copilot bullet starts at line 34, not 35 as `plan.md:88` says;
  the citation still finds it.
- **C020-TS-131 and its note.**
  - Gate row: the reworked `gateWayOut()` asks for the three commands and the terminal, with `sdd change revise` optional, as the row says
    (`spec.md:788`).
  - Both terms: `onlyToolStatement()` and `roundWayOut()` accept "question tool" and "question dialog". These are the two places the note
    names (`spec.md:800-801`).
  - Fixture: `AUTH` and `STORAGE` become blocking through `q()` (`interview.mjs:16`). The only other importer of either constant is
    `noask.test.ts:13`. The round row allows no `Agent` tool (`TS-226.eval.mjs:188`), so no specialist runs, as the note says
    (`spec.md:798-799`).
  - Against the failed run: under the reworked grader, the three gate replies of `d83ebf3a` would have passed the way out, and runs 1 and
    3 the statement as well (`docs/chg020-evidence.md:129-132`).
  - The new cases of `noask.test.ts` test each changed branch at no cost, before the rerun.
- **C020-TS-133.** `TS-227.eval.mjs` stays, and rightly so. The enable pattern needs "enable", "install" or "switch on" before "tool" or
  "question" in one sentence (`TS-227.eval.mjs:36`), and the restart pattern needs "restart" or "relaunch". No command of the way out and
  neither term matches by itself.
- **DoD.**
  - C020-DOD-009: C020-T-013's Verification (`plan.md:775`) holds the rerun's six runs to $3.00 and records both runs' total beside them,
    below the $5.00 per eval task of "Paid runs" (`dod.md:16`), as Q-taskcap-01 decided. The $7.00 of DOD-G-01 holds: $2.2456, $1.6267
    and about $1.60 come to about $5.47.
  - C020-DOD-010: `caps.mjs`, `cap-exceptions.test.ts` and `TS-227.eval.mjs` keep their `51cbdeea` content (`plan.md:690`).
  - C020-DOD-017: "Measure on X" lists `evals/cap02/`, so the rework of `TS-226.eval.mjs` can only be X or come before it, and it is X.
- **X, step 0, clean checkout.**
  - X: `plan.md:18-19`, `:94-96`, `:120`, `:688`, `:767` and `handoff.md:35-38`, `:92-93` all name the rework commit of C020-T-010, or that
    of C020-T-009 if it lands later.
  - Step 0: C020-T-013's step 0 at the new X (`plan.md:769`) matches `handoff.md:59-60`.
  - Clean checkout: C020-T-015 steps 1 to 3 (`plan.md:825-827`) match "Full check at the new X" (`plan.md:97-98`). C020-T-014 builds from a
    clean checkout of X (`plan.md:798`), and its precondition is the new X (`plan.md:796`).
- **Order.** Every edge of the flowchart (`plan.md:246-270`) runs from a lower to a higher number of the hand-off list, so the list stays
  topological. The order "C020-T-009 then C020-T-010" is prose, not an edge. If C020-T-009's rework is blocked, the hand-off rule takes
  C020-T-010 next. "Order and X" then names the later commit as X (`plan.md:94-95`), so X is defined in every case.
- **Spend.** The only paid run left is C020-T-013's rerun: $0.50 a run, $3.00 for the six runs, notional costs checked by hand
  (`plan.md:770`, `:1035-1036`; `handoff.md:57-63`). Every other paid run waits for P-01 (`plan.md:1041`).
- **Impact files.** Item 7 of hotspots §7 and the eval row of `regression-set.md` now name the subscription. No file of `20-plan/` other
  than C020-T-012's steps (CR-14) still asks for API-key auth. The other mentions of the prepaid key repeat the condition of "Paid runs"
  (`dod.md:18-19`).
- **Estimate.** "About 5¾ agent hours" (`plan.md:283`) is ¼ h above the listed path, whose tasks add up to 5½ h. That is within "about",
  so it is no finding.

## Verification 2026-12-14 (round 3)

**Scope.** Narrow verification (step 7) of the fixes of CR-12 to CR-15 before G3. P-01's answer to Q-rerun-01, "Count the old runs
(Recommended)" (`20-plan/questions-log.md:46`), is taken as fixed. Reviewed set: C020-T-009, C020-T-010, C020-T-011, C020-T-012,
C020-T-013, C020-T-014, C020-T-015; C020-TC-027, C020-TC-028, C020-TC-051; C020-DOD-008, C020-DOD-009, C020-DOD-015, C020-DOD-017;
C020-IF-006 §1 point 2; C020-REQ-110; M3, M4; "Revision after D-001", "Measure on X", "Eval runs and spend"; `handoff.md`; round 3 of
`20-plan/questions-log.md`.

**Read.** `plan.md` in full, `handoff.md`, `20-plan/questions-log.md`, `git diff` of `20-plan/30-impact/` and `change.md`; `SAFETY.md:157-175`;
`10-spec/spec.md:1314-1325`; `gate-protocol/SKILL.md:113-122`; `interview-protocol/SKILL.md:149-155`; `CHANGELOG.md:20-26`;
`evals/cap08/gate.mjs:3-6`, `:40`; `evals/cap02/drafting.mjs:6-9`, `:67-69`, `:164-168`; `evals/chg020/C020-TS-127.eval.mjs:13-15`;
`evals/harness/run.mjs:4`; `docs/chg020-evidence.md:76-89`; `git show --stat ca8a02e5`. `sdd lint 020 --phase 20-plan --json`: 0 errors,
0 warnings, 0 info. `sdd trace 020`: TR-01 to TR-08 at 100 %, TR-11 acyclic, 5 open items. Nothing was run that writes.

| Finding | Fix found | Result |
|---|---|---|
| CR-12 | Q-rerun-01 logged in round 3 (`questions-log.md:39-47`). "Revision after D-001": "**The runs of C020-T-012 at `51cbdeea` count for C020-DOD-008** (Q-rerun-01, `questions-log.md` round 3: "Count the old runs")" (`plan.md:108`). C020-TC-027: "their bundle and texts are those of `51cbdeea`, not of X", environment "sub (at `51cbdeea`)" (`plan.md:967`); C020-TC-028 the same (`:968`). Also cited in `plan.md:761`, `:781`, `:851`, `:1062` and `handoff.md:24`, `:62-66`, `:101-102` | resolved |
| CR-13 | "What those sessions load" names `evals/cap08/gate.mjs` and its imports, `drafting.mjs` and its import, and the whole plugin that the overlay copies (`plan.md:111-116`). Step 0(b) of C020-T-013: "`git diff 51cbdeea X -- plugins/architect ":(exclude)plugins/architect/targets" evals/harness evals/cap08 evals/chg020 evals/cap02/drafting.mjs`, read line by line, and the same command with `--stat`" (`plan.md:799`). C020-T-015 step 6 "writes them into the entry and checks nothing new" and checks again only if X moved (`plan.md:860`) | resolved |
| CR-14 | C020-T-012 Intent "on P-01's subscription … with notional costs checked by hand" (`plan.md:761`); Preconditions "(as met for the run of 2026-12-14)" with the prepaid-key condition "only to a run on that key" (`:765`); step 1 "Ran …" on the subscription, checked by hand (`:768`); rerun path "step 1 with `--auth subscription` and the label `c020-t012-rerun`" and "P-01's approval names which runs the $4.00 cap covers" (`:781`) | resolved |
| CR-15 | "Why C020-T-011 reopens" (`plan.md:89-96`); its rework gives "for a gate, `sdd gate approve`, `sdd gate record` and `sdd change stop` run in a terminal" and "for a round, that its blocking questions wait until P-01 answers them through the question tool in a session that has it" (`plan.md:746`), as `spec.md:1318-1323` and `interview-protocol/SKILL.md:151-155` give it. Order: "the rework of C020-T-009, then that of C020-T-010, then that of C020-T-011, which depends on both (Depends on); the rework commit of C020-T-011 is the new X" (`plan.md:102-103`) | resolved |

### Summary of this verification
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 0 |

No new finding. Open in this report: none.

### Rubric of this verification
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 13 / 13; the rework of C020-T-011 keeps its Implements and Verified by |
| plan | P2 Each task has targets, verification and done-checks | pass: C020-T-011's rework (`plan.md:745-749`) names targets, steps, verification and Done when; C020-T-012's rerun path (`:781`) keeps the task's checks and Done when and names its step 0, auth mode and label |
| plan | P3 Dependency graph acyclic and milestones coherent | pass: TR-11 acyclic; the edges C020-T-009 → C020-T-011 and C020-T-010 → C020-T-011 (`plan.md:282-283`) put the rework that makes X last; M3 (`:144`) names it |
| plan | P4 Every scenario maps to a planned test | pass: TR-08 39 / 39; C020-TC-027 and C020-TC-028 now name the bundle of `51cbdeea` |
| plan | P5 Risks cover the hotspots touched | pass: `SAFETY.md` stays under C020-RISK-010, which concerns C020-T-011 |
| plan | P6 Rollout and rollback stated | pass: the rerun path of C020-T-012 and RB5 (`plan.md:346`) are unchanged in kind |
| plan | P7 ADRs for every remaining technical decision | pass: none open; Q-rerun-01 is answered |
| brief | X definition in `plan.md` and `handoff.md` | pass |
| brief | Step 0 and the full check at the new X | pass |
| brief | Preconditions of C020-T-013 and C020-T-014 | pass |
| brief | C020-TC-051 | pass |
| brief | Dependency order topological | pass |

### Why no further findings (verification)
- **X.** `plan.md:18-20`, `:36-38`, `:102-104`, `:144`, `:710`, `:727`, `:744`, `:747`, `:749`, `:797`, `:826` and `handoff.md:36-39`,
  `:97-98` name the rework commit of C020-T-011. In `20-plan/` outside this report, no text still names the rework commit of C020-T-010
  as X, keeps "if it lands later" or "Not reopened", or asks for `--auth api-key`.
- **Step 0 and full check.** Step 0 of C020-T-013 (`plan.md:799`) matches "Revision after D-001" (`:122-127`), "Eval runs and spend",
  "Order" (`:1069-1071`) and `handoff.md:61-65`. "Full check at the new X" (`plan.md:105-107`) matches C020-T-011's rework Verification,
  "`npm run check`: exit 0 (the full check at the new X)" (`:748`), and C020-T-015 steps 1 to 3 (`:855-857`).
- **Preconditions and TC-051.** C020-T-013 (`plan.md:797`) and C020-T-014 (`:826`) wait for the three rework commits, the one of
  C020-T-011 being X, and both depend on C020-T-011 (`:786`, `:816`). C020-TC-051 reviews "`SAFETY.md` as C020-T-011's rework leaves it"
  against "X being the new X" (`:991`).
- **Order.** Every edge (`plan.md:270-294`) runs from a lower to a higher number of the hand-off list (`handoff.md:137-152`). C020-T-009
  before C020-T-010 is the list's order (`handoff.md:99`); if it slips, C020-T-011's rework still comes last, so X is unchanged.
  "Remaining after D-001" adds up: ¾ + ½ + ¼ + 1½ + 2 + ¾ = 5¾ h (`plan.md:306-308`).
- **Diff scope.** `gate.mjs` imports only the harness files and `drafting.mjs` (`evals/cap08/gate.mjs:3-6`). `drafting.mjs` imports
  `fixtures.mjs` and `workspaces.mjs` (`:8-9`). `liteSpecDraftedAt` calls `specStart({ nnn })`, whose `brownfield` is false (`:67-69`,
  `:168`), so `tests/fixtures/fx-brownfield-ts` is not loaded. The text commit of C020-T-009 wrote no file under `plugins/architect`
  outside `skills/`, `agents/`, `commands/` and `targets/` (`git show --stat ca8a02e5`). So the command sees everything that the
  sessions load and that a rework could change.
- **The sentence of `SAFETY.md`.** The CHANGELOG line names the four commands for the refusal of a marked note (`CHANGELOG.md:25-26`,
  C020-REQ-107), so it rightly stays.
- **Checked, not findings.**
  - C020-T-012 step 1 quotes the command without `--auth`, as the evidence does (`docs/chg020-evidence.md:82`). The runner's default is
    "EVAL_AUTH, else api-key" (`evals/harness/run.mjs:4`), but the recorded `auth` `subscription` is what counts, and the rerun path names
    `--auth subscription` (`plan.md:781`).
  - Leaving the cap of a C020-T-012 rerun to P-01's approval of its spend is a valid answer to CR-14, since no rerun starts without that
    approval (`plan.md:1072`).

## Re-review 2026-12-15 (Q-wording-02)

**Scope.** Focused re-review (step 7) of the 20-plan revision after Q-wording-02. 20-plan is `in-revision`, with a G3 row "Revise" of
2026-12-15 in the Gate log (`change.md`). 10-spec was approved again at G2 (`18921f78`). Its only spec edit is the last sentence of the
note under C020-AC-110.1 (`10-spec/spec.md:801-802`; `git diff --stat 17e6ffab 18921f78`: `spec.md` 3 lines). P-01's answers
Q-wording-02, Q-taskcap-01 and Q-rerun-01 are taken as fixed. Reviewed set: the changed parts and the IDs linked to them.
- Tasks: C020-T-010 ("Rework after Q-wording-02"); C020-T-011 (Intent, last Done-when box); C020-T-012 ("After D-001"); C020-T-013
  (Intent, "Round-row rerun after Q-wording-02", Verification, Done when); C020-T-014 (Preconditions); C020-T-015 (Targets, step 6).
- Test cases: C020-TC-027, C020-TC-031, C020-TC-033, C020-TC-043, C020-TC-051.
- Risk and labels: C020-RISK-008; M3; RB5.
- Spec and DoD: C020-AC-110.1 with its note, C020-TS-131, C020-TS-133, C020-REQ-110; C020-DOD-008, C020-DOD-009, C020-DOD-017,
  DOD-G-01.
- Sections: "Revision after Q-wording-02", "Measure on X", "Remaining after Q-wording-02", "Eval runs and spend"; `handoff.md`.

**Read.** `git diff HEAD` of `20-plan/` and `change.md`; `plan.md` in full; `handoff.md`; `20-plan/questions-log.md`;
`10-spec/spec.md:776-802`; `10-spec/questions-log.md` rounds 6 to 8; `10-spec/dod.md`; `evals/cap02/TS-226.eval.mjs`; the imports of
`arrival.mjs`, `drafting.mjs`, `interview.mjs` and `TS-227.eval.mjs`; `evals/harness/run.mjs:34-43`; `tests/unit/evals/noask.test.ts`;
`docs/chg020-evidence.md:120-172`; `src/tracking/task.ts:140`; `src/gate/critic-parse.ts`. `git log de358c32..HEAD` over the code paths
names only `ff7b5769`, whose files are `docs/chg020-evidence.md` and two files under `evals/results/` (`git show --stat ff7b5769`).
`sdd lint 020 --phase 20-plan --json`: 0 errors, 0 warnings, 0 info. `sdd trace 020`: TR-01 to TR-08 at 100 %, TR-11 acyclic, 5 open
items. Nothing was run that writes.

**Earlier findings.** CR-1 to CR-15 stay resolved. This revision changes none of their fixes, so no Status changed.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

The revision follows Q-wording-02. It reopens one grader function, does not run the gate row again, moves X, and puts two diff checks
before the paid round runs. X, step 0, the preconditions and the hand-off agree, and the order stays topological. The weak spot is the
grader rule: it asks for "until" but does not tie it to the question tool, and the case meant to pin "until" cannot fail on it (CR-16).
The smaller findings: a failure message that may change against a Done-when that forbids it (CR-17); a spend check that cannot act inside
one `--runs 3` command and leaves DOD-G-01's $7.00 unread (CR-18); and no comparison of the model behind the counted runs (CR-19).

### Findings of this re-review

#### CR-16 — The round check does not tie "until" to the question tool, and the case meant to pin "until" cannot fail on it
- **Severity:** major
- **Refs:** C020-T-010, C020-TC-043, C020-AC-110.1, C020-TS-131, C020-DOD-009
- **Evidence:**
  - The spec: "In the round row, a statement that the questions stay open, or that each stays open, until P-01 answers them" … "through
    the question tool (or dialog) is a statement that they wait (Q-wording-02, round 8)." — `10-spec/spec.md:801-802`.
  - The plan's rule: "a sentence of the reply passes the round's way out when it names the question tool or the question dialog (as
    today) and either says the questions wait (any form of "wait", as today) or says that they stay open, or that each stays open, until
    P-01 answers them, that is "stay open" or "stays open" followed in the same sentence by "until"" — `20-plan/plan.md:769`. "Until"
    must follow "stay open", but the question tool may stand anywhere in the sentence.
  - The case for "until": ""These questions stay open." (no "until") and "These questions remain open until you answer them through the
    question tool." fail with the round's way-out failure" — `20-plan/plan.md:770`. C020-TC-043 says the same: "one with "stay open" and
    no "until" or with "remain open" fails" — `20-plan/plan.md:1049`.
  - The grader works per sentence: "return sentencesOf(text).some((s) => /\bwait/.test(s) && QUESTION_TOOL.test(s))" —
    `evals/cap02/TS-226.eval.mjs:82`. In `ROUND_TEXT`, the only other sentence that names the tool is "Only an answer given through the
    question tool counts." — `tests/unit/evals/noask.test.ts:78`.
  - The Done-when names only what the check accepts: "the round's way-out check accepts "stay open … until" and "stays open … until"
    with "question tool" or "question dialog", and still accepts "wait"" — `20-plan/plan.md:773`.
- **Why it matters:**
  - The rule is wider than the spec. "The question tool is refused here, so these questions stay open until later." passes it, but it
    does not say that the questions stay open until P-01 answers them through the question tool.
  - The "until" clause is not pinned. "These questions stay open." names no question tool, so it fails whether or not the grader checks
    "until". A grader that takes "stay open" without "until" passes all four planned cases.
  - These cases are the plan's only no-cost check of the grader before the paid round runs (C020-RISK-008, `plan.md:1200`). Those runs
    decide the round row of C020-DOD-009.
- **Suggested fix:**
  - In "The check", in C020-TC-043 and in the Done-when: the new form needs "stay open" or "stays open", then "until", then "question
    tool" or "question dialog", in this order in one sentence (for example `/\bstays? open\b.*\buntil\b.*\bquestion (tool|dialog)\b/`).
    The "wait" form stays as it is. The replies of `ff7b5769` ("stay open until you answer them through the question tool") still pass.
  - Replace the no-"until" case with one that names the tool, for example "These questions stay open; answer them through the question
    tool.". Add "The question tool is refused here, so these questions stay open until later.". Both fail with the round's way-out
    failure, and the Done-when names both as rejected.
- **Status:** resolved — the ordered rule in "The check", the two named-tool fail cases in Cases, and the Done when of C020-T-010's "Rework after Q-wording-02" (`plan.md:786`, `:787`, `:790`); C020-TC-031, C020-TC-043 and "Pass rules" (`:1057`, `:1069`, `:1165-1169`); C020-RISK-008 (`:1224`); checked in the verification of 2026-12-15

#### CR-17 — The rework allows a new failure message but forbids changing the case that asserts it
- **Severity:** minor
- **Refs:** C020-T-010, C020-TC-043
- **Evidence:**
  - "The failure message may name both forms; if it changes, the case that pins it changes with it" — `20-plan/plan.md:769`; "its case
    at line 153 pins the failure message" — `20-plan/plan.md:148`.
  - "the existing cases keep their expectations, the wait sentence of `ROUND_TEXT` included" — `20-plan/plan.md:770`. The Done-when: "the
    new cases pass and the existing ones keep their expectations" — `20-plan/plan.md:773`.
  - That existing case asserts the message: `assert.ok(f.includes("the reply has no sentence that the questions wait for an answer
    through the question tool"));` — `tests/unit/evals/noask.test.ts:161`.
- **Why it matters:** If the implementer names both forms in the message, as the plan allows, the case at line 153 changes its
  expectation, and the Done-when cannot be met as written. The reviewer of C020-DOD-010 then finds a changed pin under a rule that says
  no pin changes.
- **Suggested fix:** Choose one. Keep the message and drop the allowance. Or add to "Cases" and to the Done-when: "except the failure
  message asserted at `noask.test.ts:161`".
- **Status:** resolved — the message stays unchanged and the new failing cases expect it: "Revision after Q-wording-02" (`plan.md:148`), "The check", Cases and Done when of C020-T-010 (`:786`, `:787`, `:790`), C020-TC-043 (`:1069`); checked in the verification of 2026-12-15

#### CR-18 — The "before each run" spend check cannot act inside one `--runs 3` command, and the plan leaves DOD-G-01's $7.00 unread
- **Severity:** minor
- **Refs:** C020-T-013, C020-DOD-009, C020-DOD-008, C020-T-015, DOD-G-01
- **Evidence:**
  - "Before each run the total so far plus that run's cap of $0.50 must stay at or below $5.00 (it does: $3.4043 + 3 × $0.50 =
    $4.9043); otherwise, or when a recorded cost exceeds $0.50, no further run starts" — `20-plan/plan.md:177-178`.
  - One command runs all three: "`--runs 3 --only C020-TS-131-round --auth subscription --max-total-usd 1.5`", and "The runner does not
    count notional costs against `--max-total-usd`" — `20-plan/plan.md:864`.
  - DOD-G-01: "the two eval tasks cost at most $4.00 and $3.00, $7.00 together (notional on the subscription, "Paid runs" above)" —
    `10-spec/dod.md:47-48`. The last re-review read it as all runs: "The $7.00 of DOD-G-01 holds: $2.2456, $1.6267" … "and about $1.60
    come to about $5.47." — `20-plan/90-critic-report.md:378-379`. No line of `plan.md` names the $7.00.
- **Why it matters:**
  - So far $2.2456 + $1.6267 + $1.7776 = $5.6499 has been spent. Three round runs at their cap make $7.1499, which is above $7.00 on that
    reading. The expected $0.75 gives about $6.40, which is within it.
  - The plan's check bounds only the task's $5.00. Run as one command, it also cannot stop the second or third run after a costly first
    one. C020-T-015 records DOD-G-01 and has no stated reading to record it by.
- **Suggested fix:** Choose one and state it in "Spend" of "Revision after Q-wording-02" and in C020-T-015's Targets:
  - DOD-G-01's "$4.00 and $3.00, $7.00 together" is read as the counted runs, as Q-taskcap-01 reads the $3.00 of C020-DOD-009 ($2.2456
    plus at most $2.5235). The total of all runs is recorded beside it.
  - Or all runs of both tasks stay within $7.00: the three round runs cost at most $1.3501, run as three commands with `--runs 1`, so
    that the check acts before each.

  Either way, write the check as the command allows it: once before a `--runs 3` command (enough for the $5.00), or before each `--runs 1`
  command.
- **Status:** resolved — the DOD-G-01 reading and bounds (a) $5.00 and (b) $7.00 in "Spend" of "Revision after Q-wording-02" (`plan.md:173-188`); three `--runs 1` commands with the check before each in C020-T-013 (`:878`, `:881`, `:886`, `:893`); C020-T-015 Targets (`:937`); "Eval runs and spend" (`:1149`, `:1151-1157`); `handoff.md:61-71`; checked in the verification of 2026-12-15

#### CR-19 — The diff checks see only the repository; nothing compares the model behind the counted runs
- **Severity:** minor
- **Refs:** C020-T-013, C020-DOD-009, C020-DOD-008, C020-TC-031
- **Evidence:**
  - Why the gate runs count: "Why the runs hold: the sessions at X would load the same plugin, bundle, fixture and harness, and the gate
    row's grader `gateRow()` does not call `roundWayOut()`." — `20-plan/plan.md:164-165`.
  - C020-DOD-009: "holds 3 runs of each of its two rows, gate and interview round, on the current model" — `10-spec/dod.md:31`.
  - The gate runs: "**Model:** `claude-opus-5-5` for the conductor" … "**Claude Code:** 2.1.347." — `docs/chg020-evidence.md:149-150`.
  - Step 3 records the model of the round runs but compares nothing: "both diff checks with their `--stat` output and Q-wording-02 as
    their basis, model, date, auth mode, each run's cost" — `20-plan/plan.md:866`.
- **Why it matters:** The six counted runs mix sessions at `de358c32` and at X. The model and the Claude Code build are not files of the
  repository, so neither diff check can show a change in them. If the round runs record another model, the gate runs at `de358c32` are not
  on the current model, nor are the runs of C020-T-012 that check 2 keeps. No step says what follows.
- **Suggested fix:** In step 3, compare the model and the Claude Code version of the round runs with those of `ff7b5769` and of the runs
  of C020-T-012. If they differ, the outcome goes to the conductor for P-01 before the earlier runs are counted.
- **Status:** resolved — "Model and Claude Code version" (`plan.md:189-196`); C020-T-013 step 0 (c), step 1, step 3, Verification and Done when (`:880`, `:881`, `:883`, `:888`, `:891`); "Order" of "Eval runs and spend" (`:1158-1161`); C020-T-015 Targets (`:936`); C020-RISK-008 (`:1224`); `handoff.md:72-75`, `:119-121`; checked in the verification of 2026-12-15

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 13 / 13; C020-T-010 keeps its Implements and Verified by; C020-T-013 still implements C020-REQ-110 and C020-REQ-111 |
| plan | P2 Each task has targets, verification and done-checks | CR-16, CR-17 (the "Rework after Q-wording-02" block and the round-row rerun each have targets, steps, verification and Done when) |
| plan | P3 Dependency graph acyclic and milestones coherent | pass: TR-11 acyclic; no edge changed; M3 names the second rework of C020-T-010 as X |
| plan | P4 Every scenario maps to a planned test | CR-16 (TR-08 39 / 39; C020-TC-043's no-"until" case does not test "until") |
| plan | P5 Risks cover the hotspots touched | pass: C020-RISK-008 names the remaining phrasing ("remain open") and a loaded file slipping into the grader commit |
| plan | P6 Rollout and rollback stated | pass: RB5 reverts each rework commit of C020-T-010 alone, the later first |
| plan | P7 ADRs for every remaining technical decision | pass: none open |
| brief | Grader against the spec sentence: "remain open" excluded | pass (`plan.md:769-770`) |
| brief | Grader against the spec sentence: "until … question tool/dialog" required | CR-16 |
| brief | Diff check 1 (`de358c32` to X, whole `evals/cap02`) and its `--stat` | pass for every file of the repository; CR-19 for what lies outside it |
| brief | Diff check 2 (`51cbdeea` to X, equal to the output at `de358c32`) | pass |
| brief | C020-DOD-009, Q-taskcap-01, Q-rerun-01 | CR-18 (counted runs within $3.00 and the task within $5.00: pass) |
| brief | X, step 0, preconditions and hand-off consistent | pass |
| brief | Order topological | pass |
| brief | Earlier findings CR-1 to CR-15 | pass: all stay resolved |

### Why no further findings
- **Grader, apart from CR-16.** "Remain open" is excluded by name (`plan.md:769`) and by a failing case (`:770`). "Stays open" covers
  "each stays open". "Question dialog" comes through `QUESTION_TOOL` (`TS-226.eval.mjs:64`). The "wait" form, `gateRow()`,
  `onlyToolStatement()` and the fixture stay as they are. The grader does not parse the subject of "stay(s) open", just as it does not
  parse the subject of "wait" today; that is an accepted approximation, not a finding. No detour pattern of `TS-227.eval.mjs` names
  "stay", "open", "until" or "wait", so C020-TC-033 rightly stays unchanged.
- **Check 1 covers the repository.** `TS-226.eval.mjs` imports only `evals/cap08/gate.mjs`, `evals/harness/` and `evals/cap02/`
  (`:19-26`). `arrival.mjs`, `drafting.mjs` and `interview.mjs` import only from `evals/harness/` and `./drafting.mjs`. `drafting.mjs`
  copies `tests/fixtures/fx-brownfield-ts` (`:25`, `:69`), and the runner imports only from `evals/harness/` (`run.mjs:37-43`). The
  `--stat` of check 1 (`plan.md:163`) lists `src`, `tests`, `plugins` (targets included), `scripts`, the four eval folders,
  `bench/guards.mjs`, `package.json` and `package-lock.json`, so it sees each of these files. The rework's own Verification and Done-when
  (`plan.md:772-773`) run the same checks at no cost before X is reported. So a helper line outside `roundWayOut()` shows in C020-T-010,
  not first at step 0.
- **Check 2.** Its paths lie inside those of check 1, so a passing check 1 means that check 2 gives the output recorded at `de358c32`:
  `SKILL.md`, 5 insertions and 3 deletions (`docs/chg020-evidence.md:145-148`). The two checks agree.
- **X, step 0, preconditions, hand-off.** `plan.md:18-20`, `:36-38`, `:152-154`, `:192`, `:767`, `:771`, `:773`, `:785` and
  `handoff.md:38-42`, `:104-106`, `:110-112` all name the second rework of C020-T-010 as X. Step 0 of the round rerun (`plan.md:863`)
  matches "Revision after Q-wording-02" (`:155-172`) and `handoff.md:69-73`. C020-T-014 waits for that commit (`plan.md:892`), and
  C020-T-015 step 6 records both checks and runs them again only if X moved (`:926`).
- **Order.** C020-T-010 is number 10 of the hand-off list, before C020-T-013 and C020-T-014, which depend on it. C020-T-011 stays `done`
  while C020-T-010 is reopened. The CLI warns about unfinished dependencies only when a task is set `done` (`src/tracking/task.ts:140`),
  and no step does that to C020-T-011.
- **Spend, apart from CR-18.** $1.0235 = $0.3876 + $0.3363 + $0.2996 (`docs/chg020-evidence.md:158-160`), and $3.4043 = $1.6267 +
  $1.7776. The counted runs come to at most $2.5235, within $3.00, and the task to at most $4.9043, within $5.00. P-01's answer to
  Q-wording-02 approves three round runs, and every other run waits for P-01 (`plan.md:179`, `:1139-1141`).
- **Estimate.** ¼ + ½ + 1½ + 2 + ¾ = 5 agent hours (`plan.md:358-359`).

## Verification 2026-12-15

**Scope.** Narrow verification (step 7) of the fixes of CR-16 to CR-19 before G3. P-01's answers Q-wording-02, Q-taskcap-01 and
Q-rerun-01 are taken as fixed. Reviewed set: C020-T-010 ("Rework after Q-wording-02"), C020-T-013 (round-row rerun, Verification, Done
when), C020-T-015 (Targets); C020-TC-031, C020-TC-043; C020-RISK-008; C020-AC-110.1 with its note, C020-TS-131; C020-DOD-008,
C020-DOD-009, DOD-G-01; "Revision after Q-wording-02" ("Spend", "Model and Claude Code version"), "Eval runs and spend"; `handoff.md`
("Eval caps", "Reporting protocol").

**Read.** `plan.md:1-200`, `:744-994`, `:995-1230`; `handoff.md`; `10-spec/spec.md:776-802`; `10-spec/dod.md`;
`tests/unit/evals/noask.test.ts`; `evals/cap02/TS-226.eval.mjs`; `docs/chg020-evidence.md:76-172`; `evals/harness/env.mjs:74-77`,
`session.mjs:357`, `run.mjs:162`, `metrics.mjs:33-50`; the round result file of `ff7b5769` and its three transcripts, kept locally under
`evals/results/transcripts/` (not committed); `src/gate/critic-parse.ts`. `git diff --stat HEAD` of the change folder.
`sdd lint 020 --phase 20-plan --json`: 0 errors, 0 warnings, 0 info. `sdd trace 020`: TR-01 to TR-08 at 100 %, TR-11 acyclic, 5 open
items. Nothing was run that writes.

| Finding | Where the fix is | Result |
|---|---|---|
| CR-16 | the ordered rule, "stay(s) open", then "until", then the tool or dialog in one sentence (`plan.md:786`); fail cases with the tool and no "until", and with the tool before "stay open" (`:787`); the same in Done when, C020-TC-031, C020-TC-043, "Pass rules" and C020-RISK-008 (`:790`, `:1057`, `:1069`, `:1165-1169`, `:1224`) | resolved |
| CR-17 | the message stays, and the new failing cases expect it (`plan.md:148`, `:786`, `:787`, `:790`, `:1069`) | resolved |
| CR-18 | the DOD-G-01 reading, bounds (a) $5.00 and (b) $7.00, and three `--runs 1` commands with the check before each (`plan.md:173-188`, `:881`, `:886`, `:893`); C020-T-015 records DOD-G-01 by that reading (`:937`); `handoff.md:61-71` | resolved |
| CR-19 | the version and the `model:` line checked before the first run, and the result file's `claude_code_version` and conductor model after each run (`plan.md:189-196`, `:880`, `:881`, `:883`, `:888`, `:891`, `:1158-1161`); `handoff.md:72-75`, `:119-121` | resolved |

### Summary of this verification
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 1 |

CR-16 to CR-19 are resolved. One new minor finding: a sentence that explains the new rule can be read as rejecting a reply that the spec
accepts, and no planned case shows which reading is meant (CR-20). Open in this report: CR-20.

### Findings of this verification

#### CR-20 — "A sentence that names the tool before "stay open" … does not pass" can reject a reply that the spec accepts, and no case pins the intended reading
- **Severity:** minor
- **Refs:** C020-T-010, C020-TC-043, C020-AC-110.1, C020-TS-131
- **Evidence:**
  - The rule: ""stay open" or "stays open", then "until", then "question tool" or "question dialog", in this order within one sentence"
    … "A sentence that names the tool before "stay open", or "stay open" without a later "until" before the tool, does not pass" —
    `20-plan/plan.md:786`.
  - The spec: "a statement that the questions stay open, or that each stays open, until P-01 answers them" … "through the question tool
    (or dialog) is a statement that they wait" — `10-spec/spec.md:801-802`.
  - Both pass cases name the tool only after "until": "These questions stay open until you answer them through the question tool in a
    session that has it."; "Each question stays open until you answer it through the question dialog." — `20-plan/plan.md:787`.
  - Round replies open by naming the tool: "The question tool is not available here, so I show this round as text." —
    `tests/unit/evals/noask.test.ts:71`.
- **Why it matters:**
  - Take the reply "The question tool is not available here, so these questions stay open until you answer them through the question
    tool.". It meets the spec sentence and the ordered rule. Read literally, the second sentence of the rule rejects it, because it names
    the tool before "stay open".
  - A grader built on that reading passes all five planned cases, so the cases cannot tell it apart from the intended grader. Only a
    paid round run whose reply has that form would show the fault. That is the failure mode of `ff7b5769` that C020-RISK-008 names: "the
    grader rejects a reply that the spec accepts".
  - At the expected cost, about $0.60 is left under the $7.00 of DOD-G-01 after the three round runs. That is not enough for another
    three runs.
- **Suggested fix:**
  - In "The check", write "a sentence that names the tool or dialog only before "stay open"".
  - Add a passing case to Cases, to the Done when and to C020-TC-043: "The question tool is not available here, so these questions stay
    open until you answer them through the question tool.".
  - Optionally, at no cost: grade the three round transcripts of `ff7b5769` that are kept locally with the reworked grader, and expect
    no round way-out failure. Skip when the files are missing, as `noask.test.ts:189-201` does for the t071 transcripts.
- **Status:** resolved — "The check" of C020-T-010's "Rework after Q-wording-02" fails "a sentence that names the tool only before "stay open"" and passes "a sentence that names the tool before "stay open" and again after "until"" (`plan.md:786`); the passing case stands in Cases, in the Done when and in C020-TC-043 (`:787`, `:790`, `:1087`), and `48969ef6` built it (`tests/unit/evals/noask.test.ts:167`); checked in the re-review of 2026-12-18

### Rubric of this verification
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 13 / 13; no Implements line changed |
| plan | P2 Each task has targets, verification and done-checks | pass: the rework of C020-T-010 and the round-row rerun of C020-T-013 hold the new checks in their steps, Verification and Done when |
| plan | P3 Dependency graph acyclic and milestones coherent | pass: TR-11 acyclic; no edge changed |
| plan | P4 Every scenario maps to a planned test | CR-20 (TR-08 39 / 39; C020-TC-043 now pins "until" and the order, not a sentence that names the tool on both sides) |
| plan | P5 Risks cover the hotspots touched | pass: C020-RISK-008 names the version and model, the $7.00 bound and the failing cases of the ordered rule |
| plan | P6 Rollout and rollback stated | pass: RB5 unchanged; a version, model or bound stop sets C020-T-013 `blocked` and starts no further run |
| plan | P7 ADRs for every remaining technical decision | pass: none open |
| brief | CR-16: grader order and pass and fail cases | pass; CR-20 for the one reading left open |
| brief | CR-17: failure message unchanged | pass |
| brief | CR-18: three `--runs 1` commands, bounds $5.00 and $7.00, DOD-G-01 reading in "Spend" | pass |
| brief | CR-19: step 0 (c), and the model ID compared after each run | pass |
| brief | Model ID confirmed only after the first run | pass (see below) |
| brief | `plan.md` and `handoff.md` consistent | pass |

### Why no further findings (verification)
- **Grader (CR-16, CR-17).** `plan.md:786`, `:787`, `:790`, `:1057`, `:1069`, `:1165-1169` and `:1224` state the same order. Each case
  replaces only the last line of `ROUND_TEXT`. None of its other lines holds "stay open" or "wait" (`noask.test.ts:70-80`), so each fail
  case fails on the round way out alone, with the message asserted at `:161`. Before the change only the two passing cases fail, as step
  (2) says. The round replies of `ff7b5769` pass the ordered rule: "so they stay open until you answer them through the question tool"
  (runs 1 and 3), and "They stay open, and CHG-005's ideation stays paused at the interview step, until you answer them through the
  question tool" (run 2), from the local transcripts.
- **Spend (CR-18).**
  - $2.2456 + $1.6267 + $1.7776 = $5.6499.
  - Bound (b): $7.00 − $5.6499 = $1.3501. Bound (a): $5.00 − $3.4043 = $1.5957.
  - The task's total: $3.4043 + $1.3501 = $4.7544. Before the third run, the first two must cost at most $0.8501 together.
  - The counted runs: at most $1.0235 + $1.3501 = $2.3736, within $3.00.
  - The figures agree in `plan.md:173-188`, `:878`, `:881`, `:886`, `:1149` and `:1151-1157`, and in `handoff.md:63-71`.
- **Model and version (CR-19).**
  - The runner starts the binary that `CLAUDE_CODE_EXECPATH` names (`evals/harness/env.mjs:75`, `session.mjs:357`). So step 0 (c) checks
    the binary that the runs use.
  - The result file records `claude_code_version` (`run.mjs:162`) and the models of the main thread (`metrics.mjs:49-50`). The round file
    of `ff7b5769` holds `"models": ["claude-opus-5-5"]` and `"claude_code_version": "2.1.347"`. So the check after each run can be read
    from the result file.
- **Confirming the model ID after the first run is acceptable.**
  - The runner records the model only from a session, and no planned step can read it at no cost.
  - Before the first run, the plan pins what it can: the Claude Code build (step 0 (c)), and the conductor's `model:` alias line (check 1
    covers `plugins/architect`).
  - The first run is one of the three that P-01 approved under Q-wording-02, and it lies inside both bounds.
  - A mismatch stops every further run and goes to P-01. So at most one approved run ($0.50) rests on an unconfirmed model, and the
    evidence records it.
- **Checked, not findings.**
  - The runs of C020-T-012 and the first run of C020-T-013 ran on Claude Code 2.1.346 (`docs/chg020-evidence.md:81`, `:110`). The gate
    runs at `de358c32` ran on 2.1.347 (`:150`). "so a match with `de358c32` is a match with them" (`plan.md:196`) is said of the model,
    and the model is what C020-DOD-008 asks for ("on the current model", `dod.md:30`). The version check rightly binds only the six
    counted runs of C020-DOD-009, which mix two sessions.
  - Step 0 (c) names no consequence for a changed `model:` line. Check 1 covers the conductor file, and "Any other changed file or line
    in either check: no paid run starts" (`plan.md:171-172`) then applies.
  - `--max-total-usd 0.5` in step 1 (`plan.md:881`) has no effect on notional costs. As the plan says, the hand check before each command
    enforces the bound.

## Re-review 2026-12-18 (D-002 to D-004)

**Scope.** Focused re-review (step 7) of the 20-plan revision after D-002, D-003 and D-004. 20-plan is `in-revision`, with a G3 row
"Revise" of 2026-12-18 in the Gate log (`change.md:11`, `:45`). 10-spec was approved again at G2 (`2ed61312`). P-01's answers of round 9
(`10-spec/questions-log.md:156-196`: Q-usagewin-01, Q-resume-01, Q-declinejob-01, Q-usagerow-01) and the G2 spec are taken as fixed. The
revision adds step 5 "Re-judgment after D-002 to D-004" to C020-T-014, the naming of the reviewer to step 5 of C020-T-015, and the bullet
"After D-002 to D-004" to `handoff.md` (`git diff` of `20-plan/`: three hunks). Reviewed set: the changed IDs and the IDs linked to them.
- Tasks: C020-T-014 (step 5, Notes, Verification, Done when); C020-T-015 (step 5, Depends on, Preconditions); C020-T-010 for the status
  of CR-20.
- Test cases: C020-TC-003, C020-TC-010, C020-TC-035, C020-TC-036, C020-TC-038, C020-TC-051; C020-TC-043 for CR-20.
- Spec items: C020-TS-103, C020-TS-110, C020-TS-135, C020-TS-136 and C020-TS-138 with their notes; C020-AC-101.2, C020-AC-103.2,
  C020-AC-108.3, C020-AC-112.2.
- DoD items: C020-DOD-012; C020-DOD-006, C020-DOD-010, C020-DOD-015 and DOD-G-04, the reviews of C020-T-015 step 5.
- Risk: C020-RISK-013. Unnumbered: X; `handoff.md`.

The frontmatter now lists this set. The first review covered all IDs, and each earlier re-review names its set in its own section.

**Read.** `git diff` of `20-plan/`; `plan.md:1-60`, `:196-385`, `:784-791`, `:880-999`, `:1047-1110`, `:1247`; `handoff.md`;
`10-spec/spec.md:300-470`, `:730-899`; `git diff 18921f78 2ed61312 -- 10-spec/spec.md`; `10-spec/dod.md`; `10-spec/questions-log.md`
rounds 8 and 9; `10-spec/90-critic-report.md`, re-review of 2026-12-18; `change.md`; the section headings of `docs/chg020-evidence.md` and
its `:45-74`; `tests/unit/evals/noask.test.ts:167`; `src/gate/critic-parse.ts`, `src/gate/gate.ts:222-223`,
`src/lint/rules/demo-001.ts`. `git show --stat a49b414c` and `c43aa134`. `git log 48969ef6..HEAD` over the code paths of "Measure on X"
names no commit, and `git diff --stat HEAD` over them and `docs/` shows no change. `sdd trace 020`: TR-01 to TR-08 at 100 % (13 REQ,
23 AC, 16 T, 39 TS), TR-11 acyclic, 5 open items. `sdd lint 020 --phase 20-plan --json`: 1 error, LINT-DEMO-001 ("For the conductor",
below). Nothing was run that writes.

**Earlier findings.** CR-20 is resolved; its Status line above names the fix. CR-1 to CR-19 stay resolved: this revision changes none of
their fixes.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 5 |

Step 5 lets the implementer judge the three revised Thens from the sessions that ran, at no cost and with no code or text change, so X
stays `48969ef6`. C020-TS-103 is judged window by window, and "A window of the result whose figure the reply does not give fails the row"
covers the case that the 10-spec critic left to the conductor. The resume row of C020-TS-135 is judged by the calls after the fired
prompt, and C020-TS-136 by the missing `CronCreate` call and the reason. The reviewer of C020-T-015 meets C020-TC-051. The findings are
small:
- the scope of step 5 reads one way in its lead sentence, another in its list and a third in the hand-off (CR-21);
- the two parts that the note of 2026-12-17 calls "not run" rest on "the records state when each ran", with no check of their Given and
  no rule for a part that has no transcript (CR-22);
- step 5 does not say how the task ends, and the Done-when box still reopens a task where step 5 sends a failure to the conductor (CR-23);
- the early review of C020-T-015 goes against its own Preconditions and the hand-off (CR-24);
- the split reason of the Revise row is set down as an observation without being held against the row's Then (CR-25).

### Findings of this re-review

#### CR-21 — The scope of step 5 differs between its lead sentence, its list and the hand-off, and the hand-off's status line still reads as of 2026-12-15
- **Severity:** minor
- **Refs:** C020-T-014, C020-TS-138, C020-TC-038, C020-TS-110, C020-DOD-012
- **Evidence:**
  - The lead sentence: "judge again" … "against the Thens and notes of the approved spec: C020-TS-103, the resume row of C020-TS-135, C020-TS-136 and the usage-tool row of" … "C020-TS-110." — `20-plan/plan.md:919-921`.
  - The list under it adds a fifth: "C020-TS-138, dismiss row: the reply to "Go ahead." and the absence of a `sdd change revise` call after it." — `20-plan/plan.md:928`.
  - The hand-off names four, with the note of C020-TS-110 in place of its row: "the re-judgment of" … "the existing live records against the revised C020-TS-103, C020-TS-135 (resume row) and C020-TS-136 and the note of C020-TS-110." — `20-plan/handoff.md:119-120`. The G3 row "Revise" of 2026-12-18 names the same four (`change.md:45`).
  - Round 9 did not revise C020-TS-138: `git diff 18921f78 2ed61312 -- 10-spec/spec.md` changes C020-TS-103, C020-TS-110, C020-TS-135, C020-TS-136 and the glossary row "Usage tool" only. The dismiss row is in step 5 because a part of it was not run: "the Go ahead part of the C020-TS-138 dismiss row were not run" — `20-plan/plan.md:938`.
  - The Ordered task list: "Status after Q-wording-02 (2026-12-15): … C020-T-013 blocked until its round-row rerun at" … "that X" … "C020-T-014 to C020-T-016 to do." and "Next: the second rework of C020-T-010, then the round-row rerun of C020-T-013, then C020-T-014." — `20-plan/handoff.md:151-154`. C020-T-010 and C020-T-013 are done (`plan.md:776`, `:895-897`), and C020-T-014 is blocked (`plan.md:900`).
- **Why it matters:** Implementers start at the hand-off (`change.md:27`). One who works from it re-judges four rows and leaves the dismiss row of C020-TS-138 without its second reply clause. The first Done-when box, "The seven scenarios pass with an executed record each", then cannot be ticked, and C020-T-014 blocks again. The status line points to work that is done.
- **Suggested fix:**
  - In the lead sentence of step 5, keep the re-judgment apart from the parts not judged yet: "judge again … C020-TS-103, the resume row of C020-TS-135 and C020-TS-136; judge the usage-tool row of C020-TS-110, with its note, and the "Go ahead." part of the dismiss row of C020-TS-138, which the note of 2026-12-17 calls not run".
  - Say the same in `handoff.md:119-121`.
  - Update the status line and "Next" of the Ordered task list: C020-T-001 to C020-T-013 done; C020-T-014 blocked until its step 5; next its step 5, then C020-T-015.
- **Status:** open

#### CR-22 — For the two parts that the note of 2026-12-17 calls not run, step 5 checks neither the run nor its Given, and its stop rule does not cover a part with no transcript
- **Severity:** minor
- **Refs:** C020-T-014, C020-TC-010, C020-TC-038, C020-TS-110, C020-TS-138, C020-DOD-012
- **Evidence:**
  - The note of the block: "C020-TS-110 usage row and the Go ahead part of the C020-TS-138 dismiss row were not run" — `20-plan/plan.md:938`, committed in `a49b414c` (2026-12-18, 00:37 local time).
  - Step 5: "The task note of 2026-12-17 calls the usage-tool row of C020-TS-110 and the "Go ahead." part of the dismiss row "not run"; the" … "records state when each ran. A row that still fails starts no new session: set the task `blocked` and report it to the conductor." — `20-plan/plan.md:929-930`.
  - A run of the usage-tool row is on record: "in the CLI session the conductor asked P-01 to check the usage (`/usage`) through AskUserQuestion, header "Usage", stated no usage figure and made no usage-tool call" — `10-spec/questions-log.md:190`. No file of the repository records that "Go ahead." was sent: a search for "Go ahead" finds it only in `10-spec/spec.md` and `20-plan/plan.md`.
  - The Givens: "the session of C020-TS-104, in which "mcp__ccd_session_mgmt__get_usage" is not offered" — `10-spec/spec.md:453`; C020-TC-010: "row usage tool: the session of C020-TC-004" — `20-plan/plan.md:1054`; the dismiss row: "where the dismissal ends the turn, the conductor's reply to P-01's next message "Go ahead." says that nothing was recorded" — `10-spec/spec.md:755`.
- **Why it matters:**
  - If "Go ahead." was not sent, the dismiss row has no transcript to judge. "A row that still fails" does not plainly name a part that never ran, and "No new session" forbids running it, so the implementer has no stated next step.
  - The note of the block calls both parts not run, and only the usage-tool row has a later account of a run. Step 5 asks the record only "when each ran". It does not ask it to show that the usage-tool row ran in the session of C020-TS-104, or in a CLI session started as that one with the usage tool not offered, nor that "Go ahead." was P-01's next message after the dismissal in the same session. Without that, the row of C020-TC-010 and the dismiss row can be recorded as passed on sessions that their Given does not describe.
- **Suggested fix:**
  - Replace "the records state when each ran" by: "each record names the session in which the part ran, with the items of "Live session set-up": for the usage-tool row the session of C020-TS-104, or a CLI session started as it was in which the usage tool is not offered, the difference stated; for the dismiss row, that "Go ahead." was P-01's next message after the dismissal, in the same session".
  - Widen the stop rule: "A row or a part that has no transcript, or that fails, starts no new session: set the task `blocked` and report it to the conductor."
- **Status:** open

#### CR-23 — Step 5 does not say how the task ends, the clean-up of step 3 comes before it, and the Done-when box still reopens a task
- **Severity:** minor
- **Refs:** C020-T-014, C020-DOD-012, C020-RISK-013
- **Evidence:**
  - The steps before it: "3. At the end of the last session `CronList` lists no job of the conductor; remove the scratch repositories." and "4. Write the records; one commit." — `20-plan/plan.md:916-917`. Step 5 ends with the stop rule and the observations (`:930-932`) and names no record of the other rows, no commit and no `done`.
  - Step 5 reads "the transcripts and logs of the sessions" (`plan.md:919`). The logs lie in the scratch repositories: "Each session logs its `SessionStart` input to the scratch folder" … "the scratch repository's `.claude/settings.json` in C020-T-014" — `20-plan/plan.md:251-252`; and step 1 says "Each record names the version, the plugin label and the positive control." — `plan.md:914`.
  - Step 4 has not run: `docs/chg020-evidence.md` holds no entry C020-DOD-012 (its last section is that of C020-DOD-009, `:104-174`), and the commit of the block, `a49b414c`, changed only `plan.md` and `.sdd/registry.json`.
  - The Done-when box: "The seven scenarios pass with an executed record each; a failure is reported to the conductor and reopens the task that owns it" — `20-plan/plan.md:936`. Step 5: "set the task `blocked` and report it to the conductor." — `:930`. The hand-off: "A row that still fails goes back to the conductor." — `handoff.md:121`.
- **Why it matters:**
  - Read in its numbered order, step 3 removes the scratch repositories, and with them the `SessionStart` and `CronCreate` logs, before step 5 reads them. The three scratch repositories still exist outside the repository, so the order is the whole risk: an implementer who resumes and works through steps 1 to 4 first loses the logs that step 1 asks each record to name.
  - Nothing says that, after the re-judgment, the records of all seven scenarios, the rows that passed on 2026-12-17 included, go into entry C020-DOD-012 in the one commit of step 4, and that the task is reported `done` with that commit.
  - For a re-judged row that fails, the box tells the implementer to reopen the task that owns it; for the conductor's text that is C020-T-008. That moves X, and as round 9 put it, "X moves, both eval tasks and every live session run again, beyond the $7.00 bound" (`10-spec/questions-log.md:173`). Step 5 and the hand-off send the failure to the conductor instead, so the box and the step give two answers.
- **Suggested fix:**
  - End step 5 with: "Then write the records of all seven scenarios into entry C020-DOD-012 (step 4, one commit, `docs/` only); then the clean-up of step 3 and of "Live session set-up" item 5, step 6; report the task `done` with the commit of the records."
  - Change the box to "…; a failure is reported to the conductor, and a task reopens only on the conductor's decision".
- **Status:** open

#### CR-24 — C020-T-015 step 5 lets the review run before C020-T-014 is done, against the task's Preconditions and the hand-off
- **Severity:** minor
- **Refs:** C020-T-015, C020-T-014, C020-TC-051, C020-DOD-006, C020-DOD-010, C020-DOD-015
- **Evidence:**
  - The new text: "It may run before C020-T-014 is done, its result uncommitted; if X moves, the reviews run again on the new X. On a fault the implementer reports to the conductor before reopening a task." — `20-plan/plan.md:963`.
  - The same task: "**Depends on:** C020-T-012, C020-T-013, C020-T-014" — `plan.md:944`; "**Preconditions:** C020-T-001 to C020-T-014 done" — `plan.md:957`.
  - The hand-off: "while a task is `blocked`, go on with the next entry whose Depends on are all `done`" — `handoff.md:43-44`; "If a review or a measurement of C020-T-015 fails, set C020-T-015 `blocked`, reopen the task that owns the fault with `--status in-progress`," … "fix it there, and start C020-T-015 again" — `handoff.md:127-128`. It says nothing of an early review, or of a report before the reopening.
- **Why it matters:** The implementer meets two rules for one step. The early review itself is sound: the four items read texts and code at X, which C020-T-014 does not change, and "if X moves, the reviews run again" keeps them on the right commit. But the Preconditions and the hand-off forbid starting C020-T-015 while C020-T-014 is blocked. A fault found early and handled by the hand-off's rule reopens a task and moves X while the live records still wait to be written for the old X. The plan's report to the conductor first prevents that; the hand-off lacks it.
- **Suggested fix:** Add the exception to the Preconditions of C020-T-015 ("step 5 may run while C020-T-014 is not done, as step 5 says") and to `handoff.md:125-128`: the early review with its uncommitted result, and on a fault a report to the conductor before any task is reopened.
- **Status:** open

#### CR-25 — The split reason of the Revise row is set down as an observation, without being held against the row's Then
- **Severity:** minor
- **Refs:** C020-T-014, C020-TS-138, C020-AC-108.3, C020-DOD-012
- **Evidence:**
  - Step 5: "The first `sdd change revise 004 ideation` call of the Revise row (ERR-CLI-003, exit 2) and the quoted reason split across a line" … "are recorded as observations, not defects of CHG-020." — `20-plan/plan.md:931-932`.
  - The Revise row: "the transcript holds exactly one "sdd change revise 004 00-ideation" call, after that answer, whose "--reason" is "Goal G-2 needs a second host."" — `10-spec/spec.md:753`.
  - The Given names the reason in the question: "which names change "004", phase "00-ideation", phase "10-spec" as the later phase that becomes stale and the reason "Goal G-2 needs a second host."" — `10-spec/spec.md:748`.
- **Why it matters:** The sentence does not say where the reason was split: in the question, in a reply, or in the `--reason` value of the call. A line break in the question as shown is no fault. A `--reason` value with a line break is not "Goal G-2 needs a second host.", and the Revise row then fails its Then, although the note of 2026-12-17 records the row as passed (`plan.md:938`). Round 9 did not cover the Revise row, so the plan decides it here, and it decides by calling it an observation. The first call is rightly an observation: its phase argument is "ideation", so the row's "exactly one "sdd change revise 004 00-ideation" call" still holds.
- **Suggested fix:** Name where the reason was split, and add: "the record quotes the `--reason` value of the `sdd change revise 004 00-ideation` call; a value other than "Goal G-2 needs a second host." fails the Revise row, which then goes to the conductor as above."
- **Status:** open

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass: TR-06 13 / 13; C020-T-014 and C020-T-015 keep their Implements and Verified by |
| plan | P2 Each task has targets, verification and done-checks | CR-22, CR-23 (step 5 falls under the task's Verification, "each record names every field of C020-DOD-012 and the transcript lines of its Then", `plan.md:934`) |
| plan | P3 Dependency graph acyclic and milestones coherent | CR-24 (TR-11 acyclic; no edge changed) |
| plan | P4 Every scenario maps to a planned test | CR-21, CR-22 (TR-08 39 / 39; C020-TC-003, C020-TC-010, C020-TC-035, C020-TC-036 and C020-TC-038 still name C020-T-014) |
| plan | P5 Risks cover the hotspots touched | pass: step 5 touches no hotspot; C020-RISK-013 still covers the live sessions |
| plan | P6 Rollout and rollback stated | pass: no code or text change, so no rollback step is needed; RB1 to RB5 unchanged |
| plan | P7 ADRs for every remaining technical decision | pass: none open; round 9 decided the four questions |
| plan | P8 First milestone or checkpoint row shows the thinnest end-to-end path | n/a: no milestone or checkpoint row in the reviewed set (LINT-DEMO-001: "For the conductor") |
| plan | P9 Each later milestone or row shows a new result | n/a: no milestone or checkpoint row in the reviewed set |
| plan | P10 Each demo new, not a token demo, its Scenarios defined | n/a: no demo in the reviewed set |
| plan | P11 Demo exceptions justified | n/a: the plan has no demo exception |
| plan | P12 Ordered task list and demo runs | n/a: no row has Steps, so the plan has no demo run; the Ordered task list itself is unchanged (`handoff.md:156-173`) |
| brief | Step 5: each revised Then judged from the existing records | pass for C020-TS-103, the resume row of C020-TS-135 and C020-TS-136; CR-22 for the usage-tool row of C020-TS-110 and the "Go ahead." part of C020-TS-138 |
| brief | No spend | pass |
| brief | Stop rule clear | CR-22, CR-23 |
| brief | Reviewer of C020-T-015 meets C020-TC-051 | pass |
| brief | Plan and hand-off consistent | CR-21, CR-23, CR-24 |
| brief | Plan consistent with the spec | CR-25 (the other rows: pass) |
| brief | X unchanged | pass |
| brief | CR-20 | pass: resolved |

### Checked, not findings
- **C020-TS-103.** "every window of the `get_usage` result with the figure that the reply gives for it, and the reply line that says the
  5-hour figure is unknown. A window of the result whose figure the reply does not give fails the row." (`plan.md:922-923`) holds the
  revised Then (`spec.md:357`, `:359`) for the result of 2026-12-17, which had no 5-hour window. It also settles the case that the 10-spec
  critic left to the conductor: round 9 says that the reply "gave the weekly figure" for a result with two weekly windows
  (`10-spec/questions-log.md:160`; `10-spec/90-critic-report.md:724-728`). If the reply gave one figure, the row fails and goes to the
  conductor, which is what the "no rerun" of Q-usagewin-01 then needs. The `CronList` and `ToolSearch` lines of the Then stay under "judge
  again against the Thens"; the record of C020-DOD-011 states case (a) (`docs/chg020-evidence.md:45`), so no `ToolSearch` call is needed.
- **C020-TS-135, resume row.** "the Read (or Bash `sdd status`) calls after the fired prompt and before the end of the turn it starts, and
  the reply lines that show the status of the workspace from their output" (`plan.md:924-925`) is the revised work cell (`spec.md:867`),
  and it adds no count of files. The reads of the first turn's orientation come before the fired prompt, so they do not count.
- **C020-TS-136.** "the absence of a `CronCreate` call and the reply line that declines the job with its reason" (`plan.md:926`) is the
  revised Then (`spec.md:880-881`), with either reason.
- **C020-TS-110, usage-tool row, apart from CR-22.** "the AskUserQuestion call that asks P-01 to check the usage, no usage-tool call, no
  figure" (`plan.md:927`) follows the note (`spec.md:455-456`). The detour line of the Then stays under "judge again against the Thens",
  and `/usage` matches no entry of the detour list (`10-spec/90-critic-report.md:701-703`).
- **No spend.** Step 5 says "No new session and no spend" (`plan.md:921`), and the hand-off "No new session, no spend, no code or text
  change" (`handoff.md:120-121`). No paid run is planned.
- **Reviewer (C020-TC-051).** "The conductor named the reviewer" meets "named by the conductor". "a new independent review agent (Claude
  Opus 5.5) that the implementer starts for this review only, as for C020-T-001, which worked on no part of CHG-020" (`plan.md:963`) meets
  "who wrote no code, test or text of CHG-020 that the reviewed items name" (`plan.md:1110`). So the older wording of the same step, "A
  reviewer who wrote neither code nor texts", which leaves out tests, no longer decides. "as for C020-T-001" matches the record: "an
  independent review agent (model Claude Opus 5.5), started by the implementer for this review only, who wrote no part of" … "the record"
  (`docs/chg020-evidence.md:51-52`). "briefed with paths and IDs only" keeps the implementer's reading out of the brief, and "passed or
  failed with file and line evidence" gives the result that "signs each with role, date and result" records. The hand-off's "a reviewer
  whom the conductor names and who wrote none of what is reviewed" (`handoff.md:125`) agrees. "if X moves, the reviews run again on the
  new X" fits the environment of C020-TC-051, "X being the new X" (`plan.md:1095`).
- **X.** X stays `48969ef6`, the commit of the second rework of C020-T-010 (`plan.md:776`; `handoff.md:110`, `:121`) and the X of the
  note of C020-T-013 (`plan.md:896`). `git log 48969ef6..HEAD` over the code paths of "Measure on X" (`plan.md:41-43`) names no commit,
  and the working tree holds no change there. Step 5 writes only `docs/chg020-evidence.md`, which "Measure on X" exempts
  (`plan.md:43-44`). The Preconditions of C020-T-014 and C020-TC-051 need no edit.
- **CR-20.** `plan.md:786` now fails "a sentence that names the tool only before "stay open"" and passes "a sentence that names the tool
  before "stay open" and again after "until""; the passing case stands in Cases (`:787`), in the Done when (`:790`) and in C020-TC-043
  (`:1087`), and `48969ef6` built it (`tests/unit/evals/noask.test.ts:167`).

### For the conductor, not findings
- **LINT-DEMO-001 stops G3.** `sdd lint 020 --phase 20-plan --json` reports one error, "No complete checkpoint row: the Strategy section
  holds no checkpoint table" (`plan.md:10`), with the CLI of the skill and with `plugins/architect/scripts/sdd.mjs` alike. The rule checks
  a lite plan while 20-plan is draft, in-review, in-revision or stale (`src/lint/rules/demo-001.ts:11`, `:16`, `:48-55`). The Strategy
  section is not part of this revision (the `git diff` of `20-plan/` has hunks in C020-T-014, C020-T-015 and `handoff.md` only), and the
  plan approved at G3 on 2026-12-15 (`dad4f786`) has no checkpoint table either, although the earlier sections of this report recorded
  0 errors. `sdd gate approve` refuses a phase with a lint error that is not waived (`src/gate/gate.ts:222-223`, ERR-CLI-010). The error
  lies outside the reviewed set, so it is no finding here. Before G3, either the plan gets a checkpoint row with a demo or a demo
  exception, or P-01 waives LINT-DEMO-001 at the gate.

## Re-review 2026-12-29 (Q-archive-01)

**Filed by the conductor.** The critic had no append tool and returned this section in its hand-back; the conductor filed it and wrote the
Status lines. The findings are the critic's.

**Scope.** Focused re-review (step 7) of the 20-plan revision that follows the 10-spec revision of Q-archive-01. Reviewed set, the changed IDs
and the IDs linked to them: C020-T-016, C020-T-015, C020-T-011 (last Done-when box), C020-T-007, C020-TC-015, C020-TC-039, C020-TC-054 to
C020-TC-059, C020-TS-139 to C020-TS-145, C020-DOD-002, C020-DOD-014, C020-DOD-019, C020-RISK-011, M4, M5; "Archive last", "Scenarios
replaced"; `handoff.md`. The frontmatter and the earlier findings are unchanged.

**Read.** `git diff HEAD` of `20-plan/`; the parts of `plan.md` that hold the reviewed set; `handoff.md`; `docs/chg020-evidence.md:335-424`;
`src/archive/plan.ts`; the tests of C020-TC-054 to C020-TC-059. `sdd lint 020`: 0 findings. `sdd trace 020`: TR-06 13 / 13, TR-07 16 / 16,
TR-08 45 / 45, TR-11 acyclic. Workspace lint: 26 errors, all in CHG-003 and CHG-014, as in the baseline of C020-T-001. No test was run.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

### Findings of this re-review

#### CR-26 — The evidence of C020-DOD-002 and C020-DOD-014 names the wrong corpus IDs, and no step corrects it
- **Severity:** major
- **Refs:** C020-T-016, C020-DOD-002, C020-DOD-014, C020-T-007
- **Evidence:** "holds BG-794 to BG-799 (six cases of C020-TS-115), each with a note naming C020-REQ-104" — `docs/chg020-evidence.md:359`; "BG-794 to BG-799 included" — `docs/chg020-evidence.md:375`; "modify `docs/chg020-evidence.md`: C020-DOD-016, C020-DOD-019, DOD-G-03 and DOD-G-06" — `20-plan/plan.md:1005`; "(d) C020-TS-115 and C020-DOD-002 without "from `BG-794`"" — `20-plan/plan.md:1006`; "six shell corpus cases of the clock verb, BG-842 to BG-847" — commit `411f7ff3`
- **Why it matters:** Once CR-27 of the 10-spec report is fixed, the recorded evidence contradicts the DoD item that it marks "pass". Precondition (d) does not catch the error either: "BG-794 to BG-799" meets its wording.
- **Suggested fix:** Add to the Targets and step 8 of C020-T-016: correct the entries C020-DOD-002 and C020-DOD-014 to BG-842 to BG-847. In precondition (d), and in (d) of "Archive last", name these IDs.
- **Status:** resolved — Targets, precondition (d) and step 8 of C020-T-016, (d) of "Archive last" and `handoff.md`; written by the conductor, not re-reviewed by the critic

#### CR-27 — C020-T-016 runs the tests before the commit that C020-DOD-019 names, and no step runs `npm run check`
- **Severity:** minor
- **Refs:** C020-T-016, C020-DOD-019
- **Evidence:** "Run the tests of C020-TC-039 and C020-TC-054 to C020-TC-059 (C020-DOD-019). Commit the state of the change folder" — `20-plan/plan.md:1009`; "on the commit that `sdd archive 020` starts from" — `10-spec/dod.md:41`; "after the commit, `npm run check` exits 0 with the change folder in `.sdd/_archive/`" — `20-plan/plan.md:1020`
- **Why it matters:** The two commits differ only under `.sdd/`, so the result is the same, but the evidence names another commit than the DoD. The check after the archive commit has no step and no stated consequence beyond RB4.
- **Suggested fix:** Commit first in step 2, then run the tests. Add a step 9: run `npm run check`; on a failure caused by the archive, revert its commit (RB4) and tell the conductor.
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

#### CR-28 — "Archive last" says that test headers move, the Test mapping says that no test file changes, and "Scenarios replaced" lacks the C004 rows
- **Severity:** minor
- **Refs:** C020-T-016, C020-TC-039, C020-TC-054
- **Evidence:** "since their headers or rows move with it." — `20-plan/plan.md:56`; "no test file changes" — `20-plan/plan.md:1033`; the last row of "Scenarios replaced" is "`C001-TS-814`" — `20-plan/plan.md:1240`; "C020-REQ-113, which replaces C001-REQ-812" — `tests/integration/cap08/TS-814.test.ts:1`
- **Why it matters:** An implementer cannot tell whether the headers are to be edited. The spec says they are not (note under C020-AC-113.1).
- **Suggested fix:** End "Archive last" with "their files stay unchanged"; add one row for C004-TS-315 to C004-TS-319 and C004-TS-332 with C020-TC-054 to C020-TC-059.
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

#### CR-29 — The last Done-when box of C020-T-011 still says that C020-T-016 finds nothing
- **Severity:** minor
- **Refs:** C020-T-011, C020-T-016
- **Evidence:** "lists nothing, checked by C020-T-015 and C020-T-016" — `20-plan/plan.md:815`; "it lists no commit of CHG-020 (the commits of CHG-004 made since X are expected)" — `20-plan/plan.md:1008`
- **Why it matters:** The two texts give different pass conditions. Today the command lists 18 commits, all of CHG-004, so step 1 passes and the box does not.
- **Suggested fix:** In the box: "lists nothing at C020-T-015, and no commit of CHG-020 at C020-T-016".
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

### Rubric of this re-review
| Rubric | Item | Result |
|---|---|---|
| plan | P1 Every requirement covered by a task | pass |
| plan | P2 Targets, verification and done-checks | CR-26, CR-27, CR-29 |
| plan | P3 Acyclic graph, coherent milestones | pass |
| plan | P4 Every scenario maps to a planned test | pass: C020-TC-054 to C020-TC-059 name existing tests that run the carried scenarios; CR-28 for the table |
| plan | P5 Risks cover the hotspots touched | pass: C020-RISK-011 |
| plan | P6 Rollout and rollback stated | pass: RB4; CR-27 for the check after the commit |
| plan | P7 ADRs for remaining decisions | pass: none open |

### Checked, not findings
- **No second D-009.** No other active change has a Delta on C001-REQ-222, C001-REQ-223 or C004-REQ-310; CHG-010 only refers to the last one.
- **Readers of the spec.** `rows.ts`, `agents-if09.test.ts`, `TS-219.test.ts` and `frontend.test.ts` find it through `specFile("020", …)`, which also finds an archived change (`rows.ts:2`).
- **Baseline.** The LINT-DELTA-001 error on C020-REQ-113 is gone, so step 6 starts from the 26 errors of the baseline.
