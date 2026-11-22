---
artifact: critic-report
change: CHG-006
phase: 00-ideation
reviewed_ids: all
---
# Critic report — CHG-006 00-ideation

Readiness review (step 7) of `ideation.md` v0.2.0, `questions-log.md` rounds 1–2 and `evidence/baseline-survey.md`
(E-01…E-45, commit `403a71e`). I checked them against `docs/release-0.1.1-evidence.md` § Interface review and
spot-checked the cited lines of `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md` (C005-IF-002, C005-IF-003 §2,
C005-IF-004 item 4, C005-IF-005 §2, C005-REQ-121 with C005-AC-121.1, C005-REQ-126 with C005-AC-126.1). I did not
re-survey the code. The only file outside `.sdd/` that I read is `tests/integration/chg005/C005-TS-144.test.ts`, to
confirm E-37. `sdd lint 006 --phase 00-ideation --json`: 0 errors, 0 warnings, 0 info. The ideation labels its goals
G-1…G-5, which are outside the ID scheme, so each Refs line cites the C005 contract or requirement that the goal
touches.

**Re-review of v0.3.0 (step 7 re-run, 2026-11-22).** I checked the fixes for CR-1 … CR-9 and looked for new problems
in the edited text only. Reviewed set: §1 version rows; §2; the §3 row "new-change round"; G-1, G-2, G-3(c) and G-5 of
§4.1; the §5 in-scope list; the §8 items Marker, Hash contract and Tests; §10 rows 1–3; §11 OQ-2. The ideation has no
scheme IDs of its own (G-1…G-5 are labels), so the frontmatter keeps `reviewed_ids: all`; this paragraph gives the set.
Not re-reviewed: §4.2, §6, §7, §9 and §12 (read only where a fix points to them); `questions-log.md` and the survey are
unchanged and were read only to verify fixes. Read outside `.sdd/` to verify claims: `src/model/archive-task.ts:17-19`,
`src/tracking/task.ts:96-133`, `scripts/build.mjs:16-79`, `docs/release-0.1.1-evidence.md:377-388`,
`tests/integration/chg005/C005-TS-111.test.ts:11-15`, `plugins/architect/skills/interview-protocol/SKILL.md:89-99`;
`git ls-files` lists `plugins/architect/scripts/sdd.mjs` and `tests/integration/chg005/C005-TS-111.test.ts` as
tracked. `sdd lint 006 --phase 00-ideation --json`: 0 errors, 0 warnings, 0 info. `sdd trace 006` (no `--write`):
"open items: 3", the three assumptions of §10 (`00-ideation/85-open-items.md:12-18`); its TR rows concern the
scaffolded `10-spec/`, which is not under review. The Evidence lines of CR-1 … CR-9 cite v0.2.0; their Status notes
cite v0.3.0. New findings start at CR-10.

## Summary
Open findings after the re-review of v0.3.0:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 3 |

All findings: 2 major (CR-1, CR-2: both resolved) and 9 minor (CR-4 … CR-9 resolved; CR-3 partially resolved; CR-10
and CR-11 new and open).

## Findings

### CR-1 — The G-1 wrapper list and the §8 "one set" rule would unmark forms that are marked and tested today
- **Severity:** major
- **Refs:** C005-IF-002, C005-TS-144
- **Evidence:** "is `true` inside paired emphasis or code wrappers (`*`, `**`, `_`, `__`, backticks), as C005-IF-002 reads; any other" / "value stays unmarked (Q-emphasis-01)" — `00-ideation/ideation.md:58-59`; "`liteMarked` removes one set of matching paired wrappers (emphasis `*`, `**`, `***`, `_`, `__`," / "`___`, or backticks, in any nesting the contract allows)" — `00-ideation/ideation.md:116-117`; today "| `*true*`, `**true**`, `***true***` | yes | marked |" — `00-ideation/evidence/baseline-survey.md:58`; the passing CHG-005 test expects a marked task from "section(5, "- **Archive task:** `**TRUE**`\n")" — `tests/integration/chg005/C005-TS-144.test.ts:44` (E-37).
- **Why it matters:** G-1 and §8 name different wrapper sets: G-1 has no `***` or `___`, and its "any other value stays unmarked" turns `***true***` from marked into unmarked. §8 says "one set" and "any nesting" in the same sentence. If the code removes only one set, `` `**TRUE**` `` becomes `**true**` and stays unmarked, so C005-TS-144 fails. The spec-writer turns G-1 into acceptance rows ("rows per wrapper form"), and with either reading the rows encode a regression that Q-emphasis-01 did not decide, since its option claims to match "Markdown's emphasis forms". OQ-2 defers the exact list, but G-1 states a list without pointing to OQ-2.
- **Suggested fix:** In G-1, replace the parenthetical list with "the wrapper forms of OQ-2", or align it with §8, and add that every form marked today with the value `true` stays marked (at least `***true***` and `` `**true**` ``, C005-TS-144). In §8, drop "one set" (for example "each enclosing pair, outermost first, as OQ-2 settles"). Add check rows for `***true***` and `` `**true**` `` to G-1.
- **Status:** resolved — G-1 and §8 now name the same forms, "`*`, `**`, `***`, `_`, `__`, `___` and" / "backticks, alone or nested" (`00-ideation/ideation.md:64-65`) and "repeatedly removes a matching pair of wrappers" (`:128`); G-1 keeps `` `**TRUE**` `` marked, "which C005-TS-144 already expects to be marked, E-37" (`:65`), and adds check rows "per nesting used today" (`:67`); §8 points to OQ-2 (`:131`). Whitespace inside wrappers is a separate, new point: CR-11.

### CR-2 — The proposed C005-IF-005 clause works line by line and does not describe the code for several trailing report fields
- **Severity:** major
- **Refs:** C005-IF-005, C005-REQ-121, C005-AC-121.1
- **Evidence:** "CHG-006's spec carries the amended step 2a as a MODIFIED statement of C005-IF-005: a" / "removed report-field line that has no terminator takes the preceding line feed." — `00-ideation/ideation.md:121-122`; "last line without terminator (the preceding line feed goes with it), so the hash stays unchanged across task reports" — `00-ideation/ideation.md:62`; the survey's own corner: "the last lines are the report fields" … "current code removes them and the preceding line feed" — `00-ideation/evidence/baseline-survey.md:108-109`.
- **Why it matters:** `sdd task set --status done --commit c` adds at least Commit and Completed at (C005-IF-005 table, `spec.md:1689-1694`). In the corner, the file therefore ends with a run of report fields, as in the survey's example. Take `…x⏎S⏎C⏎A` with no final line feed. Read per line, the clause removes A with the line feed before it, which is C's terminator. C goes with that same terminator and S with its own, so the line feed after `x` stays: `…x⏎`. That differs from the approved `…x`, and the phase goes stale, which is the literal-contract result that Q-hashlf-01 rejected and that C005-AC-121.1 forbids. Only a sequential reading gives the code's `…x`. The goal of G-2 is a contract that states the code's behaviour exactly, and the proposed wording reopens the gap of Finding 2 in the case `task set` actually produces. Outcome-level consistency holds: the C005-REQ-121 statement says nothing about terminators (`spec.md:303`), and the code meets C005-AC-121.1 (survey :104-113).
- **Suggested fix:** In G-2 and §8, state the rule for the removed lines together, for example: "when the removed report-field lines end a file that has no final line terminator, the line terminator before the first of them is removed with them". Mark it as direction, with the exact clause left to the spec and checked against `normalizeLitePlan` by test. Add a G-2 check row where `sdd task set` leaves two or more report fields as the last lines without a final line feed.
- **Status:** resolved — G-2 now states the rule for the trailing block, "the line feed before the first of those trailing lines is removed too" and "One line or several trailing report fields give the same result" (`00-ideation/ideation.md:70-71`), and §8 says the same, "whether one line or several trail" (`:134-135`); for `…x⏎S⏎C⏎A` this gives the code's `…x` (join of `normalizeLitePlan`, survey :95-99, E-11, E-15 for the CRLF normalisation behind "line feed"). The check "before and after" / "`sdd task set`, with and without a final line feed" (`:72-73`) produces several trailing fields, because `task set` writes Completed at on every call: "text = setLiteField(text, id, "Completed at", …" — `src/tracking/task.ts:133`.

### CR-3 — §2's "both code departures fail safe" cites evidence that shows something else and omits the stray-strip departure that G-1 closes
- **Severity:** minor
- **Refs:** C005-IF-002, C005-IF-005
- **Evidence:** "No user-visible behaviour is wrong today: both code departures fail safe (E-09, E-21, E-22)." — `00-ideation/ideation.md:39`; "The strip is not limited to paired wrappers: a stray `*` or backtick inside the value is removed too (`tr*ue`" / "reads as `true`)." — `00-ideation/evidence/baseline-survey.md:63-64`; "Behaviour differs from the contract text for `_x_` and `__x__` only." — `00-ideation/evidence/baseline-survey.md:79`; P-01's choice: "1. Fix the code (Recommended) — ignore paired `*`, `_` and backtick wrappers" — `00-ideation/questions-log.md:41`, "**Answer:** Fix the code (Recommended)" — `:45`.
- **Why it matters:** E-21 and E-22 show that no plan in this repository reaches the Finding 2 branch. They do not show that anything fails safe. For Finding 2 the code is the intended behaviour (C005-AC-121.1), and the departure is in the contract's words. The stray strip reads `tr*ue` as marked, so it skips a task that the contract ("without emphasis", `spec.md:1511`) counts as unmarked. That is the one departure in the unsafe direction, and LINT-TASK-005 can overcount. The ideation mentions its removal only as a risk (§9 row 1) and an assumption (§10 row 2). On the brief's first question: the paired-only rule stays within Q-emphasis-01, because P-01 chose the option worded "paired", so no P-01 question is needed. But P-01 approves at G1 a change that turns some values marked today into unmarked, and §2 should say so.
- **Suggested fix:** In §2, cite E-21 and E-22 for "no approved hash in this repository changes" and drop "fail safe" for Finding 2. Add one sentence that the stray strip (E-01) also departs from "without emphasis" and that G-1's paired rule (Q-emphasis-01) closes it. Extend the §10 assumption to stray backticks, which E-01 also strips.
- **Status:** partially resolved — fixed: "The hash corner affects no approved hash in this repository (E-21, E-22)." (`00-ideation/ideation.md:40-41`) and the stray strip is stated (`:42-44`); still open: §2 opens "No user-visible behaviour is wrong today." (`:40`), which its own "so `tr*ue` reads as marked (E-01), which the" / "contract does not allow" (`:43-44`) contradicts, and §10 row 3 still names only "the marker's stray-asterisk reading" (`:155`), while E-01 strips stray backticks too.
- **Remaining fix:** Replace the §2 opener with a statement both departures agree with, for example "No result is wrong for a value written as the templates show it", and extend §10 row 3 to stray backticks.

### CR-4 — G-3(c) limits the override gap to the full profile; Finding 3 names an override for any profile
- **Severity:** minor
- **Refs:** C005-IF-003
- **Evidence:** "substitution for `change new --profile full` and `change profile full` through a `.sdd/_templates/full/` override" — `00-ideation/ideation.md:67`; Finding 3: "`{{VERSION}}` substitution for the full profile," / "`change profile full` and a `.sdd/_templates/` override;" — `docs/release-0.1.1-evidence.md:385-386`; E-45: "no test in `tests/` asserts the value that `{{VERSION}}` takes for the full profile, for `change profile full` or for an override" — `00-ideation/evidence/baseline-survey.md:398`; the contract: "for shipped templates and" / "`.sdd/_templates/` overrides alike" — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1561-1562`.
- **Why it matters:** The other four gaps match Finding 3 word for word. (b) adds "lite and full", which C005-IF-002 supports (`spec.md:1510`, `:1527`). Gap (c), though, folds the third case ("an override") into the full profile. A lite override of `20-plan/handoff.md` through `change new --profile lite` stays untested, yet the CHG-006 DoD evidence would report Finding 3 as closed.
- **Suggested fix:** Add a lite-override row to G-3(c). Alternatively, state in G-3(c) that the full-profile override test also covers the override case because both go through `renderTemplate` (E-28), so P-01 sees the choice at G1.
- **Status:** resolved — G-3(c) now covers "for a `.sdd/_templates/` override of" / "either profile" (`00-ideation/ideation.md:76-77`), so the lite override of Finding 3 gets a test. The reason clause added in the same edit cites the wrong survey entry: CR-10.

### CR-5 — G-5 names no check for the bundle rebuild
- **Severity:** minor
- **Refs:** C005-RISK-002
- **Evidence:** "Each goal names how it is checked; the spec turns these into acceptance scenarios." — `00-ideation/ideation.md:55`; "**G-5:** `npm run check` passes, and the tracked bundle `plugins/architect/scripts/sdd.mjs` is rebuilt from `src/`" / "for the G-1 change." — `00-ideation/ideation.md:73-74`; "(`npm run check` does not compare the bundle with `src/`, so a stale bundle is not caught:" — `00-ideation/evidence/baseline-survey.md:213`.
- **Why it matters:** The only check G-5 names cannot see whether the bundle was rebuilt (the C005-RISK-002 pattern; E-44), so half of the goal has no measure. §9 row 2 gives a plan step, not a check.
- **Suggested fix:** Add a check, for example: "after `npm run build` at the commit, `git status` shows no change to `plugins/architect/scripts/sdd.mjs`".
- **Status:** resolved — "Check: running `npm run build` on the final commit leaves `git diff --exit-code" / "plugins/architect/scripts/sdd.mjs` at exit 0." (`00-ideation/ideation.md:84-85`). The check can work: the bundle is tracked, and the build writes no time-dependent text, only the version and fixed banner lines (`scripts/build.mjs:43-47`, `:72`).

### CR-6 — §8 allows an edit to a CHG-005 test file that §5 leaves out of scope
- **Severity:** minor
- **Refs:** C005-TS-111, C005-REQ-126
- **Evidence:** "gap d may extend `tests/integration/chg005/C005-TS-111.test.ts` instead." — `00-ideation/ideation.md:125`; in scope: "new tests for G-1 … G-4, in a new folder `tests/integration/chg006/` and" / "unit test files where the survey names them, with at most a marker-value parameter in" / "`tests/integration/cap09/archive-fixture.ts`" — `00-ideation/ideation.md:87-89`.
- **Why it matters:** §5 lists the archive fixture as the only existing integration file that may change. An implementer who follows §8 edits a file named after the CHG-005 scenario C005-TS-111 and adds a CHG-006 scenario to it, outside the written boundary. C005-DOD-002 maps tests to scenarios by the ID in the file.
- **Suggested fix:** Either add `tests/integration/chg005/C005-TS-111.test.ts` to the in-scope list of §5, or drop the alternative from §8 and keep gap d in `tests/integration/chg006/`.
- **Status:** resolved — §5 now lists "one added row (`full`, G2) in" / "`tests/integration/chg005/C005-TS-111.test.ts` for gap d" (`00-ideation/ideation.md:100-101`), §8 points to it, "gap d is one added row in `tests/integration/chg005/C005-TS-111.test.ts` (§5)" (`:138`), and the file's `ROWS` array holds the three other rows (`tests/integration/chg005/C005-TS-111.test.ts:11-15`).

### CR-7 — The two assumptions are written inside backticks, so they are not tracked as markers
- **Severity:** minor
- **Refs:** C005-IF-005, C005-IF-002
- **Evidence:** "| `[ASSUMPTION: Q-hashlf-01]` the Finding 2 consequence read from `hash.ts` and `setLiteField` (E-11, E-16) holds when executed" — `00-ideation/ideation.md:140`; "| `[ASSUMPTION: no approved lite plan outside the repository depends on the marker's stray-asterisk reading]`" — `00-ideation/ideation.md:141`; generated listing: "Total: 0 (none)" — `00-ideation/85-open-items.md:12`.
- **Why it matters:** sdd-conventions, Markers: "Markers inside backticks, quotes or fences are examples and do not count." The Q-hashlf-01 assumption is the untested premise of the Q-hashlf-01 decision (E-11: "not executed"). As written, it does not appear in the generated open-items listing that the spec-phase and plan-phase auditors read. CHG-005 wrote the same table without backticks: "| [ASSUMPTION: the frontmatter fallback stays in the hand-off unchanged] |" — `.sdd/_archive/005-0-1-1-fixes/00-ideation/ideation.md:152`.
- **Suggested fix:** Remove the backticks around both markers, then run `sdd trace 006 --write`.
- **Status:** resolved — the three markers of §10 stand without backticks (`00-ideation/ideation.md:153-155`), and the regenerated listing reads "Total: 3" with rows for lines 153, 154 and 155 (`00-ideation/85-open-items.md:12-18`).

### CR-8 — The Markdown claims behind Q-emphasis-01 and OQ-2 have no source
- **Severity:** minor
- **Refs:** C005-IF-002
- **Evidence:** "No external source." — `00-ideation/ideation.md:150`; "Markdown emphasis forms (G-1) are in the survey's" / "Finding 1 table." — `00-ideation/ideation.md:97-98`; "`~~true~~` (strikethrough, GFM, not emphasis in CommonMark)" — `00-ideation/evidence/baseline-survey.md:61`; "matches "without emphasis" and Markdown's emphasis forms" — `00-ideation/questions-log.md:41`.
- **Why it matters:** The rationale of Q-emphasis-01 and the wrapper and nesting list of OQ-2 rest on Markdown syntax, which is an external fact. Examples: whether `***` and `___` count as emphasis, and whether `` `**true**` `` is emphasis at all (in a CommonMark code span the asterisks are literal text). Without a named source, the spec-writer and P-01 cannot check the list that CR-1 asks them to fix.
- **Suggested fix:** In §12, cite the CommonMark specification (version and the sections on emphasis and on code spans) and the GFM strikethrough extension. Alternatively, present the wrapper list as P-01's choice rather than as a Markdown fact.
- **Status:** resolved — the Markdown claim is now a tracked assumption, "stated from the conductor's knowledge, not from a retrieved source; the spec-writer confirms against the CommonMark specification in 10-spec" (`00-ideation/ideation.md:154`), so §12 "No external source." (`:164`) is accurate and no unsourced claim stands as fact; the nested form `` `**TRUE**` `` now rests on C005-TS-144 (`:65`), not on Markdown.

### CR-9 — The artifacts do not record P-01's confirmation of the lite profile and the brownfield kind
- **Severity:** minor
- **Refs:** C005-REQ-101, C005-REQ-102
- **Evidence:** "| Change | CHG-006 "0.1.1 interface follow-ups" · lite · brownfield |" — `00-ideation/ideation.md:15`; the log starts with "### Q-scope-01 — Which interface-review findings does CHG-006 cover?" — `00-ideation/questions-log.md:12`, and no entry of rounds 1–2 concerns the profile or the kind.
- **Why it matters:** The new-change round (C005-REQ-101, C005-REQ-102) runs before the change folder exists, so no file of the change shows P-01's answer. G1 fixes the lite choice: one `spec.md`, and options and decisions only in the log. CHG-005 recorded its profile decision as Q-route-01 ("go with B").
- **Suggested fix:** Record the new-change round in §1 or §3: the question, P-01's answer verbatim and the date.
- **Status:** resolved — §3 records the round: "| new-change round | Profile of CHG-006 (asked before the phase, at `sdd change new`; kind given by P-01 as `--kind brownfield` on `/architect:new`) | lite (Recommended) (2026-11-22) |" (`00-ideation/ideation.md:52`), consistent with `kind: "brownfield"` and `profile: "lite"` (`change.md:4-5`).

### CR-10 — G-3(c) gives E-45 as evidence for "no shipped full template renders the key", but E-45 records only the missing test
- **Severity:** minor
- **Refs:** C005-IF-003
- **Evidence:** "either profile; the full-profile cases go through an override, because no shipped full template renders the key" / "(Q-version-01, E-45)" — `00-ideation/ideation.md:77-78`; E-45: "no test in `tests/` asserts the value that `{{VERSION}}` takes for the full profile, for `change profile full` or for an override" — `00-ideation/evidence/baseline-survey.md:398`; the facts behind the clause: "For the full profile, `createChange`" / "renders only `change.md` and `ids.json` (E-29), and `planUpgrade` keeps only the frontmatter and the title line of" / "each rendered full template (`frontmatterOf`, E-30; `20-plan/handoff.md` is not rewritten)" — `00-ideation/evidence/baseline-survey.md:163-165`; "the install line holds `{{VERSION}}`" in `plugins/architect/templates/full/20-plan/handoff.md:22` (E-31) — `00-ideation/evidence/baseline-survey.md:342`; Q-version-01 "**Sources:** E-28, E-29, E-30, E-31 (cartographer)" — `00-ideation/questions-log.md:65`.
- **Why it matters:** The clause, new in v0.3.0, gives the reason why the full-profile cases are tested only through an override, and it is the premise of Q-version-01 (contract unchanged). A reader who checks E-45 finds the gap, not the reason. The reason is in E-29 and E-30. E-31 shows that a shipped full template does hold the key; the full-profile commands just never render it. Taken word for word, the clause sends the spec-writer to the wrong entry and could lead them to drop the full `handoff.md` case from the override design.
- **Suggested fix:** Cite E-29, E-30 and E-31 (or the survey's observability note for gap c) for the clause, and keep E-45 for the gap itself. Optionally reword: "because no full-profile command renders a shipped template that holds the key".
- **Status:** open

### CR-11 — §8 trims only before removing wrappers, so values that read as `true` today and under the contract's "compared trimmed" become unmarked
- **Severity:** minor
- **Refs:** C005-IF-002
- **Evidence:** "`liteMarked` repeatedly removes a matching pair of wrappers (emphasis `*`, `**`, `***`, `_`," / "`__`, `___`, or backticks) from the two ends of the trimmed value, so nested forms such as `` `**TRUE**` `` and" / "`***true***` stay marked. It then compares the result with `true` in any letter case." — `00-ideation/ideation.md:128-130`; G-1: "its value, trimmed and in any letter case," / "is `true` once paired emphasis and code wrappers around it are removed" — `00-ideation/ideation.md:63-64`; today: "return typeof value === "string" && value.replace(/[*`]/g, "").trim().toLowerCase() === "true";" — `src/model/archive-task.ts:18`; the contract: "a value other than `true` (compared trimmed, without emphasis or backticks, in any letter case)" — `00-ideation/evidence/baseline-survey.md:250` (E-08); OQ-2: "Exact list of wrapper forms and nesting accepted by the marker rule" — `00-ideation/ideation.md:161`; G-1 check: "one row per wrapper form, per nesting used today and per" / "non-`true` value" — `00-ideation/ideation.md:67-68`.
- **Why it matters:** Today the code removes the markers first and trims afterwards, so `` ` true ` `` and `** true **` read as marked. The new text of §8 trims once, before removing pairs, and compares without trimming again: `` ` true ` `` becomes ` true `, which is not `true`, so the task blocks its own archive. The contract's "compared trimmed" puts the trim on the value that is compared, which is the code's order. The direction therefore creates a new fail-safe departure of the same kind as Finding 1, in a change whose purpose is an exact match between contract and code. G-1 leaves the order open, and §8 fixes it. OQ-2 asks for wrapper forms and nesting, not for whitespace inside wrappers, and no G-1 check row covers it, so the spec-writer may never settle it. §9 row 1 names only "a stray `*`" as a value that loses its mark.
- **Suggested fix:** In §8, trim again after each removed pair (for example "trimmed before and after each removed pair"), or add whitespace inside wrappers to OQ-2. Add a G-1 check row for a value with spaces inside a wrapper, such as `` ` true ` ``.
- **Status:** open

## Rubric
Results for v0.3.0 on the reviewed set; rows outside it keep their first-review result.

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | pass: §2 cites Findings 1–4 (`docs/release-0.1.1-evidence.md:379-388`); v0.3.0 cites E-21 and E-22 for the hash corner and E-01 for the stray strip, both checked against the survey (:63-64, :302-306) and `src/model/archive-task.ts:18`. One sentence still contradicts the rest of §2: CR-3 (partially resolved) |
| ideation | I2 Goals measurable | CR-11 (CR-1 and CR-5 resolved: G-1 has check rows per form, per nesting and per non-`true` value; G-5 has the `git diff --exit-code` check. No check row covers whitespace inside wrappers) |
| ideation | I3 Non-goals and scope boundary explicit | pass: CR-6 resolved; §5 and §8 agree on gap d |
| ideation | I4 Material decisions with ≥ 2 presented options | pass (unchanged section; not re-reviewed): first-review result stands |
| ideation | I5 Open questions classified, with an owner | pass: OQ-1 and OQ-2 keep their owners and "10-spec" (`00-ideation/ideation.md:160-161`); OQ-2 now has an example; lint reports no open marker |
| ideation | I6 Key risks and assumptions listed | pass: CR-7 resolved; three assumptions tracked (`00-ideation/85-open-items.md:12-18`) |
| ideation | I7 Brownfield: baseline survey exists and is cited | pass (unchanged) |
| ideation | I8 Sources for external claims | pass: CR-8 resolved; the Markdown claim is a tracked assumption with an owner and a phase (`00-ideation/ideation.md:154`) |
| ideation | I9 Answers logged verbatim, including embedded instructions | pass: the five Q-… rows of §3 still match the log; the new-change round row is outside the log by design (see Re-review notes) |
| ideation | I10 Profile confirmed by P-01 | pass: CR-9 resolved (`00-ideation/ideation.md:52`) |
| brief | Key decisions consistent with P-01's verbatim answers | pass: the revised G-1 stays within Q-emphasis-01 ("ignore paired `*`, `_` and backtick wrappers", `questions-log.md:41`); G-2 within Q-hashlf-01; G-3(c) within Q-version-01 |
| brief | Claims backed by the evidence they cite | CR-3 (partially resolved), CR-10 |
| brief | No unflagged requirement-level text that pre-empts the spec | CR-11 (CR-1 and CR-2 resolved) |
| brief | G-2 and Q-hashlf-01 consistent with C005-REQ-121 and survey Finding 2 | pass: CR-2 resolved; the block rule gives the code's result for one or several trailing fields |
| brief | The five gaps of G-3 match Finding 3 | pass: CR-4 resolved; (c) now has the override of either profile |
| stories, requirements, NFRs, acceptance, domain/interfaces/architecture, DoD and index, plan | all items | n/a: ideation phase; the scaffolded `10-spec/` and `20-plan/` files are not under review |

## Re-review notes (v0.3.0)
- **Marker (G-1, §8).** The two texts now agree on the forms and on repeated removal. I traced `***true***`,
  `` `**TRUE**` ``, `*_true_*`, `**true*` and `tr*ue` through §8: the first three stay marked, the last two become
  unmarked, and G-1 ("Any other value stays unmarked", `00-ideation/ideation.md:66`) and §9 row 1 cover that. The only
  gap I found is whitespace inside wrappers (CR-11).
- **Hash (G-2, §8).** I checked the block rule against the join in `normalizeLitePlan` (survey :95-99) and against
  `setTask`, which writes Status and Completed at on every call (`src/tracking/task.ts:130-133`). The rule gives the
  same text before and after `task set`, with and without a final line feed (`…x` and `…x⏎`). "Line feed" is right,
  because `toLines` normalises CRLF first (E-15).
- **§3 lead and the new-change round.** §3 says full entries live in `questions-log.md` (`00-ideation/ideation.md:48`),
  and the new-change round has no entry there. This is not a finding: the row says the round was asked "before the
  phase, at `sdd change new`", and the pre-phase rule of the interview protocol applies only after G1 or G2
  (`plugins/architect/skills/interview-protocol/SKILL.md:90-92`), so no log entry is expected.
- **G-5.** `git diff --exit-code` on the tracked bundle after `npm run build` is a sound check, because the build output
  depends only on `src/`, the dependencies and the version (`scripts/build.mjs:31-51`, `:72`).
- **Version control.** Frontmatter `version: 0.3.0` matches §1 and the history row "Critic CR-1 … CR-9 addressed"
  (`00-ideation/ideation.md:7`, `:16`, `:26`).

## Verdict
**go**

- No blocker and no open major. CR-1 and CR-2 are resolved. The marker direction keeps `***true***` and the
  `` `**TRUE**` `` of C005-TS-144 marked, and the hash direction states the code's result for one or several trailing
  report fields, which is what C005-AC-121.1 needs.
- CR-4 … CR-9 are resolved. Three minors stay open: CR-3 (partially resolved: §2 opener and §10 row 3), CR-10 (wrong
  survey entry in G-3(c)) and CR-11 (trim order in §8). The conductor can fix all three without asking P-01. CR-11 can
  instead go into the 10-spec brief next to OQ-2.
- No question for P-01 comes out of this re-review.
