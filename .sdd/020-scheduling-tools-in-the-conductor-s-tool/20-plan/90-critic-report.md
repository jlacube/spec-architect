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

## Findings

### CR-1 — T-001 is not told to write the `Case: a` / `Case: b` line that C020-TC-002 reads
- **Severity:** major
- **Refs:** C020-T-001, C020-TC-002, C020-TS-102, C020-DOD-011
- **Evidence:** The test parses a fixed line: "the line `Case: a` or `Case: b` of `docs/spikes/S-11-scheduling-live.md`; the test fails when the record holds neither or both" — `20-plan/plan.md:745`. The task that writes the record never asks for that line. Its Targets list the fields, ending "for rows 2 to 4 the finding; the list of defects ("none" where empty)" — `20-plan/plan.md:243`. Its step says only "record case (a) or (b)." — `20-plan/plan.md:253`. The hand-off says the same: "C020-T-001 reports in its note the outcome of each row of the live-test table and case (a) or (b)." — `20-plan/handoff.md:75`.
- **Why it matters:** The test designer's note did not reach the task. A correct record written as "case (a)" or in prose makes C020-TC-002 fail in C020-T-002. Fixing that would mean editing a record that was already reviewed and committed under C020-DOD-011, or loosening the test after the fact.
- **Suggested fix:** Add to C020-T-001's Targets: "exactly one line `Case: a` or `Case: b`, the form that C020-TC-002 reads". Add a matching Done-when box, and say the same in `handoff.md:75`.
- **Status:** open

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
- **Status:** open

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
- **Status:** open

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
- **Status:** open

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
- **Status:** open

### CR-6 — The shared test helpers `rows.ts` and `rules.ts` have no owner in any task's Targets
- **Severity:** minor
- **Refs:** C020-T-002, C020-T-003, C020-T-008, C020-T-009, C020-TC-009
- **Evidence:** The Test mapping defines two shared helpers. "A helper `tests/integration/chg020/rows.ts` (new) reads the Examples of a scenario" — `20-plan/plan.md:814`. "`tests/integration/chg020/rules.ts` (new), one exported constant per rule and per host where the rule differs, written test first by the task that writes the text (C020-T-008, C020-T-009)" — `20-plan/plan.md:820-821`. Neither file appears in a task's Targets. C020-T-008 says only "add the test files that the Test mapping names for the scenarios above, including the comparison of the prefix" — `20-plan/plan.md:462`. C020-T-009 says "add the test files that the Test mapping names for the scenarios above" — `20-plan/plan.md:496`.
- **Why it matters:** The first tasks that need "rows from the spec" are C020-T-002 (C020-TC-005, C020-TC-008) and C020-T-003 (C020-TC-040). Both depend only on C020-T-001. If a C020-REQ-101 defect blocks C020-T-002, C020-T-003 runs first, and nobody is named to create `rows.ts`. For `rules.ts`, the test designer's note reached the Test mapping prose but not the Targets of C020-T-008 and C020-T-009. C020-T-009's "add" would also clash with the file that C020-T-008 already added.
- **Suggested fix:**
  - Name `tests/integration/chg020/rows.ts` in the Targets of C020-T-002 and C020-T-003 as "add if absent, as `tests/integration/chg018/rows.ts`".
  - Name `tests/integration/chg020/rules.ts` as "add" in C020-T-008 and "modify" in C020-T-009.
  - Add `0 skipped rows` to C020-T-006's Done-when, so a skipped C020-TS-123 row comes up in its own task and not first at X (C020-T-015 step 2).
- **Status:** open

### CR-7 — T-007 adds corpus cases but does not run `unit/replay`, which reads the real corpus
- **Severity:** minor
- **Refs:** C020-T-007, C020-TC-049, C020-TS-115
- **Evidence:** T-007's verification runs "`node scripts/test.mjs tests/guards integration/cap02/permissions integration/cap06/release-check`" — `20-plan/plan.md:441`. The R4 list names "… `integration/faults`, `unit/evals`, `unit/replay`, `replay`" — `20-plan/30-impact/regression-set.md:92-93`. The replay unit test loads the live corpus: "const realShell = (JSON.parse(readFileSync(join(repoRoot(), "tests", "guards", "bash-corpus.json"), "utf8"))" — `tests/unit/replay/expect.test.ts:81`. It pins ID lists per replay rule. CHG-018's corpus tasks run it, for example "`node scripts/test.mjs tests/guards cap11/TS-1125 unit/replay`" — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:443`.
- **Why it matters:** If a new case lands in a pinned rule list, the failure first shows in the full run at X (C020-T-015, C020-TC-049). That reopens C020-T-007 late, after the paid runs.
- **Suggested fix:** Add `unit/replay` to C020-T-007's Verification. C020-TC-049 says each task runs the R4 folders it touches.
- **Status:** open

### CR-8 — The plan's rule "stub tests pass at the commit the paid runs use" has no step in T-012 or T-013
- **Severity:** minor
- **Refs:** C020-T-012, C020-T-013, C020-TC-042, C020-TC-043, C020-TC-048
- **Evidence:** The rule: "No paid run before the stub tests pass at the commit that the paid runs use" — `20-plan/plan.md:869`. C020-T-012's first step is already paid: "Run `node evals/harness/run.mjs <case file> --tier dev --runs 3 --only <row of C020-TS-127> --auth api-key --max-total-usd 2 --label c020-t012`" — `20-plan/plan.md:584`. C020-T-013 step 1 is also a paid run (`20-plan/plan.md:610`). The stub tests run only in C020-T-010, before X.
- **Why it matters:** Spend is P-01's tightest constraint. A free check at X costs nothing and catches a harness regression before the first $0.50 session.
- **Suggested fix:** Add a step 0 to C020-T-012 and C020-T-013: `node scripts/test.mjs integration/cap06 unit/evals` at X, exit 0, before the first paid run.
- **Status:** open

### CR-9 — No rollback step for the eval-runner task
- **Severity:** minor
- **Refs:** C020-T-010, C020-RISK-009, C020-COMP-013
- **Evidence:** The rollback table covers "M2, C020-T-003, C020-T-004, C020-T-006, C020-T-007" (RB1), "C020-T-005" (RB2), "C020-T-002, C020-T-008, C020-T-009" (RB3) and "C020-T-016" (RB4) — `20-plan/plan.md:219-222`. Nothing names C020-T-010. Its risk row relies on tests alone: "The runner test compares a row without the field with B (C020-DOD-007); CHG-020 moves the counts first and `C004-T-021` starts from them." — `20-plan/plan.md:929`.
- **Why it matters:** C020-T-010 changes the stream input of `runClaudeCodeSession()`. Every Claude Code eval session goes through it, including CHG-004's paid tasks after the block. A fault found in a paid run needs a known undo: what moves with the revert (harness, rows, `caps.mjs`, the cap-exception counts) and which runs stop.
- **Suggested fix:** Add RB5 for C020-T-010:
  - Revert its commit as a whole (harness, eval rows, `caps.mjs`, counts and tests together).
  - Run `node scripts/test.mjs integration/cap06 unit/evals`.
  - Stop C020-T-012 and C020-T-013 and reopen C020-T-010.
- **Status:** open

### CR-10 — T-016 makes two code commits, against the hand-off's one-commit rule
- **Severity:** minor
- **Refs:** C020-T-016
- **Evidence:** The hand-off rule: "**One code commit and one status commit per task.**" — `20-plan/handoff.md:30`. C020-T-016's steps make two commits besides its status commits: "2. Commit the state of the change folder, so that git can undo a failed archive." — `20-plan/plan.md:698` — and "7. Record C020-DOD-016, DOD-G-03 and DOD-G-06; commit archive, glossary and evidence in one commit." — `20-plan/plan.md:703`.
- **Why it matters:** The rule and the task disagree. An implementer who follows the rule skips the safety commit of step 2, which is what makes RB4 ("undone with git before any commit") work.
- **Suggested fix:** Add the exception to the hand-off rule: "C020-T-016 also commits the change folder's state before the archive (step 2), as `C004-T-052` does".
- **Status:** open

### CR-11 — "Q-budget-01 of this phase … round 3" points to the wrong questions log
- **Severity:** minor
- **Refs:** C020-DOD-008, C020-DOD-009, C020-T-012, C020-T-013
- **Evidence:** The plan cites "Q-budget-01 of this phase (`questions-log.md` round 3)" — `20-plan/plan.md:858`. The 20-plan log has one round only: "## Round 1 — 2026-12-13" — `20-plan/questions-log.md:10`. Q-budget-01 stands in the spec's log: "### Q-budget-01 — How do the paid CHG-020 evals stay within P-01's caps?" — `10-spec/questions-log.md:61`.
- **Why it matters:** The reference that grounds the spend caps resolves to a round that does not exist. A reader who checks the caps against P-01's answer does not find it.
- **Suggested fix:** Write "Q-budget-01 of 10-spec (`../10-spec/questions-log.md`, round 3)".
- **Status:** open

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
