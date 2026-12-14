---
artifact: critic-report
change: CHG-020
phase: 20-plan
reviewed_ids: all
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
2026-12-14). CR-12 to CR-15 of that re-review are resolved too ("Verification 2026-12-14 (round 3)"). Open in this report: 0 blocker,
0 major, 0 minor.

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
