---
id: "C006-PLAN-IMPACT"
artifact: plan/evidence
change: "CHG-006"
phase: 20-plan
status: draft
---
# CHG-006 — Impact: blast radius, regression set, hotspots, fixture reuse

Scope: step 3 (Impact) of `20-plan`. Targets: `liteMarked` in `src/model/archive-task.ts` (code and header comment), its two
callers, the tracked bundle `plugins/architect/scripts/sdd.mjs`, the skill line
`plugins/architect/skills/interview-protocol/SKILL.md:89`, and the test fixtures that the new tests of
`tests/integration/chg006/` reuse. Commit: `0be4891` (HEAD). The ideation survey (E-01 … E-45, `403a71e`) and the spec evidence
(E-46 … E-70, `3f72832`) stand: `git diff --stat 3f72832 HEAD -- src tests plugins scripts docs package.json evals` prints
nothing, so no entry of either file has drifted. This file continues at E-71. Scenarios are those of
`../10-spec/spec.md` (C006-TS-101 … C006-TS-117 and C006-TS-119; C006-TS-118 is retired).

Layers: ripwire absent (`ripwire --version` exit 127, command not found), so `--callers`, `--impact` and `--test-gate` were
not available and every entry carries `ripwire failed: exit 127`; the test reach is by grep of `tests/` and by reading the
fixtures, not by `--test-gate`. Serena (layer 2) answered `find_referencing_symbols` for `liteMarked`, `tasks`,
`preconditionTasks` and `archiveBlockers` (lines 0-based in the raw result, +1 here). Grep, glob and Read answered for tests,
scripts, JSON and Markdown (layer 4, matches read to confirm). LSP and ast-grep not used (Serena answered; no syntactic-shape
question). No test was run and no source file was edited.

## Blast radius

**Changed symbol.** One function, `liteMarked` (E-71). `fullMarked` (the same file) keeps its code (C006-REQ-102).

**Direct callers: 2** (Serena, every reference found; no test file imports the module, E-56):

| Caller | Line | Reader | Entry points that reach it |
|---|---|---|---|
| `preconditionTasks()` | `src/archive/plan.ts:106` (import `:8`) | archive preconditions | `archiveBlockers()` (E-74), then `planArchive()` (E-75), then `sdd archive`, with and without `--dry-run` (`src/cli/commands.ts:507`) |
| `tasks()` | `src/lint/spec.ts:325` (import `:4`) | LINT-TASK-005 | `tasks()` (E-76) feeds ten rule files and the trace matrix; only LINT-TASK-005 reads `archiveTask` (E-05), reached by `lintWorkspace()` (E-77): `sdd lint`, the lint step of `sdd gate show` and `sdd gate approve`, the post-write hook, the MCP file tool |

**Transitive reach.** By callers, nine hops end in four command families and two hook or server entries. By effect, the
change reaches two behaviours only: whether `sdd archive` skips a lite task as a blocker (ERR-CLI-009, E-06), and whether
LINT-TASK-005 counts a lite task (E-05). The other rules that call `tasks()` (`hand-002`, `task-001` … `task-004`, `tr-06`,
`tr-07`, `tr-11`, `tr-15`, `src/trace/matrix.ts`, E-76) read other fields of `TaskInfo` and do not change. Reach count:
2 direct callers, 1 effective rule (LINT-TASK-005), 1 effective precondition (`archiveBlockers`), 5 entry-point families
(`sdd archive`, `sdd lint`, `sdd gate`, post-write hook, MCP file tool). A value that today reads marked and will not
(`tr*ue`) or the reverse (`_true_`) is the only behaviour delta (spec, Cross-cutting concerns; no test row and no workspace
plan holds one, E-62, E-63).

**Header comment.** The module header (`src/model/archive-task.ts:1-4`) and the doc comment of `liteMarked` (`:16`) restate the
clause that C006-REQ-101 replaces (E-65); comments carry no code reach, but the implementer must rewrite them with the function.

**What else reads the bundle `plugins/architect/scripts/sdd.mjs`** (it holds `liteMarked` and both uses, E-78). Every consumer
below reads the committed file, not `src/`:

| Consumer | Evidence | Effect of a rebuilt bundle |
|---|---|---|
| 98 test files (306 `runBundled` occurrences, among them the archive tests and all fixtures that spawn the CLI) | E-81 | tests see the new rule only after `npm run build`; this is why `C006-NFR-001` and `C006-DOD-001` order the build first |
| Plugin hooks `guard-path`, `guard-bash`, `hook post-write` (post-write runs the lint, so LINT-TASK-005) | E-82 | every installed plugin runs the bundle of the plugin folder |
| Plugin `.mcp.json` (Serena launcher through `sdd.mjs serena-launch`) | E-83 | launcher only; no marker code path |
| `scripts/package.mjs:137` (npm tarball stage), `scripts/check/tarball.mjs:30` | E-84 | the `architect-sdd` tarball carries the new rule at the next package build |
| `scripts/generate/reader.ts:142` (bytes for the Copilot `cli_copy`) | E-85 | generated Copilot package gets the bundle bytes at the next `npm run generate`; OpenCode package takes no copy |
| `scripts/check/encoding.mjs:24` (runs the bundle, scans what it writes) | E-86 | check step `encoding` runs the new code |
| `tests/integration/chg005/C005-TS-131.test.ts:10` (scans every file of the plugin folder, the bundle included, for plugin-path forms) | E-87 | a rebuilt bundle must not carry a `<plugin-root>` form |

**Generated packages.** `dist/` is untracked; `npm run generate` writes the OpenCode and Copilot packages from the plugin
(skill text as text, bundle as bytes). The skill edit reaches `dist/copilot/skills/interview-protocol/SKILL.md:89`,
`dist/opencode/.opencode/skills/interview-protocol/SKILL.md:89` and the two inlined conductor bodies at the next generate (E-67);
five `dist/architect-<version>/` copies, 217 stored eval transcripts and two installed copies outside the repository are history
(E-67, E-68). The tracked bundle does not change for the skill edit.

**Hash and lookup code stay unchanged** (`src/gate/hash.ts`, `src/cli/commands.ts` lookup, `src/lint/engine.ts` selection,
`src/workspace/templates.ts`): no blast radius from CHG-006, only the new tests (C006-REQ-103 … C006-REQ-106).

## Regression set

`ripwire --test-gate` was unavailable (exit 127); the set below is by grep of `tests/` for the construct, confirmed by reading
(layer grep, confidence medium unless the row cites a read). The runner is `node:test` through `scripts/test.mjs`, not
vitest: a positional argument is a substring of the test file path (E-44, `scripts/test.mjs:34-40`). The runner does not
rebuild the bundle, so run `npm run build` first. `scripts/test.mjs` deletes and rewrites its output folder on each run, so
run the groups one after another, not in parallel.

| # | Group | Files that must stay green | Why they reach the targets | Command (after `npm run build`) |
|---|---|---|---|---|
| R1 | Marker, archive | `tests/integration/chg005/C005-TS-134 … C005-TS-140.test.ts` (seven files; `C005-TS-139` lite marked, `C005-TS-140` lite unmarked, `C005-TS-134`, `C005-TS-136` and `C005-TS-137` full), `tests/integration/cap09/TS-914 … TS-922.test.ts` (nine files), `tests/integration/cap09/TC-1131-archive-resume.test.ts` | all build the workspace with `archiveWorkspace()`/`archiveCase()` and spawn `sdd archive` through the bundle (E-57, E-89) | `node scripts/test.mjs C005-TS-134 C005-TS-135 C005-TS-136 C005-TS-137 C005-TS-138 C005-TS-139 C005-TS-140 cap09/TS-914 cap09/TS-915 cap09/TS-916 cap09/TS-917 cap09/TS-918 cap09/TS-919 cap09/TS-920 cap09/TS-921 cap09/TS-922 cap09/TC-1131` |
| R2 | Marker, lint | `tests/integration/chg005/C005-TS-144.test.ts` (lite section 5 holds `` `**TRUE**` ``, E-60), `C005-TS-145.test.ts`, `tests/unit/lint/spec-facts.test.ts`, check step `fixtures` (`tests/unit/lint/fixtures`, the LINT-TASK-005 fixture folders, full profile) | in-process lint through `tasks()` (E-60, E-76); sees `src/` without a build | `node scripts/test.mjs C005-TS-144 C005-TS-145 unit/lint/spec-facts` and `node scripts/check.mjs --steps fixtures` |
| R3 | Hash | `tests/integration/chg005/C005-TS-167 … C005-TS-171.test.ts`, `C005-TS-176 … C005-TS-179.test.ts`, `tests/integration/cap08/TS-805`, `TS-806`, `TS-807`, `TS-816` | `phaseHash`, `sdd task set`, `sdd stale check` over `liteChange()`; `C005-TS-169` pins the golden hash `sha256:c9c7849f…` of `tests/fixtures/fx-bootstrap-g1`; `src/gate/hash.ts` is unchanged, so these must pass without edit (E-90) | `node scripts/test.mjs C005-TS-167 C005-TS-168 C005-TS-169 C005-TS-170 C005-TS-171 C005-TS-176 C005-TS-177 C005-TS-178 C005-TS-179 cap08/TS-805 cap08/TS-806 cap08/TS-807 cap08/TS-816` |
| R4 | Lookup (L4 neighbours) | `tests/integration/chg005/C005-TS-146 … C005-TS-150.test.ts`, `C005-TS-166.test.ts` (`C005-TS-148` is the only existing L4 test, E-27) | `archivedChange()` and `runBundled` over `lookupChange()` and the lint's own selection | `node scripts/test.mjs C005-TS-146 C005-TS-147 C005-TS-148 C005-TS-149 C005-TS-150 C005-TS-166` |
| R5 | Templates, `{{VERSION}}` | `tests/integration/chg005/C005-TS-114`, `C005-TS-115`, `C005-TS-117`, `C005-TS-118`, `C005-TS-119` (lite `change new` and the install line), `tests/integration/cli/template.test.ts` (override pattern), `tests/unit/workspace/templates.test.ts` (renders every shipped template, no placeholder left, `:56-60`), `tests/integration/cap01/TS-125.test.ts` and `TS-126.test.ts` (`change profile … full`) | `renderTemplate`, `createChange`, `planUpgrade` are not changed; the new tests add rows beside them | `node scripts/test.mjs C005-TS-114 C005-TS-115 C005-TS-117 C005-TS-118 C005-TS-119 cli/template.test unit/workspace/templates cap01/TS-125 cap01/TS-126` |
| R6 | Pre-phase log | `tests/integration/chg005/C005-TS-111.test.ts` (edited by C006-DOD-002: one added row), `C005-TS-175.test.ts` | `prePhaseChange()` and `lint()`; the three existing rows must stay green beside the added one | `node scripts/test.mjs C005-TS-111 C005-TS-175` |
| R7 | Skill text, size, wiring | `tests/integration/cap01/wiring.test.ts` (pins `## ` wiring heading at line 136, `:159`), `tests/integration/cap01/constructs.test.ts` (`:341`, lines 138 and 145), `tests/integration/cap06/structure-checks.test.ts` (`PER_SKILL` 24000, `:167`), `tests/integration/cap02/skills-portability.test.ts`, `tests/integration/cap02/TS-219.test.ts`, `tests/integration/cap02/question-variants.test.ts`, `tests/integration/cap11/TS-1126.test.ts`, `tests/unit/evals/questions.test.ts`; check steps `structure` (`scripts/check/size.mjs`) and `targets` (`scripts/check/targets/size.mjs`) | the skill file is read by all of them; one in-line word change at line 89 moves no pinned line (E-69, E-91) | `node scripts/test.mjs cap01/wiring cap01/constructs cap06/structure-checks cap02/skills-portability cap02/TS-219 cap02/question-variants cap11/TS-1126 unit/evals/questions C005-TS-131 C005-TS-132 C005-TS-133` and `node scripts/check.mjs --steps structure,targets` |
| R8 | Whole gate | everything | DOD-G-02, C006-DOD-001, C006-DOD-003 (coverage 85.00% lines, 75.00% branches, E-92), C006-DOD-004 | `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` (C006-NFR-001 method), then `npm run check` (steps: typecheck, validate, build, tests, fixtures, encoding, structure, targets, tarball, coverage) |

Order for the implementer: R1 to R7 pass before and after the change of `liteMarked` with no test edited, because no existing
row changes meaning under the G-1 rule (E-62, E-63; the rule is stated in `../10-spec/spec.md`, Cross-cutting concerns). A
failure in R1 or R2 is therefore a real fault (a stale bundle, a fixture edit, C006-RISK-001), not an expected failure:
investigate it, and do not edit a test row. Of the new tests, 21 cases fail first and 120 pass on the first run (141 in all,
H7). The 21 are 20 marker rows and one skill-text scenario (rows read from `../10-spec/spec.md:241-351` and `:557-563`).

- **Marker rows that fail first (20), on the old rule at `src/model/archive-task.ts:18` (E-71).** Five rows each of
  C006-TS-101 and C006-TS-103: the three underscore rows and the two rows with an underscore inside asterisks, `**_True_**`
  and `** _true_ **` (the old rule removes only `*` and backtick, so these do not read as true). Five rows each of C006-TS-102
  and C006-TS-104: `**true*`, `` `true ``, `tr*ue`, ``tr`ue``, `*tr*ue*` (the old rule removes every `*` and backtick, so
  these read as true). They pass after C006-T-001 changes `liteMarked`.
- **Skill-text scenario that fails first (1).** C006-TS-117 fails until C006-T-006 changes line 89 of the skill: the line
  still reads "Rounds are numbered from 1 per phase" and holds no "numbered from 1 per log file" (E-104). Its third
  assertion, "Count rounds per phase", already holds (`SKILL.md:121`). It does not depend on the bundle or on C006-T-001.
- **Tests of unchanged behaviour, which pass on the first run (120).** The 58 other marker rows of C006-TS-101 to C006-TS-104
  (the line-form rows and the values that the old rule reads the same way: E-71, E-105); C006-TS-105, C006-TS-106,
  C006-TS-107 and C006-TS-119 (full marker: the YAML 1.2 boolean read by `fullMarked`, E-106); C006-TS-108 to C006-TS-111
  (the hash and stale check drop exactly the four report-field texts, E-107); C006-TS-112 to C006-TS-114 (lookup rule L4,
  E-103); C006-TS-115 and C006-TS-116 (the `{{VERSION}}` substitution of C005-REQ-106); and the added row of C005-TS-111
  (C005-REQ-126, E-102). A failure of one of these on the first run is a departure of the code from its requirement, not an
  expected failure: the plan opens a defect and stops (C006-RISK-009).

R8 runs last.

## Hotspots

Churn by `git log` (ripwire `--hotspots` unavailable): none of the touched files is a hotspot by churn. The risk is in the
generated file and in the test machinery.

| # | Hotspot | Kind | Note | Evidence |
|---|---|---|---|---|
| H1 | Bundle staleness, the C005-RISK-002 pattern | risk | `npm run check` rebuilds the bundle but has no step that compares it with `src/`; archive and other spawning tests run the bundle, lint tests run `src/` in process, so one change can pass lint rows and fail archive rows until `npm run build`. C006-NFR-001 closes it with `git diff --exit-code` after a clean build. Commit the rebuilt bundle with the `src/model/archive-task.ts` change, as the C005 commits did | E-79, E-81, E-88, E-93 |
| H2 | Coverage-mode bundle left in the tree | risk | the `coverage` step rebuilds `plugins/architect/scripts/sdd.mjs` with an inline source map and restores it afterwards with `scripts/build.mjs`, also on failure; a run killed in between leaves a mapped bundle in the working tree. Never commit a bundle without re-running `npm run build`, and rerun the byte check | E-80, E-88 |
| H3 | Bundle in merge conflicts | churn | the bundle was rebuilt in nine commits of the 0.1.1 series; CHG-003, CHG-004 and CHG-007 are open and may touch `src/` too. Resolve a conflict in `sdd.mjs` by rebuilding, never by merging text | E-94 |
| H4 | Approval fixture: plan rewritten after approval | risk | `liteChange()` stores the approval of the default plan, and `placementCase()` overwrites `plan.md` afterwards, so the stored hash no longer matches. C006-TS-108 … C006-TS-111 need an approval of the rewritten plan (helper to write): re-record with `recordApproval` and the change.md line, as `liteChange()` does at `:107-128` | E-95, E-96 |
| H5 | Fixture edit with 17 test-file consumers | risk | `TaskSpec` and the marker lines in `tests/integration/cap09/archive-fixture.ts` serve 17 test files (7 + 1 + 9: `C005-TS-134 … C005-TS-140`, `TC-1131-archive-resume`, `TS-914 … TS-922`) and one helper, `tests/integration/chg005/archive-cases.ts`, through which the seven `C005-TS-13x` files import it; the marker-value parameter must be optional and leave `marked: true` writing `- **Archive task:** true` and `archive_task: true` byte for byte | E-57, E-89 |
| H6 | Fixture cannot write the spec's lines | risk | `archiveWorkspace()` writes `Status`, an optional marker, `Implements`, `Estimate`; the rows of C006-TS-101 and C006-TS-102 need arbitrary lines (subheading, fenced block, indented or plus bullet, two spaces after the dash). The marker-value parameter is not enough: a lines parameter or a hand-written plan is needed (ideation §5 allows "at most a marker-value parameter": decide in the plan) | E-57, E-89 |
| H7 | Temp-dir cost and leaks | risk | 140 cases of the spec (the Examples rows and the single scenarios of C006-TS-101 … C006-TS-117 and C006-TS-119) plus one added row of C005-TS-111 = 141 workspaces under `os.tmpdir()` (`sdd-cli-*` from `makeWorkspace`, `sdd-c005-lint-*` from `change002()`, which copies a whole lint fixture per row); 49 archive rows spawn two bundle processes each. A builder that throws after `makeWorkspace` and before the test's `try` leaks the folder (`prePhaseChange()` and `archivedChange()` throw on a failed command). P-01 memory: C: filled from `%TEMP%\sdd-*` leftovers on 2026-10-22; keep 2 GB free before long runs | E-97, E-98 |
| H8 | Fixture numbering differs from the spec | risk | `archivedChange()` is fixed to change 001 (task sections for 001), `liteChange()` to 004 with the task section for the first task at Status `todo`; C006-TS-112 … C006-TS-114 name 004 and that task. Build from `liteChange()` (copy `.sdd/004-x`), not from `archivedChange()`, or restate the number | E-96, E-99 |
| H9 | Lint fixture is a full change | risk | `change002()` copies the full-profile LINT-HAND-001 good fixture; a lite lint row rewrites `change.md` and drops `50-tasks` (pattern of `C005-TS-144`, lines 36-39) after the registry was rebuilt, so the registry is stale in those rows; filter findings by code `LINT-TASK-005`, as `C005-TS-144` does | E-60, E-100 |
| H10 | Two folders with one number and `status --write` | unverified | `rebuildRegistry` lists every folder (`src/workspace/status.ts:144`), so duplicates are listed; whether `sdd status --write` or `makeWorkspace` with `REBUILD` tolerates two folders of one number was not run. For C006-TS-112 and C006-TS-113 build the folders directly and do not call `status --write` | E-101 |
| H11 | Plugin-path scan reads the bundle | risk | C005-TS-131 scans the bundle for `<plugin-root>` forms; new code or strings must not add one | E-87 |
| H12 | Skill line pins | risk (low) | `wiring.test.ts:159` pins line 136 (the wiring heading) and `constructs.test.ts:341` pins 138 and 145; the edit of line 89 is in-line, so none moves. Keep it one line | E-69, E-91 |

## Fixture reuse per TS

Each row names the existing helper (path:line) the new test can reuse and what the plan must add. The folder
`tests/integration/chg006/` does not exist yet (glob: no file). Naming and file splits are the planner's decision.

| Scenario | Fixture and helper to reuse | Gap to fill | Build seen |
|---|---|---|---|
| C006-TS-101, C006-TS-102 (lite archive, 21 and 18 rows) | `archiveCase()` (`tests/integration/chg005/archive-cases.ts:9`, `.archive()` runs `sdd archive 004`, `.status()`, `.archivedExists()`, `.activeExists()`) over `archiveWorkspace({ lite: true, firstSeq: 1 })` (`tests/integration/cap09/archive-fixture.ts:92`); two done tasks plus the titled third task, as in `C005-TS-139.test.ts:8` | marker value and arbitrary lines in the third task section (H6); assertion helpers `ERR-CLI-009` naming the task are in `C005-TS-140.test.ts:15-17` and `C005-TS-136` | bundle: needs `npm run build` |
| C006-TS-103, C006-TS-104 (lite lint, 21 and 18 rows) | `change002()` and `lint()` (`tests/integration/chg005/lint-fixture.ts:26`, `:64`); the lite rewrite and section writer of `C005-TS-144.test.ts:34-49`; its `assertFinding` is local, so copy or export it | the value lines per row; `assertFinding` for the no-finding case: filter code `LINT-TASK-005` (H9) | in process: `src/` directly |
| C006-TS-105, C006-TS-106 (full archive, 3 and 7 rows) | `archiveCase()` with `marked: true` (`archive-fixture.ts:118` injects `archive_task: true` into `taskMd`, `tests/integration/workspace-fixtures.ts`); full rows of `C005-TS-134` and `C005-TS-137` | a value parameter for the frontmatter line (`True`, `TRUE`, `false`, quoted, `yes`, `tRUE`, `1`, empty) | bundle |
| C006-TS-107, C006-TS-119 (full lint, 7 and 2 rows) | `change002()` and `lint()`; the full test of `C005-TS-144.test.ts:20-32` (`taskMd("002", seq, "todo")` with the line inserted before `---`) | the per-row frontmatter line | in process |
| C006-TS-108, C006-TS-109 (end-of-file hash) | `liteChange()` (`tests/integration/chg005/lite-fixture.ts:89`), `litePlan()` (`:13`), `approvedHash()` (`:137`), `phaseStatus()` (`:132`); `sdd task set` through `runBundled` as in `C005-TS-167.test.ts:13`; `phaseHash()` in process or `sdd hash` bundled as in `C005-TS-167.test.ts:22`; `placementCase()` (`report-placement.ts:22`, tail `eof`) writes a final line feed, which these rows must not | writer of a plan that ends without a line terminator and an approval of that rewritten plan (H4); the plan of the spec ends with its second task section, `litePlan()` has `## Test mapping` after it | task set: bundle; hash: either |
| C006-TS-110, C006-TS-111 (report field forms, stale) | `liteChange()` and `placementCase([...], "mapping")` for the task section followed by `## Test mapping` (`report-placement.ts:22-27`); stale check as in `C005-TS-170.test.ts` and `C005-TS-171.test.ts` (`runBundled(["stale","check","004"])`, `phaseStatus`); hash rows modelled on `C005-TS-168.test.ts:17-43` | approval after the rewrite (H4) | stale check: bundle |
| C006-TS-112, C006-TS-113, C006-TS-114 (L4) | `liteChange()` for `.sdd/004-x` with the first task at Status `todo`; copy the folder to a second name (survey proposes `cpSync` of a folder, as `archivedChange()` does at `archived-fixture.ts:85`); `runBundled` and the `^ERR-CLI-002:` assertion of `C005-TS-148.test.ts:12`; the `snapshot()` helper (`archived-fixture.ts:55`) proves nothing was written | numbers and folder names of the spec (004, `csv-export`, `csv-import`; H8); no `status --write` (H10) | bundle |
| C006-TS-115 (override, `change new`, 3 rows) | `makeWorkspace` (`tests/integration/cli/helpers.ts:47`), `runBundled(["init"])`, `change new` as in `prePhaseChange()` (`prephase-fixture.ts:26-31`); the override writer `put()` (`tests/integration/cli/template.test.ts:21`); `PLUGIN_VERSION` (`handoff-section.ts:6`, equals `sdd --version`, `C005-TS-117.test.ts:13`) or `runBundled(["--version"])`; `createdChange()` (`handoff-section.ts:31`) | a copy of `plugins/architect/templates/<profile>/change.md` with the added line | bundle |
| C006-TS-116 (override, `change profile full`, 2 rows) | `change new --profile lite` then `change profile 001 full`, as `tests/integration/cap01/TS-125.test.ts:60-73`; `put()` for `.sdd/_templates/full/10-spec/10-context/problem-and-goals.md` (the shipped file exists) | the spec's Context line "CSV export context." in `10-spec/spec.md`; the two edits | bundle |
| C006-TS-117 (skill text) | file read of `plugins/architect/skills/interview-protocol/SKILL.md` through `repoRoot()` (`tests/helpers.ts`), the style of `plugin-text.ts:34-45` (`readFileSync` plus `split("\n")`) | the three assertions; no helper exists for this file | none (static text) |
| C005-TS-111 row (C006-DOD-002) | `ROWS` of `C005-TS-111.test.ts:11-15`; `prePhaseChange("full", "G2")` supports it (`prephase-fixture.ts:24-37`); `prePhaseLog("20-plan", "G2")` (`:50`); the scaffold makes the phase folders (`src/workspace/change.ts:78`) | one line in the array | log: in process; stale check: bundle |

## Evidence entries

Commit of every entry: `0be4891`. Every entry carries `ripwire failed: exit 127`.

### Blast radius

- **E-71** `src/model/archive-task.ts:17` › `liteMarked()` — still the one-line body of line 18 (`value.replace(/[*`]/g, "").trim().toLowerCase() === "true"`); the file has one commit, `616a4e0`, and no test imports it (E-56)
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-72** `src/archive/plan.ts:106` › `preconditionTasks()` — the lite branch calls `liteMarked(field(ARCHIVE_TASK_FIELD))`; the import is at line 8; Serena lists this and the lint call (E-73) as the only references, no test file
  - layer: serena · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw result and converted
- **E-73** `src/lint/spec.ts:325` › `tasks()` — the lite branch sets `archiveTask: liteMarked(...)` from the `Archive task` field; the import is at line 4
  - layer: serena · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw result and converted
- **E-74** `src/archive/plan.ts:127` › `archiveBlockers()` — the only reference to `preconditionTasks()`: a task that is not marked and neither `done` nor `dropped` is pushed as a blocker; its one caller is `planArchive()` (`src/archive/plan.ts:226`)
  - layer: serena · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw result and converted
- **E-75** `src/cli/commands.ts:507` › `planArchive()` — the one call of `planArchive` in `src/` (grep of `planArchive|archiveBlockers` over `src/`), made by the archive subcommand, so `sdd archive` with or without `--dry-run` is the whole archive reach
  - layer: grep · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-76** `src/lint/spec.ts:303` › `tasks()` — referenced by `src/lint/rules/hand-002.ts:27`, `task-001.ts:35`, `task-002.ts:18`, `task-003.ts:15`, `task-004.ts:51`, `task-005.ts:16`, `tr-06.ts:16`, `tr-07.ts:18`, `tr-11.ts:18`, `tr-15.ts:44`, `src/trace/matrix.ts:116` and `tests/unit/lint/spec-facts.test.ts:39`; only `task-005` reads `archiveTask` (E-05)
  - layer: serena · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines are 0-based in the raw result and converted
- **E-77** `src/lint/engine.ts:106` › `lintWorkspace()` — called at `src/cli/commands.ts:116` (`sdd lint`), `src/gate/gate.ts:46` (gate summary and approval), `src/hooks/post-write.ts:27` (post-write hook) and `src/mcp/tools/files.ts:58` (MCP file tool)
  - layer: grep · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-78** `plugins/architect/scripts/sdd.mjs:7754` › `liteMarked()` — the bundle holds the function at line 7754 and its two uses at lines 7971 and 11609 at HEAD (as E-64 at `3f72832`)
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; bundle line numbers move with the rebuild
- **E-79** `scripts/build.mjs:72` › `-` — `npm run build` writes the bundle with the first lines `#!/usr/bin/env node` and `// architect-plugin@<version> — sdd CLI. Generated by scripts/build.mjs; do not edit.` and the esbuild text; the version is read from `plugin.json` (line 15) and no timestamp or path is written, so the build is repeatable; lines 27-29 delete every other file in `plugins/architect/scripts/`
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; repeatability is read from the script, no two builds were compared
- **E-80** `scripts/test.mjs:154` › `buildMappedBundles()` — in coverage mode (`SDD_TEST_COVERAGE=1`, line 196) the same bundle path is rebuilt with an inline source map for the spawned processes
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-81** `tests/integration/cli/helpers.ts:24` › `runBundled()` — spawns `plugins/architect/scripts/sdd.mjs` (`CLI`, line 12); grep of `runBundled` over `tests/` counts 306 occurrences in 98 files (fixtures included)
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-82** `plugins/architect/hooks/hooks.json:7` › `-` — the plugin hooks run `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"` with `guard-path` (line 7), `guard-bash` (line 11) and `hook post-write` (line 17)
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-83** `plugins/architect/.mcp.json:14` › `-` — the plugin MCP configuration starts the Serena launcher through `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs` (`serena-launch`); no marker code path
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-84** `scripts/package.mjs:137` › `-` — `copyFileSync` of the plugin's `scripts/sdd.mjs` into the npm package stage; `scripts/check/tarball.mjs:30` lists `scripts/sdd.mjs` among the tarball entries
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-85** `scripts/generate/reader.ts:142` › `-` — `readFileSync` of the bundle bytes (`CLI_BUNDLE`, `scripts/generate/model.ts:53`) for a package whose table has `placement.cli_copy`; `scripts/generate/emit/copilot.ts:264` uses it, and ERR-GEN-007 (line 266) names a missing bundle
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-86** `scripts/check/encoding.mjs:24` › `-` — the check step `encoding` runs the bundle (`SDD` constant) and scans the files it writes for a BOM, CR bytes and invalid UTF-8
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-87** `tests/integration/chg005/C005-TS-131.test.ts:10` › `-` — `scanPluginPaths(plugins/architect)` must return `[]`; `scanPluginPaths` (`tests/integration/chg005/plugin-text.ts:17`) reads every file under the plugin folder, the bundle included, for the forms `<plugin-root>` and `<plugin>/scripts/sdd.mjs`; `C005-TS-132` and `C005-TS-133` use it too
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127

### Regression set

- **E-88** `scripts/check.mjs:66` › `-` — the `coverage` step calls `scripts/build.mjs` to restore the shipped bundles after the coverage run (comment at line 65), also when the tests fail; the steps `build` (line 38) and `tests` (line 39) run in that order and no step compares the bundle with `src/` (grep of `git diff|compare|stale bundle` over `scripts/check.mjs` finds only the comment of line 65)
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-89** `tests/integration/chg005/archive-cases.ts:9` › `archiveCase()` — files that import `archive-fixture.ts` or `archive-cases.ts` (grep): `C005-TS-134 … C005-TS-140` (seven), `archive-cases.ts`, `tests/integration/cap09/TC-1131-archive-resume.test.ts` and `TS-914 … TS-922` (nine): 17 test files plus the helper `archive-cases.ts`, 18 importing files in all (`archive-cases.ts` imports the fixture, `C005-TS-134 … C005-TS-140` import `archive-cases.ts`, `C005-TS-136` also imports the fixture, the ten cap09 files import it directly); each of the 17 test files runs `sdd archive` through the bundle
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-90** `tests/integration/chg005/C005-TS-169.test.ts:9` › `-` — pins the golden hash `sha256:c9c7849fb7b87d1bbaca40bbdb5bc3be569788948de38b879c650621b0187401` of the `00-ideation` phase of `tests/fixtures/fx-bootstrap-g1`; the hash tests that reach `phaseHash` (grep of `phaseHash|dropReportFields|normalizeLitePlan` over `tests/`) are `C005-TS-168`, `C005-TS-169`, the fixtures `lite-fixture.ts`, `archived-fixture.ts`, `prephase-fixture.ts`, and `tests/integration/cap08/TS-805`, `TS-806`, `TS-807`, `TS-816`, `gate-fixture.ts`; `C005-TS-167`, `C005-TS-170`, `C005-TS-171`, `C005-TS-176 … C005-TS-179` reach it through the bundle and `liteChange()`
  - layer: grep · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-91** `tests/integration/cap06/structure-checks.test.ts:167` › `-` — asserts `PER_SKILL` equals 24000; the size rule is `scripts/check/size.mjs:7` (step `structure`) and `scripts/check/targets/size.mjs:9` (step `targets`, inlined skill per agent); the wiring test pins line 136 of the interview-protocol skill (`tests/integration/cap01/wiring.test.ts:159`)
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-92** `scripts/check/coverage.mjs:14` › `MIN_LINES` — the thresholds of C001-NFR-502 are 85.00% lines and 75.00% branches over `src/` (header line 6); a test-only variable can raise them
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127

### Hotspots

- **E-93** `.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:1207` › `-` — the row C005-RISK-002: a `src/` task commits without the rebuilt bundle, and `npm run check` does not compare the bundle with `src/`, so the plugin ships stale code
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-94** `plugins/architect/scripts/sdd.mjs:1` › `-` — `git log --oneline -n 12` of the file lists twelve commits, nine of them the 0.1.1 series (`deb770b`, `703c866`, `616a4e0`, `dd5919a`, `71588e1`, `44f54ae`, `5a82bd5`, `ec447bb`, `1ea5f2a`); the same log for `src/model/archive-task.ts` lists one commit (`616a4e0`), for `tests/integration/cap09/archive-fixture.ts` two (`44f54ae`, `5ced824`) and for the interview-protocol skill six (latest `75ee6e5`)
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git log`, not a search layer
- **E-95** `tests/integration/chg005/lite-fixture.ts:89` › `liteChange()` — approves `20-plan` with the hash of the default `litePlan()` (lines 107-128: `phaseHash`, `change.md`, `recordApproval`); the plan is rewritten after that by `placementCase()` (`tests/integration/chg005/report-placement.ts:28`), whose rows compare lines only, not hashes
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-96** `tests/integration/chg005/lite-fixture.ts:13` › `litePlan()` — the task sections are the first task at Status `todo` (or the given status) and the second task, the archive task marked `true`; `## Test mapping` follows the second task, so a plan that ends with a task section needs a rewrite; the change number is 004 (`DIR`, line 11)
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-97** `tests/integration/cli/helpers.ts:47` › `makeWorkspace()` — creates `sdd-cli-*` under `os.tmpdir()` and returns `cleanup` with `maxRetries: 10, retryDelay: 200` (Windows locks); the builder throws before the caller's `try` in `tests/integration/chg005/prephase-fixture.ts:28` and `tests/integration/chg005/archived-fixture.ts:64` when a command fails
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-98** `tests/integration/chg005/lint-fixture.ts:27` › `change002()` — creates `sdd-c005-lint-*` and copies the whole `tests/lint-fixtures/LINT-HAND-001/good/.sdd` per call (`cpSync`, line 28), then renumbers every file (line 31)
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-99** `tests/integration/chg005/archived-fixture.ts:60` › `archivedChange()` — builds change 001 "Coupon codes" (task sections for 001 and 075 at Status `done`) under `.sdd/_archive/001-coupon-codes`, through three bundle runs and a `status --write`; it fixes number and slug, so it does not fit the 004 scenarios of C006-TS-112 … C006-TS-114
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-100** `tests/integration/chg005/lint-fixture.ts:46` › `change002()` — writes the rebuilt `registry.json` before the caller rewrites `change.md` and `plan.md`, so a lite lint row of the `C005-TS-144` pattern runs on a stale registry; that test filters the findings by code
  - layer: grep (Read) · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; the effect on other findings was not run
- **E-101** `src/workspace/status.ts:144` › `rebuildRegistry()` — maps `listChanges(sddDir)` to one entry per folder, so two folders with one number give two entries; whether the other commands that read the registry tolerate that was not executed
  - layer: grep · confidence: low
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; inference from reading, not run
- **E-102** `src/workspace/change.ts:78` › `createChange()` — creates `00-ideation`, `10-spec` and `20-plan` for both profiles, so a pre-phase log can be written for a full change at G2 (the added row of C005-TS-111) without extra directories
  - layer: grep · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-103** `src/cli/commands.ts:235` › `lookupChange()` — rule L4 for the number-argument path (`resolveChange` at line 376 for `--change`, `changeOfId` at line 208 for a full ID, `defect add` keeping its own lookup at lines 211-214); `src/lint/engine.ts:125` holds the lint's own copy; both give ERR-CLI-002 for more than one folder at the deciding step, as the cases of C006-TS-112 and C006-TS-113 need
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127

### Order of failure (added for critic finding CR-29)

- **E-104** `plugins/architect/skills/interview-protocol/SKILL.md:89` › `-` — the line reads "Rounds are numbered from 1 per phase; the date is today's date." and no line holds "numbered from 1 per log file" (grep of the file for `per phase|per log file` finds line 89 and the fatigue-guard line 121 "Count rounds per phase"), so the first two assertions of C006-TS-117 fail until C006-T-006 and the third already holds
  - layer: grep (Read) · confidence: high
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; no test was run
- **E-105** `src/model/blocks.ts:42` › `-` — the field line pattern `^\s*[-*] \*\*name:\*\*\s?value$` accepts leading white space and both bullets, matches the name by lower-cased comparison (`src/model/graph.ts:161`, `src/archive/plan.ts:105`) and never reads inside a fence (the loop at `:80-94` returns while a fence is open), and a `+` bullet or two spaces after the dash do not match; so the line-form rows of C006-TS-101 to C006-TS-104 give the result the spec expects on the old code, and only the value rows named in the order paragraph differ
  - layer: grep (Read) · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; reasoned by reading the code, no row was run
- **E-106** `src/model/archive-task.ts:13` › `fullMarked()` — returns `frontmatter?.["archive_task"] === true`; the frontmatter is parsed by the `yaml` package default (`src/model/frontmatter.ts:35`), which reads `true`, `True` and `TRUE` as booleans and `"true"`, `yes`, `tRUE`, `1` and an empty value as other types, so the rows of C006-TS-105 to C006-TS-107 and C006-TS-119 pass on the old code
  - layer: grep (Read) · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; the `yaml` default schema was not run, inferred from the package's YAML 1.2 core schema
- **E-107** `src/gate/hash.ts:45` › `dropReportFields()` — drops a line of a task section only when it starts with one of the four exact texts of line 42 (so `- **Status:**done` is dropped and `* **Status:** done` is kept), and `src/tracking/task.ts:110` (`setLiteField`) splits and joins on `\n` without adding a terminator, so a plan without a final line terminator keeps hashing the same: C006-TS-108 to C006-TS-111 pass on the old code
  - layer: grep (Read) · confidence: medium
  - commit: 0be4891 · pattern: none
  - disclosures: ripwire failed: exit 127; reasoned by reading the code, no row was run

## Revision D-001 (2026-11-23)

Added when `20-plan` was reopened for the second `src/` change of this change: `sdd change profile <NNN> full` honours
`.sdd/_templates/full/` overrides (C006-REQ-108 to C006-REQ-110; scenarios C006-TS-120 to C006-TS-129; defect `D-001`). The
sections above are not rewritten; the dated notes below correct them. Entries continue at E-151 (the highest number used in
this change was E-150, in `../00-ideation/evidence/baseline-survey.md`). The code facts of that survey (section "Revision
D-001", Answers 1 to 4, E-108 to E-150) are used by reference and not repeated; this section adds what planning needs.

**Method.** Commit surveyed: `9d9522e` (HEAD). `git diff --stat 148613d HEAD -- src plugins tests scripts` prints nothing
(E-161), so every line number of E-108 to E-150 still holds, and the survey was re-read at the call sites that matter. Since
`0be4891` (the commit of the section above) 14 commits landed (E-160): the code of the first `src/` change, the tests of the
tasks one to four and six, the full row of `C005-TS-111`, the skill line, two gate rows. Layers: ripwire absent
(`ripwire --version` exit 127, command not found), so every entry carries `ripwire failed: exit 127`. Serena (layer 2) answered
`find_referencing_symbols` for `upgradeToFull` and `resolveTemplate` (raw lines 0-based, converted here). Grep, Glob and Read
answered for tests, templates, bundle and Markdown (layer 4, matches read). LSP and ast-grep not used (Serena answered; no
syntactic-shape question). No test was run, no build was run, no source file was edited. Every "fails first" and "passes
first" below is read from the code against the text of the scenario; it is inference unless an entry says it was run, and
none was.

### Dated notes: statements of the present file that no longer hold (2026-11-23)

Originals stay as written; the right column is the present state.

| # | Original (place in this file) | Present state |
|---|---|---|
| N1 | Scope paragraph: "Commit: `0be4891` (HEAD)"; "no entry of either file has drifted" since `3f72832` | HEAD is `9d9522e`; `git diff --stat 0be4891 HEAD` lists 24 files (E-160). Drifted entries: E-71 (the body of `liteMarked` was rewritten by `a607915`), E-78 (bundle lines: the function stays at 7754, its uses are now at 7974 and 11612, E-159), E-94 (commit counts of the bundle and of `archive-fixture.ts` grew). The survey entries E-01 to E-45 and E-46 to E-70 are not re-checked here |
| N2 | "Changed symbol. One function, `liteMarked`" (Blast radius); "Targets" in the scope paragraph | the change now has a second `src/` target: the template options that `upgradeToFull` receives (E-151 to E-153). `liteMarked` is done and committed |
| N3 | "Hash and lookup code stay unchanged (`src/cli/commands.ts` lookup, …)" | the lookup code of `src/cli/commands.ts` stays; the file itself may now change at line 428 (E-151). `src/workspace/upgrade.ts` is a possible target (E-152); `src/workspace/templates.ts` stays (resolution and confinement, ideation §4.2 item 6) |
| N4 | R5: "`renderTemplate`, `createChange`, `planUpgrade` are not changed; the new tests add rows beside them" | `renderTemplate`, `createChange`, `resolveTemplate` stay; `changeProfile` or `upgradeToFull` changes, and `planUpgrade` receives other options (E-151 to E-153). R5 stays in the set and R9 and R10 are added below |
| N5 | "Order for the implementer": "Of the new tests, 21 cases fail first and 120 pass on the first run (141 in all, H7)" | historical: the marker rows and the skill row now pass on the committed code; `C006-TS-115` 3 of 3 pass and `C006-TS-116` 2 of 2 fail per `D-001` (E-174, E-175; not re-run here). The first-run counts of the 98 new cases are in the table below |
| N6 | H5 and H6 (fixture edit, fixture cannot write the spec's lines), H4 (approval of a rewritten plan) | resolved by the first `src/` change: `archive-fixture.ts` has its optional marker-value parameter (9 changed lines), `tests/integration/chg006/plan-lines.ts` and `plan-approval.ts` exist (E-160). None of the three bears on the upgrade tests |
| N7 | H7: "141 workspaces", "49 archive rows spawn two bundle processes" | with the 98 cases of `C006-TS-120` to `C006-TS-129` the temporary workspaces are 239 (the two rows of `C006-TS-116` are inside the 140); each new case spawns the bundle at least three times (H14) |
| N8 | Fixture reuse paragraph: "The folder `tests/integration/chg006/` does not exist yet (glob: no file)" | it holds 20 files: 18 scenario files (`C006-TS-101` to `C006-TS-117`, `C006-TS-119`; `C006-TS-115` and `C006-TS-116` untracked) and 2 helpers (E-160, E-174) |
| N9 | Scope paragraph: "Scenarios are those of `../10-spec/spec.md` (`C006-TS-101` … `C006-TS-117` and `C006-TS-119`)" | the set also holds `C006-TS-120` to `C006-TS-129`, 98 cases (E-177) |
| N10 | R8 and H1 describe one rebuilt bundle | the bundle is rebuilt a second time: the commit of the code that gives the upgrade the override folder must carry the rebuilt `plugins/architect/scripts/sdd.mjs` (H13); `C006-NFR-001` covers it ("for the code changes of G-1 and G-6") |
| N11 | Plan text (not this file): Strategy rule 1 "`C006-T-001` is the only task that changes `src/`", and `C006-T-005` "unchanged: `src/workspace/upgrade.ts`", "no `src/` change" | not true after `D-001`; for the plan author to revise (survey § Revision D-001, Answer 3 lists these places). Listed here because the impact decides the order of rows below |

### Blast radius of the upgrade change (second `src/` change)

Facts of the survey, by reference: path of the command (E-108 to E-114), callers (E-109, E-115, E-116), the bundle (E-148,
E-149), what the upgrade takes from a template (E-118 to E-120), refusal and rollback (E-121 to E-125), confinement
(E-126). Re-read at HEAD:

- **Direct callers of `upgradeToFull`: 1**, `changeProfile()` at `src/cli/commands.ts:428` (Serena: this reference and the
  import at line 13; E-151). **`planUpgrade`: 1** (`src/workspace/upgrade.ts:177`, not exported). **`resolveTemplate`: 3** in
  `src/` (`change.ts:76`, `upgrade.ts:120`, `template-cmd.ts:26`) plus the unit test (E-156). None of the three changes in
  behaviour.
- **Entry points that reach the upgrade: 1** command row (`change profile`, bundle line 14290, E-159), with `sdd change profile
  <NNN> full` the only form that reaches `upgradeToFull`; plus one in-process path, the `COMMANDS` loop of
  `tests/integration/cli/frontend.test.ts:157` (E-158). No hook, agent, skill, MCP tool or script calls it (E-149).
- **Effect by behaviour.** For a repository with no `.sdd/_templates/full/` files, none (inference, E-152: `resolveTemplate`
  tries the override folder first and falls through to the shipped folder when no file is there, `templates.ts:144-148`). For a
  repository with overrides of any of the 14 read paths: the frontmatter lines and the first `# ` line of those files (survey
  Answer 2). The other 32 of the 46 shipped full templates stay unread (E-166).
- **New refusal path.** An override can now reach the comparison of `upgradeToFull` (E-153): ERR-CLI-016, exit 3, rollback
  (C006-REQ-110). Both are existing code (E-121); no code of the refusal changes.
- **Bundle consumers** of the rebuilt `sdd.mjs`: the table "What else reads the bundle" above applies unchanged (E-81 to E-87),
  and the bundle text that changes is, by reading, the `changeProfile` call or the default of `upgradeToFull` (E-159;
  inference until the diff exists).
- **Churn.** `src/workspace/upgrade.ts` has one commit (`5873bae`); `src/workspace/templates.ts` three; `src/cli/commands.ts`
  many (latest `5a82bd5`, E-176). CHG-003, CHG-004 and CHG-007 are open and may touch `src/cli/commands.ts`: a conflict there
  is resolved by rebuilding the bundle (H3).

**Facts that bear on where the override folder is supplied** (no choice made; for the plan author):

1. The only call site, `commands.ts:428`, has `ctx.root` in scope, and `changeNew` passes `join(ctx.root, ".sdd")` to
   `createChange` three lines of the same file above (`:413`; E-151, E-154).
2. `upgradeToFull(dir, tpl = {})` already takes `TemplateOptions` (`upgrade.ts:175`) and hands it unchanged to
   `planUpgrade` and to `resolveTemplate` (`:120`); `TemplateOptions.sddDir` exists (`templates.ts:31`; E-152, E-153).
3. `dirname(dir)` equals `join(ctx.root, ".sdd")` on every branch that gives `dir`: `lookupChange` returns
   `join(ctx.root, ".sdd", folder)` (`:237`) and `resolveChange` returns `join(ctx.root, ".sdd", inside or only)`
   (`:383`, `:384`) (E-155).
4. `createChange` builds `tpl` from its `.sdd` parameter inside the function (`change.ts:75`, E-154); `template-cmd.ts` finds
   the root from the working folder and passes `sddDir` (E-114). So the repository has both patterns.
5. No test imports `upgradeToFull` or `planUpgrade` (E-157): whichever file is edited, the tests reach it through the bundle
   (`cap01/TS-125.test.ts`, the scenarios of this section) and, for `changeProfile` only, through the in-process loop
   (E-158). The test reach of the two places is the same.
6. The comparison, the rollback and ERR-CLI-016 are inside `upgradeToFull` (`upgrade.ts:185-207`) and do not change with
   either place; C006-TS-127 and C006-TS-129 test them through the command.
7. A one-line change adds at most one line to the coverage of `src/` (thresholds 85.00% lines, 75.00% branches, E-92); the new
   tests run the bundle, and the coverage step maps the bundle back to `src/` (E-80).
8. The in-process loop runs `change profile 004 full` on `minimalChange()` with no lite file, so the upgrade resolves no
   template there and the row does not depend on the place (inference, E-158).

### What fails first on the current code, per scenario (by reading)

Cause on the current code: `changeProfile` calls `upgradeToFull(dir)` (E-151), so `tpl` is `{}` and `resolveTemplate("full", …)`
never looks in `.sdd/_templates/full/` (E-153): the written files hold the shipped frontmatter and title. Expected lines
of the passing rows are the shipped ones (E-165).

| Scenario | Rows | Fail first | Pass first | Reading |
|---|---|---|---|---|
| `C006-TS-120` | 15 | 15 | 0 | every row asserts `house_style: csv` and `# House title` from the override; the shipped file holds neither. Row 15 (the link inside the override folder) fails the same way |
| `C006-TS-121` | 27 | 0 | 27 | rows 1 to 13 (override of `20-plan/10-strategy.md` only) and rows 14 to 27 (no override) expect the shipped `artifact:` line and title tail of each of the 13 or 14 files (E-165); a code that ignores overrides gives exactly those. The rows guard the fix: they fail after it if an override leaks into another file |
| `C006-TS-122` | 4 | 0 | 4 | the override is never read, so the shipped template is used in all four. After the fix, rows 1 to 3 rely on `isFile` and `confined` skipping the candidate (`templates.ts:146`) and row 4 on the unrendered key `CAP-{{NN}}-{{SLUG}}`, so the house file under `CAP-01-export-to-csv` is not a candidate |
| `C006-TS-123` | 11 | 1 | 10 | the code replaces every `status:` line of the template text by the lite status (`upgrade.ts:68`) and takes `draft` when the lite value is no string (`:39`), so rows 1 to 7, 9, 10, 11 give the expected single line from the shipped template. Row 8 expects two `status:` lines from a two-line override; the shipped template has one, so it fails |
| `C006-TS-124` | 13 | 13 | 0 | each row expects parts of the house template; the shipped file gives its own frontmatter and title in every row, including rows 5 and 6 (no part expected) |
| `C006-TS-125` | 3 | 2 | 1 | rows 1 and 2 (LF and CRLF lite file, house template) expect `# House title`; row 3 (no override) expects the shipped title and the eight moved lines, which the code writes (`upgrade.ts:121`, E-162) |
| `C006-TS-126` | 1 | 1 | 0 | expects `house_style: csv` and `# House title` once in `10-spec/00-index.md` |
| `C006-TS-127` | 13 | 13 | 0 | each row expects exit code 3 and ERR-CLI-016; the upgrade with the shipped templates passes the comparison and exits 0. The rows' pre-existing files (`80-traceability.md`, `30-nfr/nfr.md`) are rewritten by the upgrade, so the "same files, same lines" assertion would fail too |
| `C006-TS-128` | 10 | 9 | 1 | row 7 (body line with a new ID, "holds no `C001-REQ-909`") passes vacuously: the shipped file never holds it. The other nine expect lines taken from the override |
| `C006-TS-129` | 1 | 1 | 0 | the Given step needs a refusal; the first run exits 0 and upgrades, the second prints "already full" and the file holds the shipped title |
| **Total** | **98** | **55** | **43** | with `C006-TS-116` (2 fail first) the set that must turn from red to green is 57 rows; the 43 pass-first rows are guards that must stay green |

An implementer who sees other counts on the first run before the fix has a stale bundle or a changed fixture, or the
table, which was not run, is wrong for that row: C006-T-010, step 3, says what to do and asks to report the counts, the
rows and the cause before the edit of step 4. After the fix and `npm run build`, all 98 and the two rows of `C006-TS-116` must pass.

**Rows whose pass after the fix rests on code read, not run** (the spec says so in `C006-REQ-109` and `C006-REQ-110`; each
failure there is a departure from the requirement, so the plan opens a defect and the scope of ideation §5 is
re-examined): `C006-TS-124` rows 7 to 13 (no closing fence, a `# ` line inside the frontmatter, indented status, first title
line, fenced title line, CRLF, byte order mark: `frontmatterOf` and `toLines`, E-119, E-162); `C006-TS-125` row 2 (CRLF lite
file); `C006-TS-127` rows 3, 4, 6, 7, 10, 11, 12, 13 (short and foreign IDs, backtick and quote spans, fenced lines,
`generated: true`: `graph.ts:97-106`, `:141-145`, `:227-237`, E-122 to E-124); `C006-TS-128` rows 4 to 10 (confidence
medium to low).

### Regression set for the upgrade change (commands)

`ripwire --test-gate` was unavailable (exit 127). The set is by grep of `tests/` for `change profile`, `upgradeToFull`,
`planUpgrade`, `_templates` and `resolveTemplate` (E-157, survey Answer 4), confirmed by reading. Same runner rules as R1 to
R8: `npm run build` first, groups one after another.

| # | Group | Files that must stay green | Why | Command (after `npm run build`) |
|---|---|---|---|---|
| R9 | Upgrade path | `tests/integration/cap01/TS-125.test.ts` (C001-TS-125: files, ID set, statements, tasks; empty override folder), `cap01/TS-126.test.ts` (lite refused, already full), `tests/integration/chg005/C005-TS-149.test.ts` (archived change refused before the body), `tests/integration/cli/frontend.test.ts` (in-process loop over `COMMANDS`, E-158), `tests/integration/chg006/C006-TS-115.test.ts`, `C006-TS-116.test.ts` | the only tests that reach `changeProfile` or the upgrade; `cap01/TS-125` and the loop are the two that catch a broken no-override case | `node scripts/test.mjs cap01/TS-125 cap01/TS-126 C005-TS-149 cli/frontend C006-TS-115 C006-TS-116` (arguments are path substrings; check that `cli/frontend` selects one file) |
| R10 | New scenarios | `tests/integration/chg006/C006-TS-120` to `C006-TS-129` | 98 cases; 55 fail first, 43 pass first (table above) | `node scripts/test.mjs C006-TS-12` (the substring selects `C006-TS-120` to `C006-TS-129` and nothing else) |
| R5 | Templates (unchanged group) | as listed above, `cli/template.test.ts` and `unit/workspace/templates` among them | `resolveTemplate`, `renderTemplate` and `createChange` do not change; these pin the resolution that the fix relies on (E-143, E-144) | the R5 command above |
| R8 | Whole gate | everything | `C006-NFR-001`: after `npm run build`, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` exits 0; `npm run check` | as above |

R1 to R4, R6 and R7 do not reach the upgrade; they run unchanged in R8. Order for the implementer: write the scenario files
first and run R10 before the fix (55 red, 43 green); change the code; `npm run build`; R10, R9, R5; `npm run typecheck`;
commit source, tests and the rebuilt bundle in one commit (H13); R8 runs last, in `C006-T-007`.

### Hotspots for the new tests

| # | Hotspot | Kind | Note | Evidence |
|---|---|---|---|---|
| H13 | Bundle staleness, second time | risk | all of `C006-TS-116` and `C006-TS-120` to `C006-TS-129` spawn the bundle (the Acceptance preface says so): they stay red until `npm run build` after the `src/` change, and `npm run check` does not compare the bundle with `src/` (E-88). The fix commit carries the rebuilt bundle (C005-RISK-002 pattern, E-93) | E-159, E-88, E-93 |
| H14 | Temporary workspaces and process cost | risk | 98 more cases, each `makeWorkspace` plus `init`, `change new`, `change profile` (three spawns; `C006-TS-129` four, `C006-TS-116` four with `--version`): about 300 spawns, not timed. Builders must run inside the `try` (plan Strategy rule 4): `prePhaseChange()` and `archivedChange()` throw before the caller's `try` and leak the folder (E-97). `C006-TS-121` repeats two states 13 and 14 times (one upgrade per row, each asserting one file). One test case per row is the plan's rule (Approach); whether rows that share a state share one run is for the plan author. P-01 memory: C: filled from `%TEMP%\sdd-*` leftovers on 2026-10-22; keep 2 GB free | E-168, E-173, E-177 |
| H15 | Link rows on Windows | risk | two rows need a folder link: `C006-TS-120` row 15 (link to a folder inside `.sdd/_templates/full/`, the override must be used) and `C006-TS-122` row 3 (link to a folder outside, the shipped template must be used). Precedents use `symlinkSync(target, link, "junction")`: `template.test.ts:92`, `tests/unit/io/paths.test.ts:63`, `tests/unit/io/repo-root.test.ts:101`; a junction needs no privilege on Windows and the type is ignored elsewhere, whereas file links need privilege and the repository gates them as a host capability (`tests/guards/fixture.ts:196`). Rules read from the precedents: the target must exist and be absolute; the parent of the link (`10-spec/`) must exist and the link path must not; put the outside folder inside the temporary root so `cleanup()` removes it; the resolution (`realPath`) follows junctions (E-170). The row-3 link name `10-context` replaces the folder that `put()` would create, so the link is made instead of, not after, the file writes | E-169, E-170 |
| H16 | Override files under `CAP-{{NN}}-{{SLUG}}` | risk | the override path holds literal braces: `.sdd/_templates/full/10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/<file>`; the shipped folder has the same name (E-166), so the name is valid on Windows and through `node:fs`. `C006-TS-122` row 4 writes the house file under the real folder name `CAP-01-export-to-csv`, which the lookup key never names. A test that builds the path from the target path (`CAP-01-…`) instead of the template path makes rows 3 to 5 of `C006-TS-120` and rows 9 and 13 of `C006-TS-127` pass for the wrong reason or fail | E-153, E-166 |
| H17 | CRLF and byte-order-mark fixtures | risk | `C006-TS-124` rows 12 and 13 (override with CRLF; override after a byte order mark) and `C006-TS-125` row 2 (lite `spec.md` with CRLF). `toLines` strips the byte order mark and turns `\r\n` and `\r` into `\n` for the template and the lite file alike (E-162), so by reading these rows need no code. Writers: `put()` writes the string as given (E-168), so the row joins with `"\r\n"` and prefixes `"\uFEFF"` as an escape (the character itself must not stand in a source file; inference). Only `10-spec/spec.md` may be CRLF: a CRLF `change.md` makes the upgrade fail with `no frontmatter` before the comparison (`C006-REQ-110`, Rationale), and `createChange` writes LF (E-154). Template files are LF in the work tree (E-167), so shipped copies split on `/\r?\n/` as `C006-TS-116` does | E-162, E-167, E-168, E-174 |
| H18 | Same-files comparison of `C006-TS-127` | risk | the assertion compares the file set and the lines of `.sdd/001-export-to-csv` before and after, not folders. Helpers: `snapshot(root)` of `archived-fixture.ts:55` (text map of the whole `.sdd`, relative keys; filter by prefix) and the local base64 `snapshot(dir)` of `cap01/TS-126.test.ts:8`; neither lists empty folders (matches the spec; the rollback leaves empty folders, survey inference). The two pre-existing files must be written by the test: `10-spec/30-nfr/nfr.md` needs `mkdir` (the lite scaffold has no such folder, E-163) and `10-spec/80-traceability.md` has the `generated: true` frontmatter. The restore writes UTF-8 with LF (`writeTextAtomic`), so fixtures stay LF (Acceptance preface) | E-171, E-172, E-163 |
| H19 | Lite scaffold decides which files exist | risk | `change new --profile lite` gives `10-spec/spec.md` with a guidance line before `## Context` (so `10-spec/00-index.md` is written) and all eight mapped sections, `dod.md`, and a `plan.md` with `## Strategy`, `## Tasks`, `## Test mapping`, `## Risks` but no line before `## Strategy` (E-163, E-164). The 14 files of `C006-TS-120` exist only because the Given adds the line "CSV export plan." for `20-plan/00-index.md`; the other 13 come from the scaffold (counted by reading: spec 9, dod 1, plan 3 plus the index). A row that rewrites `plan.md` from scratch loses files | E-163, E-164, E-118 |
| H20 | Second run of `C006-TS-129` | risk | the refusal leaves the change as before (files), possibly with empty folders (survey inference), then the same override is edited and the command runs again: `mkdirSync` is recursive (`upgrade.ts:188`), so empty folders do no harm. `changeProfile` does not refresh `registry.json`, unlike `taskSet` (`commands.ts:268`), so no registry step is needed between the runs (read, not run) | E-153 |
| H21 | Frontmatter edit of lite files for `C006-TS-123` | gap | rows replace, empty, quote or remove the `status:` line of `10-spec/spec.md`, `10-spec/dod.md` or `20-plan/plan.md` (11 rows); no helper edits a lite frontmatter line (only `setFrontmatterValue` in `src/` and the hash fixtures write change.md). A line-array edit as in `C006-TS-116` (`:45-49`) is the pattern | E-174 |
| H22 | Churn of the files that may change | churn | `upgrade.ts` one commit, `commands.ts` many, `templates.ts` three (E-176); conflicts in `commands.ts` with CHG-003, CHG-004 and CHG-007 are resolved by rebuilding the bundle, as H3 says | E-176 |

### Fixtures, helpers and gaps per scenario

Counts: the upgrade reads **14** of the **46** shipped full templates (E-166, E-118); 98 cases in 10 scenarios (E-177); with
the plan's one-file-per-scenario rule, 10 new files `tests/integration/chg006/C006-TS-120.test.ts` … `C006-TS-129.test.ts`
(file split is the plan author's decision). Helpers that exist: `makeWorkspace` and `runBundled`
(`tests/integration/cli/helpers.ts:47`, `:24`), `createdChange()` (`tests/integration/chg005/handoff-section.ts:31`, E-173),
the local `put()` (copied into `template.test.ts:21`, `C006-TS-115.test.ts:11` and `C006-TS-116.test.ts:13`, E-168),
`repoRoot()` (`tests/helpers.ts`), the title and closing-fence helpers of `C006-TS-116.test.ts:20`, `snapshot()` (E-171, E-172).
Gaps common to all ten: a shared builder of "initialised repository, lite change `Export to CSV`, spec and plan edits,
cleanup on any throw"; a shared override writer that copies a shipped full template with a title replacement or a
frontmatter line before the closing fence (three local copies exist); a reader of the written file's frontmatter lines and
first `# ` line (the rows assert lines, not the YAML).

| Scenario | Template files and cases | Reuse | Gap |
|---|---|---|---|
| `C006-TS-120` | 14 files, 15 cases (14 paths, plus one link row on `problem-and-goals.md`) | `C006-TS-116.test.ts:36-62` (init, `change new`, Context edit, shipped copy, override, `change profile`, read back); `template.test.ts:92` for the link | the plan line "CSV export plan." before `## Strategy` (H19); the link row (H15); a data table of 15 rows |
| `C006-TS-121` | 14 files; rows 1 to 13 share one state (override of `10-strategy.md` only), rows 14 to 27 another (no override) | as above | a table of 27 expectations (artifact line, title tail); decision on shared runs (H14) |
| `C006-TS-122` | 4 cases on 2 files (`problem-and-goals.md` ×3, `stories.md` ×1); the house file is four literal lines | `put()`; junction precedents (H15) | the lite-profile folder row (`.sdd/_templates/lite/…`), the folder-at-file-path row (`mkdirSync` at the file path), the outside-link row, the real-name capability row (H16) |
| `C006-TS-123` | 3 files (`problem-and-goals.md`, `70-dod.md`, `10-strategy.md`), 11 cases | `C006-TS-116.test.ts:45-49` line edit | writers for six forms of the lite `status:` line (H21); a reader of "lines that begin with `status:`" in the frontmatter |
| `C006-TS-124` | 1 file, 13 cases; 13 literal overrides (one is empty, one CRLF, one with a byte order mark) | `put()` | the Given's lite status edit and Context line; CRLF and BOM writers (H17); "non-blank lines" assertion |
| `C006-TS-125` | 1 file, 3 cases | as `C006-TS-124` | a lite `spec.md` writer with the eight context lines, LF or CRLF (H17); an eight-line subsequence assertion with blank lines allowed only at the end |
| `C006-TS-126` | 1 file (`10-spec/00-index.md`), 1 case | as above | two appended sections in `spec.md`; "each line exactly once, in order" assertion |
| `C006-TS-127` | 4 distinct template files (`problem-and-goals.md` 10 rows, `10-strategy.md` 1, `stories.md` 1, `requirements.md` 1), 13 cases | as above; `snapshot()` (H18) | the Context lines of the Given (backticks, quotes, fence); `80-traceability.md` and `nfr.md` writers; exit code 3, stderr prefix `ERR-CLI-016` and the named ID; the unchanged-files assertion |
| `C006-TS-128` | 1 file, 10 cases | as above | the lite Context line with `C001-REQ-101`; the scaffold's own IDs (`C001-REQ-101` defined, `C001-CAP-01` referenced) are read from the scaffold, not written (E-163; inference) |
| `C006-TS-129` | 1 file, 1 case | `C006-TS-127` row 1 builder | two runs of the command; the second after an override rewrite (H20); the profile read of `change.md` (`splitFrontmatter`, as `cap01/TS-125.test.ts:89`) |
| `C006-TS-116` (existing) | 1 file, 2 cases | file exists, untracked (E-174) | none; fails first, passes after the fix |

## Evidence entries of the revision

Commit of every entry: `9d9522e`. Every entry carries `ripwire failed: exit 127`. Serena lines are 0-based in the raw result
and converted to 1-based here.

- **E-151** `src/cli/commands.ts:428` › `changeProfile()` — still `const written = upgradeToFull(dir);` with one argument after the already-full return (`:423-426`) and the lite refusal (`:427`); Serena lists this call (raw line 427) and the import at line 13 as the only references; `ctx.root` is in scope and `changeNew` passes `join(ctx.root, ".sdd")` at line 413
  - layer: serena · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted
- **E-152** `src/workspace/upgrade.ts:175` › `upgradeToFull()` — signature `(dir, tpl: TemplateOptions = {})`; `planUpgrade(dir, tpl)` runs at line 177 before the `try` (line 185); the comparison and ERR-CLI-016 are at lines 193-201 and the `catch` restore at 202-207; no other caller in `src/`, `tests/` or `scripts/`
  - layer: serena · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted
- **E-153** `src/workspace/upgrade.ts:120` › `planUpgrade()` — the one template read: `resolveTemplate("full", TEMPLATE_OF(rel), tpl)` inside `append`; `TEMPLATE_OF` (line 58) keeps `CAP-{{NN}}-{{SLUG}}` unrendered for the capability folder; the frontmatter and title are the only parts kept (`frontmatterOf`, line 65)
  - layer: serena · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted
- **E-154** `src/workspace/change.ts:76` › `createChange()` — `tpl` is built from the `.sdd` parameter at line 75 (`{ pluginRoot?, sddDir }`) and every file is rendered through `resolveTemplate(options.profile, rel, tpl)`; the only caller is `changeNew` (`commands.ts:413`)
  - layer: serena · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted (the snippet of the raw result is 0-based as well)
- **E-155** `src/cli/commands.ts:237` › `lookupChange()` — returns `join(ctx.root, ".sdd", active[0])`; `resolveChange` returns `join(ctx.root, ".sdd", inside)` at line 383 and `join(ctx.root, ".sdd", folders[0])` at line 384, so the folder handed to the command always lies directly under `<root>/.sdd`
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-156** `src/workspace/templates.ts:142` › `resolveTemplate()` — Serena references in `src/`: `change.ts:76`, `upgrade.ts:120`, `template-cmd.ts:26`; in `tests/`: `tests/unit/workspace/templates.test.ts` (lines 58, 90, 110 to 114 after conversion); unchanged since `148613d`
  - layer: serena · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; Serena raw lines converted
- **E-157** `tests/integration/cap01/TS-125.test.ts:73` › `-` — grep of `tests/` for `upgradeToFull`, `planUpgrade` and `workspace/upgrade` finds no match; the tests that reach the upgrade are those that run `change profile` (`cap01/TS-125.test.ts:73`, `cap01/TS-126.test.ts:25`, `C005-TS-149.test.ts:18`, `C006-TS-116.test.ts:53`, the `COMMANDS` loop of `frontend.test.ts:157`); `TS-125` runs `change profile 007 full` in a workspace whose `.sdd/_templates/` is empty
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-158** `tests/integration/cli/frontend.test.ts:157` › `-` — loops over `COMMANDS` with `sampleArgs` in process; the `change profile` row (`sampleArgs ["004", "full"]`, bundle line 14290 shows the same row) runs on `minimalChange()` whose `change.md` has no `profile` key (`tests/integration/cli/helpers.ts:79`) and no lite file, so no template is resolved; the result stays an ERR-CLI-016 from `setFrontmatterValue` before and after a fix (inference, as E-141, E-142)
  - layer: grep (Read) · confidence: medium
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; not run
- **E-159** `plugins/architect/scripts/sdd.mjs:14193` › `-` — at HEAD the bundle holds `upgradeToFull(dir2)` at line 14193, the function at 11284 (`tpl = {}`), the `change profile` row at 14290 and the `COMMANDS` guard row at 11870; `liteMarked` is at 7754 with its uses at 7974 and 11612 (E-78 gave 7971 and 11609 at `0be4891`)
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; bundle line numbers move with every rebuild
- **E-160** `src/model/archive-task.ts:18` › `-` — `git diff --stat 0be4891 HEAD -- src tests plugins scripts docs package.json evals` lists 24 files, 646 insertions and 9 deletions: `src/model/archive-task.ts`, the bundle (5 lines), the skill line, `archive-fixture.ts` (9), `C005-TS-111.test.ts` (1), `docs/chg006-evidence.md`, 18 files under `tests/integration/chg006/` (16 scenario files and the two helpers `plan-lines.ts` and `plan-approval.ts`); `git log --oneline 0be4891..HEAD` lists 14 commits; `C006-TS-115.test.ts` and `C006-TS-116.test.ts` are untracked (`git status`)
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; values from read-only `git diff --stat`, `git log` and `git status`, not from a search layer
- **E-161** `src/workspace/upgrade.ts:175` › `-` — `git diff --stat 148613d HEAD -- src plugins tests scripts` prints nothing: the survey of D-001 (E-108 to E-150) and this section read the same code; the two commits after `148613d` change `.sdd/` only
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git diff --stat`
- **E-162** `src/model/frontmatter.ts:18` › `toLines()` — removes a leading byte order mark and turns `\r\n` and `\r` into `\n` before splitting; `splitFrontmatter` (line 28) uses it, so `frontmatterOf` (template text) and `readLite` (lite file) both read a CRLF or byte-order-marked text as LF (by reading `upgrade.ts:31`, `:66`)
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; not run
- **E-163** `plugins/architect/templates/lite/10-spec/spec.md:10` › `-` — the lite spec scaffold has a guidance comment line between the title (line 8) and `## Context` (line 12), so the text before the first `##` is not empty and `10-spec/00-index.md` is written; the eight mapped sections stand at lines 12, 14, 25, 35, 49, 51, 53 and 55; the scaffold defines `{{P}}-US-101` (line 16) and `{{P}}-REQ-101` (line 27) and references `{{P}}-CAP-01` (line 21) without defining it, as `C006-TS-128` says; `LITE_SCAFFOLD` (`src/workspace/templates.ts:18`) lists no `30-nfr/` file, so `nfr.md` of `C006-TS-127` is created by the test
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; the stories and requirements sections were located by grep, not read in full
- **E-164** `plugins/architect/templates/lite/20-plan/plan.md:8` › `-` — the lite plan scaffold has the title at line 8 and `## Strategy` at line 10 with nothing between, so `20-plan/00-index.md` is written only when a test adds text there; `## Tasks` (12), `## Test mapping` (25) and `## Risks` (31) follow; `10-spec/dod.md` has a title and no section requirement (`dod.md:8`)
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-165** `plugins/architect/templates/full/10-spec/00-index.md:6` › `-` — each of the 14 templates that the upgrade reads (E-118) has exactly one frontmatter line `status: draft` and a first `# ` title; the `artifact:` values and title tails match the 27 expectations of `C006-TS-121` (for example `artifact: spec/index` and `Specification index` here, `artifact: plan/risks` and `— Risks` at `20-plan/70-risks.md:3` and `:8`, the `stories.md` title ending `: user stories`); checked by grep of the 14 files
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-166** `plugins/architect/templates/full/change.md:1` › `-` — glob of `plugins/architect/templates/full/` lists 46 files, 14 of them read by the upgrade and 32 never (as the survey's "other 32"); the capability folder is literally named `CAP-{{NN}}-{{SLUG}}`
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-167** `plugins/architect/templates/full/10-spec/10-context/problem-and-goals.md:1` › `-` — `git ls-files --eol` gives `i/lf w/lf attr/text=auto eol=lf` for this template and for the lite `spec.md`: the shipped templates are LF in the work tree on Windows
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git ls-files --eol`, two files checked, the others assumed alike
- **E-168** `tests/integration/cli/template.test.ts:21` › `put()` — writes the string as given after `mkdirSync(dirname, { recursive: true })`; the same function is copied into `tests/integration/chg006/C006-TS-115.test.ts:11` and `C006-TS-116.test.ts:13`; it adds no line ending and writes no byte order mark by itself
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-169** `tests/integration/cli/template.test.ts:92` › `-` — creates a junction `.sdd/_templates/full/link-out` with `symlinkSync(fx.root, …, "junction")` and relies on `fx.cleanup()` to remove the tree; the template resolution refuses paths through it (lines 93-99)
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; passes on this host per the repository's history, not run here
- **E-170** `tests/unit/io/paths.test.ts:57` › `-` — `realPath` resolves symbolic links and junctions, also for targets that do not exist yet (junction made at line 63); the confinement of `templates.ts:65-67` uses it
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-171** `tests/integration/chg005/archived-fixture.ts:55` › `snapshot()` — a map of every file under `.sdd/` with its UTF-8 text, keys relative to `.sdd` with `/`; no folder is listed; usable for `C006-TS-127` with a prefix filter
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-172** `tests/integration/cap01/TS-126.test.ts:8` › `snapshot()` — local, per folder, content as base64, keys relative with `/`; empty folders are not listed
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-173** `tests/integration/chg005/handoff-section.ts:31` › `createdChange()` — returns the one `.sdd/NNN-*` folder and throws when there is not exactly one; for the scenarios of this section the folder is `001-export-to-csv`
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-174** `tests/integration/chg006/C006-TS-116.test.ts:36` › `-` — untracked; two rows (title line replaced, frontmatter line added before the closing fence) on `10-spec/10-context/problem-and-goals.md`; builder inside `try` with `ws.cleanup()` in `finally`; edits the lite `spec.md` by a line array (lines 45-49) and copies the shipped template by `split(/\r?\n/)` (line 50); passes only after the fix (not run)
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-175** `tests/integration/chg006/C006-TS-115.test.ts:23` › `-` — untracked; three rows of `change new` with a `change.md` override; passes per `D-001` (not run here)
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-176** `src/cli/commands.ts:1` › `-` — read-only `git log --oneline -n 8` per file: `src/workspace/upgrade.ts` one commit (`5873bae`), `src/workspace/templates.ts` three (`703c866`, `1674a52`, `9e08f0f`), `src/cli/commands.ts` eight or more (latest `5a82bd5`, then `a0c86b3`, `e0ba862`, `25b1436`)
  - layer: grep · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127; read-only `git log`, not a search layer
- **E-177** `.sdd/006-0-1-1-interface-follow-ups/10-spec/spec.md:626` › `-` — rows counted by reading the Examples tables: `C006-TS-120` 15 (lines 635-649), `C006-TS-121` 27 (661-687), `C006-TS-122` 4 (701-704), `C006-TS-123` 11 (717-727), `C006-TS-124` 13 (739-751), `C006-TS-125` 3 (764-766), `C006-TS-126` 1, `C006-TS-127` 13 (791-803), `C006-TS-128` 10 (815-824), `C006-TS-129` 1: 98 cases
  - layer: grep (Read) · confidence: high
  - commit: 9d9522e · pattern: none
  - disclosures: ripwire failed: exit 127
