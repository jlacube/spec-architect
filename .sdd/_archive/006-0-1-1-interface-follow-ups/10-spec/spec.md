---
id: "C006-SPEC"
artifact: spec/lite
change: "CHG-006"
phase: 10-spec
status: draft
capability: "0-1-1-fixes"
---
# CHG-006 — Specification (lite)

<!-- Guidance: a lite change covers exactly one capability; IDs follow the same scheme as a full change. -->

## Context

**Conventions.** "G-n" is a goal of ideation §4.1 and "ideation §4.2 item n" a non-goal (`../00-ideation/ideation.md`).
"Finding n" is a finding of `docs/release-0.1.1-evidence.md` § Interface review, and "gap a" … "gap e" are the five
parts of Finding 3 in the order of ideation §4.1 G-3. "D-001" is the defect of `../change.md`, and "the upgrade" is the
run of `sdd change profile <NNN> full` on a lite change (C001-REQ-119). "E-nn" is an evidence entry: E-01 … E-45
(commit `403a71e`) and E-108 … E-150 (commit `148613d`) of `../00-ideation/evidence/baseline-survey.md`, the second
group in its section "Revision D-001 (2026-11-23)", cited here as "survey § Revision D-001", whose dated notes correct
E-28, E-30 and the Finding 3 text; E-46 … E-70 (commit `3f72832`) of `evidence/spec-evidence.md`. C005-IF-001 …
C005-IF-005 are the interface contracts of the archived CHG-005 spec
(`../../_archive/005-0-1-1-fixes/10-spec/spec.md`, Interfaces); the living specs do not hold them (E-39).

### C006-CAP-01 — 0.1.1 interface follow-ups
The only capability of this lite change: the four follow-ups of the 0.1.1 interface review (Q-scope-01, "All four") and
defect D-001, which the tests of Finding 3 found and P-01 put in scope on 2026-11-23 (ideation §3).
Problem: ideation §2. Goals G-1 … G-6: ideation §4.1. Non-goals: ideation §4.2. Scope boundary: ideation §5. Design
direction: ideation §8. Risks and assumptions: ideation §9 and §10. The changes ship with the next planned release
(CHG-003 or CHG-004); this change has no release of its own (Q-release-01). ID block 01: stories C006-US-101 to
C006-US-103; requirements from C006-REQ-101; scenarios from C006-TS-101.

**Story cut.** One story per contract area: each story closes the findings that touch one group of CHG-005 contracts.
Three stories keep the change within the lite threshold of `../../_constitution/constitution.md` § Profile thresholds.
D-001 is a departure from C005-IF-003 §2, so C006-US-103 takes G-6; a fourth story would exceed that threshold. With
G-6 the change has ten requirements, the lite limit of the same section. Whether it keeps the third measure, at most two
touched modules, depends on what counts as a module, which that section does not say. Of `src/` the change edits two
components, the limit: C005-COMP-006 (G-1) and one of C005-COMP-004 and C005-COMP-005 (G-6; the plan decides which).
With the skill (C005-COMP-002) and the tests and the bundle (C005-COMP-011) it edits four. The thresholds govern the
proposal at the start of a change (C005-REQ-101). P-01 chose lite there (ideation §3, new-change round), and the G1
approval of 2026-11-23 covers G-6 in that profile, so the profile stays lite (critic CR-38).

| Story | Goals | Findings | Contracts; living requirements touched |
|---|---|---|---|
| C006-US-101 | G-1, G-3 (gap b), G-5 | 1; 3 (gap b) | C005-IF-002; C005-REQ-112, C005-REQ-113, C005-REQ-115 |
| C006-US-102 | G-2, G-3 (gap e) | 2; 3 (gap e) | C005-IF-005; C005-REQ-121 |
| C006-US-103 | G-3 (gaps a, c, d), G-4, G-5, G-6 | 3 (gaps a, c, d); 4; D-001 | C005-IF-001, C005-IF-003, C005-IF-004; C005-REQ-116, C005-REQ-117, C005-REQ-106, C005-REQ-126, C005-REQ-103; for G-6 also C001-REQ-119, C002-REQ-513, C002-REQ-514 |

G-5 has two halves: `npm run check` passing is also the global DoD item DOD-G-02; the bundle rebuild belongs to
C006-US-101 (G-1) and C006-US-103 (G-6), the two stories that change `src/`.

**Living home.** At the archive, an ADDED requirement of this change goes into the living file named by the `capability`
key of this spec's frontmatter or, without that key, into a new file named after the change folder,
`../../_living/CAP-0-1-1-interface-follow-ups.md` (`src/archive/plan.ts:143-144`; CHG-005 used the folder name,
C005-CAP-01). A MODIFIED requirement replaces the living entry it cites, in that entry's file (C001-REQ-915). The
archive merges a glossary delta only from `10-spec/40-domain/glossary-delta.md`, for a lite change too (C001-REQ-919;
E-51); this change's delta is `40-domain/glossary-delta.md` (Domain notes). Its one new term, "wrapper", is defined in
C006-REQ-101 itself. No interface contract goes into `_living/`
(E-39). Where the amended clause of C005-IF-005 step 2a (C006-US-102) and the marker rule of C005-IF-002 (C006-US-101)
live after the archive was OQ-1 of ideation §11. P-01 answered Q-livingif-01 "Rules in ADDED requirements
(Recommended)" (`questions-log.md`, round 1): the marker rule is C006-REQ-101 and the step 2a clause is C006-REQ-103,
each an ADDED requirement worded to read on its own in `_living/`; C005-REQ-112, C005-REQ-113 and C005-REQ-121 stay
as stated. G-6 amends no contract: C005-IF-003 §2 stays as stated (Q-version-01; ideation §7, D-001 decision), and its
requirements, C006-REQ-108 to C006-REQ-110, are ADDED too. This spec sets the frontmatter key
`capability: "0-1-1-fixes"`, so the archive appends its requirements to `../../_living/CAP-0-1-1-fixes.md`, beside the
CHG-005 requirements they complete (Requirements, Living file).

### Personas and actors
Persona numbers keep their CHG-001 meaning
(`../../_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`); CHG-002 added the
maintainer role of P-01 (`../../_archive/002-multi-platform-targets/10-spec/10-context/stakeholders-and-personas.md`).
Only the persona named by the stories of this change is listed.

#### P-01 — Spec owner and maintainer
- **Role in CHG-006:** approves the gates and archives changes, lite changes whose archive task carries the archive-task marker included (C006-US-101). Upgrades a lite change to full in a repository with template overrides (C006-US-103; ideation §2). As maintainer of the sdd CLI, its tests and the skills (the maintainers of ideation §2), relies on the CHG-005 contracts as the exact description of the code and reviews the interfaces of a release against them (DOD-G-04).
- **Base:** CHG-001 P-01; maintainer role from CHG-002 P-01.

System actors, not personas: the sdd CLI, which reads the marker in `sdd archive` and LINT-TASK-005, computes the
approval hash and reads the full templates at the upgrade; the planner, which writes the marker (C005-REQ-114); the
conductor, which numbers interview rounds by the interview-protocol skill. P-02 (implementer) is not affected: the
reporting commands and the hash of a reported plan stay as they are (ideation §4.2 item 2).

### Current state
| Item | Behaviour at `403a71e` | Evidence | Contract; living requirement |
|---|---|---|---|
| Lite marker value (Finding 1; G-1) | `liteMarked` removes every `*` and every backtick anywhere in the value, then trims and lower-cases it; `_` is not removed. So `_true_` and `__true__` read as unmarked, and `tr*ue` reads as marked. Two callers: the archive preconditions and LINT-TASK-005. The full key is marked only by the boolean `true` | E-01, E-02, E-03, E-04, E-05, E-06 | C005-IF-002, lite row and item 3 (E-08, E-09), in the archive only; C005-REQ-112, C005-REQ-113 and C005-REQ-115 name the marker, not its values |
| Lite plan hash at the end of a file (Finding 2; G-2) | `normalizeLitePlan` drops the report-field lines of task sections and joins the other lines with a line feed. When those lines end a file without a final line feed, the line feed before the first of them goes too, which the contract's words keep. `sdd task set` can leave report fields as the last lines of such a file; the code then keeps the hash unchanged, the literal clause would not. No approved hash of this repository reaches this case | E-10, E-11, E-12, E-15, E-16; E-20 … E-23 | C005-IF-005 §2 step 2a (E-13, E-14), in the archive only; C005-REQ-121 |
| Lookup rule L4 (gap a) | Two active folders with one number, or two archived ones with none active, give ERR-CLI-002, in the change lookup and in the lint's own copy of it; no test | E-25, E-26, E-27 | C005-IF-001 rule L4; C005-REQ-116, C005-REQ-117 |
| Marker values other than `true` (gap b) | The archive fixture writes only the value `true`; no test uses another value, lite or full | E-36 | C005-IF-002 item 3; C005-REQ-112, C005-REQ-113 |
| `{{VERSION}}` beyond the lite `change new` (gap c) | The renderer supplies the key for every caller, but no full-profile command renders a shipped template that holds it, so only a `.sdd/_templates/` override shows the value; `change new` renders overrides, the upgrade renders none (next row); no test asserts the value | E-28, E-30 (both with their dated notes), E-29, E-31, E-45, E-112 | C005-IF-003 §2; C005-REQ-106 |
| Templates of the upgrade (D-001; G-6) | The upgrade resolves its full templates without the override folder: it uses the shipped template of a file even when `.sdd/_templates/full/` holds one, without a message. Of a template it writes the frontmatter, each line that begins with `status:` rewritten with the status of the lite file, and the first line after it that begins with `# `; it reads 14 template paths, none for a task file. It compares the IDs of the change and the Statement and Pattern texts before and after, and on a difference restores the files with ERR-CLI-016; no test reaches that refusal | E-108 … E-111, E-118 … E-122, E-125, E-145 | C005-IF-003 §2, "for shipped templates and `.sdd/_templates/` overrides alike" (E-133), in the archive only; C001-REQ-119, which names no template (E-134); resolution and confinement: C002-REQ-513, C002-REQ-514 (E-115, E-126, E-135) |
| Pre-phase log of a full change at G2 (gap d) | The lint result comes from the generic rules; the test of C005-TS-111 has the rows lite G1, lite G2 and full G1, not full G2 | E-32, E-33 | C005-REQ-126 |
| Report fields in other forms (gap e) | Only the four exact prefixes are removed, so `* **Status:**`, `- Status:` or an indented report field in a task section stays in the hash (fail safe); the only test row on another form is outside a task section | E-34, E-35 | C005-IF-005 §2, "Kept"; C005-REQ-121 |
| Round numbering in the interview-protocol skill (Finding 4; G-4) | The skill says "per phase" where the contract says "per log file": the same meaning in other words. The fatigue-guard sentence "Count rounds per phase" is a different rule (ideation §4.2 item 3). Generated copies in `dist/` follow the source at `npm run generate` | E-38, E-40, E-41, E-42, E-43 | C005-IF-004 item 4 (E-39), in the archive only; C005-REQ-103 |
| Tracked bundle (G-5) | `npm run build` writes `plugins/architect/scripts/sdd.mjs`; tests that spawn the sdd CLI run the bundle; `npm run check` does not compare it with `src/`; it holds the call of the upgrade without the override folder | E-44, E-148; survey § Touched modules, § Revision D-001 Answer 1 | none |

The rows on templates hold at `148613d` too: of `src/` and the shipped templates, only `src/model/archive-task.ts`
differs between the two commits (E-150).

Living files: C005-REQ-112 in `../../_living/CAP-tracking-archive.md`, C005-REQ-121 in `../../_living/CAP-gates.md`, the
other C005 requirements of the table in `../../_living/CAP-0-1-1-fixes.md`; C001-REQ-119 in
`../../_living/CAP-workspace.md`; C002-REQ-513 and C002-REQ-514 in `../../_living/CAP-cli-distribution.md`. Which
departures fail safe and which do not: ideation §2.

### Open questions of ideation §11
- **OQ-1** (owner P-01): living home of the amended clauses; settled by Q-livingif-01 (Living home, above).
- **OQ-2** (owner spec-writer): settled in this phase, within G-1 and ideation §8. A lite value counts as marked when,
  after trimming, the repeated removal of one `*`, `_` or backtick that is both its first and its last character, with
  a trim after each removal, leaves `true` in any letter case. The rule accepts the wrappers `*`, `**`, `***`, `_`,
  `__`, `___` and backticks, alone or nested (`` `**TRUE**` ``, `***true***`, `**_true_**`), longer runs of one
  character (`****true****`, ``` ``true`` ```) and spaces just inside a wrapper (`` ` true ` ``, `** true **`). An
  unpaired wrapper (`**true*`) or a stray character inside the value (`tr*ue`) leaves the value unmarked.
  C006-REQ-101 states the rule; its acceptance has one row per form. The forms are this project's own definition
  (G-1), checked against no Markdown specification.
- **OQ-3** (owner spec-writer): settled in this phase. A scenario pins the refusal of a template override that brings a
  new ID into the change. C006-REQ-110 states that refusal, and with it the refusal of the other differences that the
  same comparison finds: a lost ID and an altered Statement or Pattern text (critic CR-35). ERR-CLI-016 stays the error:
  ideation §8 keeps the comparison with its error, the detail of the error names the ID, and a code or text of its own
  is outside ideation §5. Nothing about the error changes, so there is no question for P-01. The other unusual overrides
  of survey § Revision D-001, Answer 2, get no rule of their own: unless C006-REQ-110 refuses the command, C006-REQ-109
  states which parts of a template are written, whatever the template holds.

## Stories

### C006-US-101 — Lite archive-task marker read as its contract states
- **As a** P-01 spec owner and maintainer
- **I want** the sdd CLI to count a lite task as marked exactly when its Archive task field holds `true` inside paired emphasis or backtick wrappers, underscore forms included, or without wrappers, and never when a stray `*` or backtick stands inside another value
- **So that** a marker written in any of those forms does not block its own archive, the archive preconditions and LINT-TASK-005 skip no unmarked task, and C005-IF-002 describes the code exactly
- **Value / outcome:** closes Finding 1 and gap b of Finding 3 (ideation §2); goals G-1, G-3 (gap b) and G-5, each with the check that ideation §4.1 names
- **Priority:** Must · **Size hint:** M · **Capability:** C006-CAP-01
- **Context & notes:** Q-emphasis-01 chose to fix the code ("ignore paired … wrappers"). Today's reading: E-01; callers E-03 and E-04; effects E-05 and E-06. Every paired form marked today stays marked, among them the `` `**TRUE**` `` of C005-TS-144 (E-37) and spaces inside a wrapper (ideation §8; critic CR-11). A value with a stray `*` or backtick becomes unmarked, which fails safe: the task then blocks its own archive (C005-IF-002 item 3; ideation §9 row 1, §10 row 3). The exact rule is C006-REQ-101 (OQ-2, Context, Open questions). Its wrapper characters, `*`, `_` and the backtick, alone, in runs or nested, are this project's own definition of the marker forms (G-1; C005-TS-144), not a claim about a Markdown specification, so the rule rests on no check against one and the emphasis-forms assumption of ideation §10 is not relied on. Gap b also covers full-profile values other than the boolean `true` (E-02), with `fullMarked` unchanged (ideation §4.2 item 4). Both callers keep their use, and the tracked bundle is rebuilt from `src/` (G-5; E-44; ideation §9 row 2). Test locations: survey § Finding 1 and gap b of § Finding 3, with at most a marker-value parameter in the archive fixture (ideation §5). Living home of the rule: Q-livingif-01 (Context, Living home).
- **Out of scope:** the full-profile marker (ideation §4.2 item 4); the emphasis stripping of `src/lint/rules/arch-003.ts` (ideation §4.2 item 3); a release (ideation §4.2 item 1).
- **Requirements:** C006-REQ-101, C006-REQ-102
- **Traces to:** ideation §2, §4.1 G-1, G-3 (gap b), G-5, §8 Marker, §9, §10, §11 OQ-2; Q-scope-01, Q-emphasis-01; critic CR-1, CR-3, CR-11

### C006-US-102 — Lite plan hash contract states the code's result at the end of a file
- **As a** P-01 spec owner and maintainer
- **I want** the contract of the lite plan hash (C005-IF-005 step 2a) to state the code's result when removed report-field lines end a `plan.md` that has no final line terminator, and tests to pin that result and the fail-safe for report fields in other forms
- **So that** the contract is the exact description of the hash code, and the hash of an approved lite plan stays unchanged across task reports in every case (C005-REQ-121, C005-AC-121.1)
- **Value / outcome:** closes Finding 2 and gap e of Finding 3 (ideation §2); goals G-2 and G-3 (gap e)
- **Priority:** Must · **Size hint:** S · **Capability:** C006-CAP-01
- **Context & notes:** Q-hashlf-01 chose to amend the contract and keep `src/gate/hash.ts` (ideation §4.2 item 2). Code path: E-10, E-11, E-15. `sdd task set` writes Status and Completed at on every call, so it can leave more than one report field at the end of such a file (E-16; critic CR-2); the amended clause therefore covers one or more trailing lines (ideation §4.1 G-2, §8 Hash contract). That consequence is read from the code, not executed: assumption Q-hashlf-01 of ideation §10, which the test of this story confirms. No stored approval hash changes (E-20 … E-23). This spec states the amended clause as the ADDED requirement C006-REQ-103, which carries it into `_living/` (Q-livingif-01; Context, Living home). Gap e: a report field in another form inside a task section stays in the hash (E-34, E-35). Test locations: survey § Finding 2 and gap e of § Finding 3.
- **Out of scope:** a change of `src/gate/hash.ts` or of any stored approval hash (ideation §4.2 item 2); an edit of the archived CHG-005 spec (ideation §4.2 item 5); the per-ID content hashes (C005-IF-005 §3, unchanged).
- **Requirements:** C006-REQ-103, C006-REQ-104
- **Traces to:** ideation §2, §4.1 G-2, G-3 (gap e), §8 Hash contract, §9 row 3, §10 row 1, §11 OQ-1; Q-hashlf-01; critic CR-2

### C006-US-103 — Remaining 0.1.1 contracts met by the code, pinned by tests and matched by the skill text
- **As a** P-01 spec owner and maintainer
- **I want** tests for lookup rule L4 with more than one folder for a number, for the `{{VERSION}}` substitution beyond `change new --profile lite`, and for the lint result on a pre-phase questions log of a full change at G2, the interview-protocol skill to number rounds per log file in the words of C005-IF-004, and `sdd change profile <NNN> full` to use the full templates that a repository overrides in `.sdd/_templates/full/`
- **So that** a regression in these behaviours fails `npm run check`, the skill that the conductor follows says what the contract says, and an upgraded change takes the repository's own full templates, which C005-IF-003 §2 covers for this subcommand
- **Value / outcome:** closes gaps a, c and d of Finding 3, Finding 4 and defect D-001 (ideation §2); goals G-3 (gaps a, c, d), G-4, G-5 and G-6
- **Priority:** Must · **Size hint:** L · **Capability:** C006-CAP-01
- **Context & notes:** Gap a: the change lookup and the lint's own lookup give ERR-CLI-002 (E-25, E-26); the only L4 test covers a number that no folder carries (E-27). Gap c: Q-version-01 chose a test through a `.sdd/_templates/` override, with the contract unchanged; no full-profile command renders a shipped template that holds the key (E-29, E-30, E-31; critic CR-10), and no test asserts its value (E-45). The cases are `change new --profile full`, `change profile full` and an override of either profile (ideation §4.1 G-3 (c); critic CR-4); the `change profile full` case passes only with G-6. G-6 (D-001): the cause is E-108 … E-111, the code that may change is the two functions of ideation §5, and how the upgrade gets the override folder is left to the plan (ideation §8). The upgrade takes the same parts from an override as from a shipped template (C006-REQ-109), and the comparison that the upgrade already makes refuses an override that changes the IDs or the requirement texts of the change (C006-REQ-110; OQ-3, Context, Open questions). The tracked bundle is rebuilt for this code change too (G-5; E-148). That the fix needs no more than ideation §5 allows, and that an upgrade without overrides writes the same files as today, is assumption D-001 of ideation §10, which the tests of this story and C001-TS-125 confirm. Gap d: one added row (`full`, G2) in the test of C005-TS-111 (E-32; ideation §5; critic CR-6). Finding 4: one in-line wording change at `plugins/architect/skills/interview-protocol/SKILL.md:89` (E-38), checked by a text assertion; no pinned line moves, and the generated packages follow at the next `npm run generate` (survey § Finding 4; ideation §8 Skill). Test locations: survey § Finding 3 table, § Finding 4 and § Revision D-001, Answer 4.
- **Out of scope:** the "Count rounds per phase" sentence of the fatigue guard (E-42; ideation §4.2 item 3); the stored eval transcripts and earlier `dist/` builds (ideation §4.2 item 5); a contract change for `{{VERSION}}` (Q-version-01); for G-6, a new check of an override's content, a change of template resolution or its confinement, other values of the template keys (ideation §4.2 item 6), and the body of a template or the full templates that the upgrade does not read (ideation §4.2 item 7).
- **Requirements:** C006-REQ-105, C006-REQ-106, C006-REQ-107, C006-REQ-108, C006-REQ-109, C006-REQ-110
- **Traces to:** ideation §2, §4.1 G-3 (gaps a, c, d), G-4, G-5, G-6, §4.2 items 6 and 7, §5, §8 Tests, Template overrides and Skill, §9 rows 5 to 8, §10 row 4, §11 OQ-3; Q-scope-01, Q-version-01; D-001; critic CR-4, CR-6, CR-10

## Requirements

Delta base: the living specs in `../../_living/` at commit `3f72832` (`evidence/spec-evidence.md`); for C006-REQ-108 to
C006-REQ-110 at commit `148613d` (survey § Revision D-001, Answer 3). Every requirement is ADDED and none replaces a
living entry: the two amended rules, C006-REQ-101 and C006-REQ-103, by Q-livingif-01; the others because no living
entry states their behaviour. C001-REQ-119, which states the split of the lite files and names no template (E-134),
stays as stated, and C006-REQ-108 refers to it. The statements use only system names of
`../../_constitution/glossary.md`.

**Living file.** With the frontmatter key `capability: "0-1-1-fixes"`, `sdd archive` appends these requirements to
`../../_living/CAP-0-1-1-fixes.md` (`src/archive/plan.ts:143-144`; E-46). That file holds most of the living
requirements this change completes: C005-REQ-113, C005-REQ-115, C005-REQ-116, C005-REQ-117, C005-REQ-106,
C005-REQ-126, C005-REQ-103, and C005-REQ-127, whose rationale is the only living mention of step 2a (E-54). Only
C005-REQ-112 (`CAP-tracking-archive.md`), C005-REQ-121 (`CAP-gates.md`) and C001-REQ-119 (`CAP-workspace.md`), which
C006-REQ-108 to C006-REQ-110 complete, live elsewhere. A lite spec has one target file (E-46), so no split by topic is
possible, and a new `CAP-0-1-1-interface-follow-ups.md` would hold ten requirements apart from the rules they complete.

**Gap d.** No requirement of its own. C005-REQ-126 already states the lint result for a change of either profile whose
`10-spec` or `20-plan` phase has not started, so a second statement would put one fact in two living entries. The
added row (`full`, G2) of the test of C005-TS-111 verifies C005-REQ-126 (ideation §5, §8 Tests).

**Goal coverage.** G-1: C006-REQ-101. G-2: C006-REQ-103. G-3: gap a C006-REQ-105; gap b C006-REQ-101 (lite) and
C006-REQ-102 (full); gap c C006-REQ-106, at the upgrade with C006-REQ-108; gap d C005-REQ-126 (above); gap e
C006-REQ-104. G-4: C006-REQ-107. G-5: C006-NFR-001 (bundle, for the code changes of G-1 and G-6) and DOD-G-02
(`npm run check`). G-6: C006-REQ-108 (which template) and C006-REQ-109 (which parts of it, and the moved text
unchanged); the refusal of OQ-3: C006-REQ-110.

### C006-REQ-101 — Value of the lite archive-task marker
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE a change has the lite profile, THE sdd CLI SHALL count a task section of the change's `20-plan/plan.md` as carrying the archive-task marker exactly when the section's first line that begins, after any leading white space, with `-` or `*`, one space, `**`, the name `Archive task` (in any letter case, white space around the name ignored) and `:**` continues with a value that is `true`, in any letter case, once the value is trimmed and its wrappers are then removed from the outside in with a trim after each removal; a task section opens at a level-3 or level-4 heading line whose text is a full task ID (`C<NNN>-T-<seq>`), alone or followed by white space, `—`, white space and a title, and runs from the line after that heading line to the line before the next heading with as many or fewer `#` characters, or to the end of the file, lines inside fenced code blocks, headings among them, being left out; a wrapper is the first and the last character of a value of two or more characters when both are the same one of the characters `*`, `_` and backtick.
- **Rationale:** ideation §4.1 G-1 (Finding 1) and Q-emphasis-01 ("Fix the code": paired wrappers are ignored). The rule settles OQ-2 (Context, Open questions) and is this project's own definition of the marker forms, fixed by G-1 and by C005-TS-144, which expects `` `**TRUE**` `` to be marked (E-37, E-60). It accepts `*`, `**`, `***`, `_`, `__`, `___` and backticks, alone or nested (`***true***`, `**_true_**`), longer runs of one character (`****true****`) and spaces just inside a wrapper (`` ` true ` ``, `** true **`). An unpaired wrapper (`**true*`), two different end characters (`*true_`) or a stray character inside the value (`tr*ue`) leave the task unmarked. Which line holds the value is the reading of the shared field reader, which keeps its code (ideation §5; critic CR-12): a `-` or `*` bullet at any indentation, the name trimmed (`src/model/blocks.ts:42`, `:105`), fenced lines skipped (`src/model/blocks.ts:83-94`), the section ending at the next heading of the same or a higher level (`src/model/graph.ts:178`, `src/model/blocks.ts:116-121`), and the first line with the name, compared in any letter case, taken by both readers (`src/archive/plan.ts:106`, `src/lint/spec.ts:325`). So `* **Archive task:** true` and an indented `  - **Archive task:** true` mark the task, and a section whose first such line holds `false` and a later one `true` is unmarked. That line form is wider than the glossary "Field line", the column-1 `- **` form that `sdd task set` writes and finds (C005-REQ-127; `src/tracking/task.ts:87`), and the section differs from the task section of C005-IF-005 §2, which the approval hash reads (`src/gate/hash.ts:38`): there a level-2 heading, a short task ID (`T-<seq>`) or a full task ID followed by text other than ` — ` and a title also opens a task section, and a level-4 heading also ends a level-3 one, while both readers take a task only from a level-3 or level-4 heading whose text is a full task ID, alone or followed by ` — ` and a title (`src/model/graph.ts:174-176`; `src/archive/plan.ts:103`, `src/lint/spec.ts:306`, `:318`), so another heading opens no section that either reader counts; the statement therefore does not use the term "Field line" and states the line, the opening heading and the bounds of the section it reads itself. The sdd CLI 0.1.1 removes every `*` and backtick anywhere in the value and no `_` (E-01), so `_true_` reads as unmarked and `tr*ue` as marked. An unmarked archive task blocks its own archive (fail safe; C005-REQ-112). The rule decides the marker for both readers, the archive preconditions (C005-REQ-112, C005-REQ-113) and LINT-TASK-005 (C005-REQ-115), whose living statements name the marker without its value (E-55); they stay as stated (Q-livingif-01). The acceptance runs through both readers (G-1 check), lite values other than `true` included (G-3 gap b). The rule replaces the lite "not marked" clause of C005-IF-002, "compared trimmed, without emphasis or backticks, in any letter case" (E-08). No existing test row and no workspace plan changes meaning (E-62, E-63). The full-profile marker: C006-REQ-102.
- **Stories:** C006-US-101
- **Priority:** Must
- **Acceptance:** C006-AC-101.1

### C006-REQ-102 — Value of the full archive-task marker
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE a change has the full profile, THE sdd CLI SHALL count a task file of the change's `20-plan/50-tasks/` folder as carrying the archive-task marker exactly when its YAML frontmatter, read with the core schema of YAML 1.2, gives the key `archive_task` the boolean value true.
- **Rationale:** ideation §4.1 G-3 gap b, full side (Finding 3). This is the behaviour of the sdd CLI 0.1.1, unchanged (E-02; ideation §4.2 item 4), stated because no living requirement gives the value of the full marker (C005-REQ-112 names the marker only, E-55) and no test uses a value other than `true` (E-36). The schema is the one the frontmatter parser applies, which keeps its code (critic CR-16): the `yaml` library, version 2 (`package.json:31`, `^2.9.1`; `package-lock.json:2186`, 2.9.1), called with its default options (`src/model/frontmatter.ts:2`, `:35`), which read YAML 1.2 with the core schema (`node_modules/yaml/dist/doc/Document.js:42`, `:272`). Under that schema the plain scalars `true`, `True` and `TRUE` are the boolean true and mark the task (`node_modules/yaml/dist/schema/core/bool.js:9`). `yes`, `on` and `y`, booleans only under YAML 1.1, are strings, as are `tRUE`, `"true"` and `'true'`; these, `false`, `1` and an empty value are therefore no marker, and a task file with one of them blocks the archive with ERR-CLI-009 unless it is `done` or `dropped` (C005-REQ-112). The readers are those of C006-REQ-101 (E-07); both take the frontmatter from that parser (`src/archive/plan.ts:92`, `src/model/graph.ts:134`).
- **Stories:** C006-US-101
- **Priority:** Must
- **Acceptance:** C006-AC-102.1

### C006-REQ-103 — Trailing report-field lines of a lite plan without a final line terminator
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI computes the `20-plan` approval hash of a lite change whose `20-plan/plan.md` ends, with no final line terminator, in one or more report-field lines of a task section (C006-REQ-104), THE sdd CLI SHALL remove from the normalised text of that file those trailing report-field lines together with the line terminator before the first of them.
- **Rationale:** ideation §4.1 G-2 (Finding 2) and Q-hashlf-01 ("Amend the contract": `src/gate/hash.ts` stays as it is, ideation §4.2 item 2). This is the amended clause of C005-IF-005 step 2a, stated as an ADDED requirement (Q-livingif-01); C005-REQ-121 stays as stated, and its living statement says only that the report-field lines of every task section are removed (E-53). The code joins the kept lines with line feeds (E-10, E-11, E-15), so the normalised text ends where the last kept line ends, with no line terminator; the contract words "each line with its line terminator" (E-13) would keep that line feed. Report-field lines elsewhere in a task section go with their own terminators (C005-IF-005 step 2a). A file that ends with a line terminator has an empty last line, which is kept, so this requirement does not apply to it. `sdd task set` writes Status and Completed at on every call and can leave report-field lines at the end of a file without a final line terminator (E-16), so the requirement covers one trailing line and several; with it, the approval hash stays unchanged across task reports in that case as well (C005-REQ-121, C005-AC-121.1). That consequence is read from the code, not run (E-11; assumption Q-hashlf-01 of ideation §10), and the acceptance confirms it. No stored approval hash changes (E-20 … E-23). The normalised text has LF line endings (C005-REQ-121), so the removed terminator is a line feed.
- **Stories:** C006-US-102
- **Priority:** Must
- **Acceptance:** C006-AC-103.1

### C006-REQ-104 — Report fields in another form kept in the lite plan hash
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI computes the `20-plan` approval hash of a lite change, THE sdd CLI SHALL keep in the normalised text of the change's `20-plan/plan.md` every line of a task section that does not begin, at its first character, with one of the texts `- **Status:**`, `- **Commit:**`, `- **Notes:**` and `- **Completed at:**`, compared byte for byte.
- **Rationale:** ideation §4.1 G-3 gap e (Finding 3); C005-IF-005 §2, "Report-field line" and "Kept" (E-34). The four texts are the report fields in the form `sdd task set` writes them (C005-REQ-127; E-16), and the lines that begin with them are the report-field lines that C005-REQ-121 removes. A report field in another form, such as `* **Status:** done`, `- Status: done` or an indented `- **Status:** done` bullet, stays in the hash, so a hand edit in an unexpected form makes the phase stale instead of hiding a content change (fail safe). The code does not change (E-34); no test writes such a line into a task section (E-35). The bounds of a task section are those of C005-IF-005 §2, unchanged. C005-REQ-121 names the report-field lines without their form (E-53) and stays as stated (Q-livingif-01).
- **Stories:** C006-US-102
- **Priority:** Must
- **Acceptance:** C006-AC-104.1

### C006-REQ-105 — Change number carried by more than one folder
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an `sdd` subcommand names a change number `<NNN>`, as an argument, as `--change <NNN>` or through a full ID other than the `--ref` value of `sdd defect add`, that more than one folder `.sdd/<NNN>-*` carries, or that no folder `.sdd/<NNN>-*` and more than one folder `.sdd/_archive/<NNN>-*` carry, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-002` and exit code 2.
- **Rationale:** ideation §4.1 G-3 gap a (Finding 3); rule L4 of C005-IF-001 ("more than one at the step that decides"), implemented in the change lookup and in the lint's own selection of the change (E-25, E-26), for read-only and writing invocations alike. The only L4 test covers a number that no folder carries (E-27; C005-TS-148). The living C005-REQ-116 and C005-REQ-117 state the case of exactly one archived folder; no living requirement states the case of more than one folder. The `--ref` of `sdd defect add` keeps its own lookup among `.sdd/<NNN>-*` (C005-IF-001, Change lookup), so it is outside this requirement. The message and fix of ERR-CLI-002 do not change (C005-IF-001, Error and rule catalogue).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-105.1

### C006-REQ-106 — Version key in a template rendered into a change folder
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change new`, for either profile, or `sdd change profile <NNN> full` writes a file into a change folder from a template, shipped with the sdd CLI or taken from `.sdd/_templates/`, THE sdd CLI SHALL write its own version, as `sdd --version` prints it, in place of each `{{VERSION}}` key in the text of that template that it writes into the file.
- **Rationale:** ideation §4.1 G-3 gap c (Finding 3); C005-IF-003 §2, unchanged (Q-version-01). The renderer supplies the key for every caller, and the template that a caller renders decides whether an override reaches it (E-28 and its dated note). `sdd change new` renders overrides (E-112). At commit `148613d` the upgrade renders none (E-108, E-110, E-111): defect D-001, opened on this requirement, so for an override the requirement holds at the upgrade only with C006-REQ-108. Q-version-01 ("Override test only"): the full-profile cases are shown through a `.sdd/_templates/` override, because with the shipped templates only the two `20-plan/handoff.md` files hold the key (E-31), `change new --profile full` writes only `change.md` and `ids.json` (E-29), and `change profile <NNN> full` writes only the parts of a full template that C006-REQ-109 states (E-30 and its dated note; E-119). A key in the text moved from the lite files is no text of a template and stays as it is (C006-REQ-109). At commit `403a71e` no test asserts the value outside the lite `change new` (E-45). C005-REQ-106 states the install line of a hand-off that the sdd CLI writes; this requirement states the key for every file that these two subcommands write from a template. `sdd template show` prints the template bytes unchanged (C002-REQ-513).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-106.1

### C006-REQ-107 — Round numbering per log file in the interview-protocol skill
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE source plugin SHALL state in its interview-protocol skill that interview rounds are numbered from 1 per log file.
- **Rationale:** ideation §4.1 G-4 (Finding 4); the words of C005-IF-004 item 4 (E-39). The skill says "numbered from 1 per phase" (`plugins/architect/skills/interview-protocol/SKILL.md:89`; E-38, E-66): the same meaning, since one phase has one questions log, in other words. The fatigue-guard sentence "Count rounds per phase" is a different rule and stays (E-42; ideation §4.2 item 3). The generated packages follow at the next `npm run generate` (E-67); stored eval transcripts, earlier `dist/` builds and installed copies are history (ideation §4.2 item 5; E-68). No test pins the sentence or its line (E-69). The skill body is 8,134 of the 24,000 characters that the constitution allows (survey § Finding 4).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-107.1

### C006-REQ-108 — Template override used at the upgrade to full
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` splits the lite files of a change into the full layout (C001-REQ-119), THE sdd CLI SHALL take the template of each file that it splits them into, task files excepted, from the template override `.sdd/_templates/full/<path>` if that is a file which, with links resolved, lies inside the folder `.sdd/_templates/full/`, and otherwise from the templates shipped with the sdd CLI, `<path>` being the path of the file in the change folder, with the folder name `CAP-{{NN}}-{{SLUG}}` in place of `CAP-01-<slug>` for a file of the capability folder.
- **Rationale:** ideation §4.1 G-6; defect D-001 and P-01's decision of 2026-11-23 (ideation §3). C005-IF-003 §2 covers overrides for this subcommand (E-133) and does not change (Q-version-01); no contract or living requirement excepts it (survey § Revision D-001, Answer 3; glossary, "Template override", E-137). At commit `148613d` the upgrade resolves its templates without the override folder (E-108 … E-111), so it uses the shipped template of a file that the repository overrides. `sdd change new` and `sdd template show` use the override (E-112, E-114; C002-REQ-513). The resolution and its confinement are theirs and do not change (ideation §4.2 item 6; E-115): an override that is no file, or whose real path leaves `.sdd/_templates/full/`, is not used, and the shipped template is (C002-IF-007, `template show`; E-126). The living C002-REQ-514 states the confinement without that fallback: its words give ERR-CLI-019 for a path that leaves the folder through a link. So the statement names the condition itself and does not refer to `sdd template show` (critic CR-36). Which templates the upgrade reads: 14 paths, each when the lite change has the section or file that goes there (E-118; survey § Revision D-001, Answer 2, first table). A task file is written from its lite task section with no template (E-120), and an override of another full template has no effect on the upgrade, as today (ideation §4.2 item 7). How the upgrade gets the override folder is left to the plan (ideation §8). With no override the files are those of today; that is read from the code, not run (assumption D-001 of ideation §10), and C001-TS-125 and the acceptance confirm it.
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-108.1

### C006-REQ-109 — Parts of a full template written at the upgrade to full
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` writes a file with a template (C006-REQ-108), THE sdd CLI SHALL write into it, ahead of the text moved from the lite file, whose lines, level-2 headings apart, stay unchanged, exactly these parts of the rendered template, each when the template has it: the frontmatter, with `status: <s>` in place of every line that begins with `status:`, and the first line after the frontmatter that begins with `# `; `<s>` is the string that the frontmatter of that lite file gives the key `status`, or `draft` when it gives none.
- **Rationale:** ideation §4.1 G-6 ("the same parts from an override as from a shipped template"), §4.2 items 6 and 7, and §9 row 5, which asks the spec for these parts. The code takes the same parts from a shipped template today (E-30 and its dated note; E-119), and which parts it takes does not change; no living requirement states them (E-134). C001-REQ-119 preserves the IDs and the requirement, criterion, scenario and task texts; G-6 says that all moved text stays as it is, and the statement names its lines, because the upgrade writes LF line endings and leaves out the empty lines at the start and the end of a moved section (`src/model/frontmatter.ts:18`, `src/workspace/upgrade.ts:35`). Level-2 headings are the exception in the statement: the heading line of a section that has a file of its own is not moved, and that of another section is written anew, as `## ` and the heading text, followed by an empty line, so closing `#` characters and further spaces around the heading text are dropped (`src/workspace/upgrade.ts:132`, `:138`, `:160`; `src/model/blocks.ts:41`; critic CR-37). That code stays as it is (ideation §5). The frontmatter runs from a first line `---` to the next line `---`, both included; a template without that closing line has none, and the second part is then the first line of the whole template that begins with `# ` (E-119). Fenced code blocks are not looked at, so that line counts wherever it stands (E-119). Beyond the refusal of C006-REQ-110 nothing checks the parts (ideation §4.2 item 6): a template without frontmatter, without such a line or without a `status:` line gives a file without them, and no error (ideation §9 row 5). No other text of the template is written, its body included (ideation §4.2 item 7). Rendered means with the renderer's keys replaced: `{{VERSION}}` by C006-REQ-106; the values of the other keys are those of the code at commit `148613d` (E-117), which this change neither changes nor states (ideation §4.2 item 6, §9 row 7).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-109.1

### C006-REQ-110 — Template override that changes IDs or requirement texts refused at the upgrade to full
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd change profile <NNN> full` would upgrade a change with the shipped templates alone, but the parts that it takes from template overrides (C006-REQ-109) would alter the set of IDs that the change defines or references, as the lint reads them (C001-REQ-717, C001-REQ-718), or the Statement or Pattern text of one of them, THEN THE sdd CLI SHALL refuse the command with error `ERR-CLI-016`, naming at least one ID that would be new, be lost or have its text altered, and exit code 3, the change then holding the same files with the same lines as before the command.
- **Rationale:** OQ-3 of ideation §11 (Context, Open questions); ideation §8 Template overrides and §9 row 6. G-6 lets a repository's own file reach the comparison by which the upgrade keeps C001-REQ-119, and that comparison does not change: it takes the IDs of the change and its Statement and Pattern texts before and after, and on a difference restores the files and fails (E-121, E-122). The requirement states that refusal for each difference that an override can make, so that C006-REQ-108 and C006-REQ-109 promise no file that the command then refuses (critic CR-35). A new ID stands in the title line or in a frontmatter key other than `id` (a reference; E-124), or is a frontmatter `id` that defines it (of the types T, ADR, OA, DEC and R in any file, CAP in `stories.md`; E-123). An ID is lost, or a text changes, when an override takes moved text out of the reading, as `generated: true` in its frontmatter does with its whole file (`src/model/graph.ts:141`, `:145`): what the change holds nowhere else is then missing. The lint (TR-12, TR-13) reads IDs with the same graph reader as the comparison, and that reader keeps its code. It reads the `.md` files of the change folder without `generated: true` (`src/model/graph.ts:116`, `:145`). An ID is no reference when it stands in the frontmatter key `id` (`src/model/graph.ts:227`; E-124), on a line of a fenced code block, fence lines included (`src/model/graph.ts:235-237`), or inside backticks or double quotes, which are counted from the start of the line, so that an unpaired one opens a span to the end of its line (`src/model/graph.ts:97-106`). So an ID that the change holds only in such a place, or only in `80-traceability.md` or `85-open-items.md`, counts as new, and one that an override holds only inside backticks or double quotes, or in an `id` that defines nothing, changes nothing and is written (E-122; survey § Revision D-001, Answer 2). The condition on the shipped templates leaves out a change whose upgrade fails without an override too. One is a change whose `change.md` has CRLF line endings or a byte order mark, against C001-NFR-404: there the upgrade stops before the comparison, with ERR-CLI-016 and the detail `no frontmatter` (`src/workspace/change.ts:44-45`, `src/workspace/upgrade.ts:192`; critic CR-33), a nearby gap outside the scope (ideation §4.2 item 3, §5). ERR-CLI-016 (exit code 3; E-125) stays the error with its Message and Fix: its detail lists the lost IDs, the new IDs and the changed texts with their IDs, the first five of each (`src/workspace/upgrade.ts:194-200`), and a code of its own is outside ideation §5. Where and how often an ID is defined is not compared, as today; the next lint reports it (TR-12, TR-13; E-123, E-127, E-128), and no check of an override's content is added (ideation §4.2 item 6). The restore takes in `change.md`, the lite files and each file that stood at a path that the upgrade writes; no other file is written or removed (`src/workspace/upgrade.ts:178-192`, `:203-205`; E-121). It reads a file as UTF-8 text and writes it in the form of C001-NFR-404 (`src/io/atomic.ts:127-134`), so the statement keeps the lines of that text, not the bytes of a file that had another form (critic CR-32). The requirement is on files: folders made before the refusal may stay empty (survey § Revision D-001, Answer 2, inference). At commit `148613d` no test reaches the refusal (E-145); the restore, the effect of `generated: true`, the reading of fenced lines and the stop at `change.md` are read from the code, not run.
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-110.1

## Acceptance

Every scenario is untagged: an automated unit or integration test (`dod.md`, C006-DOD-001). Fixtures and test
locations: `evidence/spec-evidence.md` (E-56 … E-63) and `../00-ideation/evidence/baseline-survey.md` (Finding 1,
Finding 2, Finding 3 table; § Revision D-001, Answers 2 and 4, for C006-TS-120 to C006-TS-129, which run the rebuilt
bundle). In C006-TS-123 to C006-TS-128, a list of lines is given in file order, each line between double quotes, spaces
inside the quotes included. In C006-TS-120 to C006-TS-129, every fixture file has LF line endings and no byte order mark
unless the step or the row says otherwise, and C006-TS-127 compares files, not folders (C006-REQ-110, Rationale). In the
Examples of C006-TS-101 to C006-TS-104, the task heading is a level-3 heading line `### <task ID> — <title>`, and a
`lines` cell gives, each between double quotes and in file order, the whole lines of the task section that follow that
heading line (in C006-TS-101 and C006-TS-102, that follow its Status line); spaces inside the quotes, leading ones
included, are part of the line. The section ends with the file or with the next level-3 heading.

#### C006-AC-101.1 — A lite marker value is read by its wrappers, the same way by the archive and by LINT-TASK-005
```gherkin
Scenario Outline: C006-TS-101 — lite archive task whose value reads as true does not block the archive
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task sections "C004-T-001" and "C004-T-002" of "20-plan/plan.md" with Status "done"
  And the task section "C004-T-003" "Archive CHG-004 into living specs", whose heading line is followed by the line "- **Status:** todo" and then by exactly the lines <lines>
  When "sdd archive 004" runs
  Then the exit code is 0
  And the folder ".sdd/_archive/004-*" exists and no folder ".sdd/004-*" exists
  And "C004-T-003" keeps the Status "todo"
  Examples:
    | lines                                        | form                                                              |
    | "- **Archive task:** true"                   | no wrapper                                                        |
    | "- **Archive task:** TRUE"                   | no wrapper, upper case                                            |
    | "- **Archive task:** *true*"                 | one asterisk                                                      |
    | "- **Archive task:** **true**"               | two asterisks                                                     |
    | "- **Archive task:** ***true***"             | three asterisks, nested                                           |
    | "- **Archive task:** _true_"                 | one underscore                                                    |
    | "- **Archive task:** __true__"               | two underscores                                                   |
    | "- **Archive task:** ___true___"             | three underscores, nested                                         |
    | "- **Archive task:** `true`"                 | backticks                                                         |
    | "- **Archive task:** `**TRUE**`"             | backticks around two asterisks, upper case (C005-TS-144)          |
    | "- **Archive task:** **_True_**"             | two asterisks around one underscore, mixed case                   |
    | "- **Archive task:** ****true****"           | run of four asterisks                                             |
    | "- **Archive task:** ``true``"               | run of two backticks                                              |
    | "- **Archive task:** ` true `"               | spaces just inside backticks                                      |
    | "- **Archive task:** ** true **"             | spaces just inside two asterisks                                  |
    | "- **Archive task:** ` **true** `"           | space between backticks and two asterisks: a trim between removals |
    | "- **Archive task:** ** _true_ **"           | space between two asterisks and one underscore: a trim between removals |
    | "* **Archive task:** true"                   | asterisk bullet                                                   |
    | "  - **Archive task:** true"                 | indented bullet                                                   |
    | "- **archive TASK:** true"                   | name in another letter case                                       |
    | "#### Notes", "- **Archive task:** true"     | line after a level-4 subheading, inside the level-3 task section  |
```

```gherkin
Scenario Outline: C006-TS-102 — lite archive task whose value does not read as true blocks the archive
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task sections "C004-T-001" and "C004-T-002" of "20-plan/plan.md" with Status "done"
  And the task section "C004-T-003" "Archive CHG-004 into living specs", whose heading line is followed by the line "- **Status:** todo" and then by exactly the lines <lines>
  When "sdd archive 004" runs
  Then the command fails with ERR-CLI-009 naming "C004-T-003"
  And the folder ".sdd/004-*" is still in place and no folder ".sdd/_archive/004-*" exists
  Examples:
    | lines                                                  | form                                                    |
    | "- **Archive task:** **true*"                          | unpaired: two asterisks before, one after               |
    | "- **Archive task:** *true_"                           | different end characters                                |
    | "- **Archive task:** `true"                            | backtick before only                                    |
    | "- **Archive task:** tr*ue"                            | stray asterisk inside the value                         |
    | "- **Archive task:** tr`ue"                            | stray backtick inside the value                         |
    | "- **Archive task:** *tr*ue*"                          | stray asterisk inside a paired wrapper                  |
    | "- **Archive task:** ~~true~~"                         | tilde, no wrapper character                             |
    | "- **Archive task:** false"                            | other value                                             |
    | "- **Archive task:** **false**"                        | other value in a paired wrapper                         |
    | "- **Archive task:** yes"                              | other value                                             |
    | "- **Archive task:** truee"                            | other value                                             |
    | "- **Archive task:**"                                  | empty value                                             |
    | "- **Archive task:** *"                                | one character, no wrapper                               |
    | "- **Archive task:** **"                               | a paired wrapper around nothing                         |
    | "- **Archive task:** false", "- **Archive task:** true" | first line false, a later line true: the first line decides |
    | "```text", "- **Archive task:** true", "```"           | the line only inside a fenced code block                |
    | "+ **Archive task:** true"                             | plus bullet                                             |
    | "-  **Archive task:** true"                            | two spaces after the dash                               |
```

```gherkin
Scenario Outline: C006-TS-103 — LINT-TASK-005 counts a lite marker whose value reads as true
  Given an active lite change 002 whose task section "C002-T-003" of "20-plan/plan.md" holds the line "- **Archive task:** true"
  And whose task section "C002-T-005" has a heading line followed by exactly the lines <lines>
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-TASK-005 finding that names "C002-T-003" and "C002-T-005"
  And the exit code is not 0
  Examples:
    | lines                                    |
    | "- **Archive task:** true"               |
    | "- **Archive task:** TRUE"               |
    | "- **Archive task:** *true*"             |
    | "- **Archive task:** **true**"           |
    | "- **Archive task:** ***true***"         |
    | "- **Archive task:** _true_"             |
    | "- **Archive task:** __true__"           |
    | "- **Archive task:** ___true___"         |
    | "- **Archive task:** `true`"             |
    | "- **Archive task:** `**TRUE**`"         |
    | "- **Archive task:** **_True_**"         |
    | "- **Archive task:** ****true****"       |
    | "- **Archive task:** ``true``"           |
    | "- **Archive task:** ` true `"           |
    | "- **Archive task:** ** true **"         |
    | "- **Archive task:** ` **true** `"       |
    | "- **Archive task:** ** _true_ **"       |
    | "* **Archive task:** true"               |
    | "  - **Archive task:** true"             |
    | "- **archive TASK:** true"               |
    | "#### Notes", "- **Archive task:** true" |
```

```gherkin
Scenario Outline: C006-TS-104 — LINT-TASK-005 does not count a lite value that does not read as true
  Given an active lite change 002 whose task section "C002-T-003" of "20-plan/plan.md" holds the line "- **Archive task:** true"
  And whose task section "C002-T-005" has a heading line followed by exactly the lines <lines>
  When "sdd lint 002" runs
  Then the output holds no LINT-TASK-005 finding
  Examples:
    | lines                                                   |
    | "- **Archive task:** **true*"                           |
    | "- **Archive task:** *true_"                            |
    | "- **Archive task:** `true"                             |
    | "- **Archive task:** tr*ue"                             |
    | "- **Archive task:** tr`ue"                             |
    | "- **Archive task:** *tr*ue*"                           |
    | "- **Archive task:** ~~true~~"                          |
    | "- **Archive task:** false"                             |
    | "- **Archive task:** **false**"                         |
    | "- **Archive task:** yes"                               |
    | "- **Archive task:** truee"                             |
    | "- **Archive task:**"                                   |
    | "- **Archive task:** *"                                 |
    | "- **Archive task:** **"                                |
    | "- **Archive task:** false", "- **Archive task:** true" |
    | "```text", "- **Archive task:** true", "```"            |
    | "+ **Archive task:** true"                              |
    | "-  **Archive task:** true"                             |
```

#### C006-AC-102.1 — Only the YAML 1.2 boolean true marks a full archive task, for both readers
```gherkin
Scenario Outline: C006-TS-105 — full archive task marked by the YAML 1.2 boolean true does not block the archive
  Given an active full-profile change 003 with gate G3 approved and no open defect
  And the task files "C003-T-001" and "C003-T-002" with status "done"
  And the task file "C003-T-003" "Archive CHG-003 into living specs" with status "todo" and the frontmatter line <line>
  When "sdd archive 003" runs
  Then the exit code is 0
  And the folder ".sdd/_archive/003-*" exists and no folder ".sdd/003-*" exists
  Examples:
    | line                   | YAML value                  |
    | archive_task: true     | boolean true                |
    | archive_task: True     | boolean true, capitalised   |
    | archive_task: TRUE     | boolean true, upper case    |
```

```gherkin
Scenario Outline: C006-TS-106 — full archive task with another value blocks the archive
  Given an active full-profile change 003 with gate G3 approved and no open defect
  And the task files "C003-T-001" and "C003-T-002" with status "done"
  And the task file "C003-T-003" "Archive CHG-003 into living specs" with status "todo" and the frontmatter line <line>
  When "sdd archive 003" runs
  Then the command fails with ERR-CLI-009 naming "C003-T-003"
  And the folder ".sdd/003-*" is still in place and no folder ".sdd/_archive/003-*" exists
  Examples:
    | line                   | YAML value       |
    | archive_task: false    | boolean false    |
    | archive_task: "true"   | string           |
    | archive_task: 'true'   | string           |
    | archive_task: yes      | string           |
    | archive_task: tRUE     | string           |
    | archive_task: 1        | integer          |
    | archive_task:          | null             |
```

```gherkin
Scenario Outline: C006-TS-107 — LINT-TASK-005 does not count a full task file with another value
  Given an active full-profile change 002 whose task file "C002-T-003" has the frontmatter line "archive_task: true"
  And whose task file "C002-T-005" has the frontmatter line <line>
  When "sdd lint 002" runs
  Then the output holds no LINT-TASK-005 finding
  Examples:
    | line                   |
    | archive_task: false    |
    | archive_task: "true"   |
    | archive_task: 'true'   |
    | archive_task: yes      |
    | archive_task: tRUE     |
    | archive_task: 1        |
    | archive_task:          |
```

```gherkin
Scenario Outline: C006-TS-119 — LINT-TASK-005 counts a full task file marked by the YAML 1.2 boolean true
  Given an active full-profile change 002 whose task file "C002-T-003" has the frontmatter line "archive_task: true"
  And whose task file "C002-T-005" has the frontmatter line <line>
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-TASK-005 finding that names "C002-T-003" and "C002-T-005"
  And the exit code is not 0
  Examples:
    | line                   |
    | archive_task: true     |
    | archive_task: TRUE     |
```

#### C006-AC-103.1 — Report-field lines that end a lite plan without a final line terminator leave the approval hash unchanged
```gherkin
Scenario Outline: C006-TS-108 — task report at the end of a lite plan leaves the approval hash unchanged
  Given an active lite change 004 whose "20-plan/plan.md" ends with the task section "C004-T-002" of exactly these lines, in this order: "### C004-T-002 — CSV download", "- **Status:** in-progress", "- **Done when:**", "  - [ ] CSV rows written", then <tail>
  And the file ends <ending>
  And phase "20-plan" was approved by "sdd gate approve 004 20-plan" with the sdd CLI built from the final implementation commit
  When "sdd task set C004-T-002 --status done --commit a1b2c3d" runs
  Then the last line of "20-plan/plan.md" begins with one of the texts "- **Status:**", "- **Commit:**", "- **Notes:**" and "- **Completed at:**", and the file ends <ending>
  And "sdd hash 004 20-plan" prints the hash that "approvals.json" records for "20-plan"
  And "sdd stale check 004" reports no stale phase
  Examples:
    | tail                                             | ending                    |
    | no further line                                  | without a line terminator |
    | "- **Completed at:** —"                          | without a line terminator |
    | "- **Commit:** 0a0a0a0", "- **Completed at:** —" | without a line terminator |
    | no further line                                  | with a line feed          |
    | "- **Completed at:** —"                          | with a line feed          |
```

```gherkin
Scenario Outline: C006-TS-109 — lines appended by hand to the end of a lite plan without a final line terminator
  Given an active lite change 004 whose phase "20-plan" is approved and whose "20-plan/plan.md" ends, without a line terminator, with <last section>
  When the lines <lines> are appended to "20-plan/plan.md", each after a line feed, the last one without a line terminator
  Then "sdd hash 004 20-plan" prints a hash <same> the hash that "approvals.json" records for "20-plan"
  Examples:
    | last section                                                                             | lines                                                                                                       | same           |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "- **Status:** done"                                                                                        | equal to       |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "- **Status:** done", "- **Commit:** a1b2c3d", "- **Notes:** CSV download done", "- **Completed at:** 2026-11-23" | equal to       |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "  - [ ] CSV rows documented"                                                                               | different from |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "- **Completed at:** 2026-11-23", "  - [ ] CSV rows documented"                                             | different from |
    | the section of the lines "## Risks" and "No CSV risk found.", which is no task section     | "- **Status:** done"                                                                                        | different from |
```

#### C006-AC-104.1 — A report field in another form stays in the lite plan hash
```gherkin
Scenario Outline: C006-TS-110 — line of a task section compared with the four report-field texts byte for byte
  Given an active lite change 004 whose phase "20-plan" is approved, with the task section "C004-T-001" of "20-plan/plan.md" followed by the heading line "## Test mapping"
  When the line <line> is inserted directly before the heading line "## Test mapping"
  Then "sdd hash 004 20-plan" prints a hash <same> the hash that "approvals.json" records for "20-plan"
  Examples:
    | line                             | same           | form                                    |
    | "* **Status:** done"             | different from | asterisk bullet                         |
    | "- Status: done"                 | different from | no bold                                 |
    | "  - **Status:** done"           | different from | indented bullet                         |
    | "- **status:** done"             | different from | lower-case field name                   |
    | "- **Status**: done"             | different from | colon after the bold                    |
    | "-  **Commit:** a1b2c3d"         | different from | two spaces after the dash               |
    | "- **Status:** done"             | equal to       | exact form (control)                    |
    | "- **Status:**done"              | equal to       | exact form, no space after the text     |
    | "- **Completed at:** 2026-11-23" | equal to       | exact form (control)                    |
```

```gherkin
Scenario: C006-TS-111 — report field in another form makes the approved lite plan stale
  Given the lite change 004 of C006-TS-110, with the line "* **Status:** done" inserted directly before the heading line "## Test mapping"
  When "sdd stale check 004" runs
  Then the output reports phase "20-plan" stale
  And "change.md" gives phase "20-plan" the status "stale"
```

#### C006-AC-105.1 — A change number carried by more than one folder at the deciding step is refused with ERR-CLI-002
```gherkin
Scenario Outline: C006-TS-112 — number carried by two active change folders
  Given a workspace with the active lite change folders ".sdd/004-csv-export" and ".sdd/004-csv-import", each with the task section "C004-T-001" at Status "todo"
  When "<command>" runs
  Then the exit code is 2
  And standard error starts with "ERR-CLI-002"
  Examples:
    | command                               | form                                  |
    | sdd hash 004 10-spec                  | read-only, number argument            |
    | sdd gate show 004 10-spec             | read-only, number argument            |
    | sdd lint 004                          | read-only, the lint's own lookup      |
    | sdd trace 004                         | read-only, number argument            |
    | sdd stale check 004                   | writing, number argument              |
    | sdd id next TS --change 004           | writing, --change                     |
    | sdd task set C004-T-001 --status done | writing, full ID                      |
    | sdd archive 004                       | writing, number argument              |
```

```gherkin
Scenario Outline: C006-TS-113 — number carried by two archived folders and no active folder
  Given a workspace with the archived folders ".sdd/_archive/004-csv-export" and ".sdd/_archive/004-csv-import", each holding a lite change with the task section "C004-T-001", and no folder ".sdd/004-*"
  When "<command>" runs
  Then the exit code is 2
  And standard error starts with "ERR-CLI-002"
  Examples:
    | command                               | form                                  |
    | sdd hash 004 10-spec                  | read-only, number argument            |
    | sdd gate show 004 10-spec             | read-only, number argument            |
    | sdd lint 004                          | read-only, the lint's own lookup      |
    | sdd trace 004                         | read-only, number argument            |
    | sdd stale check 004                   | writing, number argument              |
    | sdd id next TS --change 004           | writing, --change                     |
    | sdd task set C004-T-001 --status done | writing, full ID                      |
    | sdd archive 004                       | writing, number argument              |
```

```gherkin
Scenario: C006-TS-114 — one active folder decides over two archived folders with its number
  Given a workspace with the active lite change folder ".sdd/004-csv-export", for which "sdd hash 004 10-spec" printed the hash H
  And then the archived folders ".sdd/_archive/004-old-export" and ".sdd/_archive/004-old-import" were added
  When "sdd hash 004 10-spec" runs
  Then the exit code is 0
  And standard output is the hash H
  And the output contains no "ERR-CLI-002"
```

#### C006-AC-106.1 — The version key of a template written into a change folder is replaced by the CLI's own version
```gherkin
Scenario Outline: C006-TS-115 — version key in a template override written by change new
  Given an initialised repository and the sdd CLI of the source plugin, for which "sdd --version" prints the version V
  And the template override ".sdd/_templates/<profile>/change.md", a copy of the shipped template "plugins/architect/templates/<profile>/change.md" with the line <line> added after its title line
  When "sdd change new "Export to CSV" --profile <profile> --kind brownfield" runs
  Then ".sdd/001-*/change.md" holds the line <result>
  And the file holds no "{{VERSION}}"
  Examples:
    | profile | line                                            | result                      |
    | full    | "Scaffolded with sdd {{VERSION}}"               | "Scaffolded with sdd V"     |
    | lite    | "Scaffolded with sdd {{VERSION}}"               | "Scaffolded with sdd V"     |
    | full    | "sdd {{VERSION}}, checked with sdd {{VERSION}}" | "sdd V, checked with sdd V" |
```

```gherkin
Scenario Outline: C006-TS-116 — version key in a template override written by change profile full
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield", whose "10-spec/spec.md" holds the line "CSV export context." in its Context section
  And the sdd CLI of the source plugin, for which "sdd --version" prints the version V
  And the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md", a copy of the shipped full template with <edit>
  When "sdd change profile 001 full" runs
  Then ".sdd/001-*/10-spec/10-context/problem-and-goals.md" holds <result>
  And the file holds no "{{VERSION}}"
  Examples:
    | edit                                                                         | result                                         |
    | its title line replaced by "# Problem and goals (sdd {{VERSION}})"           | the title line "# Problem and goals (sdd V)"   |
    | the frontmatter line "generator: sdd {{VERSION}}" added before its closing "---" | the frontmatter line "generator: sdd V"    |
```

#### C006-AC-107.1 — The interview-protocol skill numbers rounds per log file
```gherkin
Scenario: C006-TS-117 — source skill states the numbering per log file
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/interview-protocol/SKILL.md"
  Then a line of the file contains "numbered from 1 per log file"
  And no line of the file contains "numbered from 1 per phase"
  And the fatigue-guard sentence "Count rounds per phase" is still present
```

#### C006-AC-108.1 — The upgrade takes each full template from its override inside the override folder, and from the shipped templates otherwise
```gherkin
Scenario Outline: C006-TS-120 — override of a full template shows in the file that the upgrade writes
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "20-plan/plan.md" holds the line "CSV export plan." between its title line and its heading line "## Strategy"
  And the template override ".sdd/_templates/full/<path>", <reached>, a copy of the shipped template "plugins/architect/templates/full/<path>" with the line "house_style: csv" added before the closing "---" of its frontmatter and its title line replaced by "# House title"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the frontmatter of ".sdd/001-export-to-csv/<file>" holds the line "house_style: csv"
  And the first line of that file after its frontmatter that begins with "# " is "# House title"
  Examples:
    | path                                                         | file                                                             | reached            |
    | 10-spec/00-index.md                                          | 10-spec/00-index.md                                              | through no link    |
    | 10-spec/10-context/problem-and-goals.md                      | 10-spec/10-context/problem-and-goals.md                          | through no link    |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/stories.md       | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md          | through no link    |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/requirements.md  | 10-spec/20-capabilities/CAP-01-export-to-csv/requirements.md     | through no link    |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/acceptance.md    | 10-spec/20-capabilities/CAP-01-export-to-csv/acceptance.md       | through no link    |
    | 10-spec/30-nfr/nfr.md                                        | 10-spec/30-nfr/nfr.md                                            | through no link    |
    | 10-spec/40-domain/domain-model.md                            | 10-spec/40-domain/domain-model.md                                | through no link    |
    | 10-spec/50-interfaces/README.md                              | 10-spec/50-interfaces/README.md                                  | through no link    |
    | 10-spec/60-architecture/architecture.md                      | 10-spec/60-architecture/architecture.md                          | through no link    |
    | 10-spec/70-dod.md                                            | 10-spec/70-dod.md                                                | through no link    |
    | 20-plan/00-index.md                                          | 20-plan/00-index.md                                              | through no link    |
    | 20-plan/10-strategy.md                                       | 20-plan/10-strategy.md                                           | through no link    |
    | 20-plan/60-test-plan.md                                      | 20-plan/60-test-plan.md                                          | through no link    |
    | 20-plan/70-risks.md                                          | 20-plan/70-risks.md                                              | through no link    |
    | 10-spec/10-context/problem-and-goals.md                      | 10-spec/10-context/problem-and-goals.md                          | through ".sdd/_templates/full/10-spec/10-context" as a link to the folder ".sdd/_templates/full/house-context" |
```

```gherkin
Scenario Outline: C006-TS-121 — file without an override keeps the lines of the shipped template
  Given the lite change 001 of C006-TS-120, with <overrides> under ".sdd/_templates/"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the frontmatter of ".sdd/001-export-to-csv/<file>" holds the line <line> and no line "house_style: csv"
  And the first line of that file after its frontmatter that begins with "# " ends with <title end>
  Examples:
    | overrides                                   | file                                                         | line                                       | title end                              |
    | only the override of 20-plan/10-strategy.md | 10-spec/00-index.md                                          | "artifact: spec/index"                     | "Specification index"                  |
    | only the override of 20-plan/10-strategy.md | 10-spec/10-context/problem-and-goals.md                      | "artifact: spec/context/problem-and-goals" | "# Problem and goals"                  |
    | only the override of 20-plan/10-strategy.md | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md      | "artifact: spec/stories"                   | ": user stories"                       |
    | only the override of 20-plan/10-strategy.md | 10-spec/20-capabilities/CAP-01-export-to-csv/requirements.md | "artifact: spec/requirements"              | " — Requirements"                      |
    | only the override of 20-plan/10-strategy.md | 10-spec/20-capabilities/CAP-01-export-to-csv/acceptance.md   | "artifact: spec/acceptance"                | " — Acceptance criteria and scenarios" |
    | only the override of 20-plan/10-strategy.md | 10-spec/30-nfr/nfr.md                                        | "artifact: spec/nfr"                       | " — Non-functional requirements"       |
    | only the override of 20-plan/10-strategy.md | 10-spec/40-domain/domain-model.md                            | "artifact: spec/domain-model"              | " — Domain model"                      |
    | only the override of 20-plan/10-strategy.md | 10-spec/50-interfaces/README.md                              | "artifact: spec/interfaces-registry"       | " — Interface registry"                |
    | only the override of 20-plan/10-strategy.md | 10-spec/60-architecture/architecture.md                      | "artifact: spec/architecture"              | " — Architecture"                      |
    | only the override of 20-plan/10-strategy.md | 10-spec/70-dod.md                                            | "artifact: spec/dod"                       | " — Definition of Done"                |
    | only the override of 20-plan/10-strategy.md | 20-plan/00-index.md                                          | "artifact: plan/index"                     | " — Plan index"                        |
    | only the override of 20-plan/10-strategy.md | 20-plan/60-test-plan.md                                      | "artifact: plan/test-plan"                 | " — Test plan"                         |
    | only the override of 20-plan/10-strategy.md | 20-plan/70-risks.md                                          | "artifact: plan/risks"                     | " — Risks"                             |
    | no file                                     | 10-spec/00-index.md                                          | "artifact: spec/index"                     | "Specification index"                  |
    | no file                                     | 10-spec/10-context/problem-and-goals.md                      | "artifact: spec/context/problem-and-goals" | "# Problem and goals"                  |
    | no file                                     | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md      | "artifact: spec/stories"                   | ": user stories"                       |
    | no file                                     | 10-spec/20-capabilities/CAP-01-export-to-csv/requirements.md | "artifact: spec/requirements"              | " — Requirements"                      |
    | no file                                     | 10-spec/20-capabilities/CAP-01-export-to-csv/acceptance.md   | "artifact: spec/acceptance"                | " — Acceptance criteria and scenarios" |
    | no file                                     | 10-spec/30-nfr/nfr.md                                        | "artifact: spec/nfr"                       | " — Non-functional requirements"       |
    | no file                                     | 10-spec/40-domain/domain-model.md                            | "artifact: spec/domain-model"              | " — Domain model"                      |
    | no file                                     | 10-spec/50-interfaces/README.md                              | "artifact: spec/interfaces-registry"       | " — Interface registry"                |
    | no file                                     | 10-spec/60-architecture/architecture.md                      | "artifact: spec/architecture"              | " — Architecture"                      |
    | no file                                     | 10-spec/70-dod.md                                            | "artifact: spec/dod"                       | " — Definition of Done"                |
    | no file                                     | 20-plan/00-index.md                                          | "artifact: plan/index"                     | " — Plan index"                        |
    | no file                                     | 20-plan/10-strategy.md                                       | "artifact: plan/strategy"                  | " — Strategy"                          |
    | no file                                     | 20-plan/60-test-plan.md                                      | "artifact: plan/test-plan"                 | " — Test plan"                         |
    | no file                                     | 20-plan/70-risks.md                                          | "artifact: plan/risks"                     | " — Risks"                             |
```

```gherkin
Scenario Outline: C006-TS-122 — shipped template used when the override path holds no usable template
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin
  And a house template, a file of exactly the lines "---", "house_style: csv", "---" and "# House title"
  And <state>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the frontmatter of ".sdd/001-export-to-csv/<file>" holds the line <line> and no line "house_style: csv"
  And the first line of that file after its frontmatter that begins with "# " ends with <title end>
  Examples:
    | state                                                                                                                                                          | file                                                    | line                                       | title end             |
    | the house template only at ".sdd/_templates/lite/10-spec/10-context/problem-and-goals.md", the folder of the other profile                                      | 10-spec/10-context/problem-and-goals.md                 | "artifact: spec/context/problem-and-goals" | "# Problem and goals" |
    | a folder named ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md", with no file in it                                                              | 10-spec/10-context/problem-and-goals.md                 | "artifact: spec/context/problem-and-goals" | "# Problem and goals" |
    | ".sdd/_templates/full/10-spec/10-context" as a link to a folder outside ".sdd/_templates/full/" that holds the house template under the name "problem-and-goals.md" | 10-spec/10-context/problem-and-goals.md                 | "artifact: spec/context/problem-and-goals" | "# Problem and goals" |
    | the house template only at ".sdd/_templates/full/10-spec/20-capabilities/CAP-01-export-to-csv/stories.md", the folder name of the change                        | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md | "artifact: spec/stories"                   | ": user stories"      |
```

#### C006-AC-109.1 — The upgrade writes the frontmatter and the first title line of a full template, with the lite status, and no other text of it, ahead of the unchanged moved lines
```gherkin
Scenario Outline: C006-TS-123 — status of the lite file in place of the status lines of the template
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "<lite file>" has <lite line> in place of its frontmatter line "status: draft", the other lite files unchanged
  And <template>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the lines that begin with "status:" in the frontmatter of ".sdd/001-export-to-csv/<file>" are exactly <written>
  Examples:
    | lite file       | lite line                       | file                                    | template                                                                                                                                                         | written                                    |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 10-spec/spec.md | the line "status: draft"        | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | the line status: "in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 10-spec/spec.md | the line "status:"              | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | no line                         | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | the line "status: 3"            | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: draft # set by the review" in place of "status: draft"                                    | "status: in-review"                        |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with the two lines "status: approved" and "status: stale" in place of "status: draft"                   | "status: in-review", "status: in-review"   |
    | 10-spec/dod.md  | the line "status: in-review"    | 10-spec/70-dod.md                       | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 20-plan/plan.md | the line "status: in-review"    | 20-plan/10-strategy.md                  | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | no file under ".sdd/_templates/"                                                                                                                                 | "status: in-review"                        |
```

```gherkin
Scenario Outline: C006-TS-124 — parts of the template that the written file holds
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" has the frontmatter line "status: in-review" in place of "status: draft" and holds the one line "CSV export context." in its Context section
  And the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md" of exactly the lines <template>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the non-blank lines of ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" are, in this order, <parts> "CSV export context."
  Examples:
    | template                                                                                                         | parts                                                                                            | form                                                  |
    | "---", "house_style: csv", "status: approved", "---", "# House title", "", "House body text.", "## House section" | "---", "house_style: csv", "status: in-review", "---", "# House title",                            | each part present; the body is not written            |
    | "# House title", "House body text."                                                                              | "# House title",                                                                                 | no frontmatter                                        |
    | "---", "status: approved", "---", "House body text."                                                             | "---", "status: in-review", "---",                                                                | no line that begins with "# "                         |
    | "---", "house_style: csv", "---", "# House title"                                                                | "---", "house_style: csv", "---", "# House title",                                                | no status line: none is added                         |
    | "House body text."                                                                                               | nothing before                                                                                   | neither part                                          |
    | no line (an empty file)                                                                                          | nothing before                                                                                   | empty override                                        |
    | "---", "house_style: csv", "# House title", "House body text."                                                   | "# House title",                                                                                 | opening "---" without a closing one: no frontmatter   |
    | "---", "# house comment", "status: approved", "---", "# House title"                                             | "---", "# house comment", "status: in-review", "---", "# House title",                            | a line that begins with "# " inside the frontmatter   |
    | "---", "status: approved", "review:", "  status: approved", "---", "# House title"                               | "---", "status: in-review", "review:", "  status: approved", "---", "# House title",              | indented status line: kept                            |
    | "---", "status: approved", "---", "## House section", "#House tag", "# House title", "# Second title"            | "---", "status: in-review", "---", "# House title",                                               | the first line that begins with "# ", and no second one |
    | "---", "status: approved", "---", "```text", "# Fence line", "```", "# House title"                              | "---", "status: in-review", "---", "# Fence line",                                                | a line that begins with "# " inside a fenced code block |
    | "---", "house_style: csv", "status: approved", "---", "# House title", "House body text.", with CRLF line endings | "---", "house_style: csv", "status: in-review", "---", "# House title",                           | CRLF line endings                                     |
    | "---", "house_style: csv", "status: approved", "---", "# House title", "House body text.", after a byte order mark | "---", "house_style: csv", "status: in-review", "---", "# House title",                          | byte order mark before the first line                 |
```

```gherkin
Scenario Outline: C006-TS-125 — moved text unchanged line by line
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" has <endings> line endings and a Context section of exactly the lines "CSV export context, built with sdd {{VERSION}}.", "status: approved", "# No title of the file", "", "### Rules for C# ##", "  - [ ] an indented line", "---" and "Last line of the context."
  And <template>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" holds these eight lines, unchanged and in this order, with no other line between or after them apart from blank lines at its end
  And its first line after the frontmatter that begins with "# " is <title>
  Examples:
    | endings | template                                                                                                                                                                          | title                        |
    | LF      | the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md" of exactly the lines "---", "status: approved", "---", "# House title" and "House body text." | "# House title"              |
    | CRLF    | the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md" of exactly the lines "---", "status: approved", "---", "# House title" and "House body text." | "# House title"              |
    | LF      | no file under ".sdd/_templates/"                                                                                                                                                  | "# Problem and goals"        |
```

```gherkin
Scenario: C006-TS-126 — file that takes several parts of a lite file gets the template parts once
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" ends with the two added sections "## Glossary" with the line "CSV: comma-separated values." and "## Appendix" with the line "Export samples."
  And the template override ".sdd/_templates/full/10-spec/00-index.md" of exactly the lines "---", "house_style: csv", "status: draft", "---", "# House title" and "House body text."
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/00-index.md" holds each of the lines "house_style: csv", "# House title", "## Glossary", "CSV: comma-separated values.", "## Appendix" and "Export samples." exactly once, in this order
  And the file holds no line "House body text."
```

#### C006-AC-110.1 — An override that changes the IDs or the requirement texts of the change is refused with ERR-CLI-016 naming an ID, and the change keeps its files
```gherkin
Scenario Outline: C006-TS-127 — template override that brings a new ID, loses an ID or takes a requirement text away refused
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" has a Context section of exactly the lines "Export notes: `C001-REQ-777`, "C001-REQ-778".", "```text", "C001-REQ-779", "```" and "See C001-REQ-781."
  And its folder ".sdd/001-export-to-csv" also holds "10-spec/80-traceability.md" of exactly the lines "---", "generated: true", "---" and "C001-REQ-780", and "10-spec/30-nfr/nfr.md", a path that the upgrade writes, of exactly the line "House NFR notes."
  And the template override ".sdd/_templates/full/<path>", a copy of the shipped template "plugins/architect/templates/full/<path>" with <edit>
  When "sdd change profile 001 full" runs
  Then the exit code is 3
  And standard error starts with "ERR-CLI-016" and contains <named>
  And the folder ".sdd/001-export-to-csv" holds the same files as before the run, each with the same lines, and no other file
  Examples:
    | path                                                   | edit                                                                              | named                              | form                                                  |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-909"                       | C001-REQ-909                       | reference in the title line                           |
    | 10-spec/10-context/problem-and-goals.md                | the frontmatter line "house_ref: C001-REQ-909" added before its closing "---"     | C001-REQ-909                       | reference in a frontmatter key                        |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for REQ-909"                            | C001-REQ-909                       | short form of an ID of the change                     |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C002-REQ-101"                       | C002-REQ-101                       | ID of another change                                  |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-908 and C001-REQ-909"      | C001-REQ-908 or C001-REQ-909       | two new IDs: at least one is named                    |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-777"                       | C001-REQ-777                       | ID that the change holds only inside backticks        |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-778"                       | C001-REQ-778                       | ID that the change holds only inside double quotes    |
    | 20-plan/10-strategy.md                                 | its frontmatter line that begins with "id:" replaced by "id: C001-ADR-909"        | C001-ADR-909                       | frontmatter id that defines an ID, in a plan file     |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/stories.md | its frontmatter line that begins with "id:" replaced by "id: C001-CAP-09"         | C001-CAP-09                        | frontmatter id that defines a capability              |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-779"                       | C001-REQ-779                       | ID that the change holds only in a fenced code block  |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-780"                       | C001-REQ-780                       | ID that the change holds only in a file with "generated: true" |
    | 10-spec/10-context/problem-and-goals.md                | the frontmatter line "generated: true" added before its closing "---"             | C001-REQ-781                       | lost ID: the change holds it only in the text moved into that file |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/requirements.md | the frontmatter line "generated: true" added before its closing "---"        | C001-REQ-101                       | Statement and Pattern texts taken away, the ID still referenced elsewhere |
```

```gherkin
Scenario Outline: C006-TS-128 — template override that changes no ID and no requirement text accepted
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose scaffold defines "C001-REQ-101", references "C001-CAP-01" without defining it, and holds no "C001-REQ-909" and no "C001-CAP-09", and whose "10-spec/spec.md" holds the one line "CSV export context for C001-REQ-101." in its Context section
  And the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md", a copy of the shipped template with <edit>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" <result>
  Examples:
    | edit                                                                            | result                                                     | form                                        |
    | its title line replaced by "# House title for C001-REQ-101"                     | holds the line "# House title for C001-REQ-101"            | ID that the change defines, in the title    |
    | the frontmatter line "house_ref: C001-REQ-101" added before its closing "---"   | holds the line "house_ref: C001-REQ-101"                   | ID that the change defines, in a key        |
    | its title line replaced by "# House title for C001-CAP-01"                      | holds the line "# House title for C001-CAP-01"             | ID that the change only references          |
    | its title line replaced by # House title for `C001-REQ-909`                     | holds the line # House title for `C001-REQ-909`            | new ID inside backticks                     |
    | its title line replaced by # House title for "C001-REQ-909"                     | holds the line # House title for "C001-REQ-909"            | new ID inside double quotes                 |
    | the frontmatter line house_ref: "C001-REQ-909" added before its closing "---"   | holds the line house_ref: "C001-REQ-909"                   | new ID inside double quotes, in a key       |
    | the line "House body text for C001-REQ-909." added at its end                   | holds no "C001-REQ-909"                                    | new ID in the body, which is not written    |
    | its frontmatter line that begins with "id:" replaced by "id: C001-REQ-909"      | holds the line "id: C001-REQ-909"                          | new ID in a frontmatter id that defines nothing |
    | its frontmatter line that begins with "id:" replaced by "id: C001-CAP-09"       | holds the line "id: C001-CAP-09"                           | new capability ID in the frontmatter id of a file other than stories.md |
    | the frontmatter line "generated: true" added before its closing "---"           | holds the lines "generated: true" and "CSV export context for C001-REQ-101." | moved text taken out of the reading, its only ID held elsewhere too |
```

```gherkin
Scenario: C006-TS-129 — upgrade after a refusal, with the new ID removed from the override
  Given the lite change 001 of C006-TS-127, with the override of its first row, for which "sdd change profile 001 full" was refused with "ERR-CLI-016"
  And the title line of that override is then replaced by "# House title"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" holds the line "# House title"
  And "change.md" gives the change the profile "full"
```

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C006-REQ-101 | TS-101, TS-103 (row "true") | TS-101, TS-103 (wrapper rows: one form alone, nested forms, mixed case; line rows: asterisk bullet, indented bullet, name in another letter case, line after a level-4 subheading) | TS-101, TS-103 (runs of one character, spaces inside a wrapper, spaces between nested wrappers that need a trim between removals); TS-102, TS-104 (the empty, one-character and empty-wrapper rows; a false line before a true line; plus bullet; two spaces after the dash) | TS-102 (ERR-CLI-009 naming the task, nothing moved), TS-104 (no LINT-TASK-005 finding): values other than true and lines that do not count | n/a | n/a | TS-102, TS-104 (stray and unpaired marker rows, which the sdd CLI 0.1.1 counts as marked: E-01; the marked line only inside a fenced code block) |
| C006-REQ-102 | TS-105 (row "true"), TS-119 (row "true") | TS-105, TS-119 (rows True and TRUE: the other YAML 1.2 forms of the boolean true); TS-107, TS-119 (the LINT-TASK-005 reader) | TS-106, TS-107 (rows of the string "true", of tRUE and of no value) | TS-106 | n/a | n/a | TS-106, TS-107 (rows "true" quoted, yes and tRUE: strings that a reader could take for true) |
| C006-REQ-103 | TS-108 (row 1: two report fields written at the end) | TS-108 (rows 2, 3: one and two report-field lines at the end at approval); TS-109 (rows 1, 2: one and four report-field lines appended by hand) | TS-108 (rows 4, 5: a final line feed, where the requirement does not apply); TS-109 (row 5: the last section is no task section) | TS-109 (rows 3, 4: a kept line at the end changes the hash) | n/a | TS-108 (row 3: a repeated report replaces the fields that the section holds and leaves the hash unchanged) | TS-109 (row 4: a kept line after a trailing report field is not removed with it) |
| C006-REQ-104 | TS-110 (row asterisk bullet) | TS-110 (rows without bold and indented) | TS-110 (rows lower-case name, colon after the bold, two spaces; the exact-form control rows) | TS-111 (the phase reported stale) | n/a | n/a | TS-110 (indented row: a line in a near-report form cannot hide a content change) |
| C006-REQ-105 | TS-112 | TS-113 | TS-114 | TS-112, TS-113 | n/a | n/a | TS-112, TS-113 (row with a full ID: the ID path reaches the same refusal) |
| C006-REQ-106 | TS-115 (row 1) | TS-115 (row 2), TS-116 | TS-115 (row 3: two keys on one line); TS-116 (row 2: the key in the frontmatter); TS-125 (a key in the moved text, which is no template text, stays) | n/a: the version is compiled into the sdd CLI at build time (C005-REQ-106); no run-time input can be missing or malformed | n/a | n/a | n/a: the override is P-01's own template, and the version takes no user input |
| C006-REQ-107 | TS-117 | n/a: one sentence in one source file; the copies in the generated packages are target-generator behaviour of CHG-002, which C006-REQ-107 does not state (critic CR-17) | TS-117 (the fatigue-guard sentence "Count rounds per phase" stays) | n/a: static text in the source plugin; a missing or old sentence fails TS-117 | n/a | n/a | n/a: static text, no input reaches it |
| C006-REQ-108 | TS-120 (row 2) | TS-120 (the other thirteen templates, the three of the capability folder among them); TS-121 (rows 1 to 13: files without an override beside an override of another file; rows 14 to 27: no override at all, each of the fourteen files) | TS-120 (row 15: a link that stays inside the override folder, the override is used); TS-122 (rows of the other profile's folder and of the change's own capability folder name) | TS-122 (row of a folder at the override path: the shipped template is used) | n/a | n/a | TS-122 (row of a link that leaves the override folder: the shipped template is used) |
| C006-REQ-109 | TS-124 (row 1), TS-125 (row 1) | TS-123 (rows of dod.md and plan.md, and of the shipped template); TS-125 (row 3: the shipped template); TS-126 (several parts of one lite file) | TS-123 (rows of a quoted, empty, missing and non-string status, of a comment and of two status lines); TS-124 (rows 8 to 11: which line is the title, which status line is replaced; rows 12, 13: an override with CRLF line endings, or with a byte order mark); TS-125 (row 2: a lite file with CRLF line endings; each row: headings of level 1 and level 3, which stay unchanged) | TS-124 (rows 2 to 7: a part that the template does not have is left out, exit code 0) | n/a | n/a | TS-123 (row 1: an override cannot set the status approved), TS-124 (row 1: the body of an override is not written) |
| C006-REQ-110 | TS-127 (row 1: a new ID, ERR-CLI-016 naming it, files as before) | TS-127 (new IDs: rows of a frontmatter key, a defining frontmatter id, another change's ID, two new IDs; row 12: a lost ID; row 13: the Statement and Pattern texts of an ID) | TS-127 (rows of a short form and of an ID that the change holds only inside backticks, inside double quotes, in a fenced code block or in a file with the key generated set to true); TS-128 (IDs that the change holds already, that are not written, or that are written where the lint reads no ID; a file taken out of the reading whose IDs the change holds elsewhere) | TS-127 (each row: the refusal, with the lines of the lite files and of a file already at a path that the upgrade writes kept) | n/a | TS-129 (a second run after the refusal, with the override corrected, upgrades the change) | TS-127 (the frontmatter id rows: an override cannot define an ID in the change unnoticed; rows 12 and 13: it cannot hide moved IDs or requirement texts) |

- **authorization:** neither the sdd CLI nor the conductor has roles or permissions in this version: one maintainer,
  P-01, works on a local repository (constitution glossary, P-01).
- **concurrency/idempotency (bare `n/a`):** the sdd CLI runs one process per call (C001-CON-12); the requirements in
  these rows read a value, compute a hash, refuse a lookup, state static text or, for C006-REQ-106, C006-REQ-108 and
  C006-REQ-109, write each file of a change once, and write no shared state twice: a second `sdd change profile <NNN>
  full` finds the change already full and reads no template (survey § Revision D-001, Answer 1, step 3).

## NFRs

**Inherited, unchanged.** The NFR defaults of `../../_constitution/constitution.md` apply with their thresholds; among
them, the skill size limit bounds the wording of C006-REQ-107, and the network default (0 connections from the CLI)
holds for the code changes of C006-REQ-101 (G-1) and C006-REQ-108 (G-6). C001-NFR-502 (line and branch coverage of the
CLI source, checked by `npm run check`) applies to both. `npm run check` passing, the first half of G-5, is the global
DoD item DOD-G-02, not an NFR of this change. None of these needs a different threshold here.

**Added.** One NFR, for the second half of G-5: the tracked bundle rebuilt from `src/` for both code changes. G-6 adds
none.

### C006-NFR-001 — Tracked bundle rebuilt from the source
- **Category:** Maintainability / testability
- **Statement:** WHEN `npm run build` runs on the final implementation commit of CHG-006, THE build SHALL write a `plugins/architect/scripts/sdd.mjs` that differs from the file committed at that commit by no more than the threshold.
- **Metric:** bytes in which the file that `npm run build` writes differs from the committed `plugins/architect/scripts/sdd.mjs`, read from the exit code of `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` (exit code 0: no differing byte)
- **Threshold:** 0 differing bytes (exit code 0)
- **Method:** command check with a recorded result: in a clean checkout of the final implementation commit (the commit that the last task before the archive task reports), after `npm ci`, run `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`, and record both outputs
- **Environment:** REF-WIN (Windows 11), Node 20 or later
- **Rationale:** ideation §4.1 G-5 (the check named there, for the G-1 and G-6 changes) and §9 row 2 (C005-RISK-002 pattern). `npm run check` builds the bundle but does not compare it with the committed file (E-44); tests that spawn the sdd CLI run the bundle (E-44, E-57; for the upgrade E-138, E-146), while the lint tests run `src/` in process (E-60). The bundle holds `liteMarked` and both of its uses (E-64), which C006-REQ-101 changes, and the call of the upgrade without the override folder (E-148), which C006-REQ-108 changes. One build of the final implementation commit checks both. Installed users receive both changes only through the bundle of the next release (Q-release-01).
- **DoD:** C006-DOD-004

## Domain notes

The terms this change touches, each with the place that defines it; this section defines none.

| Term | Defined in | Use in CHG-006 |
|---|---|---|
| Archive task; archive-task marker | `../../_constitution/glossary.md` | which values mark a task: C006-REQ-101 (lite line and value; the line form it states is wider than the glossary "Field line", which stays the form `sdd task set` writes, C005-REQ-127), C006-REQ-102 (full key); the two readers: the archive preconditions (C005-REQ-112, C005-REQ-113) and LINT-TASK-005 (C005-REQ-115) |
| Wrapper | C006-REQ-101, Statement | the only new term; used in that requirement only (Context, Living home) |
| Report fields; report-field line | glossary, "Report fields"; the line form: C006-REQ-104 | report-field lines that end a lite `plan.md` with no final line terminator: C006-REQ-103 |
| Approval hash | glossary (C001-IF-13 §2); lite `20-plan/plan.md`: C005-IF-005 | step 2a of C005-IF-005 as C006-REQ-103 amends it (Interfaces); per-ID content hashes unchanged (C005-IF-005 §3) |
| Interview round; round numbering | glossary, "Interview round"; numbering: C005-IF-004 item 4 | the wording of the interview-protocol skill: C006-REQ-107 |
| Template override | glossary (E-137), unchanged | which template the upgrade uses: C006-REQ-108; which parts of it: C006-REQ-109; an override that changes the IDs or the requirement texts of the change: C006-REQ-110; `{{VERSION}}` in it: C006-REQ-106 |

**Glossary delta.** `sdd archive` adds glossary terms only from `10-spec/40-domain/glossary-delta.md`, with no profile
check, so that file reaches `../../_constitution/glossary.md` for this lite change too (C001-REQ-919; E-51;
`src/archive/plan.ts:382-397`); a `### Glossary delta` subsection of this `spec.md` would not be merged (E-51). The
delta, `40-domain/glossary-delta.md`, redefines the entry "Archive-task marker" so that it names C006-REQ-101 and
C006-REQ-102 for the marker values in place of C005-IF-002, which keeps the glossary in step with the rule in force
after the archive (Q-livingif-01; Context, Living home). No other glossary entry points to C005-IF-002 for the values or
to step 2a of C005-IF-005: "Archive task" cites C005-IF-002 for recognition by the marker, and "Field line" cites
C005-IF-005 §2 for the bounds of a task section, both unchanged (Interfaces). "Wrapper" stays out of the glossary:
C006-REQ-101 defines it and is its only use. G-6 adds and redefines no term: "Template override" names no subcommand,
so it covers the upgrade as it stands (E-137).

## Interfaces

Deltas to the interface contracts of the archived CHG-005 spec (`../../_archive/005-0-1-1-fixes/10-spec/spec.md`,
Interfaces). What this section does not state keeps its CHG-005 contract, and the archived spec is not edited (ideation
§4.2 item 5). `sdd archive` carries requirements into `_living/` and no interface text (E-46, E-47, E-49), so each
amended rule is a requirement of this spec (Q-livingif-01); this section points to those requirements and restates
none. No interface file and no new interface ID: no new contract exists, and a lite change has no `50-interfaces/`
folder. Components: Architecture notes.

### Interface registry

| Interface | Kind | Delta in CHG-006 | Provider | Consumers | Realizes |
|---|---|---|---|---|---|
| C005-IF-001 | CLI contract | none; rule L4 stated by C006-REQ-105 | C005-COMP-004 (change lookup), C005-COMP-006 (lint selection) | P-01, the conductor and the auditor (agents), P-02 | C006-REQ-105 |
| C005-IF-002 | Markdown conventions (task entry) | lite "Not marked" clause replaced by C006-REQ-101; full row stated, unchanged, by C006-REQ-102 | C005-COMP-002 (the planner writes the marker) | C005-COMP-007 (archive preconditions), C005-COMP-006 (LINT-TASK-005) | C006-REQ-101, C006-REQ-102 |
| C005-IF-003 | Template key and text contracts | none; §2 stated for `change new` and `change profile <NNN> full` by C006-REQ-106 (Q-version-01); what the code does with an override at the upgrade: C006-REQ-108, C006-REQ-109, C006-REQ-110 (D-001) | C005-COMP-005 (template resolution, rendering); for the override folder at the upgrade C005-COMP-004 or C005-COMP-005 (Touched components) | P-01 (the upgrade), P-02, C005-COMP-006 | C006-REQ-106, C006-REQ-108, C006-REQ-109, C006-REQ-110 |
| C005-IF-004 | Markdown conventions (questions log) | none to the contract; the provider's skill text takes the words of item 4 (C006-REQ-107) | C005-COMP-001, with C005-COMP-002 | P-01, the critic, C005-COMP-006 (lint) | C006-REQ-107 |
| C005-IF-005 | Conventions (approval hash) | §2 step 2a amended by C006-REQ-103; "Report-field line" and "Kept" stated, unchanged, by C006-REQ-104 | C005-COMP-009 | P-01, the conductor and the auditor, C005-COMP-007 (archive precondition 1) | C006-REQ-103, C006-REQ-104 |

### Delta to C005-IF-002 — Archive-task marker

- **Lite row, "Not marked" cell.** The clause "a value other than `true` (compared trimmed, without emphasis or
  backticks, in any letter case)" (E-08) gives way to C006-REQ-101, which decides when a lite task section carries the
  marker.
- **Full row.** Unchanged; C006-REQ-102 states it.
- **Item 3** (any other value is no marker, and the task then blocks its own archive; E-09): unchanged. It applies to
  every value that C006-REQ-101 or C006-REQ-102 leaves unmarked.
- **Items 1, 2, 4, 5 and 6, the Name paragraph and the two examples:** unchanged. By item 6 the lite field stays inside
  the approval hash of `20-plan`, in every form that C006-REQ-101 accepts.

### Delta to C005-IF-003 — Template overrides at the upgrade

- **Contract:** unchanged (Q-version-01). §2, "for shipped templates and `.sdd/_templates/` overrides alike" (E-133),
  covers `change new` and `change profile <NNN> full`. At commit `148613d` the code meets it for an override at
  `change new` only (E-108, E-110, E-111, E-112; D-001); with C006-REQ-108 it meets it at the upgrade too.
- **Reach of §2 at the upgrade:** the templates of C006-REQ-108, and of each the parts of C006-REQ-109; an override that
  changes the IDs or the requirement texts of the change is refused (C006-REQ-110). The rest of a template reaches no
  file there, and neither does a full template that the upgrade does not read (ideation §4.2 item 7).
- **§2, one point of substitution:** unchanged; the renderer supplies `VERSION` to every caller (E-28, E-116).
- **§2, the rules for `template show`, the Placeholders table and packaging; §1 and §3 to §6:** unchanged.

### Delta to C005-IF-004 — Pre-phase round in the questions log

- **Contract:** unchanged. Item 4, "Rounds are numbered from 1 per log file" (E-39), is the wording that the
  interview-protocol skill of the provider C005-COMP-002 takes by C006-REQ-107, in place of "per phase" (E-38, E-66).
- **Fatigue guard:** the sentence "Count rounds per phase" is a different rule and stays (E-42; ideation §4.2 item 3).

### Delta to C005-IF-005 — Approval hash of a lite plan

- **§2 step 2a.** The words "each line with its line terminator" (E-13) give way to C006-REQ-103 for report-field lines
  that end a `plan.md` with no final line terminator. The code already gives that result (E-10, E-11, E-15), and
  `src/gate/hash.ts` does not change (Q-hashlf-01).
- **§2 "Task section", "Report-field line" and "Kept":** unchanged; C006-REQ-104 states the kept lines (E-34).
- **§1, §3, §4 and §5:** unchanged. No stored approval hash changes (E-20 … E-23).

### Error catalogue

Codes that the requirements of this change name, or that their acceptance runs through. CHG-006 adds no code and
changes no condition, Message, Fix or exit code (ideation §5; C006-REQ-105 and C006-REQ-110, Rationale), so
`src/cli/errors.ts` and its comparison test stay as they are. CLI errors exit with code 2, ERR-CLI-016 with code 3
(E-125), and print `<code>: <message>. Fix: <fix>` (C001-IF-01). Message and Fix are those of the catalogue in force:
CHG-001 `errors.md`, the CHG-005 Error and rule catalogue, and `src/cli/errors.ts:17,24,31`.

| Code | Condition (unchanged) and its use in CHG-006 | Message | Fix | Spec |
|---|---|---|---|---|
| ERR-CLI-002 | A subcommand names a change number that no folder carries where the rules of C005-IF-001 search it, or that more than one folder carries at the step that decides (rule L4). CHG-006 states and tests the rule-L4 case, in the change lookup and in the lint's own selection of the change (E-25, E-26) | Change `<NNN>` not found | Check `sdd status` | C006-REQ-105; C005-IF-001; C001-IF-01 |
| ERR-CLI-009 | `sdd archive <NNN>` with an unmet precondition of C005-IF-001, among them a task without the archive-task marker that is neither `done` nor `dropped`. Whether a task carries the marker: C006-REQ-101 (lite), C006-REQ-102 (full) | Cannot archive `<NNN>`: `<list>` | Finish/drop tasks, close defects, approve G3 | C006-REQ-101, C006-REQ-102; C005-REQ-112, C005-REQ-113 |
| ERR-CLI-016 | Internal error (exit 3); the upgrade uses it when its comparison of the change before and after finds a difference (E-121, E-122). CHG-006 states and tests the difference that a template override makes by changing the IDs or the requirement texts of the change; what `<detail>` then names and what stays in place: C006-REQ-110 | Internal error: `<detail>` | Re-run with `SDD_DEBUG=1` and report | C006-REQ-110; C001-IF-01 |

| Code | Severity | Condition (unchanged) and its use in CHG-006 | Message | Fix | Spec |
|---|---|---|---|---|---|
| LINT-TASK-005 | error | More than one task of a change carries the archive-task marker, task files and lite task sections alike (C005-IF-002). Whether a task carries the marker: C006-REQ-101 (lite), C006-REQ-102 (full) | `<n>` tasks carry the archive-task marker: `<T-IDs>`; a change has at most one archive task | Keep the marker only on the task that runs `sdd archive` for this change | C006-REQ-101, C006-REQ-102; C005-REQ-115 |

## Architecture notes

### Context and scope

CHG-006 adds no component, interface, dependency or CLI surface (ideation §5). It changes the sdd CLI source in two
places: `liteMarked` (C006-REQ-101), and the supply of the override folder to the upgrade, in `changeProfile` or in
`upgradeToFull` (C006-REQ-108; the plan decides which, ideation §8). It rebuilds the tracked bundle from that source
(C006-NFR-001), changes one sentence of the interview-protocol skill (C006-REQ-107) and adds tests. C006-REQ-102 to
C006-REQ-105, C006-REQ-109 and C006-REQ-110 state the behaviour of code that stays as it is. C006-REQ-106 does so for
the renderer, which an override reaches at the upgrade only with C006-REQ-108. Actors, system boundary and
trust boundaries: as in the CHG-005 Architecture notes (`../../_archive/005-0-1-1-fixes/10-spec/spec.md`, Context and
scope); the upgrade becomes one more reader of `.sdd/_templates/`, beside `change new`, `template show` and
`template list` (E-112, E-114). No release: installed users receive the new rule, the overrides at the upgrade and the
new sentence with the next release (Q-release-01).

### Touched components

The living specs hold no component catalogue (`../../_living/CAP-architecture.md` is inventory only). This section
therefore cites the latest catalogue, C005-COMP-001 … C005-COMP-013 (`../../_archive/005-0-1-1-fixes/10-spec/spec.md`,
Component catalogue), and defines no entry of its own. Name, Interfaces, Depends on and Owned data stay as those entries
give them; the table gives only the CHG-006 part of each responsibility. Status `modified`: CHG-006 edits files of the
component; `existing`: its code stays, and a requirement of this change states its behaviour; `modified (candidate)`:
the component holds one of the two functions that can supply the override folder to the upgrade (C006-REQ-108). The
plan decides which of the two is edited (ideation §8); the files that the upgrade writes are the same either way
(survey § Revision D-001, Answer 1). A candidate component with no edited function is then `existing`.

| Component | Status | CHG-006 part | Realizes | Evidence |
|---|---|---|---|---|
| C005-COMP-006 — Parser, lint and trace engine (`src/model/`, `src/lint/`) | modified | `liteMarked()` applies C006-REQ-101, and so decides the lite marker for both readers; the module header and the doc comment follow the rule. `fullMarked()`, the lint's task reader `tasks()`, LINT-TASK-005, the lint's own change selection (rule L4) and the change graph, which gives the IDs and the Statement and Pattern texts that the upgrade compares, keep their code | C006-REQ-101, C006-REQ-102, C006-REQ-105, C006-REQ-110 | E-01 (`src/model/archive-task.ts:18` › `liteMarked()`, layer: grep); E-02 (`src/model/archive-task.ts:13` › `fullMarked()`, layer: grep); E-04 (`src/lint/spec.ts:325` › `tasks()`, lite branch; full branch `src/lint/spec.ts:316`, layer: serena); E-05 (`src/lint/rules/task-005.ts:17` › `task005.check()`, layer: grep); E-26 (`src/lint/engine.ts:125` › `lintWorkspace()`, layer: grep); E-65 (`src/model/archive-task.ts:1`, module header, layer: grep); E-123 (`src/model/graph.ts:90` › `FRONTMATTER_DEFINED`, layer: grep); E-124 (`src/model/graph.ts:227` › `parseFile()`, layer: grep) |
| C005-COMP-007 — Tracking and archive module | existing | the archive preconditions keep their code and take the marker from `liteMarked()` and `fullMarked()`: a marked task is skipped, any other task that is neither `done` nor `dropped` blocks the archive | C006-REQ-101, C006-REQ-102 | E-03 (`src/archive/plan.ts:106` › `preconditionTasks()`, layer: serena); E-07 (`src/archive/plan.ts:116` › `preconditionTasks()`, layer: serena); E-06 (`src/archive/plan.ts:127` › `archiveBlockers()`, layer: grep) |
| C005-COMP-004 — CLI front-end | modified (candidate) | the change lookup keeps rule L4; `changeProfile()`, the only caller of the upgrade, passes it no override folder at `148613d` and is one of the two candidates to supply it | C006-REQ-105, C006-REQ-108 | E-25 (`src/cli/commands.ts:235` › `lookupChange()`, layer: grep); E-108 (`src/cli/commands.ts:428` › `changeProfile()`, layer: serena) |
| C005-COMP-005 — Workspace and registry module | modified (candidate) | the renderer keeps supplying `VERSION` to every caller; `upgradeToFull()`, which can take an override folder and has none at `148613d`, is the other candidate to supply it. The one template read of the upgrade, in `planUpgrade()`, then uses overrides. Which templates it reads, the parts it takes, the comparison and the restore of the files, and the template resolution with its confinement keep their code | C006-REQ-106, C006-REQ-108, C006-REQ-109, C006-REQ-110 | E-28 (`src/workspace/templates.ts:156` › `renderTemplate()`, layer: serena); E-29 (`src/workspace/change.ts:82` › `createChange()`, layer: grep); E-30 (`src/workspace/upgrade.ts:120` › `planUpgrade()`, layer: grep); E-109 (`src/workspace/upgrade.ts:175` › `upgradeToFull()`, layer: serena); E-110 (`src/workspace/upgrade.ts:120` › `planUpgrade()`, layer: serena); E-111 (`src/workspace/templates.ts:59` › `profileFolders()`, layer: grep); E-115 (`src/workspace/templates.ts:142` › `resolveTemplate()`, layer: serena); E-118 (`src/workspace/upgrade.ts:42` › `SPEC_MAP`, layer: grep); E-119 (`src/workspace/upgrade.ts:65` › `frontmatterOf()`, layer: grep); E-121 (`src/workspace/upgrade.ts:185` › `upgradeToFull()`, layer: grep); E-122 (`src/workspace/upgrade.ts:167` › `snapshot()`, layer: grep) |
| C005-COMP-009 — Gate engine | existing | the lite plan normalisation keeps its code (Q-hashlf-01) | C006-REQ-103, C006-REQ-104 | E-10 (`src/gate/hash.ts:45` › `dropReportFields()`, layer: grep); E-11 (`src/gate/hash.ts:57` › `normalizeLitePlan()`, layer: grep); E-12 (`src/gate/hash.ts:77` › `phaseHash()`, layer: grep); E-34 (`src/gate/hash.ts:42` › `REPORT_FIELDS`, layer: grep) |
| C005-COMP-002 — Skills library | modified | the round-numbering sentence of the interview-protocol skill takes the words of C005-IF-004 item 4 | C006-REQ-107 | E-38, E-66 (`plugins/architect/skills/interview-protocol/SKILL.md:89` › `5. Log every round`, layer: grep) |
| C005-COMP-011 — Build and check tooling | modified | holds the new tests (test locations: survey § Finding 1 to § Finding 4 and § Revision D-001, Answer 4; at most a marker-value parameter in the archive fixture, ideation §5) and rebuilds the tracked bundle `plugins/architect/scripts/sdd.mjs` from `src/` for both code changes | C006-NFR-001 | E-44 (`scripts/test.mjs:34`, layer: grep); E-57 (`tests/integration/cap09/archive-fixture.ts:111` › `archiveWorkspace()`, layer: grep); E-64 (`plugins/architect/scripts/sdd.mjs:7754` › `liteMarked()`, layer: grep); E-138 (`tests/integration/cap01/TS-125.test.ts:73`, layer: grep); E-148 (`plugins/architect/scripts/sdd.mjs:14193`, layer: grep) |

Not touched: the conductor (C005-COMP-001), which follows the skill text; the shipped templates (C005-COMP-008), since
the tests of C006-REQ-106 use a `.sdd/_templates/` override (Q-version-01) and C006-REQ-108 to C006-REQ-110 change no
template text; the generated packages in `dist/`, which take the skill sentence at the next `npm run generate` (E-67).

### Runtime flows

| Flow | Steps | Realizes |
|---|---|---|
| F1 | `sdd archive`, with or without `--dry-run`, plans the archive: the archive preconditions ask `liteMarked()` about the `Archive task` value of each lite task section, or `fullMarked()` about each task file, skip the marked task and list every other task that is neither `done` nor `dropped` in ERR-CLI-009. `sdd lint`, alone or as the lint step of `sdd gate show`, sets each task's marker through the same two functions, and LINT-TASK-005 reports two or more marked tasks | C006-REQ-101, C006-REQ-102; C006-TS-101, C006-TS-102, C006-TS-103, C006-TS-104 (C006-AC-101.1); C006-TS-105, C006-TS-106, C006-TS-107, C006-TS-119 (C006-AC-102.1) |
| F2 | `sdd change profile <NNN> full` on a lite change. Before the first write, the workspace module takes the template of each file that needs one, the override or the shipped one (C006-REQ-108), renders it (C006-REQ-106) and puts its parts ahead of the moved text (C006-REQ-109). It writes the files and compares the IDs and the Statement and Pattern texts of the change before and after. On a difference it restores the files with the lines they had, and the command fails with ERR-CLI-016; an override that changes those IDs or texts makes such a difference (C006-REQ-110) | C006-REQ-106, C006-REQ-108, C006-REQ-109, C006-REQ-110; C006-TS-116 (C006-AC-106.1); C006-TS-120, C006-TS-121, C006-TS-122 (C006-AC-108.1); C006-TS-123, C006-TS-124, C006-TS-125, C006-TS-126 (C006-AC-109.1); C006-TS-127, C006-TS-128, C006-TS-129 (C006-AC-110.1) |

F1 and F2 are the only runtime behaviours this change alters. F2 is drawn because no earlier architecture draws the
upgrade, and where a template is read, which parts of it are kept and what a difference does span three components. The
other requirements run through code paths that stay as they are and that the CHG-005 Architecture notes draw:
C006-REQ-103 and C006-REQ-104 in its flow F7 (lite task report after G3), C006-REQ-105 in the lookup at the start of its
flows F1 and F2 (rule L4 refuses before either branch), C006-REQ-106 at `change new` in its flow F4 (rendering with
`VERSION`), C006-REQ-107 in its flow F6 (the conductor follows the skill).

#### F1 — Archive-task marker read by both readers

```mermaid
sequenceDiagram
  %% Flow F1 — realizes C006-TS-101, C006-TS-102, C006-TS-103, C006-TS-104, C006-TS-105, C006-TS-106, C006-TS-107, C006-TS-119 (C006-REQ-101, C006-REQ-102)
  actor P01 as P-01, the conductor or an implementer
  participant C005_COMP_004 as CLI front-end
  participant C005_COMP_007 as Tracking and archive module
  participant C005_COMP_006 as Parser, lint and trace engine
  alt sdd archive, with or without the dry-run option
    Note over C005_COMP_004,C005_COMP_006: C006-TS-101, C006-TS-102 (lite), C006-TS-105, C006-TS-106 (full)
    P01->>C005_COMP_004: sdd archive NNN
    C005_COMP_004->>C005_COMP_007: plan the archive
    C005_COMP_007->>C005_COMP_006: liteMarked(value) per lite task section, fullMarked(frontmatter) per task file
    C005_COMP_006-->>C005_COMP_007: marked or not marked
    C005_COMP_007->>C005_COMP_007: skip the marked task, keep each other task neither done nor dropped as a blocker
    alt one or more blockers
      C005_COMP_007-->>C005_COMP_004: ERR-CLI-009 listing every blocker
      C005_COMP_004-->>P01: exit 2, nothing written
    else no blocker
      C005_COMP_004-->>P01: archived, or the dry-run plan, exit 0
    end
  else sdd lint, alone or as the lint step of sdd gate show
    Note over C005_COMP_004,C005_COMP_006: C006-TS-103, C006-TS-104 (lite), C006-TS-107, C006-TS-119 (full)
    P01->>C005_COMP_004: sdd lint NNN
    C005_COMP_004->>C005_COMP_006: lint the change
    C005_COMP_006->>C005_COMP_006: tasks() sets archiveTask through liteMarked or fullMarked
    C005_COMP_006-->>C005_COMP_004: LINT-TASK-005 when two or more tasks are marked
    C005_COMP_004-->>P01: findings, exit 0 or 1
  end
```

#### F2 — Templates of the upgrade to full

```mermaid
sequenceDiagram
  %% Flow F2 — realizes C006-TS-116, C006-TS-120, C006-TS-121, C006-TS-122, C006-TS-123, C006-TS-124, C006-TS-125, C006-TS-126, C006-TS-127, C006-TS-128, C006-TS-129 (C006-REQ-106, C006-REQ-108, C006-REQ-109, C006-REQ-110)
  actor P01 as P-01
  participant C005_COMP_004 as CLI front-end
  participant C005_COMP_005 as Workspace and registry module
  participant C005_COMP_008 as Templates
  participant C005_COMP_006 as Parser, lint and trace engine
  P01->>C005_COMP_004: sdd change profile NNN full, on a lite change
  C005_COMP_004->>C005_COMP_005: upgrade the change
  Note over C005_COMP_004,C005_COMP_005: one of the two supplies the override folder of the workspace (plan)
  C005_COMP_005->>C005_COMP_006: graph of the change before
  C005_COMP_006-->>C005_COMP_005: IDs, Statement and Pattern texts
  loop each file that needs a template, before the first write
    Note over C005_COMP_005,C005_COMP_008: C006-TS-120, C006-TS-121, C006-TS-122
    alt the override is a file that lies, with links resolved, inside its profile folder
      C005_COMP_005->>C005_COMP_005: read the override, _templates/full/PATH
    else no such override
      C005_COMP_005->>C005_COMP_008: read the shipped full/PATH
    end
    Note over C005_COMP_005: C006-TS-116, C006-TS-123, C006-TS-124, C006-TS-125, C006-TS-126
    C005_COMP_005->>C005_COMP_005: render, keep frontmatter with the lite status and the title line, add the moved text
  end
  C005_COMP_005->>C005_COMP_005: write the files, remove the lite files, set the profile
  C005_COMP_005->>C005_COMP_006: graph of the change after
  C005_COMP_006-->>C005_COMP_005: IDs, Statement and Pattern texts
  Note over C005_COMP_005,C005_COMP_006: C006-TS-127, C006-TS-128, C006-TS-129
  alt same as before
    C005_COMP_005-->>C005_COMP_004: the files written
    C005_COMP_004-->>P01: upgraded to full, exit 0
  else a difference, such as an override that changes the IDs or the requirement texts
    C005_COMP_005->>C005_COMP_005: delete the new files, restore the others
    C005_COMP_005-->>C005_COMP_004: ERR-CLI-016 naming the difference
    C005_COMP_004-->>P01: exit 3, the same files with the same lines as before the command
  end
```

### Data and deployment

- **Data.** No entity changes its store or its form. The lite `Archive task` value is written by the planner
  (C005-REQ-114) or by hand and read by C005-COMP-006; which values mark a task changes (C006-REQ-101). The field stays
  inside the approval hash of `20-plan` (C005-IF-002 item 6). No approval hash changes (E-20 … E-23). The template
  overrides under `.sdd/_templates/full/` are the repository's own files; the upgrade now reads those of C006-REQ-108
  and writes none. A change that is full already is not written again (survey § Revision D-001, Answer 1, step 3).
- **Deployment.** Unchanged (CHG-005 Deployment view). The rule and the overrides at the upgrade reach the plugin bundle
  when it is rebuilt (C006-NFR-001), and the Copilot byte copy (C002-CON-12) and `architect-sdd` with the next release
  build (C002-CON-16; Q-release-01).

### Cross-cutting concerns

- **Fail safe.** A value that the sdd CLI 0.1.1 counts as marked and C006-REQ-101 does not, such as `tr*ue`, makes its
  task block its own archive (C005-IF-002 item 3). A value that 0.1.1 leaves unmarked and C006-REQ-101 marks, such as
  `_true_`, lets the archive skip its task and counts for LINT-TASK-005. No test row and no workspace plan holds a value
  of either kind (E-62, E-63).
- **Overrides at the upgrade.** Resolution and confinement are those of `change new` and `template show`, unchanged
  (C002-REQ-513, C002-REQ-514; E-115), and so is the fallback to the shipped template (C006-REQ-108; C002-IF-007;
  E-126). Beyond the refusal of C006-REQ-110 nothing checks the content of an override (ideation §4.2 item 6): the parts
  of C006-REQ-109 limit what reaches a file, the comparison refuses an override that changes the IDs or the requirement
  texts of the change, and the next lint reports an ID without a definition or with more than one (TR-12, TR-13; E-127,
  E-128). A repository without overrides gets the files of today (assumption D-001 of ideation §10, which C001-TS-125
  and the acceptance of C006-REQ-108 confirm).
- **Determinism.** `liteMarked()` stays a pure function of the field value, and the lint rules stay pure over the
  parsed graph (C001-CON-13).
- **Error handling.** No new code, no changed text (Error catalogue). Every template is read before the first file is
  written, and the restore on a difference stays (E-121). The refusal of C006-REQ-110 is reported as ERR-CLI-016,
  "Internal error", although its cause is a file of the repository (OQ-3, Context, Open questions; ideation §9 row 6).
- **Observability, configuration, network.** Unchanged: no trace event, option or environment variable is added, and
  the sdd CLI still opens no network connection (constitution network default; NFRs, Inherited).

### Constraints

No new constraint ID: the one rule this change adds to the build, the rebuilt bundle, is C006-NFR-001. The constraints
that bind the implementation:

- **Bundle rebuilt from `src/`** (C006-NFR-001; the C005-RISK-002 pattern, ideation §9 row 2). `npm run check` builds
  the bundle but does not compare it with the committed file (E-44). The archive tests run the bundle and the lint tests
  run `src/` in process (E-57, E-60), so the archive rows see C006-REQ-101 only after `npm run build`, and installed
  users receive only the committed bundle (E-64). The tests of the upgrade run the bundle too (E-138, E-146), so they
  see C006-REQ-108 only after `npm run build` (E-148).
- **Upgrade code limited to two functions** (ideation §5): for C006-REQ-108 only `changeProfile()` in
  `src/cli/commands.ts` and `upgradeToFull()` in `src/workspace/upgrade.ts` may change. The template resolution, its
  confinement, the renderer and the key values of the upgrade stay (ideation §4.2 item 6, §8; E-115, E-116, E-117), and
  so do the comparison and the restore, which keep C001-REQ-119 (ideation §8; E-121, E-122).
- **One bundled file, one version** (C002-CON-12, C002-CON-16): the plugin bundle, the Copilot byte copy and
  `architect-sdd` come from one source at one version.
- **No new CLI surface or error code** (ideation §5): the Error catalogue stays as it is.
- **`src/gate/hash.ts` unchanged** (Q-hashlf-01; ideation §4.2 item 2), and with it every stored approval hash.
- **Pure lint rules** (C001-CON-13).
- **Shared text without a mapping change** (C005-CON-07): the skill sentence adds no construct, so the generated
  packages take it as it is (E-67).
- **Test fixtures** (ideation §5): at most a marker-value parameter in the archive fixture.

### As-is to to-be delta

| Item | As-is (`3f72832`) | To-be | Components |
|---|---|---|---|
| Lite marker value (G-1; G-3 gap b) | `liteMarked` removes every `*` and every backtick anywhere in the value, keeps `_`, trims and lower-cases (E-01); both readers follow it (E-03, E-04) | `liteMarked` applies C006-REQ-101; both readers keep their code and follow it | C005-COMP-006, C005-COMP-007 |
| Full marker value (G-3 gap b) | `fullMarked` accepts only the YAML boolean `true` (E-02) | unchanged; C006-REQ-102 states it | C005-COMP-006, C005-COMP-007 |
| Comments of the marker module | the module header (lines 1-4) and the doc comment of `liteMarked` (line 16) restate the replaced clause of C005-IF-002 (E-65) | they state the rule of C006-REQ-101 | C005-COMP-006 |
| Tracked bundle (G-5) | holds the 0.1.1 `liteMarked` at line 7754 and its uses at lines 7971 and 11609 (E-64); at `148613d`, `upgradeToFull` at line 11284 and its call without the override folder at line 14193 (E-148) | rebuilt from `src/` and committed with each of the two code changes (C006-NFR-001) | C005-COMP-011 |
| Lite plan hash at the end of a file (G-2; G-3 gap e) | trailing report-field lines go with the line feed before them (E-10, E-11); only the four exact prefixes are removed (E-34); no test of either (E-35) | code unchanged (Q-hashlf-01); C006-REQ-103 and C006-REQ-104 state the result, and their tests pin it | C005-COMP-009, C005-COMP-011 |
| Lookup rule L4 (G-3 gap a) | ERR-CLI-002 in the change lookup and in the lint's own selection, untested (E-25, E-26, E-27) | code unchanged; C006-REQ-105 and its tests | C005-COMP-004, C005-COMP-006, C005-COMP-011 |
| `{{VERSION}}` (G-3 gap c) | supplied by the renderer to every caller, untested beyond the lite `change new` (E-28, E-45); at `148613d`, no override reaches the renderer at the upgrade (E-108, E-110, E-111) | renderer unchanged; C006-REQ-106, tested through a `.sdd/_templates/` override (Q-version-01), which reaches the renderer at the upgrade with C006-REQ-108 (next row) | C005-COMP-005, C005-COMP-011 |
| Template overrides at the upgrade (G-6; D-001) | at `148613d`: `changeProfile` calls `upgradeToFull` with one argument (E-108), so the one template read of the upgrade looks in the shipped folder only (E-109, E-110, E-111), while `createChange` passes the `.sdd` folder (E-112); the parts taken from a template: E-119 | the override folder of the workspace, supplied by `changeProfile` or by `upgradeToFull` (plan), reaches that read: C006-REQ-108; `resolveTemplate` and `renderTemplate` unchanged; the parts taken unchanged, stated by C006-REQ-109 | C005-COMP-004 or C005-COMP-005, C005-COMP-011 |
| Override that changes IDs or requirement texts at the upgrade (G-6; OQ-3) | at `148613d`: the comparison and the restore exist (E-121, E-122), no override reaches them (E-111), and no test reaches the refusal (E-145) | code unchanged; C006-REQ-110 and its tests | C005-COMP-005, C005-COMP-006, C005-COMP-011 |
| Pre-phase log of a full change at G2 (G-3 gap d) | no test row (E-32) | one added row in the test of C005-TS-111, which verifies C005-REQ-126 | C005-COMP-011 |
| Round numbering (G-4) | "numbered from 1 per phase" (E-66) | "per log file", the words of C005-IF-004 item 4 (C006-REQ-107); the generated packages follow at `npm run generate` (E-67) | C005-COMP-002 |
