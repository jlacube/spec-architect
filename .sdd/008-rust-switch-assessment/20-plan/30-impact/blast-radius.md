---
id: "C008-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Blast radius

What the new files of the spike can affect by being in the repository, and what the spike reads from existing code. The spike adds
no line to `src/`, `plugins/`, `scripts/` or `package.json` (C008-CON-08, C008-NFR-401) and edits nothing under `bench/`
(C008-DOD-017), so there is no changed symbol and no caller list of an edited function. The radius is therefore (1) the repository
mechanisms that discover or scan files, (2) the code the spike drives or imports unchanged, (3) the uncommitted state around
it. Evidence entries are numbered `E-1` onward and continue in `regression-set.md` and `hotspots.md`.

## 1. Method and disclosures

- Commit `bb98f03` (HEAD, 1,113 commits). The working tree is dirty with CHG-004 work (flagged in §5); every claim below is about
  the files as they stand in the working tree, and where HEAD differs the entry says so.
- **ripwire is absent** (`ripwire --version` exit 127): `--impact`, `--callers`, `--test-gate` and `--hotspots` were not
  available. Serena `find_referencing_symbols` answered for `buildFixture` and `loadBashCorpus` (`regression-set.md`); its lines
  are as the tool printed them (the context lines show the 1-based number). Everything else was read with grep and file reads,
  each match checked by reading (confidence medium). Every entry carries `ripwire failed: exit 127`.
- The ideation survey (`../../00-ideation/evidence/baseline-survey.md`, written "ideation survey `E-nn`") and the spec evidence
  (`../../10-spec/evidence/spec-evidence.md`, "spec evidence `E-nn`") are reused, not repeated: callers of `decideBash` and
  `decidePath` are ideation survey `E-11` and `E-12`; the guard I/O contract and the corpora are spec evidence `E-1` to `E-27`.
- The spike's folders are not set yet (architecture §10 points 1 and 3, 7). Each row of §2 therefore names the **placement** that
  triggers the effect, so that 20-plan can choose a placement that avoids it. No test was run and no source file was edited.

## 2. Repository mechanisms that new files can reach

| # | Mechanism | Picks up a new file when | Effect on the spike | Verdict for a spike folder outside `src/`, `plugins/`, `scripts/`, `bench/`, `tests/` | Evidence |
|---|---|---|---|---|---|
| M1 | Test discovery, `scripts/test.mjs` | a file `*.test.ts` lies anywhere under `tests/`, except in a folder named `fixtures` or in `tests/replay/` | `npm test` and the `tests` and `coverage` steps of `npm run check` transpile and run it; a Rust-guard test that needs a release build or a hand-built executable would fail on every machine without it, and the file joins the command line that Windows caps at 32,767 characters | **Not reached.** Reached only if the Rust guard test suite or a driver test is placed under `tests/`; 20-plan should not (architecture §10 point 7) | `E-1`, `E-2`, `E-3` |
| M2 | Type check, `tsc -p tsconfig.json` | a `.ts` file lies under `src/`, `tests/`, `scripts/generate/` or `scripts/release/` | spike `.ts` files in those folders get strict type checks (`noUncheckedIndexedAccess`) and join the `typecheck` step | **Not reached.** `.mjs` files anywhere are not in `include`; spike `.ts` outside the four globs are not checked either | `E-4` |
| M3 | Coverage step, `scripts/check/coverage.mjs` | a file lies under `src/` | only `src/` records count toward 85 % lines and 75 % branches | **Not reached.** Spike code cannot raise or lower the thresholds. A spike run is not covered either: the figure of `src/` stays as CHG-004 leaves it | `E-5` |
| M4 | Workflow checks, `PLG-CI-001` (`scripts/check/ci.mjs`) and the test of `C001-TS-1120` | a `.yml` or `.yaml` lies anywhere under `.github/workflows/` | every workflow there must have `workflow_dispatch` as its only trigger; the spike workflow "started by hand" (C008-COMP-008) complies only if it has no `push`, `pull_request`, `schedule` or `workflow_call` key. The three-OS and `npm run check` conditions are met by the file that exists, since both checks aggregate over all files | **Reached, harmless if constrained.** Constraint for 20-plan: `on:` holds `workflow_dispatch` alone (inputs allowed under it), and the file is a new one, so `check.yml` stays unchanged | `E-6`, `E-7`, `E-8` |
| M5 | `.gitignore` | the spike builds or writes into a folder not ignored | the ignore list has `build/`, `dist/`, `coverage/`, `bench/results/`, `evals/results/transcripts/`, `.serena/` and `node_modules/`. It has **no** `target/` (Cargo) and no executable pattern: a `cargo build` inside the repository leaves an untracked `target/` of hundreds of megabytes, and a Bun executable of 75 to 110 MB (C008-OA-001) beside it would be swept in by `git add -A` | **Reached.** Executables go to an ignored folder (`build/` is ignored and `scripts/test.mjs` removes only `build/tests*`), or the crate gets its own `.gitignore` (the folder `docs/spikes/s08/` has one) so that the root file stays unedited. Records meant to be committed must not be written under `bench/results/` (ignored) | `E-9`, `E-10` |
| M6 | Line endings, `.gitattributes` | a text file is committed | `* text=auto eol=lf` and `.sdd/** text eol=lf`: a record written with CRLF on REF-WIN is committed as LF, so the SHA-256 that the assessment summary lists (C008-CON-10) would no longer match the committed bytes | **Reached.** Every record and report writer emits LF only, so that the bytes on disk equal the committed bytes | `E-11` |
| M7 | Plugin packaging, `scripts/package.mjs` | a file lies under `plugins/architect/` | `cpSync` copies the whole plugin folder minus `targets`, `evals` and `evals-implicit`; the npm stage copies a fixed list of files and `scripts/check/tarball.mjs` reports any extra file as "not part of the package layout" | **Not reached** with a spike folder outside `plugins/`. A Bun or Rust executable written under `plugins/architect/` would ship and fail the tarball and layout checks (this is why C008-CON-08 forbids it) | `E-12`, `E-13`, `E-14` |
| M8 | Plugin bundle folder, `scripts/build.mjs` | any file other than `sdd.mjs` sits in `plugins/architect/scripts/` | the build deletes it at the next run | **Not reached**; confirms that no spike output may go there | `E-15` |
| M9 | Phase hash, `src/gate/hash.ts` | a file of any kind lies under `.sdd/008-…/00-ideation`, `10-spec` or `20-plan` | every file there enters the phase hash, so a record written into one of those folders makes the approved phase `stale` | **Reached only by placement.** Records, probe evidence and the report belong outside those three folders (for example a folder of the change that is not a phase folder, or the spike folder); the generated `80-traceability.md` and `85-open-items.md` are the only exempt files | `E-16` |
| M10 | Lint of `.sdd/`, `src/lint/engine.ts` | an `.md` file lies in the change folder | only `.md` files are walked; JSON records are not linted. A Markdown record or probe note inside the change folder is linted (IDs must resolve, secret patterns of LINT-SEC-001 apply to its text, code blocks included) | **Reached for Markdown only.** Probe logs with host session text are a LINT-SEC-001 risk if stored as `.md` in `.sdd/`; keep logs as `.json` or `.txt` beside the probe record, or outside `.sdd/` | `E-17` |
| M11 | Encoding scan, `scripts/check/encoding.mjs` | a file lies under this repository's `.sdd/` | scope (b) reports it and does not fail the step; scope (a) builds its own workspaces | **Not reached** as a failure | `E-18` |
| M12 | Release replay, `scripts/release/replay.ts` | the corpora files change | the replay report records the corpus file, case count and SHA-256; the release check compares them with the corpora at the release commit | **Reached by the corpora, not by new spike files.** See §3 and `hotspots.md` | `E-19`, `E-20` |

## 3. Existing code the spike reads or drives (unchanged)

| Item | How the spike uses it | Fan-in beyond the spike | Risk to the spike | Evidence |
|---|---|---|---|---|
| `tests/guards/fixture.ts` (`loadCorpus`, `loadBashCorpus`, `buildFixture`, `hookInput`, `expected`, `applies`) | imported unchanged by the parity driver and the Rust guard test suite (C008-COMP-006, C008-COMP-015) | test files and the replay suite, listed in `regression-set.md` §2 | the module imports `decidePath` from `src/hooks/guard-path.ts` and `parseHookInput` from `src/hooks/input.ts` at load, and `repoRoot` from `tests/helpers.ts`; so **loading the fixture builder loads the in-process TypeScript guards**: `guard-path.ts` → `io/paths.ts`, `workspace/find.ts`, `hooks/input.ts`. A runtime that cannot execute that chain cannot import the driver's dependency (architecture §10 point 3). The chain is six files; none of them is touched by CHG-004's pending edits except `io/paths.ts` (an added function, see `hotspots.md`) | `E-21`, `E-22`, `E-23` |
| `tests/helpers.ts` › `repoRoot` | called by `fixture.ts` | most test files | it walks upward from its own folder to the first `package.json`, so a `package.json` inside the spike folder does not capture it (it starts at `tests/`); a spike `package.json` would still be a second root for any tool of the spike that does the same walk from its own folder, and is banned by C008-CON-08 for the root file only | `E-23` |
| `tests/guards/path-corpus.json`, `tests/guards/bash-corpus.json` | read-only reference of behaviour (C008-CON-03) | `corpus-format.test.ts`, the corpus tests, `TS-1103` to `TS-1105`, `TS-1125`, replay suite, release replay | the bash corpus is **modified in the working tree and CHG-004 will keep adding cases** (§5); a parity result names the corpus SHA-256 and commit, so each CHG-004 edit invalidates earlier runs (C008-ERR-004) | `E-24`, `E-25` |
| `plugins/architect/scripts/sdd.mjs` | the Node arm, run as `node sdd.mjs guard-path\|guard-bash` | 75 commits touched it; every test that calls `runBundled`; the hooks; the Copilot copy | modified in the working tree (285 lines changed, CHG-004); the committed bundle is a build output of `src/`, so a commit that changes `src/` without rebuilding leaves bundle and Bun arm out of step | `E-26`, `E-27` |
| `src/cli.ts` (Bun arm input) | `bun build --compile` at the comparison commit, in a clean checkout apart from the working tree (C008-COMP-003) | the whole CLI bundle | the Bun arm compiles the whole CLI, so its size and start-up move with every `src/` commit of CHG-004 (new `src/usage/`, commands); the record names the commit | spec evidence `E-4`; `E-26` |
| `bench/guards.mjs`, `bench/lib.mjs` | method and the eight inputs, copied (the inputs are a private constant of the module, architecture §2 C008-COMP-005) | `bench/run.mjs` | the copy drifts if `bench/guards.mjs` changes at the comparison commit; four commits in its history | spec evidence `E-33`, `E-34`; `E-28` |
| `tests/replay/adapters/copilot-hooks.ts` | precedent for a spawn driver (60 s timeout, `windowsHide`); not imported by the spike | the replay suite | none while it is only read | spec evidence `E-26` |
| Guard cores `src/hooks/guard-bash.ts`, `guard-path.ts`, `input.ts`, `src/io/paths.ts`, `src/io/repo-root.ts`, `src/workspace/find.ts`, `src/cli/writing-commands.ts` | the source of the Rust port (the seven modules of ideation survey §8.1) | `decideBash` and `decidePath`: ideation survey `E-11`, `E-12` (CLI, Copilot hook, MCP server, tests, replay adapter); `WRITING_COMMANDS` and the allowlist constants: OpenCode permission generator, ideation survey `E-25` | read-only for the spike. The risk is the other direction: a CHG-004 or later edit of these modules changes the reference while the Rust port stays fixed | ideation survey `E-11`, `E-12`, `E-25`; `E-28` |

## 4. Reach summary

- **Edited symbols:** none. **Transitive reach count of an edit:** not applicable (0 edited symbols).
- **Shipped runtime files that the spike's files can reach by existing:** 0 of `src/` (not in `tsconfig` for spike `.mjs`; not in
  coverage); 0 of `plugins/` (packaging reads `plugins/architect/` only); `scripts/`: 0 files, the workflow check reads `.github/workflows/`.
- **Shared mechanisms reached by a placement choice (decide in 20-plan):** M1 (a `*.test.ts` under `tests/`), M4 (workflow
  trigger), M5 (`target/` and executables not ignored), M6 (LF only), M9 (records inside a phase folder), M10 (Markdown with secrets).
- **Mechanisms never reached from outside `src/`, `plugins/`, `scripts/`, `tests/`, `bench/`:** M2, M3, M7, M8, M11.

## 5. Uncommitted CHG-004 state (flag)

At HEAD `bb98f03` the working tree holds these CHG-004 edits that touch the spike's inputs (`git status`, `git diff --stat`):

- modified: `plugins/architect/scripts/sdd.mjs` (285 lines), `src/cli/commands.ts`, `src/cli/writing-commands.ts` (2 lines),
  `src/io/paths.ts` (24 lines), `src/workspace/layout.ts`, `tests/guards/bash-corpus.json` (28 lines),
  `tests/guards/writing-commands.test.ts`, `tests/integration/chg005/…`, `chg006/…`, `cli/frontend.test.ts`;
- untracked: `src/usage/`, `tests/unit/usage/`, `tests/integration/chg004/`;
- unrelated untracked: `bash.exe.stackdump` at the repository root (a spike commit made with `git add -A` would include it).

Consequence for the spike: the corpora and `sdd.mjs` at the comparison commit must be committed state (C008-REQ-121; C008-ERR-004).
The ordering of CHG-004's remaining edits decides when that commit exists: see `hotspots.md` §3.

## Evidence

- **E-1** `scripts/test.mjs:26` › `findTests` — walks `tests/` recursively and returns every `*.test.ts`, skipping a folder named `fixtures` and `tests/replay/` (line 24, line 29).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-2** `scripts/test.mjs:49` › `BUILD_BATCH` — every discovered file is transpiled by esbuild into `build/tests/` in batches of 60 (lines 48-66), and every Node process of the run loads the no-network preload (lines 213-214); a native executable the tests spawn is outside that preload.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-3** `scripts/test.mjs:230` › `commandPath` — the test files go to `node --test` on one command line, relative to the root, because with absolute paths the list passes the 32,767 characters that Windows allows (comment at lines 227-229).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-4** `tsconfig.json:20` › `-` — `include` is `src/**/*.ts`, `tests/**/*.ts`, `scripts/generate/**/*.ts`, `scripts/release/**/*.ts`; `strict` and `noUncheckedIndexedAccess` are on (lines 8-9); `allowJs` does not bring `.mjs` files in because `include` names `.ts` globs only.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-5** `scripts/check/coverage.mjs:34` › `srcPath` — an lcov record counts only when its path is under `src/` (returns null otherwise); thresholds are 85 % lines and 75 % branches (lines 14-15); the step is skipped on Node 20 (line 28).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-6** `scripts/check/ci.mjs:12` › `check` — PLG-CI-001 reads every `.yml` and `.yaml` under `.github/workflows/` (line 14), fails a workflow whose triggers are not exactly `workflow_dispatch` (line 23), and requires, across all files together, the three OS labels (lines 25, 28) and a step text `npm run check` (lines 26, 29).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-7** `tests/integration/cap11/TS-1120.test.ts:20` › `-` — the test asserts `deepEqual(keys, ["workflow_dispatch"])` for each workflow file (line 20); its second test inspects only jobs whose steps run `npm run check` (lines 24-37), so a spike job that does not run it is outside that assertion.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-8** `.github/workflows/check.yml:6` › `-` — the only workflow today: trigger `workflow_dispatch` (line 7), matrix of three OS and Node 20 and 22, one job `check` running `npm ci` and `npm run check` (lines 14-27); one commit in its history.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-9** `.gitignore:5` › `-` — ignored: `.sdd/metrics/`, `node_modules/`, `build/`, `dist/`, `coverage/`, `evals/results/transcripts/`, `**/evals/results/*/`, `.serena/`, `bench/results/` (lines 2-14); no Cargo `target/` and no `*.exe` pattern.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-10** `docs/spikes/s08/.gitignore:1` › `-` — an earlier spike folder carries its own `.gitignore` beside its files (listed by `git ls-files docs/spikes`: eight spike notes and the folders `s07/`, `s08/`), the precedent for a spike that keeps its ignore rules local; the file's content was not read.
  - layer: grep · confidence: low
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; existence from `git ls-files`, content not read

- **E-11** `.gitattributes:4` › `-` — `* text=auto eol=lf` for the repository and `.sdd/** text eol=lf` (line 2): committed text is LF whatever the working-tree writer produced.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-12** `scripts/package.mjs:91` › `stageMarketplace` — copies `plugins/architect/` whole with `pluginFilter`, which drops only the top-level folders `targets`, `evals`, `evals-implicit` (line 29, lines 44-47).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-13** `scripts/package.mjs:131` › `stageNpm` — the npm package is staged from a fixed list: manifest, the two bundles, templates, the Serena mode file, LICENSE, notices and README (lines 135-144); nothing else of the repository enters it.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-14** `scripts/check/tarball.mjs:193` › `-` — a file of the tarball outside the expected layout is reported "not part of the package layout"; `FILES` is the fixed list at line 31.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-15** `scripts/build.mjs:27` › `-` — before bundling, every entry of `plugins/architect/scripts/` other than `sdd.mjs` is removed (lines 26-29).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-16** `src/gate/hash.ts:19` › `phaseFiles` — the hash input is every file under the phase folder (any extension, any depth) except the generated `80-traceability.md` and `85-open-items.md` (line 12); the phases are `00-ideation`, `10-spec`, `20-plan` (line 13).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-17** `src/lint/engine.ts:72` › `filesOf` — the lint walks a folder and keeps `.md` files only (line 78); `LINT-SEC-001` applies to the artifact text everywhere, code blocks included (`src/lint/rules/sec-001.ts:1-3`).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-18** `scripts/check/encoding.mjs:10` › `-` — scope (a) is the files that the bundled CLI writes in its own fixtures and fails the step; scope (b), this repository's `.sdd/`, is reported only (lines 5-11).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-19** `scripts/release/replay.ts:15` › `CORPUS_FILES` — the release replay names `tests/guards/path-corpus.json` and `tests/guards/bash-corpus.json` as the corpora of the release commit and reads them under the root.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-20** `tests/replay/report.ts:53` › `-` — a replay report records the corpus file, case count and SHA-256 of each corpus.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-21** `tests/guards/fixture.ts:24` › `-` — module-level imports of `decidePath` (`src/hooks/guard-path.ts`) and `parseHookInput` (`src/hooks/input.ts`) at lines 24-25 and of `repoRoot` from `tests/helpers.ts` at line 26; the file has 227 non-empty lines.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-22** `src/hooks/guard-path.ts:13` › `-` — imports `ambiguousWindowsPath`, `normalisePath`, `pathKey`, `physicalPath`, `realPath` from `src/io/paths.ts`, `findWorkspace` from `src/workspace/find.ts` and `isArchitectAgent` from `./input.ts`; `src/io/paths.ts:10-12` imports only `node:fs`, `node:path`, `node:os`.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-23** `tests/helpers.ts:6` › `repoRoot` — walks upward from the folder of `helpers.ts` to the first folder holding `package.json`; `tests/helpers.ts:1-3` imports only Node built-ins.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-24** `tests/guards/corpus-format.test.ts:23` › `-` — asserts at least 277 shell cases and 256 path cases (lines 17 and 23): additions never break the lower bounds; a removal would.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-25** `tests/guards/bash-corpus.json:3` › `-` — six commits in its history at HEAD (the latest `2af02a7`); the working tree adds 28 lines (the three `usage` cases, spec evidence `E-19`). The path corpus has two commits and `tests/guards/fixture.ts` four (the latest `85d016b`).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; counts from `git log --oneline -- <file>`

- **E-26** `plugins/architect/scripts/sdd.mjs:1` › `-` — 75 commits touched the bundle at HEAD; `git diff --stat` shows 285 changed lines in the working tree.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; counts from git

- **E-27** `src/cli.ts:5` › `-` — see spec evidence `E-4`: the entry point that `scripts/build.mjs:22` names as the source of `sdd.mjs`, and that the Bun arm compiles.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-28** `bench/guards.mjs:22` › `run` — four commits in the history of the file; `bench/` is not edited by the spike (C008-DOD-017), so a change here is another change's.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; count from git
