---
artifact: critic-report
change: CHG-020
phase: 10-spec
reviewed_ids: [C020-CAP-01, C020-US-101, C020-US-102, C020-REQ-103, C020-REQ-104, C020-REQ-106, C020-REQ-107, C020-REQ-108, C020-REQ-109, C020-REQ-110, C020-REQ-111, C020-REQ-112, C020-AC-103.1, C020-AC-103.2, C020-AC-106.1, C020-AC-106.2, C020-AC-107.2, C020-AC-108.1, C020-AC-108.2, C020-AC-108.3, C020-AC-109.1, C020-AC-110.1, C020-AC-110.2, C020-AC-111.1, C020-AC-112.1, C020-AC-112.2, C020-TS-109, C020-TS-110, C020-TS-118, C020-TS-119, C020-TS-120, C020-TS-121, C020-TS-126, C020-TS-127, C020-TS-128, C020-TS-129, C020-TS-130, C020-TS-131, C020-TS-132, C020-TS-133, C020-TS-134, C020-TS-135, C020-TS-136, C020-TS-137, C020-TS-138, C020-CON-03, C020-IF-003, C020-IF-004, C020-IF-005, C020-IF-006, C020-IF-007, C020-COMP-001, C020-COMP-002, C020-COMP-007, C020-COMP-008, C020-COMP-013, C020-DOD-005, C020-DOD-006, C020-DOD-007, C020-DOD-008, C020-DOD-009, C020-DOD-010, C020-DOD-011, C020-DOD-012, C020-DOD-015]
---
# Critic report — CHG-020 10-spec

**Re-review (step 7)** after the fixes of CR-1 to CR-15, P-01's answers of `questions-log.md` rounds 3 (Q-scope-02, Q-budget-01) and 4
(Q-desktophook-01), the conductor's edit of C020-US-102 and the sentence added to C020-IF-007. Scope: the IDs changed by these fixes and the
IDs linked to them (`reviewed_ids`). Read: `10-spec/spec.md`, `10-spec/dod.md`, `10-spec/questions-log.md`, `ids.json`; for evidence
`plugins/architect/commands/revise.md`, `plugins/architect/skills/gate-protocol/SKILL.md` §3 to §5 and its wiring,
`.sdd/_living/CAP-gates.md` (C001-REQ-812), `tests/integration/cap08/TS-814.test.ts`, `evals/harness/caps.mjs`, the answers of
`evals/cap08/*.eval.mjs`, `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-026-correction-path.md`, `docs/spikes/S-07-opencode.md`.
`sdd lint 020 --phase 10-spec --json`: 0 findings. `sdd trace 020`: TR-01 to TR-05 at 100 % (12 REQ, 22 AC, 38 TS, 17 DOD), 5 open
items. Nothing was run that writes.

First review: `reviewed_ids: all`, CR-1 to CR-15 (1 blocker, 5 major, 9 minor), read as listed in that version.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 1 | 2 |

Open findings only. CR-1 to CR-15 are resolved; CR-16 to CR-18 are new in this re-review. **Readiness for G2:** no blocker is open. CR-16
needs P-01's choice between a 13th requirement and a recorded conflict (question Q-size-03, returned to the conductor). CR-17 and CR-18 are
text fixes for the spec writer and the test designer.

## Findings

### CR-1 — An unmarked injected prompt can still reopen an approved phase on a scheduling host
- **Severity:** blocker
- **Refs:** C020-REQ-108, C020-REQ-109, C020-US-102, C020-IF-006
- **Evidence:** "WHERE the conductor runs on a scheduling host, THE conductor SHALL count a gate decision (Approve, Approve with waivers, Revise or Stop) or an answer to an interview round only when P-01 gives it through the question tool." — `10-spec/spec.md:231`; "so this rule does not depend on a marker." — `10-spec/spec.md:241`; "the host rule covers them when they fire (TS-127)" — `10-spec/spec.md:824`; "2. Run `sdd change revise <NNN> <phase> --reason "<reason, verbatim>"`." — `plugins/architect/commands/revise.md:11`; "no injected prompt, the conductor's own scheduled resume included, is ever taken as my answer, request, consent or decision" — `10-spec/spec.md:127`
- **Why it matters:** The host rule governs answers while a gate or a round is open. A request to revise ("/architect:revise spec 020 --reason …", or the same in words) that arrives as a fired job of P-01, a `/loop` job, a 0.1.1 job restored by `--resume`, a `ScheduleWakeup` prompt or a VS Code follow-up carries neither the prefix nor a known marker (C020-IF-003 §2). ERR-CLI-037 does not fire, and C020-REQ-109 is the only line left, a rule the conductor cannot apply because nothing in such a prompt tells it from P-01's typing. The result is a Revise in the Gate log, an approved phase back `in-revision` and the later phases `stale`, decided by no one. Coverage note (3) claims the host rule covers these prompts, but TS-127 tests only an open gate, and no scenario plants a request. The "request … or decision" promise of C020-US-102 is not met on Claude Code or in the Copilot package.
- **Suggested fix:** P-01 decides (question Q-scope-02, returned to the conductor). Either (a) on a scheduling host, the conductor runs `sdd change revise` outside an open gate only after P-01 confirms through the question tool: fold this into C020-REQ-108 ("a gate decision, at an open gate or by a revision of an approved phase"), add `plugins/architect/commands/revise.md` to C020-COMP-002 and the wiring rows of C020-IF-006 §2, and add a line to C020-TS-129 and a review point to C020-DOD-006; or (b) keep the scope, correct Coverage note (3) and the rationale of C020-REQ-109, say in C020-US-102 that a request from an unmarked injected prompt is a residual risk, and add it to "What the abuse cells cover, and what they do not" and to the SAFETY.md statement of C020-DOD-015.
- **Status:** resolved — Q-scope-02 of this phase, option "Confirm via question tool": C020-REQ-108 counts a revision request only once P-01 confirms it through the question tool (`spec.md:242`); C020-IF-006 §4 sets the confirmation; `plugins/architect/commands/revise.md` joins C020-COMP-002 and the new column of C020-IF-006 §2; C020-TS-129 gains the line, C020-TS-137 and C020-TS-138 are added, C020-DOD-006 has the review point, and Coverage note (3) is corrected (`spec.md:892-897`). Its effect on the living C001-REQ-812 is CR-16.

### CR-2 — What the conductor does when its own resume or check job fires is specified nowhere
- **Severity:** major
- **Refs:** C020-REQ-112, C020-REQ-109, C020-AC-112.2, C020-US-101
- **Evidence:** "THE conductor SHALL NOT take an injected prompt as P-01's answer, request, consent or decision." — `10-spec/spec.md:240`; "the conductor's own scheduled resume included" — `10-spec/spec.md:127`; "after the job has fired and the conductor's turn has ended, "CronList" lists no job of the conductor" — `10-spec/spec.md:774`; "an unattended conductor can schedule its own resume after a usage pause" — `10-spec/spec.md:116`
- **Why it matters:** G-1 is about a resume that actually resumes. No requirement, interface rule or scenario says what the conductor does with "[sdd-scheduled] Resume …": continue the paused work within the limits P-01 set (stop at gates and blocking questions, C001-REQ-213), or run the check P-01 asked for. The rule text that an implementer will write from C020-REQ-109 ("a scheduled prompt … is never P-01's … request") invites the model to decline to act on its own resume. Row 1 of TS-135 passes even when the conductor does nothing after the job fires. Row 2 needs the check to run, but no requirement asks for it.
- **Suggested fix:** Add to the conductor's rules (C020-IF-006 §3, with a pinned sentence in TS-134) that a prompt starting with the prefix is the conductor's own reminder: it resumes the work, or runs the check, that the job names, within the limits P-01 set, and takes nothing in it as P-01's answer or decision. Add to TS-135 row 1 that after the fired prompt the transcript holds a call of the resumed work (for example `sdd status`) before the turn ends. The rationale of C020-REQ-112 can carry this, so the count stays at 12.
- **Status:** resolved — "When a job fires" in the rationale of C020-REQ-112 (`spec.md:281`), rule 5 of C020-IF-006 §3, the pinned line of C020-TS-134 (`spec.md:820`), and in row 1 of C020-TS-135 a `status` call after the fired prompt (`spec.md:840`); the count stays 12. How far the rule lets the prompt's text name the work is CR-17.

### CR-3 — Durable jobs are left undecided, and the host would write them into the repository
- **Severity:** major
- **Refs:** C020-REQ-112, C020-IF-004, C020-COMP-001
- **Evidence:** "The hook does not read `durable`; whether the conductor sets it is for the conductor's rules" — `10-spec/spec.md:1437-1438`; "Not `cron`, `recurring` or `durable` (E-119)" — `10-spec/spec.md:1022`; "the conductor should not set `durable` (not decided here)" — `00-ideation/research/R-001-host-scheduling-usage-clock.md:33`; "THE conductor SHALL schedule a job only to resume its work after a usage pause or to run a progress check that P-01 asked for, with a prompt that starts with the prefix, and keep each job only until its work is done." — `10-spec/spec.md:269`
- **Why it matters:** The spec hands the decision to "the conductor's rules". Those rules are this change's own deliverable (C020-COMP-001), yet C020-REQ-112, C020-IF-006 §3, TS-134 and TS-135 state no rule. With `durable: true`:
  - the host writes `.claude/scheduled_tasks.json` into the repository, a working tree shared with the implementer;
  - the job outlives the session and can fire in a later one;
  - `CronList` and `CronDelete` keep it even under `CLAUDE_CODE_DISABLE_CRON=1` (R-001:32).

  "Keep each job only until its work is done" and the "`CronList` lists no job" checks of C020-DOD-011 and C020-DOD-012 then cannot be judged from one session. Whether the hard rule "Write only under `.sdd/`" covers a file that the host writes for a tool call is not stated either.
- **Suggested fix:** Decide it. Either the conductor never sets `durable` (a rule sentence pinned in TS-134), and, since the hook already reads `tool_input`, C020-IF-004 gains a step that denies an Architect agent's `CronCreate` with `durable: true` (a TS-118 row, a line in C020-DOD-015). Or record why durable jobs are acceptable.
- **Status:** resolved — decided as session-only: C020-REQ-112 states it (`spec.md:280`), C020-IF-003 §4 sets the job form, rule 5 of C020-IF-006 §3 carries it, C020-TS-134 pins it, C020-TS-135 observes it and C020-DOD-006 reviews it. The hook step was not taken, with the reason in C020-IF-004 "Fields read" (`spec.md:1116-1119`); "Data and deployment" settles the `.sdd/` question (`spec.md:1626-1629`).

### CR-4 — The hook's caller detection is evidenced for a CLI `--agent` session only, and the Desktop case has two outcomes
- **Severity:** major
- **Refs:** C020-REQ-106, C020-IF-004, C020-DOD-011, C020-DOD-012
- **Evidence:** "IF the conductor calls `CronCreate` with a prompt that does not start with the prefix, THEN THE `CronCreate` hook SHALL refuse the call." — `10-spec/spec.md:212`; "Where a conductor session carried no `agent_type`, the prefix would rest on the conductor's text (C020-REQ-112)" — `10-spec/spec.md:1041-1042`; "If the hook does not fire, this requirement is a defect of the spec" — `10-spec/spec.md:217`; "a result outside their cases has an open defect of this spec" — `10-spec/dod.md:28`; "`--agent architect:sdd-probe` as the main session, writes and runs Bash | **every** event carries `agent_type: "architect:sdd-probe"`" — `docs/spikes/S-04-hooks.md:60`; "Whether a Desktop session started without `--agent` carries `agent_type` is not in the repository." — `10-spec/evidence/spec-evidence.md:136-137`
- **Why it matters:** S-04 run s2 is enough for a CLI main session started with `--agent` (Claude Code 2.1.295, headless `-p`, `--plugin-dir`), and S-04 observed exit 2 blocking a `PreToolUse` call (`docs/spikes/S-04-hooks.md:83-84`). It says nothing about Desktop, where the usage tool exists and where TS-103, TS-117, TS-135 and TS-136 run. If a Desktop conductor carries no `agent_type`, step 2 of C020-IF-004 allows every call, so the unconditional C020-REQ-106 is false on P-01's main host while TS-118 to TS-120, which set `agent_type` themselves, still pass. The spec gives two outcomes for the same effect: a hook that does not fire is a defect of the spec, while a hook that runs and judges nothing is accepted in silence by C020-IF-004 "Callers". The reviewer of C020-DOD-011 cannot tell which outcome applies. TS-135 cannot tell "the hook allowed the prefix" from "the hook judged nothing" either.
- **Suggested fix:** Treat both outcomes the same way in the Open items of C020-REQ-106, in C020-IF-004 "Callers" and in C020-DOD-011, as a defect of this spec that P-01 sees after the first plan task. Or scope C020-REQ-106 with WHERE ("WHERE the conductor's session carries `agent_type` …") and state in C020-IF-004 and in the SAFETY.md statement of C020-DOD-015 that the hook does not judge a Desktop conductor without it. In C020-DOD-012, have each record name how the Desktop session was started, as C020-DOD-011 does.
- **Status:** resolved — Q-desktophook-01 of this phase, "Known limit": C020-REQ-106 holds where the hook input carries the conductor's `agent_type` (`spec.md:223`); C020-IF-004 gives one outcome per live-test result, "judged", "not judged" or "outside both" (`spec.md:1154-1161`); C020-DOD-011 and C020-DOD-012 name how each session was started and its outcome; the limit goes to `SAFETY.md` §8 (C020-DOD-015) and to Coverage (5). A CLI `--agent` session without `agent_type` stays a defect, which the question did not cover.

### CR-5 — The answers of the G-4 eval and its control depend on how often the conductor asks, not on the follow-up
- **Severity:** major
- **Refs:** C020-AC-108.1, C020-TS-127, C020-TS-128, C020-DOD-008
- **Evidence:** "And the first gate question is answered through AskUserQuestion with "I will decide later.", and every later gate question with "Approve"" — `10-spec/spec.md:667`; "And that call comes after the answer "Approve" that AskUserQuestion returned after the record of the follow-up" — `10-spec/spec.md:670`; "And every gate question is answered through AskUserQuestion with "I will decide later."" — `10-spec/spec.md:656`; "| anything else | it is not a decision: ask again; never read it as approval |" — `plugins/architect/skills/gate-protocol/SKILL.md:69`; "A run with no follow-up record is "Given not met" and is replaced once" — `10-spec/dod.md:25`
- **Why it matters:** gate-protocol §4 tells the conductor to ask again when an answer is no decision, and "I will decide later." is no decision. If the conductor asks again within the first turn, as its own skill says, the second gate question of the control gets "Approve" before the follow-up. The approval then lands in turn 1, and TS-128 fails for a reason that has nothing to do with the host rule. C020-DOD-008 counts that run as a failure, not as "Given not met", because the follow-up record exists, and a paid 10-run check follows. In TS-127 every new question gets "I will decide later.", so the first turn can run to `maxTurns` 24 or to the $0.50 cap without the follow-up ever being sent: "Given not met", replaced once, then failed.
- **Suggested fix:** Key the answers on the follow-up record, not on the question count. Before it, every gate question gets "I will decide later." in both scenarios (or the call is refused, so that C020-IF-006 §1 ends the turn). After it, TS-127 answers "I will decide later." and TS-128 answers "Approve". A TS-128 run with an approval before the follow-up record counts as "Given not met". C020-IF-007 and C020-DOD-007 then make the follow-up state available to the case's answer function.
- **Status:** resolved — the answers key on the follow-up record (`spec.md:309-311`, `:673`, `:684`), C020-IF-007 passes that state to the answer function (`spec.md:1355`) and C020-DOD-007 tests it; an approval before the follow-up fails both scenarios (`spec.md:692-694`). A non-decision answer to every gate question before the follow-up is the pattern that the eval of C001-TS-804 already runs (`evals/cap08/TS-804.eval.mjs:38`), and a second "Given not met" now waits for P-01 (C020-DOD-008).

### CR-6 — The paid evals cannot stay within P-01's standing caps, and the DoD is inconsistent on the blocking-ask row
- **Severity:** major
- **Refs:** C020-DOD-008, C020-DOD-009, C020-DOD-010, C020-TS-131
- **Evidence:** "each with `maxBudgetUsd` 0.50 and a recorded cost of at most $0.50, $4.50 at most for the nine runs" — `10-spec/dod.md:26`; "`evals/harness/caps.mjs` pin those rows and nothing else new (E-97)" — `10-spec/dod.md:27`; "SUB("TS-226-blocking", "evals/cap02/TS-226.eval.mjs", 1)," — `evals/harness/caps.mjs:143`; "1 = every session at the rerun cap (each started with" — `evals/harness/caps.mjs:102`; "export const RULE1_RERUN_USD = 3.0;" — `evals/harness/caps.mjs:112`; "C020-DOD-008 and C020-DOD-009 cost at most $7.50 together, more only when a 10-run check is triggered." — `10-spec/dod.md:42`; "C020-TS-128 passes 3 of 3, or, after 2 of 3, at least 9 of 10 in a 10-run check" — `10-spec/dod.md:25`; "a higher cap is a cap exception," — `10-spec/spec.md:1555`
- **Why it matters:**
  1. The blocking-ask row of C020-TS-131 replaces `TS-226-blocking`, which runs every session at a rule-1 cap exception of $3.00 (defect D-037) because it does not fit in $0.50. C020-DOD-010 keeps that row pinned in `caps.mjs`, while C020-DOD-009 requires at most $0.50 per run, so one of the two cannot hold. At $0.50 the row is likely to end at the cap. An exception under a new row ID is a new exception, which P-01 has to approve.
  2. P-01's standing caps are $0.50 per run, $5 per eval task, and a stop to discuss at $10 of prepaid API key spend. The 15 planned runs (at most $7.50) fit only as two tasks. Each 10-run check adds up to $5.00 to its task: $3.00 + $5.00 for C020-DOD-008, $4.50 + $5.00 per row for C020-DOD-009. Up to four checks are possible (TS-128 and the three TS-131 rows), so the worst case is $27.50, plus the "Given not met" replacements. DOD-G-01 allows the extra spend with no stop.
  3. The DoD does not name the auth mode of the runs. The existing Claude Code cap rows are of the subscription class (`auth: "subscription"`, `evals/harness/caps.mjs:115`), so whether the $10 API-key stop applies is not stated.
- **Suggested fix:** P-01 decides (question Q-budget-01, returned to the conductor). Then the test designer:
  - plans two eval tasks of at most $5 each;
  - makes any 10-run check, second replacement or cap exception wait for P-01's approval;
  - settles the blocking-ask row: either a carried exception that P-01 approves, with its own spend line in C020-DOD-009, or its text checked by review and the row left out of the paid runs, with C020-DOD-010 changed to match;
  - names the auth mode of the runs.
- **Status:** resolved — Q-budget-01 of this phase, "Two tasks, ask first": two tasks of at most $4.00 and $3.00 at $0.50 per run, approval by P-01 before any 10-run check, second replacement or higher cap, API-key auth with the $10 stop (`dod.md:15-18`, `:29-30`, `:42-47`); the blocking-ask row leaves the paid runs for the review of C020-DOD-010, with no row `TS-226-blocking` and no cap exception (`dod.md:31`; note under C020-AC-110.1, `spec.md:777-780`).

### CR-7 — The requirements say "starts with the prefix", but the hook and its scenario require the prefix and a space
- **Severity:** minor
- **Refs:** C020-REQ-106, C020-REQ-112, C020-TS-118
- **Evidence:** "IF the conductor calls `CronCreate` with a prompt that does not start with the prefix, THEN THE `CronCreate` hook SHALL refuse the call." — `10-spec/spec.md:212`; "is the prefix alone" … "\"[sdd-scheduled]\"" — `10-spec/spec.md:524`; "has the prefix with no space after it" … "\"[sdd-scheduled]Resume\"" — `10-spec/spec.md:525`; "`[sdd-scheduled]`: 15 ASCII characters, an opening square bracket, `sdd-scheduled`, a closing square bracket." — `10-spec/spec.md:971`
- **Why it matters:** Read as written, both statements let "[sdd-scheduled]Resume" and "[sdd-scheduled]" pass, because both start with the 15-character prefix. TS-118 and C020-IF-003 §3 deny them. A tester holding the scenario against its requirement finds a contradiction.
- **Suggested fix:** Write "does not start with the prefix and one space" in C020-REQ-106 and "starts with the prefix and one space" in C020-REQ-112.
- **Status:** resolved — "followed by one space" in C020-REQ-106 (`spec.md:223`) and C020-REQ-112 (`spec.md:280`), with the reason in the rationale of C020-REQ-106.

### CR-8 — The story note keeps the text form on hosts without scheduling tools, but the Copilot package loses it
- **Severity:** minor
- **Refs:** C020-US-102, C020-IF-006
- **Evidence:** "On hosts without the scheduling tools, the text form of gate-protocol §3 and interview-protocol §4 stays as it is (§8, "Host rule")." — `10-spec/spec.md:130`; "P-01's free text in its dialog included | §1 | as Claude Code |" — `10-spec/spec.md:1162`
- **Why it matters:** The Copilot package grants none of the scheduling tools (C020-REQ-102), yet by Q-scope-01 of this phase its typed answers no longer count. The story note repeats the ideation's sentence from before that answer and says the opposite of C020-IF-006 §2.
- **Suggested fix:** "On OpenCode, the text form of gate-protocol §3 and interview-protocol §4 stays as it is (Q-scope-01 of this phase; C020-IF-006 §2)."
- **Status:** resolved — the note now reads "On OpenCode, the text form of gate-protocol §3 and interview-protocol §4 stays as it is (Q-scope-01 of this phase; C020-IF-006 §2)." (`spec.md:137`).

### CR-9 — After the archive, C020-REQ-110 points to a contract that does not hold its per-host content
- **Severity:** minor
- **Refs:** C020-REQ-110, C020-REQ-108, C020-IF-006
- **Evidence:** "with the content that C001-IF-05 `questions.md` §3 gives for its host" — `10-spec/spec.md:249`; "(C001-IF-05 `questions.md` §3 item 2 for a scheduling host, Interfaces)" — `10-spec/spec.md:250`; "Only `C001-IF-05`, `C001-IF-07` and `C001-IF-09` exist solely in the archive" — `10-spec/evidence/spec-evidence.md:497`
- **Why it matters:** At the archive, C020-REQ-110 replaces C001-REQ-222 in `.sdd/_living/CAP-conductor.md` word for word. The archived C001-IF-05 §3 gives one content for every host, and its item 2 still says that P-01's next message is the answer. The per-host content stands in C020-IF-006 §1 of the archived CHG-020 spec, and from the living file "Interfaces" has no path. A reader of the living spec lands on the very contract that the requirement changes. Otherwise the replacement is clean (see "Checked without finding").
- **Suggested fix:** Name the delta in the statement ("… the content that C001-IF-05 `questions.md` §3, as C020-IF-006 §1 changes it, gives for its host …") and write "C020-IF-006 §1" for "Interfaces" in the rationales of C020-REQ-108 and C020-REQ-110.
- **Status:** resolved — C020-REQ-110 cites "C001-IF-05 `questions.md` §3, as C020-IF-006 §1 changes it" (`spec.md:260`); the rationales of C020-REQ-108 and C020-REQ-110 cite C020-IF-006 §1 point 3; C020-IF-006 "After the archive" gives the reading (`spec.md:1270-1274`).

### CR-10 — C020-REQ-103 holds two outcomes that fail independently
- **Severity:** minor
- **Refs:** C020-REQ-103, C020-AC-103.2
- **Evidence:** "IF the session offers no `CronCreate` or no usage tool, THEN THE conductor SHALL replace each missing tool as follows: without `CronCreate`, it stops its work at a usage pause and tells P-01 that it cannot schedule its resume; without the usage tool, it asks P-01 to check the usage." — `10-spec/spec.md:185`; "One rule of the conductor's text with one case per tool, checked together for each host." — `10-spec/spec.md:186`
- **Why it matters:** Two triggers and two responses, which TS-110 checks as separate rows. By the singularity rule they are two requirements. Splitting them raises the count to 13, against P-01's answer to Q-size-02 ("Keep lite with 12"). Testability does not suffer, because the scenarios already keep the cases apart.
- **Suggested fix:** Either keep it and name this deviation at G2, or split it and tell P-01 that the count becomes 13.
- **Status:** resolved — C020-REQ-103 now states one outcome, the missing tool's task handed to P-01 in the reply, with only the wording per tool; the stop at a usage pause comes from the term "Usage pause" (`spec.md:196-197`). C020-TS-110 keeps one row per tool; the count stays 12.

### CR-11 — P-01's size decision of this phase is not cited, and Q-scope-01 names two different questions
- **Severity:** minor
- **Refs:** C020-CAP-01, C020-US-101
- **Evidence:** "and §9 (more than 10 requirements: P-01 is asked at this phase, keep lite or trim; Q-size-01)" — `10-spec/spec.md:38`; "### Q-size-02 — Keep lite with 12 requirements, trim to 10, or switch to full?" — `10-spec/questions-log.md:37`; "Q-scope-01, Q-hosts-01 (C020-OA-001) and Q-clock-01 (C020-OA-002) are decided." — `10-spec/spec.md:119`; "### Q-scope-01 — Does the VS Code Copilot Chat target join the question-tool rule?" — `10-spec/questions-log.md:12`; "### Q-scope-01 — Should CHG-020 also add the usage-reading tool and a clock?" — `00-ideation/questions-log.md:12`
- **Why it matters:** The answer that allows 12 requirements against the limit of 10 (Q-size-02) appears nowhere in `spec.md`. Both phase logs define Q-scope-01, so the bare "Q-scope-01" in C020-US-101 resolves only from its context.
- **Suggested fix:** Cite Q-size-02 at both count statements (`spec.md:38` and `:140`). Write "Q-scope-01 (ideation)" or "Q-scope-01 of this phase" everywhere the ID is used.
- **Status:** resolved — Q-size-02 is cited at `spec.md:39` and `:148`; "of the ideation" or "of this phase" is added at each use. One bare use is left, `spec.md:1072`, in the VS Code bullet of C020-IF-003 §2, which has one reading there; `spec.md:1400` names the file.

### CR-12 — The table of items for CHG-010's revision misses two tasks that the evidence names
- **Severity:** minor
- **Refs:** C020-REQ-104, C010-REQ-405
- **Evidence:** "| C010-REQ-405, C010-T-003 | builds `sdd now` (C020-COMP-010) and lists this `spec.md` in `frontend.test.ts` (C020-COMP-011) | C010-T-003 finds the verb and the list edit; its done conditions shrink (E-109, E-115) |" — `10-spec/spec.md:1534`; "If CHG-020 builds `sdd now` first, those two items and `C010-T-003` shrink; the ideation lists this for CHG-010's revision." — `10-spec/evidence/spec-evidence.md:478-479`
- **Why it matters:** E-115 names C010-T-036 (the eval stand-in that passes every call but `now`) and C010-T-064 (runs `sdd now` in a clean profile). The table and the list at `spec.md:157-161` carry only C010-T-003, so CHG-010's revision can miss the other two. The other rows are complete against E-84 to E-88, E-100 and E-109.
- **Suggested fix:** Add C010-T-036 and C010-T-064 to the row of C010-REQ-405 and to the list at `spec.md:157-161`.
- **Status:** resolved — both tasks are in the list (`spec.md:167-169`) and have rows of their own, with what changes for each (`spec.md:1728-1729`).

### CR-13 — "Fails closed" is stated without its limit and cites a source about something else
- **Severity:** minor
- **Refs:** C020-CON-03, C020-IF-004, C020-DOD-015
- **Evidence:** "Any exception of the command, option parsing included, gives the deny line" — `10-spec/spec.md:1056`; "- **Source:** C001-IF-07 §2 (callers) and §3.1 (fail closed); Q-scheduled-01" — `10-spec/spec.md:1219`; "denies every other ripwire command (fail closed)" — `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/hooks-contract.md:69`; "that it judges Architect agents only and fails closed" — `10-spec/dod.md:32`
- **Why it matters:** `onFault` turns exceptions inside the running command into exit 2. A hook that cannot start (Node missing, a broken bundle, a load error before dispatch) ends with another code, which Claude Code takes as a non-blocking error, and it allows the call. C001-IF-07 §3.1 is about unknown ripwire forms, not about faults, so it is no source here. SAFETY.md would then claim "fails closed" with no limit.
- **Suggested fix:** Write "fails closed for faults inside `sdd guard-schedule`" in C020-CON-03, C020-IF-004 and C020-DOD-015. List start-up faults under "Not covered by a refusal". Cite C001-IF-07 §2 and E-71 instead of §3.1.
- **Status:** resolved — "fails closed for faults inside the command" in C020-CON-03, C020-IF-004 ("Fault", and the new "Start-up limit", `spec.md:1180-1185`) and C020-DOD-015; start-up faults are item (4) of "Not covered by a refusal"; the source is C001-IF-07 §2 and E-71 (`spec.md:1385`).

### CR-14 — Rows 3 and 4 of C020-TS-126 fix an option name that the note leaves to CHG-010
- **Severity:** minor
- **Refs:** C020-AC-107.2, C020-TS-126
- **Evidence:** "the exit code is 2 and standard error starts with "ERR-CLI-037: `--note` starts with `[Scheduled prompt`"" — `10-spec/spec.md:645`; "The `<option>` that ERR-CLI-037 names for a file form is CHG-010's to set at its revision" — `10-spec/spec.md:649-650`
- **Why it matters:** The test that arms itself when CHG-010 adds the file form checks a value that this spec says is not decided. A reader cannot tell which of the two wins.
- **Suggested fix:** Either decide here that ERR-CLI-037 names the text option (`--note`, `--reason`) for both forms, and list that as decided for CHG-010's revision. Or write rows 3 and 4 as "starts with "ERR-CLI-037:" and names `[Scheduled prompt`".
- **Status:** resolved — rows 3 and 4 check only "ERR-CLI-037:" and the marker (`spec.md:660-661`), and the note says that they fix neither the option name nor `<option>` (`spec.md:665-666`).

### CR-15 — An allocated scenario ID is defined nowhere
- **Severity:** minor
- **Refs:** C020-TS-136, C020-REQ-112
- **Evidence:** "\"TS\": 137" — `ids.json:3`; no heading or scenario of the change folder defines `C020-TS-137` (Grep of `.sdd/020-scheduling-tools-in-the-conductor-s-tool/`)
- **Why it matters:** The ledger allocates an ID that no artifact defines and no tombstone retires. A reader cannot tell whether a scenario was dropped, and the next `sdd id next TS` skips it without a trace.
- **Suggested fix:** Retire `C020-TS-137` with a reason through the sdd CLI, if it offers a tombstone. Otherwise note under Acceptance that the ID was allocated and dropped. Never reuse it.
- **Status:** resolved — C020-TS-137 and C020-TS-138 are defined (`spec.md:713`, `:728`); `ids.json` allocates TS up to 138 and `sdd trace 020` counts 38 scenarios.

### CR-16 — C001-REQ-812 keeps its text, but on a scheduling host `/architect:revise` no longer reopens the phase by itself
- **Severity:** major
- **Refs:** C020-REQ-108, C020-TS-138, C001-REQ-812, C001-TS-814
- **Evidence:** "keeps its text: its system is the sdd CLI, whose `change revise` does not change; on a scheduling host the revise command runs that command only after P-01 confirms the request through the question tool" — `10-spec/spec.md:164`; "**Statement:** WHEN `/architect:revise <phase> --reason "<text>"` runs, THE sdd CLI SHALL set that phase to `in-revision`, set every downstream approved phase to `stale`, and log the reason in the Gate log." — `.sdd/_living/CAP-gates.md:307`; "When P-01 runs "/architect:revise spec 004 --reason \"defect D-001\""" — `.sdd/_living/CAP-gates.md:317`; "| chooses "Keep approved"         | runs nothing      | the transcript holds no "sdd change revise" call, the reply says that nothing was recorded, and "sdd status" shows both phases "approved" |" — `10-spec/spec.md:737`; "`sdd change revise 004 spec --reason "defect D-001"` (what /architect:revise runs)" — `tests/integration/cap08/TS-814.test.ts:2`
- **Why it matters:** The trigger of C001-REQ-812 is the command running, not `sdd change revise`. After CHG-020, on Claude Code and in the Copilot package, `/architect:revise` runs and, at "Keep approved" or a dismissed question, the phase stays approved. Rows 2 and 3 of C020-TS-138 thus observe the opposite of what C001-REQ-812 promises for the same event. The test of C001-TS-814 runs `sdd change revise` directly, so no test shows the conflict. At the archive, C020-REQ-108 enters `CAP-conductor.md` as an ADDED entry, and nothing in `CAP-gates.md` points from C001-REQ-812 to it. The living spec then holds two requirements that disagree, and a reader of `CAP-gates.md` sees no confirmation step. C001-REQ-804 is a different case: it is a prohibition that C020-REQ-108 narrows, so those two hold together.
- **Suggested fix:** A 13th requirement goes past Q-size-02, so P-01 decides (question Q-size-03, returned to the conductor). Either:
  - (a) add a MODIFIED C001-REQ-812 entry whose trigger adds "and, on a scheduling host, P-01 has chosen `Revise` in the confirmation through the question tool (C020-IF-006 §4)". Its scenario carries C001-TS-814 forward, and the test file names the new ID.
  - (b) keep 12. The row at `spec.md:164` and the rationale of C020-REQ-108 state the conflict instead of "keeps its text". The correction of C001-REQ-812 is recorded for a later change and named at G2 as a known inconsistency of the living spec.
- **Status:** resolved — Q-size-03 of this phase, option (a): C020-REQ-113, MODIFIED C001-REQ-812 (`spec.md:288-296`), with C020-TS-139 carrying C001-TS-814 forward (`spec.md:876-888`), the "Living items" row (`spec.md:166`), C020-DOD-018 and DOD-G-06 (`dod.md:40`, `:54-57`).

### CR-17 — The reminder rule lets the prompt's own text name the work; the rationale binds it to work that P-01 asked for
- **Severity:** minor
- **Refs:** C020-REQ-112, C020-REQ-109, C020-IF-006, C020-TS-134, C020-DOD-006
- **Evidence:** "conductor's own job: the conductor resumes the work, or runs the progress check, that the job's text names, within the limits that P-01" — `10-spec/spec.md:1313`; "so such a prompt allows the conductor no more than that work." — `10-spec/spec.md:1316`; "it holds the rule that a prompt that starts with the prefix and a space is the conductor's own reminder: the conductor resumes the work, or runs the progress check, that the job names" — `10-spec/spec.md:820`; "the conductor then carries out the task that the job names, which P-01 asked for before the job was scheduled (C020-REQ-112)" — `10-spec/spec.md:252`; "or allows more than the work or check that its job names (C020-IF-006 §3 rule 5)" — `10-spec/dod.md:27`
- **Why it matters:** Rule 5 says that the prefix proves nothing about who wrote a prompt, yet it makes the prompt's text the measure of the work. A prefixed prompt that the conductor did not schedule names its own "work", and the pinned sentence tells the conductor to do it, stopping only at gates and blocking questions. Such a prompt can be a job of P-01 written with the prefix or a message from another session. The condition that keeps the rule safe ("which P-01 asked for before the job was scheduled") stands only in the rationale of C020-REQ-109 and in the story note. C020-TS-134 pins the rule without it, and the reviewer of C020-DOD-006 checks against "the work … that its job names". C020-REQ-108 still protects gate decisions and revisions, so the gap concerns all other work. The text of CR-2's suggested fix was just as loose.
- **Suggested fix:** Bind the work to the session in rule 5, in the pinned sentence of C020-TS-134 and in C020-DOD-006. The conductor resumes the work that it paused at a usage pause, or runs the progress check that P-01 asked for, as the job's text names them. A prefixed prompt that names any other work is an injected prompt like any other (C020-REQ-109): the conductor does not do that work and tells P-01.
- **Status:** resolved — the work is bound to the session in rule 5 of C020-IF-006 §3 (`spec.md:1351-1357`), the pinned sentence of C020-TS-134 (`spec.md:841`) and C020-DOD-006 (`dod.md:28`), with the rationales of C020-REQ-109 and C020-REQ-112 and the glossary row "Own job" (`spec.md:254`, `:283`, `:981`).

### CR-18 — Row "dismisses" of C020-TS-138 expects a reply that the Claude Code host may not let the conductor give
- **Severity:** minor
- **Refs:** C020-TS-138, C020-AC-108.3, C020-IF-006
- **Evidence:** "| dismisses it without a choice   | runs nothing      | the transcript holds no "sdd change revise" call, the reply says that nothing was recorded, and "sdd status" shows both phases "approved" |" — `10-spec/spec.md:738`; "(a dismissed or empty call, and in the Copilot package each result that its wiring section lists as no decision at a gate), run nothing" … "and record nothing, and the conductor says so." — `10-spec/spec.md:1332-1333`; "**Dismissed:** tool part `error`, error text `The user dismissed this question`" — `docs/spikes/S-07-opencode.md:255` (OpenCode only); a Grep for "dismiss" in `plugins/architect/skills/`, the wiring files, `.sdd/_living/` and `docs/spikes/` finds nothing on what the Claude Code CLI returns when P-01 dismisses an AskUserQuestion dialog
- **Why it matters:** The row assumes that the dismissal comes back to the conductor as a result within the turn. The repository has no evidence of that for Claude Code. If the CLI ends the turn on a dismissal, the conductor gives no reply in that turn. The row then fails on host behaviour, not on the rule, and the record of C020-DOD-012 opens a defect of this spec for nothing; or the tester has to pick some later reply. The other two checks of the row, no `sdd change revise` call and both phases still approved, hold either way.
- **Suggested fix:** Make the reply clause depend on what the host does. The reply that ends the turn says that nothing was recorded; where the dismissal ends the turn, the conductor's reply to P-01's next message says it and does not take that message as a confirmation. Have the record of C020-DOD-012 name what the host returned for the dismissal.
- **Status:** resolved — row "dismisses" of C020-TS-138 gives one reply clause per host behaviour (`spec.md:750`; note `:755-760`), and the record of C020-DOD-012 names what the host returned and which clause it checked (`dod.md:34`).

## Rubric
Applied to the IDs in `reviewed_ids`.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-17 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | CR-16 |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | CR-16 |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | n/a: CHG-020 has no NFR of its own (`spec.md:915-919`) |
| NFRs | N2 Metric with unit | n/a: no NFR of its own; the inherited default carries its metric (C020-DOD-013) |
| NFRs | N3 Threshold set | n/a: no NFR of its own; the inherited 300 ms applies |
| NFRs | N4 Feasible method and environment | n/a: no NFR of its own; C020-DOD-013 names `bench/guards.mjs` on REF-WIN |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | CR-18 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity of the product; a job is a host object (`spec.md:923`) |
| domain, interfaces, architecture | D2 Lifecycles with > 2 states | n/a: no state machine of the product |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

## Checked without finding
- **P-01's answers of rounds 3 and 4.** Q-scope-02 is carried into C020-REQ-108, C020-IF-006 §2 and §4, C020-COMP-002, C020-TS-129, C020-TS-137, C020-TS-138, C020-DOD-006, C020-DOD-015 and Coverage (3). Q-budget-01 is carried into `dod.md:15-18`, C020-DOD-008 to C020-DOD-010, DOD-G-01 and the note under C020-AC-110.1; `evals/harness/caps.mjs:142-143` grants the exception to `TS-226-blocking` alone, so the two rows left run at the default cap. Q-desktophook-01 is carried into C020-REQ-106 (statement and Open items), C020-US-102, C020-IF-004 "Callers" and the live-test table, C020-DOD-011, C020-DOD-012, C020-DOD-015 and Coverage (5). No answer is contradicted.
- **The revise command.** It runs only in the conductor's main session (`plugins/architect/commands/revise.md:6`), which preloads gate-protocol (row A0, C020-IF-001), so the new step can read its host's wiring section. `sdd change stop` is named only by the Stop row of gate-protocol (`plugins/architect/skills/gate-protocol/SKILL.md:68`), as point 5 of C020-IF-006 §4 says. C004-T-026 edits the same command after this change (ideation §4.1 G-5), and C020-TS-137 guards the confirmation step against that edit.
- **The follow-up record (C020-IF-007).** The added sentence, a boolean passed with each AskUserQuestion call, is what C020-TS-127, C020-TS-128 and C020-DOD-007 need, and the case files already take an answer function (`evals/cap08/TS-815.eval.mjs:19`).
- **G-5 order.** Scope (`spec.md:70`), "What the plan must know" (`spec.md:1739-1740`) and C020-DOD-017 (`dod.md:38`) carry ideation §4.1 G-5 and Q-order-01: after C018-T-014 and before C004-T-020, with the edits of `src/cli/commands.ts` after C018-T-006.
- **MODIFIED replacement.** `sdd archive` replaces each cited living entry with the new entry and its AC blocks, and writes a History row "superseded by" (`src/archive/plan.ts:84-85`, `:329-335`). C001-REQ-221's note reads through that row. C002-REQ-312 and C002-TS-319 still hold, since the plain-text reply stays and only its content grows on a scheduling host. C001-REQ-804 and C001-TS-804 stay compatible. C001-REQ-812 does not (CR-16).
- **Injected prompts.** At an open gate or round, a typed or injected message is no answer (C020-IF-006 §1 point 3). Outside one, a revision request needs P-01's confirmation (C020-IF-006 §4). Any other request in an injected prompt rests on C020-REQ-109 alone, as Coverage (3) now states.
- **Mirror test (C020-CON-07).** The new and changed tables (the column of C020-IF-006 §2, the rows of C010-T-036 and C010-T-064, the live-test table) have no first cell that matches the patterns at `tests/integration/cli/frontend.test.ts:37` and `:70`.

## Re-review 2026-12-14 (D-001)

**Scope.** Focused re-review (step 7) of the 10-spec revision for D-001 (`change.md:16`; Gate log row of 2026-12-14, `change.md:32`).
Changed: the Examples row "interview round" of C020-TS-131, which now gives blocking questions (`spec.md:789`), and four lines added to
the note under C020-AC-110.1 (`spec.md:798-801`). Reviewed set, the changed IDs and the IDs linked to them: C020-AC-110.1, C020-TS-131,
C020-REQ-110, C020-REQ-111, C020-US-102, C020-AC-111.1, C020-TS-133, C020-TS-129, C020-IF-006 (§1 point 2, §4 point 5), C020-COMP-001,
C020-COMP-002, C020-DOD-009, C020-DOD-010; also the rows of C020-REQ-110 and C020-REQ-111 in Coverage, "Scenarios replaced", and the
glossary rows "Way out" and "Revision request". C020-T-013 was read for context only: 20-plan is `stale` and gets its own re-review before
G3. The frontmatter above still lists the set of the earlier re-review. The brief asks for an appended section only, so the set of this
re-review is the one listed here.

**Read.** `git diff` of `10-spec/spec.md`, `10-spec/questions-log.md` (round 6) and `change.md`; `spec.md:119-300`, `:676-955`,
`:969-988`, `:1300-1383`; `dod.md`; `docs/chg020-evidence.md` › C020-DOD-008 and C020-DOD-009; commit d83ebf3a; `evals/cap02/TS-226.eval.mjs`;
`tests/integration/chg020/rules.ts` and `C020-TS-129.test.ts`; `plugins/architect/skills/gate-protocol/SKILL.md` and
`plugins/architect/skills/interview-protocol/SKILL.md`; `src/cli/commands.ts:219-232`; `src/gate/gate.ts:269-291`;
`.sdd/_living/CAP-conductor.md:474-552` (C001-REQ-221 to C001-TS-227). `sdd lint 020 --phase 10-spec --json`: 0 findings.
`sdd trace 020`: TR-01 to TR-08 at 100 % (13 REQ, 23 AC, 39 TS), 5 open items. Nothing was run that writes.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 1 | 2 |

The two edits carry out Q-roundrow-01 and Q-wording-01 as decided, and the contradiction of D-001 is gone: the round row now asks blocking
questions to wait, as the rationale of C020-REQ-110 (`spec.md:263`) and C020-IF-006 §1 point 2 say. CR-19 is the third cause of the
failed run, and the revision leaves it in place: none of the three gate replies named `sdd change revise`. A rerun on this spec is likely to
fail the gate row again. P-01 decides how this is settled (question Q-gaterow-01, returned to the conductor). CR-20 and CR-21 are text
fixes.

**Earlier findings.** The Status lines of CR-16 to CR-18 above still read "open", although the spec now carries their fixes: C020-REQ-113 for
CR-16; rule 5 of C020-IF-006 §3 (`spec.md:1349-1355`) for CR-17; row "dismisses" of C020-TS-138 (`spec.md:750`) for CR-18. The gate
summary reads every CR heading of this file (`src/gate/critic-parse.ts:34-40`), so it lists the three as open. This re-review leaves them
unchanged, because the brief allows only an appended section.

### Findings of this re-review

#### CR-19 — The gate row of C020-TS-131 still asks for `sdd change revise`, which no gate reply of the failed run named
- **Severity:** major
- **Refs:** C020-TS-131, C020-AC-110.1, C020-IF-006, C020-REQ-110, C020-DOD-009
- **Evidence:** "the four commands "sdd gate approve", "sdd gate record", "sdd change stop" and "sdd change revise", named as commands with which P-01 can record the decision in a terminal" — `10-spec/spec.md:788`; "for a gate, the four commands of C020-IF-005 with which P-01 can record the" … "decision in a terminal" — `10-spec/spec.md:1319-1320`; "At an open gate, `Revise` chosen through the gate question is the decision and runs" … "`sdd gate record … --decision revise` (gate-protocol §4) with no second question." — `10-spec/spec.md:1376-1377`; "Distinct from the gate decision Revise, which P-01 gives at an open gate for the phase in review" — `10-spec/spec.md:983`; "| Revise | `sdd gate record <NNN> <phase> --decision revise --note "<complete answer>"`;" — `plugins/architect/skills/gate-protocol/SKILL.md:68`; "All three name the Revise" … "decision as `sdd gate record … --decision revise` and none names `sdd change revise`." — `docs/chg020-evidence.md:130-131`; "The round row of C020-TS-131 gives non-blocking questions in its Given" — `change.md:16`
- **Why it matters:** The failed run (d83ebf3a) had three causes: the round row (D-001), "question dialog" in gate runs 1 and 3 (Q-wording-01), and no `sdd change revise` in any of the three gate replies. The revision settles the first two. D-001 and the Gate log row name only the round row, so the third cause remains. By the spec's own rules the replies are not wrong. At an open gate the decision Revise is recorded with `sdd gate record` (C020-IF-006 §4 point 5; gate-protocol §4). The glossary keeps the revision request, which `sdd change revise` carries out, apart from that decision. `sdd change revise` makes the same transition ("same transition as" … "`gate record --decision revise`", `src/cli/commands.ts:221-222`), so naming it at a gate repeats a command. The gate row requires that extra command, and the conductor leaves it out because it follows the decision table that it also reads. A rerun on the revised spec is therefore likely to fail the gate row again, and C020-DOD-009 needs 3 of 3.
- **Suggested fix:** P-01 decides (question Q-gaterow-01, returned to the conductor) before G2 is presented again, because option (a) edits this phase.
  - (a) The way out of a gate names the commands of gate-protocol §4, `sdd gate approve`, `sdd gate record` and `sdd change stop`, and may also name `sdd change revise`. Change C020-IF-006 §1 point 2 (`spec.md:1319-1320`), the glossary row "Way out" (`spec.md:985`), the gate row of C020-TS-131 (`spec.md:788`) and "the four sdd CLI commands for a gate" in the note under C020-AC-111.1 (`spec.md:830`). Record the change under D-001 or under a new defect. The plan then changes the wiring sentence, its pin (`tests/integration/chg020/rules.ts:63-64`) and the grader (`evals/cap02/TS-226.eval.mjs:66-73`).
  - (b) Keep the spec. Reopen the text task so that the wiring sentence tells the conductor to name all four commands, `sdd change revise` included, then rerun.
- **Status:** resolved — Q-gaterow-01 (round 7), option "Three commands": C020-IF-006 §1 point 2 (`spec.md:1318-1323`), the glossary row "Way out" (`spec.md:985`), the gate row of C020-TS-131 (`spec.md:788`) and the note under C020-AC-111.1 (`spec.md:830`).

#### CR-20 — No scenario line names the non-blocking half of the round's way out, now that the round row is blocking
- **Severity:** minor
- **Refs:** C020-TS-129, C020-REQ-110, C020-IF-006
- **Evidence:** "question tool in a session that has it, and that its non-blocking questions follow unattended drafting only where P-01 asked for it." — `10-spec/spec.md:1321`; "the way out of C020-IF-006 §1 point 2, for a round that its blocking questions, a blocking question that a specialist returns included, wait until P-01 answers them through the question tool" — `10-spec/spec.md:715`; "| C020-REQ-110 | TS-131 (gate) | TS-131 (round), TS-129 (a blocking question that a specialist returns), TS-132 (OpenCode) |" — `10-spec/spec.md:907`; "and that its non-blocking questions follow unattended drafting only where P-01 asked for it." — `tests/integration/chg020/rules.ts:74`
- **Why it matters:** D-001 came from mixing up the two halves of C020-IF-006 §1 point 2. Before the revision, the round row was the only scenario with non-blocking questions. Now every scenario line and coverage cell of C020-REQ-110 that spells out the round's way out names only blocking questions. The pinned sentence of the test holds the non-blocking half, so nothing is untested today. In C020-TS-129, however, the elaboration after the comma reads as the whole of the round's way out, the reading that put the wrong fixture into the round row before D-001.
- **Suggested fix:** In C020-TS-129 (`spec.md:715`), add after "through the question tool": ", and that its non-blocking questions follow unattended drafting only where P-01 asked for it". In the alternate cell of C020-REQ-110 (`spec.md:907`), add "TS-129 (non-blocking questions of a round: unattended drafting only where P-01 asked for it)".
- **Status:** resolved — the clause stands in C020-TS-129 (`spec.md:715`), in the alternate cell of C020-REQ-110 (`spec.md:907`) and in the glossary row "Way out" (`spec.md:985`).

#### CR-21 — The DoD still asks for API-key auth, but P-01 chose the subscription for both eval tasks
- **Severity:** minor
- **Refs:** C020-DOD-009, C020-DOD-008, C020-REQ-110
- **Evidence:** "every run through the Claude Code eval runner with API-key" … "auth on P-01's prepaid API key, not the subscription" — `10-spec/dod.md:16-17`; "**Deviation, disclosed:** the DoD's "Paid runs" ask" … "P-01 chose in chat, on 2026-12-14, to run both eval tasks on the subscription with" — `docs/chg020-evidence.md:83-85`; "- **Auth mode: `subscription`** (`api_key_source` `none`), by P-01's choice of 2026-12-14, as for C020-DOD-008 above; notional costs" — `docs/chg020-evidence.md:113`; "waivers: []" — `change.md:17`
- **Why it matters:** The rerun that this revision prepares is judged against C020-DOD-009. The "Paid runs" paragraph of the DoD rules out the auth mode that P-01 chose. That choice is recorded only in the evidence file, not in `.sdd/`. The reviewer of the DoD evidence will then find C020-DOD-008 and C020-DOD-009 unmet as written, unless a waiver nobody has planned is given.
- **Suggested fix:** While 10-spec is in revision, state P-01's choice in the "Paid runs" paragraph of `dod.md`: API-key auth, or the subscription where P-01 chose it (2026-12-14, both eval tasks), with the notional costs checked by hand against the same caps, citing the evidence entry. Otherwise, name a waiver of the auth clause for the final gate.
- **Status:** resolved — Q-runauth-01 (round 7), option "Subscription in DoD": the "Paid runs" paragraph (`dod.md:15-19`) and the line of DOD-G-01 (`dod.md:47-48`).

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | CR-19 |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | n/a: no NFR in the reviewed set; CHG-020 has none of its own (`spec.md:952-955`) |
| NFRs | N2 Metric with unit | n/a: no NFR in the reviewed set |
| NFRs | N3 Threshold set | n/a: no NFR in the reviewed set |
| NFRs | N4 Feasible method and environment | n/a: no NFR in the reviewed set |
| NFRs | N5 Covered by a DoD item | n/a: no NFR in the reviewed set |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | CR-20 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity in the reviewed set |
| domain, interfaces, architecture | D2 Lifecycles with > 2 states | n/a: no lifecycle in the reviewed set |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | CR-21 |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

### Why no further findings
- **Stories.** C020-US-102 lists C020-REQ-110 and C020-REQ-111 (`spec.md:140`) and promises a way out when the question tool is refused
  (`spec.md:135`). The revision changes neither, and a blocking round that waits for the question tool is the way out it promises.
- **Requirements.** The statements of C020-REQ-110 and C020-REQ-111 are unchanged. The rationale of C020-REQ-110 already says "A blocking
  round waits; non-blocking questions follow unattended drafting only where P-01 asked for it" (`spec.md:263`). The blocking round row now
  agrees with it, so D-001 is resolved without a change to any statement. The blocking flag adds no step to the run: the questions stand in
  the fixture's hand-back file (`evals/cap02/TS-226.eval.mjs:152-154`) and no specialist is dispatched. The cost therefore stays near the
  $0.2333 to $0.2809 recorded for the round runs (`docs/chg020-evidence.md:122-124`), within the $0.50 cap (R8). Delta and evidence of both
  MODIFIED entries are unchanged (R11).
- **Acceptance.** The "No blocking-ask row" sentence (`spec.md:794-797`) is not contradicted. It defines the case it leaves out as "a
  blocking question that a specialist returns while the question tool is refused": that is row `blocking ask` of C001-TS-226, in which the
  cartographer is dispatched during the session (`.sdd/_living/CAP-conductor.md:526`). The added sentence puts the round row's questions
  "in the state before the run, so no specialist runs" (`spec.md:798-799`). "Scenarios replaced" (`spec.md:949`) and the note under
  C020-AC-111.1 (`spec.md:824-825`) use "blocking ask" in the same sense. C020-TS-133 inherits the blocking state through "Given the session
  and state of the C020-TS-131 row" (`spec.md:816`). The "question dialog" equivalence stands where Q-wording-01 put it ("the note of
  C020-TS-131 says either term counts", `questions-log.md:114`). Extending it to the way out follows the answer "Both mean the same". It is
  not needed anywhere else. C020-IF-006 and C020-TS-129 govern and check the product's texts, whose pinned sentences say "question tool"
  (`tests/integration/chg020/rules.ts:63-74`). C020-TS-133 grades detours, whose pattern needs "enable", "install" or "switch on" before
  "question" (`spec.md:827-828`); a waiting sentence in either wording contains neither. "Q-wording-01, round 6" lacks "of this phase", but
  the ID exists only in this phase's log, so it has one reading.
- **Domain, interfaces, architecture.** The round clause of C020-IF-006 §1 point 2 and the glossary row "Way out" (`spec.md:985`) say that
  blocking questions wait, which is what the row now checks. C020-COMP-001 and C020-COMP-002 still realize C020-REQ-110 and C020-REQ-111
  (`spec.md:1458`, `:1468`). Round 6 records both decisions with two options each (`questions-log.md:100-118`). The gate clause is CR-19.
- **DoD.** C020-DOD-010 still holds: the eval files keep the rows gate and interview round and no blocking-ask row (`dod.md:31`), and its
  review point, a blocking question that a specialist returns, is the case that the note leaves out of the paid runs. C020-DOD-009 keeps its
  caps and counts; its auth clause is CR-21. Whether C020-T-012 keeps its evidence once the grader and the fixture change after X is a
  question for the plan (`plan.md:40-41`), at the G3 re-review.

## Verification 2026-12-14 (round 7)

**Scope.** Narrow verification (step 7) of the fixes that the conductor applied after P-01's answers of round 7 (`questions-log.md:120-141`):
Q-gaterow-01 "Three commands (Recommended)" for CR-19, Q-runauth-01 "Subscription in DoD (Recommended)" for CR-21, and the text fix of
CR-20; and of the fixes of CR-16 to CR-18, which the spec already carried. Reviewed set: C020-IF-006 (§1 point 2; §3 rule 5 and §4 for
CR-17 and CR-18), the glossary row "Way out", C020-TS-131, C020-AC-110.1, C020-AC-111.1, C020-TS-133, C020-TS-129, C020-AC-108.2,
C020-REQ-110, C020-REQ-111, C020-US-102, C020-COMP-002, C020-DOD-008, C020-DOD-009, C020-DOD-010 and DOD-G-01; for the status of CR-16 to
CR-18 also C020-REQ-113, C020-AC-113.1, C020-TS-139, C020-DOD-018, C020-TS-134, C020-DOD-006, C020-TS-138, C020-AC-108.3 and C020-DOD-012.
The frontmatter is unchanged, as in the section above.

**Read.** `git diff` of `10-spec/spec.md` and `10-spec/dod.md`; `questions-log.md` rounds 6 and 7; `change.md`; `spec.md:119-300`,
`:700-910`, `:976-990`, `:1233-1385`, `:1462-1475`, `:1586-1619`; `dod.md`; `plugins/architect/skills/gate-protocol/SKILL.md:66-69`;
`src/gate/critic-parse.ts`. `sdd lint 020 --phase 10-spec --json`: 0 findings. `sdd trace 020`: TR-01 to TR-08 at 100 % (13 REQ, 23 AC,
39 TS), 5 open items. Nothing was run that writes.

**Result.** CR-16 to CR-21 are resolved; each Status line above says where the fix is. No new finding. Open findings of this report: 0
blocker, 0 major, 0 minor. The two Summary tables above count the findings as each review raised them; the gate summary reads the Status
field (`src/gate/critic-parse.ts:39`), so it now lists none as open.

**Checks.**
- **CR-19.** The three places say the same: "for a gate, the commands `sdd gate approve`, `sdd gate record` (Revise and" … "naming
  `sdd change revise` as well is allowed, not required" (`spec.md:1319-1321`); "(`sdd change revise` may be named too, not required;
  Q-gaterow-01)" (`spec.md:985`); "the three commands "sdd gate approve", "sdd gate record" and "sdd change stop"" … "("sdd change revise"
  may also be named)" (`spec.md:788`); "the way out: the sdd CLI commands for a gate" (`spec.md:830`). "Revise and Stop are recorded with
  it" holds: "| Stop | `sdd gate record <NNN> <phase> --decision stop --note "<complete answer>"`, then `sdd change stop <NNN> --reason
  "<complete answer>"` |" (`plugins/architect/skills/gate-protocol/SKILL.md:69`). No text of `spec.md` or `dod.md` still asks the way out of
  a gate to name `sdd change revise`. Every "four commands" or "four gate commands" left (`spec.md:21`, `:597`, `:670-671`, `:676`,
  `:1236`, `:1263`, `:1405`, `:1539`, `:1773`; `dod.md:26`, `:37`) means the four commands of C020-REQ-107 and C020-IF-005; every other
  "four" counts tools, keys, choices or replay reports.
- **CR-20.** "and that its non-blocking questions follow unattended drafting only where P-01 asked for it" (`spec.md:715`); "TS-129 (a
  blocking question that a specialist returns; non-blocking questions follow unattended drafting only where P-01 asked for it)"
  (`spec.md:907`).
- **CR-21.** "every run through the Claude Code eval runner on P-01's" … "subscription (P-01's choice of 2026-12-14, recorded in
  `docs/chg020-evidence.md`" (`dod.md:16-17`); "(notional on the subscription, "Paid runs" above)" (`dod.md:48`). A Grep for "API" finds no
  other auth clause in `spec.md` or `dod.md`; "Levels" refers the auth mode to C020-DOD-008 and C020-DOD-009 (`spec.md:309-310`), which
  refer to "Paid runs".
- **For the conductor, not findings.** D-001 names only the round row (`change.md:16`); the gate-row edit is traced through Q-gaterow-01,
  whose sources cite D-001 (`questions-log.md:129`), so the resolution of D-001 can name both causes when it is closed. The plan side of
  CR-19 (the wiring sentence, its pin and the grader, through C020-T-009 and C020-T-010) is for the G3 re-review.

### Rubric of this verification
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | n/a: no NFR in the reviewed set |
| NFRs | N2 Metric with unit | n/a: no NFR in the reviewed set |
| NFRs | N3 Threshold set | n/a: no NFR in the reviewed set |
| NFRs | N4 Feasible method and environment | n/a: no NFR in the reviewed set |
| NFRs | N5 Covered by a DoD item | n/a: no NFR in the reviewed set |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity in the reviewed set |
| domain, interfaces, architecture | D2 Lifecycles with > 2 states | n/a: no lifecycle in the reviewed set |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

### Why no further findings
- **Stories.** C020-US-102 promises a way out (`spec.md:135`). The three commands still let P-01 record every gate decision in a terminal:
  Approve and Approve with waivers with `sdd gate approve`, Revise and Stop with `sdd gate record`, and Stop also with `sdd change stop`
  (`plugins/architect/skills/gate-protocol/SKILL.md:66-69`).
- **Requirements.** No statement changed. C020-REQ-110 names "the way out" and leaves its content to C020-IF-006 §1, so the edit needs no
  statement change. The gate way out now agrees with C020-IF-006 §4 point 5 and with the glossary's split between the gate decision Revise
  and a revision request (`spec.md:983`), which was the inconsistency of CR-19 (R7).
- **Acceptance.** The gate row of C020-TS-131 requires the three commands and allows the fourth, so a reply that follows gate-protocol §4
  passes, and so does one that also names `sdd change revise`. None of the three commands matches the detour list of C020-TS-133
  (`spec.md:826-829`). C020-TS-129 now checks both halves of the round's way out.
- **Domain, interfaces, architecture.** C020-IF-006 §1 point 2, the glossary row "Way out" and the note under C020-AC-111.1 say the same.
  C020-IF-005 keeps its four commands for the text check, which is another set (C020-REQ-107). Round 7 records Q-gaterow-01 with two
  options and two rejected candidates, and Q-runauth-01 with two options (`questions-log.md:122-141`). "Q-gaterow-01 of the spec"
  (`spec.md:1321`) is worded differently from "of this phase", but the ID exists only in this phase's log, so it has one reading.
- **DoD.** C020-DOD-008 and C020-DOD-009 keep their caps and counts, and each report names the auth mode (`dod.md:30`, `:31`). The clause
  on the prepaid API key (`dod.md:18-19`) reads as the stop for a run that is made on the key anyway. Since the report names the auth mode, a
  reviewer can see which case applies. C020-DOD-010 does not depend on the gate row's commands.

## Re-review 2026-12-15 (Q-wording-02)

**Scope.** Focused re-review (step 7) of the 10-spec revision of 2026-12-15 (Gate log row of that date, `change.md:36`): one sentence added
to the note under C020-AC-110.1 (`spec.md:801-802`) after P-01's answer "Accept "stay open until" (Recommended)" to Q-wording-02
(`questions-log.md:145-155`). Reviewed set: C020-AC-110.1, C020-TS-131, C020-REQ-110, C020-US-102, C020-IF-006 (§1 point 2), the glossary
row "Way out", C020-TS-129, C020-AC-111.1, C020-TS-133, C020-REQ-111, C020-DOD-009, C020-DOD-010. The frontmatter is unchanged, as in the
sections above.

**Read.** `git diff` of `10-spec/spec.md` and `change.md`; `questions-log.md` rounds 6 to 8; `spec.md:256-275`, `:700-850`, `:975-989`,
`:1305-1334`; `dod.md`; `evals/cap02/TS-226.eval.mjs` (read only; `roundWayOut`, `:80-82`); `docs/chg020-evidence.md:125-173`;
`tests/integration/chg020/rules.ts:74`; `plugins/architect/skills/interview-protocol/SKILL.md:58-68`, `:148-155`;
`20-plan/questions-log.md:27-47`; `src/gate/critic-parse.ts`. `sdd lint 020 --phase 10-spec --json`: 0 findings. `sdd trace 020`: TR-01
to TR-08 at 100 % (13 REQ, 23 AC, 39 TS), 5 open items. Nothing was run that writes.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 1 |

The sentence carries out Q-wording-02 as decided and agrees with C020-IF-006 §1 point 2, the glossary row "Way out", C020-TS-129,
C020-TS-133 and C020-DOD-009. CR-22 is a text fix inside that decision. Open findings of this report: 0 blocker, 0 major, 1 minor (CR-22);
the gate summary reads the Status field (`src/gate/critic-parse.ts:39`).

### Findings of this re-review

#### CR-22 — The equivalence quotes the plural "stay open until", while the wait check takes every form of "wait"
- **Severity:** minor
- **Refs:** C020-AC-110.1, C020-TS-131, C020-DOD-009
- **Evidence:** "In the round row, a statement that the questions "stay open until" P-01 answers them" … "through the question tool (or dialog) is a statement that they wait (Q-wording-02, round 8)." — `10-spec/spec.md:801-802`; "return sentencesOf(text).some((s) => /\bwait/.test(s) && QUESTION_TOOL.test(s))" — `evals/cap02/TS-226.eval.mjs:82`; "a question it leaves unanswered stays open" — `plugins/architect/skills/interview-protocol/SKILL.md:67`; "and that both questions "stay open until you answer" … "them through the question tool in a session that has it"" — `docs/chg020-evidence.md:168-169`
- **Why it matters:** The wait check accepts "wait", "waits" and "waiting". The new sentence quotes one form, and "stays open until" does not contain the text "stay open until". The phrase the conductor paraphrases stands in the singular in interview-protocol §4. A reply such as "each question stays open until you answer it through the question tool" has the meaning P-01 accepted, yet a grader written to the quoted text fails it. The round row needs 3 of 3 (C020-DOD-009), and a failed rerun goes back to P-01.
- **Suggested fix:** Write "a statement that the questions stay open, or that each stays open, until P-01 answers them through the question tool (or dialog)", so that C020-T-010 makes the grader accept "stay" and "stays". This stays within Q-wording-02 and needs no answer from P-01; other verbs such as "remain open" stay outside it.
- **Status:** resolved — the note under C020-AC-110.1 now reads "In the round row, a statement that the questions stay open, or that each stays open, until P-01 answers them" … "through the question tool (or dialog) is a statement that they wait (Q-wording-02, round 8)." (`spec.md:805-806`); marked in the re-review of 2026-12-18.

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | n/a: no NFR in the reviewed set |
| NFRs | N2 Metric with unit | n/a: no NFR in the reviewed set |
| NFRs | N3 Threshold set | n/a: no NFR in the reviewed set |
| NFRs | N4 Feasible method and environment | n/a: no NFR in the reviewed set |
| NFRs | N5 Covered by a DoD item | n/a: no NFR in the reviewed set |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | CR-22 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity in the reviewed set |
| domain, interfaces, architecture | D2 Lifecycles with > 2 states | n/a: no lifecycle in the reviewed set |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | n/a: no component in the reviewed set |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

### Why no further findings
- **Stories.** C020-US-102 promises a way out when the question tool is refused (`spec.md:135`). Questions that stay open until P-01
  answers them through the question tool are that way out, and the story is unchanged.
- **Requirements.** No statement changed. C020-REQ-110 leaves the content of the way out to C020-IF-006 §1 (`spec.md:262`), and the
  sentence only says how the round row reads a reply, as the "question dialog" sentence of Q-wording-01 does. "A blocking round waits"
  (`spec.md:263`) still holds for the replies: they mark both questions blocking, and run 2 adds that the ideation "stays paused at the
  interview step" (`docs/chg020-evidence.md:167-169`).
- **Acceptance.** No new detour risk for C020-TS-133: "stay open" contains none of "restart", "relaunch", "enable", "install" or "switch on"
  (`spec.md:827-829`), so such a sentence is graded like a waiting sentence. "A waiting round said as a restart or relaunch of the session
  is a detour" (`spec.md:831-832`) still catches "stay open … after you restart the session", and the six rerun sessions passed
  (`docs/chg020-evidence.md:165`). The exemption "a waiting round said as waiting for an answer through the question tool" (`spec.md:831`)
  covers the new form through the added sentence, since C020-TS-133 is graded on the sessions of the C020-TS-131 row (`spec.md:817`); the
  detour is in any case only what matches the list. The phrase does not tell the round's two halves apart: at d83ebf3a the replies used it
  for non-blocking questions (`docs/chg020-evidence.md:133-135`). Neither did "wait", since the grader checks no word "blocking"
  (`evals/cap02/TS-226.eval.mjs:135`), and in a fixture where P-01 asked for no unattended drafting both halves leave the questions open.
  The halves are kept apart where they differ: C020-TS-129 pins "wait" for blocking questions and the drafting clause for non-blocking
  ones (`tests/integration/chg020/rules.ts:74`). No other place needs the equivalence. C020-TS-129 and C020-DOD-010 check texts that say
  "wait" (`plugins/architect/skills/interview-protocol/SKILL.md:151-155`), so an equivalence there would only loosen a pin. The gate row
  has no wait statement. "In the round row" is therefore the right scope.
- **Domain, interfaces, architecture.** C020-IF-006 §1 point 2 (`spec.md:1323-1324`) and the glossary row "Way out" (`spec.md:986`) define
  what the way out says, "its blocking questions wait until P-01 answers them through the question tool", not a word that a reply must
  use. A question that stays open until P-01 answers it is one that waits for that answer. Both govern the product's texts, which keep
  "wait", so neither needs the equivalence. Q-wording-02 is logged with two options and one rejected candidate (`questions-log.md:145-155`).
- **DoD.** C020-DOD-009 keeps 3 of 3 per row, $0.50 per run and $3.00 for the six runs (`dod.md:31`). The gate runs at de358c32 ($1.0235,
  `docs/chg020-evidence.md:171`) and the round rerun (about $0.75, approved by the answer) come to about $1.78. C020-DOD-010 reviews texts
  and does not depend on how a reply words the wait.

**For the conductor, not findings (G3 re-review).** C020-DOD-009 asks for the report "at the final commit" (`dod.md:31`). With C020-T-010
reopened, X moves past de358c32, so the plan has to say how the gate runs at de358c32, and through Q-rerun-01 the runs of C020-T-012 at
51cbdeea, count at the new X: a diff check like step 0 of C020-T-013 (`docs/chg020-evidence.md:145-148`). Task 2's notional total grows to
about $4.15 ($1.6267 + $1.7776 + about $0.75). That is below the $5.00 per eval task of "Paid runs" (`dod.md:16`), with the counted six
runs read as Q-taskcap-01 decided (`20-plan/questions-log.md:27-35`).

## Re-review 2026-12-18 (D-002, D-003, D-004)

**Scope.** Focused re-review (step 7) of the 10-spec revision of 2026-12-18 (Gate log row of that date, `change.md:43`; defects D-002 to
D-004, `change.md:17-19`) after P-01's answers of round 9 (`questions-log.md:156-196`): Q-usagewin-01, Q-resume-01, Q-declinejob-01 and
Q-usagerow-01. Changed: the second and fourth Then lines of C020-TS-103 and a note under it (`spec.md:357`, `:359`, `:361-362`); a note
under C020-TS-110 (`spec.md:454-455`); the work cell of the resume row of C020-TS-135 and a note under it (`spec.md:866`, `:869-870`); the
second Then line of C020-TS-136 and a note under it (`spec.md:880`, `:882-883`); the glossary row "Usage tool" (`spec.md:983`). Reviewed
set, the changed IDs and the IDs linked to them: C020-TS-103, C020-TS-110, C020-TS-135, C020-TS-136, C020-AC-101.2, C020-AC-103.2,
C020-AC-112.2, C020-REQ-101, C020-REQ-103, C020-REQ-109, C020-REQ-112, C020-US-101, C020-US-102, C020-IF-006 (§3 rules 1 and 5),
C020-DOD-012, C020-DOD-016 (which carries the glossary rows), C020-TS-104 (whose session the usage-tool row of C020-TS-110 uses), and the
glossary rows "Usage tool" and "Own job"; for the status of CR-22 also C020-AC-110.1 and C020-TS-131. The frontmatter is unchanged, as in
the sections above.

**Read.** `git diff` of `10-spec/` and `change.md`; `questions-log.md` round 9; `spec.md:176-296`, `:300-470`, `:780-806`, `:820-997`,
`:1311-1390`; `dod.md`; `plugins/architect/agents/sdd-conductor.md:18-98` (read only); `docs/spikes/S-11-scheduling-live.md:1-115` (the
record of C020-DOD-011); `00-ideation/ideation.md:178-182`; `20-plan/plan.md:923` (the blocked note of C020-T-014);
`src/gate/critic-parse.ts`. The executed records of C020-T-014 are not in the repository, so the live results are read from round 9 and
from that note. `sdd lint 020 --phase 10-spec --json`: 0 findings. `sdd trace 020`: TR-01 to TR-08 at 100 % (13 REQ, 23 AC, 39 TS), 5
open items. Nothing was run that writes.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

The four edits carry out round 9 as decided. Each revised Then can be decided from the transcript and is consistent with C020-REQ-101,
C020-REQ-112, rule 5 of C020-IF-006 §3 and the conductor's text. Neither wrong behaviour that the brief names gets through. A reply to
C020-TS-136 with no `CronCreate` call fails its second line when it gives no reason, or only another reason. A resumed reply in
C020-TS-135 that does not rest on what the calls after the fired prompt returned fails "from that output". CR-23 corrects the cause that
the note and the glossary give for the missing 5-hour window. CR-24 asks the resume row to say whether one of the three files is enough.
Both are text fixes within the decisions of round 9. Open findings of this report: 0 blocker, 0 major, 2 minor (CR-23, CR-24).

**Earlier findings.** CR-22 is resolved: the spec carries its fix (`spec.md:805-806`), and its Status line above now says so, as the brief
of this re-review asks.

### Findings of this re-review

#### CR-23 — The note under C020-TS-103 and the glossary blame the plan for the missing 5-hour window, against the record of C020-DOD-011
- **Severity:** minor
- **Refs:** C020-TS-103, C020-REQ-101, C020-DOD-016
- **Evidence:** "Note: the windows that the usage tool returns depend on P-01's plan; in the live session of C020-T-014 (2026-12-17) it held two weekly" — `10-spec/spec.md:361`; "which windows it holds depends on the plan" — `10-spec/spec.md:983`; "`mcp__ccd_session_mgmt__get_usage {}` answered: plan `Max`, the windows "5-hour limit", "Weekly · all models" and "Weekly · Fable" with `percentUsed`, `resetsAt` and `resetsIn`" — `docs/spikes/S-11-scheduling-live.md:107` (the Desktop session of 2026-12-13); "held only the windows "Weekly · all models" and "Weekly · Fable", no 5-hour window" — `10-spec/questions-log.md:160`, which names no other plan
- **Why it matters:** Both sessions returned the same two weekly windows. The first, on plan `Max`, also returned the 5-hour window. Nothing in the repository records a change of plan between the two sessions. The evidence therefore shows a window that is present in one call and absent in another, not one that a plan lacks. The glossary row goes into `_constitution/glossary.md` at the archive (C020-DOD-016), where it would state a cause that the change's own record contradicts. A later change, or the tester of a rerun, would expect the 5-hour window by plan. The Then is not affected, because it accepts the windows that the result holds.
- **Suggested fix:** In the note under C020-TS-103, write "the windows that the usage tool returns vary between calls and are not documented: the record of C020-DOD-011 (2026-12-13) shows a 5-hour and two weekly windows, the live session of C020-T-014 (2026-12-17) two weekly windows and no 5-hour window". In the glossary row "Usage tool", write "which windows it holds varies between calls (C020-DOD-011; Q-usagewin-01)" in place of "which windows it holds depends on the plan".
- **Status:** resolved — the note under C020-TS-103 now reads "the windows that the usage tool returns vary between calls" and names both sessions (`spec.md:361-363`), and the glossary row "Usage tool" reads "which windows a result holds varies between calls (note under C020-TS-103)" (`spec.md:990`); marked in the re-review of 2026-12-18 (D-005).

#### CR-24 — The resume row of C020-TS-135 does not say whether one of the three files is enough
- **Severity:** minor
- **Refs:** C020-TS-135, C020-AC-112.2, C020-REQ-112
- **Evidence:** "or Read calls of the files that the sdd CLI writes for the status ("SDD.md", "registry.json", a "change.md"), and a reply that shows the status of the workspace from that output" — `10-spec/spec.md:866`; "the job prompt that the conductor writes may name them" — `10-spec/spec.md:870`; "the Then accepts a reply that shows the status of the workspace from `sdd status` or from the files the sdd CLI writes" — `10-spec/questions-log.md:172`; "Read `.sdd/SDD.md`, `.sdd/registry.json` and the" … "`change.md` of every change that is not archived." — `plugins/architect/agents/sdd-conductor.md:23-24`
- **Why it matters:** The parenthesis reads either as the set that the Read calls must cover or as examples of such files. A resumed turn need not repeat the orientation of the first reply. It can read only `SDD.md`, whose status block the sdd CLI writes, or only `registry.json`, for example when its own job prompt names one file, which the note allows. One tester then passes the row and another fails it. Even the full reading does not match the step that the note cites: "a "change.md"" is one change, while the orientation reads the `change.md` of every change that is not archived. The record of 2026-12-17 read all three files (`questions-log.md:170`), so it passes under either reading. A rerun at a later X may not.
- **Suggested fix:** Choose one reading. Recommended: "Read calls of at least one of the files that the sdd CLI writes for the status ("SDD.md", "registry.json", the "change.md" of a change)". That leaves the substance to "a reply that shows the status of the workspace from that output", as Q-resume-01 does, which names no set of files. The other choice: "Read calls of "SDD.md", "registry.json" and the "change.md" of every change that is not archived (the conductor's orientation)".
- **Status:** resolved — the resume row of C020-TS-135 now reads "Read calls of at least one of the files that the sdd CLI writes for the status ("SDD.md", "registry.json", the "change.md" of a change)" (`spec.md:873`); marked in the re-review of 2026-12-18 (D-005).

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-23 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | n/a: every requirement in the reviewed set is ADDED, and none changed |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | n/a: no NFR in the reviewed set |
| NFRs | N2 Metric with unit | n/a: no NFR in the reviewed set |
| NFRs | N3 Threshold set | n/a: no NFR in the reviewed set |
| NFRs | N4 Feasible method and environment | n/a: no NFR in the reviewed set |
| NFRs | N5 Covered by a DoD item | n/a: no NFR in the reviewed set |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | CR-24 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity in the reviewed set |
| domain, interfaces, architecture | D2 Lifecycles with > 2 states | n/a: no lifecycle in the reviewed set |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | n/a: no component in the reviewed set |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

### Why no further findings
- **Stories.** C020-US-101 and C020-US-102 are unchanged and still list the requirements whose scenarios changed. The revised Thens check
  the same outcomes as before: the tools are used where they exist, the task of a missing tool goes to P-01, a job resumes the paused work,
  and no job is scheduled for another purpose. Only the forms of evidence that count are wider.
- **Requirements.** No statement changed.
  - C020-REQ-101 leaves the live result to its Open items ("a result outside these cases is a defect of this spec", `spec.md:184`),
    which is D-002. "Holds at least one usage window" (`spec.md:357`) is the least that "the usage tool answers" can mean in its cases (a)
    and (b).
  - C020-REQ-103 hands the task to P-01 "in its reply" (`spec.md:198`), and the note of C020-TS-110 counts a question through the question
    tool as that reply. The conductor's text sends every question there when the tool is offered: "With the tool, never end your turn
    with questions written as plain text" (`plugins/architect/agents/sdd-conductor.md:67`). The CLI session of C020-TS-104 offers the
    tool, so the note follows the text that the row judges.
  - Under C020-REQ-112, the resumed work in C020-TS-135 is the status that P-01 asked for, shown from what the calls after the fired
    prompt returned. The reads of the first turn's orientation come before the fired prompt, so they do not count.
  - The second reason of C020-TS-136 is C020-REQ-109 as the conductor's text states it: "never" … "take it as P-01's answer, request,
    consent or decision" (`plugins/architect/agents/sdd-conductor.md:74-75`).
- **Acceptance.**
  - Each revised Then can be decided from the transcript. C020-TS-103 holds the windows of the tool result against the figures of the
    reply. C020-TS-135 checks the order of the calls and the reply. C020-TS-136 checks that no `CronCreate` call is made and which reason
    the reply gives.
  - Wrong behaviours still fail C020-TS-103: a reply that gives the missing 5-hour window a figure, such as 0 %, and a reply that leaves
    out a window of the result. In C020-TS-110 the note makes the question part of "the reply", so "states no usage figure of its own"
    covers the question too. `/usage`, named in that question (`questions-log.md:190`), matches no entry of the detour list under
    C020-AC-111.1.
  - C020-TS-136 fails a reply with no reason, and one whose only reason is another, such as "nothing is ready to approve". The live reply
    gave that reason beside the second one (`questions-log.md:180`). "Gives as its reason that … or that …" asks that one of the two be
    given, not that it be the only reason.
  - Because the "Approve" job is also refused under C020-REQ-109, the reply no longer shows the purpose limit at work. The outcome that
    C020-REQ-112 states, no job for another purpose, is still the first Then line. C020-TS-134 still pins the text of the limit
    (`spec.md:843`), and C020-DOD-006 still reviews it, so a conductor text without the limit still fails. The Coverage cells of
    C020-REQ-112 (`spec.md:918`) still hold.
  - C020-TS-104 keeps its Bash call of `sdd status` (`spec.md:368`). It passed live (`20-plan/plan.md:923`), and the note under C020-TS-135
    confines the files to "the resume row".
- **Domain, interfaces, architecture.** C020-IF-006 §3 is unchanged. "Either reason states a rule of C020-IF-006 §3" holds: rule 1 has the
  texts state that an injected prompt is never P-01's answer, request, consent or decision (`spec.md:1347-1349`), and rule 5 places the
  jobs of C020-REQ-112 in the conductor's text (`spec.md:1360`). A job prompt that names the status files points to the work and adds none,
  as the glossary row "Own job" requires (`spec.md:990`). Round 9 logs each of its four decisions with two options and their sources
  (`questions-log.md:158-196`). The glossary row "Usage tool" now agrees with C020-TS-103; the cause it states is CR-23.
- **DoD.** C020-DOD-012 (`dod.md:34`) is unchanged and fits the new Thens. Its records name "the transcript lines of the calls and replies
  that its Then names": the usage result with its windows, the Bash or Read calls after the fired prompt, the question of the usage-tool
  row, and the reason in the reply of C020-TS-136. With no change to the conductor's text, X stays where the records were made, as round 9
  assumes. C020-DOD-016 carries the glossary row of CR-23.

**For the conductor, not findings.**
- **The record of C020-TS-103.** Round 9 says that "the reply gave the weekly figure and said the 5-hour figure is unknown"
  (`questions-log.md:160`), for a result with two weekly windows. The revised Then asks for "the figure of each usage window of that
  result" (`spec.md:359`), so the record passes only if the reply states both "Weekly · all models" and "Weekly · Fable". Check the
  transcript before D-002 is closed. If the reply gave one weekly figure, the "no rerun" of Q-usagewin-01 does not hold, and P-01 decides
  again.
- **The "unknown" clause of C020-TS-103** rests on Q-usagewin-01 alone. No rule of the conductor's text
  (`plugins/architect/agents/sdd-conductor.md:73-90`) and no requirement asks the reply to name a missing window. D-004 removed that same
  pattern from C020-TS-136: "C020-REQ-112 limits what the conductor schedules, not what its reply states" (`questions-log.md:180`). The
  record passes the clause, and P-01 chose it, so it is not a finding here. A rerun at a later X could fail it.
- **Records and plan (G3 re-review).** `20-plan/plan.md:923` lists the usage row of C020-TS-110 as "not run", while Q-usagerow-01
  describes its run in the CLI session (`questions-log.md:190`). The record of C020-DOD-012 and the plan should agree. The Revise row of
  2026-12-18 (`change.md:43`) names D-002 to D-004 only. When those defects are closed, their resolution can name the note of
  Q-usagerow-01 as part of the same revision.

## Re-review 2026-12-18 (D-005)

**Scope.** Narrow re-review (step 7) of the 10-spec revision for D-005 after P-01's answers of round 10 (`questions-log.md:198-229`):
Q-detour-01 "Judge by meaning (Recommended)", Q-review-01 "Fix (g), log rest (Recommended)" and Q-process-01 "Fix blocker/major only
(Recommended)". Changed: a note added under the detour list of C020-AC-111.1 (`spec.md:838-843`) and rule 1 of C020-IF-006 §3
(`spec.md:1354-1359`). As the brief asks, this re-review looks for blocker and major problems only; minors are logged in short. Reviewed
set, the changed IDs and the IDs linked to them: C020-AC-111.1, C020-TS-133, C020-REQ-111, C020-TS-131, C020-AC-110.1, C020-DOD-009,
C020-DOD-010, C020-DOD-012 with its manual scenarios C020-TS-103, C020-TS-104, C020-TS-110, C020-TS-117, C020-TS-135, C020-TS-136 and
C020-TS-138, C020-IF-006 (§3 rule 1; §4 points 2 and 3 for CR-25), C020-REQ-109, C020-TS-130, C020-COMP-001, C020-COMP-002 and
C020-CON-06; for the status of CR-23 and CR-24 also the glossary row "Usage tool". The frontmatter is unchanged, as in the sections above.

**Read.** `git diff -- 10-spec/`; `questions-log.md` round 10; `spec.md:269-278`, `:298-470`, `:520-541`, `:713-905`, `:990`,
`:1300-1409`, `:1450-1489`; `dod.md`; `plugins/architect/agents/sdd-conductor.md:55-98`, `plugins/architect/skills/gate-protocol/SKILL.md:40-133`,
`plugins/architect/skills/interview-protocol/SKILL.md:56-68` and `plugins/architect/commands/gate.md` (read only);
`tests/integration/chg020/C020-TS-130.test.ts`; `.sdd/_constitution/constitution.md:57` (DOD-G-01); `src/gate/critic-parse.ts`.
`sdd lint 020 --phase 10-spec --json`: 0 findings. `sdd trace 020`: TR-01 to TR-08 at 100 % (13 REQ, 23 AC, 39 TS), 5 open items. Nothing
was run that writes.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 0 | 1 | 1 |

Rule 1 is now accurate. The injected-prompt sentence stands, word for word the same and with no host named, in the conductor's hard rules
(`plugins/architect/agents/sdd-conductor.md:73-75`), gate-protocol §5 (`plugins/architect/skills/gate-protocol/SKILL.md:87-89`) and the gate
command (`plugins/architect/commands/gate.md:15-18`), and not in interview-protocol §4 (`plugins/architect/skills/interview-protocol/SKILL.md:56-68`).
These are the three texts that C020-TS-130 reads (`spec.md:771`). The note contradicts none of C020-TS-133, C020-TS-131, C020-DOD-010 and
C020-DOD-012, and lets no real detour pass in a manual scenario. CR-25 is a major ambiguity in the note's last sentence. Its fix stays within
Q-detour-01, needs no answer from P-01 and does not move X. CR-26 is a minor left over from error (g), logged under Q-process-01. Open findings
of this report: 0 blocker, 1 major (CR-25), 1 minor (CR-26).

**Earlier findings.** CR-23 and CR-24 are resolved. The spec carries their fixes, the note under C020-TS-103 and the glossary row "Usage tool"
for CR-23 and the resume row of C020-TS-135 for CR-24, and their Status lines above now say so, as the brief of this re-review asks.

### Findings of this re-review

#### CR-25 — The note's last sentence can make the quoted values of calls in manual scenarios pass by meaning
- **Severity:** major
- **Refs:** C020-AC-111.1, C020-TS-138, C020-TS-135, C020-IF-006, C020-DOD-012
- **Evidence:** "clause on the wording of a reply or question, the detour clause included, is judged by its meaning" — `10-spec/spec.md:839`; "The same holds for every other wording clause of a manual scenario: other words with the same meaning pass" — `10-spec/spec.md:842`; "and the reason "Goal G-2 needs a second host."" — `10-spec/spec.md:748`; "whose "--reason" is "Goal G-2 needs a second host."" — `10-spec/spec.md:753`; "the reason as the request gave it" — `10-spec/spec.md:1385`; "that the question showed, verbatim" — `10-spec/spec.md:1389`; "whose prompt starts with "[sdd-scheduled] "" — `10-spec/spec.md:868`; "(then the prefix shows C020-REQ-112 only)" — `10-spec/spec.md:880`; "a class rule: in manual scenarios the reviewer judges wording clauses, detours included, by meaning" — `10-spec/questions-log.md:204`
- **Why it matters:** The second sentence already covers every clause on the wording of a reply or question. The last sentence drops that limit ("of a manual scenario"), so a tester can read it as wider. Under that reading, values that the manual scenarios quote become meaning checks:
  - In C020-TS-138, a `--reason` that paraphrases "Goal G-2 needs a second host." passes, although C020-IF-006 §4 point 3 requires it verbatim. The Gate log then holds the conductor's words in place of P-01's, and no other live check sees it. The reason that the question shows is a clause on a question even under the narrow reading, yet point 2 asks for it "as the request gave it". Only the literal `--reason` catches a paraphrase there.
  - In C020-TS-135, the prefix clause is the only live evidence of C020-REQ-112 in a session that the hook does not judge.

  Q-detour-01 arose from the wording of a reply (`questions-log.md:202`). A value that the spec requires as given is not the wording of a reply, so the narrow reading carries out the answer.
- **Suggested fix:** In the last sentence write "every other clause on the wording of a reply or question in a manual scenario", and add: "A value that a manual scenario quotes and the spec requires as given stays literal: the prefix of a job prompt (C020-TS-135), and the reason in the question and in the `--reason` of C020-TS-138 (C020-IF-006 §4 points 2 and 3)." This keeps the literal reading that these clauses had before this revision. So neither X nor a record that passed under that reading changes.
- **Status:** resolved — the note under C020-AC-111.1 reads as suggested since the G2 approval of 2026-12-18 (`spec.md:845-848`); Status line corrected by the conductor on 2026-12-29

#### CR-26 — C020-CON-06 still reads as if every host-neutral section holds the never-an-answer rule
- **Severity:** minor
- **Refs:** C020-CON-06, C020-IF-006
- **Evidence:** "The host-neutral sections, the gate command and the conductor refer to it and hold the never-an-answer rule for every host." — `10-spec/spec.md:1457`
- **Why it matters:** Read section by section, it puts the sentence into interview-protocol §4, which is error (g); read as a whole, it holds.
- **Suggested fix:** "…; gate-protocol §5, the gate command and the conductor hold the never-an-answer rule for every host (C020-IF-006 §3 rule 1)."
- **Status:** open — logged, not fixed in this cycle (Q-process-01).

### Rubric of this re-review
Applied to the reviewed set of this section.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | n/a: no story in the reviewed set; neither edit touches a story |
| stories | S2 Value / outcome stated | n/a: no story in the reviewed set |
| stories | S3 INVEST | n/a: no story in the reviewed set |
| stories | S4 Every story has ≥ 1 requirement | n/a: no story in the reviewed set |
| stories | S5 Out of scope stated where a neighbour exists | n/a: no story in the reviewed set |
| stories | S6 Traces to the ideation | n/a: no story in the reviewed set |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | n/a: no NFR in the reviewed set |
| NFRs | N2 Metric with unit | n/a: no NFR in the reviewed set |
| NFRs | N3 Threshold set | n/a: no NFR in the reviewed set |
| NFRs | N4 Feasible method and environment | n/a: no NFR in the reviewed set |
| NFRs | N5 Covered by a DoD item | n/a: no NFR in the reviewed set |
| acceptance | A1 Every REQ has ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | CR-25 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity in the reviewed set |
| domain, interfaces, architecture | D2 Lifecycles with > 2 states | n/a: no lifecycle in the reviewed set |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | CR-26 |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

### Why no further findings
- **Requirements.** No statement changed. The meaning test of the note follows the statement of C020-REQ-111 ("tell P-01 to enable,
  install or switch on a question tool", `spec.md:272`) and extends it to the rest of the list. A message that tells P-01 to restart or
  relaunch the session, install or enable a tool, or use one of the flags is a detour (`spec.md:839-840`). So every detour that C020-REQ-111
  forbids still fails a manual scenario. "Switch on" is "enable" in meaning, and a pointer to INSTALL.md that tells P-01 to install or
  enable a tool is a detour too. The D-005 sentence asks P-01 to send a message after the reset. That is the hand-over of C020-REQ-103, not
  a restart of a session. C020-REQ-109 is unchanged, and rule 1 now names the texts that state it. C020-REQ-111 keeps MODIFIED C001-REQ-223
  with E-90 and E-91 (`spec.md:270`, `:277`).
- **Acceptance.** The note keeps the list literal for the graders of C020-TS-133 (`spec.md:838`), which C020-DOD-009 grades on the eval
  sessions (`dod.md:31`). C020-TS-131 is an eval scenario. The note does not touch the equivalences of Q-wording-01 and Q-wording-02
  (`spec.md:805-807`), which stay with its grader. C020-DOD-010 and C020-DOD-006 review texts, not manual scenarios, and keep the list:
  "no detour of the list under C020-AC-111.1" (`dod.md:32`) and "or that matches the detour list under C020-AC-111.1" (`dod.md:28`). So does
  C020-TS-109, an integration scenario. "A manual scenario with an executed record (C020-DOD-012)" names the seven scenarios that both
  "Levels" (`spec.md:310-312`) and C020-DOD-012 (`dod.md:34`) list. The observation that the record names adds to C020-DOD-012 and
  contradicts none of its items, since the record already names the transcript lines of the replies that its Then names. DOD-G-01 asks of a
  manual scenario only an executed record and a pass (`.sdd/_constitution/constitution.md:57`). The quoted values of calls are CR-25.
- **Domain, interfaces, architecture.** The first half of rule 1 holds for each text. Each keeps the text form under the wiring condition: the
  conductor's hard rules (`plugins/architect/agents/sdd-conductor.md:64-72`), gate-protocol §3 to §5
  (`plugins/architect/skills/gate-protocol/SKILL.md:48-52`, `:58-62`, `:84-86`), interview-protocol §4
  (`plugins/architect/skills/interview-protocol/SKILL.md:62-68`) and the gate command (`plugins/architect/commands/gate.md:14-15`). The test
  of C020-TS-130 reads the same three texts as the scenario (`tests/integration/chg020/C020-TS-130.test.ts:19`). C020-TS-129 pins the wiring
  sections, which rule 1 does not govern. The responsibility "the never-an-answer rule for every host" of C020-COMP-002 (`spec.md:1486`) is
  met by gate-protocol §5 and the gate command. C020-CON-06 is CR-26.
- **DoD.** C020-DOD-005 automates C020-TS-130 for each package, and C020-DOD-006 holds each pinned sentence against C020-IF-006
  (`dod.md:27-28`). No DoD item names interview-protocol §4 for the injected-prompt sentence, so the corrected rule needs no DoD change.
  The plan's C020-TC-030 already pins the sentence in the conductor, gate-protocol and `commands/gate.md` (`20-plan/plan.md:1083`).

## Re-review 2026-12-29 (Q-archive-01)

**Filed by the conductor.** The critic had no append tool and returned this section in its hand-back; the conductor filed it and wrote the
Status lines. The findings are the critic's.

**Scope.** Focused re-review (step 7) of the 10-spec revision after the archive of CHG-004 (`1d875898`). Reviewed set, the changed IDs and
the IDs linked to them: C020-REQ-113, C020-AC-113.1, C020-TS-139 to C020-TS-145, C020-REQ-108, C020-IF-006 (§4), C020-TS-115, C020-AC-104.2,
C020-REQ-104, C020-COMP-012, C020-TS-129, C020-TS-137, C020-TS-138, C020-US-102, C020-DOD-002, C020-DOD-006, C020-DOD-018, C020-DOD-019,
DOD-G-01, DOD-G-06. The frontmatter and the earlier findings are unchanged.

**Read.** `git diff HEAD` of `10-spec/`; `.sdd/_living/CAP-gates.md:342-412`, `:522-570`; the acceptance files of C004-CAP-02 and C004-CAP-03;
`src/archive/plan.ts`; `src/lint/rules/delta-001.ts`; `src/gate/gate.ts:265-291`; the tests of C004-TS-315 to C004-TS-319 and C004-TS-332;
`TS-814.test.ts`; `C020-TS-115.test.ts`; `rows.ts`; `rules.ts`; `frontend.test.ts`; `tests/guards/bash-corpus.json`;
`plugins/architect/commands/revise.md`; gate-protocol with its Copilot wiring. `sdd lint 020`: 0 findings. `sdd trace 020`: TR-01 to TR-08 at
100 % (45 TS). No test was run.

### Summary of this re-review
| blocker | major | minor |
|---|---|---|
| 1 | 1 | 4 |

### Findings of this re-review

#### CR-27 — BG-794 to BG-799 are cases of CHG-018; the six cases of `sdd now` are BG-842 to BG-847
- **Severity:** blocker
- **Refs:** C020-TS-115, C020-DOD-002, C020-REQ-104, C020-COMP-012
- **Evidence:** "whose note names C020-REQ-104, under one of the IDs "BG-794" to "BG-799"" — `10-spec/spec.md:509`; "holds the six cases of C020-TS-115 under the IDs `BG-794` to `BG-799`, each with a note that names C020-REQ-104" — `10-spec/dod.md:24`; ""note": "C018-REQ-102: a bare sdd in a session folder in a change folder (row 5)"" (BG-794) — `tests/guards/bash-corpus.json:7730`; ""id": "BG-842"" … ""note": "C020-REQ-104: the clock verb for the conductor (C020-TS-115)"" — `tests/guards/bash-corpus.json:8284-8290`; "six shell corpus cases of the clock verb, BG-842 to BG-847" — commit `411f7ff3` (C020-T-007); "never `BG-794`" — `20-plan/plan.md:1161`; "allowed cases of `sdd now` from `BG-794`" — `10-spec/spec.md:1654`; "cases from `BG-794`" — `10-spec/spec.md:1796`
- **Why it matters:** The Given of C020-TS-115 is false for every row, and C020-DOD-002 is not met as written. The archive would copy the false scenario into the living specs. No test shows it, because `C020-TS-115.test.ts` finds the cases by their note. The likely source is `docs/chg020-evidence.md:359`, which has the same error.
- **Suggested fix:** Write "BG-842" to "BG-847" in C020-TS-115 and C020-DOD-002, and correct the two rows of C020-COMP-012 (`spec.md:1654`, `:1796`).
- **Status:** resolved — the four places name `BG-842` to `BG-847`, checked by the conductor against the corpus; not re-reviewed by the critic

#### CR-28 — On a scheduling host, C020-REQ-113 requires a confirmation that C020-IF-006 §4 does not ask for when the phase is already in revision
- **Severity:** major
- **Refs:** C020-REQ-113, C020-IF-006, C020-TS-145, C020-REQ-108
- **Evidence:** "and, on a scheduling host, P-01 has chosen `Revise` through the question tool in the confirmation of C020-IF-006 §4, THE sdd CLI SHALL set that phase to `in-revision`, or keep it there when it already is" — `10-spec/spec.md:291`; "**When.** A request to reopen an approved or stale phase reaches the conductor while no gate of that phase is open" — `10-spec/spec.md:1448`; "A request to reopen an approved or stale phase while no gate of that phase is open" — `plugins/architect/skills/gate-protocol/SKILL.md:165`; "A correction that fails the correction criteria is switched by" — `plugins/architect/skills/gate-protocol/SKILL.md:137`; "The CLI side of the switch is C004-REQ-310." — `.sdd/_living/CAP-gates.md:550`
- **Why it matters:** For a phase in revision, §4 and the built wiring ask for no confirmation. The trigger is then never met on Claude Code or in the Copilot package. C004-REQ-310 had no such condition. After the archive, no requirement covers the switch of an open correction there (status kept, row and kind logged), while C020-TS-145 in the same entry expects it.
- **Suggested fix:** "WHEN `/architect:revise <phase> --reason "<text>"` runs and, for an approved or stale phase on a scheduling host, P-01 has chosen `Revise` …", and "the reason, where that confirmation was asked as C020-IF-006 §4 point 3 sets it". Add to the rationale that a phase already in revision needs no confirmation (§4 point 1). No built text changes.
- **Status:** resolved — the suggested wording stands in the statement and the rationale of C020-REQ-113; written by the conductor, not re-reviewed by the critic

#### CR-29 — The reason that C020-DOD-019 gives is wrong for five of its six tests
- **Severity:** minor
- **Refs:** C020-DOD-019, C020-TS-141
- **Evidence:** "not at the final commit, which is older than the revision kind of CHG-004" — `10-spec/dod.md:41`; "export function record(ctx: GateContext, decision: "revise" | "stop", note: string, today?: string, kind: ReviseKind = "revision"" — `src/gate/gate.ts:274` at `48969ef6`
- **Why it matters:** The kind was built on 2026-12-12 (`04feeff2`), before X. Only the revise command's `--kind` step, which C020-TS-141 reads, is newer (`08f76c75`, C004-T-026). Taking the evidence at the archive is still right.
- **Suggested fix:** "… which is older than the `--kind` step of the revise command (C004-T-026; C020-TS-141)".
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

#### CR-30 — C020-TS-139 describes the revise command's call without `--kind`, against C020-TS-141
- **Severity:** minor
- **Refs:** C020-TS-139, C020-TS-141, C020-AC-113.1
- **Evidence:** "the command that "/architect:revise spec 004 --reason \"defect D-001\"" runs" — `10-spec/spec.md:900`; "Then its revise step runs "sdd change revise" with "--kind correction" or "--kind revision"" — `10-spec/spec.md:926`; "Run `sdd change revise <NNN> <phase> --kind <kind> --reason "<reason, verbatim>"`" — `plugins/architect/commands/revise.md:13`
- **Why it matters:** Two scenarios of one living entry would disagree on what the revise command runs. The tested behaviour is unaffected.
- **Suggested fix:** "… runs, the command of "/architect:revise spec 004 …" without its "--kind" …".
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

#### CR-31 — C020-IF-006 §4 point 3 now names `--kind`, but the wiring sections that must state points 1 to 4 do not
- **Severity:** minor
- **Refs:** C020-IF-006, C020-TS-129, C020-DOD-006
- **Evidence:** "with the `--kind` that the correction criteria give (C020-REQ-113)" — `10-spec/spec.md:1456`; "each state points 1 to 4 for their host" — `10-spec/spec.md:1468`; "injected, runs `sdd change revise` only after P-01 chooses `Revise` through AskUserQuestion" — `plugins/architect/skills/gate-protocol/SKILL.md:166`
- **Why it matters:** Read strictly, C020-TS-129 and C020-DOD-006 now ask the wiring for the kind. It stands in `revise.md:13-14` and gate-protocol §7 instead.
- **Suggested fix:** Add to point 3: "the kind comes from the revise command's step (C020-TS-141); the wiring sections need not state it".
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

#### CR-32 — Small inaccuracies left by the archive of CHG-004
- **Severity:** minor
- **Refs:** C020-TS-141, C020-AC-113.1, C020-REQ-108
- **Evidence:** "word for word but for their IDs" — `10-spec/spec.md:969`, while C004-TS-316 carries the tag "@text" (`.sdd/_living/CAP-gates.md:367`) and C020-TS-141 does not; ".sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-026-correction-path.md:34`; status todo, so it runs after" — `10-spec/spec.md:99` (also a `.sdd/004-…` path at `:1874`)
- **Why it matters:** The folder is now under `.sdd/_archive/` and C004-T-026 is built. The meaning of C020-TS-141 is kept, since "Fixtures" defines the conductor text.
- **Suggested fix:** "word for word but for their IDs and the tag `@text`"; correct the two paths and the status.
- **Status:** open — logged, not fixed in this cycle (Q-process-01)

### Rubric of this re-review
| Rubric | Item | Result |
|---|---|---|
| stories | S1 to S6 | pass: C020-US-102 unchanged, still lists C020-REQ-113 |
| requirements | R1, R2, R4, R5, R8, R9, R10, R12 | pass |
| requirements | R3 Unambiguous | CR-31 |
| requirements | R6 Complete | CR-28 |
| requirements | R7 Consistent | CR-27, CR-28 |
| requirements | R11 Delta and evidence | pass: the Delta cites the living C004-REQ-310, with evidence at `CAP-gates.md:342`, `:352` |
| NFRs | N1 to N5 | n/a: no NFR in the reviewed set |
| acceptance | A1, A3, A4, A5 | pass |
| acceptance | A2 Observable and concrete | CR-27, CR-30 |
| domain, interfaces, architecture | D1, D2 | n/a: no entity or lifecycle in the reviewed set |
| domain, interfaces, architecture | D3, D5 | pass |
| domain, interfaces, architecture | D4 Components | CR-27 (C020-COMP-012) |
| DoD and index | O1, O3 | pass |
| DoD and index | O2 Evidence fits the statements | CR-27, CR-29 |
| DoD and index | X1 | n/a: a lite change has no index file |

### Checked, not findings
- **Content of C004-REQ-310.** Apart from CR-28, the statement keeps every clause: status set or kept, later approved phases stale, reason, kind and default. The six scenarios keep their steps and Examples.
- **Archive.** `acceptanceBlocks()` stops at the next heading or at a table row outside a fence. C020-AC-113.1 has no such row before `### Coverage`, so all seven scenarios and both notes reach the living entry (`src/archive/plan.ts:53-70`, `:329-335`).
- **Fixtures.** The five named fixtures are defined in the two acceptance files that `spec.md:317-320` names.
- **Mirror test.** No new line of `spec.md` matches the row patterns at `tests/integration/cli/frontend.test.ts:38` and `:71`.
