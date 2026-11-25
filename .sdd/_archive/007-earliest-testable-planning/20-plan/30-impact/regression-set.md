---
id: "C007-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Regression set

The existing tests, checks, benches and eval fixtures that reach the code and the texts of `blast-radius.md`. The spec already names the
places that the new rule reaches (architecture §9.3, §9.4; DoD roles (a) to (e) in `../../10-spec/70-dod.md`; E-86 to E-98, E-206 to
E-237, E-251, E-252); this file cites them and adds what this step found: three further tests, the tests and checks that pin
the texts the plan edits, the callers of each shared fixture, and the whole-suite commands. This file continues the numbering at E-275.

## 1. Method and disclosures

- Commit `6ae804b`; no change to `src`, `tests`, `evals`, `plugins`, `scripts` or `bench` since `7bae733` (the commit of the spec evidence).
- **ripwire is absent** (exit 127), so `--test-gate` could not select tests. The set comes from **Serena** references (`RULES`, `tables`,
  `upgradeToFull`) and from **grep** over `tests/`, `evals/`, `scripts/` and `bench/` for the files, strings and imports that the change
  touches, each match read (confidence medium). Grep can miss a test that reaches a symbol only through the bundled CLI, so section 2
  lists the whole-suite commands, which do not depend on the selection. Every entry carries `ripwire failed: exit 127`.
- Tests that run the bundled CLI (`runBundled`, `tests/integration/cli/helpers.ts:12`) reach every CLI symbol transitively and are not
  listed one by one; they are the reason for `npm test`.
- Test and scenario names of earlier changes stand in backticks; they are file names here, not references of this change.
- The Task column names the realizing component (architecture §2); the planner replaces it by task IDs in step 4.
- No test was run and no source file was edited.

## 2. Commands

All commands run from the repository root `C:\Sandbox\ClaudeCode\Architect`.

| Purpose | Command | Notes |
|---|---|---|
| Whole suite | `npm test` | `package.json:14`: `node scripts/build.mjs && node scripts/test.mjs`; builds the bundle first, then every `tests/**/*.test.ts` outside folders named `fixtures` and `tests/replay/` (`scripts/test.mjs:26-32`) |
| One area | `npm test -- <path substring>` | `scripts/test.mjs:34-40`; useful substrings here: `cap06`, `cap08`, `cap09`, `chg005`, `chg006`, `unit/lint`, `unit/workspace`, `cap01`, `cap02`, `cap03`, `integration/cli`, `npm-build`, `faults` |
| Test runner itself (C007-T-021) | `npm test -- unit/check`, `npm test -- contracts`, `npm test -- unit/replay`, then `npm run check` with the coverage step | `scripts/test.mjs` is the runner of every command of this table that runs tests: it gives `node --test` the test files on one command line (`:248` coverage batch, `:266` parallel run, `:267` timing run), which the test files of this plan would push above the 32,767 characters of Windows (CR-1; `docs/chg006-evidence.md`, R8). It is started by `tests/integration/contracts/claude-behaviour.test.ts:67` (in a copy) and `tests/unit/replay/expect.test.ts:207`; `scripts/check/coverage-raw.mjs:63` compares the test files of a batch as absolute paths |
| Types | `npm run typecheck` | `tsc -p tsconfig.json --noEmit` (`scripts/check.mjs:26`) |
| Plugin structure checks | `node scripts/check/run.mjs` | PLG-SIZE-001, PLG-PORT-001, PLG-PATH-001, PLG-TMPL-001, PLG-TOOLS-001 and the other plugin checks (`scripts/check.mjs:46`) |
| Target structure checks | `node scripts/check/targets/run.mjs` | TGT-SIZE-001 on the generated agents, among others (`scripts/check.mjs:47`) |
| Lint fixtures only | `node scripts/check.mjs --steps fixtures` | runs `tests/unit/lint/fixtures` through `scripts/test.mjs` in its own output folder (`scripts/check.mjs:40-44`) |
| Generated packages | `npm run generate -- --target copilot --target opencode` | writes `dist/` (not tracked, E-273); C007-DOD-012 asks for it |
| Tarball and staging | `node scripts/check.mjs --steps tarball`; `npm test -- npm-build` | templates staged into `architect-sdd` must equal the source templates except the translated CLI lines |
| Aggregate gate | `npm run check` | typecheck, `claude plugin validate`, build, tests, fixtures, encoding, structure, targets, tarball, coverage (`scripts/check.mjs:25-74`); the coverage step rebuilds both bundles with source maps and restores the shipped ones afterwards (:65-67), which matters to C007-DOD-011 |
| Fault bench | `node bench/faults.mjs` | role (b); `gate approve 001 20-plan` on a `fx-large` change (E-209) |
| Lint benches | `node bench/lint.mjs`, `node bench/lint-quick.mjs` | thresholds of C001-NFR-101 (5,000 ms p95, `bench/lint.mjs:9`) and C001-NFR-102; C007-DOD-011 |
| Paid planner evals | the three planner cases of C007-CAP-01, through the runner | only after the plan tasks that edit the planner texts are done; spend limits of C007-CON-04 and C007-NFR-101; never per task |

## 3. Reached by the new rule

### 3.1 Tests that must be edited or given a fixture row

These fail, or lose their meaning, unless the plan's fixture states a complete demo row per milestone (full) or one complete checkpoint row
(lite), with no waiver, rule filter or other plan status added because of the rule (C007-DOD-006, C007-DOD-011).

| Test | Reaches | Layer | Task |
|---|---|---|---|
| `tests/integration/cap06/TS-603.test.ts:8`, `tests/integration/cap06/TS-618.test.ts:21` | `lint(plan())` must have no finding at all: the whole rule set on the one-milestone `STRATEGY` of `plan-fixture.ts:56-58` (E-86, E-87, E-88; role (a)) | grep | C007-T-001 |
| `tests/integration/cap06/TS-604.test.ts:17-22`, `tests/integration/cap06/TS-614.test.ts:13-18`, `tests/integration/cap09/TS-907.test.ts:8-13` | **not in the spec's list.** Each asserts `lint(plan(...))` exits 0 (`assert.equal(code, 0)`) beside a code-filtered assertion; today the lint of `plan()` has warnings only, so the exit is 0; the new error on the shared `plan()` makes it 1. The same edit of `STRATEGY` (a complete demo row naming `C004-T-001`, `C004-M-01` and a scenario that `minimalChange()` defines, `C004-TS-012`) cures all five tests of this row and the row above; role (a) of C007-DOD-006 should name all five (E-275) | grep | C007-T-001 |
| `tests/integration/chg005/C005-TS-171.test.ts:16-19` with `tests/integration/chg005/lite-fixture.ts:42-45` | `gate approve 004 20-plan` after `change revise` on a lite plan with no checkpoint table (E-206, E-207; role (b)) | grep | C007-T-003 |
| `tests/integration/cap08/TS-814.test.ts:29-43` with `tests/integration/cap08/gate-fixture.ts:20-33` | the second test approves a stale full plan; the plan comes from `plan-fixture.ts`, so the same `STRATEGY` edit serves it (E-223, E-225; role (b)) | grep | C007-T-001 |
| `tests/integration/faults.test.ts:32` and `bench/faults.mjs:25` with `tests/fixtures/gen-large.mjs:66-69` | `gate approve 001 20-plan` on a draft full plan with one milestone and no demo table; `generateLarge()` writes the strategy of all 20 `fx-large` changes, so the row is added there once (E-208, E-209, E-210; role (b)) | grep | C007-T-001 |
| `evals/targets/generator/TS-132.eval.mjs:33-34` through `fxGate()` variant `ready-to-archive` (`evals/harness/fixtures.mjs:99-110`, :155-159) | a lite plan with a one-sentence Strategy is approved by `gate approve 002 20-plan`; a refusal ends the fixture build (E-211, E-212; role (c)); no other case uses the variant (E-271) | grep | C007-T-003 |
| `evals/cap08/TS-815.eval.mjs:8,15` through `evals/cap08/revise.mjs:131-137` | open lite plan with a Strategy text; the case asserts on shown text and on a `10-spec` gate, whose lint drops the finding, so it is reached only by an unscoped lint (E-213 to E-216; role (c)) | grep | C007-T-003 |
| `evals/cap06/TS-609.eval.mjs:21`, `evals/chg005/C005-TS-120.eval.mjs:43` | open full plans with milestone rows, written by the fixture; the planner's own lint run shows the finding in a file outside its brief (E-166; role (c)) | grep | C007-T-001 |
| `evals/toy/toy-g3.eval.mjs:205-208` | the end-state check of the toy chain: no error-severity finding; the planner's plan has to meet it; not run (E-98) | grep | C007-T-011, C007-T-018 |
| `tests/unit/lint/fixtures.test.ts:31-51` with the new `tests/lint-fixtures/LINT-DEMO-001/bad/.sdd` and `good/.sdd` | every registered rule needs a `bad` and a `good` fixture folder and the suite forbids a folder without a rule; `bad` must report the code, `good` must not; other codes are not asserted (E-89; role (d)); the same file is the `fixtures` step of `npm run check` | grep | C007-T-001 |
| `tests/integration/cap06/cap-exceptions.test.ts:206`, `:321`, `:335-336` | pins the whole list of cap exceptions (94 rows), its length and its two explicit lists; three new rows at a session cap of 1.00 USD change all four places (E-232 to E-236); each new row's case file must exist and be non-empty (:343) | grep | C007-T-011 |

### 3.2 Reached and expected to stay green without edits

These assert on a rule code, on another rule's file or on a count that the new rule does not change. A failure is a regression of the plan,
not an update.

| Test | Reaches | Layer | Task |
|---|---|---|---|
| `tests/integration/cap06/TS-601.test.ts`, `TS-602`, `TS-605`, `TS-606`, `TS-607`, `TS-608`, `TS-610`, `TS-611`, `TS-615`, `TS-616`, `TS-617`, `TS-619`, `TS-620` | lint of `plan()` or of a plan built from it; each assertion filters findings by one rule code (`withCode(…)` or `filter(f.code === …)`), including the lite plans of `TS-611` and `TS-615`, which carry no checkpoint table and so get a `LINT-DEMO-001` finding that no assertion reads; `TS-605` expects exit 1, which stays (E-275) | grep | C007-T-001, C007-T-003 |
| `tests/integration/chg005/C005-TS-122.test.ts`, `C005-TS-123`, `C005-TS-124`, `C005-TS-125`, `C005-TS-144`, `C005-TS-145`; `tests/integration/chg006/C006-TS-107.test.ts`, `C006-TS-119`, and the lite builder `tests/integration/chg006/plan-lines.ts` | all lint a copy of the `LINT-HAND-001` good fixture renumbered to change 002 (`tests/integration/chg005/lint-fixture.ts:26-33`), whose plan is `draft`, `in-review` or `stale` with one milestone and no demo row: the new finding appears and every assertion filters by `LINT-HAND-003` or `LINT-TASK-005`; `C005-TS-124` counts `LINT-HAND-003` only (E-226); `plan-lines.ts:98` expects exit 1, already true through `LINT-TASK-005` (E-276) | grep | C007-T-001 |
| `tests/integration/cap01/lite-architecture.test.ts:111` | lints a lite plan scaffolded from the changed template and expects no TR-12 finding in `plan.md`; stays green when no template text holds an ID in plain text (E-251, E-252) | grep | C007-T-005 |
| `bench/lint.mjs`, `bench/lint-quick.mjs` | `fx-large` gives each of its 20 changes one more finding; the p95 thresholds stay the check (E-220); exit 0 or 1 is accepted by `bench/lib.mjs:18` | grep | C007-T-001, C007-T-018 |
| `tests/integration/cap08/TS-801.test.ts`, `TS-805`, `TS-807`, `TS-808`, `TS-809`, `TS-810`, `TS-811`, `TS-812`, `TS-813`, `TS-816`, `TS-819`, `tests/integration/gate/record.test.ts`, `tests/integration/chg005/C005-TS-168.test.ts`, `tests/integration/cli/exec-lookup.test.ts`, `tests/integration/cap07/TS-720.test.ts` | build on `gate-fixture.ts`; their approvals name `10-spec` (lint with `--phase 10-spec` drops the plan finding, E-214), refuse before the lint (`TS-813`, E-228) or read hashes and statuses (E-227) | grep | C007-T-001 |
| `tests/integration/chg005/C005-TS-149.test.ts:11`, `C005-TS-146.test.ts:36-53` | an archived change: `gate approve` is refused at lookup (E-229); `sdd lint 001` asserts exit 0 or 1 and paths, not a clean result (E-97); an approved or archived plan is not open | grep | C007-T-001, C007-T-004 |
| `tests/integration/chg005/C005-TS-124.test.ts:7-26` | the row `stale` lints a stale full plan; see above (E-96, E-226) | grep | C007-T-001 |

### 3.3 Read and not reached

- `tests/integration/cli/frontend.test.ts:172-197` lints, on a copy of this repository's `.sdd`, every change whose **current phase is
  approved**. A reopened or stale plan has the status `in-revision` or `stale` and is skipped; an approved plan is not open, so the rule is
  silent on it (C007-REQ-124). The test is therefore not reached, now or after G3 of this change. It is the one test that lints this
  repository's own plan folders (E-276).
- `tests/integration/cap01/TS-109.test.ts:13`, `TS-124`, `TS-128`, `TS-130:51`, `tests/integration/cap04/TS-408.test.ts:16`,
  `tests/integration/cap05/TS-503.test.ts:14` assert lint exit 0 on workspaces built from `minimalChange()`
  (`tests/integration/cli/helpers.ts:79`, a `change.md` without `phases`) with no `20-plan` file; the plan has not started, so the rule has
  no subject. A plan file without any phase data gives `planStatus` null, which is none of the four open statuses (C007-IF-01 §8).
- The other tests and fixtures of E-217 to E-221 and E-224, E-226 to E-231 (spec §9.3, last paragraph).

## 4. Reached by the upgrade and its fixtures (expected unchanged)

`src/workspace/upgrade.ts` is expected unchanged (C007-COMP-07). These tests run it on the real shipped templates and must stay green; a
failure is the signal for C007-DOD-013 that the file must change.

| Test | Reaches | Layer | Task |
|---|---|---|---|
| `tests/integration/cap01/TS-125.test.ts:44-47,73`, `tests/integration/cap01/TS-126.test.ts:29` | upgrade of a lite plan whose Strategy is one sentence; all IDs, statements and task texts are compared before and after; `TS-126` expects "already full" | grep | C007-T-007 |
| `tests/integration/chg006/C006-TS-120.test.ts` to `C006-TS-129.test.ts` (ten files, through `tests/integration/chg006/upgrade-fixture.ts:19-35`) | a lite change scaffolded by `sdd change new --profile lite` from the shipped lite template, then upgraded; `planLine()` (`upgrade-fixture.ts:94-99`) asserts that the plan has `## Strategy`; `shippedCopy()` (:116-126) copies a shipped **full** template, among them `20-plan/10-strategy.md` (row at `C006-TS-120.test.ts:23`), and edits its frontmatter `status: draft` line and its title: the changed strategy template must keep exactly one `status: draft` frontmatter line and one `# ` title line (E-286) | grep | C007-T-005 |
| `tests/integration/chg006/C006-TS-116.test.ts:50-53`, `tests/integration/chg005/C005-TS-149.test.ts:18` | override of a shipped full template, then `change profile 001 full`; the archived refusal | grep | C007-T-005 |
| `tests/integration/chg006/C006-TS-127.test.ts:19` | a frontmatter `id` that defines an ID in `20-plan/10-strategy.md` makes the upgrade refuse; the template's own `id` (`{{P}}-PLAN-STRATEGY`) is not an ID of the model | grep | C007-T-007 |

## 5. Tests and checks that pin the texts the plan edits

None of them reads the demo vocabulary; they pin size, tool names, structure, paths and the generator's behaviour on the real plugin text.

| Test or check | Pins | Layer | Task |
|---|---|---|---|
| `tests/integration/cap02/skills-portability.test.ts:10-23` | for `planning`, `phase-plan` and `critique-rubrics`: the whole file text (frontmatter included, UTF-16 length) at most 24,000 characters, and no `AskUserQuestion`, `Agent(`, `TodoWrite` or `mcp__` outside a `## Claude Code wiring` section (E-278) | grep | C007-T-008, C007-T-009, C007-T-015 |
| `scripts/check/size.mjs:7-29` (PLG-SIZE-001), `scripts/check/targets/size.mjs:9-48` (TGT-SIZE-001) | at most 24,000 characters per skill body and 64,000 per agent over the bodies of its preloaded skills, in the plugin and in each generated package; the planner preloads `planning` and `sdd-conventions`, the critic `critique-rubrics`, `ears-requirements` and `sdd-conventions`, the conductor seven skills including `phase-plan`; the conductor is the tight one (`hotspots.md` §3) | grep | C007-T-008, C007-T-009, C007-T-015 |
| `tests/integration/cap03/ideation-skill.test.ts:20-25` | `phase-plan` has exactly eight `## Step n — title` headings, numbered 1 to 8; the new text goes inside steps 4 and 6 (E-279) | grep | C007-T-009 |
| `tests/integration/cap02/TS-205.test.ts:29-30`, `TS-219.test.ts:27` | the command `plan` is served by the skill `phase-plan`, which the conductor preloads; the conductor's `skills` list is exact | grep | C007-T-009 |
| `tests/integration/cap02/agents-if09.test.ts:35-44`, `scripts/check/tools.mjs` (PLG-TOOLS-001) | the planner's frontmatter (name, model, effort, tools, skills) equals its row of the CHG-001 agent table; only the body of `sdd-planner.md` may change (E-265) | grep | C007-T-008 |
| `tests/integration/cap01/wiring.test.ts:346-358`, `:394-410` | the critic agent has exactly 26 lines and line 26 is the planted line; the plan rubric is therefore added to the skill, never to `sdd-critic.md` (C007-COMP-04; E-265) | grep | C007-T-015 |
| `tests/integration/cap01/constructs.test.ts:317-351` | the generator on a copy of the real plugin reports exactly five `ERR-GEN-001` errors (the conductor at lines 64 and 69, `commands/archive.md:15`, and the planted critic line, twice): a new construct in a skill, agent or template text that a mapping table does not cover adds an entry and fails it (E-273, E-282) | grep | C007-T-008 |
| `scripts/check/path.mjs` (PLG-PATH-001), `scripts/check/tmpl.mjs:15-19` (PLG-TMPL-001), `scripts/check/port.mjs` (PLG-PORT-001) | no drive letter or `/Users/` path in plugin text; no `${CLAUDE_PLUGIN_ROOT}/…` path other than the CLI, no `references/` path and no relative link into the plugin in an agent, command or skill body (a template is named by `sdd template show`); Claude tool names only in wiring sections | grep | C007-T-008 |
| `tests/integration/chg005/C005-TS-131.test.ts`, `C005-TS-132`, `C005-TS-133` through `tests/integration/chg005/plugin-text.ts:7-28` | no file of the plugin, the bundle included, holds the strings `<plugin-root>` or `<plugin>/scripts/sdd.mjs`; `C005-TS-132` also checks `templates/full/20-plan/handoff.md` (E-283) | grep | C007-T-005 |
| `tests/unit/workspace/templates.test.ts:35-43`, `:55-80`, `:82-101` | the file list of both profiles; every rendered template has no leftover placeholder (only `CHANGE`, `P`, `NNN`, `TITLE`, `DATE`, `KIND`, `SEQ`, `NN`, `B`, `SLUG`, `NAME`, `PROFILE` are given), no tool name, no `TBD`, `TODO`, `lorem` or `etc.` outside code, no carriage return, valid frontmatter keys; a full change rendered from all templates has no duplicate ID (E-40, E-280) | grep | C007-T-005 |
| `tests/integration/cli/template.test.ts:19,120,144`, `tests/integration/npm-build/npm-staging.test.ts:37,73,124`, `tests/integration/npm-build/tarball-check.test.ts:98-115` | `sdd template show` returns the shipped template; the staged `architect-sdd` templates equal the source ones except the translated CLI lines; a missing or differing template is a tarball finding (E-281; C007-DOD-012) | grep | C007-T-005 |
| `tests/integration/cap11/TS-1101.test.ts:19-20,42-44` | the folders `templates/full`, `templates/lite` and each skill's `SKILL.md` exist | grep | C007-T-005 |
| paid and routing evals of the critic and planner (`evals/cap07/critic.mjs:35`, `evals/delegation/gen-suite.mjs:113-119`, `plugins/architect/evals/route-planner-*`, `route-critic-*`) | routing and spec-phase review only; none asserts on the plan rubric items or on the planner's strategy file (E-264); not rerun for this change | grep | C007-T-015 |

## Evidence

- **E-275** `tests/integration/cap06/TS-604.test.ts:22` › `-` — `assert.equal(code, 0)` after `lint(plan(task("001", { extra: block })))` for the row with a 12-line block (the `lint` helper of `tests/integration/cap04/spec-fixture.ts:62-71` runs `sdd lint --json` on `minimalChange()` plus the given files and returns the exit code); `tests/integration/cap06/TS-614.test.ts:18` and `tests/integration/cap09/TS-907.test.ts:13` assert the same on a warning-only result (`TR-15`, `LINT-TASK-003`); a grep of `tests/` for `assert.equal(code, 0)` finds these three and `tests/integration/cap04/TS-408.test.ts:16`, `tests/integration/cap05/TS-503.test.ts:14` (spec-phase fixtures without a started plan); `TS-605.test.ts:17` asserts exit 1; the other cap06 plan tests filter by code (`withCode`).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-276** `tests/integration/cli/frontend.test.ts:172-197` › `-` — copies this repository's `.sdd`, runs `status --write`, takes the changes with `status !== "archived"` and `phases[phase].status === "approved"` (line 179), runs `lint <nnn> --json` on each and requires no finding of severity warn or error that its `waivers` do not name (lines 187-192); `tests/integration/chg005/lint-fixture.ts:26-33` builds change 002 from `tests/lint-fixtures/LINT-HAND-001/good` with the plan status given, and `tests/integration/chg006/plan-lines.ts:92-104` asserts `LINT-TASK-005` by code and exit 1.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-277** `tests/integration/chg005/C005-TS-122.test.ts:11` › `-` — users of `change002()`: `C005-TS-122`, `C005-TS-123`, `C005-TS-124`, `C005-TS-125`, `C005-TS-144`, `C005-TS-145`, `tests/integration/chg006/C006-TS-107.test.ts:14`, `C006-TS-119.test.ts:12` and `plan-lines.ts:108`; their assertions at `C005-TS-122.test.ts:11`, `C005-TS-123.test.ts:20`, `C005-TS-125.test.ts:16`, `C005-TS-144.test.ts:12`, `C005-TS-145.test.ts:18` filter by `LINT-HAND-003` or `LINT-TASK-005`.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-278** `tests/integration/cap02/skills-portability.test.ts:10-23` › `-` — the list `SKILLS` holds `planning`, `phase-plan` and `critique-rubrics` among 18; each test reads `skills/<name>/SKILL.md`, asserts `text.length <= 24000` and, for every section that is not `## Claude Code wiring`, that `/AskUserQuestion|Agent\(|TodoWrite|mcp__/` does not match; `scripts/check/size.mjs:17` counts `[...frontmatter(read(p)).body].length` (body only, code points), so the test is the stricter of the two for the skill alone.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-279** `tests/integration/cap03/ideation-skill.test.ts:20-25` › `-` — for `phase-ideation`, `phase-spec` and `phase-plan`: the numbers of the headings matching `^## Step (\d+) — .+$` equal `[1, 2, 3, 4, 5, 6, 7, 8]`.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-280** `tests/unit/workspace/templates.test.ts:55-80` › `-` — for each profile and template: `placeholders(text)` is empty after rendering with `VARS` (line 45-48), `raw` matches no tool name (line 62), the prose outside code has no `TBD`, `TODO`, `lorem` or `etc.` (lines 64-65), no `\r` (line 66), valid frontmatter (lines 72-77); lines 82-101 render the whole full tree and assert no duplicate ID.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-281** `tests/integration/npm-build/npm-staging.test.ts:37` › `-` — `sourceShas` holds the SHA-256 of every file under `plugins/architect/templates`; lines 73 and 124 compare the staged files; `tests/integration/npm-build/tarball-check.test.ts:98-115` deletes or edits a template in a tarball copy and expects the findings "missing from the tarball" and "differs from the source template other than by the translated CLI lines"; `tests/integration/cli/template.test.ts:19,120,144` read the shipped templates for `sdd template show`.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-282** `tests/integration/cap01/constructs.test.ts:76-80` › `fxSrc()` — copies the real plugin folder (`cpSync(PLUGIN, src, …)`) and the test at lines 317-351 expects `ERR-GEN-001` errors for exactly five places (conductor lines 64 and 69 for Copilot, the planted critic line for both targets, `commands/archive.md:15`) and the stdout "copilot: not written (4 errors)", "opencode: not written (1 errors)"; `tests/integration/cap01/wiring.test.ts:346-358` asserts that the critic agent has 26 lines; `generator-frame.test.ts:49-53` and `wiring.test.ts:81-85` copy the plugin the same way.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-283** `tests/integration/chg005/plugin-text.ts:7-28` › `scanPluginPaths()` — reports every line of every file under the plugin folder, the bundle included, that contains `<plugin-root>` or `<plugin>/scripts/sdd.mjs`; used by `C005-TS-131.test.ts:7`, `C005-TS-132.test.ts:9` and `C005-TS-133.test.ts:8`; `readmeVersionProblem()` (:34-46) reads the README hand-off step (not edited by this change).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-284** `tests/unit/lint/fixtures.test.ts:15-29` › `runFixture()` — reads `SDD_LINT_FIXTURES` or `tests/lint-fixtures`, copies `<code>/<bad|good>`, writes a rebuilt `registry.json` (but for `LINT-REG-001`), runs `lint --json` over the whole rule set and returns all findings; only the rule's own code is asserted (lines 47-50); `scripts/check.mjs:40-44` runs this file as the `fixtures` step.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-285** `bench/lint.mjs:8-9` › `benchLint()` — `measure(["lint", "--quiet"], fx.root, 10)` on `fx-large`, `pass: m.p95_ms <= 5000`; the fixture `tests/fixtures/fixtures.ts:62-64` calls `generateLarge()`; `bench/lib.mjs:18` accepts exit 0 or 1 (E-220).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-286** `tests/integration/chg006/upgrade-fixture.ts:94-126` › `planLine()` — asserts `lines.indexOf("## Strategy") > closing(lines)` (line 96-97); `statusLine()` (:75) requires exactly one frontmatter line `status: draft` (line 70); `titleLine()` (:58-62) replaces the first line after the frontmatter that starts with `# `; `shippedCopy()` (:119-122) reads `plugins/architect/templates/full/<path>`; the ten files of `tests/integration/chg006/` named `C006-TS-120.test.ts` to `C006-TS-129.test.ts` import this file; `C006-TS-120.test.ts:23` overrides `20-plan/10-strategy.md`.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-287** `tests/integration/cap01/TS-125.test.ts:44-47` › `-` — the lite plan of the upgrade test has `## Strategy` followed by one sentence and no table; the upgrade is run at line 73 and the test asserts that `20-plan/10-strategy.md` exists (line 82) and that IDs, statements, scenario texts and task fields are unchanged; `tests/integration/cap01/TS-126.test.ts:29` expects the output "already full" for a full change.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-288** `tests/integration/cap02/agents-if09.test.ts:35-44` › `-` — one test per row `A<n>` of `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/agents.md` (the path moves with the archive of CHG-001, read through `specFile("001", …)`): name, model, effort, tool list and skill list of the agent file equal the row; the planner is the row `A7` at `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/agents.md:26` (opus, high, `Read, Grep, Glob, Write, Edit, Bash`, skills `planning, sdd-conventions`), equal to `plugins/architect/agents/sdd-planner.md:2-8`.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-289** `scripts/check/tmpl.mjs:15-19` › `lineProblem()` — PLG-TMPL-001 rejects, in agent, command and skill bodies, a `${CLAUDE_PLUGIN_ROOT}/` path other than `scripts/sdd.mjs`, any `references/` path and a relative link that resolves to a plugin file; `scripts/check/path.mjs:12` (drive letters and `/Users/`), `scripts/check/port.mjs:13` (skills and templates) are the other two text checks (E-16 of the CHG-002 impact, read again at HEAD).
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
