---
id: "C006-SPEC-EVID"
artifact: spec/evidence
change: "CHG-006"
phase: 10-spec
status: draft
---
# CHG-006 — Spec evidence (current state at HEAD)

Scope: step 2 of `10-spec` (capabilities and stories); evidence for Context and for the MODIFIED statements of
step 3. Commit: `3f72832` (HEAD). The ideation survey (`00-ideation/evidence/baseline-survey.md`, E-01 … E-45) was
taken at `403a71e`; this file continues at E-46.

Layers: ripwire absent (`ripwire --version` exit 127, command not found), so every entry carries
`ripwire failed: exit 127`. Serena (layer 2) answered `find_referencing_symbols` for `liteMarked` at HEAD (the two
callers of E-03 and E-04, unchanged). Grep, glob and Read answered for Markdown, test files and text claims (layer 4,
matches read to confirm). LSP and ast-grep not used (Serena answered; no syntactic-shape question). Read-only git
gave the drift check. No test was run, no source file edited.

## Drift of E-01 … E-45 since `403a71e`

`git log 403a71e..HEAD --stat` lists three commits, all under `.sdd/` only: `b897028` (CHG-006 G1 approval),
`96e3621` (CHG-007 G1 approval), `3f72832` (CHG-004 change.md, 2 lines). `git diff --stat 403a71e HEAD` over `src`,
`tests`, `plugins`, `scripts`, `docs`, `package.json` and `evals` prints nothing, and `git status --short` over
`src`, `tests`, `plugins`, `scripts`, `docs`, `evals` and `dist` prints nothing (working tree clean there). The
working tree has uncommitted `.sdd/` edits only (CHG-003, CHG-004, CHG-006 `change.md` and `trace.json`,
`SDD.md`, `registry.json`).

**No evidence entry E-01 … E-45 has drifted.** Every file the entries name is byte-identical at HEAD; the survey's
lines for E-03, E-04 and E-07 were one line early already at `403a71e` (see "Corrections to the baseline survey"
below). Two corrections to the survey's counts, not to its entries (both are facts of `403a71e` too):

| Where | Survey says | Found at HEAD | Effect |
|---|---|---|---|
| Finding 4 table, row "5 release builds"; E-41 | the five `dist/architect-<version>/` copies hold the sentence at line 89 | builds 0.0.1 and 0.0.2 hold it at line 82; 0.0.3, 0.1.0, 0.1.1 at line 89 (E-67) | none: historical builds, not regenerated |
| Finding 4 table, row `evals/results/transcripts/*.json` | 212 files embed the skill text | 217 files hold the exact sentence (grep count over `evals/`, E-67); `evals/` unchanged since `403a71e` | none: stored history, not edited |

## Corrections to the baseline survey (2026-11-23, critic finding CR-14)

The three marker-caller entries of the approved survey name the line before the call. The survey stays as approved;
this file carries the correct lines, and the spec cites these. Checked at HEAD `3f72832` by grep of
`liteMarked|fullMarked` over `src/` (layer grep, ripwire failed: exit 127; Serena is not re-run for this note, the
two callers it returned are the same files); the source files are byte-identical to `403a71e`
(drift check above), so the survey's lines were one early when written, not moved since.

| Survey entry | Survey span | Correct line at HEAD | The call on that line |
|---|---|---|---|
| E-03 | `src/archive/plan.ts:105` | `src/archive/plan.ts:106` | `marked: liteMarked(field(ARCHIVE_TASK_FIELD))` in `preconditionTasks()`, lite branch |
| E-07 | `src/archive/plan.ts:115` | `src/archive/plan.ts:116` | `marked: fullMarked(t)` in `preconditionTasks()`, task files |
| E-04 (lite call) | `src/lint/spec.ts:324` | `src/lint/spec.ts:325` | `archiveTask: liteMarked(n.fields.find(…)?.value)` in `tasks()`, lite |
| E-04 (full call, named in its claim and in E-07) | `src/lint/spec.ts:315` | `src/lint/spec.ts:316` | `archiveTask: fullMarked(fm)` in `tasks()`, full |

The import of both functions is at `src/archive/plan.ts:8` and `src/lint/spec.ts:4`; the definitions are
`src/model/archive-task.ts:12` (`fullMarked`) and `src/model/archive-task.ts:17` (`liteMarked`). The survey's claims
(which function, which caller, which reader) are right; only the line numbers differ. In this file, the test-row table
below cited `src/lint/spec.ts:324` once; it now reads 325 (the `plan.ts:106` row was already right). E-46 … E-70 name
none of these calls.

## Test rows that reach `liteMarked` (item b)

`liteMarked` has no direct test: no file under `tests/` imports `src/model/archive-task.ts` (E-56). Every row below
reaches it through the CLI. The "reached by" column says which build decides the row: a test that spawns the bundle
(`runBundled`) sees `src/` only after `npm run build` (E-44); a test that runs in process reads `src/` directly.

| Test row | Marker value written | Reached by | Outcome today | Under the G-1 rule |
|---|---|---|---|---|
| `tests/integration/chg005/C005-TS-139.test.ts:8` (lite, third task todo and marked, others done) | `true` (`archive-fixture.ts:111`) | `sdd archive`, bundle (`archive-cases.ts:22`), `src/archive/plan.ts:106` | marked; archive exits 0 | unchanged |
| `tests/integration/chg005/C005-TS-140.test.ts:6` (lite, four status rows, no marker field) | field absent | `sdd archive`, bundle; `liteMarked(undefined)` | unmarked; `done` and `dropped` archive, `todo` and `blocked` give ERR-CLI-009 | unchanged |
| `tests/integration/chg005/C005-TS-144.test.ts:44` section 3 (lite, two marked tasks) | `true` | `lint`, in process (`lint-fixture.ts:7,64`), `src/lint/spec.ts:325` | marked; LINT-TASK-005 names it | unchanged |
| `tests/integration/chg005/C005-TS-144.test.ts:44` section 5 | `` `**TRUE**` `` (backticks around bold) | the same | marked; LINT-TASK-005 names it | unchanged only if the rule removes nested pairs: this row pins nesting and letter case |
| `tests/integration/chg005/C005-TS-144.test.ts:44` section 4 | field absent | the same | unmarked | unchanged |

Marker text that reaches no reader of the value (hash tests and fixtures; they never call `liteMarked`, whose only
two callers are E-03 and E-04): `tests/integration/chg005/C005-TS-168.test.ts:40` (`true` → `false`, hash only),
`tests/integration/chg005/C005-TS-177.test.ts:11` (`true`, placement of a report line, hash only),
`tests/integration/chg005/lite-fixture.ts:50` (`true`, fixture text). The full-profile rows (`C005-TS-134`,
`C005-TS-136`, `C005-TS-137`, `C005-TS-145`, the LINT-TASK-005 fixture folders) call
`fullMarked` and are not touched by G-1.

**No existing test row flips under the G-1 rule.** The marker values in `tests/` are `true`, `` `**TRUE**` ``,
`false` and an absent field (E-62). None has a stray `*` or backtick, none uses `_`, none has a wrapper that is
unpaired. Every new G-1 row (underscore forms, mixed pairs, spaces inside a wrapper, stray markers, non-`true` values)
is an addition.

## Evidence entries

### Item (a): how `sdd archive` carries a spec into `_living/`

- **E-46** `src/archive/plan.ts:134` › `sources()` — the spec text the archive reads is `requirements.md` and `acceptance.md` of each `CAP-<n>-<slug>` folder under `10-spec/20-capabilities/` (full profile, lines 135-140) or the single `10-spec/spec.md` (lite, lines 141-144); no other file or folder of the spec is read here, so `10-spec/50-interfaces/` (full) and the `## Interfaces` section of `spec.md` (lite) are never a merge source
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-47** `src/archive/plan.ts:78` › `requirements()` — only a level-3 heading that matches `REQ_HEADING` (line 41, `C<nnn>-REQ-<n> — <title>`) starts a merged entry; a `### C005-IF-002 — …` heading and the interface registry table rows are not matched, so no interface text enters `_living/`
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-48** `src/archive/plan.ts:258` › `citedBy()` — a MODIFIED, REMOVED or RENAMED requirement acts on a living entry only through the IDs in its `- **Delta:**` line that contain `-REQ-` (line 258); a requirement with no valid Delta (line 288) or a MODIFIED one that cites no living requirement (line 292) is a blocker, ERR-CLI-009; the old entry is replaced whole by the new requirement (lines 313-319), whose body and acceptance blocks (lines 80-85) come across as written
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-49** `src/archive/living.ts:9` › `newLivingFile()` — a new living file has two sections, `## Requirements` and `## History`; `ensureSections()` (line 48) adds only those two to an existing file; the module header (line 1) lists frontmatter, inventory sections, Requirements and History, with no Interfaces section and no interface ID type anywhere in `src/archive/` (grep of `Interfaces`, `IF`, `50-interfaces` over `src/archive/`: no match)
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-50** `src/archive/plan.ts:405` › `planArchive()` — the whole change folder moves to `.sdd/_archive/<NNN>-<slug>` (lines 405-406), so the full spec of a change, `## Interfaces` section included, stays readable in the archive, as the CHG-005 spec does today; the archived spec is history, not a living specification
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-51** `src/archive/plan.ts:383` › `planArchive()` — the glossary merge (lines 382-397) tests `existsSync` of `10-spec/40-domain/glossary-delta.md` (lines 383-384) and, when the file exists, upserts its `Domain terms` and `System names` table rows into `_constitution/glossary.md` through `upsertRow()` (line 173); there is no profile branch, so the path is read for a full and for a lite change alike; `sources()` (line 134) is the only profile-dependent read and it covers requirements and acceptance text, not the glossary; the `### Glossary delta` subsection of a lite `spec.md` is not read by this code, so a lite spec that wants its terms merged must also provide the file `10-spec/40-domain/glossary-delta.md`. The lite CHG-005 kept that file in its archived folder (`.sdd/_archive/005-0-1-1-fixes/10-spec/40-domain/glossary-delta.md`). Corrected 2026-11-23: the first version of this entry called the path "the full-profile path" and said a lite spec's glossary delta is not merged by it; that was wrong
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127; read of `src/archive/plan.ts` lines 164-196 and 382-397 plus a file search of `_archive/`; whether the CHG-005 archive run actually merged terms from that file was not checked
- **E-52** `src/workspace/upgrade.ts:49` › `SPEC_MAP` — `sdd change profile <NNN> full` maps the lite `## Interfaces` section to `10-spec/50-interfaces/README.md`; the archive code never reads that file (E-46), so an interface contract survives the upgrade as text but not into `_living/`
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-53** `.sdd/_living/CAP-gates.md:160` › `-` — the living statement of C005-REQ-121 (the only living text on the approval-hash normalisation) says "the report-field lines of every task section removed", with no line-terminator wording; its rationale at line 161 cites C005-IF-002 for the marker and no IF text is copied; C005-REQ-121 is a candidate target of a MODIFIED requirement for G-2
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-54** `.sdd/_living/CAP-0-1-1-fixes.md:689` › `-` — the rationale of C005-REQ-127 says "step 2a of C005-IF-005 removes them wherever they are in the task section"; this is the only living mention of step 2a; the statement at line 688 places a report line and does not state the terminator rule
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-55** `.sdd/_living/CAP-tracking-archive.md:277` › `-` — the living statement of C005-REQ-112 says "a task without the archive-task marker"; the living statement of C005-REQ-113 (`.sdd/_living/CAP-0-1-1-fixes.md:543`) says "each with the status in its Status field"; neither states how the marker value is compared (grep of `.sdd/_living/` for `without emphasis` and `line terminator`: no match, as E-39), so C005-REQ-112 and C005-REQ-113 are the candidate targets of a MODIFIED requirement for G-1
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127

### Item (b): tests and code around `liteMarked`

- **E-56** `tests/integration/cap09/archive-fixture.ts:27` › `-` — the only mention of the marker module in `tests/` is this comment; no file under `tests/` imports `src/model/archive-task.ts` or calls `liteMarked` or `fullMarked` (grep of `liteMarked|fullMarked|archive-task` over `tests/`); `tests/unit/model/` holds `frontmatter`, `blocks`, `ids` and `graph` tests only
  - layer: grep · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena `find_referencing_symbols` for `liteMarked` returned the two src callers only, no test file
- **E-57** `tests/integration/cap09/archive-fixture.ts:111` › `archiveWorkspace()` — a marked lite task is written as `- **Archive task:** true` through `TaskSpec.marked` (a boolean, line 20); the full key is written at line 118; `archiveCase()` (`tests/integration/chg005/archive-cases.ts:9`) forwards the tasks and runs `sdd archive` through `runBundled` (line 22), so rows built on it see the bundle, not `src/`
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-58** `tests/integration/chg005/C005-TS-139.test.ts:8` › `-` — the only archive row with a marked lite task: statuses done, done, todo-and-marked, `{ lite: true }`; asserts exit 0, the change archived, the task still `todo`; the value is `true`; other archive rows with `marked: true` are full profile (`C005-TS-134` line 9, `C005-TS-136` line 9)
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-59** `tests/integration/chg005/C005-TS-140.test.ts:6` › `-` — four lite rows (done, dropped, todo, blocked) with no marker field: the unmarked path, `liteMarked(undefined)`; `todo` and `blocked` assert ERR-CLI-009 naming the task (lines 15-17)
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-60** `tests/integration/chg005/C005-TS-144.test.ts:44` › `-` — the only lite test with a non-plain value: section 3 `true`, section 4 no field, section 5 `` `**TRUE**` `` (backticks around bold, upper case); asserts one LINT-TASK-005 finding naming the third and the fifth task (lines 12-17); the lint runs in process through `lint()` (`tests/integration/chg005/lint-fixture.ts:64`, `src/` imported at line 7), so a `src/` change is seen without `npm run build`
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-61** `tests/integration/chg005/C005-TS-168.test.ts:40` › `-` — the row changes the Archive task field from `true` to `false` and expects a different hash; it exercises `phaseHash`, which does not call `liteMarked` (the callers are E-03 and E-04 only); the same holds for `tests/integration/chg005/C005-TS-177.test.ts:11` and the fixture line `tests/integration/chg005/lite-fixture.ts:50`
  - layer: grep (Read) · confidence: medium
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-62** `tests/integration/chg005/C005-TS-144.test.ts:44` › `-` — every marker value written anywhere under `tests/` (grep, case-insensitive, of `archive[ _-]task` over `*.ts`; and of `Archive task` and `archive_task` over the non-TypeScript files, which are three full-profile task files under `tests/lint-fixtures/LINT-TASK-005/`) is `true`, `` `**TRUE**` ``, `false` or an absent field; none has a stray `*` or backtick, none uses `_`; so no existing row flips under the G-1 rule
  - layer: grep · confidence: medium
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127; a value built by string concatenation at run time outside these grep patterns would be missed
- **E-63** `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:1071` › `-` — the only real lite plan in the workspace that carries the marker field has the value `true`; no other `.sdd/` file outside evidence and critic notes holds a field `**Archive task:**` with a value (grep), so no workspace plan changes meaning under G-1
  - layer: grep · confidence: medium
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127; the other matches are prose in specs and plans (the contract examples), read to confirm
- **E-64** `plugins/architect/scripts/sdd.mjs:7754` › `liteMarked()` — the tracked bundle holds the function at line 7754 and its two uses at lines 7971 (lint) and 11609 (archive); a G-1 change to `src/model/archive-task.ts` is visible to the bundled tests only after `npm run build`, and the same three lines are what G-5 compares
  - layer: grep · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127; bundle line numbers are those of the committed file and move with the rebuild
- **E-65** `src/model/archive-task.ts:1` › `-` — the module header (lines 1-4) restates C005-IF-002 in the words "compared trimmed, without emphasis or backticks, in any letter case"; the doc comment of `liteMarked` is at line 16; both are comments, no code reads them, and a G-1 rewrite of the function will need the header to follow the new rule
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127

### Item (c): the "per phase" sentence and its copies

- **E-66** `plugins/architect/skills/interview-protocol/SKILL.md:89` › `-` — the exact line is `- Rounds are numbered from 1 per phase; the date is today's date.`; it is the last item of the round-format list and precedes the pre-phase item (lines 90-99, which ends "Rounds after the phase starts continue the numbering, without that line"); a grep of the repository for `numbered from 1` and `Rounds are numbered`, leaving out `evals/results`, `dist/architect-*`, `.sdd/_archive` and `.sdd/00*`, returns this one line; the contract words are "per log file" (E-39)
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-67** `dist/copilot/skills/interview-protocol/SKILL.md:89` › `-` — generated and untracked copies of the sentence: `dist/copilot/agents/sdd-conductor.agent.md:315`, `dist/opencode/.opencode/skills/interview-protocol/SKILL.md:89`, `dist/opencode/.opencode/agents/sdd-conductor.md:316`, and the five release builds `dist/architect-0.0.1` and `0.0.2` (line 82), `0.0.3`, `0.1.0`, `0.1.1` (line 89); 217 files under `evals/results/transcripts/` hold the exact sentence (grep count); `git status --short -- dist evals` is empty and `dist/` is untracked as at E-41; a `*.test.ts` file asserts none of them
  - layer: grep · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-68** `plugins/architect/skills/interview-protocol/SKILL.md:89` › `-` — two installed copies outside the repository hold the sentence at line 89: `C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/skills/interview-protocol/SKILL.md` (the survey's E-43) and `C:/Sandbox/architect-releases/0.1.1/skills/interview-protocol/SKILL.md` (not in the survey); neither is under git; they change only with a new release build
  - layer: grep · confidence: medium
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127; outside the repository, so the span names the source line
- **E-69** `tests/integration/cap01/wiring.test.ts:158` › `-` — the only tests that read the skill text compare generated bodies with the source variant (lines 158-171) or pin other lines or phrases (`tests/integration/cap01/constructs.test.ts:341` lines 138 and 145; `tests/integration/cap06/structure-checks.test.ts:216`; `tests/integration/cap11/TS-1126.test.ts:25`); a grep of `tests/*.ts` for `per log file` and `numbered from 1` finds nothing, so no test asserts or contradicts the sentence, and a same-line word change moves no pinned line
  - layer: grep (Read) · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-70** `docs/release-0.1.1-evidence.md:388` › `-` — the tracked record of Finding 4: "the skill numbers pre-phase rounds "per phase", the contract "per log file"; same meaning"; it describes the wording and is not a copy of the sentence, so it is history and stays; the other "per phase" hits in `plugins/` are `plugins/architect/skills/interview-protocol/SKILL.md:121` (fatigue guard, E-42, non-goal) and `plugins/architect/skills/sdd-conventions/SKILL.md:39` ("one file per phase" for a lite change, unrelated)
  - layer: grep · confidence: high
  - commit: 3f72832 · pattern: none
  - disclosures: ripwire failed: exit 127
