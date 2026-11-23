---
artifact: critic-report
change: CHG-006
phase: 00-ideation
reviewed_ids: [C006-REQ-106, C005-IF-003, C001-REQ-119]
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
scheme IDs of its own (G-1…G-5 are labels), so the frontmatter kept `reviewed_ids: all`; this paragraph gives the set.
Not re-reviewed: §4.2, §6, §7, §9 and §12 (read only where a fix points to them); `questions-log.md` and the survey are
unchanged and were read only to verify fixes. Read outside `.sdd/` to verify claims: `src/model/archive-task.ts:17-19`,
`src/tracking/task.ts:96-133`, `scripts/build.mjs:16-79`, `docs/release-0.1.1-evidence.md:377-388`,
`tests/integration/chg005/C005-TS-111.test.ts:11-15`, `plugins/architect/skills/interview-protocol/SKILL.md:89-99`;
`git ls-files` lists `plugins/architect/scripts/sdd.mjs` and `tests/integration/chg005/C005-TS-111.test.ts` as
tracked. `sdd lint 006 --phase 00-ideation --json`: 0 errors, 0 warnings, 0 info. `sdd trace 006` (no `--write`):
"open items: 3", the three assumptions of §10 (`00-ideation/85-open-items.md:12-18`); its TR rows concern the
scaffolded `10-spec/`, which is not under review. The Evidence lines of CR-1 … CR-9 cite v0.2.0; their Status notes
cite v0.3.0. New findings start at CR-10.

**Focused re-review of v0.4.0 (revision for defect D-001, 2026-11-23).** Reviewed set, from `git diff HEAD` on
`ideation.md` (HEAD `148613d` holds v0.3.0 with CR-3, CR-10 and CR-11 addressed): the §1 version rows and conventions;
the D-001 sentences of §2; the §3 row D-001; G-3 (c), G-5 and G-6; §4.2 items 3, 6 and 7; the §5 in-scope list; the
additions to §6, §7, §8 (item "Template overrides at the upgrade"), §9 (rows 5 to 8) and §12. Linked and read with them:
survey § Revision D-001 (E-108 … E-150 and its dated corrections of E-28, E-30 and Finding 3), defect D-001 and the
Gate log row "Revise" of `change.md`, `questions-log.md`, §10 and §11 (unchanged text). The ideation has no scheme IDs
of its own, so `reviewed_ids` now lists the scheme IDs that the changed statements rest on: C006-REQ-106 (the ref of
D-001, read and not reviewed), C005-IF-003 and C001-REQ-119. Not re-reviewed: every other statement; `10-spec/` and
`20-plan/` are stale and not under review. Code read to check claims: `src/workspace/upgrade.ts`,
`src/workspace/templates.ts`, `src/workspace/change.ts`, `src/cli/commands.ts:215-252` and `:395-441`,
`src/model/graph.ts`, `src/model/frontmatter.ts`, `src/model/ids.ts`, `src/model/archive-task.ts`,
`src/lint/rules/tr-12.ts`, `src/lint/rules/tr-13.ts`, `src/lint/engine.ts:138-212`, `src/cli/errors.ts:31`,
`plugins/architect/templates/` (file list and keys), `tests/integration/chg006/C006-TS-116.test.ts`,
`tests/integration/cap01/TS-125.test.ts`. Nothing was run but read-only `sdd` and `git` commands.
`sdd lint 006 --phase 00-ideation --json`: 0 errors, 0 warnings, 0 info; `sdd trace 006` (no `--write`): "open items:
3". The Status notes of CR-3, CR-10 and CR-11 and all lines of CR-12 … CR-18 cite v0.4.0.

**Check of the fixes for CR-12 … CR-18 (v0.4.0, corrected text, 2026-11-23).** Reviewed set: the §1 history row 0.4.0;
the §3 and §7 rows for D-001; the check of G-6; the §8 item "Template overrides at the upgrade"; §9 rows 5 to 7; §10
row 4; §11 OQ-3; the section "Revision decision" of `questions-log.md`. Nothing else was reviewed, the survey is
unchanged, and the frontmatter `reviewed_ids` still names the IDs these statements rest on. Read to verify: `change.md`,
`git diff HEAD` on `ideation.md`, `git show bded20b` on the change folder, survey lines 400 to 738,
`plugins/architect/templates/README.md:13-14` and a grep of the four keys in `plugins/architect/templates/`,
`src/lint/rules/tr-12.ts`, `src/lint/rules/tr-13.ts`, `plugins/architect/skills/interview-protocol/SKILL.md:50-117`.
`sdd lint 006 --phase 00-ideation --json`: 0 errors, 0 warnings, 0 info; `sdd trace 006` (no `--write`): "open items:
4". The Evidence lines of CR-12 … CR-18 cite the v0.4.0 text before its correction; their Status notes and all lines of
CR-19 and CR-20 cite the corrected text.

## Summary
Open findings after the check of the CR-12 … CR-18 fixes:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

All findings: 3 major (CR-1, CR-2, CR-12, all resolved) and 17 minor (CR-3 … CR-11 and CR-13 … CR-18 resolved; CR-19
and CR-20 open).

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
- **Status:** resolved — the §2 opener is now "Most departures are harmless today." (`00-ideation/ideation.md:42`), followed by one sentence per departure: "The underscore case fails safe" (`:42`), "The hash corner affects no approved hash in this repository (E-21, E-22)." (`:43`) and "One departure of Finding 1 goes the other" / "way: `liteMarked` strips stray `*` and backticks anywhere in the value" (`:44-45`). §10 row 3 names "the marker's stray-asterisk or stray-backtick reading" (`:187`).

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
- **Status:** resolved — the clause now cites "(Q-version-01; E-29, E-30, E-31; no test today, E-45)" (`00-ideation/ideation.md:84`), and the dated note of the survey completes E-30 ("True and incomplete", `00-ideation/evidence/baseline-survey.md:590`).

### CR-11 — §8 trims only before removing wrappers, so values that read as `true` today and under the contract's "compared trimmed" become unmarked
- **Severity:** minor
- **Refs:** C005-IF-002
- **Evidence:** "`liteMarked` repeatedly removes a matching pair of wrappers (emphasis `*`, `**`, `***`, `_`," / "`__`, `___`, or backticks) from the two ends of the trimmed value, so nested forms such as `` `**TRUE**` `` and" / "`***true***` stay marked. It then compares the result with `true` in any letter case." — `00-ideation/ideation.md:128-130`; G-1: "its value, trimmed and in any letter case," / "is `true` once paired emphasis and code wrappers around it are removed" — `00-ideation/ideation.md:63-64`; today: "return typeof value === "string" && value.replace(/[*`]/g, "").trim().toLowerCase() === "true";" — `src/model/archive-task.ts:18`; the contract: "a value other than `true` (compared trimmed, without emphasis or backticks, in any letter case)" — `00-ideation/evidence/baseline-survey.md:250` (E-08); OQ-2: "Exact list of wrapper forms and nesting accepted by the marker rule" — `00-ideation/ideation.md:161`; G-1 check: "one row per wrapper form, per nesting used today and per" / "non-`true` value" — `00-ideation/ideation.md:67-68`.
- **Why it matters:** Today the code removes the markers first and trims afterwards, so `` ` true ` `` and `** true **` read as marked. The new text of §8 trims once, before removing pairs, and compares without trimming again: `` ` true ` `` becomes ` true `, which is not `true`, so the task blocks its own archive. The contract's "compared trimmed" puts the trim on the value that is compared, which is the code's order. The direction therefore creates a new fail-safe departure of the same kind as Finding 1, in a change whose purpose is an exact match between contract and code. G-1 leaves the order open, and §8 fixes it. OQ-2 asks for wrapper forms and nesting, not for whitespace inside wrappers, and no G-1 check row covers it, so the spec-writer may never settle it. §9 row 1 names only "a stray `*`" as a value that loses its mark.
- **Suggested fix:** In §8, trim again after each removed pair (for example "trimmed before and after each removed pair"), or add whitespace inside wrappers to OQ-2. Add a G-1 check row for a value with spaces inside a wrapper, such as `` ` true ` ``.
- **Status:** resolved — §8 now says "It trims again after each removal (so `` ` true ` ``, marked today, stays marked under" / ""compared trimmed")" (`00-ideation/ideation.md:152-153`), and OQ-2 adds "and spaces inside wrappers (`` ` true ` ``, critic CR-11), each with a test row" (`:193`). The code at `148613d` trims after each removal (`src/model/archive-task.ts:25`).

### CR-12 — The decision that widens the scope for D-001 has no options record and no log entry, and its recorded words are in the third person
- **Severity:** major
- **Refs:** C006-REQ-106, C005-IF-003
- **Evidence:** "| D-001 | Where is defect D-001 fixed? (no interview round: given by P-01 as the reason on `/architect:revise`; verbatim in the Gate log of `change.md`, 2026-11-23) | "P-01 chose on 2026-11-23 to fix D-001 in CHG-006: widen the scope of ideation §5" … — `00-ideation/ideation.md:63`; the same sentence stands under "Words of approver" — `change.md:32`; "Full entries, options, rejected candidates and verbatim answers: `questions-log.md`." — `00-ideation/ideation.md:53`; "Lite profile: options and decisions live in `questions-log.md` (candidates, rejected options, verbatim answers)." — `:138`; "| D-001 decision (P-01, 2026-11-23; §3) | Where D-001 is fixed | In CHG-006, as G-6;" … — `:147`; the log's last entry is "### Q-version-01 — `{{VERSION}}` full-profile test through an override?" — `00-ideation/questions-log.md:59`, and the text "D-001" occurs nowhere in that file.
- **Why it matters:** For gap (c) the scope was tests only; the decision adds up to two `src/` files. It changes the scope, so it is material, and rubric items I4 (at least 2 presented options) and I9 (verbatim answer) apply. "P-01 chose" says that there was a choice, but no artifact shows between what. Real alternatives exist: a change of its own with C006-TS-116 waived or moved; limiting C006-REQ-106, and the reading of C005-IF-003 §2, to `change new`; leaving D-001 open. A sentence that begins "P-01 chose" reads as a report about P-01's answer, not as that answer, although §3 calls it verbatim. It is the only authority for G-6, for §5 and for the reading of "honour" that non-goals 6 and 7 set out (14 templates; frontmatter and title line only; other keys unchanged). The substance is not in doubt, and P-01's G1 approval confirms it, but a later reader cannot check it.
- **Suggested fix:** Add a round entry to `00-ideation/questions-log.md` (the phase is in-revision, so its log may change) with the question, the options that were presented and the rejected ones, and P-01's answer as given; point the §3 and §7 rows to it. If no options were presented, say so in §7 and list the alternatives considered, each with its reason. If the answer's own words are no longer available, replace "verbatim" in §3 with "as recorded in the Gate log" and let P-01 confirm the scope at G1.
- **Status:** resolved — the log has the entry "## Revision decision — 2026-11-23 (no interview round)" (`00-ideation/questions-log.md:69`) with the missing options disclosed ("asked" / "no question and presented no options", `:72-73`), the three alternatives (`:75-76`), the extracted instruction (`:80`) and the recorded sentence, identical in `change.md:32`, log `:79` and `ideation.md:63` and labelled "a report of the choice, not the words of an answered question" (`:78`). §3 no longer says "verbatim" and points to the log (`ideation.md:63`); §7 says that no options were presented (`:149`). I4 cannot be met afterwards: the G1 message should name the three alternatives, so that P-01's approval confirms the scope. What remains is narrower: CR-19.

### CR-13 — §9 row 7 calls the empty `{{DATE}}`, `{{KIND}}` and `{{TITLE}}` values "existing behaviour", but G-6 makes them visible for the first time
- **Severity:** minor
- **Refs:** C006-REQ-106, C005-IF-003
- **Evidence:** "| An override with `{{DATE}}`, `{{KIND}}` or `{{TITLE}}` in its frontmatter or title line renders an empty or slug value at the upgrade, unlike the templates README says (E-117, E-131) | medium | low: cosmetic, visible in the written file | existing behaviour, non-goal 6; listed for P-01 at G1 |" — `00-ideation/ideation.md:179`; the survey's reason: "it is recorded because the fix" / "makes it reachable by an override for the first time." — `00-ideation/evidence/baseline-survey.md:503-504`; the README: "| `{{TITLE}}`, `{{KIND}}`, `{{PROFILE}}`, `{{DATE}}` | change title, kind, profile, ISO date |" — `plugins/architect/templates/README.md:13`. `git grep` of the three keys in `plugins/architect/templates/full/` finds them only in `00-ideation/ideation.md`, `00-ideation/questions-log.md`, `10-spec/10-context/current-state.md` and `change.md`, and none of these is among the 14 templates that the upgrade reads (survey :473-486).
- **Why it matters:** The `vars` line is old code (`src/workspace/upgrade.ts:111`), but no file that the upgrade writes shows these three values today, because no template it reads holds the keys and overrides are ignored. With G-6, an override that says `created: "{{DATE}}"` gives `created: ""`, against the README table. That is a difference between code and documented behaviour of the same kind as D-001, introduced by this change and kept by non-goal 6. Non-goal 6 itself is covered by Q-scope-01 ("nearby gaps" rejected), so no new question is due, but P-01 approves it at G1 on a row that says nothing changes. The row also leaves out `{{NAME}}`, which non-goal 6 lists and which is the one key with a differing value that the 14 shipped templates do show today (`capability: "{{NAME}}"` in the three capability files).
- **Suggested fix:** Replace "existing behaviour" with "existing `vars`, first visible with G-6 (no shipped template among the 14 holds these keys)", add `{{NAME}}` (slug, visible today), and name this effect in the G1 message beside non-goal 6, so that P-01 accepts it or widens the scope.
- **Status:** resolved — the row now names `{{NAME}}` and reads "the values are the existing ones, but G-6 makes the first three visible for the first time, because none of the 14 shipped templates holds them (CR-13); non-goal 6, listed for P-01 at G1" (`00-ideation/ideation.md:183`); a new grep of the keys confirms "first three" and "none of the 14". The G1 message itself is the conductor's. The README reference for `{{NAME}}` is CR-20.

### CR-14 — §9 row 5 says no check reports an unusual override, and §8 calls the comparison "the guard", but the survey lists cases where the lint reports what the comparison lets through
- **Severity:** minor
- **Refs:** C001-REQ-119, C006-REQ-106
- **Evidence:** "| An unusual override (no frontmatter, no title line, no `status:` line) now gives an upgraded file without those parts, and no check reports it (survey § Revision D-001, Answer 2) | low | low: the text moved from the lite files stays intact;" … — `00-ideation/ideation.md:177`; "The existing comparison and rollback (ERR-CLI-016) stay the guard: an" / "override that brings a new ID into the change is refused" — `:165-166`; the survey: "| `id:` of `stories.md` changed to another value or dropped | the capability `C0nn-CAP-01` is no longer defined;" … "the next lint reports the dangling reference as TR-12 (E-127); inference |" — `00-ideation/evidence/baseline-survey.md:526`; "the upgrade passes, because the comparison uses the set of IDs, not the count of definitions; the duplicate is then reported by TR-13 at the next lint (E-123, E-128)" — `:525`; yet "It cannot change any ID, requirement, scenario or task text of the change" — `:494`. In the code, only the frontmatter `id` of a file that ends in `/stories.md` defines a CAP (`src/model/graph.ts:90-94`), the shipped template has "id: "{{P}}-CAP-{{NN}}"" (`plugins/architect/templates/full/10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/stories.md:2`), and the comparison counts referenced IDs as found (`src/workspace/upgrade.ts:170`).
- **Why it matters:** "No frontmatter" in row 5 includes an override of `stories.md`. Then, by reading, `change profile` exits 0 and the upgraded change no longer defines its capability, as `assert.ok(after.byId.has("C007-CAP-01"))` expects for the shipped templates (`tests/integration/cap01/TS-125.test.ts:96`). TR-12 is an error, so a check does report it, and the impact is more than "the text moved from the lite files stays intact". The survey row is itself limited: in a lite change that defines its capability with a heading, as "### C006-CAP-01 — 0.1.1 interface follow-ups" does (`10-spec/spec.md:22`), dropping the `id` leaves one definition, and the shipped `stories.md` already adds a second one (TR-13). A spec-writer who follows row 5 writes no scenario for `stories.md`.
- **Suggested fix:** In row 5, except `stories.md` (its `id` defines the capability; TR-12 at the next lint if nothing else defines it), and set its impact accordingly. In §8, say that the comparison guards the set of IDs and the Statement and Pattern texts, not where or how often an ID is defined. In the survey, add a dated note on E-127 for lite changes that define the capability by heading.
- **Status:** resolved in the ideation — row 5 has the exception, "an override of `stories.md` with another `id` or none can leave the capability undefined, and an `id` that is already defined gives a duplicate; the next lint reports them as TR-12 and TR-13 errors (E-123, E-127, E-128)", with impact "medium for the exception" (`00-ideation/ideation.md:181`); §8 says "They do not guard where or how often an ID is defined; the next" / "lint reports that" (`:169-170`). Both rules are errors (`src/lint/rules/tr-12.ts:7`, `src/lint/rules/tr-13.ts:7`). The survey note on E-127 is the cartographer's file, outside this step, and does not hold the gate.

### CR-15 — The version row says §10 follows, but §10 is unchanged, and the inferences behind G-6 have no assumption marker
- **Severity:** minor
- **Refs:** C006-REQ-106
- **Evidence:** "Revision for defect D-001 (P-01): G-6 added, G-3 (c) and G-5 adjusted, scope §5 widened; §2, §3, §4.2, §6 to §10 and §12 follow" — `00-ideation/ideation.md:27`; `git diff HEAD` on the file has no hunk between §9 row 8 and §12, so §10 keeps its three rows — `:185-187`; "the behaviour of unusual overrides and the rollback's empty folders are inference, nothing was run" — `:135`; "by reading, a fixed `resolveTemplate` call renders the key in both rows (inference)" — `00-ideation/evidence/baseline-survey.md:576`; the generated listing still reads "Total: 3" — `00-ideation/85-open-items.md:12`.
- **Why it matters:** G-3 (c) says that the `change profile full` case "passes only with G-6" (`:84`), and that rests on the inference that passing the folder is enough for C006-TS-116, which was not run. The same kind of premise got a marker for Finding 2 (§10 row 1, "holds when executed"; CR-7). Without one, the open-items listing that the spec and plan auditors read does not show it, and the version row tells P-01 that §10 was updated.
- **Suggested fix:** Add a §10 row with a marker for the G-6 inference: with the override folder passed, C006-TS-116 passes and an upgrade without overrides gives the same files as today; if wrong, reopen D-001 with the test result. Or correct the version row to "§6 to §9". If §10 is edited, row 1 can also record that C006-T-003 confirmed it.
- **Status:** resolved — §10 row 4 is the marker "[ASSUMPTION: D-001 fix]" with its consequence (`00-ideation/ideation.md:192`), the version row says "§2, §3, §4.2 and §6 to §12 follow" (`:27`) and `git diff HEAD` now has a hunk in each of these sections; `sdd trace 006` counts 4 open items. The generated listing is older than the edit ("Total: 3", lines 185 to 187, `00-ideation/85-open-items.md:12-18`; the markers are now at `ideation.md:189-192`): run `sdd trace 006 --write` before G1.

### CR-16 — The G-6 check covers two of the four things that G-6 states
- **Severity:** minor
- **Refs:** C006-REQ-106, C001-REQ-119
- **Evidence:** "It takes the same parts from an override as from a shipped template:" / "the frontmatter, with `status` set from the lite file, and the first `# ` line after it (E-119). The text moved from" / "the lite files stays as it is (C001-REQ-119). Check: through the bundle, an override of a full template shows in the" / "written file (title line and frontmatter line); a file without an override keeps the shipped template's lines." — `00-ideation/ideation.md:94-97`; "Each goal names how it is checked; the spec turns these into acceptance scenarios." — `:67`; "no use of a template's body at the upgrade" — `:111`; the one override under test is "const REL = "10-spec/10-context/problem-and-goals.md";" — `tests/integration/chg006/C006-TS-116.test.ts:11`; capability overrides sit under a folder with unrendered keys, "(template `CAP-{{NN}}-{{SLUG}}/…`, the folder name with the keys unrendered)" — `00-ideation/evidence/baseline-survey.md:481`.
- **Why it matters:** An override with another `status:`, the moved text under an override, and the body that must not appear (non-goal 7) have no check, although each is a statement of the goal or its non-goal. An implementation that copied the override's `status` would pass the check. C001-TS-125 covers the moved text only without an override (E-138). The capability files are the ones whose override path differs in form from the target path (`src/workspace/upgrade.ts:58`), and no check row uses one.
- **Suggested fix:** Extend the check: one override whose frontmatter says `status: approved` and whose body holds a marker text, with the written file showing the lite status, the moved text unchanged and no marker text; and one override of a capability file.
- **Status:** resolved — the check now adds "with" / "an override that says `status: approved` and holds a marker text in its body, the file has the lite status, the moved" / "text unchanged and no marker text; one override of a capability file (folder name with unrendered keys) shows too." (`00-ideation/ideation.md:97-99`), so every statement of G-6 and non-goal 7 has a check.

### CR-17 — §8 and §9 hand two decisions to the spec that §11 does not list, one of them a design choice
- **Severity:** minor
- **Refs:** C006-REQ-106, C005-IF-003
- **Evidence:** "Whether the" / "caller passes the folder or `upgradeToFull` derives it is a spec decision" — `00-ideation/ideation.md:163-164`; "makes `change profile` fail with ERR-CLI-016, "Internal error", where today it succeeds with the shipped template (E-121, E-125)" … "the spec decides whether a scenario covers it; no test exercises the rollback today (E-145)" — `:178`; §11 holds only OQ-1 (`:192`) and OQ-2 (`:193`); the error: "["ERR-CLI-016", "Internal error (exit 3)", "Internal error: `<detail>`", "Re-run with `SDD_DEBUG=1` and report"]" — `src/cli/errors.ts:31`.
- **Why it matters:** OQ-2 is the pattern for a decision left to 10-spec: owner, phase, and in §11, so that it cannot be missed. The refused override is the weightier of the two: G-6 makes a user's own file reach an error that says "Internal error … report", and the detail names IDs, not the override file. Whether that stays, and whether a scenario pins it, has no owner. The first decision is a code design choice: a requirement may not settle it (the spec is implementation-free), so it belongs to the architecture notes or the plan.
- **Suggested fix:** Add OQ-3 to §11 (owner spec-writer, needed by 10-spec): a scenario for an override that brings a new ID, and whether ERR-CLI-016 stays its error; if the error would change, it is a question for P-01. In §8 call the caller choice "a design decision for the architecture notes or the plan".
- **Status:** resolved — §8: the caller choice "is a design decision for the plan" (`00-ideation/ideation.md:166`); §11 OQ-3 has owner spec-writer, phase 10-spec and "If the error would change, it is a question for P-01" (`:199`); §9 row 6 points to OQ-3 (`:182`).

### CR-18 — §7 says the code now meets the contract, which is not yet true
- **Severity:** minor
- **Refs:** C005-IF-003
- **Evidence:** "In CHG-006, as G-6; Q-version-01 stays valid, the code now meets the contract" — `00-ideation/ideation.md:147`; the survey: "The decision Q-version-01 ("Override test only; contract unchanged") stays valid:" / "the contract is unchanged, and the code now has to meet it." — `00-ideation/evidence/baseline-survey.md:557-558`; `src/cli/commands.ts:428` still reads "const written = upgradeToFull(dir);", and D-001 is open (`change.md:16`).
- **Why it matters:** The decision index is where a reader looks for the effect of D-001 on Q-version-01. The survey's "has to meet" became "meets", so §7 contradicts §2 ("ignores every template override", `:47`) and the open defect. Q-version-01's question, "decides whether finding 3c closes with a test alone" (`00-ideation/questions-log.md:61`), is now answered no for `change profile full`; the row does not say so.
- **Suggested fix:** "Q-version-01 stays valid for the contract (unchanged); for `change profile full` the test needs the G-6 code change."
- **Status:** resolved — the row ends "Q-version-01 stays valid for the contract (unchanged); for `change profile full` the test needs the G-6 code change" (`00-ideation/ideation.md:149`).

### CR-19 — The D-001 record says as fact that no options were presented, which goes further than its evidence, and gives the alternatives without a reason
- **Severity:** minor
- **Refs:** C006-REQ-106
- **Evidence:** "no interview round and no options presented" — `00-ideation/ideation.md:63`; "no options were presented (log, Revision decision)" — `:149`; "**Alternatives named afterwards by the critic (CR-12), not presented to P-01:** a change of its own, with C006-TS-116" / "waived or moved; limiting C006-REQ-106 and the reading of C005-IF-003 §2 to `change new`; leaving D-001 open." — `00-ideation/questions-log.md:75-76`; but the log vouches only for this revision: "none recorded. The conductor of this revision asked" / "no question and presented no options" — `:72-73`; and the recorded sentence says "P-01 chose on 2026-11-23 to fix D-001 in CHG-006" — `:79`; the log format: "record `candidates_considered` (the number of candidates) and every non-presented candidate" / "under `rejected` with its reason." — `plugins/architect/skills/interview-protocol/SKILL.md:52-53`.
- **Why it matters:** D-001 was found and reported in the implementation session, before this revision (`bded20b`). "P-01 chose" can mean that a choice was offered there; no artifact of the change records that exchange. If one was offered, the two flat statements of §3 and §7 and "not presented to P-01" are a false record. The alternatives also carry no reason, which the fix of CR-12 asked for, so a later reader still cannot see why CHG-006 was preferred.
- **Suggested fix:** In §3, §7 and log `:75`, limit the statement as log `:72-73` does ("none presented by the conductor of this revision; none recorded before"). Add a short reason to each alternative, marked as the conductor's and not P-01's, or write "reason not recorded". P-01 confirms the choice at G1.
- **Status:** open

### CR-20 — §9 row 7 now includes `{{NAME}}`, but the evidence it cites for the README does not cover that key
- **Severity:** minor
- **Refs:** C006-REQ-106, C005-IF-003
- **Evidence:** "| An override with `{{DATE}}`, `{{KIND}}`, `{{TITLE}}` or `{{NAME}}` in its frontmatter or title line renders an empty or slug value at the upgrade, unlike the templates README says (E-117, E-131)" — `00-ideation/ideation.md:183`; E-131: "the placeholder table gives `{{TITLE}}`, `{{KIND}}`, `{{PROFILE}}` and `{{DATE}}` as the change title, kind, profile and ISO date" — `00-ideation/evidence/baseline-survey.md:707`; the README row for the key, which no survey entry cites: "| `{{SEQ}}`, `{{SLUG}}`, `{{NAME}}` | entity number, slug, entity title |" — `plugins/architect/templates/README.md:14`.
- **Why it matters:** The claim is right (the upgrade gives the slug, E-117; the README says entity title), but a reader who checks E-131 does not find `{{NAME}}`. Row 7 is the one risk row that P-01 is asked to accept at G1.
- **Suggested fix:** Add `plugins/architect/templates/README.md:14` beside E-131 in row 7.
- **Status:** open

## Rubric
Results for v0.4.0 (corrected text) on the reviewed set; rows outside it keep their earlier result.

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | pass (unchanged by the fixes) |
| ideation | I2 Goals measurable | pass: CR-16 resolved, every statement of G-6 has a check |
| ideation | I3 Non-goals and scope boundary explicit | pass: §5 and §4.2 unchanged by the fixes; OQ-3 sends a change of the error, which §5 does not allow, to P-01 |
| ideation | I4 Material decisions with ≥ 2 presented options | CR-19 for D-001: no options on record, disclosed in the log, §3 and §7 (CR-12 resolved), to be confirmed by P-01 at G1; the five Q-… rows keep their pass |
| ideation | I5 Open questions classified, with an owner | pass: CR-17 resolved; no blocking question is open |
| ideation | I6 Key risks and assumptions listed | pass: CR-13, CR-14 and CR-15 resolved |
| ideation | I7 Brownfield: baseline survey exists and is cited | pass (unchanged) |
| ideation | I8 Sources for external claims | pass: the fixes add no external claim |
| ideation | I9 Answers logged verbatim, including embedded instructions | pass: the sentence is identical in the Gate log, the log and §3, labelled as a report, and its instruction is extracted and applied |
| ideation | I10 Profile confirmed by P-01 | pass (unchanged) |
| brief | Key decisions consistent with P-01's verbatim answers | pass: no fix changes a decision |
| brief | Claims backed by the evidence they cite | CR-19, CR-20 (CR-13, CR-14 and CR-18 resolved) |
| brief | No unflagged requirement-level text that pre-empts the spec | pass: the caller choice is now left to the plan (CR-17 resolved) |
| brief | G-2 and Q-hashlf-01 consistent with C005-REQ-121 and survey Finding 2 | pass (unchanged) |
| brief | The five gaps of G-3 match Finding 3 | pass (unchanged) |
| stories, requirements, NFRs, acceptance, domain/interfaces/architecture, DoD and index, plan | all items | n/a: ideation phase; `10-spec/` and `20-plan/` are stale and not under review |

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

## Re-review notes (v0.4.0)
- **Cause of D-001.** Confirmed by reading: `upgradeToFull(dir)` with one argument (`src/cli/commands.ts:428`), the
  default `tpl = {}` (`src/workspace/upgrade.ts:175`), the one `resolveTemplate` call (`:120`), and the override root
  added only with `sddDir` (`src/workspace/templates.ts:59`); `createChange` passes it (`src/workspace/change.ts:75`).
- **Scope of §5 is enough.** `upgradeToFull` already takes `TemplateOptions` and hands it to `planUpgrade` (`:177`), so
  either design stays inside the two named functions. A grep outside `.sdd/`, `dist/` and `evals/` finds no second
  caller; the bundle holds the same one-argument call (`plugins/architect/scripts/sdd.mjs:14193`), so G-5's "G-1 and
  G-6" is right.
- **Counts.** 46 files under `plugins/architect/templates/full/`; the two maps and the `00-index.md` fallbacks name 14;
  32 are never read (non-goal 7).
- **No contract says the opposite.** A grep of `_templates` over `.sdd/_living/` and `.sdd/_archive/` finds C002-REQ-513,
  C002-REQ-514, the init folder list, C001-COMP-13 and C005-IF-003 §2; none excludes `change profile`.
- **E-150.** `git diff --stat 403a71e HEAD -- src plugins/architect/templates` lists `src/model/archive-task.ts` only
  (13 insertions, 5 deletions), as the entry says.
- **Other entries checked and right:** E-110 … E-113, E-117 … E-124, E-126 … E-128, E-130, E-131, E-133, E-134, E-137,
  E-138, E-146, E-148 and E-149.
- **No question for P-01.** The scope is decided (Gate log row "Revise"); the treatment of the other keys follows
  Q-scope-01, and P-01 accepts or changes non-goal 6 at G1 (CR-13).
- **Outside the set, for the conductor (not findings).** (1) By reading, an upgrade of a lite change that defines its
  capability with a heading, as `10-spec/spec.md:22` and `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:22` do, gives two
  definitions of that ID, the moved heading and the `id` of the shipped `stories.md` (TR-13). It happens today with no
  override and is a nearby gap, not part of D-001. (2) The one-line Serena offset that the survey corrects for E-28 is
  also in E-03 and E-04, and in the unchanged §8 item Marker: the calls are at `src/archive/plan.ts:106` and
  `src/lint/spec.ts:325`.

## Re-review notes (v0.4.0, corrected text)
- **§8 and OQ-3 read together.** §8 says that the comparison and rollback "(ERR-CLI-016) stay" (`00-ideation/ideation.md:167`)
  and OQ-3 asks whether that error stays (`:199`). This is not a contradiction: the direction is the default, and OQ-3
  sends a different answer to P-01.
- **§9 rows 5 and 6 read together.** "Another `id`" in `stories.md` can also be a new capability ID, which the upgrade
  refuses; row 6 covers that, and row 5 says "can" (`:181-182`).
- **Inference in row 5.** Survey row :526 marks the TR-12 case as inference; §6 says for the whole section that the
  behaviour of unusual overrides is inference (`:137`), so row 5 needs no label of its own.
- **Log entry outside a round.** The heading says "(no interview round)", the entry has the fields of the protocol, the
  phase is in-revision (`change.md:9`), and lint reports nothing.

## Why no further findings
- **Ideation readiness.** This check has two findings. The set was the text edited for CR-12 … CR-18, listed above. I
  compared each edit with its suggested fix and with the survey lines, code lines and template files it names; I
  compared the D-001 sentence in its three places word for word; I read each edit against §4.2, §5 and the Gate log row
  "Revise" and found no contradiction (notes above). The claims on the three keys, on the rule severities and on the
  sections changed since HEAD hold. What is left is the reach of one statement and one missing reference.
- **Other rubric sections.** Not applied: the phase is ideation, and `10-spec/` and `20-plan/` are stale.

## Verdict
**go**

- No blocker and no major. CR-12 … CR-18 are resolved; CR-14 leaves a survey note to the cartographer, which does not
  hold the gate.
- Two minors, both wording: CR-19 (reach of "no options presented", reasons of the alternatives) and CR-20 (README
  reference for `{{NAME}}`). Neither needs a question to P-01.
- Before G1, for the conductor: run `sdd trace 006 --write` (the listing still shows 3 markers, now 4), and name in the
  G1 message the three alternatives to fixing D-001 here (CR-12) and the effect of non-goal 6 (CR-13).
