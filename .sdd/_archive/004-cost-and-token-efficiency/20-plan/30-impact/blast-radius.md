---
id: "C004-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Blast radius

What the components of `../../10-spec/60-architecture/architecture.md` touch in the existing code, the plugin texts, the host
variants and the bundle; who calls or reads each place; how far a wrong change reaches. Companion files: `regression-set.md`
(tests, evals, checks) and `hotspots.md` (churn and size). The spec's own evidence (E-01 to E-69 of the baseline survey,
E-70 to E-131 of `../../10-spec/evidence/spec-evidence.md`) is cited by number and not repeated. This file adds E-132
onwards; the three impact files share one numbering (blast radius E-132 to E-171, regression set from E-172, hotspots after it).

## 1. Method and disclosures

- Commit `f211f20` (HEAD). `git diff --stat dec4dfc HEAD` over `src`, `tests`, `evals`, `plugins`, `scripts`, `bench` and `docs`
  is empty, so every line number that the spec evidence gives at `dec4dfc` holds at HEAD.
- **ripwire is absent** (`ripwire --version`: exit 127, command not found), so `--callers`, `--impact` and `--test-gate` could not
  be asked. Every entry carries `ripwire failed: exit 127`. TypeScript references come from **Serena** (`find_referencing_symbols`
  of `gateSummary`, `record`, `approve`, `nextId`, `WRITING_COMMANDS`; `find_symbol` of `userDataFolder`); Serena prints 0-based
  lines and its snippets are numbered 0-based too, so every line below is converted to 1-based. Markdown, `.mjs`, JSON and import
  lists come from **grep** (the Grep tool), each match read to confirm it (confidence medium). LSP and ast-grep were not needed.
- "Transitive reach" counts the production entry points, files or test files reached by following the references up to a CLI
  command, a hook, the MCP server, a generated package or a test file. It is a lower bound wherever grep and not a call graph gave it.
- The column Component names the realizing component (architecture §2); the planner replaces it by task IDs in step 4.
- **Untracked inputs.** `git ls-files scripts/measure docs/chg004-usage` prints nothing: `scripts/measure/session-usage.mjs`
  (the method the usage engine follows, E-109 to E-112) and `docs/chg004-usage/` exist in the working tree only. The plan must
  commit or copy what the usage engine needs from them; a clone of HEAD does not hold them.
- No test was run and no source file was edited. Generated host packages are not tracked files (`.gitignore:6` holds `dist/`).

## 2. Summary table

| Symbol or file | Direct callers | Transitive reach | Layer | Component |
|---|---|---|---|---|
| `ROWS` and `COMMANDS` (`src/cli/commands.ts:554`, `:592`): the command table; six new rows, `--count` on `id next` (:560), `--kind` on `change revise` (:558) and `gate record` (:567) | `src/cli/run.ts` (import :9; `GROUPS` :32; `findCommand` :39, :43; help :57-58); `tests/guards/writing-commands.test.ts` (:13, :64-72); `tests/integration/cli/frontend.test.ts` (:11, :64, :157) (E-132, E-133) | every `sdd` call on every host (the one bundle); the help list; the SDD_DEBUG test that runs every row with its `sampleArgs` (`frontend.test.ts:157-165`); rows `check`, `pack`, `review-baseline`, `usage` take their `writes` property from `WRITING_COMMANDS` (:592) | grep | C004-COMP-001 |
| `WRITING_COMMANDS` (`src/cli/writing-commands.ts:25`, 22 rows): four rows added (`check`, `pack`, `review-baseline`, `usage`) | Serena: `src/hooks/guard-bash.ts` (import :22, `WRITING_GROUP_NAMES` :175, lookup :186-187); `src/cli/commands.ts` (:45, :592); `scripts/generate/emit/opencode-permissions.ts` (:23, :70); tests `writing-commands.test.ts` (:13, :55-92), `tests/integration/cap02/permissions.test.ts` (:30, :139) (E-134, E-135) | the Claude Code bash guard, the sdd MCP server shell and the Copilot guard hooks (one core, `decideBash`), and the OpenCode permission rules, which read only rows with guard `deny` (:70), so four `cwd` rows add no generated rule; guard corpus `tests/guards/bash-corpus.json` needs three cases per new row (E-136, E-169) | serena | C004-COMP-001 |
| `gateSummary()` (`src/gate/gate.ts:62`): lines appended after `Proposed waivers` (:99, :101) | Serena: `gateShow` (`src/cli/commands.ts:135`) only (E-137) | one production entry, `sdd gate show`, which the conductor runs at every gate and the gate protocol prints verbatim (E-19); tests and evals that read its text are in `regression-set.md` | serena | C004-COMP-002 |
| `revisionImpact()` (`src/gate/gate.ts:56`) and `impact()` / `impactLines()` (`src/gate/revise.ts:19`, `:34`), generalised by C004-COMP-003 | `impact`: `revisionImpact` only (E-93); `impactLines`: `gate.ts:20` import, `:58` | the impact lines of `gate show` for an `in-revision` phase; no test imports `src/gate/revise.ts`: the function is exercised only through the bundled CLI in `tests/integration/cap08/TS-814.test.ts:45-60` and the eval `evals/cap08/TS-815.eval.mjs` (E-138) | grep | C004-COMP-003 |
| `record()` (`src/gate/gate.ts:184`): gains the revision kind, the usage entry and, for a phase already `in-revision`, the status kept | Serena: `changeRevise` (`commands.ts:176`), `changeStop` (:186), `gateRecord` (:196) (E-139) | `sdd change revise`, `sdd change stop`, `sdd gate record`; every conductor revise and stop; the cell text `**Revise**` is read by tests (`regression-set.md` §3) | serena | C004-COMP-002 |
| `approve()` (`gate.ts:154`) and `approvalBlockers()` (`:129`): the usage entry is taken after the refusal checks, the Usage cell set from it | Serena: `gateApprove` (`commands.ts:156`); `approvalBlockers` is also called by `gateApprove` at :150 before the note check (E-140) | every approval; through the gate fixture of `tests/integration/cap08/gate-fixture.ts` 17 test files approve a phase; `tests/integration/faults.test.ts:32` and `bench/faults.mjs` approve on `fx-large` (E-141) | serena | C004-COMP-002 |
| `appendGateLog()` (`src/workspace/change-md.ts:107`): six columns stay | `gate.ts:171`, `:197` only | every Gate log row of every change; `LINT-GATE-001` (`src/lint/rules/gate-001.ts:9`) reads the Usage cell (E-142) | grep | C004-COMP-002 |
| `nextId()` (`src/workspace/ledger.ts:125`): a count in one read-modify-write | Serena: `idNext` (`commands.ts:437`); `tests/unit/workspace/ledger.test.ts` (:28-31, :52-59) (E-143) | `sdd id next` for every author on every host; five test files call it through the CLI (`regression-set.md` §4); no lock exists, so a count call must stay one write (E-99) | serena | C004-COMP-004 |
| `ROOT_FILES` (`src/workspace/layout.ts:2`) and `isKnownRootEntry()` (:7) | `isKnownRootEntry`: `src/lint/rules/ws-002.ts:13` only; `src/workspace/init.ts:41` reads `ROOT_DIRS` only (E-144) | `LINT-WS-002` info for every unknown `.sdd/` entry: without the new name a workspace that holds `usage.jsonl` gets one info finding per lint | grep | C004-COMP-006 |
| `src/io/paths.ts` (309 non-empty lines; `userDataFolder` :51): the transcript folder resolver is added here | 19 production importers (`src/cli/commands.ts`, `src/lint/engine.ts`, `src/gate/gate.ts`, `src/gate/commit.ts`, `src/hooks/*`, `src/mcp/*`, `src/workspace/*`, `src/cli/*`) and 5 test files (E-145) | additive: no existing export changes, so the 19 importers are not edited; the only platform-specific code of the change (C004-CON-07) | serena + grep | C004-COMP-009 |
| `CATALOGUE` (`src/cli/errors.ts:29`): `ERR-CLI-023`, `WARN-CLI-002` to `WARN-CLI-004` | `src/cli/errors.ts` exports `formatError`, `CliError`; `frontend.test.ts:10` | the test at `frontend.test.ts:27-46` compares the catalogue with the `errors.md` of CHG-001 and CHG-002 only, so the new rows fail it until it reads the CHG-004 file too (E-146) | grep | C004-COMP-001 |
| `plugins/architect/scripts/sdd.mjs` (14,421 non-empty lines, tracked bundle) | built by `scripts/build.mjs:22` from `src/cli.ts`; run by `tests/integration/cli/helpers.ts:12` (`CLI`), `hooks/hooks.json`, `bench/*.mjs`; copied into the Copilot package (`scripts/generate/model.ts:53`, `emit/copilot.ts:264`) and into `architect-sdd` (`scripts/package.mjs:137`) (E-147) | all of the above; see §4 for the rebuild steps | grep | all code components |
| `plugins/architect/agents/sdd-conductor.md` (70 non-empty lines) | preload of seven skills (:8); dispatch list (:7); generated variants (`targets/*.json` anchor on :19) | the conductor on every host; four of its lines are pinned by number (§3, item 1) (E-148) | grep | C004-COMP-010 |
| `skills/phase-spec`, `phase-plan`, `phase-ideation` `SKILL.md` (step 6 :74, step 7 :56, step 7 :141 name the auditor; each skill keeps the headings Step 1 to Step 8) | preloaded by the conductor only | the conductor on every host, near its 64,000-character budget (`hotspots.md` §3); the heading test of `regression-set.md` §5 (E-149) | grep | C004-COMP-010 |
| `skills/gate-protocol/SKILL.md` (88 non-empty lines; §2 :18, §3 :27, §4 :54, §5 :81; wiring section :99) and its variants `targets/{copilot,opencode}/wiring/gate-protocol.md`, `gate-protocol-reference.md` | preloaded by the conductor; inlined into it on the Copilot and OpenCode packages | line 99 and the anchor line of `gate-protocol-reference` are pinned (§3, item 1); `commands/revise.md` and the gate protocol carry the correction path (C004-COMP-011) (E-150) | grep | C004-COMP-011 |
| `skills/interview-protocol/SKILL.md` (118 non-empty lines; §1 :11, §4 :56, §7 :119; wiring section :136) | preloaded by the conductor; inlined on the other hosts | the line of the wiring heading (:136) is pinned; two text rules are pinned by `chg006` (§3, item 1) (E-151) | grep | C004-COMP-010 |
| `skills/sdd-conventions/SKILL.md` (122 non-empty lines; CLI paragraph :13-15, file-inspection :16-18, ID rule :52, lint rule :106) | preloaded by **all ten** agents | every byte added is paid by every dispatch; lines 13 to 18 are anchors of two host variants and are pinned by number (§3, item 1) (E-152) | grep | C004-COMP-013 |
| Author agents `sdd-architect.md` (:22-23), `sdd-planner.md` (:24-25), `sdd-spec-writer.md` (:27-29), `sdd-test-designer.md` (:20, :22); skills that state one ID per call: `diagramming` (:25), `ears-requirements` (:51), `acceptance-scenarios` (:17), `architecture-decisions` (:21), `dod-catalogue` (:21), `planning` (:188), `options-analysis` (:42) | each agent is dispatched by a phase skill; the skills are preloaded by their agents | `planning/SKILL.md` is read by 17 test files of `chg007` (§3, item 5); the rest have no text test (E-153) | grep | C004-COMP-013 |
| `agents/sdd-critic.md` (24 non-empty lines, 26 lines in all; :22 holds the revision rule) and `skills/critique-rubrics/SKILL.md` (`Re-review of a revision` :186, `reviewed_ids` :23) | the critic; the report parser `src/gate/critic-parse.ts` reads findings, not `reviewed_ids` (E-123) | the critic file must stay exactly 26 lines (§3, item 2); the section is pinned by the eval `TS-714` only (E-154) | grep | C004-COMP-012 |
| `agents/sdd-auditor.md` (22 non-empty lines; commands :15-18) and its host variant `targets/*/wiring/cli-auditor.md` | dispatched by no phase after the change (C004-CON-06); named by routing evals | line 13 and the anchor line are pinned; the paid evals `TS-715` and the Copilot routing eval read the four commands (§3, item 3; E-155) | grep | C004-COMP-014 |
| `commands/revise.md` (18 non-empty lines; step 2 :11, step 3 :14, step 4 :17) | the `/architect:revise` command; generated as `architect-revise.md` per host | no test names the file (E-124); `PLG-DUP-001` bars more than 10 shared lines with an agent body (E-127) | grep | C004-COMP-011 |
| `templates/constitution/constitution.md` (Version control :46) and `commands/init.md` (:27, :32-33 list the sections) | `sdd init` and `sdd template show constitution/constitution.md` | `tests/integration/cli/template.test.ts:58-60` compares the shown text with the shipped one, so it follows the file; the tarball staging copies the template (E-156) | grep | C004-COMP-015 |
| `plugins/architect/targets/copilot.json` and `opencode.json` (variant anchors :107-272) | read by the generator for each package | an anchor is the exact text of a source line: seven anchors sit on lines that the change edits (§3, item 1) (E-157) | grep | C004-COMP-010, C004-COMP-011, C004-COMP-013, C004-COMP-014 |
| `evals/harness/caps.mjs` (`CAP_EXCEPTIONS` :117) and the case files `evals/cap07/TS-714.eval.mjs`, `TS-715.eval.mjs`, `critic.mjs` | `caps.mjs`: the harness runner and `tests/integration/cap06/cap-exceptions.test.ts` (:34); `critic.mjs`: the five cases of `cap07` | two new rows at a session cap of 1.50 USD (modelled on the `C007-run-*` rows :227-229); the pinning test holds the literal, the length and four explicit lists (§3, item 6) (E-158) | grep | C004-COMP-017 |
| `README.md` (52 non-empty lines; Quickstart :33), `plugins/architect/README.md` (agents table :142, auditor row :155, workspace layout :162), `CHANGELOG.md`, `docs/dogfood.md`, `docs/nfr-results.md` | no test reads the root README or the docs (E-84 to E-86) | `plugins/architect/README.md` is read by `tests/integration/cap02/readme-targets.test.ts:19`; a version bump also touches the files of §4 (E-159) | grep | C004-COMP-016 |

## 3. What the plan should know

1. **Line-numbered pins on the texts that the change edits.** A text edit that adds or removes a line above one of these lines fails
   a test, or a generator anchor, unless the pin moves with it:
   - `agents/sdd-conductor.md`: line 19 (`cli-conductor` anchor, `wiring.test.ts:203`), line 49 (`constructs.test.ts:163`), lines 64
     and 69 (`AskUserQuestion`, `constructs.test.ts:278-279`, `:336-337`). Line 44 names the auditor and may change in place.
   - `agents/sdd-auditor.md`: line 13 (`wiring.test.ts:204`, `constructs.test.ts:183`) and the anchor text of `cli-auditor` in both target tables.
   - `skills/sdd-conventions/SKILL.md`: line 13 (`cli-conventions`) and lines 16 to 18 (`file-inspection`, `wiring.test.ts:202`, `:430`); the new `--count`
     and lint text goes inside lines 14-15 or after line 18.
   - `skills/gate-protocol/SKILL.md`: the wiring section at line 99 (`wiring.test.ts:275` expects `SKILL.md:99` in an error text); the added
     correction, one-gate and open-findings text sits above it, so that test constant moves with the edit.
   - `skills/interview-protocol/SKILL.md`: the wiring heading at line 136 (`wiring.test.ts:159-160`); `chg006` pins two sentences of it
     (`C006-TS-117.test.ts:11-13`).
2. **The critic agent is pinned at exactly 26 lines** (`wiring.test.ts:347`, `:355`): the revision rule at line 22 can change in place; a longer
   text moves `CRITIC_LINE` and the three tests that plant line 26.
3. **The auditor change breaks two paid evals and one routing eval by design.** `evals/cap07/TS-715.eval.mjs:23` requires `lint --json`,
   `trace`, `stale check` and `status --write` as four ordered calls; `evals/targets/routing/ROUTE-auditor.eval.mjs:38` requires a call that matches `lint`.
   `sdd check` matches neither; the `description` of the auditor carries the routing trigger words `lint`, `trace`, `status` (`evals/delegation/gen-suite.mjs:121-123`).
4. **The Revise cell changes its text.** `**Revise**` becomes `**Revise** (revision)` or `(correction)` (C004-IF-005 §2):
   `tests/integration/gate/record.test.ts:17` matches `\*\*Revise\*\* \| "spike S-07 findings"` and fails; `TS-814.test.ts:20` matches `/\*\*Revise\*\*/` and keeps passing.
5. **`planning/SKILL.md` is the most-read text.** 17 `chg007` test files read it by section or by sentence (16 numbered `C007-TS` files from `C007-TS-103` to `C007-TS-165`, and `review-points.test.ts:7`);
   its line 188 states one ID per call. An edit there is made as a sentence change, not a reflow, and then the seventeen are the regression set.
6. **The cap-exception pin changes five numbers.** `cap-exceptions.test.ts`: the literal ends at :318, the total at :326 (97 to 99; after CHG-020 dropped the row `TS-226-blocking` at C020-T-010, 96 to 98: D-002), the null-`rerunUsd` list at :340,
   the `sessionUsd` list at :341; the test also reads each new row's case file (:348), which must exist before the row.
7. **The spec's own tests read only the older contracts.** `writing-commands.test.ts:32` reads `specFile("002", …hooks-contract-delta.md)`; `frontend.test.ts:19-20` reads the
   `errors.md` and the CLI contracts of CHG-001 and CHG-002. The CHG-004 files (`hooks-contract-delta.md`, `errors.md`, `sdd-cli-delta.md`) are invisible to them until the
   tests add `specFile("004", …)`; the helper resolves a change in `.sdd/` or in `_archive/` (`tests/helpers/spec-file.ts`).
8. **Usage reading must be a no-op with no constitution.** About 26 test files run a gate event through the CLI on workspaces without `_constitution/`
   (`regression-set.md` §4); the setting is read first (C004-REQ-102), and usage reading is off in every case but an explicit `yes`: "no file, no section, no row, any other value"
   (C004-IF-003 §1 item 2), so a missing file reads as off and no path is resolved (§1 item 3).
9. **Sessions of this repository do not load the repository's plugin texts.** The skills of the running session come from the installed 0.1.1 plugin (architecture §5),
   so an edited skill or agent text takes effect in this repository only after the release; the CLI built in the implementation is the one that reads transcripts.
10. **Size.** The conductor's inlined skills total 47,867 characters of 64,000 (E-10); `sdd-conventions` (9,089) is inlined into all ten agents, so its growth costs ten times.
11. **Commit set.** `src/gate/commit.ts:35` adds the whole change folder at `--commit`: `review-baseline.json` is committed with it, `packs/` is held out by its own `.gitignore`
    (C004-IF-004 §4); `.sdd/usage.jsonl` lies outside the folder and the two status files, so it is never in the commit (C004-IF-003 §9).

## 4. Bundle, host packages and version

| Step | Command | What it reaches |
|---|---|---|
| Bundle | `npm run build` (`node scripts/build.mjs`, first step of `npm test`) | rewrites the tracked `plugins/architect/scripts/sdd.mjs`; C004-DOD-013 asks for a clean `git status --porcelain plugins/architect/scripts` afterwards; `npm run check` rebuilds with source maps and restores the shipped bundle (`scripts/check.mjs:62-67`) |
| Host packages | `npm run generate -- --target copilot --target opencode` | writes untracked `dist/`; needs the bundle (`ERR-GEN-007`, `emit/copilot.ts:266`); an anchor line that changed gives `ERR-GEN-002`; C004-DOD-014 |
| Structure checks | `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs` | `PLG-SIZE-001`, `PLG-DUP-001`, `TGT-SIZE-001`, `PLG-PORT-001` on the edited texts; C004-DOD-015 |
| Corpus replay | `npm run replay` (`tests/replay/run.mjs`) | replays `bash-corpus.json` including the new cases per host; never part of `npm test` (`scripts/test.mjs:22-24`) |
| Package and release | `npm run package`, `npm run smoke:npm` | `architect-sdd` copy of the bundle and the templates (constitution template included) |
| Version carriers (the release, OQ-5) | `package.json:3`, `package-lock.json`, `plugins/architect/.claude-plugin/plugin.json:3`, the README step `architect-sdd@<version>` of `plugins/architect/README.md`, `docs/releases/<target>/<version>/`, `CHANGELOG.md` | the check of `tests/integration/chg005/C005-TS-130.test.ts:11-22` ties the README step to the plugin version; the bundle embeds the version; the plan fixtures of `chg007` and `chg005` name `0.1.1` as data and do not follow a bump |

## 5. Evidence

- **E-132** `src/cli/commands.ts:554` › `ROWS` — the table of 34 rows (lines 555-588): `change revise` (:558, options `reason` only), `id next` (:560, options `change`, `block`), `gate record` (:567, options `decision`, `note`) take the new options; six rows are new; every row carries `sampleArgs`; `COMMANDS` (:592) derives `writes` from `WRITING_COMMANDS`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-133** `src/cli/run.ts:32` › `GROUPS` — `COMMANDS` is read at lines 9, 32, 39, 43 and 57-58 (help list, one line per row); the new names are single words, so `findCommand` reaches them at :43 and no group clashes (`check` is not the first word of `stale check`).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-134** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — 22 rows (lines 26-47); references by Serena: `src/hooks/guard-bash.ts` lines 22, 175, 186, 187; `src/cli/commands.ts` lines 45, 592; `scripts/generate/emit/opencode-permissions.ts` lines 23, 70; `tests/guards/writing-commands.test.ts` lines 13, 55, 68, 69, 85, 92; `tests/integration/cap02/permissions.test.ts` lines 30, 139.
  - layer: serena · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines 0-based converted to 1-based
- **E-135** `src/hooks/guard-bash.ts:175` › `WRITING_GROUP_NAMES` — a group is a first word of a row whose name has a space; `check`, `pack`, `review-baseline` and `usage` have none, so the lookup at :186-187 finds them by the whole name and the guard code needs no edit (C004-IF-006 §1).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-136** `scripts/generate/emit/opencode-permissions.ts:70` › `bashRules` — only rows with guard `deny` become OpenCode rules (`firstWords("deny")`); the four new rows have guard `cwd`, so the generated permission list does not change, and `tests/integration/cap02/permissions.test.ts:139` iterates the `deny` rows only.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-137** `src/gate/gate.ts:62` › `gateSummary` — the only caller by Serena is `gateShow` at `src/cli/commands.ts:135` (import :37); the summary is nine lines joined by a newline (:90-102), the last one spread conditionally at :101.
  - layer: serena · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines 0-based converted to 1-based
- **E-138** `src/gate/revise.ts:19` › `impact` — one importer, `src/gate/gate.ts:20` (calls at :57 and, for `impactLines`, :58); `grep` of `tests/` for `gate/revise`, `impact(` and `impactLines` finds no import: the function is reached only through the bundled CLI (`TS-814.test.ts:45-60`, which asserts one line and the downstream IDs) and the eval `evals/cap08/TS-815.eval.mjs`.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-139** `src/gate/gate.ts:184` › `record` — Serena callers: `changeRevise` (`src/cli/commands.ts:176`), `changeStop` (:186), `gateRecord` (:196); no parameter for a kind; line 192 sets later phases `stale` only when `approved`, so a later phase in `in-review` keeps its status already; line 197 writes `**Revise**` or `**Stop**` and the constant `unavailable`.
  - layer: serena · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines 0-based converted to 1-based
- **E-140** `src/gate/gate.ts:154` › `approve` — Serena caller `gateApprove` (`src/cli/commands.ts:156`); `approvalBlockers` (:129) runs inside `approve` (:156) and before it at `commands.ts:150`, ahead of the note check (:152): the refusal checks come before any write, the place where the usage entry is taken (C004-IF-001, Gate events).
  - layer: serena · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines 0-based converted to 1-based
- **E-141** `tests/integration/faults.test.ts:32` › `COMMANDS` — the fault test runs `gate approve 001 20-plan` on a generated `fx-large` change and fails every atomic write in turn, asserting each state file in `STATE` (:14-28) is old or new and no temporary file remains; `.sdd/usage.jsonl` is not in `STATE`, and `bench/faults.mjs` runs the same command in a kill campaign.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-142** `src/workspace/change-md.ts:107` › `appendGateLog` — callers `src/gate/gate.ts:171` and `:197`; creates the six-column header when the section is missing (:109-112); `src/lint/rules/gate-001.ts:9` reads the Usage cell.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-143** `src/workspace/ledger.ts:125` › `nextId` — Serena callers: `idNext` (`src/cli/commands.ts:437`) and `tests/unit/workspace/ledger.test.ts` (import :6; calls :28, :29, :31, :52-59); the CLI tests that allocate: `tests/integration/cap01/TS-114.test.ts`, `TS-115.test.ts`, `TS-118.test.ts`, `tests/integration/chg005/C005-TS-149.test.ts`.
  - layer: serena · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines 0-based converted to 1-based
- **E-144** `src/workspace/layout.ts:2` › `ROOT_FILES` — `["SDD.md", "registry.json"]`; read only by `isKnownRootEntry` (:7-8), whose sole production caller is `src/lint/rules/ws-002.ts:13` (info); `src/workspace/init.ts:41` reads `ROOT_DIRS`; the test of that rule is `tests/integration/cap01/TS-130.test.ts:21-31` (an unknown folder).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-145** `src/io/paths.ts:51` › `userDataFolder` — Serena `find_symbol`: lines 51-61; 19 production files import `src/io/paths.ts` (grep of `src/`), five tests (`tests/unit/io/paths.test.ts`, `repo-root.test.ts`, `tests/integration/cli/exec-lookup.test.ts`, `host-version.test.ts`, `serena-user-data.test.ts`).
  - layer: serena · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127; Serena lines 0-based converted to 1-based
- **E-146** `src/cli/errors.ts:29` › `CATALOGUE` — rows `ERR-CLI-014` to `ERR-CLI-022` and `WARN-CLI-001` at lines 29-39; `tests/integration/cli/frontend.test.ts:19` lists the `errors.md` files to compare: those of CHG-001 and CHG-002; the test asserts equal sets (:41) and exit codes (:43-44), so every new row fails it until its file is listed.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-147** `scripts/build.mjs:22` › `-` — builds `plugins/architect/scripts/sdd.mjs` from `src/cli.ts`; `scripts/package.mjs:137` copies it into the `architect-sdd` stage; `scripts/generate/model.ts:53` names it as the CLI the Copilot package copies; `tests/integration/cli/helpers.ts:12` points every `runBundled` call at it.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-148** `plugins/architect/agents/sdd-conductor.md:19` › `-` — the CLI sentence is a generator anchor (`targets/copilot.json:111`); lines 49, 64 and 69 are asserted by `tests/integration/cap01/constructs.test.ts:163`, `:278-279`; line 44 names the auditor (`auditor (lint, trace), critic, fixes`).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-149** `plugins/architect/skills/phase-spec/SKILL.md:74` › `-` — Step 6 (:74) and Step 7 (:81) name the auditor and the critic; `phase-plan/SKILL.md:56` Step 7 and `phase-ideation/SKILL.md:141` Step 7 do the same (:58, :143); the heading counts are asserted by `tests/integration/cap03/ideation-skill.test.ts:20` (E-121).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-150** `plugins/architect/skills/gate-protocol/SKILL.md:18` › `-` — §2 Prepare (:18-25) names the auditor at :20 and keeps the critic report when no file changed after it; the host anchor `The presentation goes into the gate question itself` (`targets/copilot.json:223`) sits in §3; the wiring section starts at :99.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-151** `plugins/architect/skills/interview-protocol/SKILL.md:136` › `-` — the wiring heading `## Claude Code wiring`; `tests/integration/cap01/wiring.test.ts:159-160` asserts the heading at line 136 and `AskUserQuestion` after it; `tests/integration/chg006/C006-TS-117.test.ts:11-13` asserts `numbered from 1 per log file` and `Count rounds per phase`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-152** `plugins/architect/skills/sdd-conventions/SKILL.md:13` › `-` — lines 13-15 are the CLI paragraph (anchor `cli-conventions`, `targets/copilot.json:257`), lines 16-18 the file-inspection anchor (:267-269); `tests/integration/cap01/wiring.test.ts:430` compares lines 16 to 18 with the anchor text and `:438` asserts that ten agents inline the skill; line 52 and line 106 hold the ID and lint rules.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-153** `plugins/architect/skills/planning/SKILL.md:188` › `-` — states `allocate IDs with sdd id next T --change <NNN>`; the other places that state one ID per call: `diagramming/SKILL.md:25` (`one sdd id next call per ID`), `ears-requirements/SKILL.md:51`, `acceptance-scenarios/SKILL.md:17`, `architecture-decisions/SKILL.md:21`, `dod-catalogue/SKILL.md:21`, `options-analysis/SKILL.md:42`; agents `sdd-architect.md:22`, `sdd-planner.md:24`, `sdd-spec-writer.md:27`, `sdd-test-designer.md:20`; lint-after-writing rules at `sdd-architect.md:23`, `sdd-planner.md:25`, `sdd-spec-writer.md:29`, `sdd-test-designer.md:22`, `sdd-conventions/SKILL.md:106`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-154** `plugins/architect/agents/sdd-critic.md:22` › `-` — the revision rule (`In a revision, review only the changed IDs and the IDs linked to them`); the file has 26 lines and `tests/integration/cap01/wiring.test.ts:355` asserts exactly that count; `critique-rubrics/SKILL.md:186` is the section `Re-review of a revision`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-155** `plugins/architect/agents/sdd-auditor.md:11` › `-` — runs four commands (:15-18); line 13 holds the CLI sentence (anchor `cli-auditor`, `targets/copilot.json:121`); `tests/integration/cap01/wiring.test.ts:204` and `constructs.test.ts:183` assert line 13; the routing pools name it in `evals/delegation/gen-suite.mjs:121-123`, `:136-138` and `evals/targets/routing/ROUTE-auditor.eval.mjs:38`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-156** `plugins/architect/templates/constitution/constitution.md:46` › `-` — the Version control section; `plugins/architect/commands/init.md:27` and `:32-33` list the settings and the sections drafted at init (the new `Usage` section is named there); `tests/integration/cli/template.test.ts:58-60` shows the shipped file through `sdd template show`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-157** `plugins/architect/targets/copilot.json:107` › `-` — the variants (:105-274) anchor on exact source lines or a section: `cli-conductor` (:111), `cli-auditor` (:121), `gate-protocol-reference` (:223), `gate-protocol` section (:232), `interview-protocol` section (:240), `cli-conventions` (:257), `file-inspection` (:267-269); `opencode.json` carries the same seven ids at the same lines (:107, :117, :219, :229, :237, :253, :263).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-158** `evals/harness/caps.mjs:117` › `CAP_EXCEPTIONS` — a frozen list; the last rows are `C007-run-F`, `C007-run-L`, `C007-run-R` (:227-229) with `sessionUsd: 1.5` and `rerunUsd: null`; `capCheck` (:253) returns the session cap of a row at :268; the only other reader is `tests/integration/cap06/cap-exceptions.test.ts:34`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-159** `plugins/architect/README.md:142` › `-` — the Agents section; the auditor row at :155 reads `lint, trace, status`; the section Workspace layout (:162) lists the `.sdd/` root; `README.md` of the repository has Quickstart at :33 and Workspace layout at :52; `tests/integration/cap02/readme-targets.test.ts:19` reads the plugin README.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-160** `tests/integration/chg005/C005-TS-130.test.ts:11` › `-` — plugin version 0.1.2 against a README step naming `architect-sdd@0.1.1` is a release-check problem naming both versions (:22): the README step follows the plugin version.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-161** `scripts/test.mjs:22` › `-` — `tests/replay/` is the corpus replay suite, run only by `npm run replay` (`package.json:16`) and never by `npm test`; `scripts/generate` and `scripts/release/replay.ts` read `tests/guards/bash-corpus.json` too (grep of `bash-corpus.json`: 17 files).
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-162** `src/gate/commit.ts:35` › `commitApproval` — adds `relative(root, changeDir)`, `.sdd/SDD.md` and `.sdd/registry.json` and nothing else (:35-36): `review-baseline.json` inside the change folder is added; `.sdd/usage.jsonl` is not.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-163** `scripts/check/encoding.mjs:5` › `-` — the encoding scan covers files the bundled CLI writes in an `fx-large` workspace after `status --write` and `trace --active --write` and in `init` plus `change new`; usage reading is off there, so `usage.jsonl`, packs and `review-baseline.json` are outside the scan unless a step is added; each must be UTF-8, no BOM, LF.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-164** `scripts/check/coverage.mjs:14` › `MIN_LINES` — the run of `npm run check` fails below 85.00 % lines or 75.00 % branches over the whole source: a new usage engine and estimator count in full, so their tests carry the threshold.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-165** `tests/no-network.mjs:1` › `-` — preloaded into every Node process of `npm test` (`scripts/test.mjs:209`, `:286-289`): a network call from the CLI, from `sdd usage` and `sdd estimate` included, fails the run; `git` subprocesses are not network calls.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-166** `tests/integration/chg006/C006-TS-112.test.ts:10` › `COMMANDS` — eight commands run on two active folders with one number and must give `ERR-CLI-002`, exit 2 (rule L4); `C006-TS-113.test.ts:10` repeats it for two archived folders; `src/cli/commands.ts:376` `resolveChange` is the shared resolver (:238-240 hold the checks), so the new verbs that take `<NNN>` use it to inherit the rule.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-167** `plugins/architect/skills/phase-ideation/SKILL.md:167` › `-` — the section `Specialist brief` (:167, template at :177) is the brief form that names input paths; the conductor body repeats the brief rule at `sdd-conductor.md:50-55`; the input pack of C004-IF-004 §4 is named in the brief by path, so these two places carry the change.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-168** `plugins/architect/hooks/hooks.json:6` › `-` — unchanged by the change (architecture §9.2): `PreToolUse` `guard-path` (:6), `guard-bash` (:9), `PostToolUse` `hook post-write` (:16), `SubagentStop` trace refresh (:22); the new writing verbs run under the same `guard-bash` rule, and `sdd check` triggers no extra hook run.
  - layer: grep · confidence: medium
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-169** `tests/guards/bash-corpus.json:2679` › `-` — a writing row is covered by three cases (no `--cwd`, `--cwd {repo}/../other-repo` denied, `--cwd {repo}/pkg` allowed), e.g. `sdd id next` at :2679, :2688, :2698 and `sdd stale check` at :2875, :2884, :2894; the file has 4,105 non-empty lines; `writing-commands.test.ts:85-90` fails a `cwd` row without the three.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-170** `src/lint/rules/ws-002.ts:7` › `ws002` — severity info, so an unknown root file never fails a lint or a gate; the test at `tests/integration/cli/frontend.test.ts:172-195` lints a copy of this repository's `.sdd/` and requires exit 0 when every finding is info.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-171** `plugins/architect/agents/sdd-spec-writer.md:19` › `-` — line 19 is asserted free of the plugin root (`tests/integration/cap01/constructs.test.ts:154`) and `sdd-architect.md:19` asserted to hold `ToolSearch` (:187); the ID and lint rules of these agents sit at lines 22 to 29, below both pins.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
