---
id: "C022-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-022"
phase: 20-plan
status: draft
---
# CHG-022 — Blast radius

Components are those of the specification. Evidence starts at E-25 and is shared by the three impact files.

## 1. Method and disclosures

- Commit `e3fbb282`. In the working tree another session has bumped versions (`package.json`, plugin files, `C004-TS-148.test.ts`) and CHG-021 has new tests; none of the lines cited here is part of that.
- ripwire is not installed, so no blast-radius or test-gate verb ran. Serena gave the callers of `killTree()` and `serverBundle()`; everything else is grep and Read. No LSP tool was used; ast-grep was not needed.
- No test, build or check ran.

## 2. Symbols to change

| Symbol | Direct callers | Reach | Layer | Component |
|---|---|---|---|---|
| `STEPS`, step selection and output, `scripts/check.mjs:25-88` | `package.json:15`; tests of E-29 | full check, CI workflow | grep | C022-COMP-001 |
| `batchRun()`, `coverageRun()`, timing run, `scripts/test.mjs:247-350` | script body only | every `npm test`; check steps tests, lint fixtures, coverage | grep | C022-COMP-002 |
| `buildMappedBundles()`, `scripts/test.mjs:157-201` | the coverage branch, `:202-205` | both shipped bundles | grep | C022-COMP-002 |
| `killTree()`, `src/mcp/tools/shell.ts:140` | one: the timeout timer of `execute`, `:200` | `run_command` at `timeout_ms` | serena | C022-COMP-007 |
| `serverBundle()`, `tests/integration/mcp/client.ts` | `runServerSync`, `McpSession.start`, `mcp/shell.test.ts:532`, `unit/replay/adapters.test.ts:71` | all MCP tests; `chg018` through `rows.ts` | serena | C022-COMP-005 |

## 3. Who uses the scripts, the test preload and the README

- **E-25** `scripts/check.mjs:39-62` › `STEPS` — three steps start `scripts/test.mjs` (tests, lint fixtures with `SDD_TEST_OUTDIR`, coverage); `package.json:14` starts it after `build.mjs`.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-26** `tests/unit/check/test-runner.test.ts:40` › `cpSync` — copies only `scripts/test.mjs`, `plugin.json` and `tests/no-network.mjs` into a fixture (again at `:129`), so a new module that `test.mjs` imports must be added to both lists. It asserts `test batch N of 3`, `running 1 test file(s)`, `ENAMETOOLONG` and the totals (`:176-213`).
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-27** `tests/integration/contracts/claude-behaviour.test.ts:24-69` › `makeCopy` — copies `src`, `scripts`, `plugins/architect`, `tests/guards` and single files, then runs the copy's `build.mjs` and `test.mjs`; whatever the runner newly needs outside these is missing there. `tests/unit/replay/expect.test.ts:239` also starts `test.mjs` and expects `no test files match`.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-28** `scripts/test.mjs:197` › `buildMappedBundles` — repeats the header of `build.mjs`; `cli/version.test.ts:39`, `npm-staging.test.ts:84` and `notices-union.test.ts:81` assert that header.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-29** `tests/integration/cap11/TS-1118.test.ts:22-26` › `check.mjs` — runs `--steps validate,fixtures,structure` and asserts `=== npm run check ===`. Other callers: `cap06/structure-checks.test.ts:139,258` (`--steps targets`, `structure,targets`), `unit/check/coverage.test.ts:104-119` (`--steps coverage`).
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-30** `scripts/check/rules.mjs:73` › `ver001` — reads the root `package.json` for its version only; no test found reads its `scripts` object. CHG-024 will add one that does (`C024-TS-142`: no `--report` in any script).
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent
- **E-31** `tests/no-network.mjs:1` › `-` — preloaded by `test.mjs:213` and `mcp/client.ts:13`, checked by `security/no-network.test.ts:12` (`NODE_OPTIONS`), copied by the fixtures of E-26 and E-27; named in `TESTING-AND-EVALS.md:9,20`, `OVERVIEW.md:88` and the living `CAP-sdd-mcp-server.md:397`.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-32** `scripts/check/readme.mjs:13-19` › `-` — requires nine headings of the root README, none of them "Developing"; no existing test reads that section, and the packages do not ship the root README.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-33** `.github/workflows/check.yml:27` › `npm run check` — `scripts/check/ci.mjs:26` and `cap11/TS-1120.test.ts:29` require a workflow line that runs it. Documents that give it as an instruction: `SDD-CLI.md:97`, `STATUS-AND-NEXT.md:96`, `TESTING-AND-EVALS.md:7`, `OVERVIEW.md:51`, constitution `:33,58`, living `CAP-packaging-safety.md:338-401` and `CAP-target-generator.md:527`. They stay right while the full check keeps the command.
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent

## 4. Readers and starters of the two bundles under `npm test`

The specification counts 33 files that name a bundle or its folder. A grep for `sdd.mjs`, `sdd-mcp.mjs`, `build/npm` and the folder paths finds 68, and most readers name neither, because a helper does it.

| Group | Through | Reads | Direct users | One place for an override |
|---|---|---|---|---|
| G1 | `cli/helpers.ts:12` `CLI`, `runBundled` | `sdd.mjs` | 147 files | yes |
| G2 | `mcp/client.ts` `serverBundle()` | both | 10 files, plus about 45 through `chg018/rows.ts` | yes |
| G3 | `fixtures/fx-tgz.ts` → `package.mjs` `stageNpm` | both | 10 files | yes, in the script |
| G4 | generator `reader.ts` with the real plugin as source | `sdd.mjs` | about 30 files | no: the callers pass the source |
| G5 | copy of the whole plugin folder | `sdd.mjs` | about 10 files | no |
| G6 | real scripts started by a test | both or `sdd.mjs` | 4 files | no: one per script |
| G7 | own path in the test | either | 9 files | no |

- **E-34** `tests/integration/cli/helpers.ts:12` › `CLI` — 147 files import `CLI`, `runBundled` or `runBundledAt` (one of them, `TS-132`, by `await import`); list below. `runInProcess` users run `src` and are not counted.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-35** `tests/integration/mcp/client.ts:30-31` › `serverBundle` — copies `build/npm/sdd-mcp.mjs` and the plugin's `sdd.mjs` to a temporary folder. G2 users: `chg018/C018-TS-121`, `chg018/rows.ts`, `chg018/session.ts`, `mcp/` `error-results`, `faults`, `files`, `protocol`, `quick-lint`, `shell`, and `unit/replay/adapters`.
  - layer: serena · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-36** `scripts/package.mjs:137-138` › `stageNpm` — reached by `fxTgz()` (`fixtures/fx-tgz.ts:49-55`). G3 users: `cap01/serena-launch`, `cap03/install`, `C005-TS-116`, `C005-TS-118`, `cli/exec-lookup`, `cli/template`, `mcp/error-results`, `mcp/shell`, `npm-build/npm-staging`, `npm-build/tarball-check`.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-37** `scripts/generate/reader.ts:142` › `-` — every generation from the real plugin reads `sdd.mjs`. G4 users: `cap01/` `constructs`, `frontmatter`, `wiring`, `generator-frame`, `serena-launch`; `cap02/` `permissions`, `question-variants`, `package`; `cap03/` `package`, `package-hooks`; `cap05/doctor-variants`; `cap06/` `structure-checks`, `release-check`, `fx-release.ts`, `copilot-hook-names`, `copilot-runner`, `injection-summary`; `fixtures/pkg-cp.ts`; `chg020/rows.ts` and its users (`chg004` text tests, several `chg020` and `chg021` tests); `determinism` (starts `generate.mjs`); `unit/replay/` `adapters`, `opencode-decision`.
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent; list from import patterns, indirect users not closed
- **E-38** `tests/integration/cap11/structure.ts:13` › `pluginCopy` — G5: `cap06/` `structure-checks`, `fx-release.ts`, `release-check`; `cap11/` `TS-1117`, `1119`, `1121`, `1123`, `1126`; `C005-TS-132`, `C020-TS-107`, `claude-behaviour`; packaging through `package.mjs`: `cap01/package-flow`, `packaging/target-zips`, `packaging/package-staging`.
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent
- **E-39** `scripts/check/encoding.mjs:58` › `-` — G6: starts the real `sdd.mjs`, run by `unit/check/encoding.test.ts:46-52`. Also `tarball-check.test.ts:153` (`check/tarball.mjs`) and the `--steps` runs of E-29 (`structure`, `targets`).
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-40** `evals/harness/workspaces.mjs:9` › `CLI` — G7, outside `tests/`: `unit/evals/lint-fixtures.test.ts:39-46` runs `sdd()` of this file, so it starts the real bundle. The other G7 files name the path themselves: `tests/smoke.test.ts:19`, `cap03/package.test.ts:146`, `npm-staging.test.ts:79-87`, `mcp/protocol.test.ts:50`, `unit/evals/toy-g3.test.ts:206`, `C018-TS-123.test.ts:21`, `guards/shell-reasons.test.ts:82`, `cap11/TS-1101.test.ts:18` (existence only).
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent

Not readers, the path is only text: `guards/forms.ts:26`, `guards/bash-corpus.test.ts:32`, `replay/suite.ts:45`, `unit/evals/mcp-overrides.test.ts`, the `SCRIPTS` constants of `copilot-runner` and `injection-summary`.

G1, by folder under `tests/integration/` unless named (147):

- `cap01` (26): `TS-101` to `TS-116`, `TS-118`, `TS-124` to `TS-126`, `TS-128` to `TS-132`, `lite-architecture`
- `cap03` (2): `hook-adapter`, `install`; `cap04` (1): `TS-421`; `cap06` (1): `runner-caps`
- `cap07` (5): `TS-701`, `703`, `704`, `705`, `717-719`
- `cap08` (8): `TS-805`, `806`, `811` to `814`, `818`, `819`
- `cap09` (16): `TS-901`, `905`, `906`, `908`, `912` to `922`, `TC-1131-archive-resume`
- `cap11` (7): `TS-1103` to `1105`, `1107`, `1108`, `1125`, `hooks-feedback`
- `cli` (6): `frontend`, `guard-message`, `host-version`, `serena-user-data`, `template`, `version`
- `chg004` (10): `fixture`, `fixtures`, `baseline-fixture`, `change-fixture`, `estimate-fixture`, `target-fixture`, `check-command`, `gate-usage`, `pack-command`, `usage-reading-on`
- `chg005` (20): `TS-111`, `114`, `117`, `119`, `126` to `128`, `146` to `150`, `166`, `167`, `170`, `171`, `archive-cases`, `archived-fixture`, `prephase-fixture`, `report-placement`
- `chg006` (9): `TS-108`, `111` to `116`, `plan-approval`, `upgrade-fixture`
- `chg007` (5): `TS-141`, `TS-310`, `archive-plan`, `gate-plan`, `upgrade-plan`
- `chg018` (7): `TS-130` to `TS-136`; `chg020` (12): `TS-111` to `114`, `118` to `120`, `122` to `126`
- `chg021` (5): `TS-124`, `contained-fixture`, `correction-fixture`, `overlap-fixture`, `overlap-gate-fixture`
- other (7): `determinism`, `faults`, `npm-build/npm-staging`, `tests/guards/` `install`, `serena`, `tests/security/secrets`, `tests/unit/workspace/ledger`

## 5. A coverage run in a copy

- **E-41** `tests/helpers.ts:6-14` › `repoRoot` — walks up from the transpiled test file to the first `package.json`, so the test output folder must lie inside the copy. The default `build/tests` does, when the copy's own `test.mjs` runs.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-42** `scripts/test.mjs:17` › `root` — every script takes the root from its own location (`build.mjs:13`, `check.mjs:19`, `package.mjs:232`, `scripts/check/`, `measure/`, `replay/run.mjs:15`); only `generate/main.ts:83` uses the working folder, and `node --test` runs with the root as working folder. Start the copy's scripts in the copy.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-43** `scripts/check.mjs:26` › `STEPS` — besides the tracked files the copy needs `node_modules` (also `scripts/licenses.mjs:24`, esbuild) and `evals/node_modules` (`cap06/claude-runner.test.ts:415-419` asserts the Agent SDK). `dist/` is not needed. Untracked files that are not ignored must be copied too, or new tests are left out (inference).
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent
- **E-44** `scripts/test.mjs:157-201` › `buildMappedBundles` — writes the two bundles, not `build/npm/THIRD_PARTY_NOTICES.md`, which only `build.mjs` writes and `stageNpm` (`package.mjs:143`) needs. The copy needs `build.mjs` run first, or `build/npm/` copied.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-45** `tests/unit/check/test-runner.test.ts:44-48` › `isDirectory` — this test and `notices-union.test.ts:36`, `TS-1115.test.ts:26`, `claude-behaviour.test.ts:37` link each entry of `node_modules` only when it is a directory. One junction for the whole folder keeps that true; a link per package does not. Removing the copy must remove the links and not their targets (not tried).
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent
- **E-46** `src/io/repo-root.ts:37` › `findRepositoryRoot` — the nearest folder upward with `.git`. No test found runs git against the real repository, but `cap02/permissions.test.ts:144,267` and `cli/frontend.test.ts:124,167` run the CLI or a decision with `repoRoot()` as folder: in a copy below the repository without its own `.git`, the search ends at the real repository.
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent; whether those calls write anything there was not checked
- **E-47** `scripts/check/coverage.mjs:34-39` › `srcPath` — a relative `SF:` path resolves against the root, an absolute one of the copy lies outside `src/` and is dropped. `coverage-raw.mjs:16,58` takes its root from its own place. `coverageRun()` deletes `coverage/` at its start (`test.mjs:249`), so a copy must not stand below it.
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent; which form the lcov file holds was not checked
