---
artifact: critic-report
change: CHG-018
phase: 10-spec
reviewed_ids: [C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-105, C018-US-101, C018-US-103, C018-AC-101.3, C018-AC-102.2, C018-AC-103.1, C018-AC-105.2, C018-TS-105, C018-TS-106, C018-TS-122, C018-TS-150, C018-TS-156, C018-TS-157, C018-TS-158, C018-TS-159, C018-TS-160, C018-NFR-001, C018-IF-001, C018-CON-01, C018-COMP-001, C018-COMP-002, C018-COMP-009, C018-DOD-001, C018-DOD-002, C018-DOD-005, C018-DOD-013]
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

**Re-review 4 (2026-12-12).** Focused re-review of the revision for D-001 (`../change.md`, defects; Gate log row "Revise") and of P-01's answers
Q-linkgap-01, Q-linkgap-02 and Q-linkgap-03 (`../20-plan/questions-log.md`, rounds 1 to 3). What changed was read from
`git diff 256cc5c` (256cc5c is the commit of the G2 approval) for `10-spec/spec.md`, `10-spec/dod.md` and `change.md`: "Words" (readings,
starts); the statements and rationales of C018-REQ-101, C018-REQ-102, C018-REQ-103 with "Path words", and C018-REQ-105; the row of C013-REQ-109
among the living requirements; "Systems" and the guard fixture; C018-TS-153 to C018-TS-160 and the title of C018-AC-102.2; the coverage table;
the glossary rows "Reading" and "Workspace root"; Interfaces: the placeholder `<folder>`, refusal rows 1, 3, 5, 6, 9, 10 and 13, step 3 of "The
test for an agent folder" (the walk), "Places", "Starts", "Readings of the further tests", "Order of the checks" and "Contract texts that
change"; C018-CON-05, C018-COMP-001, C018-COMP-002, C018-COMP-007, the as-is table, the component view and "What the plan must know"; the range
of C018-DOD-001. Set: these IDs and the IDs linked to them (frontmatter); the tasks of the plan are left to the critic of
`20-plan/90-critic-report.md`. Read in the working tree at HEAD 1643241. Also read: `src/io/paths.ts:60-167` and `:333-339`,
`src/io/repo-root.ts`, `src/hooks/guard-bash.ts:155-342`, `src/cli.ts`, `src/cli/run.ts:135-161`, `src/cli/commands.ts:530-559`,
`src/workspace/find.ts`, `.sdd/_living/CAP-packaging-safety.md:1471-1477`, `20-plan/30-impact/hotspots.md` §5, `.github/workflows/check.yml`,
`tests/guards/bash-corpus.test.ts` (searched), `tests/guards/bash-corpus.json` (searched; it ends at BG-793) and the CHG-010 files that name
CHG-018 or the option `windows` (searched). Run: `sdd lint 018 --phase 10-spec --json` (0 findings), `sdd trace 018` without `--write` (TR-01 to
TR-08 and TR-11 at 100 %, the same two open items), `git diff 256cc5c` (stat, then the three files), `git diff HEAD --stat` on the cited
sources, and `git grep` at HEAD and at 256cc5c; a first `git -C … diff` was refused by the session's bash guard and rerun without `-C`. No guard
probe and no spelling was typed. Line numbers in the status of CR-14, in CR-15 to CR-18 and in the Points of re-review 4 are those of the
current text. That `process.cwd()` gives the folder after links on Linux and macOS, that a junction can point to a missing folder, and that
`os.tmpdir()` on macOS lies below `/var`, a link to `/private/var`, is general knowledge, not looked up.

**Re-review 5 (2026-12-12).** Focused re-check of CR-14 to CR-18 and of the text changed for them, as the brief lists it: C018-IF-001, "Starts"
› "Root", and "Readings of the further tests", rows 3 and 13; C018-COMP-001 (the test of a linked folder), C018-COMP-002 ("Depends on") and
"What the plan must know"; C018-CON-01, now limited to the comparison of a path segment with the six names, and C018-DOD-013; Requirements,
"Words", and the rationales of C018-REQ-101 and C018-REQ-105; the new bullet "C002-IF-009 §2.1 and §2.2" of "Contract texts that change";
Acceptance: Fixtures (`{top}` a real path, the link `{repo}-link`), the three allowed Linux rows of C018-TS-157, the notes after C018-TS-150,
C018-TS-156 and C018-TS-157, and the titles of C018-AC-101.3 and C018-AC-105.2. Set: these IDs and the IDs linked to them (frontmatter). Read in
the working tree at HEAD 57e545d; the revision is still uncommitted (the last commit of `10-spec/spec.md` is 256cc5c), so what changed was taken
from the brief and from the quotes of re-review 4. Also read: `src/io/repo-root.ts`, `src/io/paths.ts:60-167`, `src/hooks/guard-bash.ts:150-284`,
`src/cli/commands.ts:558-568`, `tests/replay/expect.ts`, `tests/guards/bash-corpus.test.ts:45-69`, `scripts/release/replay.ts`,
`docs/releases/release-record.schema.json` and `tests/guards/fixture.ts` (searched), `tests/guards/bash-corpus.json` (searched; it still ends at
BG-793), §2.1 and §2.2 of the archived `verification-records.md` of CHG-002, and `20-plan/plan.md`, "Decisions of the plan", with its rows that
name the replay rule (searched). Run: `sdd lint 018 --phase 10-spec --json` (0 findings), `sdd trace 018` without `--write` (TR-01 to TR-08 and
TR-11 at 100 %, the same two open items), `git log` on `spec.md` and `git log -1`. A first `cd … && node …` and a first `git -C … log` were refused
by the session's bash guard and rerun alone and without `-C`; no guard probe and no spelling was typed. Line numbers in the statuses of CR-14 to
CR-18, in CR-19 and CR-20 and in the Points of re-review 5 are those of the current text. The set of re-review 4, which the frontmatter held
until now: C018-REQ-101 to C018-REQ-103, C018-REQ-105, C018-US-101, C018-US-103, C018-AC-101.1 to C018-AC-101.3, C018-AC-102.1 to
C018-AC-102.4, C018-AC-103.1 to C018-AC-103.5, C018-AC-105.1 to C018-AC-105.4, C018-TS-101 to C018-TS-117, C018-TS-121 to C018-TS-125,
C018-TS-145 to C018-TS-148, C018-TS-150 to C018-TS-160, C018-NFR-001, C018-INV-01, C018-IF-001, C018-COMP-001, C018-COMP-002, C018-COMP-007,
C018-CON-05, C018-DOD-001, C018-DOD-002, C018-DOD-007.

**Publication.** This report describes gaps of release 0.1.1. It goes out with the push of 0.2.0 (Q-fixrelease-01), not earlier.

## Summary
Open findings after re-review 5. CR-1 to CR-18 are resolved; CR-19 and CR-20 are open.

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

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
- **Status:** resolved — re-checked in re-review 5: the note now reads "The second and the third form of "Path words" (C018-REQ-103) each have rows that only they decide; the first form lies within the third ("Path words"), so both decide its rows, such as `https://../src`." (`10-spec/spec.md:916-917`), which agrees with "Path words" (`:291-292`).

### CR-15 — "Starts" compares an absolute word from the second start with the real path of the root, so a session given through a linked folder loses each absolute writing `--cwd` inside the repository
- **Severity:** major
- **Refs:** C018-IF-001, C018-REQ-101, C018-REQ-109, C018-TS-157, C018-COMP-002
- **Evidence:**
  - "Rows 3 and 13 compare the lexical reading from the first start with that root as written, and the other readings, from the second start the lexical one included, with its real path, since the second start is itself a real path. So a session under a linked folder, such as `/tmp`, which macOS links to `/private/tmp`, loses no `--cwd` that lies inside the repository" — `10-spec/spec.md:2017-2020`
  - "An absolute folder gives the same readings from both starts (C018-TS-160)." — `10-spec/spec.md:2029-2030`
  - "rows 3 and 13 compare the readings from the second start with the real path of the root found from the first" — `10-spec/spec.md:2262` (C018-COMP-002)
  - "called with the second start it would lose each `--cwd` inside the repository, and let each `serena-config` data folder inside it pass, for a session under a linked folder, as `/tmp` on macOS" — `10-spec/spec.md:2415-2416` ("What the plan must know")
  - "whose folder, read from one of its starts (Words), lies in an agent folder or, for a writing subcommand, resolves neither to the repository root nor to a folder under it" — `10-spec/spec.md:251` (C018-REQ-101)
  - `insideWritten: isInside(normalisePath(root), written),` and `insideReal: isInside(realPath(root), real),` — `src/io/repo-root.ts:60-61`; ``if (at.insideReal) return `sdd ${sub} with a data folder inside the repository (${at.real})`;`` — `src/hooks/guard-bash.ts:266`
  - "| Linux   | {repo}/link-out | sdd trace 001 --write --cwd {repo}/src | allowed" — `10-spec/spec.md:646` (C018-TS-157); every session folder of C018-TS-156 to C018-TS-160 is a link inside `{repo}` (`:530`, `:641-647`, `:745`, `:768`, `:1264-1269`)
  - `const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-bash-"))).split("\\").join("/");` — `tests/guards/bash-corpus.test.ts:53`; `os: [windows-latest, macos-latest, ubuntu-latest]` — `.github/workflows/check.yml:17`
- **Why it matters:** an absolute word reads the same from both starts, as "Starts" says, but "Root" compares that one reading with two roots. Take a session folder given as `/tmp/repo` on macOS: the root as written is `/tmp/repo`, its real path `/private/tmp/repo`. For `sdd trace 001 --write --cwd /tmp/repo/src`, the first start gives `/tmp/repo/src` inside the root as written and `/private/tmp/repo/src` inside the real root. From the second start, `/private/tmp/repo`, the lexical reading of the absolute word is still `/tmp/repo/src`, and "Root" compares it with `/private/tmp/repo`: outside, so row 3 refuses the command. The folder lies under the repository root from both starts, so C018-REQ-101 does not refuse it and C018-REQ-109 allows it, as today's code does (`locateInRepository()` compares like with like). The rule thus loses the very `--cwd` that the bullet says it keeps: "the second start is itself a real path" makes a lexical reading real only for a relative word. Row 13 is not harmed: the first start already refuses each data folder inside the repository, and a reading that is not real, compared with the real root, can only come out "outside" more often. The reason that "What the plan must know" gives for the rule is half wrong: `locateInRepository()` called with the second start would not let a data folder inside the repository pass, since `serenaViolation()` refuses on `insideReal` too. No scenario shows the case. No session folder of C018-TS-156 to C018-TS-160 is given through a link above the root, so the claim of "Root" has no row, for a relative word either. The row with `--cwd {repo}/src` passes only where `{repo}` as written is its real path, which Fixtures do not state. That likely holds on REF-WIN. On macOS, where `check.yml` also runs the tests, `os.tmpdir()` lies below `/var`, and the row fails there unless the test takes the real path of its temporary folder, as the corpus test does.
- **Suggested fix:** in "Starts", give the second start to a relative word only, since an absolute word has the readings of the first start, compared as today; or compare the lexical reading from the second start with the root as written where the word is absolute. Carry the rule into C018-COMP-002 ("Depends on") and into "What the plan must know", and correct the data-folder half of the latter. Add Linux rows to C018-TS-157 with a session folder given through a link to the root, a link `{repo}-link` beside `{repo}` as in the corpus fixture (`tests/guards/bash-corpus.test.ts:61-62`), so that the root as written is `{repo}-link`: `sdd trace 001 --write --cwd {repo}-link/src` and `sdd trace 001 --write --cwd src`, both allowed. In Fixtures, state that `{top}` is a real path. Owner: spec-writer for the rule, test-designer for the rows and the fixture.
- **Status:** resolved — by the first option, in a general form. "Starts" › "Root" (`10-spec/spec.md:2034-2046`) compares from the first start as today and judges a word from the second start only where its lexical reading there differs from the one from the first start, then both readings with the real path of the root; an absolute word is judged as today, and the macOS example of `/tmp/repo` is worked through. "Readings of the further tests" (`:2077`, `:2081-2082`), C018-COMP-002, "Depends on" (`:2313`), "What the plan must know" (`:2464-2472`, its data-folder half corrected with `insideReal`, `src/hooks/guard-bash.ts:266`), "Words" (`:191-193`) and the rationale of C018-REQ-101 (`:255`) say the same. Fixtures state that `{top}` is a real path and add the link `{repo}-link` (`:432-436`); C018-TS-157 has the three allowed Linux rows through that link (`:654-656`), and its note names the wrong comparison that they fail (`:668-673`). Checked against the code and the rows: Points of re-review 5, item 2.

### CR-16 — One call of the sdd CLI is cited at two lines, `src/cli/commands.ts:543` and `:551`
- **Severity:** minor
- **Refs:** C018-REQ-105, C018-IF-001
- **Evidence:**
  - "(`src/cli.ts:6`, `src/cli/run.ts:151`, `src/cli/commands.ts:543`, `src/workspace/find.ts:6`)" — `10-spec/spec.md:184` ("Words"); `src/cli/commands.ts:543` again in the rationale of C018-REQ-105 — `:331`
  - "(`src/cli/commands.ts:551` › `serenaDataDir()`)" — `10-spec/spec.md:2008` ("Starts"); "(`src/cli/commands.ts:551` › `serenaDataDir()`, `resolve()`)" — `:2057` ("Readings of the further tests")
  - `HEAD:src/cli/commands.ts:543:  return userData ? { dir: userDataDir(ctx.cwd, ctx.env), userData } : { dir: resolve(ctx.cwd, given!), userData };` — `git grep` at HEAD 1643241; the same line is `:551` in the working tree, where `src/cli/commands.ts` holds uncommitted edits (`git diff HEAD --stat`: 15 insertions, 7 deletions), and was `:522` at 256cc5c
- **Why it matters:** the slip named in the brief is half of it: `:543` is right at the last commit and `:551` in the working tree, so whichever text a reader takes, two of the four citations point at another line. The file is shared with CHG-004, which is in progress (C004-T-014), so the line moves again; the plan and the implementer look the call up by these numbers.
- **Suggested fix:** cite the call by symbol in all four places, `src/cli/commands.ts` › `serenaDataDir()`, with one line number and the commit it holds for, or with none. Owner: spec-writer.
- **Status:** resolved — the four places cite `src/cli/commands.ts` › `serenaDataDir()` with no line (`10-spec/spec.md:184`, `:334`, `:2025`, `:2083`). In the working tree the function now stands at `src/cli/commands.ts:562`, a third line, which the citation by symbol survives.

### CR-17 — C018-AC-101.3 and C018-AC-105.2 say that today's rule stays, while their new scenarios refuse on Linux what it allows
- **Severity:** minor
- **Refs:** C018-AC-101.3, C018-AC-105.2, C018-TS-157, C018-TS-160
- **Evidence:**
  - "#### C018-AC-101.3 — Folders outside agent folders keep the rule of today, and on Windows a word that the guard cannot resolve is refused for every subcommand" — `10-spec/spec.md:586`
  - "| Linux   | {repo}/link-out | sdd trace 001 --write --cwd ..         | denied with rule GUARD-BASH-001, and the reason is row 3 of the refusal texts, with the folder "{top}" |" — `10-spec/spec.md:642` (C018-TS-157)
  - "#### C018-AC-105.2 — `sdd serena-config` keeps the rule of its data folder" — `10-spec/spec.md:1236`
  - "| {repo}/link-id  | sdd serena-config ../../fx-data                        | denied with rule GUARD-BASH-001, and the reason is row 13 of the refusal texts, with the folder "{repo}/fx-data" |" — `10-spec/spec.md:1265` (C018-TS-160)
  - `const at = locateInRepository(root, folder, cwd);` — `src/hooks/guard-bash.ts:309`; `const at = locateInRepository(findRepositoryRoot(cwd), target, cwd);` — `:264`; both read from the session folder as given only
- **Why it matters:** today both words are read from the session folder as given, where `..` names `{repo}` and `../../fx-data` names `{top}/fx-data`, so both commands pass; the scenarios refuse them. A reviewer who reads the criteria sees no change of the rule, and after the archive the living criteria state "the rule of today" beside scenarios that change it. C018-AC-102.2 got its new words in the same revision ("and a script word", `:713`); these two did not.
- **Suggested fix:** C018-AC-101.3: "Folders outside agent folders keep the rule of today, read from each start of the `--cwd` word, and on Windows …"; C018-AC-105.2: "`sdd serena-config` keeps the rule of its data folder, read from each start". Owner: test-designer.
- **Status:** resolved — the titles read "Folders outside agent folders keep the rule of today, read from each start of the `--cwd` word, and on Windows …" (`10-spec/spec.md:592`) and "`sdd serena-config` keeps the rule of its data folder, read from each start" (`:1251`), as the fix proposed.

### CR-18 — The note after C018-TS-156 rests on a draft file of the plan and settles an open point that this file leaves to the plan
- **Severity:** minor
- **Refs:** C018-TS-156, C018-TS-157, C018-TS-158, C018-TS-159, C018-TS-160
- **Evidence:**
  - "and its replay leaves out the session folder of a corpus case (`../20-plan/30-impact/hotspots.md` §5, item 1), so a corpus case of these rows is decided by the hooks alone." — `10-spec/spec.md:556-557`; the notes of C018-TS-157 to C018-TS-160 refer to it ("as those of C018-TS-156", `:659`, `:1279`)
  - "The plan has to choose a row (a rule in `tests/replay/expect.ts` and `C002-IF-009` §2.1 as the replay contract) or a place for these cases outside the replayed corpus" — `20-plan/30-impact/hotspots.md:117-118`
  - "20-plan: { status: draft, approved_hash: null" — `change.md:11`
- **Why it matters:** the spec is approved by its hash, the plan file is not. When the plan settles its open point, the sentence of the spec can stop holding with no stale mark. "Decided by the hooks alone" also picks one of the two outcomes that the plan file still weighs, a row of `expectationOf()` or cases outside the replayed corpus. The same sentence already gives the reason that the scenarios need without it: the session folder of the sdd MCP server is its repository root (E-31).
- **Suggested fix:** end the sentence at "(E-31)" and leave corpus cases of these rows to the plan; or cite the code that the plan file reads, without the conclusion. Owner: test-designer.
- **Status:** resolved — the sentence ends at "(E-31)", without the plan file and without "decided by the hooks alone" (`10-spec/spec.md:562`). The sentence that now follows it conflicts with the new contract bullet of C018-IF-001: CR-19.

### CR-19 — The note after C018-TS-156 leaves to the plan how a replay treats the session folder, which C018-IF-001 now decides
- **Severity:** minor
- **Refs:** C018-TS-156, C018-TS-157, C018-TS-158, C018-TS-159, C018-TS-160, C018-IF-001
- **Evidence:**
  - "Where corpus cases of these rows run, and how a replay treats their session folder, is left to the plan." — `10-spec/spec.md:562-563`; the notes of C018-TS-157 to C018-TS-160 refer to it ("as those of C018-TS-156", `:673`, `:776-777`, `:799`, `:1294`)
  - "**C002-IF-009 §2.1 and §2.2**, the replay of a case with a session folder (C018-REQ-102;" — `10-spec/spec.md:2170`, with its row of §2.1 (`:2176`)
  - "For a shell case whose `cwd` is set and differs from `{repo}`, `copilot-hooks` receives that `cwd` in the field `cwd` of its hook input, as for a path case;" — `10-spec/spec.md:2190-2191` (sub-bullet "§2.2, "Working folder"")
  - "The row is the contract of C018-IF-001, "Contract texts that change", bullet "C002-IF-009 §2.1 and §2.2"" — `20-plan/plan.md:49-50`
- **Why it matters:** the spec now states how each replayed mechanism receives and expects a case with a session folder, and the plan takes that bullet as its contract. The note to which five scenarios point still says that this is left to the plan, so the spec and the plan each send the reader to the other for one decision, and after the archive the living scenarios call open what the living interface states. A test-designer who writes corpus cases for these rows and reads the note finds no rule, though one exists. No decision changes: the plan follows the bullet.
- **Suggested fix:** in the note, write "Where corpus cases of these rows run is left to the plan; a replay treats their session folder as C018-IF-001, "Contract texts that change", bullet "C002-IF-009 §2.1 and §2.2", says." Owner: test-designer.
- **Status:** open

### CR-20 — C018-COMP-009 names neither the replay rule for a case with a session folder nor `tests/replay/expect.ts`, though C018-IF-001 names it as the consumer that applies the rule
- **Severity:** minor
- **Refs:** C018-COMP-009, C018-IF-001, C018-REQ-102
- **Evidence:**
  - "C018-COMP-009, whose replay takes the expectation of a case with a session folder; the release check (`scripts/release/replay.ts`), which applies C002-IF-009 §2.1" — `10-spec/spec.md:1970` (Consumers of C018-IF-001)
  - "**Name:** `tests/guards/bash-corpus.json`, `tests/guards/path-corpus.json`, the fixtures that decide them (`tests/guards/bash-corpus.test.ts`, `tests/guards/forms.ts`, `tests/integration/cap11/TS-1125.test.ts`, `tests/replay/suite.ts`), the four replay reports and the bundle `plugins/architect/scripts/sdd.mjs`" — `10-spec/spec.md:2378`
  - "**Responsibility:** as before (C013-COMP-003), plus: hold the cases of C018-NFR-001 and C018-REQ-110 and the flipped cases of `evidence/spec-evidence.md` §4; give every fixture the folder `src` and the file `src/a.ts`; write the reports and build the bundle again" — `10-spec/spec.md:2380`; "**Realizes:** C018-REQ-109, C018-REQ-110, C018-NFR-001" — `:2381`
  - `export function expectationOf(c: AnyCase, mechanism: Mechanism, platform: Platform, corpus: CorpusName = corpusOf(c)): Expectation {` — `tests/replay/expect.ts:109`, which `scripts/release/replay.ts:11` imports
  - "modify `tests/replay/expect.ts` › `expectationOf()` and its head comment: the rule for a case with a session folder" — `20-plan/plan.md:407`
- **Why it matters:** the new row of C002-IF-009 §2.1 becomes a rule of `expectationOf()`, which the replay suite and the release check both use. The interface hands it to C018-COMP-009, but that component lists neither the module, nor the rule, nor C018-REQ-102, the requirement that the row carries out. A reviewer who checks the components against the interfaces (rubric D4) finds no owner for the one change of the release check's expectations, and after the archive the component table, the place that keeps it, does not show it. The plan has the edit (C018-T-004, `20-plan/plan.md:51`), so nothing is lost today.
- **Suggested fix:** add `tests/replay/expect.ts` › `expectationOf()` to the Name of C018-COMP-009; add to its Responsibility "give a case with a session folder the expectation of C018-IF-001, "Contract texts that change", bullet "C002-IF-009 §2.1 and §2.2""; add C018-REQ-102 to its Realizes. Owner: spec-writer.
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

## Points of re-review 4

1. **"Words", the requirements and C018-IF-001 agree**, except for the comparison of "Root" (CR-15).
   - "Words" (`10-spec/spec.md:171-192`) gives three readings and, on Linux and macOS, two starts to four places: "A test that refuses from one start refuses the command". The requirements state the same quantifiers: C018-REQ-101 "read from one of its starts" (`:251`), C018-REQ-102 "found from each start" (`:261`), C018-REQ-103 "in one of its readings" (`:270`), C018-REQ-105 "outside the current repository from each of its starts" (`:330`). A refusal comes from one start; a pass needs each.
   - "Places" (`:1986-1995`), "Starts" (`:2000-2037`) and "Readings of the further tests" (`:2039-2066`) give the same four places two starts where `windows` is false. The ripwire and ast-grep path words keep one start, and the physical reading is one walk from the session folder after links.
   - Rows 1, 3, 5, 9, 10 and 13 name their readings and starts as these sections do. Row 14 judges the word as read, before row 13 (`:2084`), as "Starts" says (`:2027-2030`); row 4 judges the word as read (`:2087-2088`). Row 9 judges every reading before row 10 judges any (`:2080-2081`). The placeholder `<folder>` gives the order of the readings and the folder of row 10 (`:1911-1914`).
   - The code cited holds:
     - `process.cwd()` (`src/cli.ts:6`), the lexical `--cwd` (`src/cli/run.ts:151`) and `findWorkspace()` (`src/workspace/find.ts:6`).
     - `physicalPath()` starts at the real session folder and passes over what it cannot resolve (`src/io/paths.ts:121-146`, `:129-134`); the prefix `\\?\` is dropped (`:125`), and `ambiguousWindowsPath()` skips `..` (`:161`).
     - The comparisons of `locateInRepository()` (`src/io/repo-root.ts:60-61`).
     - `sddCli()` (`src/hooks/guard-bash.ts:175`, `:177-181`), the loop of `serenaViolation()` (`:248-253`), and `BG-410` to `BG-412`.
     - The one slip is CR-16.
2. **The new scenarios against the order of the checks.** Each row gives the stated result, and each scenario fails an implementation without its rule.
   - C018-TS-153: the lexical and the real reading give `{repo}/src` or `{repo}/other-repo`. The physical reading gives `{top}/src`, a missing name since `{top}` holds no `src`, or `{other}`. Row 9 comes before row 10, so the missing name does not change the row. Without the physical reading the rows are allowed or get row 10.
   - C018-TS-154: the real reading `{repo}/src` exists. The walk keeps `link-gone`, `link-loop` or `missing` and reaches `{repo}/src`, so row 10 refuses, with the first entry. `realPath()` returns the lexical path on an error other than ENOENT and ENOTDIR (`src/io/paths.ts:107`, `:113`), so a loop leaves the real reading as stated. Without the reports of the walk the rows are allowed.
   - C018-TS-155: the physical readings are `{repo}/src` and `{repo}/app`, so both rows are allowed. They fail an implementation that refuses each link before a `..`.
   - C018-TS-156: the three readings of the table hold. In the last row `findWorkspace()` gives `{repo}` from `{repo}` and from `{repo}/.sdd`. Read from the first start only, the three rows are allowed.
   - C018-TS-157: `..` names `{repo}` from the first start and `{top}` from the second. `findRepositoryRoot()` finds `.git` in `{repo}`, since `{outside}` holds none. Read from the first start only, the rows are allowed. The row with `{repo}/src`: CR-15.
   - C018-TS-158: from `{repo}/link-y` as given, `findWorkspace()` finds `{repo}`, since `{repo}/link-y/.sdd` names `…/002-y/.sdd`, which does not exist. From the second start it finds `{repo}/.sdd/copy`, so row 5 refuses.
   - C018-TS-159: `scriptWord()` takes any word whose last segment is `sdd.mjs` (`src/hooks/guard-bash.ts:157`). So the entry admits the word, and only the second start refuses it, with `GUARD-BASH-002` before the pipe.
   - C018-TS-160: the data folder names `{top}/fx-data` from the first start and `{repo}/fx-data` from the second, so row 13 refuses.
3. **Corpus.** No allowed case flips, and C018-NFR-001 (b) stays at 0.
   - No ripwire command holds `..` (searched). The one link that the corpus fixture makes inside the root, `{repo}/link-out`, is named by no ripwire command.
   - No case gives a session folder other than `{repo}`, except the one `"cwd": null` (`tests/guards/bash-corpus.json:2387`). So the two starts are one for every case.
   - The corpus test takes the real path of its temporary folder (`tests/guards/bash-corpus.test.ts:53`), so the comparison of CR-15 reaches no case.
   - `BG-788` to `BG-793` (CHG-004) are writing subcommands. Their `--cwd` is absent, `{repo}/pkg` (allow) or `{repo}/../other-repo` (deny), and each case is decided as it expects.
4. **Count and scope.**
   - Ten requirements remain (15 headings of US, REQ and NFR), and none was added. The second start of the script word stays in C013-REQ-109, whose statement names symbolic links as resolved (`.sdd/_living/CAP-packaging-safety.md:1474`), so no MODIFIED is needed.
   - P-01's answers are followed: Q-linkgap-01 (the physical reading for row 9), Q-linkgap-02 (both starts for `--cwd` and the workspace root) and Q-linkgap-03 (both starts for the data folder and the script word).
   - Row 10 for a missing name or an entry that the walk cannot resolve refuses, on Linux and macOS, only words that ripwire cannot open there. This is within G-2.
   - **For P-01 at G2.** On Windows the physical reading refuses more (`10-spec/spec.md:278`, `:2061-2066`), although Q-linkgap-01 told P-01 that "Windows is not affected" (`20-plan/questions-log.md:14`).
     - What it refuses there are spellings, not folders: a word with a `..` after a junction, or with a missing name, whose folder has a plain spelling. No corpus case holds such a word.
     - Re-review 3 accepted the same reasoning for `\\?\` ("Why no further findings (re-review 3)", Stories), so this is no finding.
     - P-01 should hear it at G2 as the architect's choice.
5. **Observations, not findings.**
   - In the table after C018-TS-156, "Rows 1 and 2" and "Row 3" are rows of the Examples, while the reason of the scenario is "row 1 of the refusal texts" (`:533`, `:543`). The values decide which is meant, but "example rows" would read more safely.
   - CHG-010 tests its Linux rows with `windows: false` (`.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/acceptance.md:22`), so they take the second start too. Nothing changes for them where their session folder is a real path. With the fix of CR-15, nothing changes for an absolute word either.
   - The record in CHG-010 that CR-2 left to the conductor is made: D-002 to D-005 (`.sdd/010-reliable-records-and-role-tools/change.md:17-20`).
6. **G2 readiness: not yet.**
   - CR-15 (major; spec-writer and test-designer) is open. The rule of "Root" refuses an absolute writing `--cwd` inside the repository in the very case it is written for, and no row shows that case. After the fix, a focused re-check of "Starts", C018-COMP-002, "What the plan must know" and C018-TS-157 is enough.
   - CR-14, CR-16, CR-17 and CR-18 are minor, each a sentence, a citation or a title. They can be fixed with CR-15 or carried open with the approval.
   - No blocker is open, lint gives 0 findings, and the trace is at 100 %.

## Points of re-review 5

1. **Statuses.** CR-14 to CR-18 are resolved, each where its status says. The fix of CR-18 left a sentence that the new contract bullet of C018-IF-001 now contradicts (CR-19); the same bullet has no owner among the components (CR-20).
2. **"Root" against the code and the rows.** The rule holds, read against `src/io/repo-root.ts:37-40`, `:60-61` and `:66-68` and `src/io/paths.ts:93-114`.
   - The root as given is found from the session folder as given, and `.git` is tested through links (`existsSync`, `src/io/repo-root.ts:20`), so a session given as `{repo}-link` or `{repo}-link/src` has the root `{repo}-link`, whose real path is `{repo}`.
   - The macOS example of "Root" (`10-spec/spec.md:2040-2043`): `--cwd /tmp/repo/src` reads the same from both starts and passes from the first; `--cwd src` reads `/private/tmp/repo/src` from the second start, inside `/private/tmp/repo`; `--cwd /private/tmp/repo/src` lies outside `/tmp/repo` as written, which today's rule refuses too, since it asks both readings (`isInsideRepository()`, `src/io/repo-root.ts:66-68`).
   - C018-TS-157, rows 7 to 9 (`:654-656`): the absolute words `{repo}-link/src` and `{repo}-link/lib` read alike from both starts and pass as today; `src` from `{repo}-link` reads `{repo}/src` from the second start, inside the real root. A comparison of an absolute word's lexical reading from the second start with the real root refuses rows 7 and 9, and a comparison of the lexical reading from the second start with the root as given refuses row 8, so each wrong comparison of CR-15 fails a row. Junctions make the link on REF-WIN without elevation.
   - Rows 1 to 6 keep their results: from `{repo}/link-out` the root is `{repo}`, since `{outside}` holds no `.git`, and `..` reads `{top}` from the second start, a real path now that Fixtures say so (`:432-434`); from `{repo}/link-lib`, `../src` reads `{repo}/src` from both starts, so the second start adds no reading.
   - C018-TS-160 (`:1280-1284`): from `{repo}/link-id`, `../../fx-data` reads `{top}/fx-data` from the first start and `{repo}/fx-data` from the second, which differs and lies inside the real root, so row 13 refuses with that folder; from `{repo}/link-lib` both starts read `{top}/fx-data`. The data-folder claim of "Root" holds: from the first start today's two comparisons stand, and from the second the real reading is compared with the real root as well.
   - "What the plan must know" (`:2464-2472`) names the call that gives these results, `locateInRepository()` with `realPath()` of the root from the second start and only where the lexical reading differs, and its account of the wrong calls matches `src/hooks/guard-bash.ts:264-266`.
3. **Corpus and count.** No allowed case flips, C018-NFR-001 (b) stays at 0, and ten requirements remain (TR-02 10/10; three stories, two NFRs).
   - `tests/guards/bash-corpus.json` ends at `BG-793` and has no change in the working tree. No case gives a session folder other than `{repo}` but the one `"cwd": null` (`:2387`), and the corpus test takes the real path of its temporary folder (`tests/guards/bash-corpus.test.ts:53`), so the two starts are one for every case and "Root" compares as today.
   - The one case that names `{repo}-link`, `BG-398` (`sdd serena-config {repo}-link/src`, deny, `tests/guards/bash-corpus.json:3539`), is refused from the first start by its real reading, as today.
   - The new row of C002-IF-009 §2.1 matches no present case, since no case has a `cwd` that is set and differs from `{repo}`; no replay expectation changes before the cases of count (c) for C018-REQ-102 are added. The schema keeps its list of sources (`docs/releases/release-record.schema.json:212`), as the bullet says, and sets no condition on `corpus`, so a case with `allow` and `corpus` validates.
4. **The contract bullet against the code and the archived contract.** The place of the row matches `expectationOf()`: after rule 7 (`tests/replay/expect.ts:116`) and before the platform rule (`:118`), which binds rules 8 and 9 only (`:20-23`). The archived §2.2, "Working folder", speaks of path cases (`.sdd/_archive/002-multi-platform-targets/10-spec/50-interfaces/verification-records.md:149-157`), and the bullet adds the reading for shell cases without editing the archive. Observations for the plan, not findings:
   - The plan places the rule "after rule 7 (`{repolink}`) and before rule 8 (`form_only`)" (`20-plan/plan.md:51-52`), and the platform rule stands between the two (`tests/replay/expect.ts:118`). The spec puts the row above it ("Where it stands", `10-spec/spec.md:2178-2180`); the plan critic can check that C018-T-004 puts the rule before that line.
   - Above the platform rule, a case with a session folder is replayed on every host, and `copilot-hooks` expects the corpus value for the host's platform. A case whose decision differs between `win32` and `posix`, as a corpus case of a row of C018-TS-156 to C018-TS-160 would, needs an `expect` per platform, not a `platforms` list; otherwise the release replay on `win32` differs and refuses the release (fail closed, no silent gap). The planned cases (C018-TC-007, C018-TC-009, `20-plan/plan.md:826`, `:828`) carry no `platforms` list.
5. **Other observations, not findings.**
   - "Words" says that the comparison "refuses no `--cwd` folder that lies inside the repository" (`10-spec/spec.md:192`), and "Root" refuses `--cwd /private/tmp/repo/src` (`:2043`). Both hold with the meaning of "inside" of C002-IF-008 §1.2, in the lexical and the real reading, which the rationale of C018-REQ-101 uses ("A folder inside the repository from both starts stays allowed", `:255`).
   - "What the plan must know" says "The rows of C018-TS-156 to C018-TS-160 run on REF-WIN as Linux rows (`windows: false`) with junctions" (`:2473-2474`), while C018-TS-157 and C018-TS-158 each hold a Windows row (`:650`, `:765`); the Examples decide.
   - C018-CON-01 (`:2271`) and C018-DOD-013 (`dod.md:28`) agree: a test of whole paths keeps `pathKey()` (`src/io/paths.ts:86`; `isInside()`, `:333`), and every comparison of a segment with one of the six names goes through C018-COMP-001. Step 4 of "The test for an agent folder" (`:1998-2001`) and C018-COMP-001 (`:2300`) give the test of a linked folder one owner and the reading of today's code (`src/hooks/guard-bash.ts:177-181`).
6. **G2 readiness: go.**
   - CR-1 to CR-18 are resolved. CR-19 (minor, test-designer, one sentence of a note) and CR-20 (minor, spec-writer, three entries of C018-COMP-009) are open; neither changes a decision.
   - No blocker and no major finding is open, lint gives 0 findings, and the trace is at 100 %.
   - From the critic's side the spec can go to G2. The two minor findings can be fixed before the gate or carried open with the approval.
   - P-01 should still hear point 4 of round 1 (the reversed sentence of the approved ideation) and item 4 of re-review 4 (on Windows the physical reading refuses more, although Q-linkgap-01 said that Windows is not affected).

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

## Why no further findings (re-review 5)

Re-review 5 has two new findings, CR-19 and CR-20. For each rubric section, applied to the set in the frontmatter:

- **Stories.** C018-US-101 and C018-US-103 did not change. "Root" keeps each `--cwd` inside the repository that today's rule allows from the first start, so no use that G-6 keeps is lost, and the replay row changes the expectation of no present case (Points of re-review 5, item 3).
- **Requirements.** The statements of C018-REQ-101, C018-REQ-102, C018-REQ-103 and C018-REQ-105 did not change: one response each, their EARS shapes (lint 0), Deltas and priorities as before. "Words" and the rationale of C018-REQ-101 now send the comparison with the root to "Root", which gives one root reading for each reading and start and settles the absolute word; the macOS example in that rationale matches it (item 2). The rationale of C018-REQ-105 cites `serenaDataDir()` by symbol and keeps "which only refuses more", which holds. Ten requirements remain.
- **NFRs.** C018-NFR-001 did not change. Its count (a) for the sdd MCP server meets the cases with a session folder through the new row, which expects `allow`, the decision of the core from `{repo}` with `expands: false`; release replays run on `win32`, the environment that the NFR names (item 4).
- **Acceptance.** The three new rows of C018-TS-157 name system, session, command and result, need junctions only, and each wrong comparison of CR-15 fails one of them (item 2). The titles of C018-AC-101.3 and C018-AC-105.2 now name the starts. The note after C018-TS-150 agrees with "Path words", and the note after C018-TS-157 states the fixture link and the wrong comparison it catches. The one inconsistency is the note after C018-TS-156: CR-19.
- **Domain, interfaces, architecture.** Fixtures define `{top}` as a real path and `{repo}-link` once, as the corpus test builds them. Rows 3 and 13 of the refusal texts link "Starts", which holds "Root"; "Readings of the further tests", C018-COMP-002 and "What the plan must know" give the same comparison. C018-CON-01 now governs the comparison of names only, and step 4 and C018-COMP-001 give the test of a linked folder one owner. The contract bullet names its row, its place, its cells and the recorded source, and matches `expectationOf()` and the schema (item 4). The one gap is the component that applies it: CR-20.
- **DoD.** C018-DOD-013 states the exception of C018-CON-01 in the same terms. C018-DOD-001 runs C018-TS-101 to C018-TS-160, the new rows of C018-TS-157 included, and they need no host capability beyond junctions. C018-DOD-002 and C018-DOD-005 are unaffected: the corpus is unchanged, and the replay row matches no present case.

## Rubric
Results on the set of re-review 5; a finding resolved in a re-review counts as `pass`.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass (P-01) |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass (TR-01) |
| stories | S5 Out of scope stated where a neighbour exists | pass (C018-US-103 against C010-US-503, unchanged) |
| stories | S6 Traces to the ideation | pass (the changes carry out D-001, Q-linkgap-02 and Q-linkgap-03; the replay row serves the check of G-1 over the replay, C018-NFR-001 (a)) |
| requirements | R1 Singular outcome | pass (statements unchanged) |
| requirements | R2 Testable | pass (the root reading of each comparison is decided from the file system; C018-TS-157 rows 7 to 9 show it) |
| requirements | R3 Unambiguous | pass ("Root" gives one root reading for each reading and start; Points of re-review 5, item 5) |
| requirements | R4 Correct EARS pattern | pass (lint 0) |
| requirements | R5 Implementation-free | pass (the statements name no function; "Root" and the rationales cite code as evidence of today's behaviour) |
| requirements | R6 Complete | pass (CR-15 resolved: absolute and relative words, for the `--cwd` and the data folder) |
| requirements | R7 Consistent | CR-19 (the note after C018-TS-156 against the contract bullet of C018-IF-001); CR-14 and CR-17 resolved |
| requirements | R8 Feasible | pass (the new rows need junctions only; `{top}` is taken with `realpathSync.native()`, as the corpus test does) |
| requirements | R9 Necessary | pass (each change traces to CR-14 to CR-18 or to the plan critic's CR-3 and CR-5) |
| requirements | R10 Measurable values with units and limits | n/a: the revision adds no measured value |
| requirements | R11 Delta and evidence | pass (CR-16 resolved; the Deltas are unchanged) |
| requirements | R12 Priority set and consistent | pass (Must) |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | pass (release replays on `win32`; the replay row matches no present case, Points of re-review 5, item 3) |
| NFRs | N5 Covered by a DoD item | pass (C018-DOD-002) |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass (TR-02, TR-03) |
| acceptance | A2 Scenarios observable and concrete | pass (each new row of C018-TS-157 names system, session, command and result; CR-18 resolved) |
| acceptance | A3 One behaviour per scenario | pass (C018-TS-157 shows the rule of a writing `--cwd` from both starts, with the rows that keep working) |
| acceptance | A4 Error and abuse cases present | pass (CR-15 resolved: rows 7 to 9 of C018-TS-157 fail each wrong comparison) |
| acceptance | A5 `n/a` cells justified | pass (no new `n/a` cell) |
| domain | D1 Entities, attributes, owner, invariants | pass (no entity; Fixtures define `{top}` and `{repo}-link` once) |
| domain | D2 Lifecycles with > 2 states | n/a: no state machine (Domain notes) |
| interfaces | D3 Interfaces parse and name their errors | pass (rows 3 and 13 apply "Root"; the replay row names its cells, place and source and matches `expectationOf()` and the schema) |
| architecture | D4 Components with ID, responsibilities, requirements | CR-20 (C018-COMP-009 lacks the replay rule); C018-COMP-001 and C018-COMP-002 pass |
| architecture | D5 Decisions with alternatives recorded | pass (the rejected option of the replay row is in `20-plan/plan.md`, "Decisions of the plan", which the bullet cites; "Root" states the option chosen for CR-15) |
| DoD | O1 Every REQ and NFR covered | pass (TR-05) |
| DoD | O2 Evidence types fit the statements | pass (C018-DOD-013 aligned with C018-CON-01; C018-DOD-001 ends at C018-TS-160, the last scenario) |
| DoD | O3 Global items referenced | pass (DOD-G-01 to DOD-G-07) |
| index | X1 Index is navigation only | n/a: a lite change has no index file |
