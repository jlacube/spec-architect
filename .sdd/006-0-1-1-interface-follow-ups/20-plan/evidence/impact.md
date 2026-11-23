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
