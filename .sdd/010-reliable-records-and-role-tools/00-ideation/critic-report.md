---
artifact: critic-report
change: CHG-010
phase: 00-ideation
reviewed_ids: all
---
# Critic report — CHG-010 00-ideation

First review on version 0.1.0 of `ideation.md`, re-review 1 on version 0.2.0. Paths without a folder are in
`.sdd/010-reliable-records-and-role-tools/00-ideation/`. The line numbers in the evidence of CR-1 to CR-19 are those of version 0.1.0.
"The feedback" is `C:/Sandbox/ClaudeCode/rust-agents-sdk/.sdd/_feedback/conductor-pre-ideation.md`; "raw A" to "raw D" are the files in its
folder `conductor-review/`. Finding IDs in backticks are those of the feedback. `sdd lint 010 --phase 00-ideation` reports 0 errors, 0 warnings
for both versions.

## Limitations
- External pages were not fetched again; R-001 was checked for consistency with the documents that use it only.
- The survey's counts (27 citations, 45 example IDs, 12 test files) were not recounted. Its claims on the critic parser, the gate, the
  path guard, the commit path, the defect records and the ID ledger were read again in `src/` and hold.
- The uncommitted work of the CHG-004 session was ignored.

## Summary
Open findings after re-review 1:

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 4 |

24 findings in total: 19 resolved (CR-1 to CR-19), 5 open (CR-20 to CR-24).

## Findings

### CR-1 — The investigation state for defects is dropped without a word, against P-01's answer "All"
- **Severity:** blocker
- **Refs:** C010-DEC-001, C010-R-001
- **Evidence:** The inherited scope names direction 10: "3, 6 (findings, waivers, decisions; delegations are in CHG-011), 8, 10, 11, 12, 14, and the three bug fixes" — `../change.md:33`. Direction 10 is "An investigation state for defects. Hypothesis, then confirmed. A revision requires a confirmed cause or an explicit P-01 "act on hypothesis" with its cost named." — the feedback, line 249 (bold marks left out). P-01 chose "All, max 60 requirements (Recommended) — everything noted for CHG-010" — `questions-log.md:74`, `:78`, and the only later cut is "Errata and budgets" — `questions-log.md:132`. The scope item on defects reads "notes without a status change, evidence on an open defect, a reporter role that does not fall back to the git user, a field for the failing run that comes before a fix" — `ideation.md:64`. A search of the change folder for "hypothes", "investigat" and "spike" finds no statement about it, and none of the survey's 17 claims covers it (`B-05`).
- **Why it matters:** P-01 would approve a scope that he believes holds everything but errata and budgets. The direction answers one of the dearest episodes of the feedback: "A spec revision, two tasks and two ADRs were built on an inferred cause (D-057)" — raw B, line 91. Neither CHG-011 nor CHG-012 lists it (`../../011-implementation-phase-and-coordination/change.md:33`, `../../012-change-size-limits-and-class-wide-checks/change.md:33`), so after G1 no change owns it.
- **Suggested fix:** Ask P-01 (Q-defects-01 of the hand-back): in CHG-010, or in CHG-012. Then add it to scope item 5 with a goal, or to 4.2 with its new owner, and note it in the seed of that change. Correct the size estimate with it (CR-11).
- **Status:** resolved — P-01 answered Q-defects-01; GOAL-7 and scope item 5 hold the cause state, and the seed of CHG-012 holds the investigation tasks. The missing decision record is CR-20.

### CR-2 — Six smaller parts of the inherited directions are neither in scope, nor excluded, nor owned
- **Severity:** major
- **Refs:** C010-OA-002, C010-DEC-002
- **Evidence:** "**Out of scope:** everything listed under 4.2." — `ideation.md:72`; none of these is listed there:
  1. Error codes of the plugin: "give the plugin's codes their own namespace" — raw C, line 579; the survey confirms the claim "Plugin IDs and error codes in shipped text (`C-29`)" — `evidence/baseline-survey.md:38`; the scope item names IDs only: "no IDs of the plugin's own specs in what users read" — `ideation.md:70`.
  2. Chained commands (`D-07`): "chaining stays refused in every candidate" — `options/OA-002-conductor-tools.md:33`; the ideation does not say so.
  3. Direction 8: "open items with their age" and "Batch re-approval of unchanged phases" — the feedback, line 247.
  4. Direction 11: "flagged by trace when missing" — the feedback, line 250; the scope has the field only (`ideation.md:64`).
  5. Direction 14: "a fixed report template" and the ETA — the feedback, line 253. The ideation gives "time estimates" to CHG-012 (`ideation.md:54`), but the seed of CHG-012 names only "task sizing in human days (`C-23`)" — `../../012-change-size-limits-and-class-wide-checks/change.md:34`.
  6. `D-17`, second half: "Interfaces and schemas get a stable living location" — raw D, line 22; scope item 10 has the warning only (`ideation.md:69`).
- **Why it matters:** The spec-writer cannot tell a decision from an oversight, and the critic of the specification cannot check coverage against an incomplete boundary. Item 1 was the cause of mixed codes in a real implementer message (`C-29`).
- **Suggested fix:** One line per part in section 5 or 4.2: in, out with the reason, or the change that takes it. Where CHG-012 takes it, say so in its seed.
- **Status:** resolved — all six parts have a place: parts 1, 2 and 6 in 4.2, part 3 in scope item 3 and 4.2, parts 4 and 5 in 4.2; the seeds of CHG-011 and CHG-012 name what they take.

### CR-3 — GOAL-5 promises what section 11 leaves open and C010-DEC-002 limits
- **Severity:** major
- **Refs:** C010-DEC-002, C010-OA-002
- **Evidence:** "**GOAL-5 — P-01 types no command for the conductor**, except pushes. The conductor reads the time, commits its records and reads the state of pull requests itself" — `ideation.md:49`. Open: "Rule of the commit verb for `change.md`, `registry.json`, `SDD.md` and task files, which both sessions write" — `ideation.md:125`. The analysis proposes: "The safe default is to refuse and name the file." — `options/OA-002-conductor-tools.md:124-125`. Those files are the conductor's records: a defect is stored in the manifest (`writeTextAtomic(join(changeDir, "change.md")`, `src/tracking/defect.ts:21`), and P-01 was told that without the rule he "keeps typing the commits for closed defects and status records" — `questions-log.md:155`. Pull requests: "Hosts served by it get no pull request view." — `decisions/DEC-002-clock-commit-and-github-reads.md:21`.
- **Why it matters:** With the proposed default the verb refuses exactly the commits it was asked for whenever the implementer has touched the same file, which is the normal case of `B-08`. GOAL-5 would then fail while every requirement passes. The goal also has no exception for hosts without the `gh` rows.
- **Suggested fix:** Either settle the direction of the rule now (for example: which files the verb may always commit, and what happens to the other session's lines in them), or word GOAL-5 with its limits: the files it covers, and the hosts where the pull request view exists. Name P-01 as owner of the question if the answer can be "P-01 still types these commits"; section 11 names him only for a limit on the implementer.
- **Status:** resolved — GOAL-5 names its two limits, section 8 gives the direction, section 11 names P-01 as co-owner. The direction itself has a gap, CR-22.

### CR-4 — The gate commit is decided in section 5 and open in section 11
- **Severity:** major
- **Refs:** C010-DEC-002, C010-OA-002
- **Evidence:** In scope: "**Clock and commit verbs,** and a gate commit that does not sweep drafts (C010-DEC-002)." — `ideation.md:65`. Open: "Whether the gate commit keeps adding the whole change folder" — `ideation.md:126`. The cited decision says nothing on it: "Two new sdd verbs: one prints the time, one commits named files under `.sdd/`." — `decisions/DEC-002-clock-commit-and-github-reads.md:14`. The analysis lists it as a point to settle: "Whether `sdd gate approve --commit` keeps adding the whole change folder." — `options/OA-002-conductor-tools.md:126`.
- **Why it matters:** Adding the whole folder is what sweeps the drafts (`git add` in `src/gate/commit.ts:35-36`), so the two lines contradict each other. The architect may answer "keep" in good faith and lose a scope item. The reader is also sent to a decision that does not exist.
- **Suggested fix:** State the outcome as decided (drafts are not swept) without citing the DEC for it, and reduce the open question to the means, for example which files a gate commit takes.
- **Status:** resolved — scope item 6 and section 8 state the outcome without the citation; section 11 asks only which files are taken.

### CR-5 — Q-majors-01 changes the approval rule, contradicts C010-DEC-001 and has no DEC
- **Severity:** major
- **Refs:** C010-DEC-001, C010-OA-001, C001-REQ-808
- **Evidence:** GOAL-2: "No approval is recorded while an open or not re-checked major lacks P-01's acceptance or waiver (Q-majors-01)." — `ideation.md:46`. The decision record: "The state rules of C010-OA-001 (section "Rules that hold for every candidate except A") apply" — `decisions/DEC-001-review-files-and-state-log.md:14`; one of these rules is "The gate refuses a blocker that is open or only fixed. It lists fixed majors and minors as "not re-checked"" — `options/OA-001-record-storage.md:56`. Section 7: "Q-order-01, Q-scope-01, Q-cut-01, Q-majors-01 and Q-constitution-01 are scope and rule answers without a DEC record" — `ideation.md:89`. The question is logged as "**Material:** no" — `questions-log.md:140`, though it adds a refusal to `sdd gate approve`, and the method says "A decision is **material** when it changes scope, architecture, an interface, an NFR threshold or a dependency" — `plugins/architect/skills/options-analysis/SKILL.md:8-9`.
- **Why it matters:** Two records give two answers for a fixed major: listed, or refusing the approval. "Accepts" is also a new outcome: the states are open, fixed, resolved, rejected and waived (`options/OA-001-record-storage.md:46-52`), so nobody can say what an accepted major becomes, how it differs from a waived one, or whether the acceptance still holds at the next approval of the phase.
- **Suggested fix:** Record Q-majors-01 as a DEC with its three options, say that it replaces the rule for fixed majors in C010-DEC-001, and define "accept" against "waive" (or use one word). P-01's answer stands; it needs no new question.
- **Status:** resolved — C010-DEC-004 records the options, defines accepting as a waiver that lasts until the finding is reopened, and replaces the old rule; C010-DEC-001 points to it. Changes with an old report are not covered, CR-23.

### CR-6 — The mitigation for "accepting becomes a reflex" works the other way round
- **Severity:** major
- **Refs:** C004-REQ-202, C004-REQ-205, C010-DEC-001
- **Evidence:** "Accepting each open major becomes a reflex, as "Approve" did | medium | medium | CHG-004's review budget keeps the list short" — `ideation.md:110`. The budget: "WHILE a phase has had two re-reviews after its first critique, IF the last fix round fixed no blocker finding, THEN THE conductor SHALL NOT dispatch a further re-review of that phase." and its rationale "majors found after the second re-review reach the gate open (C004-REQ-205)" — `../../004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-02-quality/requirements.md:25-26`. Only the critic, by a re-review, sets `resolved` — `options/OA-001-record-storage.md:50`.
- **Why it matters:** The budget limits new findings, but each major fixed after the second re-review can never be re-checked, so it stays on P-01's list by rule, not by exception. Nobody looked at how CHG-004's cap and the new approval condition act together. This is the largest effect of the overlap, and it lands on P-01, whose gate answers were "Approve" in 45 of 45 cases (the feedback, line 42).
- **Suggested fix:** Correct the risk row. Then decide how the two rules fit: for example a delta to C004-REQ-202 that allows a check of the fixed majors only, or one answer that covers all fixed majors while open ones are named singly. List it in section 11 with P-01 as owner if it changes CHG-004's cap.
- **Status:** resolved — P-01 answered Q-fixedmajors-01 (one answer for all fixed, CHG-004's limit stays); C010-DEC-004 and both risk rows follow it.

### CR-7 — The ideation and C010-OA-001 disagree on whom the guard of the state log binds
- **Severity:** minor
- **Refs:** C010-DEC-001, C010-OA-001, C001-IF-07
- **Evidence:** "The path guard protects the state log by name; the CLI writes it as an append with every earlier line unchanged." — `ideation.md:95`. The analysis: "the path guard can refuse it by name for specialists, but not for the conductor's main session. This must be specified for the score of 5 to hold." — `options/OA-001-record-storage.md:134-135`. The hook contract speaks against the analysis: the caller identity is "`architect:<agent>` for Architect subagents and for a session started with `--agent architect:<agent>`" and "absent for a plain main session" — `../../_archive/001-architect-agent-suite/10-spec/50-interfaces/hooks-contract.md:24`. Who is not bound is the plain session: `if (!isArchitectAgent(input)) return { allow: true };` — `src/hooks/guard-path.ts:60`.
- **Why it matters:** The chosen option's trust score of 5 hangs on this point, and the two documents give the specification opposite starting facts. By the contract the conductor can be refused, so the ideation is nearer the truth; the uncovered writer is the implementer session, which shares the working tree. Neither the ideation nor its risk table says so.
- **Suggested fix:** Correct the sentence in C010-OA-001, and name the plain session in section 8 as the remaining gap. A check that does not depend on the caller (the CLI notices a changed earlier line and the gate refuses) would close it; its form belongs to the specification.
- **Status:** resolved — C010-OA-001 is corrected; section 8 names the plain session and adds the check by the CLI.

### CR-8 — The questions log becomes the proof of P-01's decisions and leaves the approval hash at the same time
- **Severity:** major
- **Refs:** C010-DEC-001, C010-DEC-003, C010-OA-003
- **Evidence:** "an entry for P-01 without a logged source is refused (C010-DEC-001)" — `ideation.md:48`; the source is "the ID of a question whose answer is logged, or the gate" — `options/OA-001-record-storage.md:54`. At the same time: "Questions logs and critic reports are left out by exact file name." — `decisions/DEC-003-approval-covers-text-and-links.md:14`, with the consequence "An answer changed in a log after the gate no longer shows as stale. It counts only once it reaches a requirement or a decision, which are covered." — `options/OA-003-approval-coverage.md:128-129`.
- **Why it matters:** That consequence is no longer true with C010-DEC-001: a waiver or a rejected blocker points straight at the logged answer and at no requirement. After a gate the conductor, who writes that file, can change the answer that a waiver cites, and no check notices. Each decision is sound alone; together they remove the only protection the source has today. The ideation does not mention it, and GOAL-3 counts the exclusion as a gain (`ideation.md:47`).
- **Suggested fix:** State the interplay in section 8 and as a risk, and name a direction: for example the state log keeps the answer's words, or their hash, with the entry. P-01's choice in Q-approval-01 does not have to change.
- **Status:** resolved — the entry keeps P-01's words beside the link (GOAL-4, section 8, C010-DEC-001 Consequences), and the log that holds them is protected (CR-7).

### CR-9 — GOAL-6 promises more than its scope item can deliver
- **Severity:** major
- **Refs:** C010-R-001, C004-IF-005
- **Evidence:** "Text given to the CLI reaches the record character for character, whatever shell carries the command (`B-09`)." — `ideation.md:50`. The scope item: "**Free text** from a file for every option that takes it." — `ideation.md:63`. The argument form stays, and there the text is damaged before the CLI runs: "only a file form or a guard rule on `$` in the arguments of writing commands prevents it" — `evidence/baseline-survey.md:87-88`, with "guard rule on `$` optional" — `evidence/baseline-survey.md:148`. One record cannot hold free text unchanged at all: the Gate log writes `c.replace(/\|/g, "\\|").replace(/\n/g, " ")` — `src/workspace/change-md.ts:108`, and CHG-004 keeps "pipes escaped, line breaks replaced by a space, as today" — `../../004-cost-and-token-efficiency/10-spec/50-interfaces/gate-delta.md:79`.
- **Why it matters:** An agent that keeps using `--note "…"` corrupts the record exactly as in `B-09`, with the scope item fully built. The test of the goal fails for every answer of more than one line in the Gate log, the place where P-01's words matter most.
- **Suggested fix:** Limit the goal to text given by file, and say in scope what happens to the argument form (refused by the guard when it holds `$`, forbidden by the agent texts, or removed). Say which records keep the text unchanged and what the Gate log shows.
- **Status:** resolved — GOAL-6 is limited to text from a file, scope item 4 adds the refusal of arguments, section 8 says what the Gate log shows. For whom the refusal works is CR-21.

### CR-10 — No goal names its check, and parts of the goals cannot be checked
- **Severity:** major
- **Refs:** C010-DEC-001, C010-DEC-002, C010-DEC-003
- **Evidence:** Section 4.1 has six goals and no measure, baseline or check (`ideation.md:45-50`). Not observable: "no record holds a time that was not read from a tool" — `ideation.md:49`. No limit stated: "Every finding is counted once, with its real severity and state" — `ideation.md:45` — against "Two readers exist for a time: the new one, and today's parser for changes that already have a report." — `ideation.md:94`; for those changes the state is still guessed. Two readings: "Every closure, rejection, waiver and decision has an author, a date and a source" — `ideation.md:48`; a closed defect records no author (`Object.assign(d, { status: "closed", resolution, closed_at: today });`, `src/tracking/defect.ts:43`), and scope item 5 (`ideation.md:64`) does not add one.
- **Why it matters:** The measures exist in the evidence and are not used: 24 commands typed by P-01, 15 of them git (`options/OA-002-conductor-tools.md:15-16`); 8 majors shown as open and 14 findings invisible (`options/OA-001-record-storage.md:23`). Without them the specification has no pass line, and "gates I can trust" is judged by opinion. The ideation of CHG-004 names a check for each goal.
- **Suggested fix:** One check per goal, for example a replay of the report forms of `C-02` and `C-03` for GOAL-1, and 0 typed commits outside pushes for GOAL-5. Word the time rule so that it can be tested (times are written by the CLI only, or the rule is an agent rule with an eval). State the limit for changes with an old report. Say "closure of a finding", or add the closer to defects.
- **Status:** resolved — each of the seven goals has a check, GOAL-1 states the limit for old reports, GOAL-4 speaks of findings. The wording of the time check is CR-24.

### CR-11 — The size that decides G1 has no derivation
- **Severity:** major
- **Refs:** C010-OA-001, C010-DEC-002
- **Evidence:** "the count of about 54 requirements, estimated from the twelve scope items, is close enough to decide the cut" — `ideation.md:117`. No file of the phase holds an estimate per scope item. The only source is "Rough size, confidence low: 45 to 65 requirements across the 12 areas" — `evidence/baseline-survey.md:155`; the table it refers to has ten rows (`evidence/baseline-survey.md:144-153`), holds the ID blocks that have left the scope, and has no row for task and defect records, status, or the remaining guard refusals (items 5, 9 and part of 7). P-01 was told "about 60" and "leaving about 54" without the range — `questions-log.md:128`, `:132`.
- **Why it matters:** P-01's rule applies now: "above 60 estimated requirements at G1, the least valuable part becomes its own change" — `questions-log.md:74`. The range reaches 65, and the items without a row, CR-1 and CR-2 can only add to it. If the estimate is wrong, the cut comes at G2, after the work, which is the option P-01 did not take ("the work on the cut part would be lost" — `questions-log.md:134`).
- **Suggested fix:** A table with one estimate per scope item (about 15 for item 1 is already in C010-OA-001), the sum and the range, beside the limit. If the upper end passes 60, name the part that leaves now.
- **Status:** resolved — section 5 has an estimate per item (the sum of 58 is right) and the range; P-01 was told the correction and cut a part with Q-size-01.

### CR-12 — The cut order removes an outcome P-01 named before items that serve no goal
- **Severity:** major
- **Refs:** C010-DEC-002, C010-OA-002
- **Evidence:** "**Cut order if the count passes 60 in the specification:** the `gh` rows first (C010-DEC-002, Consequences), then item 11." — `ideation.md:74`. P-01 was asked for the outcomes because they set "the order in which scope is cut if the size limit is reached" — `questions-log.md:61`, and chose "the conductor reads the clock and pull requests" — `questions-log.md:64`. He took the option with pull requests although the other scored higher (`questions-log.md:101-103`), and did not take "Also the pull request view" when asked what to cut — `questions-log.md:133`. Items 9, 10 and 11 (status, archive, plugin texts; `ideation.md:68-70`) belong to none of the six goals.
- **Why it matters:** P-01 decided twice to keep this part, and the draft gives it up first without telling him. The basis is building order (the rows "can be dropped without touching the rest"), not value, while Q-scope-01 speaks of "the least valuable part".
- **Suggested fix:** Put the items without a goal first and the `gh` rows last, or ask P-01 for the order in the same round as Q-defects-01. Give items 9 to 11 a goal, or say why they are in scope without one.
- **Status:** resolved — the three items left the scope (Q-size-01), every remaining item names its goal, and the `gh` rows go last.

### CR-13 — The condition under which the research calls the `gh` reads safe is not carried
- **Severity:** major
- **Refs:** C010-R-001, C010-DEC-002
- **Evidence:** "`gh` can be offered to agents as a short list of read subcommands only if the guard also refuses `--web`, [...] and any change of `GH_*` environment, and the token is a fine-grained read-only token. Without the token limit the allow-list is the only barrier." — `research/R-001-review-records-and-agent-tools.md:75`. The risk row: "A wrong entry in the guard lets a writing command through | low | high | exact rows with fixed flags; new guard cases; 0 false allows stays the limit" — `ideation.md:105`. P-01 was told "needs the GitHub tool signed in" — `questions-log.md:101`. The word "token" does not occur in C010-OA-002, C010-DEC-002 or the ideation.
- **Why it matters:** The research names two barriers and the change keeps one. A normal `gh` sign-in can write to the repository, so one wrong row has the high impact of the risk table, and P-01 has not been told that a read-only token would remove it.
- **Suggested fix:** Add the token to the risk row and to section 11 (recommended, checked by `/architect:doctor`, or deliberately left to the user), and state that the decision goes without it if so.
- **Status:** resolved — section 9 has a row on the sign-in that can write, and section 11 puts the token to P-01 for the specification.

### CR-14 — The survey result is reported with wrong numbers
- **Severity:** minor
- **Refs:** C010-R-001
- **Evidence:** "14 of 17 claims hold, 3 in part, none refuted; commit 43c37dd" — `ideation.md:80`. The verdict column (`evidence/baseline-survey.md:29-45`) has one "partly" (claim 9) and one "holds, narrower" (claim 3); the other 15 read "holds".
- **Why it matters:** It is the one figure by which P-01 judges the evidence of the whole change, and it does not match the source.
- **Suggested fix:** "15 hold, 1 holds narrower (claim 3), 1 in part (claim 9)", or name the third claim.
- **Status:** resolved — section 6 gives 15, 1 and 1, with the claims named.

### CR-15 — The problem statement blames typed commands on the missing pull request view
- **Severity:** minor
- **Refs:** C010-OA-002
- **Evidence:** "with no commit and no view of pull requests it had P-01 type commands for it" — `ideation.md:24`. The analysis: "none of the 24 typed commands of `A-06` is listed as `gh`" — `options/OA-002-conductor-tools.md:101-102`. The source lists 15 git, 8 python and 1 pwd — raw A, line 107.
- **Why it matters:** The effect of the missing view was another one: the conductor could not say whether a pull request was ready (`A-12`). The statement also says "no commit", while the gate commit exists.
- **Suggested fix:** "with no commit outside gate approvals it had P-01 type them, and it could not say whether a pull request was ready".
- **Status:** resolved — section 2 is corrected.

### CR-16 — An assumption reads as already tested, and nothing was tested
- **Severity:** minor
- **Refs:** C010-R-001
- **Evidence:** "free text needs another route; tested on Git Bash and both PowerShell versions" — `ideation.md:118`. The research: "this is an inference from the guard rules and from the file options above, not tested" — `research/R-001-review-records-and-agent-tools.md:76`.
- **Why it matters:** A reader takes the risk as closed. The open point is also not the shell, since the CLI reads the file itself, but the file: its encoding, byte order mark and line ends as each host writes them, which GOAL-6 depends on.
- **Suggested fix:** "to be tested on Git Bash and both PowerShell versions before G3" or the phase that fits, and name the file's encoding and line ends as what can be wrong.
- **Status:** resolved — section 10 says "not tested yet, to be tested before G3" and names the encoding mark and line ends.

### CR-17 — Rejecting a blocker does not fit the constitution, and the planned amendment does not cover it
- **Severity:** minor
- **Refs:** C010-DEC-001
- **Evidence:** "only P-01 waives, or rejects a major or blocker, with a link to the logged answer" — `decisions/DEC-001-review-files-and-state-log.md:14`. The quality bar: "the critic's blocker findings resolved or waived by P-01" — `../../_constitution/constitution.md:32`. The scope: "**Constitution:** the added rule for record commits, approved by P-01 at G0 (Q-constitution-01)." — `ideation.md:71`.
- **Why it matters:** With the new closed set of states a rejected blocker is neither resolved nor waived, so a gate that the CLI allows breaks the constitution as written. P-01 agreed to "one added rule" only.
- **Suggested fix:** Add the wording "resolved, rejected or waived" to item 12 and mention it to P-01 with the G0 text, or let P-01 waive blockers only.
- **Status:** resolved — scope item 9 and the consequences of C010-DEC-001 put the wording to P-01 at G0.

### CR-18 — The exclusion of ID blocks rests on a reading that task C004-T-010 does not contain
- **Severity:** minor
- **Refs:** C004-T-010, C004-TC-161
- **Evidence:** "the task can apply them inside `nextId` within its targets, and its regression test fails before the fix" — `questions-log.md:124`. The survey: "its regression test (`C004-TC-161`, "fails before the fix") cannot fail unless the fixture already defines a block" — `evidence/baseline-survey.md:93-94`. The task says "Find why `--block` is ignored [...] and fix it in the same function" — `../../004-cost-and-token-efficiency/20-plan/50-tasks/T-010-id-next-count.md:44-45`. The shipped rule cited for the ranges names stories and requirements only, "CAP-03 → `US-3nn`, `REQ-3nn`" (`plugins/architect/skills/user-stories/SKILL.md:16`), while the task reproduces the fault with two scenario IDs.
- **Why it matters:** The reading is sound, but it lives in the log of another change. If the implementer adds a test with a defined block, as the existing one has, it passes at once, the task closes and `C-27` stays, with no change left that owns it. P-01's decision to fix it in CHG-004 is not in doubt.
- **Suggested fix:** Pass the cause and the derived ranges (scenario IDs included) to the CHG-004 session, and add to the assumption in `ideation.md:116` that `C-27` returns to CHG-010 if C004-T-010 does not close it.
- **Status:** resolved — section 10 names scenario IDs and the return of `C-27`. Whether the CHG-004 session has been told cannot be seen in the files.

### CR-19 — CHG-008 may replace the code that CHG-010 extends, and is not mentioned
- **Severity:** minor
- **Refs:** C010-DEC-002, C008-DEC-001
- **Evidence:** Q-order-01 sets the order against CHG-004 only — `questions-log.md:48`, and section 9 has no row on CHG-008. CHG-008 was approved at G3 in commit 43c37dd, the commit of the survey; one of its four conclusions is "**Rust go** (migrate by the full rewrite of C008-DEC-001)" — `../../008-rust-switch-assessment/00-ideation/ideation.md:47`, for "the `sdd` CLI, the hook guards and the sdd-mcp server" — the same file, line 22.
- **Why it matters:** CHG-010 adds about 54 requirements, most of them to exactly that code, and new guard rows after CHG-008 has frozen its guard corpus. P-01 may want the go/no-go before G3 of CHG-010. The specification itself is not affected, hence minor.
- **Suggested fix:** A risk row, and a deferred question for 20-plan with P-01 as owner: the order of CHG-010's implementation and CHG-008's decision.
- **Status:** resolved — section 9 has the risk row, section 11 the question with P-01 as owner.

### CR-20 — Q-defects-01 is a material decision without a DEC, and nobody is named who confirms a cause
- **Severity:** major
- **Refs:** C010-DEC-001, C010-DEC-004, C001-REQ-312
- **Evidence:** The log: "**Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-critic, CR-1)" — `questions-log.md:165`. The ideation: "The other answers of section 3 set order, size and rules; they are applied in sections 4, 5 and 10 without a DEC record." — `ideation.md:110`. The rule: "every key decision has a DEC record or is an Open question with an owner" — `plugins/architect/skills/phase-ideation/SKILL.md:117`. The content: "A defect says whether its cause is suspected or confirmed, and a spec or plan revision on a suspected cause needs P-01's word" — `ideation.md:63`, with the check "a revision that names a defect with a suspected cause is refused without P-01's logged answer" — `ideation.md:64`. No file of the phase says who may set "confirmed", on what evidence, or what happens when the revision names no defect; section 11 does not list it. For findings the same question is answered: "resolved | the critic only, by a re-review" — `options/OA-001-record-storage.md:50`.
- **Why it matters:** It adds a refusal to the revise command, an interface that CHG-004 also changes (`../../004-cost-and-token-efficiency/10-spec/20-capabilities/CAP-03-gates/requirements.md:98`), and the specification can cite only a line of the log for it. If the conductor may set "confirmed" without evidence, or leave the defect out of the reason, GOAL-7 passes its check and the episode of `B-05`, an inferred cause taken as the real one, can happen again.
- **Suggested fix:** A DEC for Q-defects-01 with the four candidates of the log and P-01's words, and section 7 corrected. Its consequences name who confirms a cause and with what evidence, and that a revision caused by a defect names it; or section 11 lists these points with an owner. No new question to P-01 is needed. Do it before G1: a file added afterwards makes the approved phase stale.
- **Status:** open

### CR-21 — The refusal of risky arguments does not reach the implementer's session
- **Severity:** minor
- **Refs:** C010-R-001, C001-IF-07
- **Evidence:** "Text given as an argument is refused when the shell could alter it." — `ideation.md:61`, and scope item 4 — `ideation.md:85`. Only the guard sees the text before the shell does: "the corruption of `B-09` happens in the shell before the CLI runs" — `evidence/baseline-survey.md:87`. The guard leaves plain sessions alone: `if (!isArchitectAgent(input)) return { allow: true };` — `src/hooks/guard-bash.ts:402`. The shipped hand-off tells that session to write `sdd task set <task-id> --status done --commit <sha> --note "<summary>"` — `plugins/architect/templates/full/20-plan/handoff.md:24`.
- **Why it matters:** A requirement taken from the goal as worded cannot be met for the implementer's notes, reasons and defect summaries. Section 8 names this gap for the state log, not for free text.
- **Suggested fix:** Say for whom the refusal holds, and what covers the plain session: the hand-off texts prescribe the file form, or the CLI no longer takes free text as an argument.
- **Status:** open

### CR-22 — The direction for shared files contradicts C010-OA-002 and misses the conductor's own edits
- **Severity:** minor
- **Refs:** C010-DEC-002, C010-OA-002
- **Evidence:** "the commit verb may take such a file when the open edits in it are the CLI's own records; it refuses other edits and names them" — `ideation.md:118`. The analysis counts as a binding constraint: "work that an implementer session staged or left uncommitted is never committed" — `options/OA-002-conductor-tools.md:31`. The CLI is not the only legitimate writer of the manifest: "The conductor itself sets a phase `draft` when it starts the phase and `in-review` when it presents the gate" — `plugins/architect/skills/sdd-conventions/SKILL.md:94-95`.
- **Why it matters:** A task status that the implementer wrote through the CLI and left uncommitted is taken by the direction and forbidden by the analysis. And after a phase status set by hand, the verb refuses `change.md`, so P-01 types the commit and the check of GOAL-5 fails.
- **Suggested fix:** Correct the sentence in C010-OA-002 as was done for CR-7 (code and staged content are never committed; status lines written by the CLI may be), and add the conductor's phase status to what the verb takes, or let the CLI set it.
- **Status:** open

### CR-23 — C010-DEC-004 does not say whether it applies to changes with an old report
- **Severity:** minor
- **Refs:** C010-DEC-004, C010-DEC-001
- **Evidence:** "The CLI refuses an approval while a major lacks P-01's acceptance" — `decisions/DEC-004-open-majors-need-an-acceptance.md:14`. "changes with an old report finish with the old reader" — `decisions/DEC-001-review-files-and-state-log.md:27`. That reader knows no "fixed": "only open, resolved or waived count; any other word, "rejected" included, reads as open" — `evidence/baseline-survey.md:207`.
- **Why it matters:** In such a change a fixed major reads as open and asks for its own word, against the group answer of Q-fixedmajors-01. The 8 resolved majors of `C-02`, until now a wrong count, would refuse the approval. This meets every user who updates in the middle of a change.
- **Suggested fix:** One sentence in C010-DEC-004: the old rule stays for changes with an old report, or the new one applies and how "fixed" is read there.
- **Status:** open

### CR-24 — The time check of GOAL-5 fails on records that agents write by hand
- **Severity:** minor
- **Refs:** C010-DEC-002, C010-OA-001
- **Evidence:** "every date and time in a record is written by the CLI" — `ideation.md:60`. Decision records stay hand-written: "Keep DEC and ADR files as the place of the decision text." — `options/OA-001-record-storage.md:176`, and they hold typed dates: "| 2026-12-09 | Jerome LACUBE (P-01) |" — `decisions/DEC-004-open-majors-need-an-acceptance.md:34`. The questions log dates its rounds in the same way. For these the scope has an agent rule only: "the rule never to state a time that was not read" — `ideation.md:89`.
- **Why it matters:** Taken literally, the check fails on the first decision record, or the specification adds commands that no scope item counts.
- **Suggested fix:** Name the records meant (state log, Gate log, manifest, task reports); for dates in hand-written files the agent rule holds, checked by an eval.
- **Status:** open

## Re-review 1
Version 0.2.0 of 2026-12-09. Read again: CR-1 to CR-19, sections 2 to 11 of `ideation.md`, round 5 of the questions log, C010-DEC-001 to
C010-DEC-004, C010-OA-001, C010-OA-002, the handed-over lines in the seeds of CHG-011 and CHG-012, and, as their counterpart, C004-REQ-201
to C004-REQ-205.

- **Earlier findings:** all 19 are resolved. The three answers of round 5 are applied as given, and section 3 repeats them word for word.
- **New findings:** 1 major (CR-20), 4 minors (CR-21 to CR-24). Each comes from a passage added for round 5 or for a fix.
- **Seen, not raised as findings:**
  - The estimate of 58 is within P-01's limit, but its range ends at 68 (`ideation.md:91`). The cut order (`ideation.md:94`) frees roughly 6 to 8 requirements by my estimate, so at the top of the range P-01 would have to cut again at G2.
  - The small change for status, archive and plugin texts is "not created yet" (`ideation.md:72`) and has no owner in section 11; its items are kept by the table of 4.2 only.

## Rubric
State after re-review 1.

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | pass: each fault was found again in `src/`; CR-15 resolved |
| ideation | I2 Goals measurable | pass: one check per goal; wording of two of them CR-21, CR-24 |
| ideation | I3 Non-goals and scope boundary explicit | pass: CR-1, CR-2, CR-4 and CR-12 resolved |
| ideation | I4 Material decisions have a DEC with at least 2 presented options | CR-20; C010-DEC-001 to C010-DEC-004 pass |
| ideation | I5 Open questions classified, with an owner | pass: none blocks G1, each has an owner and a phase; missing point in CR-20 |
| ideation | I6 Key risks and assumptions listed | pass; gaps in the design direction CR-22, CR-23 |
| ideation | I7 Baseline survey exists and is cited | pass: CR-14 resolved |
| ideation | I8 Sources cited for external claims | pass: R-001 and C010-OA-002 give address and date; low-confidence sources are named in section 6 |
| ideation | I9 Answers logged verbatim, with embedded instructions | pass: section 3 equals the log, round 5 included; near ties disclosed; no embedded instruction found |
| ideation | I10 Profile confirmed by P-01 | pass: Q-profile-01, "full (Recommended)" |
| brief | Scope against CHG-004 | pass: CR-6 and CR-18 resolved; C010-DEC-004 fits C004-REQ-202 and C004-REQ-205 |
| brief | Constitution | pass: CR-17 resolved; the network, daemon and write rules are respected by sections 5 and 8 |

## Verdict
**go**

- No blocker is open. CR-1 is settled by P-01's answer to Q-defects-01, and none of the new findings is a blocker.
- One major is open (CR-20): the decision on the cause state needs its record, with who confirms a cause. It needs no answer from P-01, and it should be fixed before G1, because a file added after the approval makes the phase stale.
- The four new minors are one or two sentences each and fit in the same edit; left open, they are to be settled in the specification.
- The size rule of Q-scope-01 is met with an estimate of 58 against 60, at low confidence.
