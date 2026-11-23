---
artifact: critic-report
change: CHG-006
phase: 10-spec
reviewed_ids: [C006-US-103, C006-REQ-106, C006-REQ-108, C006-REQ-109, C006-REQ-110, C006-AC-106.1, C006-AC-108.1, C006-AC-109.1, C006-AC-110.1, C006-TS-115, C006-TS-116, C006-TS-120, C006-TS-121, C006-TS-122, C006-TS-123, C006-TS-124, C006-TS-125, C006-TS-126, C006-TS-127, C006-TS-128, C006-TS-129, C006-NFR-001, C006-DOD-001, C006-DOD-003, C006-DOD-004, C005-IF-003, C005-COMP-004, C005-COMP-005, C005-COMP-006, C005-COMP-011]
---
# Critic report — CHG-006 10-spec

**Focused re-review of the revision for goal G-6 (step 7, 2026-11-23).** It covers the IDs that the revision added or
changed and the IDs linked to them (`reviewed_ids`), the edits of the Context (Conventions, Story cut, Living home,
Current state, OQ-3), the coverage rows of C006-REQ-106, C006-REQ-108, C006-REQ-109 and C006-REQ-110, and the Interfaces
and Architecture notes edits (registry row and delta of C005-IF-003, row ERR-CLI-016, Touched components, flow F2,
Cross-cutting concerns, Constraints, As-is to to-be). C006-REQ-105 and C006-REQ-107, which C006-US-103 also lists, did
not change and were not reviewed again.

**Check of the fixes (step 7 re-run, 2026-11-23).** It covers CR-32 to CR-38 and the edits made for them: C006-REQ-108,
C006-REQ-109 and C006-REQ-110 with C006-TS-120 to C006-TS-129, their coverage rows, the Story cut, OQ-3, and the
Interfaces and Architecture notes edits. In CR-32 to CR-38 the line numbers of `spec.md` are those of the text reviewed
first, and those in a Status line are those of the text checked now.

**Read.** `git diff HEAD` of `spec.md` and `dod.md`; ideation v0.4.0; the survey section "Revision D-001"; C001-REQ-119,
C002-REQ-513 and C002-REQ-514 in `_living/`; C005-IF-003 and the component catalogue in the CHG-005 archive; C002-IF-007
in the CHG-002 archive. Code, only to confirm claims, at commit `148613d`, which equals HEAD for `src/`, the templates and
the bundle (`git diff 148613d HEAD --stat` is empty): `src/workspace/upgrade.ts`, `src/workspace/templates.ts`,
`src/workspace/change.ts`, `src/model/graph.ts`, `src/model/ids.ts`, `src/model/blocks.ts`, `src/model/frontmatter.ts`,
`src/io/atomic.ts`, `src/cli/run.ts`, `src/cli/errors.ts`, `src/cli/commands.ts:419-432`, `src/cli/template-cmd.ts`,
`src/gate/hash.ts`, the 14 shipped full templates and the lite templates. For the check of the fixes also
`src/lint/rules/tr-12.ts`, `src/io/paths.ts`, and C001-REQ-717, C001-REQ-718 and C005-REQ-101 in `_living/`. Nothing was
run but `sdd` and `git`.

**Tools.** `sdd lint 006 --phase 10-spec --json`: 13 errors (TR-06 on C006-REQ-108 to C006-REQ-110, TR-08 on C006-TS-120
to C006-TS-129), 0 warnings, 0 info. All 13 come from the stale plan; I found no other cause. `sdd trace 006`: TR-01 3/3,
TR-02 10/10, TR-03 10/10, TR-04 1/1, TR-05 10/10 and 1/1. Both give the same result in the check of the fixes.

**Numbering.** New findings start at CR-32. CR-19 to CR-31 are taken in the ideation and plan reports of this change, so
CR-32 is the next number that is free in all three, and "critic CR-32" in an artifact has one meaning. The check of the
fixes adds CR-39 and CR-40.

## Summary
Open findings, current state:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

| Finding | Severity | Status |
|---|---|---|
| CR-12, CR-13 | major | resolved before the G2 approval of 2026-11-23 |
| CR-14, CR-15, CR-16, CR-17 | minor | resolved before the G2 approval of 2026-11-23 |
| CR-18 | minor | resolved in the approved text (checked now) |
| CR-32, CR-33 | major | resolved (check of the fixes) |
| CR-34, CR-35, CR-36, CR-37, CR-38 | minor | resolved (check of the fixes) |
| CR-39, CR-40 | minor | open |

**Result.** All seven findings of this revision are resolved, and no blocker or major finding is open. The two open
findings are one-line wording edits in `spec.md`; neither needs code, a new requirement or a question to P-01, so
neither stands in the way of G2.

## Findings

### CR-32 — C006-REQ-110 bundles the refusal with a restore contract of three parts, and no scenario verifies the form of a restored file
- **Severity:** major
- **Refs:** C006-REQ-110, C006-AC-110.1, C006-TS-127, C006-TS-129
- **Evidence:** "THEN THE sdd CLI SHALL refuse with error `ERR-CLI-016`, naming at least one such ID, and exit code 3, the change keeping every file and gaining none: `change.md`, the lite files that the command splits and any file already at a path that it writes keep their lines, as UTF-8 text with LF line endings and no byte order mark, and every other file keeps its bytes." — `10-spec/spec.md:263` (one sentence of 126 words with the trigger); the only step on files: "And the folder ".sdd/001-export-to-csv" holds the same files as before the run, each with the same content, and no other file" — `10-spec/spec.md:763`, for a change that `sdd change new` created (`:758`), whose files have LF line endings and no byte order mark; "The restore and the reading of fenced lines are read from the code, not run." — `10-spec/spec.md:264`; the form is stated already: "THE sdd CLI SHALL write every `.sdd/` file as UTF-8 without BOM with LF line endings." — `.sdd/_archive/001-architect-agent-suite/10-spec/30-nfr/nfr.md:226` (C001-NFR-404); in the code the refusal is "throw new CliError("ERR-CLI-016", { detail });" — `src/workspace/upgrade.ts:200`, and the restore is the `catch` block — `src/workspace/upgrade.ts:202-207`.
- **Why it matters:** One SHALL carries four outcomes: (1) error, ID and exit code; (2) the same set of files; (3) the form of the restored files; (4) the bytes of the other files. (1) and (2) to (4) are different code and can fail apart (R1). (1) with (2) reads as one refusal, as in C005-REQ-117: "THEN THE sdd CLI SHALL refuse with exit code 2 and write no file." — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:342`. (3) does not: it says how a refused command rewrites a CRLF file. G-6, ideation §8 and OQ-3 do not ask for it, it repeats C001-NFR-404, and no row can tell it from its opposite, because every fixture is LF. The same holds for "any file already at a path that it writes": no row has such a file. After the archive, `_living/` would hold Must outcomes without a test.
- **Suggested fix:** Keep the trigger and end the statement with one grouped outcome, for example: "… and exit code 3, the change then holding the same files with the same lines as before the command." Leave line endings, byte order mark and U+FFFD to the Rationale, which has them already, with C001-NFR-404. No split is needed, and the limit of ten requirements (`10-spec/spec.md:35-36`) allows none. If a shorter trigger is wanted too, see CR-35.
- **Status:** resolved (check of the fixes, 2026-11-23): the statement ends with the one grouped outcome "and exit code 3, the change then holding the same files with the same lines as before the command" (`10-spec/spec.md:269`), the form of a restored file is only in the Rationale (`:270`), and every row of C006-TS-127 runs with a file at a path that the upgrade writes (`:783`, `:788`)

### CR-33 — For a `change.md` with CRLF line endings or a byte order mark, the unchanged code refuses without naming an ID, so C006-REQ-110 does not hold where its form clause applies
- **Severity:** major
- **Refs:** C006-REQ-110, C006-AC-110.1, C001-REQ-119
- **Evidence:** "naming at least one such ID, and exit code 3" and "`change.md`, the lite files that the command splits and any file already at a path that it writes keep their lines, as UTF-8 text with LF line endings and no byte order mark" — `10-spec/spec.md:263`; the raw text is read at "const changeText = readFileSync(changeMd, "utf8");" — `src/workspace/upgrade.ts:184`, and edited at "writeTextAtomic(changeMd, setFrontmatterValue(changeText, "profile", "full"));" — `src/workspace/upgrade.ts:192`, one line before the comparison starts with "const after = snapshot(buildChangeGraph(dir));" — `src/workspace/upgrade.ts:193`; that edit does "const lines = text.split("\n");" and "if (lines[0] !== "---") throw new Error("no frontmatter");" — `src/workspace/change.ts:44-45`; and "new CliError("ERR-CLI-016", { detail: e instanceof Error ? e.message : String(e) });" — `src/cli/run.ts:107`.
- **Why it matters:** For a `change.md` as the sdd CLI writes it, "LF line endings and no byte order mark" says nothing. The clause makes a difference only for a CRLF or BOM `change.md`, and there the upgrade stops at line 192 with "Internal error: no frontmatter" and exit code 3, with or without an override, before it compares any ID (read from the code, not run). The refusal then names no ID. C001-CON-09 puts such a file outside the contract, so G-6 does not cause it. But a tester who takes the rows from the statement writes a CRLF `change.md` row that fails, and the function that would have to change is outside ideation §5. This is a statement that the code does not meet, in a change whose purpose is an exact match.
- **Suggested fix:** With the fix of CR-32 the clause goes. Add to the statement or the Rationale that `change.md` has the form of C001-NFR-404, and say why: on another form the upgrade fails earlier, as today, whatever the override holds (`src/workspace/change.ts:44-45`). Do not widen the fix to that function (ideation §4.2 item 3, §5).
- **Status:** resolved (check of the fixes, 2026-11-23): the form clause is gone, and the trigger holds only where the command "would upgrade a change with the shipped templates alone" (`10-spec/spec.md:269`), which leaves such a `change.md` out; the Rationale names the case and the stop with the detail `no frontmatter` (`:270`), as the code has it

### CR-34 — Parts that the spec states, or says are confirmed, have no acceptance row: three exemptions of C006-REQ-110, a CRLF override for C006-REQ-109, and the no-override upgrade beyond one file
- **Severity:** minor
- **Refs:** C006-REQ-109, C006-REQ-110, C006-REQ-108, C006-TS-122, C006-TS-124, C006-TS-127, C006-TS-128
- **Evidence:** the trigger: "those with `generated: true` in their frontmatter left out, define an ID, or reference one outside backticks, double quotes, fenced code blocks and the frontmatter key `id`" — `10-spec/spec.md:263`; the rows: "TS-127 (rows of a short form and of an ID that the change holds only inside backticks or double quotes); TS-128 (IDs that are not new, or are not written)" — `10-spec/spec.md:816`; the consequences that no row shows: "so an ID that the change holds only in `80-traceability.md` or `85-open-items.md` counts as new", "where an ID held only in one counts as new" (fenced code blocks) and "a frontmatter `id` that defines nothing is no reference" — `10-spec/spec.md:264`; for C006-REQ-109, "The frontmatter runs from a first line `---` to the next line `---`" — `10-spec/spec.md:255`, while the only CRLF row is the lite file: "| CRLF    | the template override" — `10-spec/spec.md:741`; for C006-REQ-108, "With no override the files are those of today; that is read from the code, not run (assumption D-001 of ideation §10), and C001-TS-125 and the acceptance confirm it." — `10-spec/spec.md:246`, while the rows without any override look at one file only: "| no file under ".sdd/_templates/"" — `10-spec/spec.md:679` (also `:705`, `:742`), and C001-TS-125 compares no frontmatter or title line (`tests/integration/cap01/TS-125.test.ts:75-98`).
- **Why it matters:** The code of C006-REQ-109 and C006-REQ-110 does not change, so no row is needed to build it, hence minor. But CHG-006 exists to pin such behaviour. A later change of the graph reader (generated files, fences, the `id` key) or of `splitFrontmatter` would break a stated part and no test would fail. A generated `80-traceability.md` is in every change that ran `sdd trace --write`, and an override saved with CRLF is ordinary on REF-WIN. For the no-override case, "confirm" claims more than the rows show.
- **Suggested fix:** C006-TS-127: one row for an ID that the change holds only in a fenced code block, one for an ID only in a file with `generated: true`. C006-TS-128: one row with the frontmatter `id` replaced by an undefined ID of a type that defines nothing there (for example "id: C001-REQ-909" in `problem-and-goals.md`), written and accepted. C006-TS-124 or C006-TS-123: one override with CRLF line endings, one that begins with a byte order mark. C006-TS-122 row 1: check the artifact line and the title of all 14 files, or replace "confirm" by what the rows check. Name the rows in the coverage cells.
- **Status:** resolved (check of the fixes, 2026-11-23): C006-TS-127 rows 10 and 11 (`10-spec/spec.md:800-801`), C006-TS-128 rows 8 and 9 (`:822-823`), C006-TS-124 rows 12 and 13 (`:750-751`) and C006-TS-121 rows 14 to 27, all 14 files without any override (`:674-687`); the coverage cells name them (`:846-848`). Each row gives its stated result in the code as read

### CR-35 — The comparison also refuses an override that makes IDs or Statement and Pattern texts disappear; no requirement states it, and three sentences say that only a new ID is refused
- **Severity:** minor
- **Refs:** C006-REQ-109, C006-REQ-110, C001-REQ-119
- **Evidence:** "an override that sets that key takes its file, moved text included, out of the comparison" — `10-spec/spec.md:264`; "C006-REQ-109 states which parts of a template are" / "written, whatever the template holds." — `10-spec/spec.md:114-115`; "Nothing checks the parts (ideation §4.2 item 6)" — `10-spec/spec.md:255`; "parts of C006-REQ-109 limit what reaches a file, the comparison refuses a new ID (C006-REQ-110)" — `10-spec/spec.md:1087`; the code: "if (file.generated) return file;" — `src/model/graph.ts:145`, "const lost = before.ids.filter((id) => !after.ids.includes(id));" — `src/workspace/upgrade.ts:194`, "const changed = [...before.texts].filter(([k, v]) => after.texts.get(k) !== v).map(([k]) => k);" — `src/workspace/upgrade.ts:196`.
- **Why it matters:** The file leaves the graph after the upgrade, but its text was in the graph before. Take the scaffold of C006-TS-120 and an override of `requirements.md` with the added line `generated: true`: the Statement and Pattern of `C001-REQ-101` are missing afterwards, so the upgrade is refused with ERR-CLI-016 and "changed `C001-REQ-101:Statement` …", although no ID is new (read from the code, not run). By C006-REQ-108 and C006-REQ-109 the file should be written. The override is unusual and nothing is lost, hence minor; it belongs to the same row of risks as ideation §9 row 6.
- **Suggested fix:** Either generalise the trigger of C006-REQ-110 to what the guard compares, which also shortens it: the parts taken from overrides would change the set of IDs that the Markdown files of the change define or reference, or a Statement or Pattern text (the reading rules then stay in the Rationale). Or keep the trigger and correct the Rationale: such an override is refused as lost or changed when its moved text holds an ID or a requirement found nowhere else. Adapt OQ-3 and the Cross-cutting bullet in both cases.
- **Status:** resolved (check of the fixes, 2026-11-23), one sentence of C006-US-103 apart (CR-39): the trigger covers the set of IDs and the Statement and Pattern texts (`10-spec/spec.md:269`); OQ-3 (`:115-121`), C006-REQ-109 (`:261`), the Domain notes, the delta to C005-IF-003, the row ERR-CLI-016, flow F2 and the Cross-cutting bullet (`:1119-1121`) follow; C006-TS-127 rows 12 and 13 and C006-TS-128 row 10 pin it

### CR-36 — C006-REQ-108 leaves a linked override to `sdd template show`, whose living requirement C002-REQ-514, as worded, refuses it; C006-TS-122 expects the shipped template
- **Severity:** minor
- **Refs:** C006-REQ-108, C006-TS-122, C002-REQ-513, C002-REQ-514
- **Evidence:** "as `sdd template show full/<path>` does: from the template override `.sdd/_templates/full/<path>` if the repository has one, and otherwise from the templates shipped with the sdd CLI" — `10-spec/spec.md:245`; "an override that is no file, or whose real path leaves `.sdd/_templates/full/`, is not used, and the shipped template is (E-126; C002-REQ-514)" — `10-spec/spec.md:246`; the row: "| ".sdd/_templates/full/10-spec/10-context" as a link to a folder outside ".sdd/_templates/full/" that holds the house template under the name "problem-and-goals.md" |" — `10-spec/spec.md:682`, with "Then the exit code is 0" — `10-spec/spec.md:674`; the living text: "IF `sdd template show` names a path that resolves outside the profile's template folder after normalising `..` segments and links, or a template that exists neither under `.sdd/_templates/` nor among the templates shipped with the CLI, THEN THE sdd CLI SHALL exit with code 2 and error `ERR-CLI-019`" — `.sdd/_living/CAP-cli-distribution.md:88`; the rule that the row tests: "a candidate whose normalised or real path leaves its profile folder (`.sdd/_templates/<profile>/` or the shipped `templates/<profile>/`) is not used" — `.sdd/_archive/002-multi-platform-targets/10-spec/50-interfaces/sdd-cli-delta.md:59` (C002-IF-007).
- **Why it matters:** The code falls back to the shipped template (`src/workspace/templates.ts:144-149`), so the row is right. But after the archive a reader has two living sentences for this state: C006-REQ-108 sends him to `sdd template show`, and C002-REQ-514 says exit 2 with ERR-CLI-019 for a path that leaves the folder through a link. The fallback is only in the code and in an archived interface, and C002-REQ-514, the requirement cited for it, does not state it. "If the repository has one" does not decide it either: a file behind the link is a file at that path.
- **Suggested fix:** Put the condition into the statement: "… if the repository has one, a file whose real path lies inside `.sdd/_templates/full/`, and otherwise …". In the Rationale cite C002-IF-007 and E-126 for the fallback, and C002-REQ-514 only for the confinement.
- **Status:** resolved (check of the fixes, 2026-11-23): the statement names the condition itself, "if that is a file which, with links resolved, lies inside the folder `.sdd/_templates/full/`, and otherwise from the templates shipped with the sdd CLI" (`10-spec/spec.md:251`), and no longer refers to `sdd template show`; the Rationale cites C002-IF-007 and E-126 for the fallback (`:252`); C006-TS-120 row 15 and C006-TS-122 row 3 pin both sides of a link

### CR-37 — C006-REQ-109 says that moved text stays unchanged line by line, but the heading line of an unmapped section is rebuilt: closing `#` and repeated spaces are dropped, and a blank line is added
- **Severity:** minor
- **Refs:** C006-REQ-109, C006-TS-125, C006-TS-126
- **Evidence:** "ahead of the text moved from the lite file, which stays unchanged line by line" — `10-spec/spec.md:254`; the exceptions it names: "because the upgrade writes LF line endings and leaves out the blank lines at the start and the end of a moved section" — `10-spec/spec.md:255`; G-6: "The text moved from" / "the lite files stays as it is" — `00-ideation/ideation.md:95-96`; the code: "else append("10-spec/00-index.md", spec.status, `## ${s.heading}\n\n${s.body}`);" — `src/workspace/upgrade.ts:132` (the same form at `:138` and `:160`), with the heading text of "const HEADING = /^(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/;" — `src/model/blocks.ts:41`; the row: "the two added sections "## Glossary" with the line "CSV: comma-separated values." and "## Appendix" with the line "Export samples."" — `10-spec/spec.md:747`.
- **Why it matters:** The heading line of a section that goes to `00-index.md` or `70-dod.md` is moved text (C006-TS-126 expects it). By reading, `## Notes on C#` is written as `## Notes on C`, `## Glossary ##` and `##  Glossary` as `## Glossary`, and a blank line is added after the heading when it had none. The unchanged code therefore does not meet the statement for such a heading, and planUpgrade() is outside the two functions of ideation §5. Rare and small, hence minor.
- **Suggested fix:** Name it as the third exception, in the statement or beside the other two in the Rationale: the heading line of a section without a file of its own is written as `## ` and its heading text, followed by a blank line (`src/workspace/upgrade.ts:132`, `:138`, `:160`; `src/model/blocks.ts:41`).
- **Status:** resolved (check of the fixes, 2026-11-23): the statement says "whose lines, level-2 headings apart, stay unchanged" (`10-spec/spec.md:260`), the Rationale says how such a heading line is written (`:261`), and C006-TS-125 pins a level-1 and a level-3 heading line as unchanged (`:756`)

### CR-38 — The Story cut justifies the lite form with two of the three profile measures; the third, touched modules, grows with G-6 and is not mentioned
- **Severity:** minor
- **Refs:** C006-US-103, C006-CAP-01
- **Evidence:** "Three stories keep the change within the lite threshold of `../../_constitution/constitution.md` § Profile thresholds." / "D-001 is a departure from C005-IF-003 §2, so C006-US-103 takes G-6; a fourth story would exceed that threshold. With" / "G-6 the change has ten requirements, the lite limit of the same section." — `10-spec/spec.md:34-36`; the section: "A change is proposed as **lite** when all of these hold; otherwise **full**:" and "| Touched modules | ≤ 2 |" — `.sdd/_constitution/constitution.md:78`, `:84`; Touched components: C005-COMP-006 "modified" (`10-spec/spec.md:971`), C005-COMP-004 and C005-COMP-005 "modified (candidate)" (`:973`, `:974`), C005-COMP-002 "modified" (`:976`), C005-COMP-011 "modified" (`:977`); "- **Priority:** Must · **Size hint:** L" — `10-spec/spec.md:146`.
- **Why it matters:** The paragraph uses the thresholds as the reason to put G-6 into C006-US-103 (now six requirements, size L) and to stop at ten requirements, a limit that also shapes C006-REQ-110 (CR-32). The measure that G-6 changes is left out: `src/` goes from one edited module to two, and the skill and the tests come on top, so whether the limit still holds depends on what counts as a module. The thresholds govern the proposal, and P-01 chose lite and approved G-6 at G1, so this blocks nothing; but P-01 reads the paragraph at G2 as saying that the change is inside the lite limits.
- **Suggested fix:** Add one sentence: which modules the change now edits, how they count against the limit of 2, and that the profile stays lite by P-01's choice. Name it in the G2 message.
- **Status:** resolved (check of the fixes, 2026-11-23): the Story cut names the third measure, counts two components of `src/` and four in all, and says why the profile stays lite (`10-spec/spec.md:36-41`). The G2 message is the conductor's part

### CR-39 — C006-US-103 still says that the comparison refuses an override that brings a new ID, the part of C006-REQ-110 before the fix of CR-35
- **Severity:** minor
- **Refs:** C006-US-103, C006-REQ-110
- **Evidence:** "and the comparison that the upgrade already makes refuses an override that brings a new ID (C006-REQ-110; OQ-3, Context, Open questions)" — `10-spec/spec.md:153`; the requirement it cites: "would alter the set of IDs that the change defines or references, as the lint reads them (C001-REQ-717, C001-REQ-718), or the Statement or Pattern text of one of them" — `10-spec/spec.md:269`.
- **Why it matters:** The sentence is true but gives one of the three refusals, and it is the only place left with the narrower words; the other places that cite C006-REQ-110 for an override say "changes the IDs or the requirement texts". P-01 reads the story first at G2.
- **Suggested fix:** Write "refuses an override that changes the IDs or the requirement texts of the change (C006-REQ-110; OQ-3, Context, Open questions)".
- **Status:** open

### CR-40 — C006-REQ-110 names an ID that would "have another text", but in the one text case that its acceptance pins the ID has no text left
- **Severity:** minor
- **Refs:** C006-REQ-110, C006-TS-127
- **Evidence:** "naming at least one ID that would be new, be lost or have another text" — `10-spec/spec.md:269`; "a lost ID and another Statement or Pattern text" — `10-spec/spec.md:117`; the row: "| Statement and Pattern texts taken away, the ID still referenced elsewhere |" — `10-spec/spec.md:803`, which expects `C001-REQ-101` in the message; the code: "filter(([k, v]) => after.texts.get(k) !== v)" — `src/workspace/upgrade.ts:196`, where a missing text counts as a difference.
- **Why it matters:** In that row the ID is not new, not lost (the acceptance table and the plan still reference it), and its text is gone, not another one. Read by the word, the outcome then asks for no name, while the trigger ("would alter … the Statement or Pattern text") holds and the row checks the name. The meaning is recoverable, hence minor; the words come with the fix of CR-35.
- **Suggested fix:** Use the verb of the trigger: "naming at least one ID that would be new, be lost or have its text altered", and in OQ-3 "a lost ID and an altered Statement or Pattern text".
- **Status:** open

## Earlier findings
CR-12 to CR-17 are from the first review, CR-18 from the first re-review, both of 2026-11-23; line numbers are those of
the text reviewed then. Their rubric tables, the evidence of each resolution and the notes are in the report at commit
`0be4891` (the G2 approval).

### CR-12 — C006-REQ-101 does not say which line is the `Archive task` field; read with the glossary "Field line", its "exactly when" contradicts the unchanged field reader
- **Severity:** major
- **Refs:** C006-REQ-101, C006-AC-101.1, C006-US-101
- **Evidence:** "THE sdd CLI SHALL count a task section of the change's `20-plan/plan.md` as carrying the archive-task marker exactly when the section has an `Archive task` field whose value is `true`" — `10-spec/spec.md:159`; the defined term: "that begins, at its first character, with `- **`, a field name and `:**`, such as `- **Done when:**`; it is a field line of the field it names. An indented bullet, such as the checkbox line `  - [ ] CSV header written`, is no field line (C005-REQ-127)" — `.sdd/_constitution/glossary.md:173`; the reader both callers use accepts any indentation and a `*` bullet: "const FIELD = /^\s*[-*] \*\*([^*]+?):\*\*\s?(.*)$/;" — `src/model/blocks.ts:42`; both readers take the first matching field: "const field = (name: string) => n.fields.find((f) => f.name.toLowerCase() === name.toLowerCase())?.value;" — `src/archive/plan.ts:105`, and "archiveTask: liteMarked(n.fields.find((f) => f.name.toLowerCase() === ARCHIVE_TASK_FIELD.toLowerCase())?.value)," — `src/lint/spec.ts:325`; `sdd task set` uses the glossary form instead: "const FIELD_LINE = /^- \*\*[^*]+:\*\*/;" — `src/tracking/task.ts:87`; the reader stays: "`fullMarked()`, the lint's task reader `tasks()`, LINT-TASK-005 and the lint's own change selection (rule L4) keep their code" — `10-spec/spec.md:671`; every row writes the column-1 form only: "with Status "todo" and the field line "- **Archive task:** " followed by <value>" — `10-spec/spec.md:231`. No evidence entry (E-01 … E-70) names `src/model/blocks.ts`.
- **Why it matters:** The statement fixes the value rule exactly but leaves its input open, and the code has three notions of a field line (any-indent `-` or `*` bullet for the readers, column-1 `- ` for `task set` and the glossary, exact prefixes for the hash). A tester who reads "field" with the glossary writes `* **Archive task:** true` or `  - **Archive task:** true` and expects "unmarked", but both readers mark it before and after this change. A section with two fields, `false` then `true`, "has an `Archive task` field whose value is `true`", yet both readers take the first and leave it unmarked. In `_living/` the statement is meant to "read on its own" (Context, Living home), so the gap persists after the archive, in a change whose purpose is an exact match between contract and code.
- **Suggested fix:** State the field form in C006-REQ-101 as the readers apply it, which keeps the shared reader out of scope (ideation §5): for example "… exactly when the first line of the section that begins, after any indentation, with `-` or `*`, a space and `**Archive task:**` (name in any letter case) carries a value that …", or avoid the word "field" and define the line in the statement. Add an evidence entry for `src/model/blocks.ts:42` and the first-match lookups (`src/archive/plan.ts:105`, `src/lint/spec.ts:325`), and add rows to C006-TS-101 and C006-TS-103 for `* **Archive task:** true` and an indented `  - **Archive task:** true`, plus one C006-TS-102/C006-TS-104 row for two fields (`false`, then `true`). If the spec instead wants the glossary form, that changes the shared field reader, which is outside ideation §5 and would need P-01.
- **Status:** resolved (re-review 2026-11-23; evidence in the report at commit `0be4891`)

### CR-13 — No acceptance row discriminates the "trim after each removal" of C006-REQ-101 from a single final trim
- **Severity:** major
- **Refs:** C006-REQ-101, C006-AC-101.1, C006-TS-101, C006-TS-103
- **Evidence:** "once the value is trimmed and its wrappers are then removed from the outside in with a trim after each removal" — `10-spec/spec.md:159`; the only space rows: "| "` true `"     | spaces just inside backticks                      |" — `10-spec/spec.md:251` and "| "** true **"   | spaces just inside two asterisks                  |" — `10-spec/spec.md:252` (the same values at `:303-304`); the claim they support: "Every paired form marked today stays marked, among them the `` `**TRUE**` `` of C005-TS-144 (E-37) and spaces inside a wrapper (ideation §8; critic CR-11)." — `10-spec/spec.md:106`; today's reading: "return typeof value === "string" && value.replace(/[*`]/g, "").trim().toLowerCase() === "true";" — `src/model/archive-task.ts:18`.
- **Why it matters:** An implementation that trims, strips pairs while it can and trims once at the end passes every row of C006-TS-101 … C006-TS-104: `` ` true ` `` becomes ` true `, stops, and the final trim gives `true`; `** true **` becomes `* true *`, then ` true `, and the same. The two rules differ only when a space stands between nested wrappers. `` ` **true** ` `` is marked today (all `*` and backticks removed, then trimmed) and under the stated rule (` **true** ` is trimmed to `**true**`, then `true`). With the final-trim-only variant it stops at ` **true** ` and is unmarked, so the task blocks its own archive. That is the regression ideation CR-11 asked to prevent. The rule element is stated, but the acceptance does not pin it, and the US-101 claim above is unverified for this case.
- **Suggested fix:** Add marked rows that need a trim between removals, such as `` ` **true** ` `` (spaces between backticks and asterisks) and `** _true_ **`, to C006-TS-101 and C006-TS-103, and name them in the boundary cell of the C006-REQ-101 coverage row.
- **Status:** resolved (re-review 2026-11-23; evidence in the report at commit `0be4891`)

### CR-14 — The evidence spans of the marker callers (E-03, E-04, E-07) name the line before the call, and the Architecture table and the drift check repeat them
- **Severity:** minor
- **Refs:** C006-REQ-101, C006-REQ-102, C005-COMP-006, C005-COMP-007
- **Evidence:** "**E-03** `src/archive/plan.ts:105` › `preconditionTasks()` — calls `liteMarked(field(ARCHIVE_TASK_FIELD))` for each lite task section" — `00-ideation/evidence/baseline-survey.md:230`; "**E-04** `src/lint/spec.ts:324` › `tasks()` — calls `liteMarked` on the `Archive task` field of a lite task to set `archiveTask`; the full branch at line 315 calls `fullMarked`" — `00-ideation/evidence/baseline-survey.md:234`; "**E-07** `src/archive/plan.ts:115` › `preconditionTasks()` — calls `fullMarked(t)`" — `00-ideation/evidence/baseline-survey.md:246`; cited as "E-04 (`src/lint/spec.ts:324` › `tasks()`, layer: serena)" — `10-spec/spec.md:671` and "E-03 (`src/archive/plan.ts:105` › `preconditionTasks()`, layer: serena); E-07 (`src/archive/plan.ts:115` › `preconditionTasks()`, layer: serena)" — `10-spec/spec.md:672`; "**No evidence entry E-01 … E-45 has drifted.** Every file and line the entries name is byte-identical at HEAD." — `10-spec/evidence/spec-evidence.md:29`, while its own table gives "`src/archive/plan.ts:106`" — `10-spec/evidence/spec-evidence.md:45`. The calls are at "marked: liteMarked(field(ARCHIVE_TASK_FIELD)) };" — `src/archive/plan.ts:106`, "marked: fullMarked(t) };" — `src/archive/plan.ts:116`, "archiveTask: liteMarked(" — `src/lint/spec.ts:325`, "archiveTask: fullMarked(fm)," — `src/lint/spec.ts:316`.
- **Why it matters:** The lines are byte-identical, but they never held the calls: `src/` has not changed since `403a71e`, and E-03's disclosure "Serena lines are 0-based in the raw result, converted to 1-based here" (`baseline-survey.md:233`) suggests the conversion was skipped. The DOD-G-04 reviewer and the implementer follow these spans to the two lines that C006-REQ-101 changes the meaning of. The drift check called them verified, and the evidence file now gives two different lines for the same call.
- **Suggested fix:** In the Architecture table (`spec.md:671-672`), cite `src/archive/plan.ts:106`, `src/archive/plan.ts:116`, `src/lint/spec.ts:325` and `src/lint/spec.ts:316`. Add a correction note to `evidence/spec-evidence.md` (as for E-51) that E-03, E-04 and E-07 are one line early. The approved survey stays as it is.
- **Status:** resolved (re-review 2026-11-23; evidence in the report at commit `0be4891`)

### CR-15 — C006-TS-112 and C006-TS-113 assert "no file … differs", which C006-REQ-105 does not state
- **Severity:** minor
- **Refs:** C006-REQ-105, C006-TS-112, C006-TS-113
- **Evidence:** "THEN THE sdd CLI SHALL refuse with error `ERR-CLI-002` and exit code 2." — `10-spec/spec.md:195`; "And no file under ".sdd/" differs from its content before the run" — `10-spec/spec.md:443` and `:462`; the precedent for the same kind of refusal: "THEN THE sdd CLI SHALL refuse with exit code 2 and write no file." — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:342` (C005-REQ-117).
- **Why it matters:** Five of the eight command rows per outline are writing invocations (`stale check`, `id next`, `task set`, `archive`). The scenarios check an outcome that the requirement does not promise. If they fail on a write, the requirement still holds, and in `_living/` the requirement reads weaker than its acceptance.
- **Suggested fix:** Extend the statement to "… SHALL refuse with error `ERR-CLI-002` and exit code 2 and write no file", one grouped outcome verified together, as in C005-REQ-117. Alternatively, drop the step from both outlines.
- **Status:** resolved (re-review 2026-11-23; evidence in the report at commit `0be4891`)

### CR-16 — C006-REQ-102 names "the YAML boolean `true`" without the YAML schema; the `yes` row depends on it and no row pins `True`/`TRUE`
- **Severity:** minor
- **Refs:** C006-REQ-102, C006-TS-105, C006-TS-106, C006-TS-107
- **Evidence:** "exactly when its frontmatter key `archive_task` holds the YAML boolean `true`." — `10-spec/spec.md:168`; "The value `false`, the string `"true"` and the string `yes` are therefore no marker" — `10-spec/spec.md:169`; "| archive_task: yes      | string           |" — `10-spec/spec.md:355`; the parser: "import { parse as parseYaml } from "yaml";" — `src/model/frontmatter.ts:2`, version ""yaml": "^2.9.1"" — `package.json:31`.
- **Why it matters:** `yes` is a string only under YAML 1.2. Under YAML 1.1 it is the boolean true, so the row's expectation follows from the parser, not from the statement. Under the YAML 1.2 core schema of that parser, `archive_task: True` and `archive_task: TRUE` are the boolean true and mark the task. G-3(b) is worded "a marker value other than `true` keeps the task blocking", so a tester could write a `TRUE` row expecting ERR-CLI-009 and see the archive pass. The full marker is unchanged (ideation §4.2 item 4), so the gap is one of statement and acceptance only.
- **Suggested fix:** In C006-REQ-102, say "the boolean `true` of the YAML 1.2 core schema (`true`, `True`, `TRUE`)", or name the schema in the Rationale. Add a marked row `archive_task: TRUE` (turn C006-TS-105 into an outline).
- **Status:** resolved (re-review 2026-11-23; evidence in the report at commit `0be4891`)

### CR-17 — C006-TS-118 verifies the target generator, which C006-REQ-107 does not state, yet it reaches `_living/` under C006-REQ-107
- **Severity:** minor
- **Refs:** C006-REQ-107, C006-AC-107.1, C006-TS-118
- **Evidence:** "THE source plugin SHALL state in its interview-protocol skill that interview rounds are numbered from 1 per log file." — `10-spec/spec.md:213`; "When the target generator builds the Copilot and the OpenCode packages from it" / "Then the interview-protocol skill of each package and the conductor body that inlines it contain "numbered from 1 per log file"" — `10-spec/spec.md:527-528`; "| C006-REQ-107 | TS-117 | TS-118 |" — `10-spec/spec.md:540`; "the generated packages in `dist/`, which" / "take the skill sentence at the next `npm run generate` (E-67)." — `10-spec/spec.md:680-681`; the archive appends each AC block to its requirement's entry: "for (const ac of acs.get(m[1]!) ?? []) entry.push("", ...ac);" — `src/archive/plan.ts:85`.
- **Why it matters:** If the generator stopped copying the skill text, C006-REQ-107 would still hold, but C006-AC-107.1 would fail. That copying is target-generator behaviour of CHG-002, which the wiring test already pins (E-69). After the archive, `_living/CAP-0-1-1-fixes.md` holds a generator scenario under a skill-wording requirement.
- **Suggested fix:** Drop C006-TS-118 and rely on the existing wiring test (E-69), or keep it as a DoD check of the generated packages (`dod.md`) rather than as a scenario of C006-REQ-107. Update the coverage row (alternate column) to match.
- **Status:** resolved (re-review 2026-11-23; evidence in the report at commit `0be4891`)

### CR-18 — C006-REQ-101 says where its section ends, not which heading opens it; "task section" opens at level 2 or a short ID, the readers only at level 3 or 4 with a full ID
- **Severity:** minor
- **Refs:** C006-REQ-101, C006-AC-101.1, C005-REQ-113
- **Evidence:** "THE sdd CLI SHALL count a task section of the change's `20-plan/plan.md` as carrying the archive-task marker exactly when the section's first line that begins" and "the section runs from the line after the task's heading line to the line before the next heading with as many or fewer `#` characters, or to the end of the file" — `10-spec/spec.md:159`; the comparison stops at the end bound: "and the section is wider than the task section of C005-IF-005 §2, which also ends a level-3 task section at a level-4 heading" — `10-spec/spec.md:160`; the only definition of the term: "- **Task section:** from a heading line of level 2, 3 or 4 whose text starts with a task ID (`C<NNN>-T-<seq>` or" / "`T-<seq>`) to the line before the next heading line of level 1 to 4, or to the end of the file." — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1683-1684`, which the glossary points to: "A line of a task section (bounds: C005-IF-005 §2)" — `.sdd/_constitution/glossary.md:173`; the hash uses that definition: "const TASK_HEADING = /^#{2,4}\s+(?:C\d+-)?T-\d+(?![\w-])/;" — `src/gate/hash.ts:38`; the two readers take tasks from heading nodes ".nodes.filter((n) => n.type === "T" && n.form === "heading" && n.file === "20-plan/plan.md")" — `src/archive/plan.ts:103`, and a heading node is made only for "if (h.level < 3 \|\| h.level > 4) continue;" — `src/model/graph.ts:174` with a full ID: "const id = m?.[1] ? fullId(m[1]) : null;" — `src/model/graph.ts:176` ("const m = FULL.exec(text);" — `src/model/ids.ts:47`); the living requirement that picks the tasks names no heading either: "take the tasks of the archive preconditions of C005-REQ-112 from the task sections of `20-plan/plan.md`" — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:276`; the rows use one form: "the task heading is a level-3 heading" — `10-spec/spec.md:223`.
- **Why it matters:** The CR-12 fix made the statement define the end of the section itself but tied the start to "the task's heading line" of "a task section". The only definition of that term (C005-IF-005 §2) is not in `_living/` (E-39), and it differs from what the readers do: a level-2 heading or a short ID opens a task section for C005-IF-005 §2 and for the hash, but is no task for either reader. The Rationale says only that the end differs from C005-IF-005 §2, so a reader in `_living/` takes the start to be the same. Impact is low: the planner writes level-3 headings with a full ID (`plugins/architect/templates/lite/20-plan/plan.md:14`), and every acceptance row uses that form.
- **Suggested fix:** In the Rationale of C006-REQ-101 (or in its statement), name the heading that opens a section the readers count: "a level-3 or level-4 heading line whose text is a full task ID, alone or followed by ` — ` and a title (`src/model/graph.ts:173-177`; the tasks of C005-REQ-113)". Extend the comparison with C005-IF-005 §2 to the start: a level-2 heading or a short ID opens a task section for the hash, not for the readers. Like the line form of CR-12, this leaves the shared reader untouched (ideation §5). No new acceptance row is needed.
- **Status:** resolved in the approved text, unchanged by this revision: the statement says "a task section opens at a level-3 or level-4 heading line whose text is a full task ID (`C<NNN>-T-<seq>`), alone or followed by white space, `—`, white space and a title" (`10-spec/spec.md:182`), and the Rationale compares the start with C005-IF-005 §2 ("there a level-2 heading, a short task ID (`T-<seq>`) or a full task ID followed by text other than ` — ` and a title also opens a task section", `:183`). Both match `src/model/graph.ts:174-176`

## Rubric
Applied to the reviewed set only, with the results after the check of the fixes. Ideation (I1–I10) and plan (P1–P7)
rubrics do not apply to a 10-spec review.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass: the P-01 role names the upgrade (`spec.md:75`) |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass: six requirements, size L; the Story cut gives the reason and all three profile measures (CR-38 resolved) |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass (CR-32 resolved) |
| requirements | R2 Testable | pass (CR-32 resolved): the condition of C006-REQ-110 is observable by a run without the overrides |
| requirements | R3 Unambiguous | CR-40 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass: the two candidate functions are only in the Architecture notes |
| requirements | R6 Complete (inputs, outputs, error case) | pass (CR-35 resolved) |
| requirements | R7 Consistent | CR-39 |
| requirements | R8 Feasible | pass (CR-33 resolved) |
| requirements | R9 Necessary | pass: the refusals of C006-REQ-110 are those of the comparison that ideation §8 keeps |
| requirements | R10 Measurable values carry units and limits | pass: exit codes and literal texts only |
| requirements | R11 Delta and evidence | pass: all ADDED; no living entry states the behaviour (C001-REQ-119 names no template) |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | pass |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Every REQ ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass (CR-34 resolved) |
| acceptance | A5 `n/a` cells justified credibly | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity is added or changes its store or form |
| domain, interfaces, architecture | D2 Lifecycles > 2 states have diagram and transition table | n/a: no lifecycle changes |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components have ID, responsibilities, requirements served | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass: the caller choice is left to the plan (ideation §8); OQ-3 is settled in the Context |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite spec has no index file |

## Checked, not findings
- **Goal coverage.** Every element of the G-6 check has a row: title and frontmatter line of an override (C006-TS-120,
  all 14 templates, the three of the capability folder among them), a file without an override (C006-TS-121), `status:
  approved` and a body text (C006-TS-123 row 1, C006-TS-124 row 1), moved text (C006-TS-125). G-3 (c): C006-TS-115 and
  C006-TS-116. Non-goals 6 and 7 are kept, and the two functions of ideation §5 are the only code named as changing.
- **C006-REQ-106.** "The text of that template that it writes into the file" is exact: the `title` line of `change.md`
  and the `status:` lines of the upgrade are not written, and moved text is not rendered (`src/workspace/change.ts:80`,
  `src/workspace/upgrade.ts:68`, `:120-121`).
- **C006-REQ-108.** The 14 paths match `SPEC_MAP`, `PLAN_MAP` and the `00-index.md` fallbacks; the folder name
  `CAP-{{NN}}-{{SLUG}}` matches `TEMPLATE_OF`. The scaffold reaches all 14 files with the added preamble line of
  C006-TS-120, because empty sections are written too. The artifact lines and title ends of C006-TS-121 match the 14
  shipped templates.
- **C006-REQ-109.** I worked every row of C006-TS-123 and C006-TS-124 through `readLite`, `frontmatterOf` and `append`;
  each result holds, an empty override and a missing closing `---` included. C006-TS-125: a level-1 heading and a `---`
  line inside the Context section stay in the section, since only level-2 headings split it.
- **C006-REQ-110.** "As the lint reads them" is right: TR-12 and the comparison use the same text-context references of
  one graph reader (`src/lint/rules/tr-12.ts:12`, `src/workspace/upgrade.ts:170`), and the reading rules of the
  Rationale match `src/model/graph.ts:97-106`, `:116`, `:145`, `:222-231` and `:232-247`. An override can add no
  Statement or Pattern text, only take one away, so the comparison, which starts from the texts before, misses none.
  Every row of C006-TS-127 and C006-TS-128 gives its stated result; the first five of each kind are named
  (`src/workspace/upgrade.ts:198-199`), so "at least one" holds. C006-TS-129 runs on the same fixture and passes.
- **OQ-3.** Ideation §8 keeps the comparison with its error and §5 excludes a new code, so keeping ERR-CLI-016 needs no
  question to P-01. The error row matches `src/cli/errors.ts:31` and the CHG-001 catalogue.
- **Flow F2** follows the order of the code (graph before, all templates, write, graph after, restore) and names all
  eleven scenarios. C005-COMP-005 calling C005-COMP-006 is the dependency that C001-COMP-03, which it modifies, lists.
- **C006-NFR-001 and DoD.** Statement, metric and method are unchanged; one build checks both code changes.
  C006-DOD-001 lists the ten new scenarios, C006-DOD-003 adds C006-REQ-108, and DOD-G-07 names D-001 with the tests
  that show its fix. Bundle lines 11284 and 14193 hold what E-148 says.

## Why no further findings
For the check of the fixes, which adds two findings:

- **Stories.** Only the Context & notes of C006-US-103 and the Story cut are affected: CR-39, and CR-38 resolved. The
  counts of the Story cut agree with the Touched components table.
- **Requirements.** Each edited statement has one SHALL and agrees with the code as read; the condition of C006-REQ-110
  removes exactly the cases that fail without an override; no other sentence of `spec.md` or `dod.md` keeps the old
  trigger or the old restore contract.
- **NFRs.** No edit.
- **Acceptance.** Every row added for CR-34 and CR-35, the new file fixtures of C006-TS-127 included, was worked through
  the code; the row numbers in the coverage cells are right.
- **Domain, interfaces, architecture.** The Domain row, the delta to C005-IF-003, the row ERR-CLI-016, F2 (table and
  diagram), Cross-cutting concerns and As-is to to-be say the same as C006-REQ-108 and C006-REQ-110.
- **DoD and index.** `dod.md` names scenario and requirement ranges only, which the edits keep.

## Outside the reviewed set, for the conductor (no findings)
1. The ideation report has its own CR-12 to CR-20 since its revision. The unchanged text of `spec.md` cites "critic
   CR-12" (`:189`), "critic CR-16" (`:198`) and "critic CR-17" (`:845`) of this report, which now have two meanings.
2. Two existing behaviours of the upgrade, with or without an override, are nearby gaps under Q-scope-01: a CRLF or BOM
   `change.md` makes every upgrade fail with "Internal error: no frontmatter" (CR-33), and the text of a `## Tasks`
   section without a `### ` task heading is dropped (`src/workspace/upgrade.ts:146-156`). Both are read from the code,
   not run.
