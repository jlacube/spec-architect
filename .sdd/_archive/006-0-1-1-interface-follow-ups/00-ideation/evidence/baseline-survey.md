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

## Revision D-001 (2026-11-23)

Added when 00-ideation was reopened (gate log row of 2026-11-23, "Revise"): P-01 chose to fix defect `D-001`
(`sdd change profile <NNN> full` ignores `.sdd/_templates/` overrides) inside CHG-006. The original entries and
sections above are not rewritten; the dated notes under Answer 4 correct them. Entries continue at E-108 (the highest
number used in this change is E-107, in `20-plan/evidence/impact.md`).

**Method.** Commit surveyed `148613d` (HEAD). The files of this survey are unchanged in `src/` since `403a71e`
except `src/model/archive-task.ts` (E-150), so the line numbers of E-28, E-29 and E-30 still hold, apart from the
two Serena offsets corrected in the note on E-28. Layers: ripwire absent (`ripwire --version` exit 127, command not
found), so every entry carries `ripwire failed: exit 127`; Serena `find_referencing_symbols` for `upgradeToFull`,
`resolveTemplate`, `renderTemplate` and `createChange` (layer 2, lines converted from 0-based); grep and Read for the
rest (layer 4, matches read to confirm). Nothing was run: no test, no build. The failure of `C006-TS-116` and the pass
of `C006-TS-115` are taken from the text of `D-001` and the task notes, not re-run here. Every behaviour of an unusual
override below comes from reading the code and is inference unless an entry says otherwise.

### Answer 1 — code path of `change profile <NNN> full`, where the override folder is lost, and the blast radius

**Path** (every step read; E-108 … E-114):

| Step | Where | What happens |
|---|---|---|
| 1 | `src/cli/commands.ts:557` | the `change profile` row of `COMMANDS` (`workspace: true`, `run: changeProfile`) |
| 2 | `src/cli/commands.ts:420` | `resolveChange` → `lookupChange` returns `.sdd/<NNN>-*` (an archived folder is refused for a writing command, rule L3, so the folder is always an active one); `ctx.root` is the workspace root |
| 3 | `src/cli/commands.ts:423-427` | already `full` → message, exit 0; target `lite` → ERR-CLI-007; both before any upgrade |
| 4 | `src/cli/commands.ts:428` | `upgradeToFull(dir)`: **one argument**; the `TemplateOptions` argument is left to its default |
| 5 | `src/workspace/upgrade.ts:175` | `upgradeToFull(dir, tpl = {})` → `planUpgrade(dir, tpl)` (line 177) |
| 6 | `src/workspace/upgrade.ts:120` | `resolveTemplate("full", TEMPLATE_OF(rel), tpl)` with `tpl = {}` |
| 7 | `src/workspace/templates.ts:57-62` | `profileFolders` adds the override root `<sddDir>/_templates/full` only when `options.sddDir` is set (line 59); with `{}` the list holds the shipped folder alone, so the override is never looked at |

**Where it is lost:** between steps 4 and 5. `TemplateOptions.sddDir` (`templates.ts:31`) exists and `upgradeToFull`
already takes it, but its only caller supplies none. **How `change new` passes it:** `changeNew` calls
`createChange(join(ctx.root, ".sdd"), title, { profile, kind })` (`commands.ts:413`); `createChange` takes the `.sdd`
folder as its first parameter and builds `tpl = { pluginRoot?, sddDir }` from it (`change.ts:75`), which every `render`
call uses (`change.ts:76`). Neither caller passes `pluginRoot`, so both use `defaultPluginRoot()` for the shipped
templates (E-112, E-113). `sdd template show|list` is the third consumer; it finds the workspace from the working folder
and passes `sddDir` (`template-cmd.ts:15-18`, E-114).

**Callers (blast radius of the fix).**

| Symbol | Callers found (Serena; grep of the repository outside `.sdd/`, `dist/` and the bundle) | Effect of a fix that makes `upgradeToFull` see `<root>/.sdd` |
|---|---|---|
| `upgradeToFull` | `src/cli/commands.ts:428` only; no test, script or other `src/` file calls it, no plugin command, skill or agent text names `change profile` (E-109, E-149) | one call site changes, or the default of `tpl` changes; no signature change is needed, `TemplateOptions` is accepted already |
| `planUpgrade` | `upgradeToFull` (`upgrade.ts:177`) only; not exported | none beyond the above |
| `resolveTemplate` | `change.ts:76`, `upgrade.ts:120`, `template-cmd.ts:27`, and `tests/unit/workspace/templates.test.ts` (lines 57, 90, 110-114) (E-115) | unchanged: the resolution and its confinement (C002-REQ-514) stay as they are; only the `options` that reach it change |
| `renderTemplate` | `change.ts:76`, `upgrade.ts:114` (the target path, not a template), `upgrade.ts:120`, and the unit test (lines 58, 88, 90, 121) (E-116) | unchanged |
| `createChange` | `commands.ts:413` only (E-113) | none: it already passes `sddDir` |

If the fix puts the folder into the default of `tpl` instead (for example `dirname(dir)`), the effect is the same for
the one caller, because `dirname(dir)` equals `join(ctx.root, ".sdd")` on every reachable branch (lookup returns
`join(ctx.root, ".sdd", folder)` at `commands.ts:237`). Both ways change only `change profile`. Which way is a design
choice for the spec; this survey records the facts, not a choice.

**Bundle.** `plugins/architect/scripts/sdd.mjs` is tracked and holds `upgradeToFull` (line 11284) and the one-argument
call (line 14193) (E-148). A change in `src/` is therefore **not seen by the tests that spawn the bundle until
`npm run build` is run, and the rebuilt bundle must be committed**: `C006-TS-116` uses `runBundled`, and `npm run check`
does not compare the bundle with `src/` (E-44; C005-RISK-002 of CHG-005). The sentence of the baseline that names the
bundle change only for findings 1 and 2 (the paragraph after the impact table) is incomplete for this reason (Answer
4). `dist/` and the earlier release builds are untracked or historical and are not touched.

### Answer 2 — what the upgrade takes from a full template, and the unusual override

**What is taken.** For each target file the upgrade renders the resolved full template with the `vars` of
`upgrade.ts:111` and keeps two things only (E-119): the frontmatter lines, with every line that starts with `status:`
replaced by the status of the lite file (default `draft`), and the first line after the frontmatter that starts with
`# `. The body of the target file is the chunk moved verbatim from the lite file. The template body, its guidance
comments and its other sections are dropped. Task files are written by `taskFile` from the lite task section with no
template at all (E-120); `change.md` keeps its text and only its `profile` value is set; `20-plan/handoff.md` and
`ids.json` are not touched.

**Which templates are read** (the keys of `SPEC_MAP`, `PLAN_MAP` and the unmapped-section fallbacks; E-118): 14 paths
under `templates/full/`, and so 14 possible override paths under `.sdd/_templates/full/`, each read only when the
lite change has the matching section.

| Lite source | Target file (template path, when it differs) |
|---|---|
| `spec.md` text before the first `##`, and any `##` section that is not in the map | `10-spec/00-index.md` |
| `## Context` | `10-spec/10-context/problem-and-goals.md` |
| `## Stories`, `## Requirements`, `## Acceptance` | `10-spec/20-capabilities/CAP-01-<slug>/{stories,requirements,acceptance}.md` (template `CAP-{{NN}}-{{SLUG}}/…`, the folder name with the keys unrendered) |
| `## NFRs`, `## Domain notes`, `## Interfaces`, `## Architecture notes` | `10-spec/30-nfr/nfr.md`, `10-spec/40-domain/domain-model.md`, `10-spec/50-interfaces/README.md`, `10-spec/60-architecture/architecture.md` |
| `dod.md` | `10-spec/70-dod.md` |
| `plan.md` preamble, unmapped sections, text of `## Tasks` before the first task | `20-plan/00-index.md` |
| `## Strategy`, `## Test mapping`, `## Risks` | `20-plan/10-strategy.md`, `20-plan/60-test-plan.md`, `20-plan/70-risks.md` |
| `## Tasks`, one `###` block per task | `20-plan/50-tasks/T-<n>-<slug>.md`, no template read |

The other 32 shipped full templates (ideation, options, critic reports, impact, work breakdown, rollout,
observability, ADR, OA, interface and sequence files, `change.md`, `ids.json`, `handoff.md`, the other context and
domain files) are never read by the upgrade, so an override of them changes nothing in its result.

**So an override can change the result in four places only:** the frontmatter lines of the 14 files (any key, not only
`id`, `artifact`, `status`), the one title line, the rendering of the keys in those lines, and which of the 14 files
starts with which text. It cannot change any ID, requirement, scenario or task text of the change, because those come
from the lite file. The two rows of `C006-TS-116` edit exactly those two places (the title line; a frontmatter line) of
one of the 14 files (E-146).

**The keys the upgrade renders differ from `change new`** (E-117, E-131): `upgrade.ts:111` passes `NAME` and `TITLE`
as the folder slug, `DATE` and `KIND` as empty strings, `SEQ` `001`, `NN` `01`, `B` `1`, `PROFILE` `full`; `createChange`
passes the real title, date and kind (`change.ts:69-74`). `{{VERSION}}` comes from the renderer in both. An override that
holds `{{DATE}}`, `{{KIND}}` or `{{TITLE}}` in its frontmatter or title line therefore renders differently at
`change profile` than at `change new`; the table of `plugins/architect/templates/README.md:13` promises the title,
kind and date for those keys. This is existing behaviour and not part of `C006-REQ-106`; it is recorded because the fix
makes it reachable by an override for the first time.

**Unusual overrides.** The upgrade runs `planUpgrade` before its `try` block (`upgrade.ts:177` against 185), so a
resolution error leaves nothing written; the `try` block then writes, removes, rebuilds the change graph and compares
the ID set and the `Statement` and `Pattern` fields with the state before; any difference throws ERR-CLI-016 (exit 3,
"Internal error") and the `catch` restores every original, deletes the new files and restores `change.md`
(`upgrade.ts:185-207`; E-121, E-122, E-125). The comparison sees only IDs: a defined ID (graph definitions), a
referenced ID in a text context, and the two requirement fields. It does not see frontmatter keys other than IDs,
titles or the presence of frontmatter.

| Override | Written file (by reading `frontmatterOf` and the write at `upgrade.ts:120-121`) | Caught by |
|---|---|---|
| no frontmatter | `fm` is empty: the file starts with an empty line, then the first `# ` line, then the chunk; no `id`, `artifact`, `status` | nothing in the upgrade. No lint rule found checks frontmatter presence of these files (grep of `src/lint`); the hash strips frontmatter only when a closing fence exists. Frontmatter with an opening `---` and no closing one is treated as none (`frontmatter.ts:22-26`) and gives the same result. |
| frontmatter that is not valid YAML | the lines are copied unparsed; the graph records `frontmatterError` | nothing: no reader of that error found in the upgrade or the lint (E-119) |
| no `# ` line | `title` is `""`: the file is the frontmatter, two empty lines, then the chunk | nothing; the text is intact |
| a `# ` line that is not the title (a code-comment line in a fenced block, a line inside a paragraph) | the first such line wherever it is after the frontmatter: `frontmatterOf` has no fence awareness | nothing |
| no `status:` line | the written file has no `status` key (the lite status is not carried) | nothing found: grep shows no reader of a file's `status` in `src/` beside `graph.ts:140` and the critic status in `gate.ts`; inference |
| a different `status:` line (`status: approved`, `status: draft # x`) | every line that starts with `status:` is replaced by `status: <lite status>`; indented or nested `status:` lines are kept | nothing needed; the replacement is total, so a duplicate key is replaced twice |
| an ID in the title, plain text, new to the change | written; the graph reads it as a referenced ID | **ERR-CLI-016 and rollback** (`gained <ID>`) (E-122) |
| an ID in the title, already in the change, or inside backticks or double quotes | written | not caught and not wrong: an existing ID adds an edge only; backtick and quote contexts are not counted by the comparison |
| an ID in a frontmatter key other than `id`, plain text, new | written | **ERR-CLI-016 and rollback** (`graph.ts:221-231` reads every key but `id`; E-124) |
| `id:` that defines an ID: type `T`, `ADR`, `OA`, `DEC` or `R` in any file, or `CAP` in `stories.md` | written; the graph then defines that node | new ID: **ERR-CLI-016 and rollback**. An ID already defined (for example the task ID of a task file): the upgrade passes, because the comparison uses the set of IDs, not the count of definitions; the duplicate is then reported by TR-13 at the next lint (E-123, E-128) |
| `id:` of `stories.md` changed to another value or dropped | the capability `C0nn-CAP-01` is no longer defined; it is still referenced by the lite stories text, so it is not "lost" | not by the upgrade; the next lint reports the dangling reference as TR-12 (E-127); inference |
| an unknown `{{KEY}}` | stays in the text (`renderTemplate` replaces known keys only; `upgrade.ts` does not call `placeholders`) | nothing in the upgrade |
| a symbolic link or junction as the override file, or an override folder, whose real path leaves `.sdd/_templates/full` | the override is skipped without a message and the shipped template is used (`templates.ts:146`, E-126) | by design: the confinement of C002-REQ-514 is shared; no ERR-CLI-019 is raised because the shipped file exists |
| a Markdown link that leaves the folder, written in the title or in a frontmatter value | copied as text | nothing: no lint rule checks Markdown links (E-129); a link is not an ID, so the comparison ignores it |
| a directory or a dangling link at the override path | `isFile` is false, so the shipped template is used | silent, as above |

**The rollback restores files but not folders** (inference from `mkdirSync(..., { recursive: true })` at `upgrade.ts:188`
and the `catch` at 202-207, which removes files only): directories created for new files, such as
`10-spec/10-context/`, would stay empty after a rolled-back upgrade. No test exercises the rollback (E-145), so this is
not shown; it exists today for a rollback of any cause and is not new with the fix.

### Answer 3 — contracts and living requirements on overrides at `change profile`

Read: C001 and C002 (the archived specs and the living files that carry them), C005 (living file and archived spec),
`.sdd/_living/`, the constitution glossary and the templates README.

| Source | Says | Relation to the fix |
|---|---|---|
| `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1560-1562` (C005-IF-003 §2) | `{{VERSION}}` is replaced "wherever the CLI renders a template into a change folder: `change new` for both profiles … and `change profile <NNN> full` … for shipped templates and `.sdd/_templates/` overrides alike" (E-133) | **the only text that states overrides apply to this command**; the code does not meet it today (`D-001`); the fix makes it true. It lives only in the archive; the living C005 file carries no interface text (E-39) |
| `.sdd/_living/CAP-0-1-1-fixes.md:325-326` (C005-REQ-106) | the CLI "renders full-profile templates at `sdd change profile <NNN> full`"; says nothing about overrides (E-132) | consistent with the fix; neither supports nor blocks it |
| `.sdd/_living/CAP-workspace.md:493` (C001-REQ-119; scenario C001-TS-125) | the upgrade splits the lite files into the full layout "such that every ID and every requirement, criterion, scenario and task text is preserved"; no word on templates (E-134) | not contradicted. The ID and statement check of `upgradeToFull` is what enforces it, and it also guards an override (Answer 2). A rolled-back upgrade is an exit 3 "Internal error", a message that does not name the override; the requirement says nothing on refusal |
| `.sdd/_living/CAP-cli-distribution.md:79-80` (C002-REQ-513) | `template show` prints the override, else the shipped file; the rationale says "the repository override keeps its precedence, as for `sdd change new`" (E-135) | `change profile` is not named; no contradiction. C002-REQ-514 (confinement) is untouched because the shared `resolveTemplate` is not changed |
| `.sdd/_archive/001-architect-agent-suite/10-spec/60-architecture/architecture.md:150` (C001-COMP-13) | templates are "consumed by `sdd change new` and by author agents; overridable per repo in `.sdd/_templates/`" (E-136) | `change profile` is not named; the fix extends the consumers, no contradiction |
| `.sdd/_constitution/glossary.md:148` ("Template override") | a template under `.sdd/_templates/<profile>/<path>` "takes precedence over the template of the same path shipped" (E-137) | supports the fix; states no command list |
| `plugins/architect/templates/README.md:18-19` | "A repository overrides any template by placing a file with the same relative path under `.sdd/_templates/<profile>/`" (E-130) | supports the fix: no command is excepted |

**No existing contract or living requirement says that overrides do not apply to `change profile`, so none is
contradicted by the fix.** Text of this change that the fix does contradict (listed by path, not rewritten here):
`10-spec/spec.md:808` (the row "`{{VERSION}}` (G-3 gap c)": "code unchanged"), `20-plan/plan.md` notes and steps that
say "no `src/` change" for the `C006-TS-115`/`C006-TS-116` task (lines 286 and 297), and the text of the risk that
limits the scope to `liteMarked` (`trace.json:242`, generated); ideation §5 and §4.1 G-5 (bundle rebuilt "for the G-1
change") are the text P-01 widens. The decision Q-version-01 ("Override test only; contract unchanged") stays valid:
the contract is unchanged, and the code now has to meet it.

### Answer 4 — existing tests and corrections to the survey

**Tests that reach the upgrade or the template resolution, and whether a fix changes their result** (grep of `tests/`
for `change profile`, `upgradeToFull`, `_templates`, `createChange`, `resolveTemplate`, `renderTemplate`; none of them
was run here):

| Test | Reaches | Changes with the fix? |
|---|---|---|
| `tests/integration/cap01/TS-125.test.ts:73` (C001-TS-125, spawns the bundle) | `change profile 007 full` on a lite change; asserts the files, the ID set, the capability definition and the statements; its workspace has an empty `.sdd/_templates/` (E-138) | no change of result with no override; it sees the fix only after `npm run build` |
| `tests/integration/cap01/TS-126.test.ts:25-29` (C001-TS-126) | `lite` refused (ERR-CLI-007) and "already full"; both return before `upgradeToFull` (E-139) | no |
| `tests/integration/chg005/C005-TS-149.test.ts:18` | `change profile 001 full` on an archived change: ERR-CLI-014 at lookup, before the command body (E-140) | no |
| `tests/integration/cli/frontend.test.ts:157-165` | loops over `COMMANDS` with `sampleArgs`, so runs `change profile 004 full` in process (`src/` read directly, no build needed) on `minimalChange()`, whose `change.md` has no `profile` key (`tests/integration/cli/helpers.ts:79`); it asserts the trace lines only (E-141, E-142) | no: with no lite file there is nothing to render, and `setFrontmatterValue` throws, so the run ends in the rollback with ERR-CLI-016 before and after (inference, not run) |
| `tests/unit/workspace/templates.test.ts:103-119` | `resolveTemplate` with an override, in isolation, with `pluginRoot` and `sddDir` given (E-143); lines 56-60 and 81-100 render every shipped full template | no, unless the fix changes `resolveTemplate`, which it need not |
| `tests/integration/cli/template.test.ts:48-155` | `template show` and `template list` with overrides, symlinks and `lite` overrides (E-144) | no |
| `tests/guards/bash-corpus.json:2595-2616` | the command line of `change profile` for the bash guard only | no |
| `tests/integration/chg006/C006-TS-115.test.ts:23` | `change new` with overrides of `change.md`; passes 3/3 per `D-001` (E-147) | no |
| `tests/integration/chg006/C006-TS-116.test.ts:36` (uncommitted) | `change profile 001 full` with an override of `problem-and-goals.md`: row 1 edits the title line, row 2 adds a frontmatter line, both inside what the upgrade takes; fails 2/2 per `D-001` (E-146) | **yes: it fails before and is meant to pass after the fix and `npm run build`**; by reading, a fixed `resolveTemplate` call renders the key in both rows (inference) |

Not covered by any test: `change profile` with a non-empty `.sdd/_templates/` other than `C006-TS-116`; the ERR-CLI-016
rollback of the upgrade (grep of `tests/` for the message text "would change the change" finds nothing, E-145); and
every unusual override of Answer 2. No test changes its result with the fix except `C006-TS-116`; C001-TS-125 and
the in-process loop are the two that would catch a broken fix for the no-override case.

**Dated corrections (2026-11-23, in light of `D-001`; the original entries stay as written).**

- **Note on E-28** (`renderTemplate()` and its references). Incomplete: it names the renderer, which supplies
  `VERSION` to every caller, and says nothing about which *template text* a caller renders, which is decided by
  `resolveTemplate` and its `sddDir`. `change profile` passes none (E-108, E-110). The two line numbers `change.ts:75` and
  `upgrade.ts:113` are the raw 0-based Serena values; the 1-based lines are `change.ts:76` and `upgrade.ts:114` (the
  other reference, `upgrade.ts:120`, is right). The references themselves are complete (E-116).
- **Note on E-30** (`planUpgrade()` keeps only the frontmatter and the first `# ` line). True and incomplete: (1) it
  does not say that the resolution is called with the empty options of `commands.ts:428`, which is the cause of
  `D-001` (E-108, E-110); (2) the "title" is the first line that starts with `# ` anywhere after the frontmatter, and
  the lines that start with `status:` are rewritten (E-119); (3) the keys are rendered with the `vars` of
  `upgrade.ts:111`, which differ from `change new` (E-117); (4) 14 template paths are read, and task files read none
  (E-118, E-120).
- **Note on Finding 3, gap c, and its observability note.** Wrong in its last two sentences: "The contract is
  satisfied; the test has to supply the override" holds for `change new` only. For `change profile full` the override is
  never read, so C005-IF-003 §2 ("shipped templates and `.sdd/_templates/` overrides alike", E-133) is not met, and the
  test `C006-TS-116` fails for that reason, not for a lack of fixture. The row's "Implementing code" cell is incomplete:
  it omits the call site `src/cli/commands.ts:428`, where the override folder is lost. The listing of rendered
  positions ("the frontmatter or the title line of a mapped template, such as `20-plan/10-strategy.md`") is right.
- **Note on the impact table, row "Finding 3".** Wrong in three cells: "Files" says tests only, but gap c needs a `src/`
  change (`src/cli/commands.ts:428`, or the default of `tpl` in `src/workspace/upgrade.ts:175`); "Reach" says none in
  `src/`, but the reach is the one caller of `upgradeToFull` and the files written by `change profile` for a repository
  with `.sdd/_templates/full/` overrides (Answer 1); "Rebuild and regenerate" says the bundle is unchanged, but the
  tracked bundle changes and must be rebuilt and committed (E-148). The paragraph after the table ("If findings 1 and 2
  stay on the code side, `plugins/architect/scripts/sdd.mjs` changes") is incomplete in the same way: with the fix of
  `D-001` the bundle changes whatever the direction of findings 1 and 2.

### Revision evidence entries

Every entry: ripwire failed: exit 127 (disclosed once here; entries repeat it in their own line). Commit `148613d`.
Serena lines are 0-based in the raw result and converted to 1-based here.

- **E-108** `src/cli/commands.ts:428` › `changeProfile()` — calls `upgradeToFull(dir)` with one argument after the "already full" return (line 423) and the lite refusal (line 427); `ctx.root` and `.sdd` are in scope but not passed
  - layer: serena · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; Serena returned one referencing symbol, `changeProfile/written` (raw line 427)
- **E-109** `src/workspace/upgrade.ts:175` › `upgradeToFull()` — second parameter `tpl: TemplateOptions = {}`; the only caller in the repository outside the bundle, `.sdd/` and `dist/` is `src/cli/commands.ts:428` (grep of `upgradeToFull` over the repository, `.sdd` files only name it)
  - layer: serena · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; Serena found the import at `commands.ts:13` and the call at line 428 only
- **E-110** `src/workspace/upgrade.ts:120` › `planUpgrade()` — the one template read of the upgrade: `resolveTemplate("full", TEMPLATE_OF(rel), tpl)` where `tpl` is the argument of `upgradeToFull` passed at line 177; line 114 renders only the target path
  - layer: serena · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-111** `src/workspace/templates.ts:59` › `profileFolders()` — the override root `<sddDir>/_templates/<profile>` is added only when `options.sddDir` is set; without it the list holds the shipped folder only
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-112** `src/workspace/change.ts:75` › `createChange()` — builds `tpl = { pluginRoot?, sddDir }` from its first parameter and renders every file through it (line 76)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-113** `src/cli/commands.ts:413` › `changeNew()` — the only caller of `createChange` (Serena); passes `join(ctx.root, ".sdd")` and `{ profile, kind }`, no `pluginRoot`
  - layer: serena · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw line 412
- **E-114** `src/cli/template-cmd.ts:15` › `options()` — finds the workspace from the working folder and passes `{ sddDir: join(root, ".sdd") }`; used by `templateShow` (line 27) and `templateList` (line 37)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-115** `src/workspace/templates.ts:142` › `resolveTemplate()` — referenced by `change.ts:76`, `upgrade.ts:120`, `template-cmd.ts:27` and `tests/unit/workspace/templates.test.ts` (lines 57, 90, 110, 112, 113, 114); a candidate that is not a file or not confined is skipped, ERR-CLI-019 only when none remains (line 149)
  - layer: serena · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted
- **E-116** `src/workspace/templates.ts:156` › `renderTemplate()` — referenced by `change.ts:76`, `upgrade.ts:114` and `upgrade.ts:120`, and by `tests/unit/workspace/templates.test.ts` (lines 58, 88, 90, 121); supplies `VERSION` beside the caller's keys, leaves unknown keys in place
  - layer: serena · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted
- **E-117** `src/workspace/upgrade.ts:111` › `planUpgrade()` — `vars` holds `NAME` and `TITLE` as the folder slug, `DATE` and `KIND` as empty strings, `SEQ` `001`, `NN` `01`, `B` `1`, `PROFILE` `full`; `createChange` passes the title, the date and the kind (`src/workspace/change.ts:69-74`)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-118** `src/workspace/upgrade.ts:42` › `SPEC_MAP` — with `PLAN_MAP` (line 52), `TEMPLATE_OF` (line 58) and the fallbacks to `00-index.md` (lines 128, 132, 144, 160): 14 template paths are resolved (spec index, problem-and-goals, the three capability files, nfr, domain-model, interfaces README, architecture, `70-dod.md`, plan index, strategy, test-plan, risks); counted by reading
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-119** `src/workspace/upgrade.ts:65` › `frontmatterOf()` — keeps the frontmatter lines (lines that start with `status:` replaced, line 68) and the first line after the frontmatter that starts with `# `, with no fence awareness (line 69); with no closing fence the document counts as having no frontmatter (`src/model/frontmatter.ts:22-26`), so `fm` is empty
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; the written text of each unusual override is inference from reading, not run
- **E-120** `src/workspace/upgrade.ts:75` › `taskFile()` — builds a task file from the lite task section and `JSON.stringify`ed fields; it calls neither `resolveTemplate` nor `renderTemplate`
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-121** `src/workspace/upgrade.ts:185` › `upgradeToFull()` — `try` writes the files, removes the lite files, sets the profile, rebuilds the graph and throws ERR-CLI-016 on any lost, gained or changed item; `catch` (lines 202-207) deletes new files, restores originals and `change.md`; `planUpgrade` runs before the `try` (line 177)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-122** `src/workspace/upgrade.ts:167` › `snapshot()` — the comparison holds the keys of `g.byId`, the targets of text-context edges, and the `Statement` and `Pattern` field values; no frontmatter key, title or file presence
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-123** `src/model/graph.ts:90` › `FRONTMATTER_DEFINED` — a frontmatter `id` of type T, ADR, OA, DEC, R or CAP defines a node (CAP only in a file ending `/stories.md`, line 93), whatever the folder of the file
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-124** `src/model/graph.ts:227` › `parseFile()` — the scan of frontmatter keys skips the `id` key and adds an edge for every ID found in any other key, with the context of its column (lines 221-231)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-125** `src/cli/errors.ts:31` › `-` — ERR-CLI-016 is "Internal error (exit 3)", message "Internal error: `<detail>`"; `src/cli/run.ts:101-110` maps a `CliError` to its own code and any other exception to ERR-CLI-016, exit 3 (`tests/integration/cli/frontend.test.ts:147` asserts exit 3)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-126** `src/workspace/templates.ts:146` › `resolveTemplate()` — a candidate that is not a file or whose normalised or real path leaves its profile folder is skipped by `continue`, with no message; the next folder, the shipped one, is tried
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-127** `src/lint/rules/tr-12.ts:1` › `-` — TR-12 (error): a reference to an ID that is neither defined in the workspace nor tombstoned
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; whether it fires after a given override was not run
- **E-128** `src/lint/rules/tr-13.ts:1` › `-` — TR-13 (error): an ID defined more than once among active changes and `_living/`, or a tombstoned ID that is defined
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-129** `src/lint/rules/arch-001.ts:11` › `-` — the only match of the Markdown-link syntax `](` under `src/lint` is the diagram-ID regular expression of this rule, which is not a link check; no lint rule checks Markdown links
  - layer: grep · confidence: medium
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-130** `plugins/architect/templates/README.md:18` › `-` — "A repository overrides any template by placing a file with the same relative path under `.sdd/_templates/<profile>/`"; no command is excepted
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-131** `plugins/architect/templates/README.md:13` › `-` — the placeholder table gives `{{TITLE}}`, `{{KIND}}`, `{{PROFILE}}` and `{{DATE}}` as the change title, kind, profile and ISO date; the upgrade passes the slug and empty strings for three of them (E-117)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-132** `.sdd/_living/CAP-0-1-1-fixes.md:326` › `-` — rationale of C005-REQ-106: "renders full-profile templates at `sdd change profile <NNN> full`"; no word on overrides (grep of `_living/` for `_templates` and `overrid` finds C002-REQ-513 and the init folder list only)
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-133** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1560` › `-` — C005-IF-003 §2: `{{VERSION}}` is replaced for `change new` and `change profile <NNN> full`, "for shipped templates and `.sdd/_templates/` overrides alike"
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-134** `.sdd/_living/CAP-workspace.md:493` › `-` — C001-REQ-119 statement: the upgrade splits the lite files into the full layout of C001-IF-06 §2 such that every ID and every requirement, criterion, scenario and task text is preserved; no word on templates
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-135** `.sdd/_living/CAP-cli-distribution.md:79` › `-` — C002-REQ-513: `template show` prints the repository override, else the shipped template; line 80 says the override "keeps its precedence, as for `sdd change new`"
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-136** `.sdd/_archive/001-architect-agent-suite/10-spec/60-architecture/architecture.md:150` › `-` — C001-COMP-13: templates are "consumed by `sdd change new` and by author agents; overridable per repo in `.sdd/_templates/`"
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-137** `.sdd/_constitution/glossary.md:148` › `-` — glossary term "Template override": a template under `.sdd/_templates/<profile>/<path>` that takes precedence over the template of the same path shipped with the plugin or with `architect-sdd`
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-138** `tests/integration/cap01/TS-125.test.ts:73` › `-` — spawns the bundle for `change profile 007 full`; its assertions cover the files, the ID set (line 95), the capability definition (line 96) and the statements (line 98); no `_templates` content (grep of `tests/integration/cap01/` for `_templates` finds only folder-list tests)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-139** `tests/integration/cap01/TS-126.test.ts:25` › `-` — `change profile 003 lite` refused with ERR-CLI-007 (line 25) and `change profile 003 full` printing "already full" (line 29); both return before `upgradeToFull`
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-140** `tests/integration/chg005/C005-TS-149.test.ts:18` › `-` — the row `change profile 001 full` on an archived change: exit 2, ERR-CLI-014, nothing written; refused at lookup
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-141** `tests/integration/cli/frontend.test.ts:157` › `-` — loops over `COMMANDS` and runs each with its `sampleArgs` in process, so `change profile 004 full` runs on `minimalChange()`; asserts trace lines only (lines 160-164)
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; the exit code of that row (3, from the missing `profile` key) is inference, not run
- **E-142** `tests/integration/cli/helpers.ts:79` › `minimalChange()` — `change.md` is `id`, `title` only, with no `profile` key, so `current === target` is false and `upgradeToFull` is reached; `setFrontmatterValue` then throws `frontmatter has no profile` (`src/workspace/change.ts:48`)
  - layer: grep (Read) · confidence: medium
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-143** `tests/unit/workspace/templates.test.ts:103` › `-` — `resolveTemplate` with an override under `<sddDir>/_templates/full/` returns `source: override` (lines 109-112); a unit test of the resolution, not of the upgrade
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-144** `tests/integration/cli/template.test.ts:48` › `-` — `template show` and `template list` with overrides (lines 48-155), including the symlink case at line 92; covers C002-REQ-513 and C002-REQ-514, not the upgrade
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-145** `src/workspace/upgrade.ts:199` › `upgradeToFull()` — the message "upgrade would change the change's content; nothing was changed" appears in no file under `tests/` (grep of `would change the change` and `nothing was changed` over the repository finds this line and an unrelated archived spec table), so no test exercises the rollback
  - layer: grep · confidence: medium
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-146** `tests/integration/chg006/C006-TS-116.test.ts:36` › `-` — two rows on `10-spec/10-context/problem-and-goals.md`: the title line replaced (line 25) and a `generator:` line added before the closing fence (line 30); both positions are inside what `frontmatterOf` keeps; the file is uncommitted (`git status`); fails 2/2 per `D-001`, not re-run
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; the failure is the text of `D-001`
- **E-147** `tests/integration/chg006/C006-TS-115.test.ts:23` › `-` — `change new` for `full` and `lite` with an override of `change.md` and a line holding the key; passes 3/3 per `D-001`, not re-run; uncommitted
  - layer: grep (Read) · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; the pass is the text of `D-001`
- **E-148** `plugins/architect/scripts/sdd.mjs:14193` › `-` — the bundled `changeProfile` calls `upgradeToFull(dir2)` with one argument; the function is defined at line 11284 with `tpl = {}`; the bundle is tracked, so it must be rebuilt after a `src/` fix
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-149** `plugins/architect/scripts/sdd.mjs:14290` › `-` — the `change profile` row; a grep of `plugins/architect/` for `change profile` finds the bundle (lines 11176, 11870, 14290) and no command, skill, agent or template text
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-150** `src/model/archive-task.ts:18` › `-` — `git diff --stat 403a71e HEAD -- src plugins/architect/templates` lists this file only (13 insertions, 5 deletions), so `upgrade.ts`, `templates.ts`, `change.ts`, `commands.ts` and the shipped templates are unchanged since the first survey
  - layer: grep · confidence: high
  - commit: 148613d · pattern: none
  - disclosures: ripwire failed: exit 127; the value came from the read-only `git diff --stat`, not from a search layer
