---
artifact: critic-report
change: CHG-010
phase: 10-spec
reviewed_ids: [C010-REQ-214, C010-AC-214.1, C010-TS-616, C010-TS-617, C010-TS-268, C010-US-206, C010-IF-009, C010-REQ-211, C010-AC-211.1, C010-TS-240, C010-REQ-217, C010-US-205, C010-IF-006, C010-REQ-411, C010-AC-411.1, C010-REQ-207, C010-IF-010, C010-TS-221, C010-TS-620, C010-REQ-117, C010-AC-117.1, C010-REQ-107, C010-REQ-110, C010-IF-001, C010-TS-609, C010-TS-611, C010-TS-613, C010-REQ-405, C010-AC-405.1, C010-US-403, C010-CON-01, C010-REQ-505, C010-AC-505.1, C010-REQ-501, C010-REQ-502, C010-TS-518, C010-TS-621, C010-IF-011, C010-REQ-402, C010-COMP-002]
---
# Critic report — CHG-010 10-spec

First critique, re-review 1, re-review 2, the review of revision 1, its re-review and the review of revision 2, all 2026-12-10; the review of revision 3 and its re-review, 2026-12-11; the re-review of the revision of 2026-12-14 and the fix check of CR-45 to CR-50, both on that day. The first critique covered the whole specification; the sets of
the re-reviews stand in the sections "Re-review 1" and "Re-review 2", those of revision 1 in "Revision 1" and in "Revision 1, re-review", that of revision 2 in "Revision 2", those of revision 3 in "Revision 3" and in "Revision 3, re-review", that of the revision of 2026-12-14 in
"Re-review (revision of 2026-12-14)", that of the fix check in "Fix check of CR-45 to CR-50", the last one also in the frontmatter. `sdd lint 010 --phase 10-spec` reports 0 errors, 0 warnings, 0 info after both fix rounds, on the revised text, after the fixes of CR-28 to CR-32, on the text of revision 2 and on that of revision 3; after the fixes of CR-39 to CR-44 the
lint of the whole change does. On the revision of 2026-12-14 it reported 14 errors, all TR-06 and TR-08, which the plan revision closes; after the fixes of CR-45 to CR-50 the lint of the whole change reports 0 errors and `sdd trace 010` 100 % on every row.

**Paths.** A path without a root is below `.sdd/010-reliable-records-and-role-tools/10-spec/`. `CAP-01/` to `CAP-06/` stand for the folders of
`20-capabilities/`, `IF/` for `50-interfaces/`. `C4/` is `.sdd/004-cost-and-token-efficiency/10-spec/`, `C13/` is
`.sdd/013-git-option-hole-in-the-command-filter/`, `S09/` is `docs/spikes/s09/results/`. `C18/` is
`.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/spec.md`, `C20/` is `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`.

## Limitations
- Nothing was run but the lint, the status and the gate summary. Statements on today's code were read in `src/` (working tree).
- The evidence of CR-1 to CR-21 quotes the text of the first critique, that of CR-22 to CR-25 the text of re-review 1, that of CR-26 and CR-27 the text of
  re-review 2, that of CR-28 to CR-32 the text of the review of revision 1, that of CR-33 to CR-35 the text of its re-review, that of CR-36 to CR-38 the text of the review of revision 2, that of CR-39 to CR-44 the text of the review
  of revision 3, that of CR-45 to CR-50 the text of the re-review of the revision of 2026-12-14; their lines have moved since.
- The specification is not in git yet, so no diff was possible: what changed was taken from the briefs and from the quotes of the findings. (Up to
  re-review 2. Revision 1 was read as a diff against commit `7f32341`, the approval of G2, revision 2 as a diff against `be11b82`, the second approval, revision 3 as a diff against `1cc0822`, the third.)
- Statements on git itself rest on general knowledge and were neither run nor looked up here: that `git checkout <commit> -- <file>` also writes
  the index (CR-8) and that `git add -- <folder>` also records removed files (CR-23). The plan should test both.
- The uncommitted files of the CHG-004 session were ignored.
- Revision 1: no example command was typed in a shell or sent to a guard; every expected result was worked out from the texts. `src/hooks/guard-bash.ts`
  holds nothing of CHG-013 yet. Facts about the shells come from the record that the session of CHG-013 is writing (`S09/`, C013-NFR-002). It is not
  committed and was written anew during this review: its lines and fact numbers moved, its results for the texts quoted here did not. Look for the typed
  words, not for the lines.
- Re-review of revision 1: the record is complete by its own status (`docs/spikes/S-09-shell-words.md`) and still not committed. What Git Bash makes of a
  text that the record does not hold is general knowledge in CR-34 and CR-35, neither run nor looked up, and marked there.
- Revision 2: again nothing was typed in a shell or sent to a guard. The record is committed now; its fact numbers (B-nnn) are quoted. What Git Bash makes of
  the texts in CR-36 and CR-37 is general knowledge, neither run nor looked up, and marked there.
- Revision 3 and its re-review: nothing was typed in a shell or sent to a guard. Which git version a Linux release ships (CR-39) is general knowledge, not looked up.
- Revision of 2026-12-14: the revision is not committed; it was read as `git diff` of the working tree against `88be84fe`. Nothing was run but the lint.
  The results of C010-TS-621 and of the rows of C010-TS-230, C010-TS-615, C010-TS-619 and C010-TS-620 were worked out against the code of CHG-018 in
  `src/hooks/guard-bash.ts` and `src/gate/commit.ts`, not run. The plan revision that runs beside this one was not read.
- Fix check of CR-45 to CR-50: read in the working tree against the quotes of the findings, beside the plan revision. Nothing was run but the lint and the trace. The tests of CHG-020 that CR-51 quotes,
  `tests/integration/chg020/C020-TS-125.test.ts` and `C020-TS-126.test.ts`, are untracked (`C020-T-006` is in progress), so their lines may still change; the scenarios of `C20/` that they follow are approved.

## Summary
Open findings after the fix check of CR-45 to CR-50. CR-1 to CR-50 are resolved; CR-51 is new.

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 0 |

## Fix check of CR-45 to CR-50 (2026-12-14)

**Set.** CR-45 to CR-50 with their Refs and the places that the fixes touched: the Rationale of C010-REQ-214, C010-US-206, "One meaning per name" in `IF/free-text.md`, C010-TS-616 and C010-TS-617 (CR-45); C010-REQ-211,
the glossary row "Acceptance list", C010-US-205, the row "What counts as an answer" in `IF/gate-delta.md` §6 and the OpenCode row of C010-TS-240 (CR-46); C010-REQ-411, C010-REQ-207, the glossary row "Cause that stops only the
gate commit", the row of the walk in `IF/gate-delta.md` §3, the Fix of ERR-CLI-018 and C010-TS-221 (CR-47); the row `decision add` of `IF/sdd-cli-delta.md` and C010-TS-613 (CR-48); the Open items of C010-REQ-405 (CR-49);
C010-TS-518, the Rationale of C010-REQ-505 and the note below C010-TS-621 (CR-50). Linked: the frontmatter. Read beside the plan revision, whose tasks build these places, and against `C20/` and the tests of CHG-020.

**Result.** The six fixes hold and add no requirement; the count stays at 66. One major is new. It came up when the plan was read against the tests of CHG-020: §9.3 calls the rows of C020-TS-126 for the file form
armed by CHG-010, but C010-IF-009 refuses their file before the text check, and the specification does not name that scenario as changed (CR-51).

| Finding | Result |
|---|---|
| CR-45 | Resolved. The Rationale of C010-REQ-214, "One meaning per name" (`IF/free-text.md:85-90`), C010-US-206 and C010-TS-616 say the same: P-01's answer to the confirmation as `--note` with its question as `--source`, `--reason` in the conductor's own wording, never the text of the request, which stays in the logged question. Statement and Rationale agree now. C010-TS-616 has a step for the answer and one for the text of the request; C010-TS-617 shows the row with both labels |
| CR-46 | Resolved. "What counts as an answer" takes a choice typed as the next message where the host keeps the text form, alone or with numbers (`IF/gate-delta.md:178`); C010-REQ-211, the glossary row and C010-US-205 say the same; the OpenCode row of C010-TS-240 names "one of the three choices, or both" |
| CR-47 | Resolved by the second way of the suggestion. The rule holds for every entry, with its reason in the row of the walk (`IF/gate-delta.md:80`) and in C010-REQ-411: the walk stops every gate commit of the change, only P-01 can move the entry, and one move before the question keeps approval and commit together. The glossary row excludes the entry; the Fix of ERR-CLI-018 names the move first and offers the approval without `--commit` only for the other reasons (`IF/errors.md:55`); C010-TS-221 has the row of a file `HEAD` at the change root |
| CR-48 | Resolved. The row gives `--reason` as "the conductor's reason beside the decision, optional for either author" (`IF/sdd-cli-delta.md:46`), and C010-TS-613 has the row "plain words of the conductor in a decision" |
| CR-49 | Resolved by the second way of the suggestion. The Open items of C010-REQ-405 give the step before `sdd archive` (Delta `MODIFIED C020-REQ-104`, statement unchanged, the living entry as Evidence, by a correction of `10-spec`) and the case of the other order. C010-T-065 builds it; its second branch is CR-16 of the report on the plan |
| CR-50 | Resolved. C010-TS-518 holds the whole text after "Allowed:" word for word and the words of D-002 (`CAP-05/acceptance.md:353-355`); the Rationale of C010-REQ-505 names C010-REQ-501 and C010-REQ-502 as the requirements that supersede the step; the note below C010-TS-621 gives the fourth command the reason of a compound command (`CAP-05/acceptance.md:391-392`) |

**For G2.** CR-51 should be fixed in this revision. The cheaper way is a correction of C020-TS-126 in CHG-020 while `C020-T-006`, which writes its test, is still open: a file below `.sdd/` of the workspace changes no
result of CHG-020. Otherwise this specification names the two rows as changed. Either way the plan follows (CR-13 of its report).

**Checked without a finding.**
- **C010-TS-617.** Its `--reason`, "revision requested outside a gate, confirmed by P-01 in Q-revise-01", is a text of the conductor; the CLI does not judge which reason it holds, so the scenario fits the Rationale of C010-REQ-214.
- **The reason in the conductor's own wording.** A wording of an injected reason stands under the label of its true author, the conductor, and the text of the request stays where `--source` points. That answers the fault of
  CR-45 without a third label, which would have been P-01's decision.
- **C020-TS-122 to C020-TS-124** keep their codes under the order of C010-IF-009 §4, `gate record` without `--decision` included (ERR-CLI-003 before ERR-CLI-037).

## Re-review (revision of 2026-12-14)

**Reason.** The spec was reopened on 2026-12-14 with "D-002 to D-005 and the CHG-020 overlaps (P-01: Spec revision, gaps apart (Recommended))" (`../change.md`).

**Set.** Changed: C010-IF-011 §1 and §5 (D-002, D-003); C010-REQ-505, C010-AC-505.1, C010-TS-621 (D-003); C010-REQ-411, C010-REQ-208,
C010-IF-010 §5, C010-IF-006 §3, ERR-CLI-018, C010-TS-221, C010-TS-230, C010-TS-615, C010-TS-619, C010-TS-620 (D-004); C010-REQ-410, the glossary
row "Gate commit", C010-TS-618 (D-005); C010-REQ-405, C010-REQ-211, C010-REQ-214, C010-REQ-602, C010-IF-001, C010-IF-009 §4, C010-IF-012 §1,
`IF/errors.md` §1 and §3, C010-TS-240, C010-TS-268, C010-TS-616, C010-TS-617 (CHG-020); the new C010-REQ-117 with C010-AC-117.1 and C010-TS-609 to
C010-TS-614; C010-CON-01, C010-CON-02, C010-CON-10; C010-US-102, C010-US-205, C010-US-206; `10-context/`, `40-domain/glossary-delta.md`,
`IF/README.md`, the revised parts of `60-architecture/architecture.md`, C010-DOD-001 and DOD-G-04; `questions-log.md` round 6. Linked: the
criteria, stories, components and DoD items C010-REQ-602, C010-US-203, C010-US-204, C010-US-207, C010-US-403, C010-US-405, C010-US-503, C010-COMP-001, C010-COMP-002, C010-COMP-006, C010-COMP-009, C010-COMP-012,
C010-COMP-015, C010-DOD-001, C010-DOD-002, C010-DOD-004 and C010-DOD-005. Read against `C18/` (Scope, "Later, CHG-010"; Interfaces, "Refusal texts",
"Summary after "Allowed:"", C018-IF-003), the living entries C018-REQ-101 to C018-REQ-107 and C018-TS-121 in `.sdd/_living/CAP-packaging-safety.md`
and `.sdd/_living/CAP-cli-distribution.md`, and `C20/` (C020-REQ-104, C020-REQ-107, C020-REQ-108, C020-IF-003 §3, C020-IF-005, C020-IF-006 §4,
C020-TS-132; Architecture notes, "Items for CHG-010's revision").

**Result.** The four defects are resolved as their summaries ask, and every row of "Items for CHG-010's revision" that concerns the
specification has its place. One major is new: on a scheduling host the reason of a revision request is recorded as the conductor's reason,
which brings CR-13 back on Claude Code and in the Copilot package (CR-45). Five minors follow (CR-46 to CR-50). None needs a new requirement;
66 requirement headings were counted, the limit of C010-CON-02.

| Point of the brief | Result |
|---|---|
| D-002, the `Allowed:` part | Resolved. The text of C010-IF-011 §5 holds the summary of `C18/` word for word, `not install or serena-launch` and the agent folders included, and adds only `git tag`, `git branch` and the probes; no other place of the specification allows `serena-launch`. Which scenario holds the whole text once the step of C018-TS-121 is given up: CR-50 |
| D-003, reasons of the bash guard | Resolved. C010-REQ-505 yields to rows 1 to 15 of the refusal texts, and C010-IF-011 §5, "Reasons of CHG-018 stand", says where each comes in the order. The ten rows of C010-TS-621 were worked out against `C18/` and the built `decideBash()` (`src/hooks/guard-bash.ts:876-895`): rule, row and placeholders agree, `git log \| grep x` with GUARD-BASH-002 and `--lang ts` before `.sdd` included. The evidence lines of the living entries are right |
| D-004, order and message | Resolved. The walk comes first and ends the call alone; every other cause follows in one ERR-CLI-018, staged and ignored files only where git can make a commit. C010-REQ-411, C010-REQ-208, C010-IF-010 §5, C010-IF-006 §3, `IF/errors.md`, C010-COMP-006 and C010-COMP-009 say the same, and C010-TS-615, C010-TS-619 and C010-TS-620 test both parts. What the conductor does with the entry of the walk: CR-47 |
| D-005, glossary row "Gate commit" | Resolved. The row is redefined by the list "Files" of C010-IF-010 §5, with `.sdd/_constitution/glossary.md:216` as evidence in C010-REQ-410, and C010-REQ-410 says why the walk still reads the whole change folder |
| C010-REQ-410, review files changed since their registration | Holds. The statement now has the class that C010-IF-010 §3 and §5 already gave ("registered and not changed since"), and C010-TS-618 shows both cases |
| Items of CHG-020 for the specification | All placed: the clock verb (C010-REQ-405, whose statement equals C020-REQ-104 word for word: CR-49); P-01's answer to the confirmation as `--note` of `change revise` (C010-REQ-214, C010-IF-009: CR-45); ERR-CLI-037 in the paragraph after the table of C010-IF-006 §3; the options of the four commands and the column "Mark" (C010-IF-009 §4, C010-IF-001, C010-CON-10); row A0 before this table in C010-IF-012 §1; the plain-text rows (C010-REQ-211, C010-IF-006 §6: CR-46); the number of ERR-CLI-037 (`IF/errors.md` §1). The order "text files, required options, text check" is the one that C020-IF-005, "Place", sets for the time after CHG-010 |
| C010-REQ-117 | One outcome; the EARS form fits; its terms are those of the Domain notes of CHG-020, which the glossary delta names; the matching is that of C020-IF-003 §3 (`White_Space`, `Cc`, `Cf`). The 40 example rows of C010-TS-609 to C010-TS-614 agree with C010-IF-009 §4, "Order" and "Rows left out". The `--reason` of `decision add` that four rows use: CR-48 |
| Q-textcheck-01, Q-limit-02 | Logged with P-01's answers, and C010-REQ-117 and C010-CON-02 follow them. Q-textcheck-01 is marked material with two candidates considered, fewer than the four or five of the options method; both options were put to P-01, so it is no finding of the specification, but the conductor may say it at G2 |
| Known item, row `decision add` | CR-48 |
| Lint | 14 errors: TR-06 for C010-REQ-117 and TR-08 for C010-TS-609 to C010-TS-621, which the plan revision closes; nothing else |

**For G2.** CR-45 should be fixed in this revision: it is a sentence of the Rationale of C010-REQ-214, one of `IF/free-text.md` and two rows
of C010-TS-616, and left open it reaches the conductor's text through C010-T-028. CR-46 and CR-48 are a few words each and best go with it.
CR-47, CR-49 and CR-50 can go with it or into the plan. P-01 should hear one point that is no finding: on Claude Code and in the Copilot
package his own `/architect:revise` counts only once he confirms it through the question tool (C020-REQ-108); how its text is labelled then
is CR-45.

**Checked without a finding.**
- **Codes.** `ERR-CLI-024` to `ERR-CLI-036` stay this change's and ERR-CLI-037 is CHG-020's, as C020-IF-005, "Codes", says; exit code 2 for ERR-CLI-037 agrees in C010-IF-001 and `C20/`.
- **Readers of the agent tables.** C010-IF-012 §1 reads C001-IF-09, row A0 of C020-IF-001 and then its own table, which has no row A0, as the row of C010-T-027 in "Items for CHG-010's revision" asks.
- **Context.** Each row of "What CHG-018 and CHG-020 deliver" in `10-context/current-state.md` names the rule that stands and the requirement of CHG-010 that names it; C010-CON-01 gives the order of building.
- **IDs of the new scenarios.** C010-TS-609 to C010-TS-621 stand in CAP-01, CAP-02, CAP-04 and CAP-05 with numbers of the block 6. The lint accepts them and the meaning is clear, so it is no finding.
- **Example of `gate show`.** `IF/gate-delta.md:114-115` still counts 65 requirements; it is an example of the output, not a count of this change.

## Revision 3, re-review

**Set.** CR-39 to CR-44 with their Refs, and the two new rows of `10-context/current-state.md`. Read as a diff against `1cc0822`, and against C010-ADR-003, C010-T-001, C010-T-002, C010-T-022 to C010-T-024 and C010-T-028 of the plan.

**Result.** The six fixes hold and brought no new fault. No requirement was added and no statement of a requirement changed.

| Point of the brief | Result |
|---|---|
| git 2.36 only with a `pre-commit` hook | C010-IF-010 §4, section 5 of the scope, C010-REQ-407, C010-DOD-012 and the rows of C010-TS-230, C010-TS-440, C010-TS-444 and C010-TS-445 say the same. The case without a hook has its row for the gate commit |
| WARN-CLI-006 told to P-01 | C010-REQ-409, step 6 of C010-IF-010 §4 and C010-TS-433 agree; C010-T-028 builds it through that scenario |
| C010-AS-04 | Names the requirement that would change, and both gates |
| The row in C010-TS-519 | Worked out again: both parts pass rule a, and the `:` stands before the first `/`, so rule b does not see it. "Allowed" is right |
| Cap in the test kinds, Method of C010-NFR-202 | Both hold. The other test kinds that name a cap (C010-CAP-04) have no critic case |
| Two rows in `10-context/current-state.md` | Hold; the point "Outside the set" of "Revision 3" is settled |

**For G2.** P-01 should hear two things, neither of them a finding: in a repository with a `pre-commit` hook and a git older than 2.36 the gate commit, which works there today, is refused after the update; and the test of C010-AS-04 moves behind G3.

## Revision 3

**Reason.** The spec was reopened on 2026-12-11 with "Q-criticcap-01: 1.50 USD for these two (Recommended); gaps found while planning: C010-ADR-003, corpus field callers, C010-AS-04" (`../change.md`).

**Set.** C010-AS-04 and section 5 of `10-context/scope.md`; C010-IF-001, C010-IF-010 and C010-IF-011 §4; ERR-CLI-018, ERR-CLI-035 and WARN-CLI-006 in the error catalogue; C010-TS-440, C010-TS-441, C010-TS-444; C010-DOD-007 and
C010-DOD-012; linked: C010-REQ-401, C010-REQ-402, C010-REQ-406, C010-REQ-407, C010-REQ-409 to C010-REQ-411 with their criteria and stories, C010-TS-102, C010-TS-103, C010-TS-230, C010-TS-433, C010-NFR-202, C010-COMP-009, C010-IF-012,
C010-DOD-004, C010-DOD-009. For CR-36 to CR-38: C010-REQ-506, C010-TS-519, C010-TS-522, C010-IF-011 §5. Read against the plan (C010-ADR-003 and the tasks that build the two commits) and `src/gate/commit.ts`.

**Result.** The correction fits C010-ADR-003, and CR-36 to CR-38 are resolved. One major is new: the two commits now need git 2.36 also where no hook could run (CR-39). Five minors follow (CR-40 to CR-44). None needs a new requirement.

| Point of the brief | Result |
|---|---|
| `git: <detail>` in ERR-CLI-018 | Holds before and after the approval. The sections that say when it comes do not agree: CR-41 |
| WARN-CLI-006 | Code, exit code and condition agree in the catalogue, C010-IF-001 and C010-IF-010. Nobody who reads it can act on it: CR-42 |
| git 2.36 | CR-39 |
| Corpus field `callers` | Holds. It says what the corpus test, the replay and the format check do with it, and C010-TS-501 to C010-TS-509 can be written with it. Which caller the native OpenCode rules stand for is left to C010-T-031, which sets it |
| Cap in C010-DOD-007 | As P-01 decided. One old reference is left: CR-44 |
| C010-DOD-012 | Both points are right and belong there. The plan still counts five points: CR-5 of its report |
| C010-AS-04 | The reason given for the later test is not true: CR-43 |
| New rows of C010-TS-440, C010-TS-441, C010-TS-444 | Each states one observable result. The twelve cases of C010-TS-441 stand for both commands |

**For G2.** CR-39 should be fixed before the gate. If the text stays as it is, the minimum version is P-01's to decide. CR-41 and CR-42 are one sentence or row each and best go with it. P-01 should hear that the test of C010-AS-04
moves behind G3 (CR-43).

**Outside the set, for the conductor.** "Scenarios in force whose call or record changes" (`10-context/current-state.md:54-67`) lacks C007-TS-158 and C007-TS-159 (the waiver stands in `change.md`) and C001-TS-908 and C001-TS-909
(`defect add` without a role). The tests behind them are CR-1 of the report on the plan.

## Revision 2

**Reason.** Defect D-001 (`../change.md`): row 3 of C010-REQ-506 missed texts in which two shapes meet. The row now names what passes: the text is cut into parts, and
a part with a `/` passes only under the rules a and b.

**Set.** C010-REQ-506, C010-US-504, C010-AC-506.1, C010-TS-519 (rows `/`), C010-TS-520 (row `'/etc is read'`), C010-TS-521, C010-TS-522, C010-IF-011 §4 and §5,
C010-COMP-019, C010-NFR-201, C010-NFR-301, C010-DOD-005, C010-DOD-008, C010-DOD-010. Read against C013-REQ-104, the Domain notes of CHG-013 and all facts of the shell record with a `/`.

**Result.** The new form of the rule holds and closes D-001: `(-n/x`, `a=-n/x` and `é/x` are refused. One major is left: rule b looks for `:/` only, and a `:` before a
`.` passes, which is the half of CR-35 that the revision leaves out (CR-36). Two minors follow (CR-37, CR-38). All three are a few words or rows.

**Questions of the brief**

1. **Recorded changes.**

   | Where the changed text stands | Result |
   |---|---|
   | alone (all 24: B-166 to B-172, B-393, B-394, B-399 to B-402, B-406, B-407, B-409 to B-415, B-421, B-423) | each fails rule a |
   | at the start of a longer text, or behind `=`, `,`, `;`, a quote or a line break | each fails rule a |
   | behind a blank in the middle of a part: `a=/x`, `--x=/c/y`, `,/x`, `/^x$/,/y/` | each fails, because a part begins inside it |
   | behind a blank in the middle of a part: `/x`, `(/x)`, `@/x`, `$/x`, `-n/x` | each passes. That is meant: only the first character of a part counts. The record shows it for `/x` only (B-424): CR-38 |

   Of the recorded words that Git Bash leaves alone, one is refused without need, `x:/y:/z` (B-416, rule b). That costs one file and is accepted by the rationale.
2. **Rows `/` of C010-TS-519.** All 27 agree with the rule and with C010-IF-011 §5: 17 refused ones with the right form, 10 allowed ones. The row of C010-TS-520, the four rows
   of C010-TS-521 with a `/` in the text and all examples below the rule agree too.
3. **Two readings.** None found. The cut is behind the mark, the marks are those of the text as read, rule b looks inside one part, and `://` is excepted as a single place. §5 gives one form
   for each text: the first failing part, in it the first `/`, or the `/` of the `:/` where only rule b fails.
4. **CR-33 to CR-35.** Resolved, CR-35 for one of its two texts; the other one is CR-36.
5. **"Places a to c".** No sentence of the specification speaks of them any more. The words stand in the summary of D-001 and in earlier sections of this report, both as history.

**Outside the set, for the conductor.** `10-context/current-state.md:69-71` still calls D-001 and D-002 of CHG-013 open. `sdd status` shows no open defect there, and C013-IF-001 names
forms for both words (rows 16 and 17 of C013-REQ-103). Row 2 of C010-REQ-506 takes them in as it stands, so only the paragraph is out of date.

## Revision 1, re-review

**Set.** CR-28 to CR-32 with their Refs: C010-REQ-506, C010-IF-011 §4, §5 and §7, the results of the guard cases, C010-TS-519 (rows `/`), C010-TS-520 (row
`a --% b`), C010-TS-521 (the three rows behind the title row), C010-COMP-019, `10-context/current-state.md`. Read against `IF/free-text.md`, C013-REQ-102 to
C013-REQ-107, the Domain notes and contracts of CHG-013 and all facts with a `/` in the Bash part of the shell record.

**Result.** The five fixes hold. They brought no blocker and no major, but one small hole (CR-33). Two further minors concern words that the places of row 3
do not fix or that the record does not cover (CR-34, CR-35).

**Questions of the brief**

1. **Recorded changes.** Each one falls under a place.

   | Typed, as free text | Place |
   |---|---|
   | `/api` without and with quotes, `/`, `//x`, `/a:/b`, `'/x/'`, `'/c/my repo/x'`, `'/^x$/,/y/'`, `/c/repo` | a |
   | `$/x`, `@/x`, `,/x`, `'(/x)'` | a and b |
   | `a=/x` | b |
   | `--x=/c/y` without and with quotes | b and c |
   | `-n/x` | c |

2. **Recorded unchanged words.** These pass: `HEAD:/x`, `HEAD:src/a.ts`, `x:/y:/z`, `x:/c/y`, `http://x/y`, `'s/a/b/'`, `../x`, `a/b`, `'a /x'`, `a:~/y`,
   `'~/a.ts'` and `src/a.ts`. Four are refused although Git Bash leaves them alone: `"a$/b"` (b), `-L1,5:/x`, `--x=~/y` and `--grep=~/x` (c). That is intended:
   "The places are drawn wider than the shapes seen there: a text refused without need costs one file" — `CAP-05/requirements.md:85`.
3. **Rows `/` of C010-TS-519.** All 16 agree with the places and with C010-IF-011 §5: ten refused ones with the right form, six allowed ones. The row
   `'/etc is read'` of C010-TS-520 agrees too.
4. **Two readings.** "Before it in the text" (a, anywhere) and "directly behind" (b) are clear, and the example of c shows that a text without a blank counts as a
   whole. Not fixed are the words "letter", "digit" and "blank": CR-34.

**For G2.** Nothing here holds the gate back. CR-33 is a few words and best fixed now. CR-34 needs one addition to a sentence. CR-35 can go to the plan as two
more test texts. One point stays with the defects of CHG-013: if D-001 and D-002 change the advice only and make no form, the quoted `'--%'` and `'~/x'`
still pass in PowerShell and arrive changed, against C010-NFR-301 (b). `10-context/current-state.md:69-70` names only the other case.

## Revision 1

**Reason.** The spec was reopened on 2026-12-10 with "CHG-013 owns the refusal of words the shell rewrites".

**Set.** C010-REQ-501, C010-REQ-505, C010-REQ-506, C010-US-503, C010-US-504; C010-AC-501.1, C010-AC-505.1, C010-AC-506.1; C010-TS-503, C010-TS-506,
C010-TS-517, C010-TS-519 to C010-TS-522; C010-IF-011; C010-COMP-012, C010-COMP-013; C010-NFR-201, C010-NFR-301; C010-CON-01; `10-context/current-state.md`;
linked: C010-IF-009, C010-REQ-401, C010-REQ-402, C010-DOD-005, C010-DOD-008, C010-DOD-010. Beyond the set only CR-26 and CR-27, as the brief asks. Read
against C013-REQ-101 to C013-REQ-107, all scenarios of CHG-013, its Domain notes, C013-IF-001, C013-IF-002 and its plan.

**Result.** The revision does what its reason says. The forms stand in CHG-013 only, the check of free text has one place in the order of C013-IF-001, and no
statement contradicts a requirement of CHG-013. One major is left: row 3 of C010-REQ-506, the one refusal that CHG-010 keeps for itself, misses texts that
Git Bash is known to change (CR-28). Four minors follow. None needs a new requirement, so the count stays at 65. CR-26 and CR-27 are resolved.

**Example rows, worked out again from the rules**

| Scenario | Rows | Result |
|---|---|---|
| C010-TS-503 | 6 | all agree with C013-REQ-101 without its row 4 for `git grep` |
| C010-TS-517 | 20 | all agree with C010-IF-011 §5; the two refused words that also hold a form come from step 3, so number and cause are right |
| C010-TS-519 | 30 | all agree: result, form and number of the advice |
| C010-TS-520 | 42 | all agree with the approved text of CHG-013, the rows with U+0000 beside another form included (row 5 of C013-REQ-105 stands before rows 6 to 9). One row rests on an advice that is under a defect now (CR-32) |
| C010-TS-521 | 22 | all agree; two rows cannot be used as the text demands (CR-30) |

**Checked without a finding**
- **Scenarios of CHG-013 whose result or reason changes.** `10-context/current-state.md:61-65` is complete for C013-TS-101 to C013-TS-126 and C013-TS-128 to
  C013-TS-130. The rows there that hold a free text (one of C013-TS-110, one of C013-TS-121, those of C013-TS-123) keep their result, and none of them states a
  reason. C013-TS-127 is missing: CR-31.
- **Row 3 and C013-REQ-106, row 7.** No conflict, since that requirement yields to every other requirement on the bash guard.
- **A form before the refused word,** as in `git log $REF --output=x.txt`. By its words C010-REQ-505 could mean `$REF`; C010-IF-011 §5 and row 3 of C013-REQ-105
  both give `--output=x.txt`. The contract decides.
- **Old wording.** No other statement in the specification is still written for the old C010-REQ-506. C010-REQ-401, C010-REQ-402, C010-IF-009,
  C010-DOD-005, C010-DOD-008, C010-DOD-010, the scope table and the glossary hold as they stand.

**For G2.** CR-28 should be fixed while the revision is open: the facts are there, and left to a defect it brings G2 and G3 back later. The minors can go
with it. CR-32 waits for the decision on two defects of CHG-013; it is best taken before this gate.

## Re-review 2

**Set.** CR-22 to CR-25 with their Refs; C010-REQ-101, C010-REQ-106, C010-REQ-110, C010-REQ-208, C010-REQ-210, C010-REQ-211, C010-REQ-214, C010-REQ-217,
C010-REQ-218, C010-REQ-306, C010-REQ-407, C010-REQ-409 and C010-REQ-410 with their criteria and stories; C010-TS-101, C010-TS-133, C010-TS-165, C010-TS-166,
C010-TS-221, C010-TS-240, C010-TS-248, C010-TS-256, C010-TS-260, C010-TS-261, C010-TS-266, C010-TS-269, C010-TS-332, C010-TS-409, C010-TS-429, C010-TS-438,
C010-TS-448, C010-TS-450 and C010-TS-451; C010-IF-001 to C010-IF-006, C010-IF-008, C010-IF-010 and C010-IF-012; the error catalogue, `40-domain/`,
`60-architecture/architecture.md` §8 and §9, `10-context/current-state.md`, C010-NFR-202. They were read against C004-REQ-301 to C004-REQ-311, C004-REQ-501,
C004-REQ-502 and C004-IF-005, and against `src/gate/gate.ts` and `tests/integration/gate/record.test.ts`.

**Result.** The four fixes hold. They brought no blocker. The fix of CR-24 brought one major (CR-26): a rejection in P-01's own words now falls under "no
decision". Three smaller gaps stand in one minor (CR-27). Neither needs a new requirement, so the count stays at 65.

**What stays open for G2.** This was the last re-review (C004-REQ-202).
1. CR-26 needs one table row and one scenario row. Fixed before the gate, it is "fixed, not re-checked"; left open, P-01 accepts it at G2 by name.
2. CR-27 can be fixed with it or go into the plan.
3. P-01 should still hear three points that are no findings: the narrower readings 1 and 2 of the table in "Re-review 1", and that `git -C`, a part of
   ideation §5, is not built.

## Re-review 1

**Set.** CR-1 to CR-21 with their Refs; the new C010-REQ-116, C010-REQ-217, C010-REQ-218, C010-REQ-219, C010-REQ-309, C010-REQ-310 and C010-REQ-411;
the changed C010-REQ-101, C010-REQ-103, C010-REQ-104, C010-REQ-106 to C010-REQ-111, C010-REQ-114, C010-REQ-203, C010-REQ-205, C010-REQ-207, C010-REQ-208,
C010-REQ-210, C010-REQ-211, C010-REQ-214, C010-REQ-216, C010-REQ-301, C010-REQ-302, C010-REQ-306, C010-REQ-406 to C010-REQ-410, C010-REQ-501 and
C010-REQ-507; their criteria, scenarios and stories; C010-IF-001 to C010-IF-006 and C010-IF-008 to C010-IF-012; `40-domain/`, `60-architecture/`,
`70-dod.md`, `10-context/`. They were read against C004-REQ-201 to C004-REQ-206, C004-REQ-301 to C004-REQ-312, C004-REQ-501, C004-REQ-502, C004-IF-001,
C004-IF-004 and C004-IF-005.

**Result.** The fixes hold. The fix round brought no blocker, three majors (CR-22, CR-23, CR-24) and a group of minors (CR-25). Each can be fixed in a contract
or in the wording of a requirement; none needs a new requirement. That matters, because the count of 65 was checked and stands exactly at the limit.

**Readings of the author**

| Reading | Judgement |
|---|---|
| 1. In an old-report change, blockers of earlier approved phases are named and do not refuse | Holds. There the critic is sent to an approved phase only after `change revise`, so a late blocker meets a phase that is no longer approved, and check 2 refuses. A refusal would also ask again for waivers that ended with the approval they were given for, against C010-CON-05. It narrows the general words of Q-laterblocker-01, so P-01 should hear it at G2 |
| 2. No fix check at the gate of a correction | Holds. P-01's exception was to the limit of C004-REQ-202, not to C004-REQ-306. Revise is the way out: as a switch it brings the critic back. That way out was closed (CR-22) and is open since the second fix round. It narrows Q-notticked-01, so P-01 should hear it at G2 |
| 3. `gate approve` takes every status, only Revise and Stop need `in-review` | Holds for the approval: C004-REQ-309 approves phases that are in revision or stale. For Revise and Stop the rule was too narrow (CR-22) and now counts an open correction too. What remains is that a repeated approval of an approved phase can carry a waiver without a logged question; it leaves a Gate log row, and the author is a claim anyway (C010-NG-07) |

**Also to be said at G2.** `git -C`, a part of ideation §5 (item 7), is not built (`10-context/scope.md:35`).

## Findings

### CR-1 — `git -C` can enter a foreign repository that holds no `.git`, and the contract lets it pass
- **Severity:** blocker
- **Refs:** C010-REQ-501, C010-IF-011, C010-NFR-201, C010-TS-501
- **Evidence:** The requirement: "belongs to the same git repository. git reads the configuration of the repository it enters, and that can start a program" — `CAP-05/requirements.md:27`. The contract's test for it: "have the repository root as its nearest folder upward, itself included, that holds `.git`." — `IF/hooks-contract-delta.md:24`. A bare repository (a folder with `HEAD`, `objects`, `refs` and `config`) holds no `.git`, so its nearest folder with `.git` is the root of the product repository, and the contract allows `git -C <that folder> status`. The specification knows this kind of folder, but closes it by its place only: "have no path segment `.sdd` below that root" — `IF/hooks-contract-delta.md:23`, tested with `git -C .sdd/tools status` — `CAP-05/acceptance.md:45`. No case has such a folder elsewhere in the repository.
- **Why it matters:** A cloned repository can carry such a folder as ordinary files. Its `config` can name a program that git starts (for example for the file system monitor). One read-only command of any Architect agent with a shell would then run code that the repository's author chose. Today the form is refused, so CHG-010 opens the hole, and the corpus would pass with it. The limit is 0 wrong allows.
- **Suggested fix:** Let the guard look at every folder from the target up to the root and refuse when one of them is a git directory by its content, or admit `-C` only for the repository root. Add refused cases outside `.sdd/`: the folder itself and a folder below it.
- **Status:** resolved — `git -C` stays refused in every form (C010-REQ-501 Rationale, C010-IF-011 §1 shape 1); C010-TS-501 has the bare repository and a folder below it

### CR-2 — The new duty to log P-01's answers cancels approvals given before the update
- **Severity:** blocker
- **Refs:** C010-REQ-108, C010-REQ-110, C010-IF-003, C010-GOAL-03, C010-CON-05, C010-TS-208
- **Evidence:** The conductor must record each waiver and decision that P-01 gives between gates, and "P-01's answer goes into the questions log first, also when he gave it outside a question round" — `CAP-01/requirements.md:83`. The CLI accepts a source only from there: "The question has a heading `### <Q-id>` in a `questions-log.md` of a phase folder of the same change" — `IF/state-log.md:90`. Under the rule of an old approval that edit ends the approval: "a question with its answer added to "10-spec/questions-log.md"" gives "stale" — `CAP-02/acceptance.md:153`. The goal: "the 6 approved phases of CHG-004 and CHG-008 stay approved after the update" — `../00-ideation/ideation.md:57`. Today's text avoids the trap for the time before the next phase starts ("never to the approved phase's log (its approval hash covers it)") and says for the time after: "No rule applies after G3 or" a Stop — `plugins/architect/skills/interview-protocol/SKILL.md:92`, `:98`.
- **Why it matters:** A change in implementation has all its phases approved, so every log that the CLI accepts lies in an approved phase. The first waiver or decision that P-01 gives in CHG-004, in CHG-008 or in any user's open change makes a phase stale and brings the gate back to him. C010-TS-209 and C010-DOD-011 do not show it, because they run the stale check right after the update. The text of an old report has the same effect: "In an old-report change the state of a finding stays in the old report" — `CAP-01/requirements.md:83`.
- **Suggested fix:** Give answers that fall in no open phase a log outside the phase folders, for example one at the change root (it fits C010-CON-14), accept it as a source, and say which log the conductor uses in which state. Add a scenario: all three phases approved without a rule number, a waiver and a decision recorded, then no stale phase.
- **Status:** resolved — change questions log at the change root (C010-REQ-108 with its table, C010-IF-003 §1 and §5); nothing is written into the old report of an approved phase (C010-IF-004 §7); C010-TS-162 shows both cases

### CR-3 — When P-01 does not tick a major, nothing is defined, and one branch has no exit
- **Severity:** blocker
- **Refs:** C010-REQ-211, C010-REQ-207, C010-REQ-210, C004-REQ-202, C010-DEC-004
- **Evidence:** "A major that he does not tick keeps its state and holds the gate back (C010-REQ-207)." — `CAP-02/requirements.md:113`; the flow ends there: "no gate question, the cause stays" — `60-architecture/architecture.md:476`. After two re-reviews "THE conductor SHALL NOT dispatch a further re-review of that phase" — `C4/20-capabilities/CAP-02-quality/requirements.md:25`, and CHG-010 keeps that rule: "the number of re-reviews (C004-REQ-202 stays as it is)" — `CAP-02/stories.md:66`.
- **Why it matters:** Not ticking is an ordinary answer at each gate with majors. Three consequences are open:
  1. **Fixed majors.** P-01 refuses to accept a fix that nobody re-checked. Only the critic can set `resolved`, and the critic may not be sent again. The same list comes back until he accepts or rejects. Here Q-majors-01 and Q-fixedmajors-01 work against Q-cap-01 of CHG-004.
  2. **Open majors.** A new fix only turns "open" into "fixed, not re-checked", so past the second re-review a fix never settles a major.
  3. **Revise and Stop.** Both stand in the gate question, which is not asked. To reach Revise, P-01 must first accept the majors that he wants fixed, and an accepted major leaves the input pack of the fix round (`CAP-01/acceptance.md:767`).
- **Suggested fix:** Say what the conductor does after an incomplete tick, for open and for fixed majors apart, and how P-01 reaches Revise and Stop from the list. For the fixed ones P-01 has to decide (Q-notticked-01 of the hand-back).
- **Status:** resolved — C010-REQ-217 gives a step for every point that is not accepted and ends after one fix check per finding and gate; Revise and Stop stand beside the list (C010-REQ-211); C010-TS-260, C010-TS-261

### CR-4 — A proposed waiver can never be accepted, and "Approve with waivers" has no use left
- **Severity:** major
- **Refs:** C010-REQ-207, C010-REQ-208, C010-REQ-211, C010-REQ-214, C010-US-205, C002-REQ-212
- **Evidence:** "IF the gate summary of a phase names a cause of refusal other than an earlier phase that the same gate approves, THEN THE conductor SHALL NOT ask the gate question for that phase." — `CAP-02/requirements.md:74`. "A proposal records nothing and settles no cause" — `IF/gate-delta.md:76`. The example shows `Q-retention-01` as a proposed waiver and as a cause of refusal in one summary — `IF/gate-delta.md:97`, `:101`. The glossary counts "each proposed waiver" among the points that need P-01's word — `40-domain/glossary-delta.md:56`; the acceptance list holds majors only.
- **Why it matters:** The summary of the example is never shown as a gate, because a cause stands. No requirement says when and how the conductor then asks P-01 about a proposed waiver of a marker, a lint error or a blocker. What is left for "Approve with waivers" are minors and assumptions, which need no waiver. The scenarios C010-TS-125 and C010-TS-236 test a call that the conductor may not reach.
- **Suggested fix:** Put every point that needs P-01's word into the list before the gate question, proposed waivers with the conductor's reason included; or allow the gate question when each remaining cause has a proposed waiver. Then say what "Approve with waivers" still means.
- **Status:** resolved — proposed waivers are entries of the list (C010-REQ-211, C010-IF-006 §3 and §6); C010-REQ-214 says what Approve with waivers is left for

### CR-5 — A gate commit that fails after the approval cannot be repeated
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-407, C010-REQ-409, C010-REQ-208, C010-IF-010, C010-GOAL-05
- **Evidence:** "As today, the approval then stands, and the conductor tells P-01." — `IF/record-commit.md:95`. CHG-010 adds reasons to fail: "a commit that another session made in between refuses this one" — `IF/record-commit.md:69`, and the content check over "each approved phase" — `IF/record-commit.md:93`. The commit verb cannot help: "Every other file is "no record"." — `IF/record-commit.md:56`.
- **Why it matters:**
  1. The implementer commits once per task in the same tree, and the `pre-commit` hook runs between the check and the move of the branch. A moved branch is a normal case, and the approval is then recorded without its commit.
  2. No command commits the texts of the phase later. After G3 no further gate commit follows, so P-01 types it. C010-REQ-409 then even commits `change.md` and `approvals.json` with the verb, so the history holds an approval without the text that it covers.
  3. An edit in an earlier approved phase that no stale check has seen yet is found only here, after the approval. The check before it looks at the status only: "the earlier phase is not approved" — `IF/gate-delta.md:48`.
- **Suggested fix:** Compare the content of every approved phase before anything is recorded and list a difference as a cause of refusal. Build the commit again when only HEAD has moved. Give a way to make the missing commit later, for example by letting the commit verb take the files of a phase whose hash equals its approved hash.
- **Status:** resolved — earlier phases are compared before the approval (C010-REQ-411), the commit is built again up to three times (C010-IF-010 §4 step 4), and `sdd commit` makes a missing one later (C010-IF-010 §3, C010-REQ-409); C010-TS-440, C010-TS-447, C010-TS-448

### CR-6 — A review file that cannot be registered blocks the gate, and no agent can remove it
- **Severity:** major
- **Refs:** C010-REQ-104, C010-REQ-106, C010-REQ-102, C010-IF-004
- **Evidence:** "Every file below `reviews/` counts as a review file. It belongs to the phase that its name starts with, else to the phase of its frontmatter, else to every phase." — `IF/review-file.md:21-22`. "An agent has no command to delete a file" — `CAP-04/requirements.md:36`. The refusal's fix reads "Register the new file with `sdd review register`" — `IF/errors.md:19`.
- **Why it matters:** Three cases end in a gate that only P-01 can free by deleting a file:
  1. The critic picks a wrong number or phase in the name. The registration refuses it (rule F1), the critic writes the right file, and the wrong one stays unregistered.
  2. A review file is written in an old-report change. It can never be registered there, and check 5 has no exception for such a change.
  3. A stray file such as `Thumbs.db` or an editor backup counts for every phase.
- **Suggested fix:** Count only files whose name has the form of §1 and name the others in the summary without a refusal; leave old-report changes out of check 5 and name the file; accept any number above the last registered one, or give a command that takes an unregistered file out of the count.
- **Status:** resolved — only a name of the fixed form counts, numbers may be left out, an old-report change is excepted (C010-IF-004 §1, C010-REQ-103, C010-REQ-106, C010-IF-006 §3 check 5); C010-TS-159, C010-TS-161. The one case left to P-01, a number below a registered one, is stated with its reason

### CR-7 — The path guard closes every file that begins with `state-log.`, this specification's own included
- **Severity:** major
- **Refs:** C010-REQ-507, C010-IF-011, C010-IF-003, C010-TS-523
- **Evidence:** Requirement: "requests a write to the state log of a change" — `CAP-05/requirements.md:107`. Contract: "a target below `.sdd/` is denied when the last segment of its lexical, real or physical reading begins with `state-log.`" — `IF/hooks-contract-delta.md:71-72`. OpenCode: "a third rule `.sdd/*state-log.*` with `deny`" — `IF/hooks-contract-delta.md:135`. The files of the log have three exact names directly in the change folder — `IF/state-log.md:21-23`.
- **Why it matters:** The contract refuses more than the requirement asks. From the release on no agent can revise `50-interfaces/state-log.md`, and a user whose product has a state log cannot specify it under that name. The message ("only the sdd CLI writes this file") is then wrong and shows no way out. The OpenCode rule goes further and also refuses a text file such as `.sdd/_texts/010-state-log.txt`. The neighbours that C010-TS-523 tests do not include such a name, so the tests would pass.
- **Suggested fix:** Deny the three exact names, letter case apart, directly in a change folder (active or archived), and the same three in the OpenCode rules. Add `50-interfaces/state-log.md` and a text file as allowed neighbours.
- **Status:** resolved — three exact names directly in a change folder (C010-IF-011 §3 and §7); C010-TS-523 has the allowed neighbours

### CR-8 — After a changed state log there is no way back when no commit holds the log
- **Severity:** major
- **Refs:** C010-REQ-111, C010-IF-003, C010-REQ-409
- **Evidence:** "P-01 or the implementer restores both files from the last commit that holds them" — `IF/state-log.md:107-108`; the same in the fix of ERR-CLI-028 — `IF/errors.md:22`. Git is needed "Only for commits" — `10-context/scope.md:62`. Records of a change that awaits a gate are left to "its next gate commit" — `CAP-04/requirements.md:104`.
- **Why it matters:** Before G1 of a new change, in a project without git and in one whose constitution has gate commits off, no commit holds the log. Every approval and every entry is refused, "Nobody repairs the log by hand", and no further step is given. A second trap: a restore from an older commit than HEAD also stages both files, and then the commit verb ("staged content") and the gate commit (ERR-CLI-018) refuse.
- **Suggested fix:** Describe the case without a commit: both files removed, the reviews registered again in their order, then fixes, waivers and decisions from their sources (the log check passes on an absent log, step L1). Put it into the message too, and say how to restore without staging.
- **Status:** resolved — two ways back, the second without a commit, and a restore that does not stage (C010-IF-003 §6, ERR-CLI-028); C010-TS-164

### CR-9 — The gate does not say that an approved phase has an open blocker, nor that a phase was never reviewed
- **Severity:** major
- **Refs:** C010-REQ-208, C010-REQ-209, C010-REQ-210, C010-REQ-201, C010-GOAL-01
- **Evidence:** "a review file of "10-spec" written and registered" leaves the approval of `10-spec` — `CAP-02/acceptance.md:66`. The refusal counts only findings "of that phase" — `CAP-02/requirements.md:102`, and the open items are those "of that phase" — `CAP-02/requirements.md:93`. For a phase without a review the line reads "`none` for a severity without one" — `IF/gate-delta.md:72`, and the approval of a phase "to whose state log no entry was ever added" succeeds — `CAP-01/acceptance.md:605`.
- **Why it matters:**
  1. P-01 can ask for another look at an approved specification, and the critic can register a blocker there. Until now the new report ended the approval. Now nothing happens: `10-spec` stays approved, and the summary of G3 does not name the blocker. Each of the two decisions is sound (a review cancels no approval; the state leaves the report); together they let an open blocker pass unseen.
  2. "No finding" and "no review" look the same, so a forgotten critique shows as a clean phase.
- **Suggested fix:** Name open and fixed blockers and majors of earlier approved phases in the summary; whether they also refuse is P-01's decision (Q-laterblocker-01 of the hand-back). Add a line with the number of reviews, the date of the last one and the number of IDs changed since.
- **Status:** resolved — the next gate refuses on a blocker of an earlier phase and names its majors (C010-REQ-210, C010-REQ-208, C010-IF-006 §3 check 8); the line Reviews tells "none" from "no finding"; C010-TS-263, C010-TS-266

### CR-10 — In an old-report change a waiver of a blocker never ends, so the update loosens the gate
- **Severity:** major
- **Refs:** C010-REQ-210, C010-REQ-109, C010-CON-05, C010-DEC-004, C001-REQ-808
- **Evidence:** "A waiver holds until the finding is reopened" — `CAP-02/requirements.md:103`. It ends by "`sdd item set --state open`; for a finding also a registered result `open`" — `40-domain/state-machines.md:67`. In an old-report change neither exists: nothing is registered there (C010-REQ-104), and "the sdd CLI sets none but the waiver" — `CAP-01/requirements.md:92`. The decision: "A change with an old report keeps today's rule (only blockers refuse)" — `../00-ideation/decisions/DEC-004-open-majors-need-an-acceptance.md:27`.
- **Why it matters:** Today a waiver counts for the running call only, so a blocker that is still open refuses the next approval of the phase. After the update P-01 waives a blocker once, the phase is revised, the critic finds the blocker unsolved and writes `open` into the old report, and the gate passes without a word. P-01 cannot take the waiver back either. CHG-004, CHG-008 and this change are such changes.
- **Suggested fix:** Let a waiver of a finding in an old-report change hold for the approval that it was given for, as today; or let P-01 end it, and end it when the status in the report changes after it. Add both cases to C010-TS-238.
- **Status:** resolved — the waiver ends with the next approval of its phase, and P-01 can take it back (`40-domain/state-machines.md` §2, C010-INV-04); C010-TS-238

### CR-11 — A waiver by path hides every later finding of that rule in the file, a secret included
- **Severity:** major
- **Refs:** C010-REQ-205, C010-REQ-212, C010-IF-006, C001-NFR-203
- **Evidence:** "for a finding that names no ID, `<rule code>:<path>`" — `IF/gate-delta.md:29`; covered by "phase, rule code and one of its IDs or its path" — `IF/gate-delta.md:37`; "A waiver does not expire." — `40-domain/state-machines.md:69`. `LINT-SEC-001` names no ID: `out.push({ path: t.path, line: i + 1, message:` — `src/lint/rules/sec-001.ts:49`. The requirement wants the opposite: "so that the waiver of one finding of an ID covers no other finding of it" — `CAP-02/requirements.md:122`.
- **Why it matters:** P-01 waives a false alarm in one file. A real key that enters the same file later no longer refuses the gate, and the gate commit takes it. Second gap: review files and the state log lie outside the phase folders, and the specification does not say to which phase a secret in them belongs (`IF/state-log.md:21`, `:25`; `IF/gate-delta.md:17`). If to none, no gate stops it. Once registered, a review file with a secret cannot be corrected, since every edit refuses the gate.
- **Suggested fix:** Let a waiver by path cover only what the lint reported when it was given, for example by a hash of the line. Say which phase a finding in `reviews/` and in the state log belongs to. Let the registration refuse a file with a secret, while it can still be corrected.
- **Status:** resolved — a waiver by path keeps a hash per reported line (C010-IF-006 §2, field `covers` of C010-IF-002); phases of the files outside the phase folders: C010-IF-006 §1; a secret refuses the registration (C010-REQ-104, rule F13); C010-TS-110, C010-TS-264, C010-TS-265

### CR-12 — `gate record` counts as P-01's word although no gate is open
- **Severity:** major
- **Refs:** C010-REQ-306, C010-REQ-110, C010-IF-008, C010-GOAL-07
- **Evidence:** "`--note` alone in `gate record`, where the gate is the source" — `IF/tracking-delta.md:72`; "With `--note` the author is P-01 and the source the gate of the phase." — `IF/sdd-cli-delta.md:50`. The command checks no state today: "with no check of the phase or change status" — `evidence/spec-evidence.md:197`, and the specification adds none. The goal's check: "a revision that names a defect with a suspected cause is refused without P-01's logged answer" — `../00-ideation/ideation.md:65`.
- **Why it matters:** Defects appear mostly during the implementation, when no gate is open. `sdd gate record 004 20-plan --decision revise --defect D-001 --note "go"` then passes with source G3, while `change revise` would ask for a logged answer. The rule of C010-DEC-005 depends on which of two equal commands the conductor picks.
- **Suggested fix:** Accept the gate as a source only while the phase is `in-review`, for `gate record` and for `change stop`; otherwise ask for the question. Add a refused case to C010-TS-319 on an approved phase.
- **Status:** resolved — the gate is a source only while it is open, that is while its phase is `in-review` or in an open correction (C010-REQ-110, C010-REQ-306, C010-IF-003 §5, C010-IF-008 §4); C010-TS-133, C010-TS-332

### CR-13 — What P-01 types with `/architect:revise` is recorded as the conductor's reason
- **Severity:** major
- **Refs:** C010-REQ-213, C010-REQ-214, C010-REQ-306, C004-REQ-310, C010-US-206
- **Evidence:** The command that P-01 types takes his text: "`--reason` (required: ask P-01 for it in one interview round when it is missing)", passed on "verbatim" — `plugins/architect/commands/revise.md:8`, `:11`. The contract gives that option to the other voice: "`--note` takes P-01's words and `--reason` the conductor's reason" — `IF/free-text.md:82`. C010-REQ-214 covers only the four choices "at a gate, G0 included" — `CAP-02/requirements.md:139`.
- **Why it matters:** Most revisions after an approval start with this command, so their rows would read "Conductor's reason" over P-01's own sentence. That is the fault of `C-11` in the other direction, in the record that shall say who decided what. With a suspected cause it goes further: P-01's order is his word, yet the CLI refuses it until the conductor has logged it as a question.
- **Suggested fix:** Extend C010-REQ-214 to every revision and stop that P-01 orders outside a gate: his text as `--note`, with the source that CR-2 has to define for such answers, and `--reason` for text of the conductor. Name `revise.md` in the text scenario.
- **Status:** resolved — C010-REQ-214 covers orders outside a gate, logged first by C010-REQ-108; C010-IF-008 §4; C010-TS-268

### CR-14 — At the first approval a draft inside the phase folder is approved and committed unseen
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-208, C010-US-405
- **Evidence:** The reason for taking every file of the phase: "P-01 sees it in the gate summary before he approves (C010-REQ-208)" — `CAP-04/requirements.md:113`. The summary: "number of files that the approval covers; the list of all names is gone" and, for a phase never approved, "`no earlier approval`" — `IF/gate-delta.md:67-68`.
- **Why it matters:** At G1, G2 and G3 of every new change P-01 sees a number and no name, so the reason does not hold where it matters most. The draft then is in the commit and in the approval, and removing it makes the phase stale. `A-06` reports two such commits.
- **Suggested fix:** At a first approval name the files that deserve a look, for example those that no index names or that define no ID, or the names themselves. Correct the reason of C010-REQ-410.
- **Status:** resolved — a phase never approved shows the names of all its files (C010-REQ-208, C010-IF-006 §4); C010-TS-224

### CR-15 — Nothing keeps the conductor from writing and registering a review itself
- **Severity:** major
- **Refs:** C010-REQ-109, C010-REQ-103, C010-REQ-507, C010-US-102, C010-US-601
- **Evidence:** "IF a finding is to be set to `resolved` other than by the registration of a review file […] THEN THE sdd CLI SHALL refuse" — `CAP-01/requirements.md:91`. The registration names no author and records "critic" whoever calls it — `IF/state-log.md:84`, `IF/sdd-cli-delta.md:23`. The seen fault: "the conductor condensed 16 review sections and set the statuses" — `../00-ideation/options/OA-001-record-storage.md:28-29`.
- **Why it matters:** "Only the critic resolves" is the rule on which P-01 trusts a gate without open blockers. The conductor can write `reviews/10-spec-r2.md` with `CR-1 | resolved`, register it, and the blocker is gone in the critic's name. That the CLI cannot prove its caller is accepted (C010-NG-07). But no text forbids it, no scenario covers it, and on Claude Code the path guard knows the agent and could refuse it, as it does for the state log.
- **Suggested fix:** Extend C010-REQ-507: a write below `reviews/` is refused to every Architect agent but the critic, where the host names the agent. Add to the conductor text that it never writes a review and registers one only for the critic that wrote it, with a text scenario.
- **Status:** resolved — C010-REQ-507 and C010-IF-011 §3 rule 2 in the guard, C010-IF-012 §2 in the text; C010-TS-160, C010-TS-525. The gap on the sdd MCP server and in the OpenCode rules is stated

### CR-16 — Staged work of the other session now keeps P-01 from being asked at all
- **Severity:** major
- **Refs:** C010-REQ-207, C010-REQ-208, C010-REQ-410, C010-IF-010, C001-REQ-817, C010-GOAL-05
- **Evidence:** The causes of refusal include "the preconditions of a gate commit" — `CAP-02/requirements.md:84`; a staged `README.md` is one — `CAP-02/acceptance.md:433`; with a cause the gate question is not asked (C010-REQ-207). The precondition stays "no staged content of any file" — `IF/record-commit.md:81-82`, although the new commit is built in "an index file of its own: the tree of HEAD with only these paths replaced" — `IF/record-commit.md:64`.
- **Why it matters:** While the implementer has one file staged, the conductor cannot present a gate in this repository. Today P-01 can decide "whether to unstage their changes or approve without committing" — `plugins/architect/skills/gate-protocol/SKILL.md:74-75`; with C010-REQ-207 that choice is gone. The reason for the old precondition is gone too, because the new commit cannot take staged work of others. The commit verb already works beside it.
- **Suggested fix:** Narrow the precondition to staged content of the files that the gate commit takes, as a MODIFIED delta of C001-REQ-817. If it stays as it is, take it out of the causes that hold the question back, and keep the choice to approve without a commit.
- **Status:** resolved — both: the precondition is narrowed (C010-REQ-411), and a cause that stops only the commit keeps no question back (C010-REQ-207, C010-IF-006 §3); C010-TS-230, C010-TS-445

### CR-17 — The count of 58 holds because several requirements carry a second outcome
- **Severity:** major
- **Refs:** C010-REQ-301, C010-REQ-302, C010-REQ-203, C010-REQ-114, C010-REQ-216, C010-REQ-403, C010-CON-02
- **Evidence:** "replace in the report of the task each value that the call gives […] and refuse without changing a file a call that gives no value" — `CAP-03/requirements.md:19`; the same form in C010-REQ-302 — `CAP-03/requirements.md:28`; "and, where it does not know the number, refuse the command" — `CAP-02/requirements.md:36`; two messages in one statement, "name, with file and line […] and say in one line" — `CAP-01/requirements.md:136`. Two rules of the constitution in C010-REQ-216, of which P-01 may refuse one: "also whether the Quality bar changes" — `CAP-02/requirements.md:159`. The limit: "At most 60 requirements; above that, the cut order of ideation §5 applies" — `10-context/scope.md:51`.
- **Why it matters:** Elsewhere the specification splits the same pairs (C010-REQ-103 and C010-REQ-104, C010-REQ-302 and C010-REQ-305, C010-REQ-401 and C010-REQ-402, C010-REQ-406 and C010-REQ-407). The four refusals and messages alone make 62, above P-01's limit, and he would be told 58. C010-REQ-216 fails as a whole if P-01 keeps the Quality bar as it is.
- **Suggested fix:** Split these statements and apply the cut order, which names the failing run and the reporter role first; or tell P-01 both figures at G2 and let him keep the count. Make the Quality bar a requirement of its own that holds only if P-01 approves the wording.
- **Status:** resolved — split into C010-REQ-309, C010-REQ-310, C010-REQ-218, C010-REQ-116 and C010-REQ-219; 65 requirements, counted, within the new limit of C010-CON-02 (Q-limit-01)

### CR-18 — The new commit does not cover a fresh repository, a detached HEAD and ignored files
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-406, C010-REQ-407, C010-IF-010, C010-IF-005
- **Evidence:** "the tree of HEAD with only these paths replaced" — `IF/record-commit.md:64`; "The branch moves only when HEAD is still the commit of the checks" — `IF/record-commit.md:69`. The states that refuse: "no git work tree, no committer identity, a merge, rebase or cherry-pick in progress" — `IF/record-commit.md:72`. Files of a gate commit: "every file below the folders of the phases […] untracked ones and names that start with `_` included" — `IF/record-commit.md:86-87`; files of the hash: "Every file of the phase folder and its subfolders" — `IF/approval-record.md:29`.
- **Why it matters:**
  1. In a new project the gate commit of G1 can be the first commit at all. There is no HEAD, no tree to start from and no branch to move. Today's `git add` and `git commit` work there.
  2. With a detached HEAD no branch is named.
  3. A file that git ignores inside an approved phase is in the hash. If the commit leaves it out, the comparison with the approved hash fails every time; if it takes it, it commits what the project excludes. The text allows both readings.
- **Suggested fix:** State the result for each of the three cases and add a scenario for each, the first commit of a repository first.
- **Status:** resolved — C010-IF-010 §4 (first commit, detached HEAD) and §5 (ignored file); C010-TS-440, C010-TS-444, C010-TS-446

### CR-19 — CHG-013 changes the same requirement first and is not named
- **Severity:** minor
- **Refs:** C010-REQ-501, C002-REQ-503, C013-REQ-101, C010-CON-01
- **Evidence:** "**Delta:** MODIFIED C002-REQ-503" — `CAP-05/requirements.md:16`, with the row on joined and abbreviated git options — `CAP-05/requirements.md:30`. P-01 moved that part into "a separate lite change with the fix and its test cases", built for 0.2.0 — `questions-log.md:54`. Its seed: "The other rows of C010-REQ-501 stay in CHG-010, which then finds this part done." — `.sdd/013-git-option-hole-in-the-command-filter/change.md:33`. No file of the specification names CHG-013; the base table lists requirements of CHG-004 only — `10-context/current-state.md:25-31`.
- **Why it matters:** If CHG-013 modifies C002-REQ-503 and is archived first, this delta cites a replaced requirement, and an implementer builds the same refusal twice.
- **Suggested fix:** Name CHG-013 beside CHG-004 as a base, with the requirement to cite once it exists, and mark the part of the row that it delivers.
- **Status:** resolved — CHG-013 is the second base, with the requirement to cite and the part that it delivers (`10-context/current-state.md`, C010-CON-01, C010-REQ-501, C010-IF-011 §1)

### CR-20 — Requirement and contract differ on which commit hooks can refuse
- **Severity:** minor
- **Refs:** C010-REQ-407, C010-REQ-406, C010-IF-010
- **Evidence:** Git can make no commit "when a commit hook refuses" — `CAP-04/requirements.md:72`. The contract runs the `pre-commit` hook and "No other hook runs." — `IF/record-commit.md:68`.
- **Why it matters:** Today's gate commit also runs the hooks on the message. A project that enforces a form of message with one gets commits of both kinds that skip the rule without a word. An implementer cannot tell which of the two texts holds.
- **Suggested fix:** Name the one hook in the requirement and say in the README that hooks on the message do not run, or run `commit-msg` as a veto too.
- **Status:** resolved — `pre-commit` is named as the only hook in both texts, the README says so (C010-REQ-407, C010-IF-010 §4 step 3, C010-TS-449)

### CR-21 — Between the list and the gate question P-01 waits for one call per ticked entry
- **Severity:** minor
- **Refs:** C010-REQ-211, C010-REQ-108, C010-IF-006, C010-IF-001
- **Evidence:** "Per ticked entry one call" — `IF/gate-delta.md:137`; a call gives all its items the same texts: "each with the texts of the call" — `IF/sdd-cli-delta.md:45`. `gate approve` already takes a text per item: "the k-th note holds P-01's words for the k-th `--waive`" — `IF/sdd-cli-delta.md:49`.
- **Why it matters:** For the three ticks of C010-TS-239 the conductor edits the log, writes up to three text files, makes three calls and reads the summary again, about eight steps between two questions to P-01. After a fix round the same holds per fixed finding: 20 findings with their own reason and place are 20 calls. Two ways to record the same waiver also exist, and the contract uses the slower one.
- **Suggested fix:** Let one `item set` call take a text per item, as `gate approve` does, or record the ticks with the approval when no other cause stands.
- **Status:** resolved — one `item set` call per phase with a reason, a place or words per item (C010-IF-001, C010-IF-006 §6); C010-TS-163

### CR-22 — At the gate of a correction P-01's Revise or Stop is refused, or the correction loses its check
- **Severity:** major
- **Refs:** C010-REQ-110, C010-REQ-214, C010-REQ-217, C010-IF-006, C010-IF-008, C010-TS-332, C010-TS-409, C004-REQ-302, C004-REQ-309
- **Evidence:** CHG-004 keeps the corrected phase in revision up to its approval: "**Open correction:** a phase of the change is `in-revision`" — `C4/50-interfaces/gate-delta.md:43`; the gate then approves "every phase of the change that is in revision or stale" — `C4/20-capabilities/CAP-03-gates/requirements.md:89`. CHG-010 says of every gate with a list "the phase is `in-review` by then" — `IF/gate-delta.md:150`, has Revise and Stop recorded with "`gate record` and his answer as `--note`" — `IF/gate-delta.md:166`, and refuses that call otherwise: "on every other status `gate record --note` is ERR-CLI-027" — `IF/tracking-delta.md:73`; the row for "in-revision" fails — `CAP-03/acceptance.md:294`. One scenario takes the other side: a correction "that put "10-spec" and "20-plan" in review" — `CAP-04/acceptance.md:131`.
- **Why it matters:** The two changes leave no status that fits:
  1. **Phase stays `in-revision`.** P-01 answers Revise or Stop, and the CLI refuses to record it. Revise is the switch to the full revision path, and the way out that C010-REQ-217 offers for a fixed major that he does not accept ("or to choose Revise or Stop" — `CAP-02/requirements.md:177`).
  2. **Phase is set to `in-review`.** By the definition of CHG-004 no correction is open any more. `gate show`, which the conductor runs again after the list, then prints no correction check, and the approval loop of C004-REQ-309 finds no phase in revision.
  3. A fix round after the list "sets the phase back to `draft`" — `IF/gate-delta.md:167`, with the same effect as 2.

  The message of ERR-CLI-027 shows a detour (log the answer, then `change revise`), but the contract of the gate says something else.
- **Suggested fix:** State the status of each phase at the gate of a correction, and make the two contracts agree. For example: the gate counts as a source also while a correction of that phase is open, or Revise and Stop are logged there and recorded with `change revise` and `change stop`. Correct C010-TS-409 and add a scenario: an open correction, P-01 answers Revise at its gate, the row and the entry hold his words.
- **Status:** resolved — a gate is open in two states, `in-review` and an open correction (C010-IF-003 §5, C010-REQ-110, C010-IF-008 §4, the term "Open gate"), and no phase changes its status at the gate of a correction (C010-IF-006 §6). It agrees with C004-IF-005 §1, C004-REQ-302 and C004-REQ-309, and `change revise` makes the revised phase the current one, so `change stop` finds its gate. C010-TS-248, C010-TS-269, C010-TS-332, C010-TS-409

### CR-23 — A file that a revision removed has no place in either kind of commit
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-407, C010-REQ-409, C010-IF-010, C010-TS-438, C010-TS-448
- **Evidence:** The files of a gate commit are "every file below the folders of the phases that `change.md` gives as `approved`" — `IF/record-commit.md:98`, put into "the tree of HEAD with only these paths replaced" — `IF/record-commit.md:72`. The commit made later refuses a removed file: "it exists ("does not exist")" — `IF/record-commit.md:40`, also in the requirement: "IF a file named to the commit verb does not exist" — `CAP-04/requirements.md:71`. A removed file is an ordinary edit of a revision: ""10-context/old.md" removed" — `CAP-02/acceptance.md:354`. Today's commit adds the whole folder: `git(root, ["add", "--", ...paths])` — `src/gate/commit.ts:36`. The three scenarios with a fresh checkout (C010-TS-438, C010-TS-446, C010-TS-448) know new files only.
- **Why it matters:** A renamed or removed file of an approved phase stays in the history, because nothing says that the commit takes it out.
  1. **Gate commit.** If the content check reads the files in the working tree, the commit passes, and in a fresh checkout the old file is back and the phase reads as stale. If it reads the new tree, the commit fails after every such approval.
  2. **Commit made later.** The removal cannot be named, so the commit is made without it and no message says so. P-01 types the rest, which C010-REQ-407 promises to spare him.
- **Suggested fix:** Say that a tracked file of an approved phase that is gone from the working tree is removed by the gate commit and printed with it. Let the commit verb take the same removal while the phase is approved as it stands, and name a file of that phase that HEAD still lacks or still holds. Add a case with a removed file to C010-TS-438 and C010-TS-448.
- **Status:** resolved — both commits take a removed file out and print it, the content check reads the new tree, and the verb names what a call leaves out (C010-IF-010 §3 and §5, C010-REQ-407, C010-REQ-410); C010-TS-429, C010-TS-438, C010-TS-448, C010-TS-450, C010-TS-451. One difference between two contracts is left: CR-27

### CR-24 — A question or a remark of P-01 counts as a refusal of every point on the list
- **Severity:** major
- **Refs:** C010-REQ-217, C010-REQ-211, C010-IF-006, C010-TS-260
- **Evidence:** In plain text "P-01 names the numbers, or Revise or Stop. An answer that names neither accepts nothing" — `IF/gate-delta.md:161`. The step follows whenever he "leaves a point of the acceptance list unaccepted and chooses neither Revise nor Stop" — `CAP-02/requirements.md:167`. Today's rule for the gate question is the opposite: a message that "names none records nothing: present" the choices again — `plugins/architect/skills/gate-protocol/SKILL.md:60`. P-01's answer allows the check "only when he refuses them" — `questions-log.md:92`.
- **Why it matters:** P-01 writes "What does CR-9 mean?" or "wait, I have to look at it". By the text he has then accepted nothing and chosen neither Revise nor Stop, so the conductor starts a fix round for each open major and the one fix check for the fixed ones. The check is spent without his word and does not come again at this gate. Plain text is the only form where a host has no question tool, and in a dialog he can type a free answer too.
- **Suggested fix:** Tie C010-REQ-217 to a given choice: `Go on`, or numbers in plain text, which mean go on. Any other answer is no decision: nothing is recorded, no step follows, the conductor answers and shows the list again. Add that row to C010-TS-240 or C010-TS-260.
- **Status:** resolved — a step follows only on his choice to go on (C010-REQ-217, C010-IF-006 §6, row "What counts as an answer"); C010-TS-240, C010-TS-260. The row now also catches a rejection: CR-26

### CR-25 — Seven places where the new parts leave the next step open
- **Severity:** minor
- **Refs:** C010-REQ-217, C010-REQ-210, C010-REQ-106, C010-REQ-409, C010-REQ-218, C010-REQ-110, C010-IF-004, C010-IF-006, C010-IF-010
- **Evidence:** Seven points, each with its quote:
  1. **Late blocker of an approved phase.** "a lint error or a blocker goes into a fix round" — `CAP-02/requirements.md:178`; "not asked; the conductor removes the cause" — `IF/gate-delta.md:72`. No text says that this fix starts with a revision of the approved phase, nor that P-01 hears of it before.
  2. **Unregistered review of an earlier phase.** Check 5 reads "a review file of the phase is not registered" — `IF/gate-delta.md:57`. If the critic stops before the registration of a review of the approved `10-spec`, G3 neither refuses nor names the file, though it may hold a blocker.
  3. **Name used again.** A file left behind "is written over by the next review of that phase" — `IF/review-file.md:27-28`. If it was a complete review, its findings are gone without a message.
  4. **Registered review changed before any commit holds it.** "restore a changed or missing one from git" — `IF/errors.md:19`. Before the gate commit of the phase git has no copy. The second way of C010-IF-003 §6 (both log files removed, reviews registered again) would work, but stands only under ERR-CLI-028.
  5. **Dispatch of a fix check.** Its file gets "the name that its pack gives" — `IF/agents-delta.md:35`, but no text gives a fix check a pack; C004-REQ-501 names fix round, alignment and re-review only. "A fix check (C010-REQ-217) is a review too" — `CAP-01/requirements.md:18`, so C004-REQ-502 would set a new review baseline, and a later re-review would miss what the last fix round changed. Its form also leaves out the section `## Verdict` that rule F2 wants in `00-ideation` — `IF/review-file.md:92-94`.
  6. **Commit left out on purpose.** It is made later "with the files that `gate approve` named" — `IF/record-commit.md:45`, but without `--commit` the command names none — `IF/sdd-cli-delta.md:84`.
  7. **Two effects not listed.** `sdd check` writes the trace before its stale check (`C4/50-interfaces/sdd-cli-delta.md:45`), while C010-REQ-218 wants a refusal "without changing a file" — `CAP-02/requirements.md:183`. And the test `tests/integration/gate/record.test.ts:14` gives `--note` to `gate record` on an approved phase, which C010-REQ-110 now refuses; `60-architecture/architecture.md` §9.3 does not list it.
- **Why it matters:** An implementer has to guess each of these, and a wrong guess in points 1 to 3 edits an approved phase or loses a finding.
- **Suggested fix:** One sentence or table cell at each place. For point 2 name the file in the line `Earlier phases`. For point 3 let the pack say that the file exists and that its findings have to be taken over. For point 5 say: a pack against the existing review baseline, and no new baseline.
- **Status:** resolved — all seven: (1) C010-IF-006 §3, the table of C010-REQ-217, C010-TS-221; (2) C010-REQ-208, C010-IF-006 §4, C010-TS-266; (3) C010-IF-004 §1 and §8, C010-TS-101, C010-TS-166; (4) C010-IF-003 §6, ERR-CLI-025, C010-TS-165; (5) C010-IF-012 §2, C010-IF-004 §3, C010-TS-260; (6) C010-IF-010 §5, C010-IF-001, C010-TS-450; (7) C010-IF-005 §1, C010-TS-256, `60-architecture/architecture.md` §9.3. What is left of points 1 and 4: CR-27

### CR-26 — A rejection in P-01's own words counts as no decision at the list
- **Severity:** major
- **Refs:** C010-REQ-217, C010-REQ-211, C010-REQ-109, C010-IF-006, C010-TS-240
- **Evidence:** The contract takes a given choice only: "Everything else, such as a question, a remark, a choice that he takes back or no answer, is no decision, also with ticks beside it: it is not logged as the answer, nothing is recorded" — `IF/gate-delta.md:169`; what it records from the list is "`--state waived`" only — `IF/gate-delta.md:172`. The requirement says the opposite: "P-01 can also reject a point in his own words; that is recorded as his rejection (C010-REQ-109)." — `CAP-02/requirements.md:168`, and "asks P-01 to accept or reject it, or to choose Revise or Stop" — `CAP-02/requirements.md:177`. The contract itself says of a blocker of an earlier phase that it "is waived or rejected with `sdd item set` on that phase, also from the list" — `IF/gate-delta.md:75`. The text scenario carries the strict form: "an answer that gives no choice, such as "What does CR-9 mean?" or "wait, I have to look at it", records nothing" — `CAP-02/acceptance.md:621`. No scenario has a rejection at the list.
- **Why it matters:** A finding of the critic can be wrong, and "CR-9 is wrong, that is how I want it" is an ordinary answer. The list gives no other form for it: a tick accepts the point, and the choices are go on, revise and stop.
  1. **His words alone.** By the contract his decision is dropped and the same list comes again.
  2. **His words beside `Go on`.** No text says what happens to them. The point counts as not accepted, so an open major goes into a fix round that changes the specification against his word.

  The case came with the fix of CR-24, whose suggestion did not name it.
- **Suggested fix:** One more row in C010-IF-006 §6: words of P-01 that accept or reject a named point are a decision on that point, alone or beside a choice. They are logged and recorded with `sdd item set --state rejected` (or `waived`) before any step follows; without a choice the list is then asked again without that point. Add the row to C010-TS-240 and correct the loop in `60-architecture/architecture.md` §8.5 ("anything else is answered and records nothing").
- **Status:** resolved — C010-IF-006 §6 has the row "Rejection in his own words": alone or beside a choice, logged, recorded as `rejected` before any step, no step for that finding, and a question back when his words are unclear; C010-TS-240 has the rule, and the loop in `60-architecture/architecture.md` §8.5 takes a rejection

### CR-27 — Three places where the repaired texts leave a case out or differ
- **Severity:** minor
- **Refs:** C010-REQ-217, C010-REQ-210, C010-REQ-106, C010-REQ-407, C010-IF-001, C010-IF-003, C010-IF-006, C010-IF-010, C010-TS-165, C010-TS-451
- **Evidence:** Three points, each with its quote:
  1. **Fixed blocker at the gate of a correction.** The table names "any fixed major at the gate of a correction" — `CAP-02/requirements.md:177`, but no fixed blocker. For it the contract says "not asked; the conductor removes the cause" — `IF/gate-delta.md:73`, which only the critic can do, and "In a correction no critic runs (C004-REQ-306)" — `CAP-02/requirements.md:168`. A blocker about two different values meets the correction criteria, so P-01's order to fix a late blocker can end here.
  2. **Way back for a review file after G1.** "When no commit holds it, as before the first gate commit of its phase, P-01 reads the changed file and takes the second way above" — `IF/state-log.md:138-139`. That way is headed "No commit holds them" — `IF/state-log.md:130`, and the state machine has the same guard, "no commit holds them" — `40-domain/state-machines.md:95`. After G1 a commit does hold the log, though not yet the review of `10-spec`. The scenario has only the case in which "no commit holds Review 1 or the state log" — `CAP-01/acceptance.md:352`.
  3. **When the commit verb prints `not committed`.** One contract: "A call that takes a file this way and is not given every file with an open edit" — `IF/record-commit.md:50`, so a call with a file of the phase folder. The other: "per further file of an approved phase that the call was not given although it has an open edit" — `IF/sdd-cli-delta.md:83-84`, so every call. C010-TS-451 covers the first only.
- **Why it matters:** In point 1 the conductor has no step, although two exist. In point 2 P-01 deletes a log whose entries up to G1 a commit still holds, and everything in it has to be recorded again with a new date. In point 3 a call with `change.md` and `approvals.json` alone, days after a missing gate commit, commits the approval without its text; by the first contract nothing says so.
- **Suggested fix:** Point 1: add the fixed blocker of a correction to the table, as a proposed waiver with the reason that no critic runs, or with the switch. Point 2: where a commit holds the log from before the registration, take the first way and register the file as it stands; the second way only without such a commit. Point 3: keep the wider form and add a case with `change.md` alone.
- **Status:** resolved — all three: (1) C010-IF-006 §3 and the table of C010-REQ-217 name the fixed blocker, C010-TS-260 has the rule; (2) C010-IF-003 §6, ERR-CLI-025 and `40-domain/state-machines.md` §3 restore the log from the last commit without the registration and remove it only where there is none, C010-TS-165 has the case; (3) C010-IF-010 §3 and C010-IF-001 both say "whatever files" the call was given, C010-TS-451 has `change.md` alone

### CR-28 — Git Bash changes more free texts than row 3 refuses, and the record of CHG-013 already shows it
- **Severity:** major
- **Refs:** C010-REQ-506, C010-GOAL-06, C010-NFR-301, C010-IF-011, C010-TS-519, C010-TS-522, C013-REQ-106, C013-NFR-002
- **Evidence:** Row 3 refuses a free text that "starts with `/` as read, in quotes or not, also behind `=`" — `CAP-05/requirements.md:94`. The case `"a=/etc"` is left to a test of the plan: "If Git Bash changes the second, a defect of this requirement decides on row 3." — `CAP-05/requirements.md:85`. The record of CHG-013 in the working tree answers that test: the typed word `a=/x` arrives as `a=X:/` — `S09/bash-5.2.26.json:409`. It shows the same for texts that nobody named: `@/x` arrives as `@X:/` (`:415`), `,/x` as `,X:/` (`:418`), `'(/x)'` as `(C:/Program Files/Git/x)` (`:426`), `$/x` as `$X:/` (`:397`), `-n/x` as `-nX:/` (`:410`). A blank does not stop it: `'/c/my repo/x'` arrives as `C:/my repo/x` (`:417`). Unchanged are `'a /x'` (`:427`), `HEAD:/x` (`:406`), `http://x/y` (`:420`) and `../x` (`:422`). CHG-013 does not take these texts up: for "a path is rewritten that row 7 of C013-REQ-106 allows" its plan says "records the fact; no defect (Q-pathform-01)" — `C13/20-plan/plan.md:54`.
- **Why it matters:**
  1. The goal is that "text given as an argument is refused when the shell could alter it" — `../00-ideation/ideation.md:62`. A note that begins with `(/etc/hosts …` or `@/components …` passes every check of both changes, and by the facts above it has to be expected that the state log gets a Windows path in its place. Whether these shapes change with a blank behind the path is not recorded yet.
  2. C010-NFR-301 (b) allows 0 altered texts. The first test text beside row 3, `"a=/etc"`, breaks it, so the implementer stops there, and G2 and G3 come again for a fact that is known today.
  3. "also behind `=`" can be read in two ways: the `=` of `--note=`, or one inside the text. The second is the case that the defect is to decide.
- **Suggested fix:** Write row 3 from the record while the revision is open. Either name the places: a `/` at the start of the text, or directly behind one of `=`, `@`, `,`, `(`, `$`, or behind `-` and one letter at the start. Or take the wider rule that needs no list: every `/` whose character before it is none of letter, digit, `.`, `:`, `/` and blank, plus the form `-n/…`. Have each shape tested once with a blank in the text. Add a refused row per shape to C010-TS-519 and the neighbours `src/a.ts`, `../x`, `http://x/y` and `HEAD:/x` as allowed ones. Say that the `=` is the one between option and text.
- **Status:** resolved — row 3 of C010-REQ-506 has the places a to c, under which every recorded change with a `/` falls; the `=` between option and text is named; the plan tests each place and neighbour with a text of several words; C010-TS-519 has ten refused and six allowed rows, C010-IF-011 §5 the form to show. What the places leave open: CR-34, CR-35

### CR-29 — The reason names the file form for texts that the sdd CLI then refuses
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-REQ-402, C010-IF-009, C010-IF-011, C010-AC-506.1, C010-TS-521, C010-US-503
- **Evidence:** "For a free text the file form is a way out that needs no quoting" — `CAP-05/requirements.md:85`. Two texts are excepted because "the sdd CLI refuses such a file too" — `CAP-05/requirements.md:96`: the empty one and one with U+0000. The CLI refuses two more: a file that "holds no visible character, holds more than one line for an option that takes one line" — `CAP-04/requirements.md:26`. One line take the title of `change new`, `--waive`, `--by`, `--usage`, `--propose`, `--propose-reason`, `--item`, `--decision` and `--at` — `IF/free-text.md:59-78`. Example in PowerShell: `sdd change new "a{LF}b"` holds row 13 of C013-REQ-103, so row 2 of C010-REQ-506 matches and the reason names `--title-file`; the file with these two lines ends in ERR-CLI-034, "more than one line". No scenario gives the guard a command in the file form; the form stands only in the legend, "here `--note-file <path>`" — `CAP-05/acceptance.md:368`.
- **Why it matters:** The agent writes a file and is refused a second time. The reason of C013-REQ-105, row 6, which this one replaces, would have named a spelling that passes the guard: `node <path>/sdd.mjs` in place of `sdd`. C010-US-503 wants the command corrected at the first try.
- **Suggested fix:** For a text with a line break in an option that takes one line, let the reason say that the text has to be one line, or leave it to step 6. Treat a text without a visible character like the empty one. Add a row to C010-TS-521 in which the refused command is given again with `--note-file` and is allowed, as C013-TS-118 does for the quoted spellings.
- **Status:** resolved — C010-REQ-506 names all texts that the sdd CLI refuses in a file too, C010-IF-011 §4 rule 5 leaves them to step 6, and C010-TS-521 has a row for each of the two new cases and one for the command given again with `--title-file`. The exception now takes one text out of row 3 as well: CR-33

### CR-30 — Two example rows cannot become corpus cases as the text demands
- **Severity:** minor
- **Refs:** C010-TS-521, C010-AC-506.1, C010-NFR-201, C010-IF-011, C013-IF-002, C013-NFR-001
- **Evidence:** "Every row becomes at least one case of the shell corpus (`tests/guards/bash-corpus.json`), with the callers of the row, and is replayed by the corpus replay suite" — `CAP-05/acceptance.md:21-22`.
  1. **The Linux row** — `CAP-05/acceptance.md:485` — needs a case limited to `posix`. The replay suite accepts none on REF-WIN: "no case of the present corpora is limited away from this platform" — `tests/replay/scenarios/suite.test.ts:188`. CHG-013 therefore keeps its Linux rows out of the corpus: "one limited to `posix` breaks C002-TS-631 and C002-TS-681" — `C13/20-plan/plan.md:505`.
  2. **The row with the title** — `sdd change new "Costs $5" --profile lite`, `CAP-05/acceptance.md:473` — carries the mark `form_only`, so the sdd MCP server runs it for real in the replay and creates a change. CHG-013 rules that out: "a marked case changes nothing in the fixture when its words are taken as read" — `C13/10-spec/spec.md:1078`.
- **Why it matters:** Built to the letter, the first breaks the replay suite, and the second leaves a change folder in the fixture for every case behind it.
- **Suggested fix:** Except the Linux row in the sentence: the test asks it with `windows: false`, as C013-TS-113 does. Give the row with the title the script `C:/p/scripts/sdd.mjs`, which does not exist, or an ending that stops with a usage error, and hold the other marked rows of C010-TS-519 to C010-TS-521 against the same rule.
- **Status:** resolved — the results of the guard cases except a row on Linux and give a marked case that would write a script that does not exist or a usage error (`CAP-05/acceptance.md:22-24`). The second way also fits the PowerShell rows that need `sdd` as first word

### CR-31 — What CHG-013 writes into `SAFETY.md` is no longer complete, and nothing follows it up
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-COMP-019, C013-REQ-107, C013-TS-127
- **Evidence:** CHG-013 states there: "Words that the shell would rewrite are refused in Bash and PowerShell unless they are quoted as the message says, and so is a path with a leading `/` where the guard judges a path, on Windows." — `C13/10-spec/spec.md:280`. Row 3 of C010-REQ-506 refuses a text "in quotes or not", at a place where the guard judges no path, and the message then names a file and no quotes. The list of requirements that CHG-010 limits has C013-REQ-101 and C013-REQ-105 only — `10-context/current-state.md:47-48` — and the list of scenarios lacks C013-TS-127. The component for the documents names "`plugins/architect/README.md`, `README.md`, `CHANGELOG.md`, `plugins/architect/commands/doctor.md`" — `60-architecture/architecture.md:245`. `SAFETY.md` is named nowhere in the specification.
- **Why it matters:** From the release on, the public description of the guard says that quotes are enough, and for a free text they are not.
- **Suggested fix:** Add C013-REQ-107 to the table of limited requirements and C013-TS-127 to the table of scenarios, and `SAFETY.md` to C010-COMP-019 with one sentence: for free text of an `sdd` command the message names the file form, and in Bash on Windows a text that Git Bash takes for a path is refused in quotes too. No new requirement is needed.
- **Status:** resolved — both rows stand in `10-context/current-state.md` (lines 49 and 67), and C010-COMP-019 has `SAFETY.md` with the sentence and realizes C010-REQ-506

### CR-32 — One expected result rests on an advice that CHG-013 has just recorded as wrong
- **Severity:** minor
- **Refs:** C010-TS-520, C010-REQ-506, C010-NFR-301, C013-REQ-103, C013-REQ-105
- **Evidence:** The row `| 4   | a --% b                 | advice 8  | --%      |` — `CAP-05/acceptance.md:432` — expects the reason of row 8 of C013-REQ-105, single quotes. During this review the session of CHG-013 opened two defects on that row — `C13/change.md:16-17`. D-002: "the quoted word '--%' is dropped and the words behind it are split […] no quotes keep the word". The record agrees: `'--%'` arrives as nothing when started with `node <path>` or from a `.cmd` file, in both PowerShell versions — `S09/windows-powershell-5.1.26100.9818.json:849`, `:851`, `S09/powershell-7.6.11.json:849`, `:851`. D-001: PowerShell 7 hands on `'~/repo'` in quotes as the home folder when `sdd` starts from its `.ps1` file — `S09/powershell-7.6.11.json:820`.
- **Why it matters:** By the approved text of CHG-013 the row is right. The decision on D-002 will most likely move `--%` to another row of C013-REQ-105 ("no spelling"), and the row is then wrong. Until both defects are decided, a note such as `'--%'` or `'~/repo'` in PowerShell also passes both changes and arrives changed. If CHG-013 makes these spellings forms, row 2 of C010-REQ-506 takes them over without an edit; if it only changes the advice, they stay a gap for C010-NFR-301 (b).
- **Suggested fix:** Take the decision on D-001 and D-002 into this revision before G2: the number of the advice in this row, and one refused row each for `'--%'` and `'~/repo'` in C010-TS-520 if they become forms. If the gate comes first, let `10-context/current-state.md` say that the row follows D-002.
- **Status:** resolved — the row expects "advice" without a number, which the legend ties to whatever D-002 makes of it (`CAP-05/acceptance.md:371-372`), and `10-context/current-state.md:69-70` names both defects. The case that they bring no form stands in "Revision 1, re-review", For G2

### CR-33 — A two-line text for a one-line option escapes row 3, so Git Bash can still change it
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-REQ-402, C010-NFR-301, C010-IF-009, C010-IF-011, C010-TS-521
- **Evidence:** "These texts match no row, because the sdd CLI refuses them in a file too (C010-REQ-402): […] and a text with a line break for an option that takes one line" — `CAP-05/requirements.md:104-105`. No row means row 3 too. What is left to step 6 is refused there only "where it refuses" — `IF/hooks-contract-delta.md:97`, and in Bash a line feed in quotes is no form: row 9 of C013-REQ-102 takes "a control character other than tab and line feed" — `C13/10-spec/spec.md:143`. The sdd CLI does not stop it either: "The argument form is recorded as the CLI gets it, as before." — `IF/free-text.md:18-19`; today it writes the title with its line break — `src/workspace/change.ts:80`.
- **Why it matters:** In Bash on Windows the command `sdd change new "/api answers{LF}with an error"` passes the whole guard, and the record gets a Windows path in the title. With one line the same text is refused by place a. The same holds for `--waive`, `--by`, `--usage`, `--item`, `--decision` and `--at`. That is against C010-NFR-301 (b), 0 altered texts among the allowed ones. It is minor because such a text is rare. The gap came with the fix of CR-29; before it only the empty text and one with U+0000 were excepted, and neither can be harmed by row 3.
- **Suggested fix:** Let the exception for a line break hold for rows 1 and 2 only. For row 3 the command stays refused; the reason may name the file form or say that the text has to be one line. Add this command as a refused row to C010-TS-521.
- **Status:** resolved — the exception for a line break holds "for rows 1 and 2 only", and "Row 3 refuses such a text all the same" (C010-REQ-506, below its tables); C010-IF-011 §4 rule 5 points there; C010-TS-521 has the command as a refused row with the form `/`

### CR-34 — "Letter", "digit" and "blank" are not fixed, and two ordinary texts depend on them
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-TS-519
- **Evidence:** Places a and b speak of "no letter, digit, `.`, `:` or `~`" and of "blank" — `CAP-05/requirements.md:98-99`. The file takes four terms from CHG-013, "form of C013-…", "form that joins a table", "typed" and "as read" — `CAP-05/requirements.md:12-13`, and these three words are not among them; the glossary has none of them. CHG-013 defines them for itself: "A letter or digit of every language, in every table of this spec" — `C13/10-spec/spec.md:1117`, and blank as "A space or a tab" — `:1123`.
- **Why it matters:** Two readings give two results:
  1. **A letter outside ASCII before the `/`,** as in `日本語/x`. With letters of every language it passes, with ASCII letters it is refused. The shell record has no such text. By general knowledge, not tested, Git Bash knows ASCII letters only here and may take the rest for a path.
  2. **A line break before the `/`,** as in a note whose second line starts with `/etc`. With "a space or a tab" place b refuses it, with "white space" it passes.

  No row of C010-TS-519 has either text, so the tests cannot decide.
- **Suggested fix:** Add the three words to the sentence at the top of the file. For place a and b ASCII letters and digits are the safe choice, unless the test of the plan shows that Git Bash leaves `日本語/x` alone. Add one row for each of the two texts to C010-TS-519.
- **Status:** resolved — rule a names its characters one by one, `A` to `Z`, `a` to `z` and `0` to `9`; "blank" has the meaning of CHG-013 (top of `CAP-05/requirements.md`); a line break ends a part; C010-TS-519 has the refused rows `"é/x is read"` and `"done{LF}/etc is read"`

### CR-35 — A `/` behind `:` always passes, but the record covers it only where no path stands before the `:`
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-NFR-301, C010-TS-519, C010-TS-522
- **Evidence:** Place b excepts the `:` — `CAP-05/requirements.md:99`. The facts behind it are `HEAD:/x`, `-L1,5:/x`, `x:/y:/z`, `x:/c/y` and `http://x/y`, all unchanged — `docs/spikes/S-09-shell-words.md:558-577`. In none of them a path stands before the `:`, the drive letter in `x:/y:/z` apart. The plan is to test "each neighbour that passes" — `CAP-05/requirements.md:85`, and the neighbours named are "`src/a.ts`, `../x`, `HEAD:/x`, `http://x/y` and `reads /etc`" — `CAP-05/requirements.md:102`.
- **Why it matters:** Two or more paths joined by `:` are a path list, as in `"src/bin:/usr/bin is set"` or `"../a:../b is set"`. By general knowledge, not tested here, Git Bash turns such a list into a Windows list with `;`. Both texts pass all three places. If it is so, a note on a search path reaches the record changed, and no planned test shows it.
- **Suggested fix:** Name both texts among those that the plan gives to Git Bash before the check is written. If one is changed, add a place d: a `:` directly before `/` or `.` in a text that holds a `/` before it. Or take place d now; it costs a file for a text such as `see src/a.ts and http://x/y`.
- **Status:** resolved — for the first text: rule b refuses a `:/` behind an earlier `/`, with the row `"src/a:/b is read"` in C010-TS-519. The second text, a `:` before a `.`, still passes: CR-36

### CR-36 — A `:` before a `.` still passes behind a path, and no planned test would show what Git Bash makes of it
- **Severity:** major
- **Refs:** C010-REQ-506, C010-NFR-301, C010-TS-519, C010-TS-522, C013-REQ-104
- **Evidence:** Rule b looks for one pair only: "it holds no `:/` behind an earlier `/`, a `://` excepted." — `CAP-05/requirements.md:100`. So `origin/main:.sdd/SDD.md is read` and `../a:../b is set` pass: the first character is allowed, and no `:/` stands in them. The second text is one of the two that CR-35 named; its fix covers the first one only. The tests of the plan are now a closed list: "the plan gives Git Bash each text that C010-TS-519 allows with a `/` in it before the check is written" — `CAP-05/requirements.md:85`, and C010-TS-522 takes the same texts — `CAP-05/acceptance.md:527`. No allowed row has a `:` before a `.` — `CAP-05/acceptance.md:425-434`. The shell record has no such text either. The twin rule is strict here: a relative path passes only if it "holds none of `=`, `,`, `;`, `:`, `'` and `"`" — `C13/10-spec/spec.md:222`.
- **Why it matters:** By general knowledge, not run or looked up here, Git Bash takes `origin/main:.gitignore` for a list of two paths and hands on `origin\main;.gitignore`; git users know the error that follows. A file of a branch, written as git writes it, is an ordinary text in the notes of this project, whose records lie in `.sdd/`. If it is changed, the record is damaged without a message, against C010-NFR-301 (b), 0 altered texts. The rule claims to name what passes, so a shape that nobody has tested should not pass. It is major because the revision was opened for exactly such shapes and neither the plan nor C010-TS-522 would find this one.
- **Suggested fix:** Widen rule b: no `:` directly before `/` or `.` behind an earlier `/`, a `://` excepted. Name the `.` in C010-IF-011 §5 too: the form is then the `:` with the character behind it, or keep the first `/` of the part. Add the refused row `"origin/main:.sdd/SDD.md is read"` to C010-TS-519. Add `"HEAD:.sdd/SDD.md is read"` as an allowed row, so that the plan tests the shape without a path before the `:`. Or have the first text tested once in the shell record now and decide by the result.
- **Status:** resolved — rule b refuses a `:` before `/` or `.` behind the first `/`; C010-IF-011 §5 gives the `:` with the character behind it as the form; C010-TS-519 has the refused row `"origin/main:.sdd/SDD.md is read"` with the form `:.`. The allowed row that the fix names too is missing: CR-40

### CR-37 — A `-` at the start of the text is forgotten behind the first `;` or line break
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-NFR-301, C010-TS-519
- **Evidence:** The text "is cut into parts behind each `=`, `,`, `;`, `'`, `"` and line break. A part that holds a `/` passes only if" its own first character is allowed — `CAP-05/requirements.md:96-99`. In `- tests pass; log: /var/log/x` the first part holds no `/`, and the second one begins with `l`, so the text passes. The same holds for `- tests pass{LF}log: /var/log/x`. That a `-` at the start changes how Git Bash reads the rest is recorded: `-n/x` is changed (B-407), `a/b` is not (B-420). That a `;` or a line break ends this effect is recorded nowhere: the record has `;` only in texts without a `/` (B-205, B-253, B-344, B-502, B-509) and no line break beside a `/`. No allowed row of C010-TS-519 begins with `-`.
- **Why it matters:** A note that begins as a list item is ordinary. By general knowledge, not run or looked up here, Git Bash looks for a path behind a `:` too when the word begins with `-`, and knows no new start at `;` or a line break; the note would then arrive with `C:/Program Files/Git/var/log/x`. It is minor because the text needs three things at once: the `-`, a `;` or a line break, and a `: /` behind it.
- **Suggested fix:** Add to the rule: no part with a `/` passes behind a part that starts with `-`. Add the refused rows `"- tests pass; log: /var/log/x"` and `"- see a/b"` to C010-TS-519; the second is an example of the requirement that has no row yet. Or have the first text tested in the shell record before the rule relies on it.
- **Status:** resolved — "A text whose first character other than a blank is `-` passes in no part that holds a `/`." (C010-REQ-506, below rule b); C010-TS-519 has the refused rows `"- see a/b"` with the form `a/` and `"- done; log: /var/x"` with the form `{SP}/`, both worked out again and right

### CR-38 — That only the first character of a part counts is tested for two of the five changed shapes
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-TS-519, C010-TS-522, C010-NFR-301
- **Evidence:** Rule a looks at "its first character other than a blank" — `CAP-05/requirements.md:99`, so `see (/x)`, `see $/x` and `see -n/x` pass, although Git Bash changes `(/x)`, `$/x` and `-n/x` when they stand alone (B-423, B-394, B-407). The record has one text of this kind, `a /x` (B-424). Among the allowed rows `"reads /etc"` repeats it, and `"mode=a/b; see (c/d) @/x"` — `CAP-05/acceptance.md:432` — adds `@/x`. Its `(c/d)` is not the changed shape: there a letter follows the bracket, not a `/`.
- **Why it matters:** The whole rule rests on this one assumption, and a path in brackets, as in `see the hosts file (/etc/hosts)`, is the most ordinary text that depends on it. The assumption is probably right. If it is not, C010-TS-522 passes all the same and the plan finds nothing.
- **Suggested fix:** Put the missing shapes into the row that is there: `'mode=a/b; see (/c/d) @/x $/x -n/x'`, in single quotes. No new row is needed.
- **Status:** resolved — the allowed row of C010-TS-519 reads `"mode=a/b; see (/c) @/x -n/x"`, so `(/x)`, `@/x` and `-n/x` behind a blank are tested. `$/x` is left: CR-40

### CR-39 — Both commits now need git 2.36, also in a repository in which no hook could run
- **Severity:** major
- **Refs:** C010-REQ-410, C010-REQ-411, C010-REQ-407, C010-IF-010, C010-TS-440, C010-TS-444, C010-DOD-012
- **Evidence:** "2.36 or later for the two commits, because of `git hook run` (C010-IF-010 §4)" — `10-context/scope.md:64`. "The CLI needs `git hook run`, which git has since version 2.36; a missing one counts as such a failure and never as a veto of the hook." — `IF/record-commit.md:93-94`, whether or not the repository has a `pre-commit` hook. C010-ADR-003, item 4, looks for the command at the start of every attempt. C010-TS-440 then refuses the approval with a commit — `CAP-04/acceptance.md:732`. Today's gate commit runs `git add` and `git commit` — `src/gate/commit.ts:36`, `:38` — and needs no such version. No questions log of the change holds a question on it.
- **Why it matters:** Gate commits exist today, and the update takes them away from everyone with an older git, though most repositories have no `pre-commit` hook and nothing would have to run there. By general knowledge, not looked up, Ubuntu 22.04 ships git 2.34 and Debian 11 git 2.30. These users get ERR-CLI-018 at their first gate after the update and no record commits at all. A minimum version of a dependency is a material decision; P-01 would meet it for the first time in the release notes.
- **Suggested fix:** Ask for the command only where the repository has a `pre-commit` hook that can run, and leave the step out where it has none. With such a hook and an old git refuse as written. Then say in section 5 of the scope, in C010-IF-010 §4 and in C010-DOD-012 "git 2.36 or later where a `pre-commit` hook exists", give the two new stand-in rows such a hook, and add one row without a hook in which the commit is made. C010-T-022 and C010-T-024 build it. If the text stays as it is, P-01 has to decide it before G2.
- **Status:** resolved — C010-IF-010 §4, "Hook and version of git", leaves the step out where no hook can run and does not ask for the command; scope and C010-DOD-012 say the same; C010-TS-440 and C010-TS-444 have the hook in their row, and C010-TS-445 has the commit that is made without one. How the builder finds the hook is a matter of the ADR: CR-11 of the report on the plan

### CR-40 — The plan gives Git Bash no text with a `:` before a `.` although the rule lets one pass
- **Severity:** minor
- **Refs:** C010-REQ-506, C010-TS-519, C010-TS-522, C010-NFR-301
- **Evidence:** Rule b refuses such a `:` only "behind its first `/`" — `CAP-05/requirements.md:100`. In `HEAD:.sdd/SDD.md is read` the `:` stands before the first `/`, so the text passes. Git Bash gets "each text that C010-TS-519 allows with a `/` in it" — `CAP-05/requirements.md:85`, and none of the allowed rows has a `:` before a `.` — `CAP-05/acceptance.md:428-438`. The shell record has `HEAD:/x` and `HEAD:src/a.ts` (B-403, B-405) and no such text. The fix of CR-36 named this row. Of the shapes of CR-38, `$/x` behind a blank stands in no allowed row either (`:435`).
- **Why it matters:** A file of a commit, written as git writes it, is an ordinary text in a project whose records lie in `.sdd/`. If Git Bash changes it, a record is damaged, and neither C010-T-002 nor C010-TS-522 finds it.
- **Suggested fix:** One allowed row in C010-TS-519: `'HEAD:.sdd/SDD.md is read, see $/x'`, in single quotes. C010-T-002 and C010-TS-522 then take it by themselves.
- **Status:** resolved — the row stands in C010-TS-519 (`CAP-05/acceptance.md:437`), in single quotes, and "allowed" follows from the rules

### CR-41 — A missing `git hook run` stops the commit before the approval in one place and after it in another
- **Severity:** minor
- **Refs:** C010-REQ-411, C010-REQ-407, C010-IF-010, C010-TS-440, C010-TS-230
- **Evidence:** C010-IF-010 §4 has a closed list of what is checked first: "**Git can make no commit:** no git work tree; no committer identity; a detached HEAD, […]; a merge, rebase or cherry-pick in progress. This is checked before step 1." — `IF/record-commit.md:96-97`. The missing command stands in the paragraph above it, among "Other git failures", which end the call where they happen, so at step 3, after the approval. §5 puts `git: <detail>` under "git can make no commit (§4)", before the approval — `:123`, and C010-TS-440 wants it there — `CAP-04/acceptance.md:732`. C010-REQ-411 points to the list of C010-REQ-407 — `CAP-04/requirements.md:125`, which has no such cause (`:72`). `gate show` "names the same causes" — `IF/record-commit.md:119`; C010-TS-230 has no row for it.
- **Why it matters:** An implementer who builds §4 as it stands fails C010-TS-440. One who follows the scenario cannot tell whether `gate show` has to name it too, and P-01 would be asked at a gate whose commit is known to fail.
- **Suggested fix:** Add "a git that lacks a command that the CLI needs" to the list in §4 and to that of C010-REQ-407, and a row to C010-TS-230. With the fix of CR-39 it reads "for a repository with a `pre-commit` hook".
- **Status:** resolved — the case stands in the list of §4 that is checked before step 1 and in that of C010-REQ-407, the paragraph on other git failures no longer has it, and C010-TS-230 has its row as a cause that stops only the commit

### CR-42 — WARN-CLI-006 asks for a repair that its reader cannot make, and no text says who makes it
- **Severity:** minor
- **Refs:** C010-REQ-409, C010-REQ-407, C010-REQ-410, C010-IF-010, C010-IF-012, C010-TS-433, C010-TS-441
- **Evidence:** "Run `git restore --staged -- <paths>` before the next commit" — `IF/errors.md:37`, in a call that ends with exit code 0 — `IF/sdd-cli-delta.md:72`. The call comes from the conductor, whose bash guard takes the read verbs of git only (C010-IF-011 §1). The duty to tell P-01 covers a refusal: "When the verb refuses, the conductor tells P-01 the file and the cause." — `CAP-04/requirements.md:106`, and so does C010-TS-433 — `CAP-04/acceptance.md:595`. C010-IF-012 says nothing on it.
- **Why it matters:** Until somebody repairs the index, it holds the old text of the record. The next plain `git commit` of the implementer takes the record back without a message, which is the case that C010-NFR-202 exists for, and the next record commit on that file refuses for staged content. The one who could run the command does not see the warning.
- **Suggested fix:** One sentence in the Rationale of C010-REQ-409 and in C010-IF-012 §2: on this warning the conductor gives P-01 the files and the command at once, and says that nobody may commit before. One more line in C010-TS-433. C010-T-028 writes the text.
- **Status:** resolved — the duty stands in C010-REQ-409, in step 6 of C010-IF-010 §4 (in place of C010-IF-012, which is enough) and as a line of C010-TS-433, for both kinds of commit

### CR-43 — C010-AS-04 says that a wrong assumption would change no requirement; it would change C010-REQ-402
- **Severity:** minor
- **Refs:** C010-AS-04, C010-REQ-401, C010-REQ-402, C010-IF-009
- **Evidence:** "Ideation §10 asked for it before G3; C010-IF-009 §2 already says how the CLI reads each form, so a wrong assumption would change the reader and no requirement" — `10-context/scope.md:47`. C010-REQ-402 refuses a text file that "is neither UTF-8 nor UTF-16 with a byte order mark" — `CAP-04/requirements.md:26`. The plan sees it as the requirement does: "Open a defect per contradiction: a file form that C010-IF-009 §2 does not read (C010-REQ-401)" — `../20-plan/50-tasks/T-002-host-shell-and-gh-facts.md:45`. The ideation that P-01 approved: "not tested yet, to be tested before G3" — `../00-ideation/ideation.md:147`.
- **Why it matters:** If a host writes another encoding, the requirement and the contract change, and G2 and G3 come again. The sentence tells P-01 the opposite, as the reason for moving a test that he had approved for an earlier date.
- **Suggested fix:** Run step 1 of C010-T-002 before G3. It changes only `docs/` and waits for no other change. Or write what would follow, and tell P-01 at G2 that the test moves behind G3.
- **Status:** resolved — the assumption now says that the test moves behind the gate and that another encoding "would be a defect of C010-REQ-402, with G2 and G3 again". That P-01 hears it stands in "Revision 3, re-review", For G2

### CR-44 — Two places still hold the figures from before the correction
- **Severity:** minor
- **Refs:** C010-TS-102, C010-TS-103, C010-DOD-007, C010-NFR-202, C010-DOD-009, C010-TS-441
- **Evidence:**
  1. The test kinds of C010-CAP-01 give every eval the "session cap of C004-NFR-104" — `CAP-01/acceptance.md:21`. That NFR gives 1.50 USD to the eval pair of CHG-004 only and 0.50 USD to every other session — `C4/30-nfr/nfr.md`, its Threshold. C010-DOD-007 now gives C010-TS-102 and C010-TS-103, which stand in this very file, 1.50 USD.
  2. The Method of C010-NFR-202 lists eleven cases, the last "a commit hook that stages another file" — `30-nfr/nfr.md:44`. C010-TS-441 has twelve, with the held lock and the index that cannot be replaced as new ones, and counts two of the eleven as one. C010-DOD-009 measures "over every case of its method".
- **Why it matters:** Whoever takes the cap from the test kinds writes the critic cases with 0.50 USD, and the sessions end without a result, as before. A measurement by the Method leaves out the two cases that this revision adds.
- **Suggested fix:** "session cap of C010-DOD-007" in the test kinds of C010-CAP-01. In the Method of C010-NFR-202 add the two cases.
- **Status:** resolved — `CAP-01/acceptance.md:21` names C010-DOD-007, and the Method of C010-NFR-202 has both cases, so that it covers the twelve of C010-TS-441

### CR-45 — On a scheduling host the reason of a revision request is recorded as the conductor's reason, and CR-13 comes back
- **Severity:** major
- **Refs:** C010-REQ-214, C010-TS-616, C010-TS-268, C010-IF-009, C010-US-206
- **Evidence:** The statement: "with P-01's complete answer unchanged as P-01's words and text of its own only as the conductor's reason" — `CAP-02/requirements.md:139`. The revised Rationale: "passes it as `--note` of `sdd change revise` with that ID as `--source`, while `--reason` keeps the reason that the request gave and the question showed, the conductor's reason" — `CAP-02/requirements.md:140`; the same in the contract, "`--reason` keeps the reason that the question showed" — `IF/free-text.md:88-89`, and in two rows of the text scenario, ""--reason" of "sdd change revise" keeps the reason that the request gave and the question showed" — `CAP-02/acceptance.md:806`, `:808`. The question shows "the reason as the request gave it", and the record takes "the reason that the question showed, verbatim" — `C20/:1362`, `:1365-1366` (C020-IF-006 §4 points 2 and 3). The request is "`/architect:revise` or the same request in words", and "P-01's own `/architect:revise` is confirmed too" — `C20/:1357-1359`. Only the host that keeps the text form keeps the old rule: "the conductor's reason holds only text of the conductor, and never P-01's sentence" — `CAP-02/acceptance.md:793`.
- **Why it matters:** On Claude Code and in the Copilot package every revision outside a gate now takes this way. When P-01 types `/architect:revise 10-spec` with his reason, the Gate log row and the decision entry show his sentence under "Conductor's reason", which is the fault of CR-13: "their rows would read "Conductor's reason" over P-01's own sentence". When the request was injected, its words stand as the conductor's. Either way the label is wrong, against C010-GOAL-04 (who decided what). The statement and its Rationale now ask for two different texts, and C010-T-028 will follow the Rationale, since C010-TS-616 checks that one.
- **Suggested fix:** Keep the statement. On a scheduling host let `--reason` hold the conductor's own words on the request, for example "revision requested outside a gate, confirmed by P-01 in Q-…", while the words of the request stay in the logged question that `--source` names. Correct the Rationale, the sentence in `IF/free-text.md` and the second and fourth rows of C010-TS-616, and add to C010-TS-616 that the text of the request is not passed as `--reason`. If P-01 wants the words of the request in the Gate log, that needs a third label in the row and the entry, which is his decision.
- **Status:** resolved — the Rationale of C010-REQ-214, "One meaning per name" (`IF/free-text.md:85-90`), C010-US-206 and C010-TS-616 give P-01's answer to `--note` with its question as `--source` and the conductor's own wording to `--reason`, never the text of the request, which stays in the logged question; C010-TS-616 has a step for the answer and one for the text of the request, and C010-TS-617 shows the record

### CR-46 — "What counts as an answer" leaves out a choice typed on the host that keeps the text form
- **Severity:** minor
- **Refs:** C010-REQ-211, C010-REQ-217, C010-IF-006, C010-TS-240
- **Evidence:** "one given choice, given where the wiring section of the host lets an answer count (C020-IF-006 §2): exactly one of the three, through the question tool, or numbers alone in plain text where the host keeps the text form" — `IF/gate-delta.md:178`. The row above says that on that host "P-01 gives the numbers of the entries that he accepts, one of the choices, or both" — `IF/gate-delta.md:177`. CHG-020 keeps a typed decision there: "the OpenCode gate-protocol at the final commit says that a gate decision counts through the "question" tool or as the next message after the text form" — `C20/:805` (C020-TS-132).
- **Why it matters:** Read as written, a typed `Revise`, `Stop` or `3, Go on` on OpenCode is no decision: the conductor asks the same list again, and P-01 reaches Revise and Stop there only through the question tool. Read with the row above, it counts. The conductor text of the OpenCode package has to pick one, and no row of C010-TS-240 decides it.
- **Suggested fix:** "exactly one of the three, through the question tool or, where the host keeps the text form, also typed; or numbers alone in plain text there". Add to the OpenCode row of C010-TS-240 that a typed choice counts there.
- **Status:** resolved — "What counts as an answer" takes a choice typed as the next message where the host keeps the text form, alone or with numbers (`IF/gate-delta.md:178`); C010-REQ-211, the glossary row "Acceptance list", C010-US-205 and the OpenCode row of C010-TS-240 say the same

### CR-47 — The entry of the walk holds the gate question back also where no approval covers it, and ERR-CLI-018 still offers the approval without `--commit`
- **Severity:** minor
- **Refs:** C010-REQ-411, C010-REQ-207, C010-IF-006, C010-IF-010, C010-TS-221, C010-TS-620
- **Evidence:** For the entry of the walk: "not asked. No agent may move or write such a name (C018-REQ-106), and an approval before would cover the files of an entry in the folder of the phase, which moving them out would then change." — `IF/gate-delta.md:80`; the same in C010-REQ-411, the entry "keeps the gate question back, as the changed phase does" — `CAP-04/requirements.md:125`. The walk reads the whole change folder, and C010-TS-620 refuses "a file "HEAD" at the root of change 002", which "is no file that the gate commit takes and is refused all the same" — `CAP-04/acceptance.md:798`, `:802-803`. The fix of the code, revised in this revision: "Remove the cause and run the command again, or approve without `--commit`" — `IF/errors.md:55`. The hash counts "Every file of the phase folder and its subfolders" — `IF/approval-record.md:30`.
- **Why it matters:**
  1. An entry at the change root, in `reviews/` or in the folder of a phase that is not approved is covered by no approval, yet the conductor holds the gate question until P-01 moves it; for the other causes that stop only the commit the choice stays his (C010-IF-006 §3).
  2. P-01, or the implementer, who reads the refusal in a terminal is offered the approval without `--commit` also for a file `HEAD` in the folder of the phase. He approves, moves the file out as row 19 tells him, and the phase is stale: the case that the reason above wants to avoid.
- **Suggested fix:** Limit "not asked" to an entry, or a folder that cannot be read, inside a folder that the approval covers, and mark the others as causes that stop only the gate commit; or keep the rule for every entry and give that reason in the row. Let the fix name the move first, for example "Move a named entry out of the change folder, or remove the cause, and run the command again; …".
- **Status:** resolved — the rule holds for every entry, with its reason in the row of the walk (`IF/gate-delta.md:80`) and in C010-REQ-411; the glossary row "Cause that stops only the gate commit" excludes the entry; the Fix of ERR-CLI-018 names the move first and offers the approval without `--commit` only for the other reasons (`IF/errors.md:55`); C010-TS-221 has the row of a file `HEAD` at the change root

### CR-48 — The row of `decision add` does not name `--reason`, which C010-REQ-117 and its scenarios use
- **Severity:** minor
- **Refs:** C010-REQ-117, C010-REQ-107, C010-REQ-110, C010-IF-001, C010-TS-609, C010-TS-611, C010-TS-613
- **Evidence:** The synopsis: "sdd decision add <NNN> --by P-01|conductor [--decision <line>] [--ref <ID>] [--reason <text>] [--note <text>] [--source <place>]…" — `IF/sdd-cli-delta.md:25`. The row: "exactly one of `--decision` (one sentence) and `--ref` (the ID of a DEC or ADR file that the workspace defines); `--by`; for P-01 `--note` and one `--source <Q-id>`; for the conductor at least one `--source`" — `IF/sdd-cli-delta.md:46`. C010-IF-009 §4 marks "| `decision add` | `--note`, `--reason` | many | state log | yes |" — `IF/free-text.md:77`, and three rows of C010-TS-609 and C010-TS-611 give `--reason` to `decision add --by conductor` — `CAP-01/acceptance.md:927`, `:928`, `:960`.
- **Why it matters:** The implementer cannot tell whether `--reason` is required for the conductor or optional, and whether it is refused for P-01, as `--note` is for another author in `item set`. The rows of C010-TS-609 to C010-TS-612 pass by the text check alone; C010-TS-613 has no call of `decision add` with plain text of the conductor, so a wrong choice shows in no scenario.
- **Suggested fix:** Name `--reason` in the row, for the conductor (required or optional) and for P-01 (allowed or refused). Add a row with plain words of the conductor for `decision add` to C010-TS-613.
- **Status:** resolved — the row gives `--reason` as "the conductor's reason beside the decision, optional for either author" (`IF/sdd-cli-delta.md:46`), and C010-TS-613 has the row "plain words of the conductor in a decision"

### CR-49 — After both archives two living requirements state the clock verb, and no text says what happens then
- **Severity:** minor
- **Refs:** C010-REQ-405, C010-US-403, C010-AC-405.1, C010-CON-01
- **Evidence:** "**Delta:** ADDED (built by CHG-020: C020-REQ-104 states it word for word)" — `CAP-04/requirements.md:51`; "the statement stays word for word that of C020-REQ-104, so that the two living entries say the same" — `CAP-04/requirements.md:54`. C020-REQ-104 is "**Delta:** ADDED" as well — `C20/:205`. The change has a place for such links that a Delta cannot hold yet: "Requirements of CHG-004 and CHG-013 that CHG-010 limits without a Delta. […] the limit stands here and is carried into the living text at the archive of CHG-010" — `10-context/current-state.md:55-56`.
- **Why it matters:** Each archive adds its entry, so the living specification holds one behaviour twice under two IDs, against "one fact lives in one place". The next change of the clock verb has to find and modify both, and nothing in the living text points from one to the other.
- **Suggested fix:** Name the pair in `10-context/current-state.md` beside the limits without a Delta, with the step for the archive of CHG-010: once CHG-020 is archived, the Delta of C010-REQ-405 becomes `MODIFIED C020-REQ-104` with the same statement, so that one living entry is left (C001-REQ-915) and C010-US-403 and C010-AC-405.1 keep their links. Or give C010-REQ-405 an Open item that says the same.
- **Status:** resolved — the Open items of C010-REQ-405 give the step before `sdd archive` and the case of the other order (`CAP-04/requirements.md:58`); C010-T-065 builds it, and its second branch is CR-16 of the report on the plan

### CR-50 — The step of C018-TS-121 is given up for a scenario that checks only part of the text, and two sentences say more than holds
- **Severity:** minor
- **Refs:** C010-REQ-505, C010-REQ-501, C010-REQ-502, C010-TS-518, C010-TS-621, C010-IF-011
- **Evidence:**
  1. "from then on that text is the one of C010-IF-011 §5 for the caller, which C010-TS-518 checks. This statement supersedes that step" — `CAP-05/requirements.md:76`. C010-TS-518 checks only that the list "holds the git forms and probes of C010-REQ-501 that this caller gets, and <gh>" — `CAP-05/acceptance.md:353`; no step looks at the parts that D-002 is about (`not install or serena-launch`, the agent folders). The statement of C010-REQ-505 says nothing on the list, and `10-context/current-state.md:85` gives the step to "C010-REQ-501, C010-REQ-502; C010-TS-518".
  2. Below C010-TS-621: "Without the row of CHG-018 the first five commands would get one of them, as in C010-TS-517 (`v2`, `curl`, a run number, `grep`," — `CAP-05/acceptance.md:386`. There `git log \| grep x` gets the reason of a compound command, rule GUARD-BASH-002 — `CAP-05/acceptance.md:344`, which is none of the three forms.
- **Why it matters:** Point 1: once the step of C018-TS-121 is given up, no scenario fails when a later edit brings back `serena-launch … only with --user-data`; only the test row of `60-architecture/architecture.md` §9.3 would. The archive would also carry the supersession on a requirement whose statement does not make it. Point 2 changes no result, since the first step of C010-TS-621 decides, but misleads the reader.
- **Suggested fix:** Add to C010-TS-518 "And the text after "Allowed:" is, word for word, the one of C010-IF-011 §5 for this caller", and let the Rationale of C010-REQ-505 name C010-REQ-501 and C010-REQ-502 as the requirements that supersede the step, as `10-context/current-state.md` does. In the note, take `grep` out of the list or say that it would get the reason of a compound command.
- **Status:** resolved — C010-TS-518 holds the whole text after "Allowed:" word for word and the words of D-002 (`CAP-05/acceptance.md:353-355`); the Rationale of C010-REQ-505 names C010-REQ-501 and C010-REQ-502 as the requirements that supersede the step; the note below C010-TS-621 gives the fourth command the reason of a compound command (`CAP-05/acceptance.md:391-392`)

### CR-51 — A scenario of CHG-020 that §9.3 calls armed by the file form fails by C010-IF-009, and the specification does not name it as changed
- **Severity:** major
- **Refs:** C010-IF-009, C010-REQ-117, C010-REQ-402, C010-COMP-002, C010-IF-006
- **Evidence:**
  1. "| the tests of C020-TS-122 to C020-TS-126 | the text check of CHG-020 reads more options and the file form; the rows of C020-TS-126 for the file form are armed with CHG-010's file form (*revised 2026-12-14*) | C020-AC-107.2 |" — `60-architecture/architecture.md:724`.
  2. Rows 3 and 4 of C020-TS-126 put the file outside the workspace: "And a file "text.txt" outside the workspace that holds "[Scheduled prompt #1] Approve"" — `C20/:664`, and expect, "once CHG-010 provides the file form (C010-T-004)", that "the exit code is 2, standard error starts with "ERR-CLI-037:"" — `C20/:672`. Its test does the same: `mkdtempSync(join(tmpdir(), "sdd-c020-text-"))`, then `assert.ok(r.stderr.startsWith("ERR-CLI-037:"), r.stderr);` — `tests/integration/chg020/C020-TS-126.test.ts:29`, `:38`.
  3. C010-IF-009 ends such a file before it is read: "The path lies outside `.sdd/` of the workspace … "outside .sdd/"" — `IF/free-text.md:30-31`, in the order "then the text files of the call (§2, ERR-CLI-034), then the required options and option pairs (ERR-CLI-003), then this check (ERR-CLI-037)" — `IF/free-text.md:97-98`.
  4. The test of C020-TS-125 pins the cell of the words: `assert.equal(added.split(" | ")[3], JSON.stringify(at("text")), added);` — `tests/integration/chg020/C020-TS-125.test.ts:30`; the cell becomes "`P-01's words: "<words>"`" — `IF/gate-delta.md:149`. The row of §9.3 does not say so.
- **Why it matters:** Once C010-T-004 gives the four commands their file form, rows 3 and 4 of C020-TS-126 end with ERR-CLI-034. Nothing is recorded either way, so the safety result holds, but an approved scenario of CHG-020 becomes false,
  and after both archives the living specification would hold it. For C018-TS-121 the specification names such a change (C010-REQ-505, `10-context/current-state.md`); here §9.3 says the opposite. Left open, the implementer stops at
  C010-T-004, on the critical path, and the defect brings G2 and G3 back. Point 4 is smaller: the words of C020-TS-125, "whose note is", still hold with the label, but its test does not, and §9.3 is where the plan looks.
- **Suggested fix:** Either (a) P-01 orders a correction of C020-TS-126 in CHG-020 while `C020-T-006` is open: the file of rows 3 and 4 below `.sdd/` of the workspace, for example `.sdd/_texts/text.txt`, which changes no result of
  CHG-020; or (b) name rows 3 and 4 of C020-TS-126 in `10-context/current-state.md` beside C018-TS-121, with the file below `.sdd/_texts/` and ERR-CLI-034 "outside .sdd/" for a file outside. In both cases let the row of §9.3 name
  what changes in the two tests: the place of the file in C020-TS-126 and the label of the cell in C020-TS-125.
- **Status:** open

## Points of the brief (first critique)
| Point | Result |
|---|---|
| Files whose name begins with `state-log.` | CR-7: the contract is wider than the requirement; to be narrowed |
| Size, 58 of 60 | the count is right, its basis is CR-17 |
| Design larger than needed | Mostly proportionate: the chain, the head and the lock follow from C010-REQ-111 and C010-REQ-112, the own commit builder from C010-NFR-202. Doubled: two ways to record a waiver (CR-21) and a staging rule that the new builder makes needless (CR-16). Merging the logs of two branches is the one part that only C010-OA-001 asks for |
| Two sessions in one tree | the commit verb holds (C010-TS-418, C010-TS-425, C010-TS-441); the gate commit does not yet (CR-5, CR-16) |
| Day of the update | The choice of the hash rule leaves the six approvals valid. The new duties then end them (CR-2); old reports: CR-6, CR-10 |
| Duties of the conductor, speed of the gate | CR-3, CR-4, CR-13, CR-21 |
| Answers of P-01 that work against each other | Q-majors-01 and Q-fixedmajors-01 with Q-cap-01 of CHG-004 (CR-3); Q-approval-01 with Q-records-01 (CR-2, CR-9) |

## Rubric
Results after the fix check of CR-45 to CR-50. "Was" names resolved findings; rows outside the sets of the re-reviews and of the revisions keep their earlier result.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass: P-01, P-02, P-05 |
| stories | S2 Value or outcome stated | pass: each names its goal |
| stories | S3 INVEST | pass |
| stories | S4 At least one requirement | pass: lint TR-01; C010-REQ-117 stands in C010-US-102 and C010-US-206 |
| stories | S5 Out of scope stated | pass: C010-US-503 now leaves the reason for a rewritten word to CHG-013 |
| stories | S6 Traces to the ideation | pass: C010-REQ-117 traces to C010-GOAL-04 through its two stories |
| requirements | R1 Singular outcome | pass; was CR-17. C010-REQ-117 and the revised C010-REQ-411 have one outcome each |
| requirements | R2 Testable | pass: duties of agents have an eval or a text scenario |
| requirements | R3 Unambiguous | pass; was CR-18, CR-20, CR-24, CR-28, CR-34, CR-41, CR-46. The rule of row 3 and the form in C010-IF-011 §5 have one reading each |
| requirements | R4 EARS pattern | pass |
| requirements | R5 Implementation-free | pass: names and forms stand in the interfaces |
| requirements | R6 Complete | pass; was CR-3, CR-5, CR-6, CR-8, CR-13, CR-18, CR-23, CR-25, CR-27, CR-28, CR-35, CR-36, CR-37, CR-42, CR-48 |
| requirements | R7 Consistent | CR-51; was CR-1, CR-2, CR-4, CR-7, CR-9 to CR-12, CR-14 to CR-16, CR-22, CR-26, CR-29, CR-33, CR-41, CR-43, CR-45, CR-47. C010-REQ-505, C010-REQ-411 and C010-REQ-410 agree with C018-REQ-101 to C018-REQ-107 and the refusal texts of CHG-018 |
| requirements | R8 Feasible | pass; was CR-39, CR-40. Text encodings, shell rows and the `gh` alias have a test before they are relied on |
| requirements | R9 Necessary | pass; was CR-21. C010-REQ-117 rests on Q-textcheck-01 |
| requirements | R10 Measurable values carry units | pass |
| requirements | R11 Delta and evidence | pass; was CR-19, CR-49. The new evidence of C010-REQ-208, C010-REQ-410, C010-REQ-411 and C010-REQ-505 points to the right living entries |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 Category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold | pass: C010-NFR-201 and C010-NFR-301 name what the corpus of CHG-013 already counts |
| NFRs | N4 Feasible method and environment | pass; was CR-30, CR-44. The corpus has the case of CR-1 |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Criterion and scenario for every requirement | pass: lint TR-02, TR-03; C010-AC-117.1 has six scenarios |
| acceptance | A2 Observable and concrete | pass; was CR-32, CR-50. The rows of C010-TS-609 to C010-TS-621 were worked out again, none is wrong |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | pass; was CR-1, CR-7, CR-10, CR-12, CR-15, CR-18, CR-22, CR-23, CR-24, CR-26, CR-28, CR-29, CR-33 to CR-38, CR-40, CR-41. C010-TS-612 and C010-TS-620 hold the refusals in their order |
| acceptance | A5 `n/a` cells justified | pass: the coverage cells of C010-REQ-117, C010-REQ-410 and C010-REQ-411 name the new rows |
| domain, interfaces, architecture | D1 Entities with owner and invariants | pass: the change questions log has an owner, its invariants are stated as none |
| domain, interfaces, architecture | D2 Lifecycles complete | pass; was CR-10, CR-27. The schema was read again against the tables and agrees |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass; was CR-1, CR-7, CR-22, CR-25, CR-27, CR-41, CR-42, CR-46, CR-48. ERR-CLI-018 and ERR-CLI-037 name their reasons in the order of C010-IF-010 §5 and C010-IF-009 §4 |
| domain, interfaces, architecture | D4 Components with ID and requirements | pass; was CR-31 |
| domain, interfaces, architecture | D5 Decisions recorded | pass; was CR-39. The minimum version of git is left for repositories with a `pre-commit` hook, and P-01 hears it at G2; the choices of the architect (chain with head, own index) stand in the ADRs of the plan; the extension of the text check is Q-textcheck-01 |
| DoD and index | O1 Every requirement and NFR covered | pass: lint TR-05; C010-DOD-001 covers C010-REQ-117 |
| DoD and index | O2 Evidence types fit | pass |
| DoD and index | O3 Global items referenced | pass: DOD-G-04 names the row of ERR-CLI-037 and the column "Mark" |
| DoD and index | X1 Index is navigation only | pass |

## Why no further findings
**Fix check of CR-45 to CR-50,** which has one new finding:

- **Stories.** C010-US-205 and C010-US-206 changed in their notes only. Persona, value, requirements and the trace to the ideation stand, and the new sentences say what C010-REQ-211 and C010-REQ-214 say.
- **Requirements.** The fixes changed Rationales and an Open item (C010-REQ-214, C010-REQ-211, C010-REQ-411, C010-REQ-505, C010-REQ-405); no statement gained an outcome, so R1, R2, R4, R10 and R12 stand. The new sentences were
  read against C020-IF-006 §4, C018-REQ-106 and C018-REQ-107 and contradict none of them. The Open item of C010-REQ-405 uses the correction path of C004-REQ-301 for an edit that adds no ID and changes no behaviour, which fits its criteria.
- **NFRs.** No NFR was touched.
- **Acceptance.** Each new or changed row (the ninth of C010-TS-221, the OpenCode row of C010-TS-240, the steps of C010-TS-518 and C010-TS-616, the sixth row of C010-TS-613, the note below C010-TS-621) states one observable result,
  and each was worked out against the text that it reads or the command that it runs.
- **Domain, interfaces, architecture.** The glossary rows "Acceptance list" and "Cause that stops only the gate commit", `IF/free-text.md` §4, `IF/gate-delta.md` §3 and §6, `IF/errors.md` and `IF/sdd-cli-delta.md` say the same as
  the requirements. The one gap is the row of §9.3 and the scenario of CHG-020 behind it (CR-51).
- **DoD and index.** No item changed; C010-DOD-001 and C010-DOD-002 cover the changed rows by capability.

**Re-review of the revision of 2026-12-14,** which has six findings. What it checked without a finding stands in its own section, "Checked without a finding".

**Re-review of revision 3,** which has no new finding:

- **Stories.** C010-US-404, C010-US-405 and C010-US-504 were not edited, and none of them speaks of a git version, a warning or a text with a `:`.
- **Requirements.** Only the Rationales of C010-REQ-407 and C010-REQ-409 changed. The list of states in which git can make no commit is now the same in C010-REQ-407, in C010-IF-010 §4 and §5 and in the scenarios, and C010-REQ-411 points to it.
- **NFRs.** The thirteen cases of the Method of C010-NFR-202 were held one by one against the rows of C010-TS-441; staged and unstaged code count as two there, edited prose and a changed row as one in the scenario.
- **Acceptance.** Each new row names a state that the stand-in of the plan can make, and one result. The commit verb has no row of its own for an old git without a hook; both commands use one builder, and C010-T-022 tests that case on it.
- **Domain, interfaces, architecture.** ERR-CLI-018, ERR-CLI-035, WARN-CLI-006 and the exit codes were read against C010-IF-010 §4 and §5 once more and agree.
- **DoD and index.** C010-DOD-007 and C010-DOD-012 fit the texts that refer to them, the plan included.

**Re-review 2,** which has two new findings. What the two revisions and the re-review of the first were checked for without a finding stands in their own sections.

- **Requirements.** The thirteen requirements of the set were read against R1 to R12. The new conditions in C010-REQ-110, C010-REQ-217, C010-REQ-407 and
  C010-REQ-410 add no second outcome and contradict no requirement of CHG-004. The two limits on C004-REQ-202 and C004-REQ-502 stand in
  `10-context/current-state.md`.
- **Acceptance.** Every changed rule has a case: the four states of a gate (C010-TS-332), all three decisions at the gate of a correction (C010-TS-269,
  C010-TS-409), a removed and a renamed file in both commits. The one case without a scenario is that of CR-26.
- **Domain, interfaces, architecture.** The term "Open gate" reads the same in the glossary, in C010-IF-001, C010-IF-003, C010-IF-006 and C010-IF-008, in the
  catalogue and in the component of the gate engine. The schema needs no change, since it names the gate as source and not its state.
- **Stories, NFRs, DoD and index.** Only C010-US-205 and C010-US-405 and the count (a) of C010-NFR-202 touch the set; their words still hold. The DoD names
  scenarios by capability, so it covers the new ones.
