---
id: "C021-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Blast radius

Per component of `../../10-spec/60-architecture/architecture.md` §2: what changes, who calls it, which tests reach it. Evidence starts at E-79
and is shared by the three impact files (`regression-set.md`, `hotspots.md`).

## 1. Method and disclosures

- Commit `d213217e`. No file under `src`, `tests`, `scripts`, `plugins`, `evals`, `package.json` or `CHANGELOG.md` differs from it.
- ripwire is not installed, so no blast-radius or test-gate verb ran. Callers come from Serena `find_referencing_symbols`; everything else
  from grep and Read. No LSP tool was used; ast-grep was not needed.
- **Tests are found by import, command name and pinned text, not by execution.** No test, build or generator ran.
- The column `Task` names the component: tasks are not cut yet.

## 2. Symbols to change

### 2.1 C021-COMP-001 — CLI front-end

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| `checkOptions()`, `src/cli/commands.ts:797` | `execute()` in `src/cli/run.ts` | every command; `frontend.test.ts` (usage errors), `revise-kind.test.ts` (E-79, E-80) | serena | C021-COMP-001 |
| `changeStop()`, `changeRevise()`, `gateRecord()`, `commands.ts:224-258` | `COMMANDS` rows | `TS-814.test.ts`, `gate/record.test.ts`, `C004-TS-106`, `C005-TS-149`, `C007-TS-150` (E-81) | grep | C021-COMP-001 |
| `archiveCmd()`, `commands.ts:677` | `COMMANDS` row `archive` | cap09 archive tests, `C005-TS-147`, `C018-TS-134` to `C018-TS-136` (E-82) | serena | C021-COMP-001 |
| `CATALOGUE`, `src/cli/errors.ts:47` | `CliError` | `frontend.test.ts` catalogue test (E-83) | grep | C021-COMP-001 |

### 2.2 C021-COMP-002 — Gate engine

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| `record()`, `src/gate/gate.ts:274` | `changeRevise`, `changeStop`, `gateRecord` | `change revise`, `change stop`, `gate record`; the Stop and revise tests of 2.1, the chg004 usage tests (E-84) | serena | C021-COMP-002 |
| `gateSummary()`, `gate.ts:115` | `gateShow` only | `gate show`; `TS-814.test.ts`, `C004-TS-154`, `C004-TS-326` to `C004-TS-329`, `TS-801` (cap08), `C005-TS-146`, `change-fixture.ts` (E-85) | serena | C021-COMP-002 |

### 2.3 C021-COMP-003 — Usage engine and estimator

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| `openWindowFigures()`, `src/usage/index.ts:394` | `estimate()`, `targetLines()` | `estimate`, `gate show`; `estimate-measured.test.ts`, `usage-reading-on.test.ts`, `C004-TS-154` (E-86) | serena | C021-COMP-003 |
| `openWindow()`, `index.ts:278` | `usageReport()`, `openWindowFigures()` | `usage` must keep the active window only (E-87) | serena | C021-COMP-003 |
| `estimate()`, `targetLines()`, `src/usage/estimate.ts:94`, `:194` | `estimateCmd`, `usageLines()` | the same commands; `tests/unit/usage/estimate.test.ts` reaches `estimateLines()` only (E-88) | serena | C021-COMP-003 |

C021-NFR-001 adds a benchmark under `bench/`; no file there measures `gate show` today as far as the names show (`bench/*.mjs`: lint,
lint-quick, session-start, mcp-writes, record-writes, faults, mcp-refusals, guards, generate, run).

### 2.4 C021-COMP-004 — Overlap check (new module)

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| new module; reads through `src/model/graph.ts` | `archiveCmd`, `gateSummary()` (to be) | `archive`, `gate show` (E-89) | serena | C021-COMP-004 |

A new file under `src/` counts in the coverage threshold of `npm run check` with all its lines while no test loads it
(`scripts/check/coverage.mjs:1-6`: 85 % lines, 75 % branches).

### 2.5 C021-COMP-005 — Input pack writer

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| `writePack()`, `src/gate/pack.ts:74` | `packCmd` only | `pack`; `pack-command.test.ts`, `C004-TS-405` to `C004-TS-421`, `faults.test.ts:43` (E-90) | serena | C021-COMP-005 |

### 2.6 C021-COMP-006 — Archive command text

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| step 2, `plugins/architect/commands/archive.md:13-14` | `/architect:archive` | Copilot and OpenCode packages; `constructs.test.ts`, `wiring.test.ts`, `structure-checks.test.ts`, `evals/targets/generator/TS-132.eval.mjs` (E-91) | grep | C021-COMP-006 |

### 2.7 C021-COMP-007 — Release texts and version

| Symbol | Direct callers | Transitive reach | Layer | Task |
|---|---|---|---|---|
| `CHANGELOG.md:7` | - | `C004-TS-148.test.ts` | grep | C021-COMP-007 |
| `plugins/architect/targets/copilot/install.md:78-81` | generator | `package.test.ts` (cap03), `checklist.test.ts` (E-92) | grep | C021-COMP-007 |
| version `0.2.0`: `plugin.json:3`, `package.json:3`, `package-lock.json:3` and `:9`, `plugins/architect/README.md:114` | build, generator | `C005-TS-129`, `version.test.ts`, the bundle banner (E-93) | grep | C021-COMP-007 |

Per-version files that 0.2.0 has and 0.2.1 gets anew: release notes and records under `docs/releases/`. Root `README.md:97` names 0.2.0 as the
version of a measured run; it is history, no pin.

## 3. Generated files and how to rebuild them

| File | Follows | Command | Tracked |
|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | every edit under `src/` that the CLI imports, and the version | `npm run build` (E-94, E-95) | yes: commit it with the source edit |
| `build/npm/sdd-mcp.mjs`, `build/npm/THIRD_PARTY_NOTICES.md` | the same build | `npm run build` | no |
| `plugins/architect/THIRD_PARTY_NOTICES.md` | only a change of bundled packages | `npm run build` | yes; none expected |
| target packages under `dist/` | plugin texts, the bundle, the version | `npm run generate`; zips and npm staging `npm run package` | no |

`npm test` builds first; `npm-staging.test.ts:79` compares the staged `sdd.mjs` with the plugin bundle (E-96).

## 4. Evidence

- **E-79** `src/cli/run.ts:143-157` › `execute()` — calls `checkPositional` (:143) and `checkOptions` (:149) before `findWorkspace` (:154), so a phase refusal placed in `checkOptions` comes before every lookup; `run.ts` is its only caller.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-80** `src/cli/commands.ts:797-822` › `checkOptions()` — the `--phase` branch stands under `spec.name === "lint"` (:808-810) and its message leaves out the value; the positional `<phase>` is checked at :791, with the value.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-81** `src/cli/commands.ts:224-258` › `gateRecord()` — `gate record` prints the phase named (:255) and calls `writeStatus` after `record` (:254); `changeStop` reads the phase from `change.md` (:237) and prints `stopped:` (:241); `changeRevise` prints `revised:` (:229).
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-82** `src/cli/commands.ts:677-688` › `archiveCmd()` — the only caller of `planArchive` (:680); warnings that must precede an ERR-CLI-009 refusal have to be printed before that line.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-83** `src/cli/errors.ts:41-47` › `CATALOGUE` — the WARN-CLI rows 001 to 004 end at :44; `CATALOGUE` is built at :47 from the rows.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-84** `src/gate/gate.ts:274-291` › `record()` — takes usage (:275) before it reads `change.md` (:277) and looks at no status; callers are the three command functions of E-81.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-85** `src/gate/gate.ts:115-158` › `gateSummary()` — the returned lines end with `correctionCheck` (:155) and `usageLines` (:156), the place where C021-IF-002 §2 puts the `Overlap` lines; one caller, `gateShow`.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-86** `src/usage/index.ts:394-414` › `openWindowFigures()` — chooses the window with `openWindow` (:406, :410) and reads from its opening (:408); callers are `estimate` (`src/usage/estimate.ts:100`) and `targetLines` (:202).
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-87** `src/usage/index.ts:278-279` › `openWindow()` — returns the active window only; also used by `usageReport` (:302, :314, :332), whose output C021-NG-06 leaves as it is.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-88** `src/usage/estimate.ts:94-107` › `estimate()` — gives `Measured` only when the open window has the phase asked for (:101); `targetLines` (:194-227) counts the window of `20-plan` only (:206) and has one caller, `usageLines` in `gate.ts`.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-89** `src/model/graph.ts:290-296` › `loadWorkspace()` — parses every change folder directly under `.sdd/`, whatever its status; `buildChangeGraph` (:277) parses one, so reading `change.md` first and parsing active changes only needs no edit of this file. Callers today: `writePack` (`src/gate/pack.ts:92`) and `tests/unit/model/graph.test.ts`.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-90** `src/gate/pack.ts:74` › `writePack()` — `LABEL` (:20) and `defaultLabel` (:23-26) stand in the same file; the path join and `mkdirSync` are at :149-153; `packCmd` is the only caller.
  - layer: serena · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-91** `plugins/architect/commands/archive.md:13-15` › `-` — step 2 is on lines 13 and 14, line 15 names `AskUserQuestion`; the file has 18 lines.
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
- **E-92** `plugins/architect/targets/copilot/install.md:78-81` › `-` — item 5 names the commands as `/architect:<name>`.
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
- **E-93** `plugins/architect/.claude-plugin/plugin.json:3` › `version` — the version source; `PLG-VER-001` (`scripts/check/rules.mjs:67`) requires the root package version to agree.
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
- **E-94** `scripts/build.mjs:22-23` › `-` — two bundles, `sdd.mjs` from `src/cli.ts` and `sdd-mcp.mjs` from `src/mcp/server.ts`; the version is read from `plugin.json` (:15) and written into the banner (:72).
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
- **E-95** `package.json:12-22` › `scripts` — `build`, `typecheck`, `test` (build then tests), `check`, `package`, `generate`.
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
- **E-96** `tests/integration/npm-build/npm-staging.test.ts:79` › `-` — the npm staging's `sdd.mjs` equals the plugin bundle.
  - layer: grep · confidence: medium · commit: d213217e · disclosures: ripwire absent
