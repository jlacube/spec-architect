---
artifact: critic-report
change: CHG-006
phase: 10-spec
reviewed_ids: all
---
# Critic report — CHG-006 10-spec

Step 7 review of the lite spec (`10-spec/spec.md`, `10-spec/dod.md`, `10-spec/40-domain/glossary-delta.md`). I checked it
against the approved ideation (`00-ideation/ideation.md` v0.3.0, its `questions-log.md`, `critic-report.md` and
`evidence/baseline-survey.md`), the 10-spec `questions-log.md` (Q-livingif-01), `evidence/spec-evidence.md` (E-46 … E-70),
the CHG-005 contracts C005-IF-001 … C005-IF-005 and requirements in the archive, the living specs and the glossary. I read
repository code only to confirm or refute claims (`src/model/archive-task.ts`, `src/model/blocks.ts`,
`src/model/frontmatter.ts`, `src/gate/hash.ts`, `src/archive/plan.ts`, `src/lint/spec.ts`, `src/lint/engine.ts`,
`src/lint/rules/task-005.ts`, `src/cli/commands.ts`, `src/tracking/task.ts`, `src/workspace/templates.ts`,
`src/workspace/upgrade.ts`). `sdd lint 006 --phase 10-spec --json`: 0 errors, 0 warnings, 0 info. `sdd trace 006`:
TR-01 … TR-05 at 100%; 3 open items, all the ideation §10 markers, which the spec places (Q-hashlf-01 confirmed by
C006-TS-108; the emphasis-forms assumption set aside in C006-US-101; the stray-reading assumption under fail safe).
Finding IDs continue after the ideation report's CR-11, as CHG-005 did, because the spec cites CR-1 … CR-11.

Verified without finding: every goal G-1 … G-5 and gaps a … e are covered or placed (Requirements, Goal coverage; gap d
by C006-DOD-002); Q-livingif-01 is applied as answered (all seven requirements ADDED; `capability: "0-1-1-fixes"` gives
`CAP-0-1-1-fixes.md` through `src/archive/plan.ts:143-144` and `:244`; the glossary delta is read with no profile check,
`src/archive/plan.ts:383-384`, and `upsertRow` replaces the "Archive-task marker" row by term, `:186-190`); the lite
acceptance blocks reach `_living/` with their requirement (`src/archive/plan.ts:53-70`, the coverage table stops the last
block); the REQ-101 rule gives the stated result for every row of C006-TS-101 … C006-TS-104; C006-REQ-103 matches
`normalizeLitePlan` (`src/gate/hash.ts:57-62`) for one and several trailing lines, a final line feed, a kept line after a
report field and a non-task last section, and C006-TS-109 rows 1 and 2 discriminate it from the literal "each line with
its line terminator"; C006-REQ-104 matches `REPORT_FIELDS` with `startsWith` (`src/gate/hash.ts:42,50`), including the
"no space" control row; C006-REQ-105 matches both lookups (`src/cli/commands.ts:236-240`, `src/lint/engine.ts:125-128`)
and the `defect add` exclusion (`src/cli/commands.ts:211-214`); C006-REQ-106 and C006-TS-115/116 match the override path
(`src/workspace/templates.ts:2,59`) and `frontmatterOf` (`src/workspace/upgrade.ts:65-71,120`); C006-REQ-107 matches
`plugins/architect/skills/interview-protocol/SKILL.md:89,121`; the error catalogue text matches `src/cli/errors.ts:17,24`
and `src/lint/rules/task-005.ts:10,26`; E-64 matches the bundle lines 7754, 7971 and 11609.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 2 | 4 |

## Findings

### CR-12 — C006-REQ-101 does not say which line is the `Archive task` field; read with the glossary "Field line", its "exactly when" contradicts the unchanged field reader
- **Severity:** major
- **Refs:** C006-REQ-101, C006-AC-101.1, C006-US-101
- **Evidence:** "THE sdd CLI SHALL count a task section of the change's `20-plan/plan.md` as carrying the archive-task marker exactly when the section has an `Archive task` field whose value is `true`" — `10-spec/spec.md:159`; the defined term: "that begins, at its first character, with `- **`, a field name and `:**`, such as `- **Done when:**`; it is a field line of the field it names. An indented bullet, such as the checkbox line `  - [ ] CSV header written`, is no field line (C005-REQ-127)" — `.sdd/_constitution/glossary.md:173`; the reader both callers use accepts any indentation and a `*` bullet: "const FIELD = /^\s*[-*] \*\*([^*]+?):\*\*\s?(.*)$/;" — `src/model/blocks.ts:42`; both readers take the first matching field: "const field = (name: string) => n.fields.find((f) => f.name.toLowerCase() === name.toLowerCase())?.value;" — `src/archive/plan.ts:105`, and "archiveTask: liteMarked(n.fields.find((f) => f.name.toLowerCase() === ARCHIVE_TASK_FIELD.toLowerCase())?.value)," — `src/lint/spec.ts:325`; `sdd task set` uses the glossary form instead: "const FIELD_LINE = /^- \*\*[^*]+:\*\*/;" — `src/tracking/task.ts:87`; the reader stays: "`fullMarked()`, the lint's task reader `tasks()`, LINT-TASK-005 and the lint's own change selection (rule L4) keep their code" — `10-spec/spec.md:671`; every row writes the column-1 form only: "with Status "todo" and the field line "- **Archive task:** " followed by <value>" — `10-spec/spec.md:231`. No evidence entry (E-01 … E-70) names `src/model/blocks.ts`.
- **Why it matters:** The statement fixes the value rule exactly but leaves its input open, and the code has three notions of a field line (any-indent `-` or `*` bullet for the readers, column-1 `- ` for `task set` and the glossary, exact prefixes for the hash). A tester who reads "field" with the glossary writes `* **Archive task:** true` or `  - **Archive task:** true` and expects "unmarked", but both readers mark it before and after this change. A section with two fields, `false` then `true`, "has an `Archive task` field whose value is `true`", yet both readers take the first and leave it unmarked. In `_living/` the statement is meant to "read on its own" (Context, Living home), so the gap persists after the archive, in a change whose purpose is an exact match between contract and code.
- **Suggested fix:** State the field form in C006-REQ-101 as the readers apply it, which keeps the shared reader out of scope (ideation §5): for example "… exactly when the first line of the section that begins, after any indentation, with `-` or `*`, a space and `**Archive task:**` (name in any letter case) carries a value that …", or avoid the word "field" and define the line in the statement. Add an evidence entry for `src/model/blocks.ts:42` and the first-match lookups (`src/archive/plan.ts:105`, `src/lint/spec.ts:325`), and add rows to C006-TS-101 and C006-TS-103 for `* **Archive task:** true` and an indented `  - **Archive task:** true`, plus one C006-TS-102/C006-TS-104 row for two fields (`false`, then `true`). If the spec instead wants the glossary form, that changes the shared field reader, which is outside ideation §5 and would need P-01.
- **Status:** resolved (re-review 2026-11-23; see Re-review)

### CR-13 — No acceptance row discriminates the "trim after each removal" of C006-REQ-101 from a single final trim
- **Severity:** major
- **Refs:** C006-REQ-101, C006-AC-101.1, C006-TS-101, C006-TS-103
- **Evidence:** "once the value is trimmed and its wrappers are then removed from the outside in with a trim after each removal" — `10-spec/spec.md:159`; the only space rows: "| "` true `"     | spaces just inside backticks                      |" — `10-spec/spec.md:251` and "| "** true **"   | spaces just inside two asterisks                  |" — `10-spec/spec.md:252` (the same values at `:303-304`); the claim they support: "Every paired form marked today stays marked, among them the `` `**TRUE**` `` of C005-TS-144 (E-37) and spaces inside a wrapper (ideation §8; critic CR-11)." — `10-spec/spec.md:106`; today's reading: "return typeof value === "string" && value.replace(/[*`]/g, "").trim().toLowerCase() === "true";" — `src/model/archive-task.ts:18`.
- **Why it matters:** An implementation that trims, strips pairs while it can and trims once at the end passes every row of C006-TS-101 … C006-TS-104: `` ` true ` `` becomes ` true `, stops, and the final trim gives `true`; `** true **` becomes `* true *`, then ` true `, and the same. The two rules differ only when a space stands between nested wrappers. `` ` **true** ` `` is marked today (all `*` and backticks removed, then trimmed) and under the stated rule (` **true** ` is trimmed to `**true**`, then `true`). With the final-trim-only variant it stops at ` **true** ` and is unmarked, so the task blocks its own archive. That is the regression ideation CR-11 asked to prevent. The rule element is stated, but the acceptance does not pin it, and the US-101 claim above is unverified for this case.
- **Suggested fix:** Add marked rows that need a trim between removals, such as `` ` **true** ` `` (spaces between backticks and asterisks) and `** _true_ **`, to C006-TS-101 and C006-TS-103, and name them in the boundary cell of the C006-REQ-101 coverage row.
- **Status:** resolved (re-review 2026-11-23; see Re-review)

### CR-14 — The evidence spans of the marker callers (E-03, E-04, E-07) name the line before the call, and the Architecture table and the drift check repeat them
- **Severity:** minor
- **Refs:** C006-REQ-101, C006-REQ-102, C005-COMP-006, C005-COMP-007
- **Evidence:** "**E-03** `src/archive/plan.ts:105` › `preconditionTasks()` — calls `liteMarked(field(ARCHIVE_TASK_FIELD))` for each lite task section" — `00-ideation/evidence/baseline-survey.md:230`; "**E-04** `src/lint/spec.ts:324` › `tasks()` — calls `liteMarked` on the `Archive task` field of a lite task to set `archiveTask`; the full branch at line 315 calls `fullMarked`" — `00-ideation/evidence/baseline-survey.md:234`; "**E-07** `src/archive/plan.ts:115` › `preconditionTasks()` — calls `fullMarked(t)`" — `00-ideation/evidence/baseline-survey.md:246`; cited as "E-04 (`src/lint/spec.ts:324` › `tasks()`, layer: serena)" — `10-spec/spec.md:671` and "E-03 (`src/archive/plan.ts:105` › `preconditionTasks()`, layer: serena); E-07 (`src/archive/plan.ts:115` › `preconditionTasks()`, layer: serena)" — `10-spec/spec.md:672`; "**No evidence entry E-01 … E-45 has drifted.** Every file and line the entries name is byte-identical at HEAD." — `10-spec/evidence/spec-evidence.md:29`, while its own table gives "`src/archive/plan.ts:106`" — `10-spec/evidence/spec-evidence.md:45`. The calls are at "marked: liteMarked(field(ARCHIVE_TASK_FIELD)) };" — `src/archive/plan.ts:106`, "marked: fullMarked(t) };" — `src/archive/plan.ts:116`, "archiveTask: liteMarked(" — `src/lint/spec.ts:325`, "archiveTask: fullMarked(fm)," — `src/lint/spec.ts:316`.
- **Why it matters:** The lines are byte-identical, but they never held the calls: `src/` has not changed since `403a71e`, and E-03's disclosure "Serena lines are 0-based in the raw result, converted to 1-based here" (`baseline-survey.md:233`) suggests the conversion was skipped. The DOD-G-04 reviewer and the implementer follow these spans to the two lines that C006-REQ-101 changes the meaning of. The drift check called them verified, and the evidence file now gives two different lines for the same call.
- **Suggested fix:** In the Architecture table (`spec.md:671-672`), cite `src/archive/plan.ts:106`, `src/archive/plan.ts:116`, `src/lint/spec.ts:325` and `src/lint/spec.ts:316`. Add a correction note to `evidence/spec-evidence.md` (as for E-51) that E-03, E-04 and E-07 are one line early. The approved survey stays as it is.
- **Status:** resolved (re-review 2026-11-23; see Re-review)

### CR-15 — C006-TS-112 and C006-TS-113 assert "no file … differs", which C006-REQ-105 does not state
- **Severity:** minor
- **Refs:** C006-REQ-105, C006-TS-112, C006-TS-113
- **Evidence:** "THEN THE sdd CLI SHALL refuse with error `ERR-CLI-002` and exit code 2." — `10-spec/spec.md:195`; "And no file under ".sdd/" differs from its content before the run" — `10-spec/spec.md:443` and `:462`; the precedent for the same kind of refusal: "THEN THE sdd CLI SHALL refuse with exit code 2 and write no file." — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:342` (C005-REQ-117).
- **Why it matters:** Five of the eight command rows per outline are writing invocations (`stale check`, `id next`, `task set`, `archive`). The scenarios check an outcome that the requirement does not promise. If they fail on a write, the requirement still holds, and in `_living/` the requirement reads weaker than its acceptance.
- **Suggested fix:** Extend the statement to "… SHALL refuse with error `ERR-CLI-002` and exit code 2 and write no file", one grouped outcome verified together, as in C005-REQ-117. Alternatively, drop the step from both outlines.
- **Status:** resolved (re-review 2026-11-23; see Re-review)

### CR-16 — C006-REQ-102 names "the YAML boolean `true`" without the YAML schema; the `yes` row depends on it and no row pins `True`/`TRUE`
- **Severity:** minor
- **Refs:** C006-REQ-102, C006-TS-105, C006-TS-106, C006-TS-107
- **Evidence:** "exactly when its frontmatter key `archive_task` holds the YAML boolean `true`." — `10-spec/spec.md:168`; "The value `false`, the string `"true"` and the string `yes` are therefore no marker" — `10-spec/spec.md:169`; "| archive_task: yes      | string           |" — `10-spec/spec.md:355`; the parser: "import { parse as parseYaml } from "yaml";" — `src/model/frontmatter.ts:2`, version ""yaml": "^2.9.1"" — `package.json:31`.
- **Why it matters:** `yes` is a string only under YAML 1.2. Under YAML 1.1 it is the boolean true, so the row's expectation follows from the parser, not from the statement. Under the YAML 1.2 core schema of that parser, `archive_task: True` and `archive_task: TRUE` are the boolean true and mark the task. G-3(b) is worded "a marker value other than `true` keeps the task blocking", so a tester could write a `TRUE` row expecting ERR-CLI-009 and see the archive pass. The full marker is unchanged (ideation §4.2 item 4), so the gap is one of statement and acceptance only.
- **Suggested fix:** In C006-REQ-102, say "the boolean `true` of the YAML 1.2 core schema (`true`, `True`, `TRUE`)", or name the schema in the Rationale. Add a marked row `archive_task: TRUE` (turn C006-TS-105 into an outline).
- **Status:** resolved (re-review 2026-11-23; see Re-review)

### CR-17 — C006-TS-118 verifies the target generator, which C006-REQ-107 does not state, yet it reaches `_living/` under C006-REQ-107
- **Severity:** minor
- **Refs:** C006-REQ-107, C006-AC-107.1, C006-TS-118
- **Evidence:** "THE source plugin SHALL state in its interview-protocol skill that interview rounds are numbered from 1 per log file." — `10-spec/spec.md:213`; "When the target generator builds the Copilot and the OpenCode packages from it" / "Then the interview-protocol skill of each package and the conductor body that inlines it contain "numbered from 1 per log file"" — `10-spec/spec.md:527-528`; "| C006-REQ-107 | TS-117 | TS-118 |" — `10-spec/spec.md:540`; "the generated packages in `dist/`, which" / "take the skill sentence at the next `npm run generate` (E-67)." — `10-spec/spec.md:680-681`; the archive appends each AC block to its requirement's entry: "for (const ac of acs.get(m[1]!) ?? []) entry.push("", ...ac);" — `src/archive/plan.ts:85`.
- **Why it matters:** If the generator stopped copying the skill text, C006-REQ-107 would still hold, but C006-AC-107.1 would fail. That copying is target-generator behaviour of CHG-002, which the wiring test already pins (E-69). After the archive, `_living/CAP-0-1-1-fixes.md` holds a generator scenario under a skill-wording requirement.
- **Suggested fix:** Drop C006-TS-118 and rely on the existing wiring test (E-69), or keep it as a DoD check of the generated packages (`dod.md`) rather than as a scenario of C006-REQ-107. Update the coverage row (alternate column) to match.
- **Status:** resolved (re-review 2026-11-23; see Re-review)

## Rubric
Ideation (I1–I10) and plan (P1–P7) rubrics do not apply to a 10-spec review.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass: C006-US-103 groups four small outcomes, justified by the lite threshold of ≤ 3 stories (`_constitution/constitution.md:82`; spec Context, Story cut) |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-12, CR-16 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | CR-12 |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass |
| requirements | R11 Delta and evidence | CR-14 |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | pass |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Every REQ ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | CR-15, CR-17 |
| acceptance | A4 Error and abuse cases present | CR-13, CR-16 |
| acceptance | A5 `n/a` cells justified credibly | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity is added or changes its store or form (Architecture notes, Data); the one glossary row is redefined in `40-domain/glossary-delta.md` |
| domain, interfaces, architecture | D2 Lifecycles > 2 states have diagram and transition table | n/a: no lifecycle changes |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components have ID, responsibilities, requirements served | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite spec has no index file |

## Re-review — 2026-11-23 (focused, step 7)

Focused re-review of the fixes for CR-12 … CR-17 and of what they touched. Inputs: `10-spec/spec.md`, `10-spec/dod.md`,
`10-spec/evidence/spec-evidence.md` (§ Drift and § Corrections to the baseline survey), `10-spec/40-domain/glossary-delta.md`
and `ids.json`. I read code only to confirm claims: `src/model/blocks.ts`, `src/model/graph.ts`, `src/model/ids.ts`,
`src/model/archive-task.ts`, `src/model/frontmatter.ts`, `src/archive/plan.ts`, `src/lint/spec.ts`,
`src/lint/rules/task-005.ts`, `src/tracking/task.ts`, `src/gate/hash.ts`, `node_modules/yaml/dist/doc/Document.js`,
`node_modules/yaml/dist/schema/core/bool.js`, `package.json`, `package-lock.json` and
`plugins/architect/templates/lite/20-plan/plan.md`. `sdd lint 006 --phase 10-spec --json`: 0 errors, 0 warnings, 0 info.
`sdd trace 006`: TR-01 3/3, TR-02 7/7, TR-03 7/7, TR-04 1/1, TR-05 7/7 and 1/1, 3 open items (the ideation §10 markers
of the first review). New findings continue at CR-18. As the brief asks, I did not review whether C006-TS-119 is in
flow F1 (`spec.md:720`, `:731`), because the architect is adding it.

**Reviewed set.** C006-US-101, C006-US-103; C006-REQ-101, C006-REQ-102, C006-REQ-105, C006-REQ-107; C006-AC-101.1,
C006-AC-102.1, C006-AC-105.1, C006-AC-107.1; C006-TS-101 … C006-TS-107, C006-TS-112, C006-TS-113, C006-TS-114,
C006-TS-117, C006-TS-119, and C006-TS-118 (tombstoned, `ids.json:6`); the coverage rows of C006-REQ-101, C006-REQ-102,
C006-REQ-105 and C006-REQ-107; C006-DOD-001, C006-DOD-003, C006-DOD-005; C005-COMP-006 and C005-COMP-007 (Touched
components, Evidence column); the Interfaces registry rows C005-IF-001, C005-IF-002, C005-IF-004; the glossary-delta row
"Archive-task marker"; `evidence/spec-evidence.md` § Drift and § Corrections to the baseline survey.

### Status of CR-12 … CR-17

| Finding | Status | Evidence |
|---|---|---|
| CR-12 (major) | resolved | The statement now names the line: "the section's first line that begins, after any leading white space, with `-` or `*`, one space, `**`, the name `Archive task` (in any letter case, white space around the name ignored) and `:**` continues with a value" (`spec.md:159`). That matches the reader `/^\s*[-*] \*\*([^*]+?):\*\*\s?(.*)$/` (`src/model/blocks.ts:42`): the name and the value are trimmed (`:105`), the name is compared in lower case and the first match wins (`src/archive/plan.ts:105-106`, `src/lint/spec.ts:325`), lines inside fences are skipped (`src/model/blocks.ts:83-94`), and the section ends at the next heading of the same or a higher level (`src/model/blocks.ts:116-121`, fields bounded at `src/model/graph.ts:161`). The Rationale cites these lines directly (`spec.md:160`). No new E-entry was added, which is enough for an ADDED requirement (R11 asks for evidence on MODIFIED and REMOVED). The new rows match the code, both today and under the new rule. Marked: asterisk bullet, indented bullet, name in another letter case, line after `#### Notes` (`spec.md:258-261`, `:320-323`). Unmarked: false line then true line, the line only inside a fence, plus bullet, two spaces after the dash (`spec.md:288-291`, `:348-351`). Remaining gap: the heading that opens the section, CR-18 |
| CR-13 (major) | resolved | Rows "` **true** `" and "** _true_ **" are in C006-TS-101 (`spec.md:256-257`) and C006-TS-103 (`spec.md:318-319`). The boundary cell names them: "spaces between nested wrappers that need a trim between removals" (`spec.md:567`). Worked by hand, both rows tell the stated rule from a single final trim. Under the stated rule, `` ` **true** ` `` → ` **true** ` → `**true**` → `true`, and `** _true_ **` → `* _true_ *` → ` _true_ ` → `_true_` → `true`. A single final trim stops at ` **true** ` and at ` _true_ `, which leaves `**true**` and `_true_`, both unmarked. Today `` ` **true** ` `` is marked (`src/model/archive-task.ts:18`), so the row also pins the "stays marked" claim of C006-US-101 (`spec.md:106`) |
| CR-14 (minor) | resolved | The Touched components table now cites "`src/lint/spec.ts:325` › `tasks()`, lite branch; full branch `src/lint/spec.ts:316`" (`spec.md:704`), "`src/archive/plan.ts:106`" and "`src/archive/plan.ts:116`" (`spec.md:705`). `evidence/spec-evidence.md:38-57` adds "Corrections to the baseline survey" with the four spans. The drift sentence now says the survey's lines "were one line early already at `403a71e`" (`spec-evidence.md:29-31`), and the test-row table reads `src/lint/spec.ts:325` (`:69`). A grep confirms the calls at `src/archive/plan.ts:106,116` and `src/lint/spec.ts:316,325`, the imports at `src/archive/plan.ts:8` and `src/lint/spec.ts:4`, and the definitions at `src/model/archive-task.ts:12,17`. No old span is left in `10-spec/` outside the correction table |
| CR-15 (minor) | resolved | The finding's second option was taken. C006-TS-112 and C006-TS-113 now end with "And standard error starts with "ERR-CLI-002"" (`spec.md:485`, `:503`), and no "no file … differs" step is left in `10-spec/` (grep). The acceptance and the unchanged statement (`spec.md:195`) now promise the same thing |
| CR-16 (minor) | resolved | The statement reads "its YAML frontmatter, read with the core schema of YAML 1.2, gives the key `archive_task` the boolean value true" (`spec.md:168`). The Rationale names the parser and its forms (`spec.md:169`), and each claim checks out: `"yaml": "^2.9.1"` (`package.json:31`), `"version": "2.9.1"` (`package-lock.json:2186`), the default `version: '1.2'` (`node_modules/yaml/dist/doc/Document.js:42`), `opt = { resolveKnownTags: true, schema: 'core' };` (`:272`) and `test: /^(?:[Tt]rue\|TRUE\|[Ff]alse\|FALSE)$/` (`node_modules/yaml/dist/schema/core/bool.js:9`). C006-TS-105 is an outline with true, True and TRUE (`spec.md:365-367`). C006-TS-106 and C006-TS-107 add `'true'`, `tRUE` and `1` (`spec.md:380-386`, `:397-403`). The new C006-TS-119 pins the lint reader for true and TRUE (`spec.md:407-417`). Every row matches `fullMarked`, which compares with `=== true` (`src/model/archive-task.ts:13`) |
| CR-17 (minor) | resolved | C006-TS-118 is tombstoned: "critic CR-17: tested the target generator, not C006-REQ-107; dropped, G-4 check is the source-skill text assertion C006-TS-117" (`ids.json:6`). It no longer appears in `spec.md`, and C006-AC-107.1 holds C006-TS-117 only (`spec.md:555-563`). The alternate cell is now an n/a with a reason (`spec.md:573`). C006-DOD-001 reads "C006-TS-101 to C006-TS-117 and C006-TS-119; C006-TS-118 is retired" (`dod.md:15`). The existing wiring test (E-69) still pins the copying to the generated packages |

### Summary (re-review)

New findings:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 1 |

Open after the re-review: 0 blocker, 0 major, 1 minor (CR-18). Resolved: CR-12 … CR-17. Readiness from the critic's
side: nothing open blocks G2. CR-18 is one sentence in the C006-REQ-101 Rationale, or in its statement.

### New findings

### CR-18 — C006-REQ-101 says where its section ends, not which heading opens it; "task section" opens at level 2 or a short ID, the readers only at level 3 or 4 with a full ID
- **Severity:** minor
- **Refs:** C006-REQ-101, C006-AC-101.1, C005-REQ-113
- **Evidence:** "THE sdd CLI SHALL count a task section of the change's `20-plan/plan.md` as carrying the archive-task marker exactly when the section's first line that begins" and "the section runs from the line after the task's heading line to the line before the next heading with as many or fewer `#` characters, or to the end of the file" — `10-spec/spec.md:159`; the comparison stops at the end bound: "and the section is wider than the task section of C005-IF-005 §2, which also ends a level-3 task section at a level-4 heading" — `10-spec/spec.md:160`; the only definition of the term: "- **Task section:** from a heading line of level 2, 3 or 4 whose text starts with a task ID (`C<NNN>-T-<seq>` or" / "`T-<seq>`) to the line before the next heading line of level 1 to 4, or to the end of the file." — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1683-1684`, which the glossary points to: "A line of a task section (bounds: C005-IF-005 §2)" — `.sdd/_constitution/glossary.md:173`; the hash uses that definition: "const TASK_HEADING = /^#{2,4}\s+(?:C\d+-)?T-\d+(?![\w-])/;" — `src/gate/hash.ts:38`; the two readers take tasks from heading nodes ".nodes.filter((n) => n.type === "T" && n.form === "heading" && n.file === "20-plan/plan.md")" — `src/archive/plan.ts:103`, and a heading node is made only for "if (h.level < 3 \|\| h.level > 4) continue;" — `src/model/graph.ts:174` with a full ID: "const id = m?.[1] ? fullId(m[1]) : null;" — `src/model/graph.ts:176` ("const m = FULL.exec(text);" — `src/model/ids.ts:47`); the living requirement that picks the tasks names no heading either: "take the tasks of the archive preconditions of C005-REQ-112 from the task sections of `20-plan/plan.md`" — `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:276`; the rows use one form: "the task heading is a level-3 heading" — `10-spec/spec.md:223`.
- **Why it matters:** The CR-12 fix made the statement define the end of the section itself but tied the start to "the task's heading line" of "a task section". The only definition of that term (C005-IF-005 §2) is not in `_living/` (E-39), and it differs from what the readers do. Example: a plan has `## C004-T-003 — Archive CHG-004` (level 2) with `- **Status:** todo`, then `### C004-T-004 — Docs` holding `- **Archive task:** true`. Under C005-IF-005 §2, `C004-T-003` is a task section. Under the statement's end bound ("as many or fewer `#`"), its section runs over `C004-T-004`, so `C004-T-003` carries the marker and two tasks are marked (LINT-TASK-005, C005-REQ-115). The readers make no task of `C004-T-003` at all and report nothing. A short-ID heading `### T-003 — …` is a task section for C005-IF-005 §2 and for the hash, but no task for either reader. The Rationale says only that the end differs from C005-IF-005 §2, so a reader in `_living/` takes the start to be the same. Impact is low: the planner writes level-3 headings with a full ID (`plugins/architect/templates/lite/20-plan/plan.md:14`), and every acceptance row uses that form.
- **Suggested fix:** In the Rationale of C006-REQ-101 (or in its statement), name the heading that opens a section the readers count: "a level-3 or level-4 heading line whose text is a full task ID, alone or followed by ` — ` and a title (`src/model/graph.ts:173-177`; the tasks of C005-REQ-113)". Extend the comparison with C005-IF-005 §2 to the start: a level-2 heading or a short ID opens a task section for the hash, not for the readers. Like the line form of CR-12, this leaves the shared reader untouched (ideation §5). No new acceptance row is needed.
- **Status:** open

### Rubric (re-review set)

Applied to the reviewed set only. Ideation (I1–I10) and plan (P1–P7) rubrics do not apply.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass |
| stories | S5 Out of scope stated where a neighbour exists | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-18 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete (inputs, outputs, error case) | pass |
| requirements | R7 Consistent | pass |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Measurable values carry units and limits | pass: the reviewed requirements state no measured quantity; their values are literal texts and YAML scalars |
| requirements | R11 Delta and evidence | pass |
| requirements | R12 Priority set and consistent | pass |
| NFRs | N1 … N5 | n/a: no NFR in the reviewed set (C006-NFR-001 is unchanged, and no structured field links it to a reviewed ID) |
| acceptance | A1 Every REQ ≥ 1 AC, every AC ≥ 1 scenario | pass |
| acceptance | A2 Scenarios observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass |
| acceptance | A5 `n/a` cells justified credibly | pass |
| domain, interfaces, architecture | D1 Entities with attributes, relationships, owner, invariants | n/a: no entity is added or changes its store or form |
| domain, interfaces, architecture | D2 Lifecycles > 2 states have diagram and transition table | n/a: no lifecycle changes |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass |
| domain, interfaces, architecture | D4 Components have ID, responsibilities, requirements served | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite spec has no index file |

### Why no further findings

**Stories.** C006-US-101 and C006-US-103 still list the requirements whose acceptance changed (`spec.md:108`, `:130`).
The C006-US-101 claim "Every paired form marked today stays marked … and spaces inside a wrapper" (`spec.md:106`) is now
backed by the trim-between rows (CR-13 above). Retiring C006-TS-118 leaves C006-US-103's G-4 check with the text
assertion C006-TS-117, which is what ideation §8 Skill names.

**Requirements.** For C006-REQ-101 I checked each element of the new line form against `src/model/blocks.ts:42,105`:
a `-` or `*` bullet only, one space, then `**`; any leading white space; the name trimmed and compared in any letter
case; `:**` right after the name. I also checked the first-match lookups, fence skipping and the section end (CR-12
above). I worked out every row of C006-TS-101 … C006-TS-104 under both the reader and the stated value rule, and each
expected outcome holds. Three fringe heading forms are no heading for `src/model/blocks.ts:41`: an ATX heading indented
by one to three spaces, a bare `##`, and a setext heading. I judged that no finding, because "as many or fewer `#`"
names ATX headings and the planner writes them at column 1. An `Archive task` line inside a multi-line HTML comment
counts for both the statement and the reader, so they agree. For C006-REQ-102 the schema claim holds in the library,
and every row of C006-TS-105, -106, -107 and -119 matches `bool.js:9` and `=== true`. A repeated `archive_task` key
fails the parse (`uniqueKeys: true`, `Document.js:41`) and leaves the task unmarked, which the word "gives" covers.
C006-REQ-105 and C006-REQ-107 keep their statements, and their acceptance now promises no more than they do.

**Acceptance.** A1 holds (TR-02 7/7, TR-03 7/7). Every new row is a concrete line, and the coverage cells of
C006-REQ-101 and C006-REQ-102 name the new rows by kind (`spec.md:567-568`). The C006-REQ-102 alternate cell "TS-105,
TS-119 (rows True and TRUE …)" reads collectively: C006-TS-119 holds only TRUE, C006-TS-105 holds both. That is wording,
not a finding. Error and abuse cases are present for both readers: C006-TS-102 and C006-TS-104 for lite, C006-TS-106 and
C006-TS-107 for full. The n/a cell of C006-REQ-107 is credible, since E-69 pins generator copying.

**Domain, interfaces, architecture.** The Evidence spans of C005-COMP-006 and C005-COMP-007 are correct (CR-14 above).
They keep "layer: serena", the layer of entries E-03, E-04 and E-07; the evidence file records that the correction used
grep. That is provenance, not a wrong claim. The As-is row "`fullMarked` accepts only the YAML boolean `true`"
(`spec.md:803`) describes the code, and C006-REQ-102 gives the accepted forms, so I made no finding. The glossary-delta
row and the Interfaces registry rows C005-IF-001, -002 and -004 still match the requirements they name. C006-TS-119 in
flow F1 is outside this review, as the brief asks.

**DoD.** C006-DOD-001 lists C006-TS-101 … C006-TS-117 and C006-TS-119 and notes the retirement (`dod.md:15`), and lint
accepts the mention of the tombstoned ID. C006-DOD-003 (coverage, C006-REQ-101) and C006-DOD-005 (skill size,
C006-REQ-107) are unchanged and still fit their statements.
