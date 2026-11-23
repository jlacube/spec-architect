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
parts of Finding 3 in the order of ideation §4.1 G-3. "E-nn" is an evidence entry of
`../00-ideation/evidence/baseline-survey.md` (E-01 … E-45, commit `403a71e`). C005-IF-001 … C005-IF-005 are the
interface contracts of the archived CHG-005 spec (`../../_archive/005-0-1-1-fixes/10-spec/spec.md`, Interfaces); the
living specs do not hold them (E-39).

### C006-CAP-01 — 0.1.1 interface follow-ups
The only capability of this lite change: the four follow-ups of the 0.1.1 interface review (Q-scope-01, "All four").
Problem: ideation §2. Goals G-1 … G-5: ideation §4.1. Non-goals: ideation §4.2. Scope boundary: ideation §5. Design
direction: ideation §8. Risks and assumptions: ideation §9 and §10. The changes ship with the next planned release
(CHG-003 or CHG-004); this change has no release of its own (Q-release-01). ID block 01: stories C006-US-101 to
C006-US-103; requirements from C006-REQ-101; scenarios from C006-TS-101.

**Story cut.** One story per contract area: each story closes the findings that touch one group of CHG-005 contracts.
Three stories keep the change within the lite threshold of `../../_constitution/constitution.md` § Profile thresholds.

| Story | Goals | Findings | Contracts; living requirements touched |
|---|---|---|---|
| C006-US-101 | G-1, G-3 (gap b), G-5 | 1; 3 (gap b) | C005-IF-002; C005-REQ-112, C005-REQ-113, C005-REQ-115 |
| C006-US-102 | G-2, G-3 (gap e) | 2; 3 (gap e) | C005-IF-005; C005-REQ-121 |
| C006-US-103 | G-3 (gaps a, c, d), G-4 | 3 (gaps a, c, d); 4 | C005-IF-001, C005-IF-003, C005-IF-004; C005-REQ-116, C005-REQ-117, C005-REQ-106, C005-REQ-126, C005-REQ-103 |

G-5 has two halves: `npm run check` passing is also the global DoD item DOD-G-02; the bundle rebuild belongs to
C006-US-101, the only story that changes `src/`.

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
as stated. This spec sets the frontmatter key `capability: "0-1-1-fixes"`, so the archive appends its requirements
to `../../_living/CAP-0-1-1-fixes.md`, beside the CHG-005 requirements they complete (Requirements, Living file).

### Personas and actors
Persona numbers keep their CHG-001 meaning
(`../../_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`); CHG-002 added the
maintainer role of P-01 (`../../_archive/002-multi-platform-targets/10-spec/10-context/stakeholders-and-personas.md`).
Only the persona named by the stories of this change is listed.

#### P-01 — Spec owner and maintainer
- **Role in CHG-006:** approves the gates and archives changes, lite changes whose archive task carries the archive-task marker included (C006-US-101). As maintainer of the sdd CLI, its tests and the skills (the maintainers of ideation §2), relies on the CHG-005 contracts as the exact description of the code and reviews the interfaces of a release against them (DOD-G-04).
- **Base:** CHG-001 P-01; maintainer role from CHG-002 P-01.

System actors, not personas: the sdd CLI, which reads the marker in `sdd archive` and LINT-TASK-005 and computes the
approval hash; the planner, which writes the marker (C005-REQ-114); the conductor, which numbers interview rounds by the
interview-protocol skill. P-02 (implementer) is not affected: the reporting commands and the hash of a reported plan
stay as they are (ideation §4.2 item 2).

### Current state
| Item | Behaviour at `403a71e` | Evidence | Contract; living requirement |
|---|---|---|---|
| Lite marker value (Finding 1; G-1) | `liteMarked` removes every `*` and every backtick anywhere in the value, then trims and lower-cases it; `_` is not removed. So `_true_` and `__true__` read as unmarked, and `tr*ue` reads as marked. Two callers: the archive preconditions and LINT-TASK-005. The full key is marked only by the boolean `true` | E-01, E-02, E-03, E-04, E-05, E-06 | C005-IF-002, lite row and item 3 (E-08, E-09), in the archive only; C005-REQ-112, C005-REQ-113 and C005-REQ-115 name the marker, not its values |
| Lite plan hash at the end of a file (Finding 2; G-2) | `normalizeLitePlan` drops the report-field lines of task sections and joins the other lines with a line feed. When those lines end a file without a final line feed, the line feed before the first of them goes too, which the contract's words keep. `sdd task set` can leave report fields as the last lines of such a file; the code then keeps the hash unchanged, the literal clause would not. No approved hash of this repository reaches this case | E-10, E-11, E-12, E-15, E-16; E-20 … E-23 | C005-IF-005 §2 step 2a (E-13, E-14), in the archive only; C005-REQ-121 |
| Lookup rule L4 (gap a) | Two active folders with one number, or two archived ones with none active, give ERR-CLI-002, in the change lookup and in the lint's own copy of it; no test | E-25, E-26, E-27 | C005-IF-001 rule L4; C005-REQ-116, C005-REQ-117 |
| Marker values other than `true` (gap b) | The archive fixture writes only the value `true`; no test uses another value, lite or full | E-36 | C005-IF-002 item 3; C005-REQ-112, C005-REQ-113 |
| `{{VERSION}}` beyond the lite `change new` (gap c) | The renderer supplies the key for every caller, but no full-profile command renders a shipped template that holds it, so only a `.sdd/_templates/` override shows the value; no test asserts it | E-28, E-29, E-30, E-31, E-45 | C005-IF-003 §2; C005-REQ-106 |
| Pre-phase log of a full change at G2 (gap d) | The lint result comes from the generic rules; the test of C005-TS-111 has the rows lite G1, lite G2 and full G1, not full G2 | E-32, E-33 | C005-REQ-126 |
| Report fields in other forms (gap e) | Only the four exact prefixes are removed, so `* **Status:**`, `- Status:` or an indented report field in a task section stays in the hash (fail safe); the only test row on another form is outside a task section | E-34, E-35 | C005-IF-005 §2, "Kept"; C005-REQ-121 |
| Round numbering in the interview-protocol skill (Finding 4; G-4) | The skill says "per phase" where the contract says "per log file": the same meaning in other words. The fatigue-guard sentence "Count rounds per phase" is a different rule (ideation §4.2 item 3). Generated copies in `dist/` follow the source at `npm run generate` | E-38, E-40, E-41, E-42, E-43 | C005-IF-004 item 4 (E-39), in the archive only; C005-REQ-103 |
| Tracked bundle (G-5) | `npm run build` writes `plugins/architect/scripts/sdd.mjs`; tests that spawn the sdd CLI run the bundle; `npm run check` does not compare it with `src/` | E-44; survey § Touched modules | none |

Living files: C005-REQ-112 in `../../_living/CAP-tracking-archive.md`, C005-REQ-121 in `../../_living/CAP-gates.md`, the
other C005 requirements of the table in `../../_living/CAP-0-1-1-fixes.md`. Which departures fail safe and which do
not: ideation §2.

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

### C006-US-103 — Remaining 0.1.1 contracts pinned by tests and matched by the skill text
- **As a** P-01 spec owner and maintainer
- **I want** tests for lookup rule L4 with more than one folder for a number, for the `{{VERSION}}` substitution beyond `change new --profile lite`, and for the lint result on a pre-phase questions log of a full change at G2, and the interview-protocol skill to number rounds per log file in the words of C005-IF-004
- **So that** a regression in these implemented behaviours fails `npm run check`, and the skill that the conductor follows says what the contract says
- **Value / outcome:** closes gaps a, c and d of Finding 3 and Finding 4 (ideation §2); goals G-3 (gaps a, c, d) and G-4
- **Priority:** Must · **Size hint:** M · **Capability:** C006-CAP-01
- **Context & notes:** Gap a: the change lookup and the lint's own lookup give ERR-CLI-002 (E-25, E-26); the only L4 test covers a number that no folder carries (E-27). Gap c: Q-version-01 chose a test through a `.sdd/_templates/` override, with the contract unchanged; no full-profile command renders a shipped template that holds the key (E-29, E-30, E-31; critic CR-10), and no test asserts its value (E-45). The cases are `change new --profile full`, `change profile full` and an override of either profile (ideation §4.1 G-3 (c); critic CR-4). Gap d: one added row (`full`, G2) in the test of C005-TS-111 (E-32; ideation §5; critic CR-6). Finding 4: one in-line wording change at `plugins/architect/skills/interview-protocol/SKILL.md:89` (E-38), checked by a text assertion; no pinned line moves, and the generated packages follow at the next `npm run generate` (survey § Finding 4; ideation §8 Skill). Test locations: survey § Finding 3 table and § Finding 4.
- **Out of scope:** the "Count rounds per phase" sentence of the fatigue guard (E-42; ideation §4.2 item 3); the stored eval transcripts and earlier `dist/` builds (ideation §4.2 item 5); a contract change for `{{VERSION}}` (Q-version-01).
- **Requirements:** C006-REQ-105, C006-REQ-106, C006-REQ-107
- **Traces to:** ideation §2, §4.1 G-3 (gaps a, c, d), G-4, §5, §8 Tests and Skill; Q-scope-01, Q-version-01; critic CR-4, CR-6, CR-10

## Requirements

Delta base: the living specs in `../../_living/` at commit `3f72832` (`evidence/spec-evidence.md`). Every requirement
is ADDED and none replaces a living entry: the two amended rules, C006-REQ-101 and C006-REQ-103, by Q-livingif-01; the
others because no living entry states their behaviour. The statements use only system names of
`../../_constitution/glossary.md`.

**Living file.** With the frontmatter key `capability: "0-1-1-fixes"`, `sdd archive` appends these requirements to
`../../_living/CAP-0-1-1-fixes.md` (`src/archive/plan.ts:143-144`; E-46). That file holds most of the living
requirements this change completes: C005-REQ-113, C005-REQ-115, C005-REQ-116, C005-REQ-117, C005-REQ-106,
C005-REQ-126, C005-REQ-103, and C005-REQ-127, whose rationale is the only living mention of step 2a (E-54). Only
C005-REQ-112 (`CAP-tracking-archive.md`) and C005-REQ-121 (`CAP-gates.md`) live elsewhere. A lite spec has one target
file (E-46), so no split by topic is possible, and a new `CAP-0-1-1-interface-follow-ups.md` would hold seven
requirements apart from the rules they complete.

**Gap d.** No requirement of its own. C005-REQ-126 already states the lint result for a change of either profile whose
`10-spec` or `20-plan` phase has not started, so a second statement would put one fact in two living entries. The
added row (`full`, G2) of the test of C005-TS-111 verifies C005-REQ-126 (ideation §5, §8 Tests).

**Goal coverage.** G-1: C006-REQ-101. G-2: C006-REQ-103. G-3: gap a C006-REQ-105; gap b C006-REQ-101 (lite) and
C006-REQ-102 (full); gap c C006-REQ-106; gap d C005-REQ-126 (above); gap e C006-REQ-104. G-4: C006-REQ-107. G-5:
C006-NFR-001 (bundle) and DOD-G-02 (`npm run check`).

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
- **Statement:** WHEN `sdd change new`, for either profile, or `sdd change profile <NNN> full` writes a file into a change folder from a template, shipped with the sdd CLI or taken from `.sdd/_templates/`, THE sdd CLI SHALL write its own version, as `sdd --version` prints it, in place of each `{{VERSION}}` key in the text it writes.
- **Rationale:** ideation §4.1 G-3 gap c (Finding 3); C005-IF-003 §2, unchanged: the renderer supplies the key for every caller (E-28). Q-version-01 ("Override test only"): the full-profile cases are shown through a `.sdd/_templates/` override, because with the shipped templates only the two `20-plan/handoff.md` files hold the key (E-31), `change new --profile full` writes only `change.md` and `ids.json` (E-29), and `change profile <NNN> full` writes only the frontmatter and the title line of each full template (E-30). No test asserts the value outside the lite `change new` (E-45). C005-REQ-106 states the install line of a hand-off that the sdd CLI writes; this requirement states the key for every file that these two subcommands write. `sdd template show` prints the template bytes unchanged (C002-REQ-513).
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

## Acceptance

Every scenario is untagged: an automated unit or integration test (`dod.md`, C006-DOD-001). Fixtures and test
locations: `evidence/spec-evidence.md` (E-56 … E-63) and `../00-ideation/evidence/baseline-survey.md` (Finding 1,
Finding 2, Finding 3 table). In the Examples of C006-TS-101 to C006-TS-104, the task heading is a level-3 heading
line `### <task ID> — <title>`, and a `lines` cell gives, each between double quotes and in file order, the whole
lines of the task section that follow that heading line (in C006-TS-101 and C006-TS-102, that follow its Status
line); spaces inside the quotes, leading ones included, are part of the line. The section ends with the file or with
the next level-3 heading.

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

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C006-REQ-101 | TS-101, TS-103 (row "true") | TS-101, TS-103 (wrapper rows: one form alone, nested forms, mixed case; line rows: asterisk bullet, indented bullet, name in another letter case, line after a level-4 subheading) | TS-101, TS-103 (runs of one character, spaces inside a wrapper, spaces between nested wrappers that need a trim between removals); TS-102, TS-104 (the empty, one-character and empty-wrapper rows; a false line before a true line; plus bullet; two spaces after the dash) | TS-102 (ERR-CLI-009 naming the task, nothing moved), TS-104 (no LINT-TASK-005 finding): values other than true and lines that do not count | n/a | n/a | TS-102, TS-104 (stray and unpaired marker rows, which the sdd CLI 0.1.1 counts as marked: E-01; the marked line only inside a fenced code block) |
| C006-REQ-102 | TS-105 (row "true"), TS-119 (row "true") | TS-105, TS-119 (rows True and TRUE: the other YAML 1.2 forms of the boolean true); TS-107, TS-119 (the LINT-TASK-005 reader) | TS-106, TS-107 (rows of the string "true", of tRUE and of no value) | TS-106 | n/a | n/a | TS-106, TS-107 (rows "true" quoted, yes and tRUE: strings that a reader could take for true) |
| C006-REQ-103 | TS-108 (row 1: two report fields written at the end) | TS-108 (rows 2, 3: one and two report-field lines at the end at approval); TS-109 (rows 1, 2: one and four report-field lines appended by hand) | TS-108 (rows 4, 5: a final line feed, where the requirement does not apply); TS-109 (row 5: the last section is no task section) | TS-109 (rows 3, 4: a kept line at the end changes the hash) | n/a | TS-108 (row 3: a repeated report replaces the fields that the section holds and leaves the hash unchanged) | TS-109 (row 4: a kept line after a trailing report field is not removed with it) |
| C006-REQ-104 | TS-110 (row asterisk bullet) | TS-110 (rows without bold and indented) | TS-110 (rows lower-case name, colon after the bold, two spaces; the exact-form control rows) | TS-111 (the phase reported stale) | n/a | n/a | TS-110 (indented row: a line in a near-report form cannot hide a content change) |
| C006-REQ-105 | TS-112 | TS-113 | TS-114 | TS-112, TS-113 | n/a | n/a | TS-112, TS-113 (row with a full ID: the ID path reaches the same refusal) |
| C006-REQ-106 | TS-115 (row 1) | TS-115 (row 2), TS-116 | TS-115 (row 3: two keys on one line); TS-116 (row 2: the key in the frontmatter) | n/a: the version is compiled into the sdd CLI at build time (C005-REQ-106); no run-time input can be missing or malformed | n/a | n/a | n/a: the override is P-01's own template, and the version takes no user input |
| C006-REQ-107 | TS-117 | n/a: one sentence in one source file; the copies in the generated packages are target-generator behaviour of CHG-002, which C006-REQ-107 does not state (critic CR-17) | TS-117 (the fatigue-guard sentence "Count rounds per phase" stays) | n/a: static text in the source plugin; a missing or old sentence fails TS-117 | n/a | n/a | n/a: static text, no input reaches it |

- **authorization:** neither the sdd CLI nor the conductor has roles or permissions in this version: one maintainer,
  P-01, works on a local repository (constitution glossary, P-01).
- **concurrency/idempotency (bare `n/a`):** the sdd CLI runs one process per call (C001-CON-12); the requirements in
  these rows read a value, compute a hash, refuse a lookup or state static text, and write no shared state twice.

## NFRs

**Inherited, unchanged.** The NFR defaults of `../../_constitution/constitution.md` apply with their thresholds; among
them, the skill size limit bounds the wording of C006-REQ-107, and the network default (0 connections from the CLI)
holds for the code change of C006-REQ-101. C001-NFR-502 (line and branch coverage of the CLI source, checked by `npm run check`) applies to that code
change. `npm run check` passing, the first half of G-5, is the global DoD item DOD-G-02, not an NFR of this change. None
of these needs a different threshold here.

**Added.** One NFR, for the second half of G-5: the tracked bundle rebuilt from `src/`.

### C006-NFR-001 — Tracked bundle rebuilt from the source
- **Category:** Maintainability / testability
- **Statement:** WHEN `npm run build` runs on the final implementation commit of CHG-006, THE build SHALL write a `plugins/architect/scripts/sdd.mjs` that differs from the file committed at that commit by no more than the threshold.
- **Metric:** bytes in which the file that `npm run build` writes differs from the committed `plugins/architect/scripts/sdd.mjs`, read from the exit code of `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` (exit code 0: no differing byte)
- **Threshold:** 0 differing bytes (exit code 0)
- **Method:** command check with a recorded result: in a clean checkout of the final implementation commit (the commit that the last task before the archive task reports), after `npm ci`, run `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`, and record both outputs
- **Environment:** REF-WIN (Windows 11), Node 20 or later
- **Rationale:** ideation §4.1 G-5 (the check named there) and §9 row 2 (C005-RISK-002 pattern). `npm run check` builds the bundle but does not compare it with the committed file (E-44); tests that spawn the sdd CLI run the bundle (E-44, E-57), while the lint tests run `src/` in process (E-60); the bundle holds `liteMarked` and both of its uses (E-64), which C006-REQ-101 changes. Installed users receive the rule only through the bundle of the next release (Q-release-01).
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

**Glossary delta.** `sdd archive` adds glossary terms only from `10-spec/40-domain/glossary-delta.md`, with no profile
check, so that file reaches `../../_constitution/glossary.md` for this lite change too (C001-REQ-919; E-51;
`src/archive/plan.ts:382-397`); a `### Glossary delta` subsection of this `spec.md` would not be merged (E-51). The
delta, `40-domain/glossary-delta.md`, redefines the entry "Archive-task marker" so that it names C006-REQ-101 and
C006-REQ-102 for the marker values in place of C005-IF-002, which keeps the glossary in step with the rule in force
after the archive (Q-livingif-01; Context, Living home). No other glossary entry points to C005-IF-002 for the values or
to step 2a of C005-IF-005: "Archive task" cites C005-IF-002 for recognition by the marker, and "Field line" cites
C005-IF-005 §2 for the bounds of a task section, both unchanged (Interfaces). "Wrapper" stays out of the glossary:
C006-REQ-101 defines it and is its only use.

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
| C005-IF-003 | Template key and text contracts | none; §2 stated for `change new` and `change profile <NNN> full` by C006-REQ-106 (Q-version-01) | C005-COMP-005 (rendering) | P-02, C005-COMP-006 | C006-REQ-106 |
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
changes no condition, Message, Fix or exit code (ideation §5; C006-REQ-105, Rationale), so `src/cli/errors.ts` and its
comparison test stay as they are. CLI errors exit with code 2 and print `<code>: <message>. Fix: <fix>` (C001-IF-01).
Message and Fix are those of the catalogue in force: CHG-001 `errors.md`, the CHG-005 Error and rule catalogue, and
`src/cli/errors.ts:17,24`.

| Code | Condition (unchanged) and its use in CHG-006 | Message | Fix | Spec |
|---|---|---|---|---|
| ERR-CLI-002 | A subcommand names a change number that no folder carries where the rules of C005-IF-001 search it, or that more than one folder carries at the step that decides (rule L4). CHG-006 states and tests the rule-L4 case, in the change lookup and in the lint's own selection of the change (E-25, E-26) | Change `<NNN>` not found | Check `sdd status` | C006-REQ-105; C005-IF-001; C001-IF-01 |
| ERR-CLI-009 | `sdd archive <NNN>` with an unmet precondition of C005-IF-001, among them a task without the archive-task marker that is neither `done` nor `dropped`. Whether a task carries the marker: C006-REQ-101 (lite), C006-REQ-102 (full) | Cannot archive `<NNN>`: `<list>` | Finish/drop tasks, close defects, approve G3 | C006-REQ-101, C006-REQ-102; C005-REQ-112, C005-REQ-113 |

| Code | Severity | Condition (unchanged) and its use in CHG-006 | Message | Fix | Spec |
|---|---|---|---|---|---|
| LINT-TASK-005 | error | More than one task of a change carries the archive-task marker, task files and lite task sections alike (C005-IF-002). Whether a task carries the marker: C006-REQ-101 (lite), C006-REQ-102 (full) | `<n>` tasks carry the archive-task marker: `<T-IDs>`; a change has at most one archive task | Keep the marker only on the task that runs `sdd archive` for this change | C006-REQ-101, C006-REQ-102; C005-REQ-115 |

## Architecture notes

### Context and scope

CHG-006 adds no component, interface, dependency or CLI surface (ideation §5). It changes one function of the sdd CLI
source, `liteMarked` (C006-REQ-101), rebuilds the tracked bundle from that source (C006-NFR-001), changes one sentence
of the interview-protocol skill (C006-REQ-107) and adds tests. C006-REQ-102 to C006-REQ-106 state the behaviour of code
that stays as it is. Actors, system boundary and trust boundaries: as in the CHG-005 Architecture notes
(`../../_archive/005-0-1-1-fixes/10-spec/spec.md`, Context and scope). No release: installed users receive the new rule
and the new sentence with the next release (Q-release-01).

### Touched components

The living specs hold no component catalogue (`../../_living/CAP-architecture.md` is inventory only). This section
therefore cites the latest catalogue, C005-COMP-001 … C005-COMP-013 (`../../_archive/005-0-1-1-fixes/10-spec/spec.md`,
Component catalogue), and defines no entry of its own. Name, Interfaces, Depends on and Owned data stay as those entries
give them; the table gives only the CHG-006 part of each responsibility. Status `modified`: CHG-006 edits files of the
component; `existing`: its code stays, and a requirement of this change states its behaviour.

| Component | Status | CHG-006 part | Realizes | Evidence |
|---|---|---|---|---|
| C005-COMP-006 — Parser, lint and trace engine (`src/model/`, `src/lint/`) | modified | `liteMarked()` applies C006-REQ-101, and so decides the lite marker for both readers; the module header and the doc comment follow the rule. `fullMarked()`, the lint's task reader `tasks()`, LINT-TASK-005 and the lint's own change selection (rule L4) keep their code | C006-REQ-101, C006-REQ-102, C006-REQ-105 | E-01 (`src/model/archive-task.ts:18` › `liteMarked()`, layer: grep); E-02 (`src/model/archive-task.ts:13` › `fullMarked()`, layer: grep); E-04 (`src/lint/spec.ts:325` › `tasks()`, lite branch; full branch `src/lint/spec.ts:316`, layer: serena); E-05 (`src/lint/rules/task-005.ts:17` › `task005.check()`, layer: grep); E-26 (`src/lint/engine.ts:125` › `lintWorkspace()`, layer: grep); E-65 (`src/model/archive-task.ts:1`, module header, layer: grep) |
| C005-COMP-007 — Tracking and archive module | existing | the archive preconditions keep their code and take the marker from `liteMarked()` and `fullMarked()`: a marked task is skipped, any other task that is neither `done` nor `dropped` blocks the archive | C006-REQ-101, C006-REQ-102 | E-03 (`src/archive/plan.ts:106` › `preconditionTasks()`, layer: serena); E-07 (`src/archive/plan.ts:116` › `preconditionTasks()`, layer: serena); E-06 (`src/archive/plan.ts:127` › `archiveBlockers()`, layer: grep) |
| C005-COMP-004 — CLI front-end | existing | the change lookup keeps rule L4 | C006-REQ-105 | E-25 (`src/cli/commands.ts:235` › `lookupChange()`, layer: grep) |
| C005-COMP-005 — Workspace and registry module | existing | the renderer keeps supplying `VERSION` to every caller | C006-REQ-106 | E-28 (`src/workspace/templates.ts:156` › `renderTemplate()`, layer: serena); E-29 (`src/workspace/change.ts:82` › `createChange()`, layer: grep); E-30 (`src/workspace/upgrade.ts:120` › `planUpgrade()`, layer: grep) |
| C005-COMP-009 — Gate engine | existing | the lite plan normalisation keeps its code (Q-hashlf-01) | C006-REQ-103, C006-REQ-104 | E-10 (`src/gate/hash.ts:45` › `dropReportFields()`, layer: grep); E-11 (`src/gate/hash.ts:57` › `normalizeLitePlan()`, layer: grep); E-12 (`src/gate/hash.ts:77` › `phaseHash()`, layer: grep); E-34 (`src/gate/hash.ts:42` › `REPORT_FIELDS`, layer: grep) |
| C005-COMP-002 — Skills library | modified | the round-numbering sentence of the interview-protocol skill takes the words of C005-IF-004 item 4 | C006-REQ-107 | E-38, E-66 (`plugins/architect/skills/interview-protocol/SKILL.md:89` › `5. Log every round`, layer: grep) |
| C005-COMP-011 — Build and check tooling | modified | holds the new tests (test locations: survey § Finding 1 to § Finding 4; at most a marker-value parameter in the archive fixture, ideation §5) and rebuilds the tracked bundle `plugins/architect/scripts/sdd.mjs` from `src/` | C006-NFR-001 | E-44 (`scripts/test.mjs:34`, layer: grep); E-57 (`tests/integration/cap09/archive-fixture.ts:111` › `archiveWorkspace()`, layer: grep); E-64 (`plugins/architect/scripts/sdd.mjs:7754` › `liteMarked()`, layer: grep) |

Not touched: the conductor (C005-COMP-001), which follows the skill text; the shipped templates (C005-COMP-008), since
the tests of C006-REQ-106 use a `.sdd/_templates/` override (Q-version-01); the generated packages in `dist/`, which
take the skill sentence at the next `npm run generate` (E-67).

### Runtime flows

| Flow | Steps | Realizes |
|---|---|---|
| F1 | `sdd archive`, with or without `--dry-run`, plans the archive: the archive preconditions ask `liteMarked()` about the `Archive task` value of each lite task section, or `fullMarked()` about each task file, skip the marked task and list every other task that is neither `done` nor `dropped` in ERR-CLI-009. `sdd lint`, alone or as the lint step of `sdd gate show`, sets each task's marker through the same two functions, and LINT-TASK-005 reports two or more marked tasks | C006-REQ-101, C006-REQ-102; C006-TS-101, C006-TS-102, C006-TS-103, C006-TS-104 (C006-AC-101.1); C006-TS-105, C006-TS-106, C006-TS-107, C006-TS-119 (C006-AC-102.1) |

F1 is the only runtime behaviour this change alters. The other requirements run through code paths that stay as they
are and that the CHG-005 Architecture notes draw: C006-REQ-103 and C006-REQ-104 in its flow F7 (lite task report after
G3), C006-REQ-105 in the lookup at the start of its flows F1 and F2 (rule L4 refuses before either branch),
C006-REQ-106 in its flow F4 (rendering with `VERSION`), C006-REQ-107 in its flow F6 (the conductor follows the skill).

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

### Data and deployment

- **Data.** No entity changes its store or its form. The lite `Archive task` value is written by the planner
  (C005-REQ-114) or by hand and read by C005-COMP-006; which values mark a task changes (C006-REQ-101). The field stays
  inside the approval hash of `20-plan` (C005-IF-002 item 6). No approval hash changes (E-20 … E-23).
- **Deployment.** Unchanged (CHG-005 Deployment view). The rule reaches the plugin bundle when it is rebuilt
  (C006-NFR-001), and the Copilot byte copy (C002-CON-12) and `architect-sdd` with the next release build (C002-CON-16;
  Q-release-01).

### Cross-cutting concerns

- **Fail safe.** A value that the sdd CLI 0.1.1 counts as marked and C006-REQ-101 does not, such as `tr*ue`, makes its
  task block its own archive (C005-IF-002 item 3). A value that 0.1.1 leaves unmarked and C006-REQ-101 marks, such as
  `_true_`, lets the archive skip its task and counts for LINT-TASK-005. No test row and no workspace plan holds a value
  of either kind (E-62, E-63).
- **Determinism.** `liteMarked()` stays a pure function of the field value, and the lint rules stay pure over the
  parsed graph (C001-CON-13).
- **Error handling.** No new code, no changed text (Error catalogue).
- **Observability, configuration, network.** Unchanged: no trace event, option or environment variable is added, and
  the sdd CLI still opens no network connection (constitution network default; NFRs, Inherited).

### Constraints

No new constraint ID: the one rule this change adds to the build, the rebuilt bundle, is C006-NFR-001. The constraints
that bind the implementation:

- **Bundle rebuilt from `src/`** (C006-NFR-001; the C005-RISK-002 pattern, ideation §9 row 2). `npm run check` builds
  the bundle but does not compare it with the committed file (E-44). The archive tests run the bundle and the lint tests
  run `src/` in process (E-57, E-60), so the archive rows see C006-REQ-101 only after `npm run build`, and installed
  users receive only the committed bundle (E-64).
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
| Tracked bundle (G-5) | holds the 0.1.1 `liteMarked` at line 7754 and its uses at lines 7971 and 11609 (E-64) | rebuilt from `src/` and committed with the code change (C006-NFR-001) | C005-COMP-011 |
| Lite plan hash at the end of a file (G-2; G-3 gap e) | trailing report-field lines go with the line feed before them (E-10, E-11); only the four exact prefixes are removed (E-34); no test of either (E-35) | code unchanged (Q-hashlf-01); C006-REQ-103 and C006-REQ-104 state the result, and their tests pin it | C005-COMP-009, C005-COMP-011 |
| Lookup rule L4 (G-3 gap a) | ERR-CLI-002 in the change lookup and in the lint's own selection, untested (E-25, E-26, E-27) | code unchanged; C006-REQ-105 and its tests | C005-COMP-004, C005-COMP-006, C005-COMP-011 |
| `{{VERSION}}` (G-3 gap c) | supplied by the renderer to every caller, untested beyond the lite `change new` (E-28, E-45) | code unchanged; C006-REQ-106, tested through a `.sdd/_templates/` override (Q-version-01) | C005-COMP-005, C005-COMP-011 |
| Pre-phase log of a full change at G2 (G-3 gap d) | no test row (E-32) | one added row in the test of C005-TS-111, which verifies C005-REQ-126 | C005-COMP-011 |
| Round numbering (G-4) | "numbered from 1 per phase" (E-66) | "per log file", the words of C005-IF-004 item 4 (C006-REQ-107); the generated packages follow at `npm run generate` (E-67) | C005-COMP-002 |
