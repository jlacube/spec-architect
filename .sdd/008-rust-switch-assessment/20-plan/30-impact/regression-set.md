---
id: "C008-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Regression set

The existing tests and checks that must stay green while the spike lands: those that reach what the spike imports or drives
unchanged (`blast-radius.md` §3), and those that bind where a new file may sit (`blast-radius.md` §2). The spike changes no shipped
code, so this set does not guard against a regression the spike causes by editing; it guards against a regression caused by the
spike's files being in the repository, and it names the checks whose result the spike's own comparison depends on. This file
continues the numbering at `E-29`.

## 1. Method and disclosures

- Commit `bb98f03`; the working tree holds uncommitted CHG-004 edits (`blast-radius.md` §5). **ripwire is absent** (exit 127), so
  `--test-gate` could not select tests. The set comes from **Serena** `find_referencing_symbols` on `buildFixture` and
  `loadBashCorpus` (the two entry points of the fixture builder that the spike imports; lines as Serena printed them, the context
  line confirms the 1-based number) and from **grep** and file reads for the placement checks, each match read (confidence
  medium). Callers of `decideBash` and `decidePath` are reused from ideation survey `E-11` and `E-12`, not repeated.
- Tests that run the bundled CLI (`runBundled`, `tests/integration/cli/helpers.ts:24`) reach every CLI symbol transitively and are
  not listed one by one; they are the reason for `npm test`.
- Test and scenario names of earlier changes stand in backticks: they are file names here, not references of this change.
- Every entry carries `ripwire failed: exit 127`. No test was run and no source file was edited.

## 2. Tests that reach what the spike imports or reads

The spike's parity driver and Rust guard test suite import `tests/guards/fixture.ts` and read both corpora (C008-COMP-004). Any
test below fails first if the spike's inputs are disturbed, and each must be green at the comparison commit (C008-NFR-301 names the
in-process corpus tests as the precondition of the driver check).

| Test or consumer | Reaches | Why it is in the set | Layer | Evidence |
|---|---|---|---|---|
| `tests/guards/path-corpus.test.ts` | `buildFixture`, `loadCorpus`, `hookInput`, `decide` | decides every applicable path case in process; 0 false allows, at least 200 cases run on Windows (spec evidence `E-25`); it is the in-process reference the driver's Node-arm result must match | serena | `E-29` |
| `tests/guards/bash-corpus.test.ts` | `loadBashCorpus`, `withEnv` | decides every shell case with the expected rule; reproduced by the driver, not imported (architecture C008-COMP-006) | serena | `E-30` |
| `tests/guards/corpus-format.test.ts` | both corpora, `formatProblems` | case ids unique, categories and fields known; lower bounds 256 and 277 cases (additions pass) | grep | blast-radius `E-24` |
| `tests/guards/writing-commands.test.ts` | `WRITING_COMMANDS`, `loadBashCorpus` | every writing row needs one corpus case with `--cwd` outside (deny) and one inside (allow); the table must equal the interface rows. A CHG-004 row added without its corpus cases fails it, and the spike copies this table into Rust (spec evidence `E-12`) | serena | `E-31` |
| `tests/guards/install.test.ts`, `tests/guards/serena.test.ts` | guard cores | remaining guard tests of the folder (bash allowlist forms for install and Serena commands) | grep | ideation survey `E-11` |
| `tests/integration/cap11/TS-1103.test.ts`, `TS-1104.test.ts`, `TS-1105.test.ts` | `buildFixture`, `loadCorpus` through the bundled CLI | spawn `guard-path` and `guard-bash` from `sdd.mjs` over fixtures; the nearest existing test of the Node arm as a process (spec evidence `E-27`) | serena | `E-32`, `E-33`, `E-34` |
| `tests/integration/cap11/TS-1125.test.ts` | `loadBashCorpus` | one corpus case per ripwire form, through the bundled CLI | serena | `E-35` |
| `tests/integration/cli/guard-message.test.ts` | bundled `guard-bash` | pins the `Allowed:` text and message shape byte for byte (spec evidence `E-9`), the text the Rust guard must reproduce | grep | spec evidence `E-9` |
| `tests/replay/suite.ts` and the replay scenarios (`npm run replay`, outside `npm test`) | `buildFixture`, both corpora | replay of the corpora against the OpenCode and Copilot hosts; the release replay records the corpus SHA-256 (blast-radius `E-19`, `E-20`) | serena | `E-36` |
| `tests/integration/cap02/permissions.test.ts`, `tests/integration/mcp/error-results.test.ts`, `tests/replay/adapter.ts` | `decideBash`, `decidePath` | other direct callers of the guard cores | serena | ideation survey `E-11`, `E-12` |

## 3. Checks that bind where a spike file may sit

| Check | Command | Passes while | Layer | Evidence |
|---|---|---|---|---|
| `PLG-CI-001` | `node scripts/check/run.mjs` (also in `npm run check`, step `structure`) | every workflow file under `.github/workflows/` has `workflow_dispatch` as its only trigger | grep | blast-radius `E-6` |
| `C001-TS-1120` | `npm test -- cap11` | the same, per file, with the three-OS condition over the file that runs `npm run check` | grep | blast-radius `E-7` |
| `C001-TS-1101` | `npm test -- cap11` | the repository holds `src`, `tests`, `evals`, `bench`, `package.json`, the plugin files and `.github/workflows/check.yml`; it does not forbid extra top-level folders | grep | `E-37` |
| `typecheck` | `npm run typecheck` | spike `.ts` files outside `src/`, `tests/`, `scripts/generate/`, `scripts/release/` are not checked; inside them they must satisfy `strict` (blast-radius `E-4`) | grep | blast-radius `E-4` |
| `tests`, `fixtures` | `npm test`, `node scripts/check.mjs --steps fixtures` | no `*.test.ts` of the spike under `tests/` (blast-radius M1) | grep | blast-radius `E-1` |
| `coverage` | `npm run check` last step | 85 % lines and 75 % branches over `src/`, unaffected by spike files; the CHG-004 code in `src/usage/` is already in the denominator | grep | blast-radius `E-5` |
| `tarball`, `structure` (layout) and the packaging unit tests | `node scripts/check/tarball.mjs`, `tests/unit/packaging/plugin-filter.test.ts` | nothing of the spike lies in `plugins/architect/`; `CLAUDE_EXCLUDES` stays `["targets", "evals", "evals-implicit"]` | grep | `E-38`; blast-radius `E-12`, `E-14` |
| `encoding` | `node scripts/check/encoding.mjs` | scope (a) is the CLI's own fixtures; the spike's records in `.sdd/` are scope (b), reported only | grep | blast-radius `E-18` |
| phase approvals | `sdd status`, `sdd lint 008` | no spike file lies in `00-ideation`, `10-spec` or `20-plan` of the change (hash input, blast-radius `E-16`); Markdown records in the change folder lint clean | grep | blast-radius `E-16`, `E-17` |

## 4. Whole-suite commands (do not depend on the selection above)

| Purpose | Command | Notes |
|---|---|---|
| Whole suite | `npm test` | `package.json:14`: build, then every `tests/**/*.test.ts` (blast-radius `E-1`) |
| One area | `npm test -- guards`, `npm test -- cap11`, `npm test -- cap06` | substring filter of `scripts/test.mjs`; `guards` is the first to run at the comparison commit |
| Everything the CI would run | `npm run check` | steps in order: typecheck, `claude plugin validate`, build, tests, fixtures, encoding, structure, targets, tarball, coverage (`scripts/check.mjs:25-74`, `E-39`); it rebuilds `sdd.mjs` and leaves it restored; run it **before** the comparison commit is cut, not between the build of the Bun arm and the runs |
| Replay | `npm run replay` | outside `npm test`; needed only if the corpora change in a CHG-008 commit, which they must not |
| Shipped-runtime-unchanged proof | `git log --name-only` over the commits whose message starts with a CHG-008 task ID, filtered by `src/`, `plugins/`, `scripts/`, `package.json` | the method of C008-NFR-401; expected result 0 files; add `bench/` for C008-DOD-017 |

## 5. Gate for the comparison commit (C008-REQ-121)

Before the first parity or bench run, at the commit the runs name:

1. `git status --porcelain -- src tests/guards plugins/architect/scripts/sdd.mjs` is empty (the three files that the Bun and Node arms and the corpora come from; the working tree today is not empty, `blast-radius.md` §5).
2. `npm test -- guards` and `npm test -- cap11` pass (the in-process and bundled references of §2).
3. `npm run check` exit 0 on REF-WIN, run once, so that `sdd.mjs` is the restored shipped bundle.

## Evidence

- **E-29** `tests/guards/path-corpus.test.ts:22` › `buildFixture` — referenced by the path corpus test (import at line 18; calls at lines 22, 50, 71 in three tests).
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-30** `tests/guards/bash-corpus.test.ts:57` › `loadBashCorpus` — referenced by the shell corpus test (import at line 24; calls at lines 57 and 79).
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-31** `tests/guards/writing-commands.test.ts:88` › `loadBashCorpus` — the test at line 88 filters the shell corpus per writing subcommand and requires an outside-deny and an inside-allow case (and `BG-019` allow at line 112); the table-equality tests are at lines 67 and 76.
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-32** `tests/integration/cap11/TS-1103.test.ts:7` › `buildFixture` — builds the corpus fixture once (import at line 4) and spawns `guard-path` through `runBundled`.
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-33** `tests/integration/cap11/TS-1104.test.ts:7` › `buildFixture` — same use as the previous entry (import at line 4).
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-34** `tests/integration/cap11/TS-1105.test.ts:8` › `buildFixture` — same use (import at line 5).
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-35** `tests/integration/cap11/TS-1125.test.ts:49` › `loadBashCorpus` — requires exactly one corpus case of category `ripwire` per tool and command form (import at line 8).
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-36** `tests/replay/suite.ts:37` › `buildReplayFixture` — calls `buildFixture` on the corpus fixture with memory-folder entries removed (import at line 10).
  - layer: serena · confidence: high
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-37** `tests/integration/cap11/TS-1101.test.ts:12` › `PRESENT` — lists the paths that must exist (`src`, `tests`, `evals`, `bench`, `package.json`, plugin files, lines 12-30) and `.github/workflows/check.yml` among the later ones (line 34); no assertion forbids another top-level folder.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-38** `tests/unit/packaging/plugin-filter.test.ts:23` › `-` — asserts `CLAUDE_EXCLUDES` equals `["targets", "evals", "evals-implicit"]` and that `pluginFilter` drops those folders with and without the Windows long-path prefix.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-39** `scripts/check.mjs:25` › `STEPS` — the ten steps of `npm run check` (lines 25-74), the exit code is non-zero when any step fails (line 88); `coverage` rebuilds both bundles and restores them with `scripts/build.mjs` afterwards (lines 58-69).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127
