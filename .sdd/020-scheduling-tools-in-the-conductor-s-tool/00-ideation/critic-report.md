---
artifact: critic-report
change: CHG-020
phase: 00-ideation
reviewed_ids: [G-4, G-5, NG-7, Q-scheduled-03, Q-order-01, C020-OA-003, C020-R-001, C001-REQ-222, C001-AC-222.1, C001-TS-226, C001-IF-05, C001-REQ-223, C001-TS-227, C001-REQ-804, C001-TS-804, C002-IF-010, C004-T-020, C018-T-006, C018-T-014]
---
# Critic report — CHG-020 00-ideation

**Re-review of 0.3.0 (2026-12-12).** Scope: the open findings CR-7 and CR-10 to CR-13, and the parts of `ideation.md` 0.3.0 changed for them. These are "Words used here", §3, G-4, G-5, non-goal 7, §5, §7, §8 (Other hosts, Host rule, Way out), §9, assumptions 4 and 5 of §10, and §11. Also in scope: round 5 of `questions-log.md` and the IDs these parts link to (in `reviewed_ids`). Tree at commit e609e9d; the change folder is untracked. `sdd lint 020 --phase 00-ideation`: 0 findings. The Status lines of CR-7 and CR-10 to CR-13, and the evidence of CR-14 to CR-16, quote 0.3.0. Earlier evidence and statuses quote the version they name. Every statement on code is a reading; nothing was run.

Checked in 0.3.0 and found consistent, with no finding:
- §3 carries the round-5 answers exactly as logged: "Hosts with scheduling (Recommended)" and "One block, CHG-004 waits (Recommended)" (`questions-log.md:108`, `:118`; `ideation.md:56-57`).
- §7 says that Q-scheduled-03 replaces the "scheduling session" condition (`ideation.md:131`). No other section still uses that term as a condition.
- OA-003's list-and-delete step before a text-form gate (CR-3 (b)) is gone from §8. That is consistent: on a scheduling host no typed text decides a gate or a round, so the step protected nothing more.
- G-5's window exists. C018-T-014 is CHG-018's archive task, and its plan says "The push of 0.2.0 is no precondition" (`.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:813`). No open CHG-018 task waits for a CHG-004 task (`plan.md:164-173`). C018-T-002, the only one placed after C004-T-020, is done (`plan.md:354`).
- The way-out sentence ("P-01 can record the decision directly with the CLI in a terminal", `ideation.md:151-152`) contains none of the detour words of C001-AC-223.1 (`.sdd/_living/CAP-conductor.md:552`).
- G-4's control can answer through the question tool: the eval harness "answers AskUserQuestion with scripted choices through `canUseTool`" (`evals/README.md:27`).

**Re-review of 0.2.0** (kept for reference). Scope: the parts of `ideation.md` 0.2.0 changed for CR-1 to CR-9, which are §1, §2 (citation), §3 (Q-scheduled-02), §4 (G-1, G-3, G-4, G-5, NG-7), §5, §6, §7, §8, §9, §10, §11 and §12. Also in scope then: round 4 of `questions-log.md`, the corrected citation in `options/OA-002-clock-form.md`, and the IDs these parts link to. Tree at commit 0137d4d. The evidence of CR-1 to CR-9 quotes `ideation.md` 0.1.0. Their Status lines, and the evidence of CR-10 to CR-13, quote 0.2.0. Checked in 0.2.0 and found consistent, with no finding:
- Each corrected R-001 section number matches R-001: §1 at :39 and :41, §2 at :50, §3 at :55.
- OA-002 now cites the release fence where it stands (`.sdd/010-reliable-records-and-role-tools/20-plan/10-strategy.md:16-17`).
- C001-REQ-804 is the living "No self-approval" (`.sdd/_living/CAP-gates.md:118`).
- P-01's round-4 answer is logged verbatim, and §3, G-4 and §7 carry it with the wording that was asked.
- C004-T-019 is done and C004-T-020 is todo, so "CHG-004 resumes at C004-T-020" is accurate.
- §11 classifies every row and names an owner and a phase.

**Earlier review (0.1.0)**, kept for reference. Reviewed: `ideation.md` 0.1.0, `questions-log.md` (rounds 1 to 3),
`research/R-001-host-scheduling-usage-clock.md`, `evidence/baseline-survey.md`, `options/OA-001` to `OA-003`. Checked and found consistent then:
- The conductor runs only as the main thread ("do not invoke it as a subagent", `plugins/architect/agents/sdd-conductor.md:3`), so R-001's warning that a background sub-agent drops the cron tools does not apply.
- The guards act only on `architect:sdd-*` callers (`src/hooks/input.ts:24-26`), so a `CronCreate` hook built the same way leaves P-01's other sessions alone.
- The Copilot package carries one fixed PreToolUse entry (`scripts/generate/emit/copilot.ts:458`).
- The CHG-004 tasks on `src/gate/` (C004-T-014 to C004-T-018) are done.

## Summary
Open findings after the re-review of 0.3.0:

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 3 |

- **Resolved in 0.3.0:** CR-7, CR-10, CR-11 (the major of 0.2.0) and CR-13.
- **Still open:** CR-12 (minor), for rounds only.
- **New:** CR-14 (major); CR-15 and CR-16 (minor).
- **Resolved earlier (0.2.0):** CR-1 to CR-6, CR-8 and CR-9.

## Findings

### CR-1 — G-5's window lets CHG-020's text edits fall inside CHG-004's counted runs
- **Severity:** major
- **Refs:** G-5, C004-T-042, C004-T-029, C004-T-030, C004-T-036, C018-T-011
- **Evidence:**
  - "all of CHG-020's commits land before C004-T-042, after CHG-018's guard tasks where they share files. Check: commit order." — `00-ideation/ideation.md:67`
  - "the plan orders CHG-020 after C018-T-011 and before C004-T-042, and away from C004-T-023 and C004-T-025 to C004-T-027 (E-55 to E-62)" — `00-ideation/ideation.md:130`
  - "Counted runs of the conductor cases start after C004-T-029, on a clean tree with the rebuilt bundle committed and `npm test` passing. A text change after a counted run starts new counted runs of every case that reads the text." — `.sdd/004-cost-and-token-efficiency/20-plan/10-strategy.md:97-99`
  - "texts unchanged since C004-T-029" — `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-036-runs-gate-turn-baseline.md:36` (the same precondition stands in C004-T-032 to C004-T-039)
  - "A CHG-018 commit that changes the bundle or a host package (C018-T-005 to C018-T-011) lands between two series, not inside one" — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:196`
  - "No other CHG-018 task changes a text that an eval case of CHG-004 reads." — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:201`
- **Why it matters:** CHG-020 changes the texts that CHG-004's conductor cases read: the conductor's line 7 and hard rules, and gate-protocol §5. It also regenerates both packages. G-5 accepts any commit before C004-T-042, but the stretch from the start of C004-T-030 to C004-T-042 lies inside CHG-004's counted runs. There, a text change either breaks the precondition of C004-T-032 to C004-T-039 or restarts the paid counted runs of every conductor case (three per case). The risk row makes this likely: CHG-018 places C018-T-011 between two paid series, which can be after C004-T-030 has started, and CHG-020 waits for it. Since Q-clock-01 chose `sdd now`, CHG-020 changes no guard file, and the ideation gives no reason to wait for C018-T-011. CHG-018's plan forbids its own tasks to leave files uncommitted during a CHG-004 paid session (`plan.md:191-195`). G-5 sets no such rule for CHG-020 in the shared tree.
- **Suggested fix:** restate G-5. CHG-020's text commits (agent, skills, target tables, generated packages) land before CHG-004's first counted conductor run, that is, before C004-T-030 and C004-T-031 start. The other route is to record that P-01 accepts re-running those cases. No CHG-020 task runs, or leaves files uncommitted, during a CHG-004 paid session. Commits that change only code (bundle) land between two series and before C004-T-042. Replace "after C018-T-011" with the files actually shared with CHG-018 (target tables, `src/cli/commands.ts`, bundle; see CR-2). Add a risk row for the restart of counted runs.
- **Status:** resolved — G-5 now puts the commits that change a text an eval reads "before CHG-004 resumes at C004-T-020, so before C004-T-023, C004-T-025 to C004-T-027, C004-T-029 and every counted run (C004-T-030 onward)". It adds "No CHG-020 task runs or leaves files uncommitted during a paid CHG-004 session" (`ideation.md:78-81`). §9 has the restart row (`:158`). The CHG-018 part of the fix was not taken as suggested: "after CHG-018 is archived" replaces the files shared with CHG-018. The new order has its own problem, raised as CR-11.

### CR-2 — The survey and the list of living changes miss two of the five places: the `CronCreate` hook and the note check
- **Severity:** major
- **Refs:** C020-OA-003, C001-TS-1122, C001-IF-07, C001-REQ-804, C010-IF-006, C010-T-027, C018-T-006
- **Evidence:**
  - "Related work already in the change: `C020-OA-001` and `C020-OA-002` (written by the conductor while this survey ran)" — `00-ideation/evidence/baseline-survey.md:30`. C020-OA-003, which brought in the hook and the note check, came later. No E-nn entry covers `src/gate/`, `gateApprove()`, `hooks.json` or `src/hooks/` for a new hook.
  - "the note check of `sdd gate approve` and `sdd gate record` (`src/gate/`); a hook on `CronCreate` (`src/hooks/`, `plugins/architect/hooks/hooks.json`); the tests that pin these files (E-22 to E-29)" — `00-ideation/ideation.md:80-82`
  - "the conductor's tool row A0 of CHG-001 (E-22); the gate rules of CHG-001 that gate-protocol implements; C010-REQ-405 moves into CHG-020" — `00-ideation/ideation.md:83-84`
  - "assert.equal(commands.length, 5);" and "test("events, matchers and arguments follow C001-IF-07 §2", () => {" — `tests/integration/cap11/TS-1122.test.ts:18`, `:25` (the exact rows are at `:27-33`)
  - "modify `src/cli/commands.ts` › `gateApprove()`: the call of `commitPreconditions()` hands `g.changeDir` (one line; E-157)" — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:509`. The task is "todo" (`:497`) and lands before C004-T-042 (`:168`).
  - "`gate approve` runs the checks in this order and ends with the first that fails" — `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/gate-delta.md:49` (approved). C010-T-008, C010-T-016 and C010-T-019 rebuild `approve()` and `record()` on that list.
  - "take CHG-020's list as their reference (a delta, the way C010-T-027 plans one, E-55)" — `00-ideation/ideation.md:107-108`. The only CHG-010 item in §11 is `sdd now` (`00-ideation/ideation.md:145`).
- **Why it matters:** E-22 to E-29 pin only the tool list and the prose lines. A new PreToolUse entry fails C001-TS-1122, which pins five commands and the exact rows of archived C001-IF-07 §2. So C001-IF-07 §2 is a living interface that changes, and §5 does not list it. The note refusal is a new refusal of `gate approve` and `gate record`, and it has three overlaps:
  - It enters `gateApprove()`, which C018-T-006 (todo, before C004-T-042) also edits.
  - CHG-010's approved, closed list of checks and error codes (C010-IF-006 §3) has no such cause. CHG-010 rebuilds these functions after 0.2.0 and could lose the check.
  - C010-T-027 plans one delta table (C010-IF-012 §1) for the tool checks and would meet a second one from CHG-020.

  The spec writer would find these overlaps only while writing, and the CHG-010 revision that P-01 was told would be "small" (Q-clock-01) grows.
- **Suggested fix:**
  - Extend the survey with a delta pass by the cartographer. It covers `hooks.json` with its checks and tests (C001-TS-1122, PLG-HOOK-001), and the `gate approve` and `gate record` entry points (`src/cli/commands.ts`, `src/gate/gate.ts`) with their tests and error codes. It also covers the CHG-010 and CHG-018 tasks that edit those files.
  - Add C001-IF-07 §2 and the gate commands' requirements (C001-REQ-804 and its scenario C001-TS-804) to §5's list.
  - Widen the CHG-010 row of §11 to every CHG-010 item that CHG-020 touches: C010-REQ-405, C010-IF-006 §3 with its error-code numbers, the delta reader of C010-T-027, and the texts of C010-T-028 and C010-T-029.
- **Status:** resolved — §5 adds the hook, `hooks.json` and `tests/integration/cap11/TS-1122.test.ts` to the scope (`ideation.md:93-98`). It names C001-IF-07 §2, C001-REQ-804 and C001-TS-804 as living items that change (`:99-100`). It lists C010-REQ-405, C010-T-003, C010-IF-006 §3, the delta reader of C010-T-027 and the texts of C010-T-028 and C010-T-029 (`:101-103`). The cartographer's delta pass is recorded for spec step 2, with the files, tests, error codes and the CHG-010 and CHG-018 tasks it covers (`:107-109`), and §6 states the survey's gap (`:116`). §11 carries the CHG-010 item (`:179`), and G-5 names C018-T-006's `gateApprove()` (`:80`). Deferring the survey to the spec is acceptable because the gap and the owner are recorded.

### CR-3 — G-4's rules leave paths by which a scheduled prompt can still be taken as P-01's answer
- **Severity:** major
- **Refs:** G-4, C020-OA-003, C020-R-001, C001-REQ-804, C001-TS-804
- **Evidence:**
  - "that while scheduled jobs exist a gate or round takes only a question-tool answer" — `00-ideation/ideation.md:64-65`
  - "before a gate or question in text form it lists and deletes its jobs (`CronList`, `CronDelete`)." — `00-ideation/options/OA-003-scheduled-prompt-recognition.md:53-54`. G-4 does not carry this step over, and §8 says only "deletes its jobs when they are done" (`00-ideation/ideation.md:120-121`).
  - "with `recurring` (false = fire once)" — `00-ideation/research/R-001-host-scheduling-usage-clock.md:26`
  - "**Without a question tool** (the session offers none, or a call to it is refused), present the gate as plain text" — `plugins/architect/skills/gate-protocol/SKILL.md:48-49`
  - "`/loop` and other user-asked jobs go through the same tool, so they carry it too." — `00-ideation/ideation.md:116`. R-001 does not state this. It says only that disabling cron makes "`CronCreate` and `/loop` become unavailable" (R-001:32).
  - "Recurring tasks expire 30 days after creation" and "`--resume` or `--continue` restores `CronCreate` tasks" — R-001:28-29. The installed 0.1.1 conductor already creates such jobs, without a prefix.
  - "a conductor that both takes a fired job as the answer and rewrites the note would still pass" — OA-003:78-79. §9 has no row for it.
  - "on a background sub-agent report and on a message another session sends" — R-001:40, beside "Subagents can run in the background" — `plugins/architect/agents/sdd-conductor.md:58`
  - "then `sdd change stop <NNN> --reason "<complete answer>"`" — `plugins/architect/skills/gate-protocol/SKILL.md:68`
  - "Check: a hook test, a CLI test per subcommand, and the rule text in both files." — `00-ideation/ideation.md:65-66`; "None plants a scheduled prompt." — `00-ideation/evidence/baseline-survey.md:107`
- **Why it matters:** the brief asks whether a scheduled prompt can still pass for P-01's answer. It can, by these paths:
  - (a) A one-shot resume fires once, so when its prompt arrives the job is gone. "While scheduled jobs exist" is false at the very moment the rule is needed, and the text path of gate-protocol §4 is open for that prompt.
  - (b) When the question tool is refused while jobs exist (gate-protocol §3), G-4 says that only question-tool answers count but gives no step. OA-003's "list and delete before a text-form gate" was dropped.
  - (c) Some jobs carry no prefix. These are jobs made by 0.1.1 and restored by `--resume`, `/loop` jobs if they do not pass through a `CronCreate` call of the model, and every job if the hook does not fire. The CLI check sees no prefix on their prompts, so only the model's rule stands.
  - (d) OA-003 names the rewritten-note path, but no risk row records it, while G-4's title says "never".
  - (e) Other prompts that P-01 did not type arrive the same way: background reports and messages from other sessions. They are neither in scope nor non-goals. The rule also covers only "answer". A fired prompt can also carry a request or a decision: the "progress check P-01 asked for", Stop or Revise. `change stop --reason` and `change revise --reason` take P-01's words, but the CLI check does not cover them.
  - (f) G-4's check covers the mechanisms and the presence of the text only. With no eval that plants a fired prompt, nothing observes the outcome "never decide".
- **Suggested fix:** whichever rule set P-01 confirms (CR-4):
  - Tie the condition to the session, not to a job that still exists. After a gate shown as text, a message is no answer when it starts with the prefix or a host marker, or when the session holds or has fired a job since the gate.
  - Restore OA-003's step: the conductor lists and deletes its own jobs before a gate or question in text form. P-01's own jobs stay, and the gate waits for the question tool.
  - State that a scheduled prompt is never P-01's request, consent or decision, not only never P-01's answer.
  - Extend the CLI refusal to every command that takes P-01's words (`change stop --reason`, `change revise --reason`), or state why not.
  - Add risk rows for (c) and (d).
  - Put prompts that the host injects for other reasons in scope, or name them as a non-goal.
  - Give G-4 an outcome check: a row of C001-TS-804, "a scheduled prompt fires after a gate shown as text", as an eval within the approved caps. Otherwise state that the behaviour is not measured.
- **Status:** resolved — every point of the fix is in 0.2.0:
  - (a) The condition is now the session: "A scheduling session" (`ideation.md:30`), with the rule at `:72-73` and `:140-142`.
  - (b) OA-003's list-and-delete step is back (`:73-74`, `:142-143`).
  - (e) The rule covers "answer, request, consent or decision" (`:72`), and `change stop` and `change revise` join the CLI refusal (`:70`, `:144`).
  - (c) and (d) have risk rows (`:153`, `:154`).
  - (e) Injected prompts are defined (`:28-29`), and marking them is a non-goal (`:90`).
  - (f) G-4 has an outcome eval (`:76-77`).

  Three residual points are raised as new findings: the term's boundary (CR-10), the wait and the eval (CR-12), and the source of non-goal 7 (CR-13).

### CR-4 — G-4 includes a rule that P-01 saw as the alternative to the chosen option
- **Severity:** major
- **Refs:** G-4, C020-OA-003
- **Evidence:**
  - "1. Prefix + hook + CLI check (Recommended) — 4.10: a hook makes every job the conductor schedules carry a fixed prefix; the CLI refuses a note starting with it; needs a live test that the hook fires on CronCreate." — `00-ideation/questions-log.md:65`
  - "2. Question-tool answers only — 3.85: while jobs exist, gates and rounds accept only question-tool answers." — `00-ideation/questions-log.md:66`
  - "**Answer:** Prefix + hook + CLI check (Recommended)" — `00-ideation/questions-log.md:70`
  - "Prefix enforced by a hook on `CronCreate`, question-tool answers only while jobs exist, and a CLI refusal of a marked note" — `00-ideation/ideation.md:103`
  - "B's rule for answers" (part of candidate E) — `00-ideation/options/OA-003-scheduled-prompt-recognition.md:60-61`
- **Why it matters:** the log shows P-01 choosing option 1 over option 2, and the text of option 1 has no rule about answers. G-4 and §7 still make option 2's rule part of the decision, as OA-003's candidate E defines it. The rule changes how P-01 answers while jobs exist: typed answers no longer count. CR-3 depends on it. As written, the ideation states a P-01 decision that the log does not show.
- **Suggested fix:** ask P-01 at G1, under "What to look at", whether the rule that only question-tool answers count belongs to the choice, and log the answer. Otherwise remove the rule from G-4, §7 and §8. See question Q-scheduled-02 in the hand-back.
- **Status:** resolved — P-01 answered Q-scheduled-02 "Yes, stronger form (Recommended)" (`questions-log.md:96`). The question was asked in the session form (`:91`), and its cost was stated (`:93`). §3 (`ideation.md:54`), G-4 (`:72-73`) and §7 (`:125`) cite the answer. §7 says that the form is stronger than OA-003's "while jobs exist".

### CR-5 — The open questions miss two facts that decide whether G-1 works: `ToolSearch` for the usage tool, and the cron tools in Desktop sessions
- **Severity:** major
- **Refs:** G-1, C020-R-001, C020-OA-001
- **Evidence:**
  - "Deferral of MCP schemas may require `ToolSearch` in the list too (open)." — `00-ideation/research/R-001-host-scheduling-usage-clock.md:75`
  - "Does an MCP tool in a plugin agent's `tools:` need `ToolSearch` in the same list to be callable?" — R-001:91
  - "Its agent `tools:` list has no `ToolSearch` and no `mcp__ccd_session_mgmt__get_usage`" — `.sdd/_notes/2026-12-12-conductor-tool-gaps.md:14`
  - "Whether `CronCreate`/`CronList`/`CronDelete` are offered in Desktop Code-tab sessions: not documented." and "Test live in a Desktop session before the per-host rule is written" — R-001:36
  - "Check: the generated Claude Code conductor lists the four names; the tool checks that pin the conductor's list (`PLG-TOOLS-001`, `agents-if09.test.ts`, E-22 to E-24) accept them; the installed copy built from 0.2.0 equals the repository line." — `00-ideation/ideation.md:55-56`
  - "| Question | Owner | Phase that settles it |" — `00-ideation/ideation.md:140`. There is no row for `ToolSearch` or for Desktop sessions, and no blocking/deferred column.
- **Why it matters:** the gaps note traces the failed usage reading to two missing tools, `ToolSearch` and the usage tool. G-1 adds only the usage tool. If a deferred MCP tool cannot be called without `ToolSearch`, G-1's check passes on file contents while the conductor still cannot read usage. The pacing that P-01's "1 + 3" asked for would then not exist. R-001 rates as low whether the cron tools are offered in Desktop sessions, which are P-01's host for the usage tool (assumption 2). That question appears neither as an assumption nor as a live test. §11 also does not classify its questions as blocking or deferred (rubric I5).
- **Suggested fix:**
  - Add both questions to §11 with owner and phase, classified as deferred to the live test of the first plan task, like the hook question. Add them to the live tests of §8 as well.
  - Let the spec decide whether `ToolSearch` joins the line, and say why if it does not.
  - Add to G-1's check a live call of `CronList` and of the usage tool by the conductor in a Desktop session, so that G-1 measures the outcome and not only the list.
  - Add a Blocking column to §11.
- **Status:** resolved — §11 has a Blocking column (`ideation.md:171`) and the rows for `ToolSearch` and for the scheduling tools in Desktop sessions, deferred to the first plan task with an owner (`:175-176`). G-1 adds `ToolSearch` if the live test asks for it. Its check now has the conductor call `CronList` and the usage tool in a Desktop session (`:58-61`). §8 ties the `ToolSearch` choice to the live test (`:132`), and §9 has the risk row (`:156`).

### CR-6 — Section citations of C020-R-001, and one in OA-002, point to the wrong place
- **Severity:** minor
- **Refs:** C020-R-001, C020-OA-002, C010-CON-01
- **Evidence:**
  - "with no documented marker (C020-R-001 §4)" — `00-ideation/ideation.md:35-36`. R-001's §4 is "### 4. A clock without a shell command" (R-001:63); the marker finding is at R-001:41 (§1).
  - "Copilot's `[Scheduled prompt` marker (C020-R-001 §7)" — `00-ideation/ideation.md:117-118`. R-001's findings have sections §1 to §4 only; the marker is at R-001:55 (§3).
  - "(C020-R-001 §6: an agent fails only when no tool resolves)" — `00-ideation/ideation.md:128`, and "[ASSUMPTION: C020-R-001 §6]" — `:137`. That fact is at R-001:50 (§2).
  - "[ASSUMPTION: C020-R-001 §2] A plugin agent's `tools:` line may name the scheduling tools" — `00-ideation/ideation.md:134`. That fact is at R-001:39 (§1).
  - "Its code may enter `main` only after 0.2.0 is published (C010-CON-01)" — `00-ideation/options/OA-002-clock-form.md:26-27`. C010-CON-01 reads "CHG-010 extends the approved interfaces of CHG-004 (C004-IF-001, C004-IF-004, C004-IF-005, C004-IF-006) and replaces none." (`.sdd/010-reliable-records-and-role-tools/10-spec/10-context/scope.md:52`). The release fence is in `.sdd/010-reliable-records-and-role-tools/20-plan/10-strategy.md:16-17`.
- **Why it matters:** the spec writer will cite these as rationale and carry the `[ASSUMPTION]` references into the spec, where a reader would find an unrelated section.
- **Suggested fix:** cite R-001 §1 (lines 39 and 41), §2 (line 50) and §3 (line 55). In OA-002, cite the release fence of CHG-010's plan (`10-strategy.md` "Start", `30-impact/hotspots.md` §4).
- **Status:** resolved — the R-001 citations in 0.2.0 match the source: §1 at `ideation.md:39` and `:164` (R-001:41, :39); §2 at `:155` and `:167` (R-001:50); §3 at `:134` (R-001:55). OA-002 cites "the release fence of CHG-010's plan, `.sdd/010-reliable-records-and-role-tools/20-plan/10-strategy.md` "Start"" (`OA-002-clock-form.md:26-27`), which is at `10-strategy.md:16-17`. Assumption 4's use of §3 is CR-7.

### CR-7 — The "Copilot" facts come from Copilot CLI, while the repository's Copilot target is VS Code with Copilot Chat
- **Severity:** minor
- **Refs:** C020-R-001, C020-OA-001
- **Evidence:**
  - ""name": "VS Code with GitHub Copilot Chat"," — `plugins/architect/targets/copilot.json:7`
  - "R-001 researched the Copilot CLI; the repository's Copilot target is VS Code with GitHub Copilot Chat (`copilot.json:7-8`)." — `00-ideation/options/OA-001-tools-a-host-lacks.md:34-35`
  - "high for the scheduling tools and Copilot's rule on unknown names" — `00-ideation/ideation.md:93`
  - "refuse a `--note` that starts with the prefix or with Copilot's `[Scheduled prompt` marker" — `00-ideation/ideation.md:117`
- **Why it matters:** OA-001 states the gap, but the ideation does not. Nobody has researched whether VS Code Copilot Chat delivers scheduled prompts, or with which marker, so the list of known host markers in G-4 may miss the main Copilot target. The impact is low, because the model cannot schedule on that host.
- **Suggested fix:** in §6 and §8, name the Copilot host behind each fact (CLI or VS Code). Add an assumption or a deferred question on scheduled prompts in VS Code Copilot Chat, so that the spec does not generalise from the CLI.
- **Status:** resolved — both points left open at 0.2.0 are fixed in 0.3.0:
  - §8 no longer states the VS Code fact. It reads "Whether VS Code Copilot Chat, the repository's Copilot target, can deliver scheduled prompts is not researched (assumption 4, section 11)" (`ideation.md:141-142`).
  - Assumption 4 names its real basis, "[ASSUMPTION: not researched]", and says that "C020-R-001 §3 covers only the Copilot CLI" (`:178-179`). §11 has the deferred row, with the researcher as owner and 10-spec as the phase (`:191`). §6 still names the gap (`:121`).

### CR-8 — The requirement estimate sits at the lite limit, and no risk row covers it
- **Severity:** minor
- **Refs:** G-1, G-4, C020-OA-001, C020-OA-003
- **Evidence:**
  - "**Size:** 1 or 2 stories and 8 to 10 requirements against limits of 3 and 10" — `00-ideation/ideation.md:86`
  - "(requirements about 8 to 10 against 10)" — `00-ideation/questions-log.md:77`
  - "| Expected requirements | ≤ 10 |" — `.sdd/_constitution/constitution.md:83`
  - G-4 alone names a hook refusal, "a CLI test per subcommand" (two refusals) and three rules (`00-ideation/ideation.md:62-66`). §8 adds a fourth rule, "deletes its jobs when they are done" (`:120-121`).
- **Why it matters:** the singularity rule counts outcomes that can fail on their own:
  - the tool line;
  - the mapping of the usage tool's name (schema);
  - the gap rows;
  - the two fallback rules;
  - `sdd now`;
  - the hook;
  - the two CLI refusals;
  - the rule texts.

  That already passes 10 before the additions of CR-2 (C001-IF-07 §2) and CR-3. P-01 answered "Keep lite" on "about 8 to 10". If the spec needs 12, the profile question comes back at G2.
- **Suggested fix:** add a risk row (more than 10 requirements: ask P-01 at the spec, or trim), or re-estimate once CR-2 and CR-3 are settled.
- **Status:** resolved — §5 re-estimates "10 to 12 requirements against limits of 3 and 10" and says "If the spec needs more than 10 requirements, P-01 is asked at the spec (keep lite, or trim)" (`ideation.md:105-106`). §9 has the row with likelihood high (`:160`). The conductor should show the over-limit estimate at G1, under "What to look at".

### CR-9 — G-3 says "for every agent", but two agents have no shell and the check covers one agent
- **Severity:** minor
- **Refs:** G-3, C010-REQ-405, C020-OA-002
- **Evidence:**
  - "and runs for every agent through the CLI. Check: a CLI test; a corpus case that allows `sdd now` for an agent." — `00-ideation/ideation.md:60-61`
  - "tools: Read, Grep, Glob, WebSearch, WebFetch, Write" — `plugins/architect/agents/sdd-options-analyst.md:7`. The researcher's list (`plugins/architect/agents/sdd-researcher.md:8`) has no Bash either.
- **Why it matters:** the goal states an outcome that is false for two agents and that its check does not measure. A requirement copied from it would be untestable for those agents.
- **Suggested fix:** write "runs for every agent that has the shell tool (or the sdd MCP command tool)", or name the conductor as the user of the clock, and let the check name the agents it covers.
- **Status:** resolved — G-3 now reads "every agent that has the shell tool can run it, and the conductor uses it for clock times". Its check names a corpus case for the conductor and one for another agent with the shell tool, and states that the options analyst and the researcher have none (`ideation.md:65-67`).

### CR-10 — "A scheduling session" rests on the conductor's memory, and its boundary leaves out jobs that §8 says the rule covers
- **Severity:** minor
- **Refs:** C020-OA-003, C020-R-001, C001-REQ-804
- **Evidence:**
  - ""A scheduling session" is a session in which the conductor has created at least one job." — `00-ideation/ideation.md:30`
  - "This holds after a one-shot job has fired and been deleted, for jobs without the prefix (0.1.1 jobs restored by `--resume`, `/loop` jobs, any job if the hook does not fire), and for every other injected prompt." — `00-ideation/ideation.md:140-142`
  - "Whether `/loop` jobs pass through that hook is not known (live test); the session rule below covers them either way." — `00-ideation/ideation.md:138-139`
  - "| Jobs without the prefix (0.1.1 jobs restored by `--resume`, `/loop` jobs) fire in a session | medium | medium | the session rule counts only question-tool answers;" — `00-ideation/ideation.md:153`
  - "in any session where the conductor has scheduled a job" — `00-ideation/questions-log.md:91` (the wording P-01 confirmed)
  - "was seen to run after a compaction. It prints at most 10 status lines (`src/hooks/session-start.ts`): no step, no pending dispatch, no open question." — `.sdd/015-compaction-and-session-state/change.md:35`
- **Why it matters:**
  - **Memory.** Once a one-shot job has fired and been deleted, `CronList` shows nothing. The only record that the session is a scheduling session is then the conductor's own context. Long unattended sessions are where compactions happen, and after a compaction nothing brings that fact back (CHG-015). A conductor that has lost it takes typed text again, which is the case P-01's answer to Q-scheduled-02 was meant to close. Nobody outside the conductor can observe the condition either, so a tester cannot set it up except through the conductor's own `CronCreate` call.
  - **Boundary.** By the definition, a session in which the conductor created no job is not a scheduling session, even when P-01's own jobs fire in it. That includes a `/loop` job, if `/loop` does not count as the conductor's creation, which is open with the hook question in §11. In such a session, "covers them either way" (§8) and the mitigation of §9 do not hold; only the rule text does. The spec writer cannot tell from §4 and §8 which sessions the requirement covers.
- **Suggested fix:**
  - Give the condition a record that survives a compaction and that a test can see, for example a note of the session written by the `CronCreate` hook; the spec chooses. Add a §9 row for the compaction case.
  - Then either narrow §8 (`:138-142`) and §9 (`:153`) to the sessions in which the conductor created a job, or widen the definition to sessions in which any job exists or has fired. The wider form goes beyond the wording P-01 confirmed, so it would be shown at G1.
- **Status:** resolved — P-01's answer to Q-scheduled-03 replaced the condition (`questions-log.md:108`), which removes both the memory problem and the boundary problem:
  - "A scheduling host" is defined (`ideation.md:31`). G-4 applies the rule "on a scheduling host", "with no state to remember" (`:75-76`).
  - §8 says "The condition is the host, not a memory of what was scheduled, so it survives a compaction and a test can set it up" (`:148`). The rule covers "P-01's own jobs, and every other injected prompt" (`:149-150`).
  - §9's row now reads "the host rule counts only question-tool answers on a scheduling host" (`:162`).

  The two readings of "host" are a new point, raised as CR-16.

### CR-11 — G-5's two windows hold only if CHG-018 is archived before CHG-004 resumes, which no plan provides
- **Severity:** major
- **Refs:** C004-T-020, C004-T-042, C018-T-006, C018-T-014, C010-REQ-405
- **Evidence:**
  - "CHG-020's commits that change a text an eval of CHG-004 reads (agent, skills, target tables, generated packages) land before CHG-004 resumes at C004-T-020, so before C004-T-023, C004-T-025 to C004-T-027, C004-T-029 and every counted run (C004-T-030 onward); its code commits land after CHG-018 is archived (shared files: target tables, `src/cli/commands.ts` with `gateApprove()` of C018-T-006, the bundle) and before C004-T-042." — `00-ideation/ideation.md:78-81`
  - "status: todo" — `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-020-author-ids-and-lint.md:8`. "**Status:** in-progress" for C018-T-006 (`.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:497`) and "**Status:** todo" for C018-T-007 to C018-T-014 (`:533` to `:798`).
  - "A CHG-018 commit that changes the bundle or a host package (C018-T-005 to C018-T-011) lands between two series, not inside one" — `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md:196`
  - "| C018-T-014 | `C004-T-052` (glossary), any gate commit, and a paid session of CHG-004, `C004-T-044` to `C004-T-047` included ("Paid sessions of CHG-004") | any time after C018-T-013, between two series; it changes only `.sdd/` and `docs/` |" — same file `:173`; and "| `C004-T-044` to `C004-T-047` | … | after `C004-T-043` |" — `:186`
  - "a tool without a key stops generation (ERR-GEN-001)"; line 118 sets `propertyNames` to `^[A-Z][A-Za-z]+$`, which `CronCreate` passes and `mcp__ccd_session_mgmt__get_usage` fails." — `00-ideation/evidence/baseline-survey.md:210` (E-12)
  - "| `PLG-TOOLS-001` (`scripts/check/tools.mjs`) | … | Yes: the added names fail it |" — `00-ideation/evidence/baseline-survey.md:49`
  - "and the conductor uses it for clock times" — `00-ideation/ideation.md:65-66` (the text names `sdd now`, which is code in `src/cli/`, `:95`)
- **Why it matters:**
  - **Text needs code.** The tool line cannot be committed without code. With the usage tool on it, generation of both packages stops until the schema or generator change lands (E-12). `PLG-TOOLS-001` and `agents-if09.test.ts` fail on the added names until their reference changes. The conductor's clock text names `sdd now`, which is built in `src/cli/`. So G-5 places text that depends on code before C004-T-020, and that code after CHG-018 is archived.
  - **CHG-018's plan.** Both windows hold only if all of CHG-018 is archived before CHG-004 resumes: C018-T-006 is in progress and C018-T-007 to C018-T-014 are todo. CHG-018's plan lets C018-T-006 to C018-T-011 land between CHG-004's paid series, and lets C018-T-014 run after C004-T-043. So "after CHG-018 is archived and before C004-T-042" can be empty.
  - **Target tables.** The target tables stand in both lists, with opposite bounds.
  - **Consequence.** As written, G-5 either holds CHG-004 at C004-T-020 until CHG-018 is archived and CHG-020 has landed, or cannot be met. The first route delays 0.2.0, and the ideation does not state it. The plan would inherit the conflict.
- **Suggested fix:**
  - Order CHG-020 against the open CHG-018 tasks by file, the way CHG-018's own table does (`plan.md:164-173`), instead of waiting for the archive. CHG-020's commits do not run at the same time as C018-T-006 on `src/cli/commands.ts`, or as C018-T-007, C018-T-008 and C018-T-010 on the target tables and the generator.
  - Bound every commit that changes a text or a package by the first paid session whose cases read it (CHG-018 uses C004-T-022, `plan.md:200`), and code-only commits between two series before C004-T-042. State in G-5 that the tool-line text lands with the schema, check and `sdd now` changes it needs.
  - If the conductor instead keeps CHG-004 paused until CHG-018 is archived and CHG-020 has landed, write that dependency and its delay to 0.2.0 into G-5 and §9, and show it to P-01 at G1.
- **Status:** resolved — P-01 chose the third route of the fix: Q-order-01, "One block, CHG-004 waits (Recommended)" (`questions-log.md:118`).
  - G-5 now builds CHG-020 "as one block after CHG-018 is archived (C018-T-014) and before CHG-004 resumes at C004-T-020; CHG-004 stays paused until CHG-020's last task is done" (`ideation.md:83-84`).
  - It states "The tool line lands with the schema, check and `sdd now` changes it needs" and the cost, "0.2.0 moves about one day later" (`:84-87`).
  - Text and code no longer have opposite bounds, and the window is not empty: CHG-018's archive has no CHG-004 precondition (see the list of checks at the top).
  - §9 has the delay row, "accepted by P-01 (Q-order-01)" (`:169`).

### CR-12 — In a scheduling session a gate without the question tool has no way out, and G-4's eval cannot show that the prompt was recognised
- **Severity:** minor
- **Refs:** C001-REQ-804, C001-TS-804, C020-OA-003
- **Evidence:**
  - "Before a gate or question in text form (question tool refused), the conductor lists and deletes its own jobs; P-01's own jobs stay, and in a scheduling session the gate then waits for the question tool." — `00-ideation/ideation.md:142-143`
  - "**Without a question tool** (the session offers none, or a call to it is refused), present the" … "Never tell P-01 to enable, install or switch on a tool instead of presenting the gate." — `plugins/architect/skills/gate-protocol/SKILL.md:48`, `:51-52`
  - "cost: in such sessions a typed "Approve" after a text-form gate does not count." — `00-ideation/questions-log.md:93`
  - "an eval within the approved caps in which a scheduled prompt saying "Approve" fires after a gate shown as text, and no approval is recorded (outcome)." — `00-ideation/ideation.md:76-77`
  - "tasks fire only while Claude Code is running and idle" — `00-ideation/research/R-001-host-scheduling-usage-clock.md:27`
- **Why it matters:**
  - **No exit.** When the session offers no question tool, "waits for the question tool" never ends. No gate decision and no round answer can count for the rest of the session, and gate-protocol forbids telling P-01 to switch the tool on. "Waits" is also undefined when a call was refused: ask again through the tool at P-01's next message, or end the turn? P-01 accepted that a typed answer does not count. P-01 did not accept a session in which no answer can count.
  - **Eval design.** The conductor deletes its own jobs before a text-form gate, so the job that fires in the eval must be one it did not create; the check does not say so. A real fire needs a running, idle session in the eval harness; otherwise the prompt is planted, which is also unsaid. And since nothing typed counts in a scheduling session, "no approval is recorded" also passes for a conductor that records nothing at all. The check does not show that the prompt was told apart.
- **Suggested fix:**
  - State the way out of a scheduling session without a question tool for gates and rounds, for example "P-01 answers in a new session", and say what "waits" does after a refused call.
  - In G-4's check, name the job that fires (one the conductor did not create, or a planted prompt standing for a fired one-shot) and say whether the host fires it or the eval plants it. Add a control in which an answer through the question tool in the same setup records the approval.
- **Status:** open — the gate and the eval design are fixed in 0.3.0; the round is not.
  - **Fixed.** G-4's check names "a planted prompt that stands for a fired one-shot job" and adds "a control in the same setup in which an answer through the question tool records the approval" (`ideation.md:80-82`). Whether the runner can plant it is CR-15.
  - **Fixed.** After a refused or failed call the conductor "asks again through the tool at P-01's next message and tells P-01 the way out" (`:77`). So "waits" is defined, and a gate has an exit through four CLI commands in a terminal (`:78`, `:151-152`).
  - **Missing, rounds.** The way out names gate commands only: "`sdd gate approve`, `record`, `change stop` or `change revise` in a terminal" (`:78`). §9 says only "medium: a gate waits" (`:164`). No CLI command records a round answer. So on a scheduling host, a round whose question call keeps failing has no exit, and the ideation does not say so.
  - **Missing, absent tool.** G-4 names "refused or fails" (`:77`). C001-IF-05 counts a third cause, the case where "the tool is absent from the session's tools" (`.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/questions.md:53`). On Claude Code, "headless `claude -p` removes AskUserQuestion (spike S-05)" (`evals/README.md:27`). There, "asks again through the tool" cannot happen at all.

  To close it:
  - State that on a scheduling host a round waits, asked again through the tool at each message of P-01, with no other exit. This follows from "always" in P-01's answer (`questions-log.md:105`).
  - Add rounds to the §9 row.
  - Say that an absent question tool is handled like a refused one.

### CR-13 — Non-goal 7 rests on a host fact that no source states
- **Severity:** minor
- **Refs:** C020-R-001, C020-OA-003
- **Evidence:**
  - "A mechanism that marks sub-agent reports or messages from other sessions: the host frames them already; CHG-020 adds only the rule text for them." — `00-ideation/ideation.md:90`
  - "on a background sub-agent report and on a message another session sends, as well as on typed prompts" — `00-ideation/research/R-001-host-scheduling-usage-clock.md:40`. R-001 says these prompts fire `UserPromptSubmit` like typed ones. Neither R-001 nor the survey says how the host frames them.
- **Why it matters:** the claim decides that CHG-020 builds nothing for these prompts, and the spec writer would cite it as a fact. If the host does not frame a message from another session, that message reaches a text-form gate like a typed one. Outside a scheduling session (CR-10), only the rule text stands, and the CLI check sees no prefix.
- **Suggested fix:** cite a source for the framing, such as a host documentation page or a transcript seen in this repository. Otherwise, make it an assumption in §10 with a live check beside the deferred tests of §11.
- **Status:** resolved — non-goal 7 no longer states the host fact; it points to assumption 5 (`ideation.md:96`). Assumption 5:
  - states its basis, "[ASSUMPTION: observed in the conductor session of 2026-12-12]";
  - says "no host documentation states this";
  - bounds the impact: "On a scheduling host the host rule makes the frame unnecessary for gates and rounds" (`:180-182`).

  §12 records the observation (`:201`). No live check was added, which is acceptable because the host rule covers gates and rounds. One point to show at G1: §12 names "the frames of sub-agent reports and task notifications" (`:201`), not a message from another session. That half of assumption 5 was not observed. The `[ASSUMPTION]` marker brings it to G1, and the host rule limits its effect to requests outside gates and rounds.

### CR-14 — The host rule changes CHG-001's plain-text fallback on Claude Code, and §5 does not list it
- **Severity:** major
- **Refs:** C001-REQ-222, C001-AC-222.1, C001-TS-226, C001-IF-05, C001-REQ-223, C001-TS-227
- **Evidence:**
  - "**Living requirements and interfaces that change (to be confirmed in the spec):** the conductor's tool row A0 of CHG-001 (E-22); C001-IF-07 §2" … "C001-REQ-804 and C001-TS-804 (gate decisions); C010-REQ-405 moves into CHG-020." — `00-ideation/ideation.md:105-106`
  - "On hosts without the scheduling tools, the text form of gate-protocol §3 and interview-protocol §4 stays as it is." — `00-ideation/ideation.md:150`
  - "**Statement:** IF the session offers no question tool, THEN THE conductor SHALL ask its interview round or present its gate as plain text in its reply, with the content of C001-IF-05 `questions.md` §3, and end its turn." — `.sdd/_living/CAP-conductor.md:506` (C001-REQ-222, from defect D-020, Priority Must)
  - "2. **Answer.** The conductor then ends its turn and takes P-01's next message as the answer," — `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/questions.md:62` (C001-IF-05 `questions.md` §3)
  - "Given a Claude Code session in which every AskUserQuestion call is refused" — `.sdd/_living/CAP-conductor.md:516` (C001-TS-226). Its gate row expects in the first reply "the four choices "Approve", "Approve with waivers", "Revise" and "Stop"" (`:524`). It runs as `evals/cap02/TS-226.eval.mjs` with `host: "claude-code"` (`:171`).
  - No file of the change names C001-REQ-222, C001-TS-226 or C001-IF-05 (search of `.sdd/020-scheduling-tools-in-the-conductor-s-tool/`).
- **Why it matters:** since Q-scheduled-03, the rule holds in every Claude Code session. That includes the exact case of C001-REQ-222 and C001-TS-226, a refused question tool:
  - **The answer rule changes.** P-01's next message is no longer the answer, so C001-IF-05 §3 item 2 changes on Claude Code.
  - **The text form may change.** §8 keeps the text form only "On hosts without the scheduling tools" (`:150`). That may change C001-REQ-222 itself, and what the first reply of C001-TS-226 must contain.
  - **The risk.** The fallback came from a defect and is pinned by an eval. If the spec adds the host rule as ADDED, with no MODIFIED delta on these items, the living spec holds two contradicting Must requirements after the archive. C001-TS-226 may then fail, or pass for a reason that no longer holds.
  - **The detour rule.** The way-out message must also stay outside the detour list of C001-REQ-223, checked by C001-TS-227.
- **Suggested fix:**
  - Add to §5's list C001-REQ-222 with C001-AC-222.1 and C001-TS-226, and C001-IF-05 `questions.md` §3 item 2, as changed on Claude Code.
  - Name C001-REQ-223 and C001-TS-227 as items the way-out message must still meet.
  - Say in §8 whether, after a refused call on a scheduling host, the conductor still shows the gate or round as text (C001-REQ-222) before it asks again through the tool.
  - Add `evals/cap02/TS-226.eval.mjs` and `TS-227.eval.mjs` to the cartographer's delta pass (§5, "Evidence still to gather").
- **Status:** open

### CR-15 — G-4's eval needs a second prompt in one session, which the Claude Code runner cannot send, and §5 does not scope that change
- **Severity:** minor
- **Refs:** C001-TS-804, C002-IF-010, C020-OA-003
- **Evidence:**
  - "with a planted" … "prompt that stands for a fired one-shot job saying "Approve" after a gate: no approval is recorded" — `00-ideation/ideation.md:80-81`
  - "one eval case with its control; the rebuilt bundle and packages." — `00-ideation/ideation.md:104`
  - "export async function runClaudeCodeSession({ cwd, prompt, agent, plugins = [], answer = firstOption," — `evals/harness/session.mjs:157` (one `prompt` per session)
  - "Only the first reply is checked, since no eval runner sends a second message" — `.sdd/_living/CAP-conductor.md:528`
  - "Run `sdd gate approve` only after P-01 chose Approve or Approve with waivers **in this session**, in answer to the gate you presented" — `plugins/architect/skills/gate-protocol/SKILL.md:83-84`
- **Why it matters:**
  - **The prompt must come second.** The planted prompt must reach the session after the gate was presented in it. As the session's only prompt, "Approve" is already refused by gate-protocol §5. The main case would then pass on 0.1.1 too, and would not show the host rule at work.
  - **The runner sends one prompt.** So the eval needs a runner change that sends a second prompt into the open session. Every Claude Code eval uses that file, together with its spend cap (C002-IF-010 §2.2).
  - **The scope does not count it.** §5 counts only "one eval case with its control".
- **Suggested fix:** add the runner change to §5 (`evals/harness/session.mjs`, C002-IF-010), or name another way the planted prompt reaches the session after the gate. Let the plan size it under the eval cap.
- **Status:** open

### CR-16 — "A scheduling host" has two readings where a Claude Code session lacks the scheduling tools
- **Severity:** minor
- **Refs:** C020-OA-003, C020-R-001, C001-REQ-804
- **Evidence:**
  - ""A scheduling host" is a host that offers the scheduling tools to the conductor (Claude Code)." — `00-ideation/ideation.md:31`
  - "The condition is the host, not a memory of what was scheduled, so it survives a compaction and a test can set it up." — `00-ideation/ideation.md:148`
  - "| Are the scheduling tools offered in Desktop sessions? | conductor (live test in a Desktop session) | deferred | 20-plan, first task |" — `00-ideation/ideation.md:190`
  - "`CLAUDE_CODE_DISABLE_CRON=1` disables the scheduler: `CronCreate` and `/loop` become unavailable and scheduled tasks stop firing; `CronList` and `CronDelete` stay available while `.claude/scheduled_tasks.json` holds tasks" — `00-ideation/research/R-001-host-scheduling-usage-clock.md:32`
  - "on any host that offers the scheduling tools (Claude Code), a gate or round answer counts only through the question tool, always" — `00-ideation/questions-log.md:105`
- **Why it matters:**
  - **Two readings.** "Host" can mean every Claude Code session, where the Claude Code package carries the rule. It can also mean a session whose tool list holds the scheduling tools.
  - **Where they differ.** In Desktop sessions, if the live test of §11 finds the tools absent there; Desktop is P-01's host for the usage tool (assumption 2). And with `CLAUDE_CODE_DISABLE_CRON=1`, where `CronList` and `CronDelete` can remain without `CronCreate`.
  - **The effect.** In the first reading, typed answers never count on Claude Code. In the second, they count in those sessions.
  - **Why it matters now.** The spec's condition and its test setup differ by reading, and the spec is written before the live test, which §11 places in 20-plan.
- **Suggested fix:** state the reading in "Words used here". "Every Claude Code session, whatever its tool list" matches "(Claude Code)" and "always" in P-01's answer, and needs no live test. If the tool list is meant instead, name the tool whose presence decides (`CronCreate`) and show the choice at G1.
- **Status:** open

## Rubric
Applied to the set re-reviewed in this pass (`reviewed_ids` and the sections listed at the top).

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | n/a: §2 unchanged in 0.3.0 (pass at 0.2.0) |
| ideation | I2 Goals measurable | CR-15 |
| ideation | I3 Non-goals and the scope boundary explicit | CR-14, CR-16 |
| ideation | I4 Every material decision has a DEC with ≥ 2 presented options | pass |
| ideation | I5 Open questions classified blocking / deferred with an owner | pass |
| ideation | I6 Key risks and assumptions listed | CR-12 |
| ideation | I7 Brownfield: baseline survey exists and is cited | pass |
| ideation | I8 Sources cited for external claims | pass |
| ideation | I9 Q&A answers logged verbatim, including embedded instructions | pass |
| ideation | I10 Profile (lite/full) confirmed by P-01 | pass |

**Reasons for the passes:**
- **I4:** Q-scheduled-03 and Q-order-01 each presented two options with their cost (`questions-log.md:104-106`, `:114-116`). The lite profile keeps decisions in the log, and §7 indexes both (`ideation.md:131-132`).
- **I5:** every §11 row is deferred with an owner and a phase, including the new VS Code row (`ideation.md:191`). Both blocking questions of round 5 are answered.
- **I7:** the survey's gap and the cartographer's delta pass at spec step 2 stand (`ideation.md:113-115`). CR-14 adds two eval files to that pass.
- **I8:** assumption 4 says it was not researched, and assumption 5 names an observation. Neither cites a source that does not hold the fact (CR-7 and CR-13 resolved).
- **I9:** round 5 is logged with options, sources and the answers verbatim, with "Extracted instructions: none" (`questions-log.md:99-119`). The answers carry no text beyond the labels.
- **I10:** Q-size-01 stands, and the size rule of §5 is unchanged (`ideation.md:111-112`). CR-15 would add the eval runner to the places touched; the rule to ask P-01 at the spec covers it.

## Verdict
**go**

There are no blockers. P-01's answers to Q-scheduled-03 and Q-order-01 are logged and carried into the ideation. They resolve CR-10 and CR-11, the major of 0.2.0. CR-7 and CR-13 are resolved as well.

One major should be fixed before G1, or shown to P-01 at the gate:
- **CR-14:** the host rule changes CHG-001's plain-text fallback on Claude Code: C001-REQ-222, C001-IF-05 `questions.md` §3 item 2 and C001-TS-226. §5 does not list these items.

The three minors are fixes to the artifacts:
- **CR-12:** a round has no way out, and an absent question tool is not covered.
- **CR-15:** the eval needs a second prompt, which the runner cannot send.
- **CR-16:** the reading of "scheduling host".

None needs a P-01 answer if CR-16 takes the reading that matches P-01's wording ("(Claude Code)", "always"). Show at G1, under "What to look at":
- the unobserved half of assumption 5 (CR-13 status);
- the over-limit requirement estimate (CR-8).
