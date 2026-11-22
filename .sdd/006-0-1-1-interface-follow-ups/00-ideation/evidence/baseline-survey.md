---
id: "C006-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-006"
phase: 00-ideation
status: draft
---
# CHG-006 — Baseline survey

Scope: the four follow-ups of `docs/release-0.1.1-evidence.md` § Interface review (findings 1–4), all in scope
(Q-scope-01, round 1). Commit surveyed: `403a71e`. Layers: ripwire absent (`ripwire --version` exit 127, command
not found), so every entry carries `ripwire failed: exit 127`; Serena answered `find_referencing_symbols` for the
TypeScript symbols (layer 2); grep, glob and Read answered for Markdown, JSON, file existence and text claims
(layer 4, matches read to confirm); `sdd hash` (read-only CLI) gave the one hash value. LSP and ast-grep not used
(Serena answered; no syntactic-shape question). No fix is proposed beyond the options of the `questions` block of
the hand-back; each section ends with facts and a candidate test location. No test was run: the gaps are shown by
reading and grep. The contract text of C005-IF-001 … C005-IF-005 lives only in the archived
`.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md`; the living specs carry the requirements (C005-REQ-121,
C005-REQ-126 and others in `.sdd/_living/CAP-0-1-1-fixes.md`) and the glossary terms, not the interface contracts
(E-39).

## Baseline

- **Languages and size:** TypeScript CLI, lint rules and MCP server in `src/` (about 120 files); tests in `tests/`
  (`*.test.ts`, run from transpiled copies); evals in `evals/` (mostly stored transcripts); the plugin in
  `plugins/architect/` (Markdown agents, skills, commands, templates; JSON target mappings; the tracked bundle
  `scripts/sdd.mjs`); scripts in `scripts/` (`.mjs`).
- **Build and check:** `npm run build` bundles `src/cli.ts` into the tracked `plugins/architect/scripts/sdd.mjs`;
  `npm test` = build, then `node scripts/test.mjs`; `npm run check` = `node scripts/check.mjs` (typecheck, plugin
  validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage; 10 steps at 0.1.1);
  `npm run generate` writes the OpenCode and Copilot packages into `dist/` (untracked); `npm run package` writes the
  `architect-sdd` tarball. `node scripts/test.mjs <substring>` runs the test files whose path contains the
  substring (`scripts/test.mjs:34-40`), for example `chg005/`; it does not rebuild the bundle. Tests that spawn the
  CLI use the bundle (`runBundled`), so a `src/` change needs `npm run build` before such a test sees it; tests that
  import `src/` modules read the source directly (E-44).
- **Test layout:** `tests/unit/{model,workspace,…}`, `tests/integration/cap01 … cap11` (one folder per capability),
  `tests/integration/chg005/` (53 files: 46 `C005-TS-<n>.test.ts` plus fixtures `lite-fixture.ts`,
  `archived-fixture.ts`, `archive-cases.ts`, `prephase-fixture.ts`, `lint-fixture.ts`, `report-placement.ts`),
  `tests/guards`, `tests/lint-fixtures`. There is no `tests/unit/gate/` folder and no unit test of
  `src/model/archive-task.ts`.
- **Hotspots** (ripwire `--hotspots` unavailable; commits touching the file, `git log`): `src/gate/hash.ts` 3,
  `src/model/archive-task.ts` 1, `src/workspace/templates.ts` 3, interview-protocol `SKILL.md` 6. None is a
  hotspot by churn.

## Finding 1 — marker emphasis (C005-IF-002)

**Contract.** C005-IF-002 table, lite row: marked when the bullet field `- **Archive task:** true` is present;
"not marked": "field absent, or a value other than `true` (compared trimmed, without emphasis or backticks, in any
letter case)" (E-08). Item 3: "Any value other than `true` counts as no marker; the task then blocks its own
archive, as at 0.1.0" (E-09). The full form is the YAML boolean `true` only (E-02).

**Code.** One reader of the lite value: `liteMarked` strips every `*` and every backtick, trims and lower-cases
(E-01). It does not strip `_` (so `_true_` and `__true__` stay unmarked). Markdown emphasis forms and what the code
does with each:

| Form | Stripped | Result for value `true` |
|---|---|---|
| `*true*`, `**true**`, `***true***` | yes | marked |
| `` `true` `` | yes | marked |
| `_true_`, `__true__`, `___true___` | no | not marked (fail-safe: the task blocks its own archive) |
| `~~true~~` (strikethrough, GFM, not emphasis in CommonMark) | no | not marked |

The strip is not limited to paired wrappers: a stray `*` or backtick inside the value is removed too (`tr*ue`
reads as `true`). The contract says "emphasis or backticks", not "any asterisk".

**Callers** (Serena `find_referencing_symbols`; every caller found):

| Symbol | Caller | Effect |
|---|---|---|
| `liteMarked` | `src/archive/plan.ts:105` (`preconditionTasks`, lite branch) | `marked` skips the task in `archiveBlockers` (E-03, E-06) |
| `liteMarked` | `src/lint/spec.ts:324` (`tasks()`, lite) | sets `archiveTask`; only reader is LINT-TASK-005 (E-04, E-05) |
| `fullMarked` | `src/archive/plan.ts:115`, `src/lint/spec.ts:315` | the same two uses for task files (E-07) |

No other code reads the marker (grep of `src/`; the planning skill and `commands/archive.md` only describe it, and
none mentions emphasis: `plugins/architect/skills/planning/SKILL.md:44`, `plugins/architect/commands/archive.md:12`).
Full-profile task files use the frontmatter key, never the lite field, so the lite emphasis rule does not touch
them; `fullMarked` is strict (`=== true`): `archive_task: "true"`, `yes` or `1` are not marked.

**Gap and effect.** Behaviour differs from the contract text for `_x_` and `__x__` only. Effect: a lite archive task
written `- **Archive task:** _true_` blocks its own `sdd archive` (ERR-CLI-009 naming it) and LINT-TASK-005 does
not count it. Consequence of a second marker in emphasis form: LINT-TASK-005 undercounts, never overcounts.
**Candidate test locations:** unit `tests/unit/model/archive-task.test.ts` (new; `liteMarked` rows per emphasis
form and per non-`true` value); integration `tests/integration/chg006/` (new folder) reusing `archiveCase` of
`tests/integration/chg005/archive-cases.ts` for the archive, and `change002()`/`lint()` of
`tests/integration/chg005/lint-fixture.ts` for LINT-TASK-005 (pattern of
`tests/integration/chg005/C005-TS-144.test.ts:34-49`, which already feeds the lite value `` `**TRUE**` ``).

## Finding 2 — hash line feed (C005-IF-005)

**Contract.** Step 2a: "remove every report-field line of every task section, each line with its line terminator"
(E-13). "Lines are removed, not blanked, so the result does not depend on whether `sdd task set` replaced a field
or inserted it, nor on where in the section it inserted it" (E-14). The report-field forms are the four exact
prefixes `- **Status:**`, `- **Commit:**`, `- **Notes:**`, `- **Completed at:**` at the first character (E-34).

**Code path.** `toLines` splits the text on `\n` (E-15). `normalizeLitePlan` removes the report-field lines from
the array (`dropReportFields`) and joins with `\n` (E-10, E-11). The joined text has a `\n` between two remaining
lines and no terminator at the end, so the terminator that follows a removed line is the one *after* it. When a
report field is the last line of a file that has no final line feed, the removed line has no terminator of its own,
and the join drops the line feed *before* it, which the contract's wording keeps. When the file ends with a line
feed (the usual case), the last array element is the empty string, the report field is not last, and code and
contract agree. `phaseHash` applies this rule only to `plan.md` of the `20-plan` phase of a change whose
`change.md` says `profile: lite` (E-12).

**Consequence of aligning the code with the literal contract (inference from reading `hash.ts` and
`setLiteField` at `src/tracking/task.ts:96-111`; not executed).** `task set` inserts a missing report field after
the section's last field line and its continuation lines and joins with `\n`, so in a file with no final line feed
it can leave the report fields as the last lines. Take a plan approved with last line `  - [ ] x` and no final line
feed: approved text `…x`. After `sdd task set … --status done --commit c`, the last lines are the report fields. The
current code removes them and the preceding line feed: `…x`, equal, the phase stays approved. The literal contract
removes each field line with its own terminator, and the last one has none: `…x\n`, different, the phase goes stale
after the first report, against C005-REQ-121. So for that corner the code meets the intent of C005-IF-005 (hash
unchanged across task reports) and the literal clause does not. For a plan whose last line is already a report field
without terminator at approval time, the two rules give different stored values, no more.

**Hash impact on this repository (critical question): no approved hash changes.** The altered branch is reached only
when a report field is the last line of the file with no terminator. Lite `plan.md` files in the workspace:

| Change | Folder | Lite plan | Phase 20-plan | Last line of `plan.md` | Hash changes if the code changes? |
|---|---|---|---|---|---|
| CHG-005 | `.sdd/_archive/005-0-1-1-fixes/` | yes | approved, `sha256:29bebb78…` (E-20) | row C005-RISK-012 of the Risks table, line 1217 (E-21), not a task section | no; `sdd hash 005 20-plan` prints the approved value today (E-22) |
| CHG-003 | `.sdd/003-opencode-release/` | yes | not-started, `approved_hash: null` (E-23) | Risks section, the scaffold | nothing stored |
| CHG-004 | `.sdd/004-cost-and-token-efficiency/` | yes | not-started, null (E-23) | Risks section, the scaffold | nothing stored |
| CHG-006 | `.sdd/006-0-1-1-interface-follow-ups/` | yes | not-started, null (E-23) | Risks section, the scaffold | nothing stored |

Full-profile changes (CHG-001 has no `profile` key, so `isLite` is false; CHG-002 `profile: full`) never take the
lite rule (E-12, E-24). `_living/` holds no phase hashes. A task section is never the last section of a plan
scaffolded from the lite template (the sections after `## Tasks` are Test mapping and Risks), so a no-terminator
report-field ending needs a hand-edited file. Installed 0.1.1 users with approved lite plans cannot be enumerated
from this repository; the same condition applies to them. A change to `hash.ts` also needs the plan of CHG-006 to
be approved with a CLI that carries the same rule (the working-tree build), as C005-RISK-001 required for CHG-005;
for CHG-006's own plan the two rules agree unless its last line is a report field.

**Does the stale check run on archived changes?** No. `sdd stale check` without a number iterates `.sdd/NNN-*`
folders only (E-18) and skips `status: archived` (`src/cli/commands.ts:323`). `sdd stale check 005` is a writing
invocation (`when: "always"`, E-19), so lookup rule L3 refuses an archived change with ERR-CLI-014 and writes
nothing. Read-only `sdd hash 005 20-plan` and `sdd gate show 005 20-plan` do read archived folders (rule L2) and
compare the recomputed hash with the stored one (`src/gate/gate.ts:87`), so a hash change would show there as
"stale" if it ever occurred; nothing is written. `sdd archive` precondition 1 reads the stored phase status, not a
fresh hash (`src/archive/plan.ts:124`).

**Per-ID hashes** (`idHashes`, `approvals.json`) are unrelated to `dropReportFields` and unchanged either way.
**Candidate test locations:** integration `tests/integration/chg006/` with `liteChange()` of
`tests/integration/chg005/lite-fixture.ts` (rows modelled on `tests/integration/chg005/C005-TS-168.test.ts`):
a plan whose last line is a report field with and without a final line feed, before and after `task set`; unit
`tests/unit/gate/hash.test.ts` (new folder) for `dropReportFields` and `normalizeLitePlan` strings.

## Finding 3 — test gaps (behaviour implemented, no test)

Each "no test" claim is a grep of `tests/` for the construct (E-27, E-32, E-35, E-36, E-45). Existing tests are
named by file because their scenarios belong to CHG-005.

| Gap | Implementing code | Existing nearby test | Missing case | Candidate location |
|---|---|---|---|---|
| a. lookup L4, "more than one folder" | `lookupChange` in `src/cli/commands.ts:235-243` (two active folders `<NNN>-*`: ERR-CLI-002 at line 238; two archived with none active: line 240); lint form `src/lint/engine.ts:125-128` | `tests/integration/chg005/C005-TS-148.test.ts` (number carried by no folder only) | `.sdd/004-a` and `.sdd/004-b` (active); `_archive/004-a` and `_archive/004-b` (none active); read-only (`hash`, `lint`) and writing (`stale check`, `task set C004-…`) invocations; `lint 004` through the engine's own copy | `tests/integration/chg006/`, reusing `archivedChange()` of `tests/integration/chg005/archived-fixture.ts` (copy a folder to a second name) |
| b. marker value other than `true` keeps the task blocking | `liteMarked`, `fullMarked` (`src/model/archive-task.ts:13-19`); `archiveBlockers` (`src/archive/plan.ts:127-128`) | `archiveCase()` of `tests/integration/chg005/archive-cases.ts` takes `marked: boolean` and writes only the value `true` (`tests/integration/cap09/archive-fixture.ts:111,118`) | lite values `false`, `no`, empty, `truee`, and (after the Finding 1 decision) `_true_`; full values `archive_task: false`, `"true"`, `yes`; each: ERR-CLI-009 naming the task, nothing moved | `tests/integration/chg006/` with `archiveCase`; the fixture needs a marker-value parameter (or a hand-written plan) |
| c. `{{VERSION}}` for the full profile, `change profile full`, `.sdd/_templates/` override | `renderTemplate` supplies `VERSION` (`src/workspace/templates.ts:156-158`); `createChange` (`src/workspace/change.ts:75-82`); `planUpgrade` (`src/workspace/upgrade.ts:120`) | `tests/integration/chg005/C005-TS-114.test.ts`, `…TS-117.test.ts`, `…TS-118.test.ts` (lite `change new` only); `tests/unit/workspace/templates.test.ts:56-60` renders shipped templates with no `VERSION` assertion | see the observability note below | `tests/integration/chg006/`; unit rows in `tests/unit/workspace/templates.test.ts` for `renderTemplate` with and without a caller `VERSION` |
| d. C005-REQ-126 for a full change at G2 | no dedicated code: `src/` names `questions-log` only in `LITE_SCAFFOLD` (`src/workspace/templates.ts:20`); the result comes from the generic lint, with `planStarted` read from `phases.20-plan.status` (`src/lint/spec-facts.ts:73-76`) | `tests/integration/chg005/C005-TS-111.test.ts:11-15` has rows lite G1, lite G2, full G1 | row `["full", "G2", "20-plan"]` (a one-line addition to the `ROWS` array, with `prePhaseChange("full", "G2")` already supported by `prephase-fixture.ts:24-37`) | extend `tests/integration/chg005/C005-TS-111.test.ts`, or a new file in `tests/integration/chg006/` |
| e. C005-IF-005 fail-safe, report fields in other forms | `REPORT_FIELDS` exact prefixes with `startsWith` (`src/gate/hash.ts:42,50`) | `tests/integration/chg005/C005-TS-168.test.ts:41` (a `- **Status:**` bullet outside a task section) | in a task section: `* **Status:** done`, `- Status: done`, `  - **Status:** done` (indented), each: hash differs from the approved one, phase `stale` after `stale check`; plus a control row with the exact form | `tests/integration/chg006/` with `liteChange()` (`tests/integration/chg005/lite-fixture.ts`) |

**Observability note for gap c.** The contract says `{{VERSION}}` is replaced "wherever the CLI renders a template
into a change folder: `change new` for both profiles … and `change profile <NNN> full` … for shipped templates and
`.sdd/_templates/` overrides alike" (`.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1560-1562`). The shipped
templates hold `{{VERSION}}` only in the two `20-plan/handoff.md` files (E-31). For the full profile, `createChange`
renders only `change.md` and `ids.json` (E-29), and `planUpgrade` keeps only the frontmatter and the title line of
each rendered full template (`frontmatterOf`, E-30; `20-plan/handoff.md` is not rewritten). So with the shipped
full templates no output of `change new --profile full` or `change profile full` contains the version, and a test of
the full-profile substitution needs a `.sdd/_templates/full/…` override that carries `{{VERSION}}` in a rendered
position (`change.md` or `ids.json` for `change new`; the frontmatter or title line of a mapped template, such as
`20-plan/10-strategy.md`, for `change profile full`). The contract is satisfied; the test has to supply the
override.

## Finding 4 — wording (C005-IF-004)

**Contract.** "Numbering. Rounds are numbered from 1 per log file. Rounds after the phase starts continue the
numbering" (E-39). **Skill.** "Rounds are numbered from 1 per phase; the date is today's date" at
`plugins/architect/skills/interview-protocol/SKILL.md:89` (E-38); the pre-phase item at lines 90-99 ends "Rounds
after the phase starts continue the numbering" (E-40). The meaning is the same because one phase has one
`questions-log.md`; the words differ. Section 7 of the same skill, line 121, says "Count rounds per phase" for the
fatigue guard (E-42): a different rule (when to offer the shortcut), the same words; whether it counts the
pre-phase round is a spec matter, not surveyed.

**Copies of the sentence `Rounds are numbered from 1 per phase`** (grep of the repository and of the plugin
marketplace copy; E-38, E-41, E-43):

| Copy | Tracked | Generated from the source | Pinned by a test |
|---|---|---|---|
| `plugins/architect/skills/interview-protocol/SKILL.md:89` | yes (the only source) | n/a | no test names the sentence (grep of `tests/`) |
| `dist/copilot/skills/interview-protocol/SKILL.md:89`, `dist/copilot/agents/sdd-conductor.agent.md:315` (inlined) | no (`dist/` untracked) | `npm run generate` | the generated bodies are compared with the source variant (`tests/integration/cap01/wiring.test.ts:158-171`), so they follow the source |
| `dist/opencode/.opencode/skills/interview-protocol/SKILL.md:89`, `dist/opencode/.opencode/agents/sdd-conductor.md:316` (inlined) | no | `npm run generate` | the same |
| `dist/architect-0.0.1 … 0.1.1/plugins/architect/skills/interview-protocol/SKILL.md` (5 release builds) | no | earlier builds | no; historical, not regenerated |
| `C:\Sandbox\architect-releases\0.1.1-marketplace\plugins\architect\skills\interview-protocol\SKILL.md` (outside the repository) | outside git | installed 0.1.1 plugin | no; changes only with a new release |
| `evals/results/transcripts/*.json` (212 files embed the skill text) | yes | stored run output | historical evidence; not edited |

No hand-off, plan or questions-log template holds the sentence (grep of `plugins/architect/templates/`). The
OpenCode and Copilot mappings reference the skill by file (`plugins/architect/targets/copilot.json:237-242`,
`opencode.json:237-242`), so one edit of line 89 reaches both generated packages at the next `npm run generate`.
**Line-pinning:** an in-line word change moves no line, so no pinned line number in `tests/` changes (the pinned
interview-protocol lines are 138 and 145, `tests/integration/cap01/constructs.test.ts:341`). Skill size: 8,134
characters at 0.1.1 against the 24,000 limit (`docs/release-0.1.1-evidence.md`, row of C005-DOD-004), so a one-clause
change has room. **Candidate test location:** a text assertion in `tests/integration/chg006/` reading
`plugins/architect/skills/interview-protocol/SKILL.md` (pattern of `tests/integration/chg005/plugin-text.ts`).

## Touched modules and blast radius preview

| Change | Files | Reach | Tests that reach it | Rebuild and regenerate |
|---|---|---|---|---|
| Finding 1 (if code) | `src/model/archive-task.ts` (function `liteMarked`) | 2 call sites (`src/archive/plan.ts:105`, `src/lint/spec.ts:324`) → `sdd archive`, `--dry-run`, LINT-TASK-005 (lint, `gate show`, `trace`) | `tests/integration/chg005/C005-TS-134 … 140`, `…TS-144`, `tests/integration/cap09/TC-1131-archive-resume.test.ts` via `archive-fixture.ts` (grep; ripwire `--test-gate` unavailable) | `npm run build` (bundle) |
| Finding 2 (if code) | `src/gate/hash.ts` (`dropReportFields`, `normalizeLitePlan`) | `phaseHash` (callers: `src/gate/stale.ts:32`, `src/gate/gate.ts:87`, `src/cli/commands.ts:306`, `recordApproval` at `src/gate/hash.ts:108` for `gate approve`) → every lite `20-plan` approval, stale check and gate summary | `tests/integration/cap08/TS-805 … TS-807`, `TS-816` (old tests, backticked here), `tests/integration/chg005/C005-TS-167 … 171`, `C005-TS-176 … 179` | `npm run build`; a hash rule change also needs the installed plugin CLI to match before any CHG-006 hash is relied on (C005-RISK-001 pattern) |
| Finding 2 (if contract) | `.sdd/_living/CAP-0-1-1-fixes.md` carries no IF text, so the amended contract has no living home; the archived spec is read-only history | none in `src/` | none | none |
| Finding 3 | tests only; at most a marker-value parameter in `tests/integration/cap09/archive-fixture.ts` | none in `src/` | the new tests | `npm run build` first for tests that spawn the bundle |
| Finding 4 | `plugins/architect/skills/interview-protocol/SKILL.md:89` | the two generated packages and their inlined conductor bodies (`dist/`, untracked) | `tests/integration/cap01/wiring.test.ts` (generated text equals the variant of the source) | `npm run generate` regenerates `dist/`; the tracked bundle is unchanged |

If findings 1 and 2 stay on the code side, `plugins/architect/scripts/sdd.mjs` changes and the tracked bundle must be
rebuilt and committed (`npm run check` does not compare the bundle with `src/`, so a stale bundle is not caught:
C005-RISK-002 of CHG-005). No release is part of CHG-006 (Q-release-01); the bundle change ships with the next
release.

## Evidence entries

Every entry: ripwire failed: exit 127 (disclosed once here; entries repeat it in their own line). Commit `403a71e`.

- **E-01** `src/model/archive-task.ts:18` › `liteMarked()` — strips every `*` and every backtick (`/[*`]/g`), trims and lower-cases the value, then compares it with `true`; `_` is not stripped
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena `get_symbols_overview` not needed (one function, read in full)
- **E-02** `src/model/archive-task.ts:13` › `fullMarked()` — full form is marked only when the frontmatter key `archive_task` is the boolean `true` (strict equality)
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-03** `src/archive/plan.ts:105` › `preconditionTasks()` — calls `liteMarked(field(ARCHIVE_TASK_FIELD))` for each lite task section
  - layer: serena · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw result, converted to 1-based here
- **E-04** `src/lint/spec.ts:324` › `tasks()` — calls `liteMarked` on the `Archive task` field of a lite task to set `archiveTask`; the full branch at line 315 calls `fullMarked`
  - layer: serena · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-05** `src/lint/rules/task-005.ts:17` › `task005.check()` — the only reader of `TaskInfo.archiveTask` in `src/` (grep of `archiveTask`; the other `tasks(c)` users do not read it)
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-06** `src/archive/plan.ts:127` › `archiveBlockers()` — a task blocks the archive when it is not marked and its status is neither `done` nor `dropped`; the marked task is skipped
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-07** `src/archive/plan.ts:115` › `preconditionTasks()` — calls `fullMarked(t)` for each task file of `20-plan/50-tasks/`
  - layer: serena · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-08** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1511` › `-` — C005-IF-002 table, lite not-marked clause: "field absent, or a value other than `true` (compared trimmed, without emphasis or backticks, in any letter case)"
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-09** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1527` › `-` — C005-IF-002 item 3: any value other than `true` counts as no marker; the task then blocks its own archive, as at 0.1.0
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-10** `src/gate/hash.ts:45` › `dropReportFields()` — filters lines of task sections that start with a report-field prefix out of the array
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena found one referencing symbol, `normalizeLitePlan`
- **E-11** `src/gate/hash.ts:57` › `normalizeLitePlan()` — joins the remaining lines with `\n` after trailing-space stripping, so a removed last line without terminator takes the preceding line feed with it
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; the last clause is inference from reading, not executed
- **E-12** `src/gate/hash.ts:77` › `phaseHash()` — applies `normalizeLitePlan` only for `20-plan`, `plan.md`, and a change whose `change.md` has `profile: lite`
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-13** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1680` › `-` — C005-IF-005 §2 step 2a: "remove every report-field line of every task section, each line with its line terminator"
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-14** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1701` › `-` — C005-IF-005 §2: "Lines are removed, not blanked, so the result does not depend on whether `sdd task set` replaced a field or inserted it"
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-15** `src/model/frontmatter.ts:17` › `toLines()` — splits on `\n` after CRLF and BOM normalisation, so a file with a final line feed ends in an empty last element
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-16** `src/tracking/task.ts:96` › `setLiteField()` — replaces a held report field in place, else inserts after the last field line and its continuation lines (or after the heading), and joins with `\n`
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-17** `src/gate/hash.ts:74` › `phaseHash()` — referenced by `src/gate/stale.ts:32`, `src/gate/gate.ts:87`, `src/cli/commands.ts:306`, `recordApproval` (`src/gate/hash.ts:108`) and test fixtures under `tests/integration/cap08/` and `tests/integration/chg005/`
  - layer: serena · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-18** `src/cli/commands.ts:319` › `staleCmd()` — without a number it iterates `changeFolders(root)` (folders `NNN-*` directly under `.sdd/`), and skips any change whose status is `archived` (line 323)
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-19** `src/cli/writing-commands.ts:38` › `WRITING_COMMANDS` — `stale check` is `when: "always"` (writing), so an archived number is refused at lookup (L3, ERR-CLI-014)
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-20** `.sdd/_archive/005-0-1-1-fixes/change.md:11` › `-` — phases: `20-plan` approved with `approved_hash` `sha256:29bebb78b163c9d1b3d2e468039adf2110ce1d31629b8cbc49a50104c96ad46e`, status `archived`
  - layer: grep · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-21** `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:1217` › `-` — Risks table: the last non-blank line is the row C005-RISK-012; no task section is the last section, so no report field ends the file
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; the file's final bytes were read through the Read tool (1,217 content lines plus a trailing empty element), not a byte dump
- **E-22** `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:1` › `-` — `sdd hash 005 20-plan` printed `sha256:29bebb78b163c9d1b3d2e468039adf2110ce1d31629b8cbc49a50104c96ad46e`, equal to E-20 (installed plugin CLI 0.1.1, read-only lookup rule L2)
  - layer: grep · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; the value came from the read-only `sdd hash` command, not from a search layer; the working-tree `src/` was not built for this run, the installed 0.1.1 CLI computed it
- **E-23** `.sdd/003-opencode-release/change.md:11` › `-` — phases: `20-plan` is `not-started` with `approved_hash: null`; the same lines (11) in `.sdd/004-cost-and-token-efficiency/change.md` and `.sdd/006-0-1-1-interface-follow-ups/change.md`; the three `plan.md` files list Strategy, Tasks (one task section), Test mapping, Risks (grep of headings and report fields)
  - layer: grep · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-24** `.sdd/_archive/002-multi-platform-targets/change.md:5` › `-` — the profile is `full`; `.sdd/_archive/001-architect-agent-suite/change.md` has no line-start `profile:` key (grep of `^profile:` over all `change.md`), so `isLite` is false for it
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-25** `src/cli/commands.ts:235` › `lookupChange()` — two or more active folders `<NNN>-*` give ERR-CLI-002 (line 238); with none active, an archived count other than one gives ERR-CLI-002 (line 240)
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-26** `src/lint/engine.ts:125` › `lintWorkspace()` — the lint's own copy of L1, L2 and L4: `match.length !== 1` gives ERR-CLI-002
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-27** `tests/integration/chg005/C005-TS-148.test.ts:7` › `-` — the only L4 test: number `009` carried by no folder; no test in `tests/` creates two folders with one number (grep of `ERR-CLI-002`, `more than one`, `ambiguous` over `tests/`)
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-28** `src/workspace/templates.ts:156` › `renderTemplate()` — supplies `VERSION` from `src/version.ts` beside the caller's keys; referenced by `src/workspace/change.ts:75`, `src/workspace/upgrade.ts:113,120` and unit tests
  - layer: serena · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-29** `src/workspace/change.ts:82` › `createChange()` — renders `change.md` and `ids.json` for both profiles, and the `LITE_SCAFFOLD` files for the lite profile only
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-30** `src/workspace/upgrade.ts:120` › `planUpgrade()` — renders a full template and keeps only its frontmatter and first `# ` title line (`frontmatterOf`, line 65); `20-plan/handoff.md` is not in `removes` or `writes`
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-31** `plugins/architect/templates/full/20-plan/handoff.md:22` › `-` — the install line holds `{{VERSION}}`; the same at line 22 of `plugins/architect/templates/lite/20-plan/handoff.md`; no other shipped template holds the key (grep)
  - layer: grep · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-32** `tests/integration/chg005/C005-TS-111.test.ts:11` › `ROWS` — lite G1, lite G2, full G1; no row `full` G2 (`prePhaseChange` supports it, `tests/integration/chg005/prephase-fixture.ts:24`)
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-33** `src/lint/spec-facts.ts:76` › `gatherSpecFacts()` — `planStarted` is false while `phases.20-plan.status` is `not-started`; the nearest code to C005-REQ-126 (no rule names `questions-log`; `src/` mentions it only at `src/workspace/templates.ts:20`)
  - layer: grep (Read) · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-34** `src/gate/hash.ts:42` › `REPORT_FIELDS` — four exact prefixes `- **Status:**`, `- **Commit:**`, `- **Notes:**`, `- **Completed at:**`, tested with `startsWith` at line 50, so `* **Status:**`, `- Status:` and an indented bullet are kept
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-35** `tests/integration/chg005/C005-TS-168.test.ts:41` › `-` — the only row on a non-exact `Status` bullet is outside a task section; no test in `tests/` writes `* **Status:**`, `- Status:` or an indented report field into a task section (grep of `tests/integration/chg005/` and `tests/integration/cap08/`)
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-36** `tests/integration/cap09/archive-fixture.ts:111` › `archiveWorkspace()` — a marked lite task is written as `- **Archive task:** true` only (line 118 for the full key `archive_task: true`); no archive test uses another value (grep of `Archive task` and `archive_task` over `tests/`)
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-37** `tests/integration/chg005/C005-TS-144.test.ts:44` › `-` — the lite LINT-TASK-005 test feeds a bold-and-backtick value (the string TRUE inside both), the only emphasis form under test; it asserts the finding only, not the archive
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-38** `plugins/architect/skills/interview-protocol/SKILL.md:89` › `-` — the sentence reads "Rounds are numbered from 1 per phase; the date is today's date."
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-39** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1658` › `-` — C005-IF-004 item 4: "Rounds are numbered from 1 per log file. Rounds after the phase starts continue the numbering"; grep of `.sdd/_living/` for `per log file`, `without emphasis` and `with its terminator` finds nothing, so the contract text is only in the archive
  - layer: grep · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-40** `plugins/architect/skills/interview-protocol/SKILL.md:98` › `-` — pre-phase item: "Rounds after the phase starts continue the numbering, without that line."
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-41** `dist/copilot/skills/interview-protocol/SKILL.md:89` › `-` — generated copy of the sentence; also `dist/copilot/agents/sdd-conductor.agent.md:315`, `dist/opencode/.opencode/skills/interview-protocol/SKILL.md:89`, `dist/opencode/.opencode/agents/sdd-conductor.md:316` and five `dist/architect-<version>/` copies; `git ls-files dist` lists nothing, so `dist/` is untracked
  - layer: grep · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-42** `plugins/architect/skills/interview-protocol/SKILL.md:121` › `-` — "Count rounds per phase" in the fatigue guard (section 7), same words as E-38 for a different rule
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-43** `plugins/architect/skills/interview-protocol/SKILL.md:89` › `-` — the installed plugin copy at `C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/skills/interview-protocol/SKILL.md` also holds the sentence (grep of `Rounds are numbered` over that folder returned this one file); outside the repository, so the span names the source line
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127; outside the repository, line number not read separately
- **E-44** `scripts/test.mjs:34` › `-` — the positional arguments filter test files by path substring; the test run does not rebuild the bundle (`npm test` runs `scripts/build.mjs` first, `package.json:14`)
  - layer: grep (Read) · confidence: high
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-45** `tests/unit/workspace/templates.test.ts:56` › `-` — renders every shipped template and asserts no placeholder is left (line 60); no test in `tests/` asserts the value that `{{VERSION}}` takes for the full profile, for `change profile full` or for an override (grep of `VERSION` over `tests/unit/` finds none; `{{VERSION}}` in `tests/integration/chg005/` only names the lite install line)
  - layer: grep · confidence: medium
  - commit: 403a71e · pattern: none
  - disclosures: ripwire failed: exit 127
