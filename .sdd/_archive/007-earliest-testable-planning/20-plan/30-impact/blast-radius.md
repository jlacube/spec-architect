---
id: "C007-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Blast radius

What the plan's tasks touch in the existing code, who calls or imports it, and how far a wrong change reaches. Companion files:
`regression-set.md` (tests) and `hotspots.md` (churn and size). Components and files are those of
`../../10-spec/60-architecture/architecture.md` (§2, §9); the spec's own evidence (E-43 … E-253,
`../../10-spec/evidence/spec-evidence.md`) is cited by number and not repeated. This file adds E-254 onwards; the three impact files
share one numbering (blast radius E-254 to E-274, regression set E-275 to E-289, hotspots from E-290).

## 1. Method and disclosures

- Commit `6ae804b` (HEAD). `git diff --stat 7bae733 HEAD` over `src`, `tests`, `evals`, `plugins`, `scripts` and `bench` is empty, so every
  line number that the spec evidence gives at `7bae733` holds at HEAD.
- **ripwire is absent** (`ripwire --version`: exit 127, command not found), so `--callers`, `--impact` and `--test-gate` could not be asked.
  Every entry carries `ripwire failed: exit 127`. TypeScript references come from **Serena** (`find_referencing_symbols` of `RULES`,
  `tables` and `upgradeToFull`); Serena prints 0-based lines, converted here to 1-based. Markdown, `.mjs`, JSON and import lists
  come from **grep** (the Grep tool), each match read to confirm it (confidence medium). LSP and ast-grep were not needed.
- "Transitive reach" counts the production entry points, files or test files reached by following the references up to a CLI command,
  a hook, the MCP server or a test file. It is a lower bound wherever a grep and not a call graph gave it (Markdown, `.mjs`).
- The column Task names the realizing component (C007-COMP-nn, architecture §2), because the tasks are cut in step 4, after this
  step; the planner replaces it by task IDs.
- No test was run and no source file was edited. The generated host packages are not tracked files (section 3, last row).

## 2. Summary table

| Symbol or file | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| `RULES` (`src/lint/rules/index.ts:66`), the registry that gets one import and one entry | 6 files: `src/cli/commands.ts` (import :6, re-export :621), `src/cli/run.ts` (import :8, default `io.rules ?? RULES` :156), `src/mcp/tools/files.ts` (import :19), and the tests `tests/integration/cap06/plan-fixture.ts` (:6, :87), `tests/integration/cap07/TS-702.test.ts` (:5, :9), `tests/unit/lint/fixtures.test.ts` (:9, :32-:46) (E-254) | 4 production entry points run the list through `lintWorkspace`: `sdd lint` (`src/cli/commands.ts:116`), the gate summary and approval (`src/gate/gate.ts:46`), the post-write hook feedback (`src/hooks/post-write.ts:27`) and the MCP quick lint (`src/mcp/tools/files.ts:58`) (E-255); so every `sdd lint`, `gate show`, `gate approve`, `gate record`, every write of an Architect agent on Claude Code and every MCP write; tests: `regression-set.md` | serena + grep | C007-T-001 |
| `lintWorkspace()` (`src/lint/engine.ts:106`) and the scope filter at :131-133 | the 4 entry points above | the new rule is one more member of the list that it filters: quick mode (`--file`, the hook and the MCP write) runs only rules of `scope: "file"`, so a rule of that scope reports on each write of `10-strategy.md` or `plan.md`, while a plan is half-written; with `--phase 10-spec` a finding under `20-plan/` of a rule with phase `20-plan` is dropped, with `--phase 20-plan` it is kept (E-256, E-214) | grep | C007-T-001 |
| New rule module for `LINT-DEMO-001` in `src/lint/rules/` (name by convention, one module per rule) | none today; one after the change (`index.ts`) | adds one error-severity finding class to all 4 entry points and to the gate's refusal (`src/gate/gate.ts:138`, E-68, E-222); reaches the places of architecture §9.3 and the further ones of `regression-set.md` §3 | grep | C007-T-001, C007-T-002, C007-T-003 |
| `tables()` (`src/lint/spec.ts:56`) and `parseBlocks()` (`src/model/blocks.ts:72`), which a demo reader would reuse if it could | `tables()`: 16 production files (`spec.ts` itself at :85 and :111, rules `arch-004`, `con-001`, `err-001`, `gate-001`, `if-002`, `oa-001`, `obs-001`, `plan-001`, `risk-001`, `roll-001`, `task-001`, `tc-001`, `tr-08`, `tr-14`, `tr-15`, and `src/trace/matrix.ts:4,121`) and 1 test (`tests/integration/cap03/TS-311.test.ts`); `parseBlocks()`: 11 call sites in `src/archive`, `src/gate/critic-parse.ts`, `src/lint`, `src/model/graph.ts:148` and `src/workspace/upgrade.ts:33` (E-257, E-258) | every plan, spec and trace reader; a change to either function reaches the whole lint, the trace matrix, the archive and the upgrade. The reading rule of C007-IF-01 §2.4 (a commented-out row is no row, a run of rows goes on after a comment line, a fenced line ends it) is not what `parseBlocks()` gives: it knows fences and not HTML comments, and `tables()` starts a new table when the previous line is not a table line (`spec.ts:60`). So the reader of C007-COMP-06 reads `doc.lines` and does not change these two functions | serena + grep | C007-T-001, C007-T-002 |
| `gatherSpecFacts()` (`src/lint/spec-facts.ts:38`) and `SpecFacts` (`src/lint/types.ts:44-61`) | `src/lint/engine.ts:138` and `src/trace/model.ts:83` | gives the new rule `docs` (every parsed `.md` of the change, `20-plan/10-strategy.md` and `20-plan/plan.md` included), `planStarted` and `planStatus` (`stale` included); it gives no change status: "stopped" must come from the `change.md` frontmatter in `c.graph.files`, and `LintChange.profile` (`engine.ts:138`) gives full or lite. A new `SpecFacts` member would reach the engine and the trace model, and no test builds a `SpecFacts` by hand (E-259) | grep | C007-T-001 |
| `hotspots.md` as read by `tr15` (`src/lint/rules/tr-15.ts:8,38-41`) | the rule `TR-15` only; no rule reads `blast-radius.md` or `regression-set.md` (grep of `src/` for `30-impact`) | every path in the File column of `hotspots.md` that a task names as a bare path in its Targets cells needs a risk that references the task or one of its components, or `TR-15` warns; the `path › symbol` form of a Targets cell never matches (E-260) | grep | C007-T-001, C007-T-002, C007-T-003, C007-T-004, C007-T-007, C007-T-009, C007-T-011 |
| `upgradeToFull()` (`src/workspace/upgrade.ts:175`), expected unchanged | 1 production caller, `changeProfile()` (`src/cli/commands.ts:428`, E-46) | `sdd change profile <NNN> full`; tests: `cap01/TS-125`, `cap01/TS-126`, `chg005/C005-TS-149`, `chg006/C006-TS-116` and the ten files of `chg006` that import `upgrade-fixture.ts` (`regression-set.md` §4). What it writes into `10-strategy.md` is the frontmatter and the `# ` title line of the full template plus the body of the lite section `Strategy` (`append()` :113-122; `frontmatterOf()` :65-71): the section skeleton of the full template, the new section Demos included, never reaches an upgraded file, and the body keeps its level-3 sub-section `### Checkpoints` because `readLite()` splits on level-2 headings only (:34-38) (E-261) | serena + grep | C007-T-007 |
| `plugins/architect/skills/planning/SKILL.md` (103 lines, 79 non-empty): Strategy :11-14, Tasks :16-47, Work breakdown :49-54, Hand-off :77-95 (Ordered task list :83-85), Lite plan :97-102 | preloaded by `sdd-planner` (`agents/sdd-planner.md:8`); named by `phase-plan` step 4 (`SKILL.md:33`); the planner briefs of `evals/cap06/planner.mjs:20` and `evals/chg005/plan-fixtures.mjs:132` say "Quality bar: planning" | the planner on Claude Code; inlined into the planner agent of the Copilot and OpenCode packages; every planner eval case; no test or check reads its text but the two size and tool-name checks of `regression-set.md` §5 (E-262) | grep | C007-T-008 |
| `plugins/architect/skills/phase-plan/SKILL.md` (55 lines, 36 non-empty): steps 4 :31-34, 6 :41-44, 7 :46-49 | preloaded by `sdd-conductor` (`agents/sdd-conductor.md:8`, seven skills) | the conductor on every host, which is the agent nearest to the 64,000-character budget (`hotspots.md` §3); the exact count of eight `## Step n — title` headings is pinned (`regression-set.md` §5) (E-263) | grep | C007-T-009 |
| `plugins/architect/skills/critique-rubrics/SKILL.md`, section `Rubric — plan` :131-136 (P1 to P7) | preloaded by `sdd-critic` (`agents/sdd-critic.md:8`) | the critic on every host; no test and no eval pins the plan rubric text or the item names (grep of `P7` in `tests/` and `evals/` finds nothing); `plugins/architect/evals/route-critic-03/prompt.md:12` and `evals/delegation/gen-suite.mjs:119` only name "the plan rubric" in a routing case (E-264) | grep | C007-T-015 |
| `plugins/architect/agents/sdd-planner.md` (25 lines; body :11-25, frontmatter :1-9) | dispatched by `phase-plan` steps 4 and 6 and by every planner eval; read by the generator for both host packages | the frontmatter is pinned to its row of the CHG-001 agent table (name, model, effort, tools, skills; `tests/integration/cap02/agents-if09.test.ts:35-44`), so only the body may change; the critic file, which stays as it is, is pinned at exactly 26 lines (`tests/integration/cap01/wiring.test.ts:346-358`) (E-265) | grep | C007-T-008 |
| Plan templates: `templates/full/20-plan/10-strategy.md` (18 lines), `templates/full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md` (37), `templates/lite/20-plan/plan.md` (33) | `createChange()` renders them (`src/workspace/change.ts:76`, `resolveTemplate` of `src/workspace/templates.ts:142`); `sdd template show`; the upgrade reads only the frontmatter and title of the full ones; the npm staging copies them | every `sdd change new`: a full change gets the strategy and task templates, a lite change gets `plan.md` with its empty Strategy; scaffolded lite plans become subjects of the new rule as soon as the plan phase starts (E-217, E-218, E-219, E-251 for the evals and the one test). Template checks: `regression-set.md` §5 (E-266) | grep | C007-T-005 |
| `tests/integration/cap06/plan-fixture.ts` › `STRATEGY` (:56-58) and `plan()` (:61-69) | 22 files import the file: the 17 tests `TS-601`, `TS-602`, `TS-603`, `TS-604`, `TS-605`, `TS-606`, `TS-607`, `TS-608`, `TS-610`, `TS-611`, `TS-614`, `TS-615`, `TS-616`, `TS-617`, `TS-618`, `TS-619`, `TS-620` of `cap06`, and `cap07/TS-709.test.ts`, `cap07/trace-fixture.ts`, `cap08/gate-fixture.ts`, `cap09/TS-907.test.ts`, `cap09/tracking-fixture.ts` (E-267) | `gate-fixture.ts` re-exports the plan to 17 more files (next row); `trace-fixture.ts` and `tracking-fixture.ts` feed the trace and tracking tests, which do not lint | grep | C007-T-001 |
| `tests/integration/cap08/gate-fixture.ts` › `approvedChange()` (:20-33) | 17 files import it: `cap07/TS-720`, `cap08/TS-801`, `TS-805`, `TS-807`, `TS-808`, `TS-809`, `TS-810`, `TS-811`, `TS-812`, `TS-813`, `TS-814`, `TS-816`, `TS-819`, `cap08/git-fixture.ts`, `chg005/C005-TS-168`, `cli/exec-lookup.test.ts`, `gate/record.test.ts` (E-268) | the file holds no strategy of its own: it takes `plan()` from `plan-fixture.ts`, so an edit of `STRATEGY` changes the plan hash of all 17; those that approve a phase approve `10-spec`, whose gate lints with `--phase 10-spec` and drops the plan finding; only the second test of `TS-814` approves `20-plan` (E-223, E-225) | grep | C007-T-001 |
| `tests/integration/chg005/lite-fixture.ts` › `litePlan()` (:42-45) | 13 files: `chg005/C005-TS-167`, `C005-TS-168`, `C005-TS-170`, `C005-TS-171`, `report-placement.ts`, and `chg006/C006-TS-108` to `C006-TS-114`, `plan-approval.ts` (E-269) | only `C005-TS-171` approves a plan after a revision (E-206, E-207); the others read hashes, statuses or report fields | grep | C007-T-003 |
| `tests/fixtures/gen-large.mjs` › `generateLarge()` (:66-69, strategy row) | 10 importers: `bench/faults.mjs:18`, `bench/lib.mjs:8`, `bench/mcp-writes.mjs:10` (the constant `CHANGES` only), `evals/harness/fixtures.mjs:7`, `scripts/check/encoding.mjs:20`, `tests/fixtures/fixtures.ts:13`, `tests/integration/cap01/TS-105.test.ts:8`, `cap07/TS-705.test.ts:8`, `tests/integration/determinism.test.ts:8`, `tests/integration/faults.test.ts:11` (E-270) | `fx-large` (20 full changes, each plan `draft`, one milestone row, no demo row) feeds `bench/lint.mjs`, `bench/lint-quick.mjs`, `bench/session-start.mjs`, `bench/mcp-writes.mjs` and the one approval of `faults.test.ts:32` and `bench/faults.mjs:25`; the 20 changes would give 20 findings to the two lint benches, whose exit code is accepted at 0 or 1 (E-210, E-220) | grep | C007-T-001 |
| `evals/harness/fixtures.mjs` › `FX_GATE_PLAN` (:99-110) and `fxGate()` (:146-159); `evals/cap08/revise.mjs` › `revised()` (:137) with the lite plan written at :131 | `evals/harness/fixtures.mjs`: 33 eval and harness files import it; its variant `ready-to-archive` is used by one case only, `evals/targets/generator/TS-132.eval.mjs:33-34`; `revise.mjs`: one importer, `evals/cap08/TS-815.eval.mjs:8,15` (E-271) | the other 32 importers use other exports of `fixtures.mjs` (`makeWorkspace`, `ROOT`, other builders) and are not reached; the case of `TS-815` asserts on shown text and on a `10-spec` gate (E-216) | grep | C007-T-003 |
| `evals/harness/caps.mjs` › `CAP_EXCEPTIONS` (:117) and `tests/integration/cap06/cap-exceptions.test.ts` (:206, :321, :335-336) | the list is named only in `caps.mjs` and in the test (import :34; E-237) | three new rows at a session cap of 1.00 USD: the literal at :206, the length at :321, and both explicit lists at :335-336 change together, and the test reads each new row's case file at :343, which must exist and be non-empty (E-232 to E-236) | grep | C007-T-011 |
| `plugins/architect/scripts/sdd.mjs` (the tracked bundle) | `runBundled()` through `tests/integration/cli/helpers.ts:12` (`CLI`), the hooks (`hooks/hooks.json`), `bench/*.mjs`, the generator's CLI copy for Copilot, `architect-sdd` | rebuilt by `npm run build` (the first step of `npm test`); the file is the one place where the new rule runs for the hooks, the benches and the Copilot copy; DoD item C007-DOD-011 asks for a clean `git status` after the build (E-274) | grep | C007-T-001, C007-T-002, C007-T-003, C007-T-018 |
| Generated host packages (Copilot, OpenCode) and the staged `architect-sdd` templates | not tracked: `dist/` is in `.gitignore:6`, and `scripts/generate/main.ts:113` writes to `dist` by default (E-273) | regenerated by `npm run generate`; the generator reads the same plugin text, so a new construct in a skill, agent or template text can stop it (`ERR-GEN-001`, `ERR-GEN-002`); the tests that run the generator on a copy of the real plugin pin the error list (`regression-set.md` §5) | grep | C007-T-018 |
| `scripts/test.mjs`, the test runner | `regression-set.md` §2, row "Test runner itself" (E-297 in `hotspots.md`) | `regression-set.md` §2 | grep | C007-T-021 |

## 3. What the plan should know

1. **The new reader does not reuse `tables()`.** The reading rule of C007-IF-01 §2.4 differs from `parseBlocks()` and `tables()` on
   comments and on a run of rows (row 4). A reader over `doc.lines` leaves `tables()` and its 16 callers alone. The subject of the full
   profile is enumerated as `LINT-PLAN-001` does it (the milestone IDs in the first cell of `tables()` rows, C007-IF-01 §8), so the one rule
   uses both readers: `tables()` read-only for the milestones, its own reader for the demo rows. Whether the reader sits in the new rule
   module or in a new file of `src/lint/` is a plan choice; `src/lint/spec.ts` (311 lines, fan-in 16) is the file to keep out of it.
2. **Rule scope decides who sees a half-written plan.** With `scope: "file"` the rule reports on each write of the strategy file through the
   post-write hook and the MCP quick lint (row 2); with `scope: "change"` only `sdd lint`, the gate and the auditor do. The spec's
   work-in-progress text (architecture §6) assumes the findings show while the planner writes. The plan fixes the scope in the rule's task;
   the existing plan rules `plan001`, `task001` to `task005`, `tc001`, `risk001`, `roll001`, `hand001` and `hand003` use `scope: "file"`,
   and `tr06`, `tr08`, `tr11`, `tr12`, `tr14`, `tr15`, `hand002` and `obs001` use `change` (E-256).
3. **The stopped status has no ready source.** `SpecFacts` carries plan status and kind, not the change status. Reading it from the
   `change.md` frontmatter in the rule needs no engine change; a new fact would touch `engine.ts` and the trace model (row 5).
4. **The upgrade really is unchanged by the templates.** Its output for the strategy file takes the frontmatter and title of the full
   template and the lite body; the new template text matters to it only through the first two (row 7). The code that must not change is
   `PLAN_MAP` (:52-56, key `Strategy`) and the level-2 split of `readLite()` (:34-38); the lite template must keep `## Strategy` and put the
   checkpoint table in a level-3 sub-section, which the spec already does (C007-IF-01 §2.3, §10).
5. **`hotspots.md` is read by a rule.** The paths that `hotspots.md` lists oblige risks (row 6); that file lists only paths for which the
   register will carry a risk.

## Evidence

- **E-254** `src/lint/rules/index.ts:66` › `RULES` — referenced by `src/cli/commands.ts` (import :6, re-export :621), `src/cli/run.ts` (import :8; `execute` passes `io.rules ?? RULES` at :156), `src/mcp/tools/files.ts` (import :19) and, in tests, `tests/integration/cap06/plan-fixture.ts` (import :6, use :87), `tests/integration/cap07/TS-702.test.ts` (import :5, use :9) and `tests/unit/lint/fixtures.test.ts` (import :9, uses :32, :37, :42, :46); the list is 61 rules at lines 67-72, the plan rules last; Serena lines are 0-based and were converted by adding one.
  - layer: serena · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-255** `src/lint/engine.ts:106` › `lintWorkspace()` — four production callers: `src/cli/commands.ts:116` (`lint`), `src/gate/gate.ts:46` (gate lint of the phase, with `ctx.rules`), `src/hooks/post-write.ts:27` (`file`, `phase: null`) and `src/mcp/tools/files.ts:58` (`quickLint`, `file`, `phase: null`, `rules: RULES`).
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-256** `src/lint/engine.ts:131-133` › `lintWorkspace()` — `quick` is true when `--file` is given and then only rules with `scope === "file"` run (line 133); `inScope()` (lines 89-93) keeps a finding when its path is the file, when the phase is null, or when the path lies under `<change>/<phase>/`; lines 217-218 keep a finding of a rule whose `phase` equals the requested phase when the path is inside the change; of the existing plan rules `plan001` (`plan-001.ts:13`), `task001` to `task005` (`task-004.ts:68` among them), `tc001`, `risk001`, `roll001`, `hand001`, `hand003` and `tr07` have `scope: "file"`, and `tr06`, `tr08`, `tr11`, `tr12`, `tr14`, `tr15` (`tr-15.ts:31`), `hand002` and `obs001` have `scope: "change"`.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-257** `src/lint/spec.ts:56` › `tables()` — referenced in `src/lint/spec.ts` (:85, :111), `src/lint/rules/arch-004.ts`, `con-001.ts`, `err-001.ts`, `gate-001.ts`, `if-002.ts`, `oa-001.ts`, `obs-001.ts`, `plan-001.ts`, `risk-001.ts`, `roll-001.ts`, `task-001.ts`, `tc-001.ts`, `tr-08.ts`, `tr-14.ts`, `tr-15.ts` (two uses), `src/trace/matrix.ts` (import :4, use :121) and `tests/integration/cap03/TS-311.test.ts`; Serena lines converted by adding one.
  - layer: serena · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-258** `src/model/blocks.ts:100-103` › `parseBlocks()` — a line whose first non-blank character is `|` is a table row unless it is a separator, outside fences (fences at :80-94); no branch reads `<!--`; `splitCells()` (:46-66) reads `\|` as an escaped pipe; `tables()` (`src/lint/spec.ts:59-68`) starts a new table when the previous line is not a table line; `parseBlocks()` call sites: `src/archive/living.ts:28`, `src/archive/plan.ts:55,74,150,175,180`, `src/gate/critic-parse.ts:31`, `src/lint/engine.ts:68`, `src/lint/spec-facts.ts:20,49`, `src/model/graph.ts:148`, `src/workspace/upgrade.ts:33`.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-259** `src/lint/spec-facts.ts:74-82` › `gatherSpecFacts()` — returns `kind`, `personas`, `systems`, `sections`, `docs`, `interfaces`, `planStarted` and `planStatus` (the `phases.20-plan.status` string, or null); no member holds the change `status`; `docs` is filled for every `.md` file of the graph (lines 45-50); callers `src/lint/engine.ts:138` and `src/trace/model.ts:83`; `SpecFacts` is declared at `src/lint/types.ts:44-61` and `LintChange` carries `profile` (`engine.ts:138`); a grep of `tests/` for `planStatus` finds fixtures that set the status in `change.md`, none that builds a `SpecFacts` (the one use of the facts is `tests/unit/lint/spec-facts.test.ts:39`, through `gatherSpecFacts`).
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-260** `src/lint/rules/tr-15.ts:38-41` › `tr15` — reads the table of `20-plan/30-impact/hotspots.md` whose header has a `file` or `path` column and collects each cell with backticks, a trailing `:<n>` and a leading `./` removed (`clean`, line 9); a task's Targets cells are split on `,` and `;` only and cleaned the same way (lines 15-18), so `path › symbol` does not equal a listed path; the finding is a warning for a task that is not dropped, names a hotspot path and has neither a risk referencing it or one of its components (lines 44-48); a grep of `src/` for `30-impact` finds this file only.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-261** `src/workspace/upgrade.ts:113-122` › `append()` — for a target not yet written, the file text is `frontmatterOf(template)` (the frontmatter lines with the status replaced, and the first `# ` line, lines 65-71) followed by the chunk; for the Strategy section the chunk is the lite body unchanged (line 159); `readLite()` takes level-2 headings as sections (lines 34-38), so a `###` sub-section stays inside the body; `PLAN_MAP` (lines 52-56) keys on the heading text `Strategy`.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-262** `plugins/architect/skills/planning/SKILL.md:1-102` › `-` — 103 lines, 79 non-empty; sections Strategy (:11-14), Tasks (:16-47), Work breakdown (:49-54), Test plan (:56-59), Risks (:61-65), Rollout (:67-70), Observability (:72-75), Hand-off (:77-95), Lite plan (:97-102); preloaded by `sdd-planner` (`agents/sdd-planner.md:8`); named at `skills/phase-plan/SKILL.md:33`; the brief builders `evals/cap06/planner.mjs:20` and `evals/chg005/plan-fixtures.mjs:132` carry the line "Quality bar: planning, sdd-conventions"; the tests that read it are `tests/integration/cap02/skills-portability.test.ts` and the structure checks only.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-263** `plugins/architect/skills/phase-plan/SKILL.md:31-49` › `Steps 4 to 7` — step 4 (:31-34) dispatches `sdd-planner` for `10-strategy.md`, `40-work-breakdown.md` and `50-tasks/T-*.md`; step 6 (:41-44) dispatches it for `70-risks.md`, `75-rollout.md`, `78-observability.md` and `handoff.md`; step 7 (:46-49) names the plan rubric; 55 lines, 36 non-empty; preloaded by `agents/sdd-conductor.md:8` together with `sdd-conventions`, `interview-protocol`, `options-analysis`, `gate-protocol`, `phase-ideation`, `phase-spec`.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-264** `plugins/architect/skills/critique-rubrics/SKILL.md:131-136` › `Rubric — plan` — items P1 to P7 in one paragraph; 153 lines, 121 non-empty; preloaded by `agents/sdd-critic.md:8`; a grep of `P7` over `tests/` and `evals/` finds no file; `plugins/architect/evals/route-critic-03/prompt.md:12` and `evals/delegation/gen-suite.mjs:119` ask for a review "against the plan rubric" and assert routing to the critic only; `plugins/architect/templates/full/20-plan/90-critic-report.md:24` names the plan rubric in a comment.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-265** `plugins/architect/agents/sdd-planner.md:2-9` › `-` — frontmatter `name`, `model: opus`, `effort: high`, `tools: Read, Grep, Glob, Write, Edit, Bash`, `skills: planning, sdd-conventions`; the test at `tests/integration/cap02/agents-if09.test.ts:35-44` compares name, model, effort, tool list and skill list with the row `A7` of the CHG-001 agent table; the body is lines 11-25 (23 non-empty lines in all); `tests/integration/cap01/wiring.test.ts:346-358` plants a line at line 26 of the critic agent and asserts that it has exactly 26 lines.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-266** `src/workspace/change.ts:76` › `createChange()` — `render()` resolves each template through `resolveTemplate(options.profile, rel, tpl)` (`src/workspace/templates.ts:142`); `src/cli/template-cmd.ts:27` is the second caller; `plugins/architect/templates/full/20-plan/10-strategy.md` has 18 lines (sections `## 1. Approach`, `## 2. Sequencing rationale` with the table `Decision | Reason | Source`, `## 3. Milestones`), the full task template 37 lines (six `##` sections, `Done when` with two boxes) and `templates/lite/20-plan/plan.md` 33 lines (`## Strategy` empty, `## Tasks`, `## Test mapping`, `## Risks`, one HTML comment at :29).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-267** `tests/integration/cap06/plan-fixture.ts:56-69` › `plan()` — imported by `tests/integration/cap06/TS-601.test.ts`, `TS-602`, `TS-603`, `TS-604`, `TS-605`, `TS-606`, `TS-607`, `TS-608`, `TS-610`, `TS-611`, `TS-614`, `TS-615`, `TS-616`, `TS-617`, `TS-618`, `TS-619`, `TS-620`, `tests/integration/cap07/TS-709.test.ts:10`, `tests/integration/cap07/trace-fixture.ts:6`, `tests/integration/cap08/gate-fixture.ts:8`, `tests/integration/cap09/TS-907.test.ts:5` and `tests/integration/cap09/tracking-fixture.ts:7`; `STRATEGY` is one constant at lines 56-58 and `plan()` puts it at `20-plan/10-strategy.md` for every caller.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-268** `tests/integration/cap08/gate-fixture.ts:20-33` › `approvedChange()` — imported by `tests/integration/cap07/TS-720.test.ts:7`, `tests/integration/cap08/TS-801.test.ts:9`, `TS-805`, `TS-807`, `TS-808`, `TS-809`, `TS-810`, `TS-811`, `TS-812`, `TS-813`, `TS-814`, `TS-816`, `TS-819`, `tests/integration/cap08/git-fixture.ts:6`, `tests/integration/chg005/C005-TS-168.test.ts:8`, `tests/integration/cli/exec-lookup.test.ts:18` and `tests/integration/gate/record.test.ts:9`; the `gate approve` calls of `TS-805`, `TS-808`, `TS-809`, `TS-810` and `TS-816` name `10-spec` (e.g. `TS-805.test.ts:20`), `TS-813.test.ts:20` and `TS-814.test.ts:37` name `20-plan` (E-228, E-223).
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-269** `tests/integration/chg005/lite-fixture.ts:42-45` › `litePlan()` — imported by `tests/integration/chg005/C005-TS-167.test.ts:8`, `C005-TS-168.test.ts:9`, `C005-TS-170.test.ts:6`, `C005-TS-171.test.ts:6`, `tests/integration/chg005/report-placement.ts:7`, `tests/integration/chg006/C006-TS-108.test.ts:8` to `C006-TS-114.test.ts:8` (seven files) and `tests/integration/chg006/plan-approval.ts:9`; a grep of `chg005` and `chg006` for the argument `"lint"` finds `tests/integration/chg005/C005-TS-146.test.ts:40` and the helper `tests/integration/chg005/lint-fixture.ts:65` only.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-270** `tests/fixtures/gen-large.mjs:66-69` › `generateLarge()` — imported by `bench/faults.mjs:18`, `bench/lib.mjs:8`, `bench/mcp-writes.mjs:10`, `evals/harness/fixtures.mjs:7`, `scripts/check/encoding.mjs:20`, `tests/fixtures/fixtures.ts:13`, `tests/integration/cap01/TS-105.test.ts:8`, `tests/integration/cap07/TS-705.test.ts:8`, `tests/integration/determinism.test.ts:8` and `tests/integration/faults.test.ts:11`; `fxLarge()` (`tests/fixtures/fixtures.ts:62`) is called by `bench/lint.mjs:6`, `bench/lint-quick.mjs:8`, `bench/mcp-writes.mjs:28`, `bench/session-start.mjs:7` and `tests/unit/fixtures.test.ts:40` (which counts the 20 change folders only).
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-271** `evals/harness/fixtures.mjs:99-110` › `FX_GATE_PLAN` — 33 files of `evals/` import `fixtures.mjs`; `fxGate()` (:146) is used by `evals/targets/gate/TS-613.eval.mjs`, `TS-634`, `TS-635`, `evals/targets/question-tool/TS-217.eval.mjs`, `TS-316` and, with the variant `ready-to-archive`, by `evals/targets/generator/TS-132.eval.mjs:33-34` only; `evals/cap08/revise.mjs:131-137` is imported only by `evals/cap08/TS-815.eval.mjs:8` (fixture at :15).
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-272** `evals/harness/caps.mjs:117` › `CAP_EXCEPTIONS` — a frozen list of 94 rows from :117; the last four rows are the CHG-005 planner cases at :221-224; `capCheck()` (:248) returns the session cap of a row that has `sessionUsd` (:263); `tests/integration/cap06/cap-exceptions.test.ts` imports it at :34 and pins it at :206, :321 and :335-336 (E-232 to E-237 hold at HEAD).
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-273** `scripts/generate/main.ts:113` › `-` — `const out = resolve(cwd, values.out ?? "dist")`; `.gitignore:6` lists `dist/`; the generated Copilot and OpenCode packages are therefore not tracked files; the generator's constructs are listed in `plugins/architect/targets/opencode.json:86-103` (CLI path, plugin root and data, command and agent references, `AskUserQuestion`, task tools, `ToolSearch`, MCP tool names, `Bash`, `Glob`) and the same in `copilot.json`.
  - layer: grep · confidence: high
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-274** `plugins/architect/scripts/sdd.mjs:1` › `-` — the tracked bundle, 72 commits (`git log --oneline` of the file); `tests/integration/cli/helpers.ts:12` sets `CLI` to this file for `runBundled()`; `package.json:14` runs `node scripts/build.mjs && node scripts/test.mjs` for `npm test`, and `:17` builds before `bench/run.mjs`, so tests and benches run on a freshly built bundle.
  - layer: grep · confidence: medium
  - commit: 6ae804b · pattern: -
  - disclosures: ripwire failed: exit 127
