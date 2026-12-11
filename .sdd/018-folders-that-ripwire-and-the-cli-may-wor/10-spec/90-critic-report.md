---
artifact: critic-report
change: CHG-018
phase: 10-spec
reviewed_ids: [C018-REQ-103, C018-US-101, C018-US-103, C018-AC-103.1, C018-TS-112, C018-TS-115, C018-TS-147, C018-TS-150, C018-TS-151, C018-TS-152, C018-IF-001, C018-COMP-002, C018-CON-05, C018-NFR-001, C018-DOD-001, C018-DOD-002, C018-DOD-007]
---
# Critic report — CHG-018 10-spec

**Round 1 (2026-12-11).** Reviewed: `10-spec/spec.md`, `10-spec/dod.md`, `10-spec/questions-log.md` and `10-spec/evidence/spec-evidence.md` as they stand in the
working tree (HEAD 725a086), against `00-ideation/` (approved at G1), `_living/`, `_constitution/constitution.md`, the approved spec of CHG-010 and the code
and corpus they cite. `sdd lint 018 --phase 10-spec --json`: 0 findings. Only lint, `sdd trace 018` (no `--write`) and `git log` were run; every statement
on code or corpus below is a reading. Line numbers of `spec.md` are those of the file reviewed.

**Re-review 1 (2026-12-11).** Focused re-review of the fixes of CR-1 to CR-8 and of the text changed since round 1, as the brief lists it. Read in the
working tree, still at HEAD 725a086 (the spec is not committed, so no diff was possible; what changed was taken from the brief and from the quotes of
round 1). `sdd lint 018 --phase 10-spec --json`: 0 findings. `sdd trace 018`: TR-01 to TR-05 at 100 %; its two open items are the assumptions of the
approved ideation (`00-ideation/ideation.md:158-159`), not markers of the spec. Nothing else was run: no bypass spelling, no guard probe, no `sdd`
command that changes a file. The evidence of CR-1 to CR-8 quotes the text of round 1, and its lines have moved since; CR-9 to CR-11 quote the text of
re-review 1. What git does with an address (CR-9) and that a junction cannot point to a file (CR-10) is general knowledge, not looked up. Set of
re-review 1: C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-105, C018-REQ-107, C018-REQ-109, C018-NFR-001, C018-NFR-002, C018-US-103,
C018-AC-101.1, C018-AC-101.3, C018-AC-102.1, C018-AC-102.2, C018-AC-103.1, C018-AC-103.2, C018-AC-106.1, C018-AC-107.1, C018-AC-109.3, C018-TS-102,
C018-TS-106, C018-TS-108, C018-TS-109, C018-TS-112, C018-TS-113, C018-TS-114, C018-TS-127, C018-TS-130, C018-TS-145 to C018-TS-151, C018-IF-001,
C018-INV-01, C018-COMP-001, C018-CON-01, C018-DOD-001, C018-DOD-002, C018-DOD-006, C018-DOD-008, C018-DOD-010, C018-DOD-013.

**Re-review 2 (2026-12-11).** Focused re-check of CR-9, CR-10 and CR-11 and of the text changed for them, as the brief lists it: Requirements, "Path
words", and the rationale of C018-REQ-103; refusal row 6 (Interfaces); the glossary row "Web address" (Domain notes); C018-TS-150 and the note after
it; Fixtures, "Host capabilities"; "Systems"; the note after C018-TS-130; C018-DOD-001 and C018-DOD-002; and the IDs linked to them. Set of
re-review 2: C018-REQ-103, C018-US-101, C018-US-103, C018-AC-103.1 to C018-AC-103.5, C018-TS-112 to C018-TS-117, C018-TS-145, C018-TS-147,
C018-TS-150, C018-TS-151, C018-IF-001, C018-COMP-002, C018-NFR-001, C018-REQ-107, C018-US-102, C018-AC-107.1, C018-TS-130, C018-DOD-001,
C018-DOD-002, C018-DOD-006, C018-DOD-007, C018-DOD-010, C018-DOD-011, C018-DOD-013. Read in the working tree at HEAD d4445e3 (the later commits are
CHG-004's; the spec is still uncommitted). Also read:
`00-ideation/research/R-001-git-and-ripwire-folders.md` §4, `tests/guards/bash-corpus.json` (searched) and the ripwire entry of
`src/hooks/guard-bash.ts:592-611`. Run: `sdd lint 018 --phase 10-spec --json` (0 findings), `sdd trace 018` without `--write` (TR-01 to TR-05 at
100 %, the same two open items of the ideation) and `git log -1`; a first `git -C … log` was refused by the session's bash guard as not on its
allowlist and was rerun without `-C`. No guard probe and no spelling was typed. Line numbers in the statuses of CR-9 to CR-11 and in CR-12 and CR-13
are those of the text of re-review 2. git's scp-like address form (CR-13) is general knowledge, not looked up.

**Re-review 3 (2026-12-11).** Focused re-check of CR-12 and CR-13 and of the text changed for them, as the brief lists it: Requirements, "Path words",
form 3 (a `:` with at least two characters and no `/` before it), and the rationale of C018-REQ-103 with its sentence on `\\?\<drive>:`; refusal
row 6 (Interfaces); the glossary row "Web address" (Domain notes); C018-TS-150 with its new rows, the fixture `{\\?\repo}` and its rows for the hook
and the sdd MCP server; the new C018-TS-152 and the notes after both; the coverage table; the range of C018-DOD-001 (C018-TS-101 to C018-TS-152);
and the IDs linked to them (the set is in the frontmatter). Read in the working tree at HEAD d4445e3, the spec still uncommitted. Also read:
`src/io/paths.ts:69-167`, `src/hooks/guard-bash.ts:55-145`, `:324-342`, `:584-611` and `:708-743`, `src/model/blocks.ts:46-66`,
`tests/integration/chg007/outline.ts`, `tests/guards/forms.ts:1-22`, and `tests/guards/bash-corpus.json` (searched for every ripwire command). Run:
`sdd lint 018 --phase 10-spec --json` (0 findings), `sdd trace 018` without `--write` (TR-01 to TR-05 at 100 %, the same two open items of the
ideation) and `git log -1`. No guard probe and no spelling was typed. Line numbers in the statuses of CR-12 and CR-13, in CR-14 and in the Points of
re-review 3 are those of the current text. What git does with a host or a scheme of one character (Points of re-review 3, item 4) is general
knowledge, not looked up.

**Publication.** This report describes gaps of release 0.1.1. It goes out with the push of 0.2.0 (Q-fixrelease-01), not earlier.

## Summary
Open findings after re-review 3. CR-1 to CR-13 are resolved.

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 1 |

## Findings

### CR-1 — Refusal rows 4, 6 and 7 refuse words that no requirement names, and C018-REQ-109 says to allow them
- **Severity:** major
- **Refs:** C018-REQ-101, C018-REQ-103, C018-REQ-109, C018-IF-001
- **Evidence:**
  - "for every subcommand, on Windows, a word that `ambiguousWindowsPath()` flags" — `10-spec/spec.md:1473` (row 4)
  - "C018-REQ-103: the ripwire path word is a web address (a scheme followed by `://`)" — `10-spec/spec.md:1475` (row 6)
  - "on Windows, a ripwire or ast-grep path word that `ambiguousWindowsPath()` flags" — `10-spec/spec.md:1476` (row 7)
  - "On Windows a word that `ambiguousWindowsPath()` flags is refused before a name is compared (rows 4 and 7), as a write is (Requirements," — `10-spec/spec.md:1506`
  - "On Windows a segment that ends in `.` or a blank, or that holds a `:`, is refused for every write before a name is compared" — `10-spec/spec.md:167`; "Names" speaks of writes only
  - "with an option `--cwd` before the first word `--` whose folder lies in an agent folder, or, for a writing subcommand, resolves neither to the repository root nor to a folder under it" — `10-spec/spec.md:206`
  - "IF an Architect agent requests a ripwire command whose path word names no existing file or folder that lies inside the repository root and in no agent folder, or an ast-grep command with a path word that lies in an agent folder" — `10-spec/spec.md:225`
  - "WHEN an Architect agent requests a command that no other requirement on the bash guard refuses and whose special characters stand only as rows of the table below say, THE bash guard SHALL allow the command." — `10-spec/spec.md:309`
  - `if (/[. ]$/.test(seg)) return "name ending in a dot or a space";` — `src/io/paths.ts:163`; also a colon in a segment (`:162`), a drive-relative path (`:156`) and a reserved device name (`:164`)
  - "Folders outside the repository as `--cwd` of a reading subcommand stay allowed" — `00-ideation/ideation.md:86`
- **Why it matters:** on Windows, `sdd lint 001 --cwd C:/work/notes.` names no agent folder, is a reading subcommand and fits shape a of C018-REQ-104, so no requirement refuses it and C018-REQ-109 says to allow it; row 4 refuses it. `ripwire src. --hotspots`, with `src` present, names an existing folder of the repository (Windows opens `src.` as `src`), so C018-REQ-103 lets it pass; row 7 refuses it, and `ast-grep run --pattern 'f($A)' --lang ts src.` too. Row 6 refuses a web address even where a folder of that spelling exists, which C018-REQ-103 does not ask for either. An implementer who follows C018-IF-001 breaks C018-REQ-109; a tester who follows C018-REQ-109 expects `allow`; after the archive the living C018-REQ-109 states an `allow` that the code denies. No scenario decides such a word outside an agent folder, so no test shows the conflict. The refusals are sensible hardening (the real reading already catches `.sdd.` where `.sdd` exists); they only lack a requirement. This is point 5 of the brief.
- **Suggested fix:** state the case in the requirements and keep ten of them: in "Words", say that on Windows a word with a segment that ends in `.` or a blank, holds a `:` after the drive letter, is drive-relative or is a reserved device name is one that the bash guard cannot resolve; add "or that the bash guard cannot resolve" to the IF clause of C018-REQ-101 (every subcommand) and of C018-REQ-103 (each path word), and "or is a web address" to C018-REQ-103 for row 6. Add rows outside agent folders to C018-TS-106 and C018-TS-112 (for example `sdd lint 001 --cwd {outside}/x.` with row 4, `ripwire src. --hotspots` with row 7). Otherwise drop the Windows part of rows 4 and 7 for words that lie in no agent folder.
- **Status:** resolved — "Words" defines the words that the bash guard cannot resolve (`10-spec/spec.md:178-182`); the IF clauses of C018-REQ-101 (`:235`) and C018-REQ-103 (`:254`) name them, and C018-REQ-103 the web address (`:265-267`); the rationale of C018-REQ-109 excludes them from its rows (`:342`); rows outside agent folders in C018-TS-106 (`:557-558`), C018-TS-112 (`:699-700`), C018-TS-114 (`:801-803`) and C018-TS-150 (`:743-744`). Rows 4, 6 and 7 cite these requirements (`:1648`, `:1650`, `:1651`).

### CR-2 — CHG-010, approved through G3 and built after this change, holds texts that this spec makes wrong, and no note says so
- **Severity:** major
- **Refs:** C018-US-103, C018-IF-001, C018-IF-003, C018-REQ-107, C010-REQ-505, C010-REQ-411
- **Evidence:**
  - "**Later:** C004-IF-006, a draft of CHG-004, keeps the `--cwd` of `changes` and `estimate` unrestricted (E-122), which C018-REQ-101" — `10-spec/spec.md:81`; the only follow-up item for another change
  - "10-spec: { status: approved" and "20-plan: { status: approved" — `.sdd/010-reliable-records-and-role-tools/change.md:10-11`
  - "the code of CHG-010, whose record commit runs git as well, come after it." — `change.md:49`
  - "sdd … or node <path>/sdd.mjs … (not install; serena-config and serena-launch only with --user-data or a data folder outside the repository; --cwd of a writing subcommand only with a folder inside the repository)" — `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/hooks-contract-delta.md:134`, the "Allowed: part" of C010-IF-011 §5 ("in place of the text of C002-IF-008 §1", `:131`), against "(not install or serena-launch; serena-config only with --user-data or a data folder outside the repository; no --cwd in .sdd/ or .claude/agent-memory/" — `10-spec/spec.md:1564`
  - "WHEN the bash guard denies a command and neither C010-REQ-506 nor one of the rows 2 and 4 to 9 of C013-REQ-105 sets the reason, THE bash guard SHALL name in its message the first word, option or character of that command that no allowed form admits" — `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/requirements.md:75`, against row 5, "the session folder (<session>) lies in an agent folder" — `10-spec/spec.md:1474`
  - "THE sdd CLI SHALL refuse with error `ERR-CLI-018` before recording the approval, naming each file, phase or state of git that stops it." — `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-04-workspace/requirements.md:124`, against "First among the preconditions of C001-REQ-817, before the first git call" — `10-spec/spec.md:1627` and "The first entry ends the walk with row 19" — `10-spec/spec.md:1632`
  - "Left out are the folders of phases that are not approved" — `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-04-workspace/requirements.md:115` (C010-REQ-410), against the new glossary row "The git commit that `sdd gate approve --commit` makes of the change folder" — `10-spec/spec.md:1426`
  - C018-US-103 (`10-spec/spec.md:144-152`) has no "Out of scope" line, while C010-REQ-505 belongs to C010-US-503 (`…/CAP-05-packaging-safety/requirements.md:77`), a story on the wording of refusals
- **Why it matters:** the choice to leave C001-REQ-817 and C002-REQ-503 to CHG-010 and to add C018-REQ-102, C018-REQ-103 and C018-REQ-107 beside them is sound: no change cites an entry that the other replaces, so the archive works in either order (point 2 of the brief). But CHG-010's implementer will build its approved texts on top of this change's code. Its "Allowed:" part brings back "serena-launch only with --user-data …" and drops the agent-folder clauses; C010-REQ-505 asks a reason such as row 5 to name a word of the command; C010-REQ-411 asks one error to name every cause while the walk of C018-IF-003 runs first and stops at its first entry; C010-REQ-410 makes the glossary row "Gate commit" of this change inexact. Each conflict surfaces only during CHG-010, where G-7 of this change can be undone without anyone deciding it. The spec names the same kind of follow-up for CHG-004 and none for CHG-010. Also, `change.md` "Order" names the order of the code, not of the two archives that "Left to CHG-010" relies on.
- **Suggested fix:** add CHG-010 to Scope, "Later", with these four items (C010-IF-011 §5 "Allowed: part"; C010-REQ-505 and the step-3 reasons of C010-IF-011 §5 against rows 1 to 14 here; C010-REQ-411 with the walk of C018-IF-003 as one more cause in its list; C010-REQ-410 against the glossary row "Gate commit"), and state the order of the two archives. Give C018-US-103 an "Out of scope" line that leaves the wording of other refusals to C010-US-503. The conductor records the items for CHG-010 (a defect or revision of CHG-010 before its tasks on `src/hooks/guard-bash.ts` and `src/gate/commit.ts` start).
- **Status:** resolved — Scope, "Later, CHG-010", items 1 to 4 and "The two archives work in either order" (`10-spec/spec.md:83-96`); C018-US-103 "Out of scope" (`:165`); the rows of C001-REQ-817 (`:223`) and the rationale of C018-REQ-107 (`:324`) point to item 3. The four items match their sources (`.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/hooks-contract-delta.md:123`, `:134`; C010-REQ-505, C010-REQ-411, C010-REQ-410). Left to the conductor, outside this phase: no file of `.sdd/010-reliable-records-and-role-tools/` names CHG-018 yet, so the record in CHG-010 that the spec announces ("corrected in CHG-010 before its tasks … start", `:84-85`) is still to be made.

### CR-3 — Rows marked "Linux": the path-guard rows need a Linux runner that cannot run before the push, and the bash-guard letter-case rows do not show the comparison on REF-WIN
- **Severity:** major
- **Refs:** C018-DOD-001, C018-TS-102, C018-TS-108, C018-TS-113, C018-TS-127
- **Evidence:**
  - "decided as on a system other than Windows: by the option `windows` of C013-IF-001 for the bash guard, and on a Linux runner for the sdd CLI and" — `10-spec/spec.md:348`
  - "Rows marked Linux are decided through the option `windows` of C013-IF-001 for the bash guard and on a Linux runner for the path guard and the sdd CLI" — `10-spec/dod.md:16`
  - "No commit that holds the folder `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/` is on a public branch before the push of release 0.2.0" — `10-spec/dod.md:27`
  - "reference operating systems, only when started by hand from the Actions tab. No push or pull_request" — `.github/workflows/check.yml:2`, the only Linux runner in the repository; `_constitution/toolchain.md` names no Linux environment
  - `if (dialect === "bash" && shell && (options.windows ?? IS_WINDOWS) && bad === undefined) {` — `src/hooks/guard-bash.ts:723`, the one use of the option
  - "| Linux   | the Claude Code hook                   | letter case                 | sdd lint 001 --cwd {repo}/.Sdd/001-x           |" — `10-spec/spec.md:406`; likewise `:407`, `:523`, `:628`, where `.sdd`, `.claude` and `.claude/agent-memory` exist in the guard fixture
  - "on Windows an existing prefix comes back in the real letter case" — `10-spec/evidence/spec-evidence.md:160` (E-103)
  - "| Linux   | the Claude Code hook                | letter case                 | {repo}/.sdd/018-x/.Git/config" — `10-spec/spec.md:942`; six such path-guard rows (`:942-944`, `:952-954`)
- **Why it matters:** (a) The six Linux rows of C018-TS-127 can run only on Linux, the only Linux runner runs pushed commits, and C018-DOD-012 forbids a push before the release, so C018-DOD-001 cannot close at the final commit without a waiver. (b) For the bash guard the option `windows` only gates step 2; `normalisePath()`, `realPath()` and `ambiguousWindowsPath()` keep the platform of REF-WIN. The letter-case rows marked Linux name `.Sdd` or `.CLAUDE` where the fixture holds `.sdd` and `.claude`, so on NTFS the real reading returns the real case and refuses them even if C018-COMP-001 folded case on Windows only, which is today's `pathKey()` (E-100) that "Names" replaces. No scenario on REF-WIN tells the two apart, so "in any letter case, on every system" (`10-spec/spec.md:163`) and the macOS risk of ideation §9 have no test that can fail.
- **Suggested fix:** decide every row marked Linux on REF-WIN and say so in "Reading the scenarios" and C018-DOD-001: the path-guard rows through `decidePath()` on REF-WIN (their names `.Git`, `head`, `.GitAttributes` do not exist in the fixture, so only the comparison refuses them), and the letter-case rows of the bash guard with a segment that has no existing counterpart (for example `{outside}/.Sdd/x`). Add rows that test C018-COMP-001 itself (`.Sdd`, `head` as a file, `ſ`, `ı`, `{ZWSP}`, `{SHY}` match; `.sdd-notes`, `.github`, a folder `head` do not). Otherwise name a Linux environment that exists before the push (for example WSL on REF-WIN) in the toolchain record and in C018-DOD-001.
- **Status:** resolved — every row runs on REF-WIN, Linux rows only for the bash guard through `windows: false` ("Systems", `10-spec/spec.md:381-390`; C018-DOD-001, `dod.md:16`); the path-guard rows that need the comparison are "any system" rows on paths that do not exist (`:1077-1089`, `:403-405`), the bash-guard ones use `{cased}` (`:451-459`, `:598-603`, `:718`, `:726`); C018-TS-148 and C018-TS-149 run the comparison under three reported platforms (`:467-488`, `:1098-1120`), with the review of C018-DOD-013 (`dod.md:28`). The skips of rows with a link or a short name are CR-10.

### CR-4 — The row "web address, ssh form" of C018-TS-113 is refused by C018-REQ-104, not by C018-REQ-103
- **Severity:** minor
- **Refs:** C018-TS-113, C018-AC-103.1, C018-REQ-103
- **Evidence:**
  - "| Windows | the Claude Code hook                   | web address, ssh form        | ripwire git@github.com:example/repo.git --hotspots         |" — `10-spec/spec.md:639`
  - "| 2 | a path that Git Bash changes, at every place of C018-REQ-104 (table "Places") | unchanged: Bash command, `expands` and `windows` true" — `10-spec/spec.md:1535`
  - "| path of ripwire (C018-REQ-103) | its path word |" — `10-spec/spec.md:252`
  - "b. starts with a letter, a digit or `.`, and holds none of `=`, `,`, `;`, `:`, `'` and `"`, as `pkg/x` and `../x` do; or" — `10-spec/spec.md:259`
- **Why it matters:** the word holds a `/` and a `:` and starts with `gi`, so it fits none of the shapes a to c and step 2 refuses it on the Claude Code hook on Windows before step 3. The Then step checks only `GUARD-BASH-001`, so the row passes whether or not C018-REQ-103 handles the ssh form; on Windows even the sdd MCP server refuses it with row 7 (a `:` in a segment, `src/io/paths.ts:162`) before row 10. So no row decides the ssh form by the rule that "a web address names no existing file" (point 6 of the brief), although the coverage table counts C018-TS-113 as the abuse case of C018-REQ-103.
- **Suggested fix:** mark the row Linux (step 2 does not run, row 10 decides), and add "and the reason is row 10 of the refusal texts" for the web-address rows; the Windows spelling can join C018-TS-147 as an example of step 2.
- **Status:** resolved — the row left C018-TS-113 (`10-spec/spec.md:711-727`); the Windows ssh form is a step-2 row of C018-TS-147 (`:777`), the form with a scheme a row-6 row of C018-TS-150 (`:741`), and the note after C018-TS-150 explains the rest (`:750-752`). That note's statement for other systems is the subject of CR-9.

### CR-5 — C013-REQ-105 stays, but its scenario C013-TS-117 fixes the list after "Allowed:" to commit b72a877, which this change replaces
- **Severity:** minor
- **Refs:** C018-IF-001, C013-REQ-105, C013-TS-117
- **Evidence:**
  - "row 2 names the paths of C013-REQ-104, which C018-REQ-104 replaces; row 3 names C002-REQ-517 and C002-REQ-521, which C018-REQ-105 and C018-REQ-101 replace" — `10-spec/spec.md:199`, the reason given for leaving C013-REQ-105 as it is
  - "And the list of allowed commands behind the reason is the one of commit b72a877" — `.sdd/_living/CAP-packaging-safety.md:1172` (C013-TS-117)
  - "The new text of `ALLOWED` (`src/hooks/guard-bash.ts:38`), shown wherever the core denies" — `10-spec/spec.md:1561`
  - `assert.equal(allowedList(d), allowedList(decide("Bash", "npm install")));` — `tests/guards/shell-reasons.test.ts:194`
- **Why it matters:** the reading of point 3 holds for the table of C013-REQ-105: a refusal of C018-REQ-102 or C018-REQ-103 is one that "no entry of the allowlist admits", C018-REQ-101 and C018-REQ-105 take the place of the two IDs in row 3, and step 2 before steps 3 and 5 matches row 2 before row 3; the rows of C013-TS-114 keep their reasons. But C013-REQ-105 also carries C013-TS-117, whose last step names the list of commit b72a877. The test compares with the live list and stays green, so the living scenario will state a list that the code no longer gives, while the table says C013-REQ-105 stays true. CHG-010 records the same step as changing (`.sdd/010-reliable-records-and-role-tools/10-spec/10-context/current-state.md:68`).
- **Suggested fix:** in the row of C013-REQ-105 of "Living requirements checked", name the step of C013-TS-117 as the one part that no longer holds, and where it is corrected (beside the CHG-010 items of CR-2), or say that the last step of C018-TS-121 supersedes it. No MODIFIED is needed, so the budget stays ten.
- **Status:** resolved — Acceptance, "Scenarios replaced", second paragraph: the last step of C018-TS-121 supersedes that step, the test keeps its comparison, and CHG-010 changes it in C010-TS-518 (`10-spec/spec.md:1542-1547`; C010-TS-518 at `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/acceptance.md:350`); C018-DOD-006 checks the test (`dod.md:21`).

### CR-6 — C018-DOD-010 edits the glossary outside the archive, which the constitution names as the way in (no G0 needed)
- **Severity:** minor
- **Refs:** C018-DOD-010
- **Evidence:**
  - "At the final commit `.sdd/_constitution/glossary.md` holds each row of "Glossary delta" (Domain notes) with its definition" — `10-spec/dod.md:25`
  - "- Glossary: `_constitution/glossary.md` (merged from each change's glossary delta at archive)." — `_constitution/constitution.md:105`
  - "WHEN `sdd archive` completes the requirement merge, THE sdd CLI SHALL add each term of the change's `glossary-delta.md` to `_constitution/glossary.md`" — `.sdd/_living/CAP-tracking-archive.md:432` (C001-REQ-919)
  - "The archive of a lite change carries no glossary rows: `planArchive()` reads only `10-spec/40-domain/glossary-delta.md`" — `10-spec/spec.md:1416`
  - `const delta = join(changeDir, "10-spec", "40-domain", "glossary-delta.md");` — `src/archive/plan.ts:383`, with no test of the profile
- **Why it matters:** "the final commit" is the last implementation commit, before `sdd archive 018`. Between the two, the changed rows "Repository root" and "`--cwd` option" cite C018-REQ-101 and C018-REQ-105 while `_living/` still holds C002-REQ-521 and C002-REQ-517, and the edit bypasses the mechanism that the constitution and C001-REQ-919 name. G0 is not required (point 8): the approval table of the constitution (`_constitution/constitution.md:111-112`) covers `constitution.md`, `glossary.md` has no status (`_constitution/glossary.md:1-5`), and it has changed only through archive commits (393bcd8, 215e36d, 3314d7e, 7bae733, 4f63642).
- **Suggested fix:** move the table "Glossary delta" to `10-spec/40-domain/glossary-delta.md`, which `planArchive()` reads for a lite change too (check that the lint of a lite change accepts the file), so that `sdd archive 018` merges it by C001-REQ-919; or tie C018-DOD-010 to the commit of `sdd archive 018` instead of the final implementation commit.
- **Status:** resolved — C018-DOD-010 ties the glossary to the commit that records `sdd archive 018`, the first of CHG-018 that changes `glossary.md` (`10-spec/dod.md:25`); Domain notes and Architecture notes say the same (`spec.md:1589-1591`, `:1841-1842`).

### CR-7 — The comparison of "Names" is said to cover macOS, with no source and no fact for macOS
- **Severity:** minor
- **Refs:** C018-NFR-002, C018-REQ-106
- **Evidence:**
  - "match a path segment in any letter case, on every system: each character counts as its Unicode uppercase (simple case mapping), and a character that Unicode marks as default-ignorable counts as" — `10-spec/spec.md:163-164`
  - "macOS is not measured: REF-WIN is the reference machine (constitution, principle 6), and the comparison of "Names" does not rest on facts of macOS" — `10-spec/spec.md:1400`
  - "Which spellings of `.git`, `.sdd`, `.claude` and `agent-memory` do Windows and macOS treat as the same name? | spec-writer | 10-spec" — `00-ideation/ideation.md:167`
  - "| macOS treats two spellings of a name as one, and the filter does not | medium | medium |" — `00-ideation/ideation.md:149`
  - "Whether macOS and Windows treat `.git`, `HEAD`, `.gitattributes` spellings as one name beyond letter case (Unicode forms, short names) is not tested here" — `10-spec/evidence/spec-evidence.md:87`
- **Why it matters:** the ideation gave the question on spellings, for Windows and macOS, to the spec-writer by 10-spec. The spec answers with a rule meant to be wide enough for both and records facts for NTFS only (fact 4), so a macOS spelling that the rule misses would be a false allow that no record can reveal. Not a decision for P-01 (point 7): the comparison only refuses more, the ideation's mitigation (§9) already chose to ignore letter case on every system in the rules that refuse, and REF-WIN is the reference machine.
- **Suggested fix:** beside "Names", cite a source for the spellings that HFS+ and APFS take as one name (for example the HFS+ checks that git added for CVE-2014-9390, `is_hfs_dotgit()`, which skip ignorable code points), or write the macOS part as an assumption there (`[ASSUMPTION: macos-spellings]`) and state it among the limits of `SAFETY.md` (C018-DOD-008).
- **Status:** resolved — "Names" calls the comparison a design choice, the mitigation of ideation §9, and states the macOS gap and its open risk (`10-spec/spec.md:184-198`); the rationale of C018-NFR-002 says the same (`:1572`); C018-DOD-008 puts the limit into section 8 of `SAFETY.md` (`dod.md:23`).

### CR-8 — C018-INV-01 is false for a pipe: the programs after `|` work in the session folder
- **Severity:** minor
- **Refs:** C018-INV-01, C018-REQ-102
- **Evidence:**
  - "When the bash guard allows a command of an Architect agent, no program that the command starts works in an agent folder, the `node` process of the `node <path>/sdd.mjs` form excepted" — `10-spec/spec.md:1432`
  - "IF an Architect agent requests a command while the session folder lies in an agent folder, and the first program of the command is other than the sdd CLI started as `node <path>/sdd.mjs`" — `10-spec/spec.md:216`
  - "| 4 | unchanged: a later part of the pipe is no pipe-only entry | always |" — `10-spec/spec.md:1537`
- **Why it matters:** `node C:/p/scripts/sdd.mjs status | head -n 5` in the session folder `{repo}/.sdd/001-x` passes steps 3 and 4, and `head` then runs in that agent folder. A tester who derives a test from the invariant expects a refusal that no requirement asks for. The rule itself is fine: the pipe-only programs read only their input, and Bash finds them through PATH.
- **Suggested fix:** add "and the pipe-only programs after it" to the exception of C018-INV-01; or, if a pipe is to be refused there, say so in C018-REQ-102 and add a row to C018-TS-109.
- **Status:** resolved — C018-INV-01 speaks of the first program and states where the pipe-only entries run (`10-spec/spec.md:1607`); C018-IF-001, "A pipe in a session folder that lies in an agent folder" (`:1729-1735`); C018-TS-109 has both pipe rows (`:630-631`, explained at `:643-646`). The citations hold: `pipeOnly` (`src/hooks/guard-bash.ts:681`), the PowerShell pipe (`:124`), the filters of the server (`src/mcp/tools/shell.ts:57`, `:107`).

### CR-9 — The web address of "Path words" leaves out the `git@` form that ripwire clones, so on Linux and macOS such an address passes where it names a folder when read as a path
- **Severity:** major
- **Refs:** C018-REQ-103, C018-AC-103.1, C018-TS-150, C018-IF-001
- **Evidence:**
  - "A **web address** is a path word that starts with a scheme followed by `://`, as `https://github.com/example/repo` does." — `10-spec/spec.md:265`
  - "A web address is refused as such, before the file system is read, so also where a folder of that spelling exists; another spelling of a remote repository names no existing file and is refused as well (critic CR-9)." — `10-spec/spec.md:255`
  - "A word is a web address when it starts with `https://`, `http://`, `git@` or `ssh://`" — `00-ideation/research/R-001-git-and-ripwire-folders.md:92` (C018-R-001 §4, the source that C018-REQ-103 cites)
  - "| web-address root | `git clone --depth=1 -q` with `-c protocol.ext.allow=never -c protocol.file.allow=user -c core.quotepath=false` and `--` before the address" — `00-ideation/research/R-001-git-and-ripwire-folders.md:91`
  - "ripwire takes only an existing folder or file inside the repository that is not in an agent folder; so every web address is refused." — `00-ideation/ideation.md:70` (G-2)
  - "Read as a path from `{repo}`, `https://../src` leads back to the existing folder `{repo}/src`, as its `..` cancels the segment `https:`" — `10-spec/spec.md:748-749`
  - "On another system it is a relative path that names nothing, which row 10 refuses as `github.com/example/repo` in C018-TS-112." — `10-spec/spec.md:751-752`
  - `const written = normalisePath(folder, { cwd: normalisePath(cwd) });` — `src/io/repo-root.ts:55`; `const r = posix.resolve(cwd, p);` — `src/io/paths.ts:73`; `if (platform !== "win32") return null;` — `src/io/paths.ts:154`
- **Why it matters:** take `ripwire git@github.com:x/../src --hotspots` with the session folder `{repo}`, on Linux or macOS, for any caller. Row 6 does not apply (no `://`); row 7 does not (no word belongs to the set there, `ambiguousWindowsPath()` returns null); the lexical, real and physical readings all give `{repo}/src`, because `..` cancels the segment `git@github.com:x` exactly as it cancels `https:` in the spec's own example; `{repo}/src` exists, lies in the repository and in no agent folder, so rows 8 to 10 pass and the command is allowed. ripwire takes the word as an address (`git@`) and clones it; git reads a `:` before the first `/` as ssh, so it contacts `github.com`, or any host the word names. That is route 2's download, which G-2 says is refused in every form. The note after C018-TS-150 states the opposite for other systems, and no scenario can show the gap, since no row gives a `git@` word that names an existing folder. On Windows the word is refused (step 2 on the hooks, row 7 on the server), so REF-WIN alone never meets the case.
- **Suggested fix:** in "Path words", make a web address also a word that starts with `git@`, so that the four forms of C018-R-001 §4 at ripwire v0.6.5 are refused as such before the file system is read (keep the scheme of at least two characters for the `://` forms); carry the change into the glossary row "Web address" and the trigger of row 6; correct the note at `10-spec/spec.md:750-752`; add to C018-TS-150 a Linux row `ripwire git@github.com:x/../src --hotspots` with row 6 (testable on REF-WIN, since row 6 comes before row 7) and count it in C018-NFR-001 (c). Owner: spec-writer; test-designer for the row of C018-TS-150.
- **Status:** resolved — "Path words" defines three forms, a word that starts with `git@` among them, so the four prefixes of C018-R-001 §4 are covered (`10-spec/spec.md:265-273`); the rationale of C018-REQ-103 (`:255`), refusal row 6 (`:1669`) and the glossary row "Web address" (`:1618`) carry the same forms and the scheme of at least two characters; the note after C018-TS-150 now says that on other systems only row 6 keeps ripwire from cloning (`:760-768`). C018-TS-150 has `ripwire git@github.com:x/../src --hotspots` with row 6 as a Linux row and as a row of the sdd MCP server on Windows (`:756-757`), and both match the order of the checks (Points of re-review 2, item 2). C018-NFR-001 (c) keeps one web-address case (`:1577`), which is enough, since C018-DOD-001 runs the `git@` rows. No allowed case is lost (Points of re-review 2, item 1). The third form has no row of its own: CR-12. The form `<host>:<path>`: CR-13.

### CR-10 — C018-DOD-001 says every row is included, yet lets rows with a link or a short name be skipped, and one row needs a file link that REF-WIN grants only with Developer Mode or elevation
- **Severity:** minor
- **Refs:** C018-DOD-001, C018-TS-130, C018-AC-107.1
- **Evidence:**
  - "Every scenario from C018-TS-101 to C018-TS-151 is automated and passes on REF-WIN at the final commit, every row included; no row waits for another system or for the push of C018-DOD-012." and "The report lists each row with a short name or a link that it skipped, with the cause (`spec.md`, Acceptance, "Fixtures")" — `10-spec/dod.md:16`
  - "A row with a short name or a link is skipped, with a note in the test report, where the volume or the account cannot make one." — `10-spec/spec.md:409-410`
  - "Links are junctions on Windows and symbolic links elsewhere." — `10-spec/spec.md:401`
  - "| a symbolic link "HEAD" to the file "notes.md"         | 20-plan/HEAD          | 19  |" — `10-spec/spec.md:1175` (C018-TS-130)
  - "`file-symlink`, the creation of file symbolic links, which Windows grants with Developer Mode on or to an elevated process" — `.sdd/_constitution/glossary.md:157`
  - "Corpus replays for a release run with Developer Mode on or elevated, so that file symbolic links can be created (C002-REQ-634, Q-safety-05)" — `.sdd/_archive/002-multi-platform-targets/10-spec/10-context/stakeholders-and-personas.md:21`
- **Why it matters:** a junction can point only to a folder, so the row "a symbolic link HEAD to the file notes.md" of C018-TS-130, a happy-path row of C018-REQ-107, needs a file symbolic link. A test run on REF-WIN without Developer Mode and not elevated skips it under "Fixtures". C018-DOD-001 then says both "every row included" and "lists each row … that it skipped", so the reviewer at the DoD cannot tell whether a skipped row fails the item, and the one test of a `HEAD` link in the gate commit may never run.
- **Suggested fix:** in C018-DOD-001 name the environment of the run, REF-WIN with Developer Mode on or the run elevated, as C002-REQ-634 does for the release replay, and say that a skipped row fails the item; or drop "every row included" and name the rows that may be skipped and what stands in for them. Owner: spec-writer.
- **Status:** resolved — C018-DOD-001 names the environment of the run (Developer Mode on or elevated; a temporary folder on a volume that makes 8.3 short names) and says that the report lists 0 skipped rows and that a skipped row fails the item (`10-spec/dod.md:16`); Fixtures, "Host capabilities" (`10-spec/spec.md:416-421`) and the note after C018-TS-130 (`:1196-1197`) say the same. "Every other link is a junction and needs neither" (`:419`) holds: every other link row points to a folder (`:465`, `:565`, `:611`, `:704`, `:732-733`, `:1098`, `:1189`, `:1507`).

### CR-11 — C018-DOD-002 limits only the cases of C018-REQ-104 to `win32`, while C018-NFR-001 now limits the cases of a word that the guard cannot resolve too
- **Severity:** minor
- **Refs:** C018-DOD-002, C018-NFR-001
- **Evidence:**
  - "Each new case names its requirement in its `note`, and each case of C018-REQ-104 is limited to `win32`" — `10-spec/dod.md:17`
  - "a case of C018-REQ-104, and one of a word that the bash guard cannot resolve, is limited to `win32`, as path cases are." — `10-spec/spec.md:1560` (Method of C018-NFR-001)
  - "On other systems no word belongs to this set." — `10-spec/spec.md:181`
- **Why it matters:** a case such as `sdd lint 001 --cwd {outside}/x.` or `ripwire src. --hotspots` expects a refusal that holds only on Windows. Without the limit, count (a) fails on any host that is not `win32`. C018-DOD-002 spells out the method's limit for C018-REQ-104 alone, so a reviewer who checks the item against its own text does not look for the second limit that the revision added to C018-NFR-001 (c).
- **Suggested fix:** add "and each case of a word that the bash guard cannot resolve (Requirements, "Words")" to the last sentence of C018-DOD-002. Owner: spec-writer.
- **Status:** resolved — C018-DOD-002 limits each case of a word that the bash guard cannot resolve to `win32` as well, with a link to "Words" (`10-spec/dod.md:17`), as the Method of C018-NFR-001 says (`10-spec/spec.md:1579`).

### CR-12 — The third form of a web address has no scenario row: the rows named "ssh form without a scheme" use a word that starts with `git@`, which the second form already takes
- **Severity:** minor
- **Refs:** C018-TS-150, C018-AC-103.1, C018-REQ-103
- **Evidence:**
  - "it starts with `git@`, whatever follows, as `git@github.com:example/repo.git` does;" — `10-spec/spec.md:268`
  - "it holds a `:`, and the text before its first `:` holds an `@` and no `/`, as `deploy@example.com:repo.git` does: the ssh form" — `10-spec/spec.md:269`
  - "| Linux   | the Claude Code hook                   | ssh form without a scheme that, read as a path, names an existing folder | ripwire git@github.com:x/../src --hotspots | git@github.com:x/../src | 6   |" — `10-spec/spec.md:756`; the same word for the sdd MCP server at `:757`
  - "TS-150 (web addresses, the ssh form without a scheme among them, also ones that lead to an existing folder)" — `10-spec/spec.md:1543` (coverage table, abuse cell of C018-REQ-103)
- **Why it matters:** every web-address word in C018-TS-112, C018-TS-147, C018-TS-150 and C018-TS-151 either holds `://` or starts with `git@`. An implementation of the first two forms alone passes every scenario, and C018-DOD-001 closes with the third form missing. The two rows carry the very name that "Path words" gives the third form ("the ssh form without a scheme", `:269-270`), so a tester takes them as its check. The bound of the third form, that a `/` before the first `:` makes a word no web address, has no row either, so an implementation that refuses every word with an `@` and a `:` passes too. On Linux and macOS the third form is the only check that refuses `deploy@example.com:x/../src` with `src` present, by the reasoning of the note at `:765-767`. Minor, because by C018-R-001 §4 ripwire 0.6.5 clones only the `git@` form among these words, so the third form is a refusal by rule (rationale, `:255`), and the rows for the four forms of ripwire exist.
- **Suggested fix:** add to C018-TS-150 a Linux row (Claude Code hook) and a Windows row (sdd MCP server) `ripwire deploy@example.com:x/../src --hotspots`, word `deploy@example.com:x/../src`, row 6, named "ssh form without a scheme, another user"; name the two `git@` rows "a word that starts with git@". For the bound, add a Windows row for the sdd MCP server, for example `ripwire src/x@y:z --hotspots` with row 7 and not row 6 (no web address, since a `/` stands before the `:`; a `:` in a segment), in a scenario with a column for the caller; it cannot be a Linux row on REF-WIN, where `ambiguousWindowsPath()` flags the word (Systems, `:391-393`). Owner: test-designer.
- **Status:** resolved — C018-TS-150 gives the third form rows of its own: `deploy@example.com:x/../src` (another user) and `github.com:x/../src` (no user), each as a Linux row of the Claude Code hook and a Windows row of the sdd MCP server, with row 6 (`10-spec/spec.md:764-767`). The two `git@` rows are named "a word that starts with git@" (`:761-762`), and `git@x/../src` on the hook is a row that only the second form decides (`:763`); the note says which form decides which row (`:779-786`). The bound is C018-TS-152: `src/x@y:z` and `./a:b` on the sdd MCP server get row 7, not row 6 (`:807-825`), which fails an implementation that takes every word with an `@` and a `:`, or every word with a `:`. The coverage table counts them (`:1587`), and C018-DOD-001 runs C018-TS-101 to C018-TS-152 (`dod.md:16`). Each new row matches the order of the checks (Points of re-review 3, item 2). The sentence of that note on the first form: CR-14.

### CR-13 — The rationale leaves the form `<host>:<path>` to ripwire on the source that it calls unread one sentence earlier; git takes that form for an ssh address too
- **Severity:** minor
- **Refs:** C018-REQ-103, C018-R-001
- **Evidence:**
  - "and go beyond them by rule, to every scheme and every user name before `@` and `:`: C018-R-001 §4 did not read the argument parser of ripwire, and git reads the form `<user>@<host>:<path>` as an ssh address (critic CR-9)." — `10-spec/spec.md:255`
  - "A word `<host>:<path>` without `@` stays a path word: ripwire 0.6.5 reads it as a path (C018-R-001 §4), a folder name on Linux and macOS may hold a `:`, and on Windows it is a word that the bash guard cannot resolve ("Words")." — `10-spec/spec.md:255`
  - "confidence: medium (the README is for 0.7.1; `parseArgs` was not in the windows read, so the word `-` rule and a file root are **[test]**)" — `00-ideation/research/R-001-git-and-ripwire-folders.md:92`
  - "ripwire takes only an existing folder or file inside the repository that is not in an agent folder; so every web address is refused." — `00-ideation/ideation.md:70` (G-2)
- **Why it matters:** git's scp-like form is `[<user>@]<host>:<path>`: the user is optional, and git takes the word for ssh when no `/` stands before its first `:` (git-clone, "GIT URLS"; general knowledge, not looked up). The rationale widens the rule to every user because the parser of ripwire was not read, and keeps `<host>:<path>` out because of what that same unread parser is said to do. If ripwire took `github.com:x/../src` for an address, then on Linux and macOS, with `src` present, every reading gives `{repo}/src`, rows 6 to 10 pass, and ripwire clones: the case of CR-9 without the `@`. The choice can be right (a folder name on Linux may hold a `:`), but the spec states it as a fact, and neither a fact of C018-NFR-002 nor a limit of C018-DOD-008 records what is left open. On REF-WIN nothing changes: row 7 refuses such a word.
- **Suggested fix:** either (a) keep the form a path word and say what it rests on: an assumption beside "Path words" (for example `[ASSUMPTION: ripwire-address-prefixes]`, ripwire 0.6.5 clones only words with the four prefixes of C018-R-001 §4), stated among the limits of `SAFETY.md` (C018-DOD-008) or recorded as a fact of C018-NFR-002; or (b) make the third form git's own rule, a `:` with no `/` before it, the drive letter of Windows apart. (b) adds no refusal on Windows, where row 7 already refuses these words, and none in the corpus, whose ripwire path words hold no `:` (Points of re-review 2, item 1). Owner: spec-writer.
- **Status:** resolved — by option (b). The third form of "Path words" is git's rule: a `:` with at least two characters and no `/` before it, with or without a user name (`10-spec/spec.md:269-270`), so a drive letter of Windows stays a path (`:275-277`). The rationale of C018-REQ-103 gives the reason (the parser of ripwire is unread, so the forms take every word that git reads as a remote address) and the way to a folder whose name holds a `:`, `./a:b` (`:255`); refusal row 6 (`:1713`) and the glossary row "Web address" (`:1662`) agree. The one word of the third form that no later row refuses on Windows, `\\?\` before a drive letter, `:` and a separator, is stated (`:255`, `:1713`) and has a row for each caller (`:768-769`, explained at `:788-792`). No allowed case is lost (Points of re-review 3, item 1). The bound of two characters off Windows: Points of re-review 3, item 4.

### CR-14 — The note after C018-TS-150 says each form has rows that only it decides, but no word fits the first form alone
- **Severity:** minor
- **Refs:** C018-TS-150, C018-REQ-103
- **Evidence:**
  - "Each form of "Path words" (C018-REQ-103) has rows that only it decides." — `10-spec/spec.md:779`
  - "A word may fit more than one form. The third takes every word of the first, and each word of the second that holds a `:` with no `/`" — `10-spec/spec.md:272`
  - "| Linux   | the Claude Code hook                   | web address that, read as a path, names an existing folder | ripwire https://../src --hotspots | https://../src          | 6   |" — `10-spec/spec.md:759`
- **Why it matters:** a scheme of two or more characters followed by `://` puts at least two characters and no `/` before the first `:`, so every word of the first form fits the third, as "Path words" itself says. No row can be one that only the first form decides: `https://../src` and the other rows with `://` are refused by the third form alone just as well. The note tells the test-designer, and the reviewer who checks C018-DOD-001, that each form is shown on its own, which holds for the second form (`git@x/../src`, `:763`) and the third (`:764-767`) only; the paragraph then names no first-form row, so the reader is left to find one that cannot exist. No decision changes: the first form adds no word to the third.
- **Suggested fix:** in the note, write "The second and the third form each have rows that only they decide; the first form lies within the third ("Path words"), so both decide its rows." Owner: test-designer.
- **Status:** open

## Points of the brief (round 1)

1. **Lite limit and singularity.** Three stories and ten requirements (five MODIFIED, five ADDED), within the profile thresholds; the four source modules were accepted by P-01 (Q-archivepath-01, Q-nestedrepo-01). No requirement has two responses. C018-REQ-101, C018-REQ-103 and C018-REQ-105 have triggers joined by "or" and one response: a denial with its rule and a reason. C018-REQ-103 comes closest to two behaviours: the ripwire rule of Q-ripwirepath-01 and the ast-grep rule beyond Q-scope-01. But its criteria keep them apart (C018-AC-103.1 and C018-TS-112 for ripwire, C018-AC-103.2 and C018-TS-114 for ast-grep), and C018-NFR-001 (c) counts them separately. A split would only add traceability, and it would take the change to 11 requirements, past the lite threshold, which needs P-01. No finding.
2. **Left to CHG-010.** Sound: an ADDED requirement replaces nothing, so both archives work in either order. CHG-010 needs a note: CR-2.
3. **C013-REQ-105.** The narrowing reading holds for its table. Its scenario C013-TS-117 does not: CR-5.
4. **ast-grep and Q-scope-01 (CR-17).** The rule is within the approved G-2: "ast-grep takes no path in an agent folder" (`00-ideation/ideation.md:70`). The place of C018-REQ-104 is what CR-17 asked for, and no allowed case is lost (E-90). The approved ideation still has the reversed sentence "This goes beyond the candidate that round 1 rejected, by one program." (`00-ideation/ideation.md:130`); the spec states it correctly (`10-spec/spec.md:112`, `:226`). P-01 should hear that sentence at G2. No finding.
5. **Rows 4 and 7.** CR-1, which also covers row 6.
6. **Ssh form on Windows.** CR-4.
7. **Spellings and macOS.** CR-7. No question for P-01.
8. **Glossary and G0.** CR-6. No G0 needed.
9. **Counts.** Verified by reading:
   - `ALLOWED_AT_B72A877` holds 197 numbers, among them 360 and the ten `serena-launch` cases (`tests/guards/bash-corpus.test.ts:107-119`); 197 − 11 = 186.
   - The only allowed ripwire cases whose path word is not `.` are BG-076, BG-441 and BG-671.
   - The only case whose `--cwd` names `.sdd` or `agent-memory` is BG-360.
   - No case has a session `cwd`; the one `"cwd": null` is a denial (`tests/guards/bash-corpus.json:2387`).
   - Twelve `serena-launch` cases are allowed: the ten, BG-675 and BG-768.
   - Among the `serena-launch` cases only BG-664 carries `form_only`. BG-569, BG-577 and BG-581 are the only `form_only` ripwire cases with a path word other than `.`.
   - The `form_only` cases of ast-grep and of `--cwd` stay allowed on the sdd MCP server under the new rules. `archive --dry-run` is a reading command (`tests/guards/bash-corpus.json:3186`, allowed with a `--cwd` outside the repository), so the server allows BG-673 and it keeps the mark.
   - No finding.

**Carried points.**
- CR-16 (a) is settled: `10-spec/spec.md:113`, `:273`.
- CR-16 (b) is settled: C018-TS-116, five fixtures.
- CR-17 is settled: `10-spec/spec.md:252-253`, `:226`.
- CR-18 is settled: Q-nestedrepo-02; C018-REQ-107; "Names" covers `HEAD` and `.gitattributes`.
- `BG-360` and C013-AC-106.2 are settled: C018-REQ-109 replaces C013-REQ-106, and C018-TS-140 replaces C013-TS-124.

**Fidelity.**
- P-01's seven answers are followed: Q-scope-01, Q-cwdrule-01, Q-ripwirepath-01, Q-archivepath-01, Q-nestedrepo-01, Q-nestedrepo-02 and Q-fixrelease-01 (C018-DOD-012).
- G-1 to G-7 each have their requirements and checks, and the non-goals are kept.
- The two changes to the lists of ideation §5 (C002-REQ-607 modified, C001-REQ-817 left as it is) are stated with their reasons.

## Points of re-review 1

1. **Lite count.** Ten requirements, C018-REQ-101 to C018-REQ-110, three stories and two NFRs (15 headings of these types in `10-spec/spec.md`); the fix of CR-1 widened the IF clauses of C018-REQ-101 and C018-REQ-103 and added no requirement. TR-01 to TR-05 are at 100 %.
2. **Scope.** Nothing added goes beyond the approved ideation:
   - The Windows refusal of a word that the bash guard cannot resolve refuses a spelling, not a folder. `C:/work/notes` stays allowed as `--cwd` of a reading subcommand, so non-goal 4 holds (`00-ideation/ideation.md:86`). For ripwire it is the rule of a writing `--cwd` that the ideation names (`:131`), whose rule 2 already holds these words (`src/hooks/guard-bash.ts:224`).
   - The web address "as such" carries out G-2 "every web address is refused" (`:70`); CR-9 says where it does not yet do so.
   - `{cased}`, C018-TS-148 and C018-TS-149 are test design.
   - Scope, "Later, CHG-010", and the macOS limit are notes and a text of `SAFETY.md` of ideation §5.
   - No allowed case flips through the new Windows refusals: the allowed ripwire path words are `.`, `src`, `src/a.ts` and `/c/repo` (round 1, point 9), the allowed ast-grep paths `src` and `lib` (E-90), and no allowed `--cwd` word of `tests/guards/bash-corpus.json` is one that `ambiguousWindowsPath()` flags (read: `C:\PROGRA~1\repo`, `C:\repo\`, `'C:\my repo\'` and the `{repo}/…` forms). C018-NFR-001 (b) stays at 0.
3. **Checked on the set, no finding.**
   - "Words" against `ambiguousWindowsPath()` (`src/io/paths.ts:153-167`): the same shapes (`\\?\GLOBALROOT` counts as a device path). `{repo//}` is flagged nowhere: line 159 strips `C:\` and line 161 skips the empty segment. The reasoning of C018-TS-151 and of the `{repo//}` row of C018-TS-112 holds, and ripwire does not take `C://` for an address (C018-R-001 §4).
   - Row 6 runs before row 7, and on the hooks step 2 refuses a web address before both: shape a needs one letter before the `:` (`src/hooks/guard-bash.ts:330-331`).
   - Rows 9, 10, 13 and 14: each trigger names its requirement, and the reasons that keep today's text start with it (`src/hooks/guard-bash.ts:244`, `:265`, `:308`, `:310`). Row 14 keeps the wording of C002-REQ-517 (`.sdd/_living/CAP-cli-distribution.md:115`).
   - "Cases that lose the mark": BG-569, BG-577 and BG-581 reach row 10 at step 3 for every caller, shapes b and c pass step 2, and BG-664 reaches row 12 at step 5. BG-672 and BG-673 get the mark. C018-TS-145 and C018-DOD-006 agree.
   - "Systems": only step 2 reads `windows` (`src/hooks/guard-bash.ts:723`). No Linux row holds a word that the function flags, except the web addresses of C018-TS-150 (checked: C018-TS-119, C018-TS-120, C018-TS-145 to C018-TS-147, C018-TS-150).
   - The coverage table holds C018-TS-145 to C018-TS-151, each in a fitting cell.
   - C018-REQ-109 rationale, US-103 "Out of scope" and Scope "Later, CHG-010" agree with the requirements and with the CHG-010 sources (CR-2).
   - Observations for the plan, not findings. The reason of row 4 gives no cause on Windows, where row 7 gives `<why>`, but C018-REQ-101 asks only for the word, and the text is today's for a writing subcommand. C018-DOD-013's "none of them calls `pathKey()`" reads as being about the six names. The linked-folder test of the script word (`src/hooks/guard-bash.ts:181`, kept by step 4 of "The test for an agent folder") compares folders with `pathKey()`, so the plan should say which comparison stays there.

## Points of re-review 2

1. **The three forms against the corpus.** No allowed case is lost; C018-NFR-001 (b) stays at 0.
   - No command of `tests/guards/bash-corpus.json` holds an `@` that a `:` follows (searched over the whole file: no match).
   - No ripwire or ast-grep command there, or in any file under `tests/`, holds an `@` at all.
   - No allowed ripwire path word holds `://` or starts with `git@`. The allowed path words stay `.`, `src`, `src/a.ts` and `/c/repo` (round 1, point 9).
   - The web address is a check of ripwire only ("Step 3, ripwire: rows 6, 7, 8, 9 and 10"; ast-grep rows 7 and 11, `10-spec/spec.md:1739`), so ast-grep path words keep their judgement.
   - The spec's own allowed rows are no web address. `{repo}/src` (C018-TS-115) starts with a drive letter on Windows, so no `@` stands before its first `:`. An absolute path elsewhere starts with `/`, which the second and third forms exclude. `{repo//}/src` has a scheme of one character (C018-TS-151).
2. **The rows of `git@github.com:x/../src` against the order of the checks.**
   - **sdd MCP server on Windows** (`:757`):
     - Step 1 finds no compound command.
     - Step 2 does not run on the server (`:1733`, `:1744`; E-86).
     - At step 3 the session folder `{repo}` lies in no agent folder, and today's entry admits the word, since `else if (!w.startsWith("-") && w !== "") paths++;` (`src/hooks/guard-bash.ts:607`) takes any word as the path.
     - The narrowed entry then gives rows 6 to 10 in turn. The word starts with `git@`, so row 6 comes before the row 7 that `ambiguousWindowsPath()` would give the segment `git@github.com:x`.
   - **Linux row** (`:756`): `windows: false` turns off step 2 only (`:391-393`), so the decision follows the same path on REF-WIN.
   - **Claude Code hook on Windows:** it would refuse the word at step 2. The word holds a `/` and a `:` and fits none of the shapes a to c (`:296-298`). C018-TS-147 shows this with the same form (`:793`), so C018-TS-150 rightly leaves that caller out. Row 6 says all of this (`:1669`).
3. **The texts agree.**
   - "Path words" (`:265-273`), row 6 (`:1669`) and the glossary row "Web address" (`:1618`) give the same three forms and the same scheme of at least two characters. Row 6 and the glossary row repeat the forms that "Path words" defines; they agree now.
   - The example `C://repo/src` (`:272`) and the note on `{repo//}` after C018-TS-112 (`:714`) agree: a drive letter is no scheme, and the third form does not take it.
   - C018-COMP-002 names the web address among its refusals (`:1906`).
4. **Observations, not findings.**
   - Every web address of the first and third forms holds a `:` outside a drive letter, so on Windows it is also a word that the bash guard cannot resolve ("Words", `:178-181`). Read literally, C018-DOD-002 ("each case of a word that the bash guard cannot resolve … is limited to `win32`", `dod.md:17`) also takes the web-address case of C018-NFR-001 (c). Either reading gives the same corpus result, since row 6 refuses on every system.
   - C018-DOD-007 asks `SAFETY.md` to say that the ripwire path names an existing file or folder "so that a web address is refused" (`dod.md:22`). Since CR-9 a web address is refused as such, also where it leads to an existing folder. The statement is true; the writer of `SAFETY.md` can name the forms of "Path words".
5. **G2 readiness.** CR-1 to CR-11 are resolved. CR-12 (minor, test-designer) and CR-13 (minor, spec-writer) are open. No blocker and no major finding is open, lint gives 0 findings and the trace is at 100 %.
   - From the critic's side the spec can go to G2.
   - The two minor findings change no decision on REF-WIN. Each needs a few lines: two or three rows of C018-TS-150, and a sentence or an assumption beside "Path words".
   - They can be fixed before the gate or carried open with the approval.
   - P-01 should still hear point 4 of round 1, the reversed sentence of the approved ideation.

## Points of re-review 3

1. **Corpus impact of the wider third form.** No allowed case is lost; C018-NFR-001 (b) stays at 0.
   - Only two ripwire commands of `tests/guards/bash-corpus.json` hold a `:`: `BG-087`, "ripwire . --edit=src/a.ts:10-12" (`tests/guards/bash-corpus.json:733`), and `BG-448`, "ripwire . --max-tokens=4000 --edit=src/a.ts:1-2" (`:4049`). In both the `:` stands in an option word, which is no path word ("Path words", first bullet), and both expect `deny`.
   - The ripwire path words of the corpus are `.`, `src`, `src/a.ts`, `a b` (two words, a denial), `src/*`, `~/src`, `#src` and `/c/repo`; none holds a `:`. The rationale's "no ripwire path word of the corpora holds a `:`" (`10-spec/spec.md:255`) holds.
   - The spec's allowed ripwire rows stay allowed: `{repo}/src` (C018-TS-115, `:887`) has the one letter of its drive before its `:` on Windows and starts with `/` elsewhere; `{repo//}/src` (C018-TS-151) likewise; `'app/[id]'` holds no `:`.
   - The web address remains a check of ripwire only ("Step 3, ripwire: rows 6, 7, 8, 9 and 10", `:1783`), so the `--cwd` and ast-grep words keep their judgement.
2. **The new rows against the order of the checks.** Each holds, read against the code.
   - **`deploy@example.com:x/../src` and `github.com:x/../src`** (`:764-767`):
     - On the sdd MCP server step 2 does not run (E-86), and at step 3 row 6 comes first (`:1783`).
     - On the Linux rows `windows: false` turns off step 2 only (`src/hooks/guard-bash.ts:723`), and row 6 comes before the row 7 that `ambiguousWindowsPath()` gives these words on REF-WIN (`src/io/paths.ts:162`).
     - The Windows hook would refuse them at step 2, since each holds a `/` and a `:`; so there is no such row (`:772-773`).
   - **`git@x/../src` on the hook** (`:763`):
     - `gitBashCanChange()` lets it pass (`src/hooks/guard-bash.ts:330-331`): it starts with a letter and holds none of `=`, `,`, `;`, `:` and the quotes, so step 2 does not refuse.
     - Row 6 takes it by the second form.
     - Without that form nothing refuses it: `ambiguousWindowsPath()` flags no segment, and the three readings give `{repo}/src`, as the note says (`:779-780`).
   - **`{\\?\repo}\src` on both callers** (`:768-769`). The quoting claim of `:790-792` holds:
     - `tokenise()` takes the text between single quotes as it stands (`src/hooks/guard-bash.ts:77-81`), so the `\` and the `?` reach the word unchanged.
     - The word holds no `/`, so `gitBashCanChange()` returns false at its first test (`:330`), and step 2 does not judge it on the hook.
     - Today's ripwire entry admits it as the path word (`:607`) and reads no raw word for `?`, so step 3 gives row 6 on the hook as on the server.
     - Without row 6 nothing refuses it: `ambiguousWindowsPath()` strips `\\?\` and then `C:\` (`src/io/paths.ts:158-159`) and flags no segment; `normalisePath()` (`:78`) and `physicalPath()` (`:125`) drop the prefix, so rows 7 to 10 see `{repo}/src`.
   - **"Each other word of the third form is a word that the bash guard cannot resolve"** (`:255`) holds on Windows:
     - Where no `\` stands before the first `:`, that `:` lies in the first segment, which line 162 flags; line 156 cannot take the word, since at least two characters stand before the `:`.
     - Where a `\` stands before it, line 159 strips a drive only from the body after `\\?\`, so every other `:` stands in a segment and is flagged; `\\.\` and `\\?\GLOBALROOT` are flagged at line 157.
     - So `\\?\` before a drive letter, `:` and a separator is the one exception, as row 6 says (`:1713`).
   - **C018-TS-152** (`:807-825`):
     - Row 6 does not take `src/x@y:z` or `./a:b`, since a `/` stands before the first `:`.
     - On the server row 7 refuses each, since line 162 flags the segment `x@y:z` or `a:b`.
     - On the hook step 2 would refuse both first, because shape b excludes the `:`. This is why the rows go to the server.
3. **The texts agree.**
   - "Path words" (`:265-277`), the rationale (`:255`), row 6 (`:1713`) and the glossary row "Web address" (`:1662`) give the same three forms, the same two bounds of two characters, and the same examples on either side of them.
   - The coverage table lists C018-TS-152 under boundary and the new rows of C018-TS-150 under abuse (`:1587`).
   - C018-DOD-001 runs C018-TS-101 to C018-TS-152 (`dod.md:16`), and no scenario above C018-TS-152 exists.
   - The trace places C018-TS-152 under C018-AC-103.1, and lint gives 0 findings.
4. **Observations, not findings.**
   - **Two characters before the `:`, off Windows.** The bound holds on every system, as "each told from the word alone" asks. So off Windows a word with one character before its `:` (`x:/../src`), or a scheme of one character, stays a path word, which git off Windows reads as a remote address. The rationale's "every word that git reads as a remote address" (`:255`) holds with the bound that its next sentence states. This is the drive-letter exception that CR-13 (b) proposed. No prefix of C018-R-001 §4 has one character, and nothing changes on REF-WIN.
   - **Re-review 2, item 4, first bullet, no longer holds for one word.** `\\?\C:\…` is a web address on Windows that is not a word that the bash guard cannot resolve; the spec says so itself (`:255`). C018-DOD-002 is unaffected: C018-NFR-001 (c) asks for one web-address case, of any form.
   - **The cells with `{\\?\repo}` hold `\\`.** The tests read Examples through `examplesOf()` (`tests/integration/chg007/outline.ts:33-39`) and `splitCells()` (`src/model/blocks.ts:46-66`), which unescapes `\|` only. A test therefore reads the placeholder as written, where a Gherkin parser would read `\\` as one `\`. This is for the plan, which maps the placeholder.
   - **The test for a web address and the platform.** The Linux rows of C018-TS-150 run on REF-WIN, where the process reports `win32`. They show that row 6 comes before row 7, not that the test reads no platform. C018-DOD-013 asks that of the comparison of names only. The plan may add the test for a web address to the unit runs of C018-TS-148 and C018-TS-149 under three platforms, or to the review of C018-DOD-013.
5. **G2 readiness: go.**
   - CR-1 to CR-13 are resolved. CR-14 (minor, test-designer, one sentence of a note) is open.
   - No blocker and no major finding is open, lint gives 0 findings, and the trace is at 100 %.
   - From the critic's side the spec can go to G2. CR-14 changes no decision and can be fixed before the gate or carried open with the approval.
   - P-01 should still hear point 4 of round 1, the reversed sentence of the approved ideation.
   - The record in CHG-010 that CR-2 leaves to the conductor is still to be made: no file of `.sdd/010-reliable-records-and-role-tools/` names CHG-018 or a C018 ID (searched).

## Why no further findings (re-review 2)

Re-review 2 has two new findings. For each rubric section, applied to the set in the frontmatter:

- **Stories.** C018-US-101, C018-US-102 and C018-US-103 did not change. The three forms of a web address carry out "every web address is refused" of G-2 (`00-ideation/ideation.md:70`), which C018-US-101 closes. The new text of the note after C018-TS-130 and of "Host capabilities" touches no story.
- **Requirements.** The statement of C018-REQ-103 did not change; it keeps one response (a denial with its rule and a reason) and its EARS shape (lint 0). The forms are defined once, in "Path words", with the scheme length in characters. Each form is told from the word alone and reads no file, so it is testable from outside. No allowed case is lost (Points of re-review 2, item 1). The one inconsistency in the new rationale is CR-13.
- **NFRs.** C018-NFR-001 (c) asks for a web-address case among the cases of C018-REQ-103, and one case is enough for a check. Its Method and C018-DOD-002 now state the same limit to `win32` (CR-11). The environment, REF-WIN with a `win32` replay host, is unchanged.
- **Acceptance.** The rows of C018-TS-150 follow the order of the checks for both callers and systems (Points of re-review 2, item 2). C018-TS-147 keeps the Windows hook row of the `git@` form at step 2, and C018-TS-151 keeps the bound of the scheme length. The row of C018-TS-130 with a file link now runs in the stated environment. The one gap is the third form: CR-12.
- **Domain, interfaces, architecture.** The glossary row "Web address" links "Path words" and agrees with it. The trigger of row 6 names its requirement, its place in step 3 and the callers on which step 2 refuses first, as the table "Order of the checks" does (`10-spec/spec.md:1733-1739`). Its reason text did not change. C018-COMP-002 lists the refusal.
- **DoD.** C018-DOD-001 now names the capabilities of the host, makes 0 skipped rows a condition that can be checked, and agrees with "Host capabilities" and with the note after C018-TS-130. C018-DOD-002 states the full limit of the method. C018-DOD-006, C018-DOD-010, C018-DOD-011 and C018-DOD-013 are unaffected by the three forms, and C018-DOD-007 holds (item 4).

## Why no further findings (re-review 3)

Re-review 3 has one new finding, CR-14. For each rubric section, applied to the set in the frontmatter:

- **Stories.** C018-US-101 and C018-US-103 did not change. The third form as git's rule carries out "every web address is refused" of G-2 (`00-ideation/ideation.md:70`). The refusal of `\\?\C:\…` refuses a spelling of a folder that has a plain spelling, so no use that G-6 keeps is lost (Points of re-review 3, item 1).
- **Requirements.** The statement of C018-REQ-103 did not change: one response, its EARS shape (lint 0), Delta ADDED, priority Must. The third form is told from the word alone and reads no file, with its bound in characters. The rationale states the reason for git's rule, the bound for the drive letter, the way to a folder whose name holds a `:`, and the one Windows word that only row 6 refuses; each statement on code matches `src/io/paths.ts` and `src/hooks/guard-bash.ts` (Points of re-review 3, item 2). It cites C018-CON-05 ("refuse when in doubt") for the breadth of the forms, which fits that constraint's fail-closed source. The one statement that contradicts "Path words" is the note of CR-14.
- **NFRs.** C018-NFR-001 (c) asks for one web-address case, of any form, and its count (b) stays at 0 (Points of re-review 3, item 1). Method, threshold and environment did not change.
- **Acceptance.** Every new row has a concrete word, caller, system and refusal row, and each follows the order of the checks (Points of re-review 3, item 2). C018-TS-152 shows one behaviour, the bound of the third form, and tells the wrong implementations it names apart by the row of the reason. The fixture `{\\?\repo}` is defined, for Windows rows only (`10-spec/spec.md:419-420`). The coverage table places the new scenario and rows in fitting cells, and no new `n/a` cell was added.
- **Domain, interfaces, architecture.** The glossary row "Web address" links "Path words" and agrees with it. The trigger of row 6 states its place before row 7, the callers on which step 2 refuses first, the words with a `\` that it takes, and the `\\?\` exception, each as the code reads. Its reason text did not change, and C018-COMP-002 still names the refusal (`:1950`).
- **DoD.** The range of C018-DOD-001 now ends at C018-TS-152, the last scenario. C018-DOD-002 is unaffected (Points of re-review 3, item 4). C018-DOD-007 holds as in re-review 2, item 4.

## Rubric
Results on the set of re-review 3; a finding resolved in a re-review counts as `pass`.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass (P-01) |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass (TR-01) |
| stories | S5 Out of scope stated where a neighbour exists | pass (C018-US-103 against C010-US-503, unchanged) |
| stories | S6 Traces to the ideation | pass (the third form carries out G-2, `00-ideation/ideation.md:70`) |
| requirements | R1 Singular outcome | pass (the three forms are triggers of the one denial of C018-REQ-103) |
| requirements | R2 Testable | pass (each form is told from the word alone) |
| requirements | R3 Unambiguous | pass ("Path words" defines the forms once; row 6 and the glossary row agree with it) |
| requirements | R4 Correct EARS pattern | pass (lint 0) |
| requirements | R5 Implementation-free | pass (the statement names no function; the rationale cites `ambiguousWindowsPath()` and `normalisePath()` as evidence of today's code) |
| requirements | R6 Complete | pass (CR-13 resolved: the forms take git's ssh form with and without a user) |
| requirements | R7 Consistent | CR-14 (the note after C018-TS-150 against "Path words" on the first form); CR-13 resolved |
| requirements | R8 Feasible | pass (the forms read no file; no allowed case is lost) |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values with units and limits | pass (two characters before the `:`, two in the scheme) |
| requirements | R11 Delta and evidence | pass (C018-REQ-103 is ADDED) |
| requirements | R12 Priority set and consistent | pass (Must) |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | pass (unchanged: REF-WIN, replay host `win32`) |
| NFRs | N5 Covered by a DoD item | pass (C018-DOD-002) |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass (TR-02, TR-03; C018-TS-152 under C018-AC-103.1) |
| acceptance | A2 Scenarios observable and concrete | pass (each new row names its word, caller, system and refusal row) |
| acceptance | A3 One behaviour per scenario | pass (C018-TS-152: the bound of the third form) |
| acceptance | A4 Error and abuse cases present | pass (CR-12 resolved: rows for the third form, its bound and the `\\?\` word) |
| acceptance | A5 `n/a` cells justified | pass (no new `n/a` cell) |
| domain | D1 Entities, attributes, owner, invariants | pass (no entity; the glossary row "Web address" links "Path words") |
| domain | D2 Lifecycles with > 2 states | n/a: no state machine (Domain notes) |
| interfaces | D3 Interfaces parse and name their errors | pass (row 6 matches the order of the checks and the code read, Points of re-review 3, item 2) |
| architecture | D4 Components with ID, responsibilities, requirements | pass (C018-COMP-002 names the refusal of a web address) |
| architecture | D5 Decisions with alternatives recorded | pass (git's rule chosen over an assumption on ripwire, with its reason, in the rationale of C018-REQ-103) |
| DoD | O1 Every REQ and NFR covered | pass (TR-05) |
| DoD | O2 Evidence types fit the statements | pass (C018-DOD-001's range ends at the last scenario, C018-TS-152) |
| DoD | O3 Global items referenced | pass (DOD-G-01 to DOD-G-07) |
| index | X1 Index is navigation only | n/a: a lite change has no index file |
