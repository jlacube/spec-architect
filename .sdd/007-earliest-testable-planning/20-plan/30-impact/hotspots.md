---
id: "C007-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Hotspots

Churn, size and reach of the files that `blast-radius.md` and `regression-set.md` list, with the risk each carries for the plan.

## 1. Method and disclosures

- Commit `6ae804b`. **ripwire is absent** (exit 127), so `ripwire --hotspots` was not available. Churn is the number of commits that touched
  the file, counted with `git log --oneline -- <file> | wc -l` (the repository has 1,012 commits); size is the number of non-empty lines
  (Grep count mode); fan-in is the number of importing or referencing files from `blast-radius.md`. **Complexity was not measured**: no tool
  for it is on the ladder, so the Complexity column gives size and fan-in. Every entry carries `ripwire failed: exit 127`.
- A path is listed in the first table when it is touched by the plan and has at least 10 commits, or at least 10 importing files, or a size
  budget that its edit consumes. All other touched or reached files are in the second table.
- **`TR-15` reads the first column of the first table** (header `File`, `src/lint/rules/tr-15.ts:38-41`, E-260): a task whose Targets cell
  names one of these paths as a bare path needs a risk that references the task or one of its components, else the rule warns. The second
  table uses another header on purpose, so that its rows create no such duty. The risks are written in step 6 (`70-risks.md`).
- The Task column names the realizing component (architecture §2); the planner replaces it by task IDs in step 4. The Risk column describes
  the risk in words; risk IDs are allocated in step 6.

## 2. Ranking

Order: churn, then fan-in, then budget. Generated files count (the bundle).

| File | Churn | Complexity | Task | Risk |
|---|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | 72 commits (of 1,012), the highest of the files touched | generated bundle, not edited by hand; size not counted; fan-in: `runBundled` in the tests, the hooks, `bench/*.mjs`, the Copilot copy | C007-T-001, C007-T-002, C007-T-003, C007-T-018 | **High.** The rule reaches the hooks, the benches and the Copilot copy only through a rebuilt bundle, and a source commit without the rebuild leaves the bundled tests on old code; `npm run check` rebuilds with source maps and restores the shipped bundle afterwards, which can leave a dirty tree (C007-DOD-011) |
| `tests/integration/cap06/cap-exceptions.test.ts` | 18 commits | 432 non-empty lines; one literal of 94 rows compared by `deepEqual`, a length, two row lists | C007-T-011 | Medium. Three new rows change the literal, the length and both lists together, in list order; the test also reads each row's case file, so the case files must exist before the test runs |
| `evals/harness/caps.mjs` | 17 commits | 264 non-empty lines; a frozen list of 94 rows; `capCheck()` decides the session cap | C007-T-011 | Medium, with a spend effect: a wrong key or cap in a new row changes what a paid planner run may cost (C007-CON-04); the rows must equal the three rows of the delta to C002-IF-010 §2.2 |
| `src/lint/rules/index.ts` | 10 commits | 73 lines; 61 entries; fan-in 6 files | C007-T-001 | Low. One import and one entry; the order of the list does not change the output, because the engine sorts findings by severity, path, line and code (`src/lint/engine.ts:226-228`, E-294); a merge conflict is possible when another change adds a rule |
| `scripts/test.mjs` | 10 commits (`git log --oneline -- scripts/test.mjs`, added after CR-1) | 274 lines; run by `npm test` and by three steps of `npm run check`, and by two tests | C007-T-021 | **High** by reach: a fault in it stops every test of the repository. Three calls change (`:248`, `:266`, `:267`); the coverage reader keeps absolute paths (E-297) |
| `evals/harness/fixtures.mjs` | 3 commits | 138 non-empty lines; fan-in 33 eval and harness files | C007-T-003 | Low to medium. The edit is local to `FX_GATE_PLAN` (:99-110), used by one case through the variant `ready-to-archive`; the 32 other importers use other exports |
| `tests/integration/cap06/plan-fixture.ts` | 2 commits | 94 lines; fan-in 22 files, and 17 more through `gate-fixture.ts` | C007-T-001 | **High.** One shared `STRATEGY` constant feeds about forty test files; a row that is not complete, or that names an ID the minimal change does not define (TR-12), turns three exit-code assertions and two whole-rule-set assertions into failures at once (`regression-set.md` §3.1) |
| `tests/integration/cap08/gate-fixture.ts` | 2 commits | 35 lines; fan-in 17 files | C007-T-001 | Low if it stays unedited: it takes its plan from `plan-fixture.ts`; every plan hash of its 17 users changes with `STRATEGY`, which the tests compute, none pins |
| `tests/integration/chg005/lite-fixture.ts` | 1 commit | 132 non-empty lines; fan-in 13 files | C007-T-003 | Low to medium. `litePlan()` (:42-45) holds a `### Milestones` sub-section with a status field and no table; its hash is computed at build (`phaseHash`, :107-108), so a longer Strategy is safe; the one test that approves it is `C005-TS-171` |
| `tests/fixtures/gen-large.mjs` | 3 commits | 118 non-empty lines; fan-in 10 files, and 5 more through `fxLarge()` | C007-T-001 | Medium. One edit of the strategy line (:68-69) reaches the 20 changes of `fx-large`, the two lint benches, the fault bench and the one approval of `faults.test.ts`; the demo row must name one task and one scenario that the generated change defines, else TR-12 reports it 20 times |
| `plugins/architect/skills/phase-plan/SKILL.md` | 1 commit | 36 non-empty lines; preloaded by the conductor with six more skills | C007-T-009 | **Medium to high, a size risk and not a churn risk.** The conductor is the agent nearest to the 64,000-character budget (section 3); its inlined size grows with this file on all three hosts |

### Other touched or reached files

| Touched file | Churn | Size and reach | Task | Remark |
|---|---|---|---|---|
| `plugins/architect/skills/planning/SKILL.md` | 2 commits | 79 non-empty lines; planner only | C007-T-008 | holds the forms in full once; about 6,000 characters now (estimate), 24,000 allowed |
| `plugins/architect/skills/critique-rubrics/SKILL.md` | 2 commits | 121 non-empty lines; critic only | C007-T-015 | self-contained plan rubric (C007-COMP-04); about 9,000 characters now (estimate) |
| `plugins/architect/agents/sdd-planner.md` | 1 commit | 23 non-empty lines; frontmatter pinned to the CHG-001 agent row | C007-T-008 | body only |
| `plugins/architect/templates/full/20-plan/10-strategy.md`, `…/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md`, `plugins/architect/templates/lite/20-plan/plan.md` | 1, 1 and 2 commits | 18, 37 and 33 lines; read by every `change new`, by `template show`, by the npm staging | C007-T-005 | no ID in plain text, no `etc.`, no placeholder outside the given variables |
| `src/workspace/upgrade.ts` | 1 commit | 197 non-empty lines; one caller (`src/cli/commands.ts:428`) | C007-T-007 | expected unchanged; changes only on a failing C007-CAP-03 scenario (C007-DOD-013) |
| `src/lint/spec.ts` | 6 commits | 311 non-empty lines; `tables()` has 16 production callers | C007-T-001, C007-T-002 | not edited if the reader lives in the rule module or a new file of `src/lint/` |
| `src/lint/engine.ts`, `src/lint/spec-facts.ts`, `src/lint/types.ts` | 5, 5 and 8 commits (E-295) | engine 235 lines, 4 production callers; `types.ts` is the interface of every rule | C007-T-001 | not edited unless a new `SpecFacts` member is chosen for the change status |
| `evals/cap08/revise.mjs` | 2 commits | 139 non-empty lines; one importer (`evals/cap08/TS-815.eval.mjs`) | C007-T-003 | the lite plan written at :131 gets a checkpoint row |
| `tests/integration/cli/frontend.test.ts` | 20 commits | 197 lines; reached by the lint of this repository's `.sdd` only for approved phases | none | not edited and not reached by the rule (`regression-set.md` §3.3); listed because of its churn |

## 3. Risk reading

1. **The bundle and the working tree.** `plugins/architect/scripts/sdd.mjs` has the highest churn of any file here, and `npm test` and `npm
   run check` both rebuild it (`package.json:14`; `scripts/check.mjs:38,65-67`). The rule exists for the hooks, the benches and the Copilot copy
   only after the rebuild is committed; the plan needs the rebuild in the rule's task, with `git status --porcelain plugins/architect/scripts`
   empty afterwards (C007-DOD-011).
2. **One fixture constant, about forty test files.** `STRATEGY` of `plan-fixture.ts` is the single edit that brings five tests (the two
   whole-rule-set ones and the three exit-code ones) and the approval test of `TS-814` to the new rule's terms, and it changes the plan hash of the
   17 gate tests, which compute it. The plan should put that edit, and the three tests that the spec's list lacks, in one task whose
   Verification is `npm test -- cap06 cap08 cap09`.
3. **The conductor's preload budget.** The conductor preloads seven skills; their non-empty lines are 122 (`sdd-conventions`), 118
   (`interview-protocol`), 62 (`options-analysis`), 88 (`gate-protocol`), 170 (`phase-ideation`), 90 (`phase-spec`) and 36 (`phase-plan`),
   686 in all. At CHG-005 the same count was 643 lines, estimated at roughly 48,000 characters at about 75 characters a line; at the same
   estimate 686 lines are about 51,500, which leaves about 12,500 of the 64,000 that PLG-SIZE-001 and TGT-SIZE-001 allow. The figure is
   an estimate from line counts, not a measurement (confidence low). Steps 4 and 6 of `phase-plan` grow by the text of C007-REQ-107 and
   C007-REQ-125; a measure with `node scripts/check/run.mjs` and `node scripts/check/targets/run.mjs` before and after (they print a finding only
   past a budget) or a character count by the implementer is the first step of C007-COMP-03. The planner (about 15,000 characters over
   `planning` and `sdd-conventions`, estimated) and the critic have room.
4. **`TR-15` follows the first table.** Each path of the first table that a task targets as a bare path (the form `path › symbol` does not
   match) needs a risk referencing the task or a component of it. Eleven paths are listed; the register can cover them with
   five risks: the bundle, the shared fixtures, the cap list, the conductor budget, the test runner.
5. **Text with a pin.** The phase-plan skill must keep eight `## Step n — title` headings; the planner frontmatter and the critic's 26 lines are
   pinned; a skill, agent or template text that names a construct that no mapping table covers stops the generator tests (`regression-set.md` §5).
   None of these is churn; each fails at once and by name.
6. **Low churn is short history.** The skills, the templates and `upgrade.ts` have one or two commits each in a repository whose
   history is two months of three changes; read the counts as "not stable by evidence", not "stable".

## Evidence

- **E-290** `src/lint/rules/index.ts:1` › `-` — commits that touched the file (`git log --oneline -- <file> | wc -l`, HEAD `6ae804b`, 1,012 commits in all): `plugins/architect/scripts/sdd.mjs` 72, `src/cli/commands.ts` 27, `tests/integration/cli/frontend.test.ts` 20, `tests/integration/cap06/cap-exceptions.test.ts` 18, `evals/harness/caps.mjs` 17, `src/lint/rules/index.ts` 10 (last: `616a4e0`, the rules of CHG-005), `src/lint/spec.ts` 6, `src/lint/engine.ts` 5, `evals/harness/fixtures.mjs` 3, `tests/fixtures/gen-large.mjs` 3, `tests/unit/lint/fixtures.test.ts` 2.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127; complexity not measured
- **E-291** `tests/integration/cap06/plan-fixture.ts:1` › `-` — commits that touched the file (`git log --oneline -- <file>`): `plan-fixture.ts` 2 (`e24f695`, `3570bc0`), `tests/integration/cap08/gate-fixture.ts` 2, `tests/integration/chg005/lite-fixture.ts` 1 (`deb770b`), `evals/cap08/revise.mjs` 2, `src/workspace/upgrade.ts` 1 (`5873bae`), `plugins/architect/skills/planning/SKILL.md` 2 (`aa13e2e`, `4b99310`), `plugins/architect/skills/phase-plan/SKILL.md` 1, `plugins/architect/skills/critique-rubrics/SKILL.md` 2 (`12c5eb6`, `8c8f898`), `plugins/architect/agents/sdd-planner.md` 1, the strategy template 1, the task template 1, `templates/lite/20-plan/plan.md` 2 (`9e08f0f`, `7fc66b5`).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127; complexity not measured
- **E-292** `src/lint/spec.ts:1` › `-` — non-empty line counts (Grep count of `.`): `src/lint/spec.ts` 311, `src/workspace/upgrade.ts` 197, `tests/integration/cap06/cap-exceptions.test.ts` 432, `evals/harness/caps.mjs` 264, `evals/harness/fixtures.mjs` 138, `evals/cap08/revise.mjs` 139, `tests/fixtures/gen-large.mjs` 118, `tests/integration/chg005/lite-fixture.ts` 132, `tests/integration/cap08/gate-fixture.ts` 35, `plugins/architect/skills/planning/SKILL.md` 79, `phase-plan/SKILL.md` 36, `critique-rubrics/SKILL.md` 121, `agents/sdd-planner.md` 23; `src/lint/rules/index.ts` 73 lines and `src/lint/engine.ts` 235 lines by reading.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127; complexity not measured
- **E-293** `plugins/architect/agents/sdd-conductor.md:8` › `-` — `skills: sdd-conventions, interview-protocol, options-analysis, gate-protocol, phase-ideation, phase-spec, phase-plan`; non-empty lines of the seven `SKILL.md` files: 122, 118, 62, 88, 170, 90, 36 (686); the CHG-005 impact file counted 643 and estimated "roughly 48,000 characters if a line is about 75 characters, an estimate, not a measurement" (`.sdd/_archive/005-0-1-1-fixes/20-plan/evidence/impact.md:146`); `scripts/check/size.mjs:7-8` and `scripts/check/targets/size.mjs:9-10` set 24,000 per skill and 64,000 per agent; the planner's skills hold 79 + 122 and the critic's 121 + 122 + the lines of `ears-requirements` (not counted).
  - layer: grep · confidence: low
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127; characters estimated from line counts, not measured
- **E-294** `src/lint/engine.ts:226-228` › `lintWorkspace()` — findings are sorted by severity, then `path.localeCompare`, then line, then code, so the position of a rule in `RULES` does not change the report.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-295** `src/lint/types.ts:1` › `-` — commits that touched `src/lint/spec-facts.ts` 5, `src/lint/types.ts` 8 (`git log --oneline -- <file> | wc -l`); `types.ts` declares `LintRule`, `LintContext`, `SpecFacts` and `LintChange`, which the 61 rules and both engine and trace read.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127; complexity not measured
- **E-297** `scripts/test.mjs:198` › `-` — `files` holds absolute paths, given to `node --test` with `cwd: root` at `:248`, `:266` and `:267`, and to `scripts/check/coverage-raw.mjs` at `:253`, which compares them with the absolute paths of the raw files (`scripts/check/coverage-raw.mjs:46`, `:63`; `scripts/check/coverage.mjs:119-123`); ten commits touch the script (last: `cebd596`); run by `package.json:14` and by three steps of `scripts/check.mjs` (`:39`, `:43`, `:62`).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127; complexity not measured
- **E-296** `tests/integration/cli/frontend.test.ts:172-197` › `-` — the one test that lints this repository's `.sdd` copy; 20 commits touch the file (E-290); reached by the rule only for a change whose current phase is approved, which an open plan is not (`regression-set.md` E-276).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
