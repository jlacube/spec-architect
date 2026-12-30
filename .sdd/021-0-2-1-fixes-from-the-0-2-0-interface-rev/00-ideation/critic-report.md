---
artifact: critic-report
change: CHG-021
phase: 00-ideation
reviewed_ids: [C021-DEC-001, C021-DEC-002, C021-DEC-003, C021-OA-001, C021-OA-002, C021-R-001, C001-REQ-801, C010-IF-001, C010-REQ-208, C002-REQ-304, C002-TS-306, C002-TS-329, C004-REQ-122, C004-TS-148]
---
# Critic report — CHG-021 00-ideation

## Re-review 1, of `ideation.md` 0.2.0

**Result:** CR-1 to CR-8 are resolved. The fixes cause three new minor findings, CR-9 to CR-11.

**Set:** the changed and linked IDs of `packs/00-ideation-review-20261230-055918.md`, and the living requirements that the brief names (C002-REQ-304 and
C004-REQ-122) with their scenarios. Also read: the changed text of `ideation.md`, which defines no ID, and round 4 of the questions log.

**C002-REQ-304 can stay unchanged.** I checked Q-copilot-02 against its statement, its scenario and the package test:
- The statement asks for "the package's slash commands in the form `/architect:<name>`" (`.sdd/_living/CAP-copilot-target.md:106`), and C002-TS-306 for the
  same form and the bare `/init` note (`:125`). Both stay in the notes, and neither excludes a further sentence.
- `tests/integration/cap03/package.test.ts:314-319` keeps passing if the notes keep "offered as `/architect:<name>`" and write the list name as P-01's
  answer has it, `architect <name>.prompt`. With a leading slash and in backticks it would fail line 318.
- No active change modifies C002-REQ-304, C004-REQ-122 or C001-REQ-815.

**Limits.** Statements on code are readings; nothing under review was run. `git log` and `git status` had not returned when this report was written, so the
commit and the state of the tree are not confirmed for this round. P-01's answer to Q-copilot-02 was compared between the log, §3 and C021-DEC-003, not with
the conversation. Line numbers in the evidence of CR-1 to CR-8 are those of version 0.1.0.

## First review, of `ideation.md` 0.1.0

First review, of `ideation.md` 0.1.0 with its questions log, decisions, options, research note and survey. Tree at commit f0f22341; the change folder is
untracked. `sdd lint 021 --phase 00-ideation`: 0 findings.

**Limits.** Statements on code are readings; no code under review was run. The external sources of C021-R-001 were not opened. P-01's answers were compared
between the log, §3 and the decisions, not with the conversation.

**Checked against the sources and found correct:**
- D1 to D4 exist in the code as described: `src/cli/commands.ts:808-811` with `src/gate/pack.ts:23-26, 149-152` (D1), `src/usage/index.ts:278-279` with
  `src/usage/estimate.ts:101, 206` (D2), `src/gate/gate.ts:275` with `src/usage/entry.ts:47` (D3), `src/gate/gate.ts:274-291` against `:216` (D4).
- W1 to W3 and the waiver of D1 to D4 match `docs/chg004-evidence.md:1954-1982`.
- D-009 happened as told: the archive wrote its files, the lint then reported the broken reference, and git undid it.
- CHG-010 is the only active change with a modifying Delta: twelve requirements, C001-REQ-801 among them.
- The weighted scores and the sensitivity figures of C021-OA-001 and C021-OA-002 are right, and so are the twelve G3 approvals of CHG-004.
- The tags `v0.1.0`, `v0.1.1` and `v0.2.0` exist, and three headings of `CHANGELOG.md` say "not yet tagged" (lines 7, 91, 122).
- DEC-002's link between D3 and D4 holds: today the second Stop command closes the current phase's window, so D4 without D3 would lose it.

## Summary
Open findings:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 3 |

Resolved in re-review 1: 2 major (CR-1, CR-2) and 6 minor (CR-3 to CR-8).

## Findings

### CR-1 — Two approved Must requirements contradict the release goal, and the ideation names only their tests
- **Severity:** major
- **Refs:** C021-DEC-003, C002-REQ-304, C002-TS-306, C002-TS-329, C004-REQ-122, C004-TS-148
- **Evidence:**
  - "the Copilot install notes and the test that pins them" — `00-ideation/ideation.md:78`
  - "a package test that requires the old form changes too" — `00-ideation/questions-log.md:87`
  - "the package's slash commands in the form `/architect:<name>`" — `.sdd/_living/CAP-copilot-target.md:106` (statement of C002-REQ-304, Must)
  - "And they name the Architect prompt files in the slash form "/architect:<name>", for example "/architect:init"" — `.sdd/_living/CAP-copilot-target.md:125` (C002-TS-306)
  - "Then the list offers "/architect:doctor", "/architect:new" and "/architect:init" from the Architect plugin" — `.sdd/_living/CAP-copilot-target.md:663` (C002-TS-329, manual)
  - "| The version bump breaks a test that is tied to the 0.2.0 changelog entry (E-39) | high | low: `npm run check` fails until fixed | the plan names the test in the release task |" — `00-ideation/ideation.md:116`
  - "Then the entry has a part for each of "CHG-004", "CHG-006" and "CHG-007"" — `.sdd/_living/CAP-cost-and-token-efficiency.md:920` (C004-TS-148, for the CHANGELOG entry of the version in `plugin.json`; C004-REQ-122 is Must)
  - No file of the change names C002-REQ-304, C002-TS-306, C002-TS-329 or C004-REQ-122.
- **Why it matters:** both tests check living scenarios, so changing the test alone leaves the approved text wrong. After the archive, the living specs would require the old command form that the notes no longer use, and CHG-004 parts in the 0.2.1 changelog entry. The ideation sends the second case to the plan, which is too late: only the spec can carry a Delta. P-01 was told that a test changes, not that an approved requirement does. The manual checklist has the same form in VSC-12 (`docs/checklists/vscode-copilot.md:428`), and `tests/integration/cap06/checklist.test.ts:508` pins it; the Copilot release check of 0.2.1 uses that checklist.
- **Suggested fix:**
  - List in §5 the living requirements that this change alters, "to be confirmed in the spec". At least: C002-REQ-304 with C002-TS-306, and C004-REQ-122 with C004-TS-148.
  - Say whether C002-TS-329, checklist step VSC-12 and its test follow the new form or stay. The conductor text and the wiring also keep `/architect:gate <NNN>`; name them as unchanged if they stay.
  - Correct the mitigation at line 116: the spec changes C004-REQ-122, then the plan changes the test.
  - Show P-01 at G1 that his answer to Q-copilot-01 changes an approved requirement. The answer itself stands.
- **Status:** resolved — re-review 1. Q-copilot-02 told P-01 of the approved requirement, and "Show both names (Recommended)" keeps it (`questions-log.md:105`); the check stands at the top of this report. §5 lists "C004-REQ-122 with C004-TS-148" as changing (`ideation.md:89`), and the risk row reads "the spec changes C004-REQ-122 and C004-TS-148, then the plan names the test in the release task" (`ideation.md:134`). For the spec writer: the entry of C004-REQ-122 also holds C004-TS-149, and an archive replaces the whole entry, so the new requirement has to carry both scenarios. The reason given for C002-TS-329 is CR-11.

### CR-2 — The overlap check with CHG-010 covers living requirements only, but the two changes also collide in their contracts
- **Severity:** major
- **Refs:** C021-DEC-001, C021-DEC-002, C010-REQ-208, C010-REQ-113, C010-IF-001
- **Evidence:**
  - "The spec checks each living requirement" … "it modifies against those of CHG-010, C010-REQ-208 first." — `00-ideation/ideation.md:82-83`
  - "one new warning code" — `00-ideation/ideation.md:77`
  - "| WARN-CLI-005 | The entries of a call stand in `state-log.jsonl`" — `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/errors.md:40`; WARN-CLI-006 follows at `:41`
  - "a code is defined twice" — `tests/integration/cli/frontend.test.ts:40` (the message of the check over all error catalogues)
  - "As before, and a decision entry." — `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/sdd-cli-delta.md:54` (`change stop`; `gate record` at `:50` is the same)
  - "writes nothing and keeps the first reason and date" — `00-ideation/decisions/DEC-002-stopped-change.md:18` (a repeated stop)
- **Why it matters:** the code in `src/cli/errors.ts` ends at WARN-CLI-004, so the next free number looks like WARN-CLI-005. The approved spec of CHG-010 already gives 005 and 006 other meanings, in 20 of its files. If 0.2.1 publishes WARN-CLI-005, the clash appears only when CHG-010 is built, and CHG-010 has to renumber approved text. CHG-010 also adds a decision entry to every stop, while DEC-002 makes a repeated stop write nothing. The risk table covers only the gate summary line (`ideation.md:113`).
- **Suggested fix:** widen §5 to the contracts of CHG-010: error and warning codes, the rows of `gate record`, `change revise` and `change stop`, and the gate summary. State that the new code is the first one that no catalogue holds, those of CHG-010 included (today WARN-CLI-007); CHG-020 did the same with ERR-CLI-037. Add the repeated stop to the note for the revision of CHG-010.
- **Status:** resolved — re-review 1. §5 now covers "each contract both touch: error and warning codes, the rows of `gate record`," `change revise` and `change stop`, and the gate summary (`ideation.md:98-99`). The code is "the first code that no catalogue" holds, "those of CHG-010 included" (`decisions/DEC-001-overlap-warning.md:30-31`). The repeated stop is noted for CHG-010 (`decisions/DEC-002-stopped-change.md:32`), and the risk has its own row (`ideation.md:131`). This agrees with C010-IF-001 (`sdd-cli-delta.md:50, 53, 54`) and with the codes in `errors.md:40-41` of CHG-010.

### CR-3 — The open question on the Gate log row of a Stop has only one workable answer
- **Severity:** minor
- **Refs:** C021-DEC-002, C004-REQ-104, C001-REQ-815
- **Evidence:**
  - "| Which phase does the Gate log row of a Stop name when the command names another one? | sdd-spec-writer | deferred | 10-spec |" — `00-ideation/ideation.md:130`
  - "r.phase === e.phase && r.event === e.event && r.date === isoDate(new Date(e.time))" — `src/usage/index.ts:215` (how a row is matched with its usage entry)
  - "if ([...left].some((r) => r.event !== "approval")) return true;" — `src/usage/index.ts:254`
- **Why it matters:** G-3 gives the usage entry the current phase. If the row keeps the named phase, the two no longer match. The row then counts as a gate event without an entry, with two effects. When its time is found in the transcripts, it adds a second Stop that closes the suspended window of the named phase, which G-3 rules out. And commands that measure this change, or read a prompt that names it, read every main-session transcript again. The spec writer sees a free choice of wording.
- **Suggested fix:** add to the question that the row and the entry must name the same phase, so the row takes the current phase as well. The spec then decides only what the command prints when the named phase differs.
- **Status:** resolved — re-review 1. G-3 gives the current phase to "the usage entry and the Gate log row of a Stop" (`ideation.md:66`), and the question left is what a Stop prints (`ideation.md:148`). The history reader finds the time of a Stop row without comparing phases (`src/usage/history.ts:145-146`), so the changed row does not disturb it.

### CR-4 — At a gate the overlap check cannot use the archive plan, and one side of an overlap gets no line
- **Severity:** minor
- **Refs:** C021-DEC-001, C021-OA-001
- **Evidence:**
  - "One check compares the requirements an archive would replace or remove with the Deltas of the other active changes" — `00-ideation/ideation.md:106`
  - "the IDs of this plan's `replace` and `remove` operations (E-30)" — `00-ideation/evidence/baseline-survey.md:168`
  - "if (plan !== "approved") out.push(`G3 not approved (20-plan ${plan})`);" — `src/archive/plan.ts:125`, and "if (blockers.length > 0) throw new CliError("ERR-CLI-009"" — `src/archive/plan.ts:383`
  - "RENAMED counts on the citing side, because that archive" — `00-ideation/options/OA-001-overlap-at-archive.md:42`
- **Why it matters:** at G2 and G3 the plan is not approved, so the archive planner always stops before it returns its operations. A check built on them cannot serve the gate summary; it has to read the Deltas directly. The definition is also written for the change that archives. At a gate the order of the archives is still open. A change that only renames a requirement gets no line at its own gates, although its archive fails if the other change goes first.
- **Suggested fix:** say in §8 that the check takes the cited requirements from the Deltas of both changes and not from the archive plan. For the gates, let the spec define the overlap from both sides, so that a change that renames also gets the line.
- **Status:** resolved — re-review 1. §8 compares the Deltas of both changes and "does not use the archive plan" (`ideation.md:123`); at the gates the line looks "from both sides" (`decisions/DEC-001-overlap-warning.md:32`). The two places now follow different rules, which is CR-9.

### CR-5 — DEC-002 does not say what a Stop does on a change whose archive was interrupted
- **Severity:** minor
- **Refs:** C021-DEC-002, C021-OA-002, C001-REQ-924
- **Evidence:**
  - "The check covers `archived` as well as `stopped`, and runs before the usage reading." — `00-ideation/decisions/DEC-002-stopped-change.md:30`
  - "succeeds, says that the change is already stopped, writes nothing" — `00-ideation/decisions/DEC-002-stopped-change.md:18`
  - "`stopped` is refused." — `src/archive/plan.ts:236` (the resumed archive)
- **Why it matters:** DEC-002 has two outcomes, a refusal for a revise and a success for a repeated stop. For a Stop on an `archived` change neither is stated, and "already stopped" would be false. Today that Stop sets the status to `stopped`, and the interrupted archive can then no longer be completed.
- **Suggested fix:** add one sentence to G-4 or to the spec's input: on an `archived` change a revise and a stop are both refused with ERR-CLI-014 and write nothing. Add the case to G-4's check.
- **Status:** resolved — re-review 1. "On an `archived` change (an archive that was interrupted) a revise and a stop are both refused with ERR-CLI-014 and write nothing" (`decisions/DEC-002-stopped-change.md:30`), and G-4's check has the case (`ideation.md:69`). It fits the resumed archive, which needs the status `archived` (`src/archive/plan.ts:237-238`).

### CR-6 — `sdd usage` has the same gap as D2 and is neither in scope nor excluded
- **Severity:** minor
- **Refs:** C021-DEC-003, C004-REQ-313, C004-REQ-117
- **Evidence:**
  - "so `sdd usage` shows no suspended window either" — `00-ideation/evidence/baseline-survey.md:84`
  - "`sdd estimate` and `sdd gate show` of a later phase with an open" — `00-ideation/ideation.md:56`
  - "A change has to widen what `openWindow()` hands on" — `00-ideation/evidence/baseline-survey.md:96`; `usageReport()` calls the same function (`src/usage/index.ts:314`, `:332`)
- **Why it matters:** the function to widen also feeds `sdd usage`. An implementer can change its output without noticing, or leave it unchanged while P-01 expects the suspended window there too.
- **Suggested fix:** add a non-goal, "`sdd usage` keeps showing the active window only", with a regression check in G-2; or put it in scope with its output line.
- **Status:** resolved — re-review 1. Non-goal 6: "`sdd usage` keeps showing the active window only (E-14)" (`ideation.md:83`); G-2 checks that its output "stays as in 0.2.0" (`ideation.md:65`).

### CR-7 — The packages of 0.2.1 are never listed, although G-7 is checked per package
- **Severity:** minor
- **Refs:** C021-DEC-003
- **Evidence:**
  - "It is published in the same packages as 0.2.0." — `00-ideation/decisions/DEC-003-release-scope.md:17`
  - "Check: text tests, and the release record of each package." — `00-ideation/ideation.md:67`
  - "`dist/copilot/` 49 files and `dist/opencode/` 45 files" — `docs/release-0.2.0-evidence.md:172`
- **Why it matters:** the source given with the question (E-40) lists version locations, not packages. The build also writes an OpenCode package that 0.2.0 did not publish, so "same packages" can be read in two ways.
- **Suggested fix:** list them in §5 from `docs/release-0.2.0-evidence.md:347-428`: the two Claude Code zips and the Copilot zip with `zip.sha256` on the GitHub release, and `architect-sdd` on npm. State that OpenCode is not published.
- **Status:** resolved — re-review 1. §5 lists the four GitHub release assets and `architect-sdd` on npm, and says that the OpenCode package "is built but not" published (`ideation.md:92-94`). The list equals the assets after the correction (`docs/release-0.2.0-evidence.md:425-428`) and the npm record (`:354`).

### CR-8 — "Everyone who runs 0.2.0" overstates who meets D2 and D3
- **Severity:** minor
- **Refs:** C021-DEC-002, C004-REQ-313, C004-REQ-104
- **Evidence:**
  - "Affected: everyone who runs 0.2.0, and" — `00-ideation/ideation.md:32`
  - "if (!usageReadingOn(root)) return null;" — `src/usage/index.ts:395` (the same guard stands at `:368` for the gate events)
  - "it closes that phase's window even when the first one named another phase" — `00-ideation/evidence/baseline-survey.md:113`
- **Why it matters:** usage reading is off by default, so D2 and D3 reach only workspaces that opted in. With the shipped two-command Stop, the second command hides D3. P-01 reads this paragraph at G1 to judge how urgent 0.2.1 is.
- **Suggested fix:** state the reach per deviation: D1 and D4 for every user; D2 and D3 only with usage reading on, and D3 only when a single `gate record` names another phase.
- **Status:** resolved — re-review 1. §2 states the reach per deviation as suggested (`ideation.md:37-39`). The suggestion left out the Gate log row, which is CR-10.

### CR-9 — One overlap check is to serve two places that follow different rules for a rename
- **Severity:** minor
- **Refs:** C021-DEC-001, C021-OA-001
- **Evidence:**
  - "One check compares the requirements cited in the Deltas of the change with those cited by the other active changes" — `00-ideation/ideation.md:122`
  - "The archive and the gate summary use" … "the same check." — `00-ideation/ideation.md:123-124`
  - ""Overlap" is the definition of C021-OA-001, section Problem." — `00-ideation/decisions/DEC-001-overlap-warning.md:18`
  - "the change to archive modifies or removes a living requirement that a requirement of another" — `00-ideation/options/OA-001-overlap-at-archive.md:41`
  - "the line looks at the overlap from both sides: a change that only renames a requirement" — `00-ideation/decisions/DEC-001-overlap-warning.md:32`
- **Why it matters:** the texts give different results for a rename. Change A only renames a requirement that change B modifies: when A archives, the definition gives no warning, but the check of §8 does. When both changes only rename it, the definition gives no line at a gate, but the check of §8 does. G-5's check, "two active changes on one requirement give the warning at archive and" the line at the gates (`ideation.md:70`), does not settle either case. An implementer and a tester can read them differently.
- **Suggested fix:** state the rule per place in §8, or give it to the spec writer as fixed input. At archive: the definition of C021-OA-001. At the gates: both changes cite the requirement, and at least one of them modifies or removes it. Then name the rename case in G-5's check. P-01's answer is not affected.
- **Status:** open

### CR-10 — The reach of D3 leaves out the Gate log row, which G-3 now corrects for every workspace
- **Severity:** minor
- **Refs:** C021-DEC-002, C004-REQ-104, C001-REQ-815
- **Evidence:**
  - "only workspaces with usage reading on by D2 and D3" — `00-ideation/ideation.md:38`
  - "the usage entry and the Gate log row of a Stop both have the change's current phase" — `00-ideation/ideation.md:66`
  - "Check: a Stop that names another phase, with and without a suspended window." — `00-ideation/ideation.md:67`
  - "text = appendGateLog(text, [date, GATES[ctx.phase]!" — `src/gate/gate.ts:288` (the row takes the named phase; usage reading plays no part)
- **Why it matters:** a Stop that names another phase writes that phase's gate into the Gate log in every workspace, with usage reading on or off. So §2 understates whom D3 reaches. G-3's check names only cases with usage windows, so the changed row could go untested where usage reading is off, which is the default. The gap comes from my own suggested fix for CR-8, which looked at the usage entry only, together with the fix of CR-3.
- **Suggested fix:** say in §2 that D3 reaches the Gate log row in every workspace and the usage entry only with usage reading on. Add a Stop with usage reading off to G-3's check.
- **Status:** open

### CR-11 — C002-TS-329 stays unchanged for a reason that does not fit it
- **Severity:** minor
- **Refs:** C002-TS-329, C002-REQ-304, C021-DEC-003
- **Evidence:**
  - "Unchanged: C002-REQ-304, C002-TS-306, C002-TS-329 and the VS Code checklist, since the typed form stays (Q-copilot-02)." — `00-ideation/ideation.md:91`
  - "Then the list offers "/architect:doctor", "/architect:new" and "/architect:init" from the Architect plugin" — `.sdd/_living/CAP-copilot-target.md:663` (C002-TS-329); checklist step VSC-12 expects the same (`docs/checklists/vscode-copilot.md:428`)
  - "The list renders the entries as 'architect <name>.prompt'; the 0.1.1 record wrote them as /architect:<name>." — `docs/checklists/records/vscode-2026-12-27-0.2.0.md:122`
- **Why it matters:** the reason fits C002-REQ-304 and C002-TS-306, which name the form in the notes. C002-TS-329 and VSC-12 are about what the list offers. In 0.2.1 the notes will say that the list shows another name than the one the scenario and the checklist expect. The 0.2.0 run passed VSC-12 with a note; a stricter reading in the Copilot release check of 0.2.1 would fail it.
- **Suggested fix:** add one sentence to §5: an entry counts as offered when the list shows it as `architect <name>.prompt`, as the signed 0.2.0 record counted it. Scenario and checklist can then stay, and P-01's answer is not affected.
- **Status:** open

## Rubric
Re-review 1, applied to the set in `reviewed_ids` and the changed text of `ideation.md`.

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | CR-10 |
| ideation | I2 Goals measurable | CR-9, CR-10 |
| ideation | I3 Non-goals and the scope boundary explicit | CR-11 |
| ideation | I4 Every material decision has a DEC with ≥ 2 presented options | CR-9 |
| ideation | I5 Open questions classified blocking / deferred with an owner | pass |
| ideation | I6 Key risks and assumptions listed | pass |
| ideation | I7 Brownfield: baseline survey exists and is cited | pass |
| ideation | I8 Sources cited for external claims | pass |
| ideation | I9 Q&A answers logged verbatim, including embedded instructions | pass |
| ideation | I10 Profile (lite/full) confirmed by P-01 | pass |

**Notes:**
- **I2:** every goal still has a check. CR-9 and CR-10 name one missing case each, in G-5 and G-3.
- **I4:** the form is met. Q-copilot-02 is material, has three presented options and one rejected candidate, and is recorded in C021-DEC-003. CR-9 is a gap in content.
- **I5:** all six questions are deferred with an owner and a phase; none is blocking.
- **I7, I8, I10:** unchanged since the first review, and taken over from it.
- **I9:** the answer to Q-copilot-02 is the same in the log, §3 and C021-DEC-003, and carries no text beyond its label. The answer to Q-copilot-01 is kept and marked as replaced.

## Verdict
**go**

No blocker and no major is open. CR-1 to CR-8 are resolved in the text, C002-REQ-304 holds unchanged against its statement and scenario, and no blocking question is open.

The three open minors need one or two sentences each and no answer from P-01:
- **CR-10** belongs in the ideation, because P-01 reads §2 at G1.
- **CR-9** and **CR-11** can be fixed there too, or go to the spec writer as fixed input.

For G1, under "What to look at": the release changes one approved Must requirement, C004-REQ-122, because it ties the changelog entry of the current version to CHG-004, CHG-006 and CHG-007. The Copilot command names no longer change one.
