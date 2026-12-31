---
artifact: critic-report
change: CHG-024
phase: 00-ideation
reviewed_ids: [C001-REQ-117, C001-REQ-905, C001-ADR-003, C005-TS-175, C010-REQ-205, C010-IF-001, C021-IF-001, C021-REQ-301]
---
# Critic report — CHG-024 00-ideation

**This is re-review 1**, of version 0.2.0 of `ideation.md`. The input pack lists no changed or linked ID, because a lite ideation defines none. I reviewed the text that changed for CR-1 to CR-9 (sections 2, 4, 5, 7, 8, 9 and 11) and what refers to it. `reviewed_ids` holds the IDs that this text names.

**Run, read-only:** `sdd lint 024` (whole change, and `--phase 00-ideation`), `sdd lint 003`, `git status`. No test, build or check was run. "Derived" below means read from code, not run.

**Paths.** Paths without a folder are in `00-ideation/`. In CR-1 to CR-9 the evidence quotes version 0.1.0 with its line numbers; the Status line cites version 0.2.0. The lint errors in `10-spec/spec.md` are the fault that this change repairs and are no finding. The phase itself has no lint finding.

## Summary
Open findings:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 4 |

CR-1 to CR-9 are resolved. CR-10 to CR-13 are new; each comes from the edits or from a sentence that the edits left behind.

## Findings

### CR-1 — G-2 promises a gate refusal that the design does not give, and NG-3 rules it out
- **Severity:** major
- **Refs:** C001-REQ-807, C010-REQ-205
- **Evidence:**
  - "and `sdd gate approve` never accepts an untouched template." — `ideation.md:46` (G-2)
  - "The gate does not: approving a phase judges every file of it." — `ideation.md:109`
  - "No change to gates, guards, permissions or tool lists." — `ideation.md:60` (NG-3)
  - "if (!c.spec.planStarted || !doc) continue;" — `src/lint/rules/hand-001.ts:20`; the same guard stands in `plan-001.ts:19` and in the other plan rules
  - "the status of the phase being approved is not checked." — `evidence/baseline-survey.md:210` (E-15)
  - Observed: `sdd gate show 024 20-plan`, on the untouched `plan.md` and `handoff.md`, prints "Coverage: TR-06 1/1 · TR-07 1/1 · TR-08 1/1", "Lint: 0 error · 0 warn · 0 info" and "Open markers: none".
- **Why it matters:** For `10-spec` the gate refuses an untouched template through its lint errors. For `20-plan` it does not: while the plan is `not-started`, the plan rules skip it, and the gate summary of an unwritten plan looks complete. Once the specification is approved and defines `REQ-101`, `AC-101.1` and `TS-101`, nothing stops the approval of such a plan (derived from `approvalBlockers()`, `src/gate/gate.ts:213-228`). Keeping the new exception out of the gate does not change that. G-2 therefore needs a new gate check, which NG-3 excludes, and the specification would have to choose between the two.
- **Suggested fix:** Decide which one is meant. P-01 accepted "a gate never skips it" (`questions-log.md:83`), and this wording fits it without new gate behaviour: "`sdd gate approve` judges an untouched template as today". If the refusal is wanted for the plan too, add it as a goal of its own, take it out of NG-3, and name `src/gate/` in the scope.
- **Status:** resolved — re-review 1. G-2 now says that `sdd gate approve` "judges an untouched template as today" (`ideation.md:49`), which agrees with NG-3 (`ideation.md:65`). The missing refusal for the plan is named and left to the revision of CHG-010 (`ideation.md:77-78`). One sentence of section 8 was not adapted: CR-10.

### CR-2 — Templates of older CLI versions: required in section 8, open in section 11, and given up in P-01's answer
- **Severity:** major
- **Refs:** C010-T-007, C001-REQ-117
- **Evidence:**
  - "The comparison must hold when:" … "the file was made by another CLI version: the hand-off template carries the version number, and templates change between versions;" — `ideation.md:109-111`
  - "Whether older template texts are recognised too, is for the" … "specification." — `ideation.md:115-116`
  - "Changes made by an older version with another template may still show errors." — `questions-log.md:83`, in the option P-01 chose
  - "`plugins/architect/templates/lite/20-plan/handoff.md`" — listed under "modify" in C010-T-007, `.sdd/010-reliable-records-and-role-tools/20-plan/50-tasks/T-007-hand-off-in-file-form.md:29`
  - "| 003 | OpenCode release | 00-ideation | not-started | 0/1 | 0 | — |" — `.sdd/SDD.md:31`
- **Why it matters:** The case is already in this repository. CHG-003 is an active lite change whose `20-plan/plan.md` has no "### Checkpoints" section, while the present template has one (`plugins/architect/templates/lite/20-plan/plan.md:12`). If only the present text counts, its placeholder task stays in the count. A further effect depends on how files are skipped: that plan refers to `C003-REQ-101` (`plan.md:17` of CHG-003), which only the untouched `spec.md` defines. If skipping `spec.md` also removes its definitions, `TR-12` reports new errors in `plan.md`. CHG-010, planned right after this change, then alters the hand-off template, so every lite change made before it carries an older text. G-1 says "a new lite change", which may or may not leave these out.
- **Suggested fix:** Settle it here, in one place. Either older shipped texts are recognised (say how, for example by a stored list of their hashes with the filled-in values taken out), or G-1 covers only changes made with the present templates and section 8 drops "templates change between versions". In both cases say that the IDs in an untouched template still resolve references from other files.
- **Status:** resolved — re-review 1. G-1 covers "A lite change made with the present templates" (`ideation.md:43`), section 8 leaves older texts out and points to P-01's answer (`ideation.md:119`), and section 5 lists the limit with CHG-003 as the example (`ideation.md:76`). The IDs of an ignored file still resolve (`ideation.md:121`). The row in section 11 is gone. The new wording on filled-in values opens CR-11.

### CR-3 — The check of G-1 can pass without the fix, and it covers one of four commands
- **Severity:** major
- **Refs:** C001-REQ-118, C004-REQ-210
- **Evidence:**
  - "Check: the test `frontend.test.ts:207` passes with a lite change" … "whose ideation is approved and whose specification has not started." — `ideation.md:43-44`
  - "Its specification is opened as a draft right after G1, as with CHG-022" — `ideation.md:135`
  - "with none approved the loop below checks nothing." — `tests/integration/cli/frontend.test.ts:215`
  - "const r = runBundled([\"lint\", nnn, \"--json\"], { cwd: root });" — `tests/integration/cli/frontend.test.ts:222`
- **Why it matters:** The test copies the `.sdd/` of this repository, so its result depends on which changes happen to be in the needed state. The workaround takes CHG-022 and this change out of that state, and I found no other lite change in it. The test can then pass with the fault still in place. It also runs `sdd lint` only: nothing named in G-1 checks `sdd trace`, `sdd check` or the task count of `sdd status`.
- **Suggested fix:** Name a check of its own: a fixture with a new lite change at G1, and one at G2 for the plan templates, on which `lint`, `trace` and `check` end with code 0 and `status` counts no task. Keep `frontend.test.ts:207` as the symptom that started the change.
- **Status:** resolved — re-review 1. G-1 names two fixtures and all four commands, and calls `frontend.test.ts:207` "no proof" with the reason (`ideation.md:44-47`). The first fixture fails without the fix. The second needs one more condition: CR-12.

### CR-4 — P-01 accepted three code folders; the scope names four
- **Severity:** minor
- **Refs:** C001-REQ-905
- **Evidence:**
  - "`src/cli/`, `src/lint/`, `src/trace/`, the task count in `src/workspace/status.ts`" — `ideation.md:66`
  - "three folders instead of two is accepted by P-01" — `ideation.md:91`
  - "The fixes touch 3 code folders (commands, lint, trace) instead of the 2 that lite allows." — `questions-log.md:63`
  - "| Touched modules | ≤ 2 |" — `.sdd/_constitution/constitution.md:84`
- **Why it matters:** The answer "Stay lite" was given on a smaller scope: the option said "One folder over the limit". The task count came in later through Q-template-01, and the comparison with the template probably belongs in `src/workspace/` too. The profile is likely still right, but the document claims an acceptance for a figure that it exceeds itself. The survey (§0, item 1) also does not list C001-REQ-905, which fixes how tasks are counted and which this part changes.
- **Suggested fix:** Correct the row in section 7 to four folders, and say so to P-01 in the gate message for G1. A new question is not needed unless P-01 objects. Name C001-REQ-905 beside the task count, so that the specification takes it up.
- **Status:** resolved — re-review 1. Section 7 separates the three folders that P-01 accepted from the four that are touched (`ideation.md:100`), and section 5 names C001-REQ-905 (`ideation.md:71`). The row says that the gate message states the four folders, so that message has to do it.

### CR-5 — Which agent texts use `--report` is only half stated
- **Severity:** minor
- **Refs:** C001-REQ-704, C004-REQ-210
- **Evidence:**
  - "and the conductor's" … "and auditor's texts that should use `--report`." — `ideation.md:66-67`
  - "Findings end a command with an error code, and the host then shows a working command as a failed call." — `ideation.md:23`
  - "Your phase lint is `sdd lint <NNN> --phase 10-spec`" — `plugins/architect/agents/sdd-spec-writer.md:34`; the architect, planner, test-designer and critic have similar lines
  - "A non-zero exit of `lint` or `trace` means findings, not a broken command." — `plugins/architect/skills/sdd-conventions/SKILL.md:15`
  - "scripted evals for" … "agent behaviour, at the tiers of C001-ADR-003" — `.sdd/_constitution/constitution.md:35-36`
- **Why it matters:** The specialists run the phase lint too, and their findings are expected results as well. The document neither includes them nor leaves them out, and it does not say whether the shared sentence in sdd-conventions stays. That file is one whose moved lines shift anchors on two hosts (survey E-39). Changed agent texts may also need eval runs, and section 9 has no row for that effort or cost.
- **Suggested fix:** Add one sentence to section 5: the specialists' texts are in, or they are a non-goal with the reason. Say what happens to the sentence in sdd-conventions, and add a risk row on evals for changed agent texts, with the tier that is expected.
- **Status:** resolved — re-review 1. Section 5 lists the texts, says that the sentence in `sdd-conventions` changes and that the specialists' own texts do not (`ideation.md:72-73`). Section 9 has the eval row and leaves the tier to the plan (`ideation.md:139`). What this means for the specialists' own lint runs is CR-13.

### CR-6 — The single check for stopped changes does not say that the gate commands keep the rule of CHG-021
- **Severity:** minor
- **Refs:** C021-IF-001, C021-REQ-102, C021-REQ-105
- **Evidence:**
  - "One check at one place, fed by the list of writing commands (`src/cli/writing-commands.ts`), where each command says whether it is" … "new work." — `ideation.md:118-119`
  - "| stopped | ERR-CLI-014 | ends with success: prints `already stopped: CHG-<NNN>, nothing recorded` |" — `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/10-spec/50-interfaces/sdd-cli-delta.md:63`
- **Why it matters:** The list has 26 rows, among them `change revise`, `change stop` and `gate record`. G-3 names six commands and is silent on these three. CHG-021 fixes their result on a stopped change and the place of the status check in the order of refusals. A single check that marks them as new work would refuse a repeated Stop, which CHG-021 lets end with success.
- **Suggested fix:** Add to G-3 or to the non-goals: `change revise`, `change stop` and `gate record` keep the behaviour of C021-IF-001, and `gate approve`, `review-baseline` and `archive` keep their present refusal.
- **Status:** resolved — re-review 1. G-3 names all six (`ideation.md:52-53`), and section 8 gives each command one of three treatments, with "a rule of its own" for revise, stop and gate record (`ideation.md:123-124`). The present refusal of `gate approve`, `review-baseline` and `archive` is in the code (`src/gate/gate.ts:216`, `src/cli/commands.ts:495`, `src/archive/plan.ts:238`).

### CR-7 — Edges of the new command forms, and one choice of P-01, are missing from the open questions
- **Severity:** minor
- **Refs:** C001-REQ-908, C001-REQ-105
- **Evidence:**
  - "`sdd status <NNN>` prints the status of that one change." — `ideation.md:50`
  - ".filter((c) => c.status !== \"archived\")" — `src/workspace/status.ts:160`
  - "`sdd defect add` accepts `--change <NNN>`. A number that contradicts the change of `--ref` is refused." — `ideation.md:52`
  - "if (nnn === undefined) return null;" — `src/cli/commands.ts:267`, which leads to ERR-CLI-008 for a short ID
  - "The place beside CHG-022 and CHG-023 is P-01's choice." — `ideation.md:71`
- **Why it matters:** Three points are neither decided nor listed in section 11:
  1. `sdd status <NNN>` for an archived change, whose row the status table leaves out today, and together with `--write`, `--brief` and `--json`.
  2. Whether `--change 024 --ref REQ-101` is accepted. `--ref` has to be a full ID today, so without the short form the new option only repeats what the ID says.
  3. The order beside CHG-022 and CHG-023, which section 5 leaves to P-01.
- **Suggested fix:** Decide the first two in one sentence each, or add them to section 11 as deferred with an owner. Add the third there with P-01 as owner, needed by `20-plan`.
- **Status:** resolved — re-review 1. G-4 settles the archived change and the three options (`ideation.md:54-55`), G-6 accepts the short ID (`ideation.md:57`), and section 11 has the order as deferred, with P-01 as owner (`ideation.md:156`).

### CR-8 — The problem statement gives the 13 errors to three commands and ties them to the approval
- **Severity:** minor
- **Refs:** C001-REQ-704, C004-REQ-210
- **Evidence:**
  - "once its ideation is approved, `sdd lint`, `sdd trace` and `sdd check` report 13 errors on them" — `ideation.md:20`
  - "| `sdd trace 024` | exit 1: `TR-01` 0/1, `TR-05` 0/1 | observed |" — `evidence/baseline-survey.md:57`
  - "00-ideation: { status: draft, approved_hash: null" — `change.md:9` in the change folder, while `sdd lint 024` already gives the 13 errors
- **Why it matters:** `sdd trace` reports two coverage gaps, not 13 errors, and all three commands fail from the creation of the change on. Only the project's own test waits for the approval. A specification that takes the trigger from this sentence would leave out the time before G1, in which the conductor runs `sdd check` for the readiness review.
- **Suggested fix:** Write: "From its creation on, `sdd lint` and `sdd check` report 13 errors on them and `sdd trace` two coverage gaps; once the ideation is approved, `npm run check` of this repository fails too."
- **Status:** resolved — re-review 1. Section 2 gives each command its figure and starts at the creation (`ideation.md:20-22`). `sdd lint 024` still gives 13 errors before the approval (observed today).

### CR-9 — Two other commands that read the untouched templates are left out without a word
- **Severity:** minor
- **Refs:** C001-REQ-119, C004-REQ-401
- **Evidence:**
  - "Workspace graph, so template IDs count as definitions and as allocated numbers (E-10)" … "`change profile` splits them if present (E-11)" — `evidence/baseline-survey.md:62-63`
  - "Lint, trace and the task count ask" … "it." — `ideation.md:108-109`
  - "Switch to full — Follows the limits to the letter and avoids the template fault" — `questions-log.md:68`
- **Why it matters:** `sdd change profile <NNN> full` moves the placeholder story, requirement and task into files of the full layout. Those equal no lite template, so the errors return and the exception no longer applies (derived from `src/workspace/upgrade.ts:125-161`). For a change that already exists as lite, the switch to full therefore does not avoid the fault, as the option told P-01. That makes the chosen option no worse. `sdd id next REQ` starts after the 101 of the template (derived), so the numbering of a lite change has a gap from the start.
- **Suggested fix:** Name both in section 5. For the upgrade, either skip untouched templates there too or list it as a known limit. For `id next`, state that it stays as it is.
- **Status:** resolved — re-review 1. Section 5 lists both under "Known limits that stay" (`ideation.md:75-76`).

### CR-10 — Section 8 still says that an approval judges every file, and section 5 now says the opposite for the plan
- **Severity:** minor
- **Refs:** C010-REQ-205, C001-REQ-807
- **Evidence:**
  - "The gate does not: approving a phase judges every file of it." — `ideation.md:118`
  - "nothing in the CLI refuses the approval of an untouched plan template; the gate summary of such a plan looks complete." — `ideation.md:77`
  - "a gate never skips it." — `questions-log.md:83`, in the option P-01 chose
- **Why it matters:** Section 5 is right: the plan rules skip a plan that is `not-started`, at the gate too (CR-1). A specification that follows section 8 would require a judgement that the gate does not make and that NG-3 rules out. P-01 may also take the chosen option to mean that the gate catches an unwritten plan.
- **Suggested fix:** Write in section 8: "The gate does not ask it: `sdd gate show` and `sdd gate approve` judge the files as today." Tell P-01 in the gate message that an untouched plan template can still be approved and that this is left to the revision of CHG-010.
- **Status:** open

### CR-11 — Which difference from the template ends the exception is stated in two ways
- **Severity:** minor
- **Refs:** C001-REQ-117, C005-TS-175
- **Evidence:**
  - "when only values differ that were filled in at creation, such as the CLI version in the hand-off template." — `ideation.md:120`
  - "Any difference in text ends the exception" — `ideation.md:135`
  - "a file in such a phase that differs from its template is judged as today" — `ideation.md:48` (G-2)
  - "NAME: title, SEQ: \"001\"" — `src/workspace/change.ts:73`; the template uses it in "### {{P}}-US-101 — {{NAME}}", `plugins/architect/templates/lite/10-spec/spec.md:16`
- **Why it matters:** The names in the headings are values filled in at creation, and they are the first thing an author replaces. By section 8 a `spec.md` in which only the story and requirement names were rewritten is still untouched, and its errors stay hidden. By G-2 and the risk row it is not. This is the case that the first risk in section 9 wants to exclude.
- **Suggested fix:** Limit the tolerance: "Only the line endings and the CLI version may differ; the change number and the title are compared with those in `change.md`." Write the same two exceptions into the risk row.
- **Status:** open

### CR-12 — The second fixture of G-1 shows the lint fault only if its specification does not use the numbers of the template
- **Severity:** minor
- **Refs:** C001-REQ-117, C001-REQ-905
- **Evidence:**
  - "and one whose specification is approved; on both, the three commands end with code 0" — `ideation.md:45`
  - "While the spec defines these IDs there is no finding" — `evidence/baseline-survey.md:68`
  - "A spec that starts its numbers elsewhere would give `TR-12` there (derived, E-12)." — `evidence/baseline-survey.md:69`
  - "`sdd id next` starts after the numbers of the template." — `ideation.md:75`
- **Why it matters:** The template of `plan.md` refers to `REQ-101`, `AC-101.1` and `TS-101`. If the approved specification of the fixture defines them, `lint`, `trace` and `check` already end with code 0 today, and only the task count shows the fix (derived). The case that fails is a specification that takes its numbers from `sdd id next`: while the template is in place, the first requirement number it gives is 102 (derived from `src/workspace/ledger.ts:163-173`). So the fault can return after G2.
- **Suggested fix:** Add to the check in G-1: "whose specification is approved and does not define `REQ-101`".
- **Status:** open

### CR-13 — Whether the specialists' own lint runs use `--report` can be read both ways
- **Severity:** minor
- **Refs:** C001-REQ-704, C001-ADR-003
- **Evidence:**
  - "in the auditor's text, in `/architect:lint` and in the sentence of" … "`sdd-conventions` on exit codes, which every specialist reads. The specialists' own texts do not change." — `ideation.md:72-73`
  - "The phase lint is `sdd lint <NNN> --phase <phase>`; fix what it" — `plugins/architect/skills/sdd-conventions/SKILL.md:114`
  - "Your phase lint is `sdd lint <NNN> --phase 10-spec`" — `plugins/architect/agents/sdd-spec-writer.md:34`
  - "`sdd check <NNN>`, critic, fixes, then" — `plugins/architect/agents/sdd-conductor.md:44`
- **Why it matters:** The changed sentence would point every specialist to `--report`, while its own text and line 114 of the same skill still give the exact command without it. A specialist that follows the exact command still gets calls shown as failed, the fault of section 2. The document does not say whether that is intended. Two smaller gaps: the conductor's own text, in the scope of version 0.1.0, is no longer named; and the auditor is one of the nine specialists (`sdd-conductor.md:7`, `:49`), so the two sentences of section 5 contradict each other for it.
- **Suggested fix:** Say which one is meant. Either the specialists use `--report`, and line 114 of `sdd-conventions` changes with the sentence on exit codes; or they do not, and this goes to the known limits. Name the conductor's text as in or out, and write "the texts of the other specialists".
- **Status:** open

## Rubric
Applied to the changed text and what refers to it.

| Rubric | Item | Result |
|---|---|---|
| ideation readiness | I1 Problem stated and evidenced | pass: the figures agree with the survey and with today's lint run |
| ideation readiness | I2 Goals measurable | CR-12 (G-1); G-2, G-3, G-4 and G-6 pass; G-5 and G-7 had no finding to fix |
| ideation readiness | I3 Non-goals and scope boundary explicit | CR-10, CR-13 |
| ideation readiness | I4 Material decisions with at least 2 presented options | pass: the profile row was the one to correct, and it now reports P-01's answer correctly |
| ideation readiness | I5 Open questions classified, with an owner | pass: three deferred rows, each with an owner and a phase; none blocks G1 |
| ideation readiness | I6 Key risks and assumptions | CR-11 (first risk row); the new row on evals passes |
| ideation readiness | I7 Baseline survey exists and is cited | pass: E-04, E-05, E-09, E-30, E-39, §3 and §4 say what the text takes from them |
| ideation readiness | I8 Sources cited for external claims | n/a: no external claim is made |
| ideation readiness | I9 Answers logged verbatim | pass: the answers in section 3 and in the log agree word for word |
| ideation readiness | I10 Profile confirmed by P-01 | pass: the text says what P-01 accepted and what is touched |

**Checked and found right:**
- G-3, section 8 and C021-IF-001 agree on a stopped change, and keeping `defect close` agrees with C010-IF-001.
- The four templates in question use only the change number, its prefix, the title and the CLI version as filled-in values, so the comparison of section 8 can be built from `change.md`.
- `sdd status` without a number keeps its output, and refusing `--write` with a number fits `writeStatus()`, which always rebuilds the whole registry.
- The bash guard has no list of allowed options for `lint`, `trace` and `check`, so `--report` needs no guard change and NG-3 holds (derived from `src/hooks/guard-bash.ts:221-231` and `:332-362`).

## Verdict

**go**

- No blocker and no major finding is open, and no question that blocks G1 is unanswered.
- CR-10 to CR-13 are minor. Each needs one or two sentences and no new answer from P-01. CR-10 and CR-11 are best corrected before the gate, because the specification takes its wording from section 8.
- The gate message should tell P-01 two things: four code folders are touched instead of the three accepted (CR-4), and an untouched plan template can still be approved until the revision of CHG-010 is implemented (CR-10).
