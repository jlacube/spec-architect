---
id: "C008-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Hotspots

Churn, size and reach of the files the spike depends on, and what CHG-004 is changing in them now. The spike edits none of them;
the risk here is a moving reference, not a conflicting edit. Evidence entries continue the numbering of `regression-set.md`, from `E-40`.

## 1. Method and disclosures

- Commit `bb98f03` (1,113 commits). **ripwire is absent** (exit 127), so `ripwire --hotspots` was not available. Churn is the
  number of commits that touched the file, counted with `git log --oneline -- <file> | wc -l`; size is the non-empty line count
  reused from ideation survey `E-nn` or counted with Grep (pattern `.`); **complexity was not measured** (no tool on the ladder), so
  the Complexity column gives size and fan-in. Every entry carries `ripwire failed: exit 127`.
- A path is in the first table when the spike depends on it and it has at least 10 commits, or at least 10 consumers, or CHG-004 is
  editing it now. All other files are in the second table, whose header differs on purpose so that its rows create no `TR-15` duty.
  The spike's tasks edit none of the first-table files (C008-NFR-401); the Task column names the realizing component.
- CHG-004 edits are of two kinds: **in the working tree** (uncommitted, `git status` at the start of this step) and **planned** (task
  files of `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/`, read for their change tables only). Task IDs of CHG-004 stand in
  backticks.

## 2. Ranking

Order: churn, then fan-in, then CHG-004 activity.

| File | Churn | Complexity | Task | Risk |
|---|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | 75 commits, the highest of the files here | generated bundle (about 14,600 non-empty lines, ideation survey §1); consumers: every `runBundled` test, the hooks, the benches, the Copilot copy | C008-COMP-002, C008-COMP-003 | **High.** It is the Node arm, and the bytes the bench times; modified in the working tree (285 lines). Each CHG-004 task that changes `src/` rebuilds it, and the version tasks rebuild it again (`C004-T-042`, and `C004-T-049` with version 0.2.0). Every parity result, timing record and build record must name the commit of the `sdd.mjs` it ran; a mismatch is C008-ERR-004. Bundle growth also moves the Node arm's start-up, the baseline of every speed condition |
| `src/cli/commands.ts` | 27 commits | 586 lines at HEAD (ideation survey §9); holds the `guard-path` and `guard-bash` rows (spec evidence `E-1`, `E-2`, `E-3`) | C008-COMP-001, C008-COMP-003 | **High by churn, low for the spike's content.** Modified in the working tree (15 lines). Nine CHG-004 tasks list `src/cli/` files (`C004-T-003`, `-008`, `-010` to `-015`, `-017`); the guard rows move by line only, but the **Bun arm compiles the whole of `src/cli.ts`**, so its size, hash and start-up change with each one |
| `tests/guards/bash-corpus.json` | 6 commits | 456 cases in the working tree, 453 at HEAD (spec evidence `E-19`); about 3,300 lines; consumers: the corpus tests, `TS-1103` to `TS-1105`, `TS-1125`, replay suite, release replay | C008-COMP-004, C008-COMP-006 | **High: the reference of C008-CON-03 is still moving.** Modified in the working tree (28 lines, three `usage` cases). Three more CHG-004 tasks add three cases each with a writing row (`C004-T-011`, `C004-T-012`, `C004-T-013`): **465 cases** when all land (453 + 4 × 3), by the task texts. The corpus SHA-256 changes at each; so does the Rust guard's data copy |
| `src/hooks/guard-bash.ts` | 12 commits | 397 lines; 5 test files, 3 production callers (ideation survey `E-11`) | C008-COMP-001 | Medium. The largest module of the port (tokeniser, allowlist). No CHG-004 task lists it; any later edit makes the Rust port stale at once. Not modified in the working tree |
| `scripts/test.mjs` | 12 commits | 291 lines; run by `npm test` and three steps of `npm run check`, by two tests | none (read only) | Medium by reach: a spike `*.test.ts` under `tests/` would join its command line and its coverage batches (blast-radius M1). Its transpile step is a candidate for the TypeScript imports of the driver (architecture §10 point 3) |
| `src/io/paths.ts` | 8 commits | 331 lines at HEAD, about 355 in the working tree (ideation survey §9, `E-15`); callers: both guards, `host-version`, `shell`, `commit`, `serena-launch` | C008-COMP-001 | Medium. The place of the Windows rules, the main fidelity risk of the port (spec evidence, architecture §2 C008-COMP-001). CHG-004 adds `transcriptFolder` (`C004-T-003`) and an import at line 12: an addition outside the guard's functions, no rule changes. Part of the six-file import chain of `fixture.ts` (blast-radius `E-22`) |
| `tests/guards/fixture.ts` | 4 commits | 227 non-empty lines; 8 consumers (regression-set §2) | C008-COMP-004, C008-COMP-006, C008-COMP-015 | Medium. Imported unchanged by the driver and the Rust guard test suite; it loads the in-process guards at import (blast-radius `E-21`), so a runtime change that cannot load `src/hooks/*.ts` fails both tools. Not modified in the working tree |
| `scripts/check.mjs` | 5 commits | 88 lines; ten steps | none (read only) | Low. Run before the comparison commit (regression-set §5); the `coverage` step rebuilds and restores `sdd.mjs`, which can leave a dirty bundle if it is interrupted (`E-39`) |

### Other files the spike reads, or may touch

| Touched file | Churn | Size and reach | Task | Remark |
|---|---|---|---|---|
| `src/cli/writing-commands.ts` | 1 commit | 47 lines (ideation survey §8.1), 49 in the working tree; pure data, 24 rows in the working tree (spec evidence `E-12`) | C008-COMP-001 | modified in the working tree (the `usage` row); `C004-T-011` to `-013` add three rows more; the Rust copy of the table is checked against this one, so it needs the 27 rows, not 24 |
| `src/hooks/guard-path.ts`, `src/hooks/input.ts`, `src/workspace/find.ts`, `src/io/repo-root.ts` | 4, and low for the others | 88, 24, 14, 68 lines (ideation survey §8.1) | C008-COMP-001 | not modified; stable core of the port |
| `tests/guards/path-corpus.json` | 2 commits | 256 cases in both trees (spec evidence `E-18`) | C008-COMP-004 | not modified; counts at HEAD and in the working tree agree |
| `bench/guards.mjs`, `bench/lib.mjs` | 4 commits (guards) | the eight hook inputs are a private constant (architecture §2 C008-COMP-005) | C008-COMP-005, C008-COMP-007 | the spike bench copies the inputs and the method; `bench/` stays unchanged. `C004-T-042` adds files under `bench/results/` (ignored) and runs the guard bench on the same machine |
| `tests/replay/adapters/copilot-hooks.ts` | 2 commits | spawn-driver precedent, 60 s timeout (spec evidence `E-26`) | C008-COMP-006 | read only |
| `.gitignore` | 6 commits | 15 lines; no `target/`, no executables (blast-radius `E-9`) | C008-COMP-001, C008-COMP-008 | the one existing shared file the spike may need to touch, unless the crate carries its own ignore file; not a path barred by C008-NFR-401 |
| `.github/workflows/check.yml` | 1 commit | one job, three OS, Node 20 and 22 (blast-radius `E-8`) | C008-COMP-008 | unchanged; the spike workflow is a second file |
| `docs/` | not counted | `docs/spikes/` holds the earlier spike notes and folders; `docs/chg004-evidence.md` and `docs/release-0.2.0-evidence.md` are CHG-004 edit targets (`C004-T-042`, `-049`) | C008-COMP-011 | a spike report written into `docs/` would share the folder with CHG-004's evidence files; no conflict by name |

## 3. Risk reading

1. **The reference moves while the spike is built.** The two guard corpora and `sdd.mjs` are the inputs of every parity run and the
   baseline of every timing, and C008-ERR-004 refuses a result whose commit or corpus SHA-256 differs. In the working tree the
   bash corpus is already ahead of HEAD (456 against 453). CHG-004 still holds four tasks that edit the bash corpus, nine that
   edit `src/cli/`, and two that rebuild the bundle (`C004-T-042`, `C004-T-049`; the second sets version 0.2.0). Two orders give a
   stable comparison commit: after `C004-T-013` (corpus final at 465, but `src/cli/` still moves until `C004-T-017`, and the bundle until the
   version task), or at a quiet point when the working tree is clean and CHG-004 has paused its edits of these files. The
   parity result names its commit, so a later CHG-004 commit does not break an earlier result: it makes the result describe an
   older reference. The question for P-01 is in the return message of this step.
2. **Machine load, not code.** `C004-T-042` runs benches, and CHG-004's evals and replays run on the same machine as REF-WIN
   timings. The spike bench refuses a changed session (C008-ERR-009); the plan should schedule the REF-WIN bench session when no
   CHG-004 bench, eval or `npm run check` runs (the Node figures already spread from about 145 to 224 ms, spec evidence `E-35`).
3. **The Bun arm is the most exposed arm.** It compiles `src/cli.ts`, so every `src/` commit of CHG-004 changes its size, SHA-256 and
   start-up, while the Rust guard changes only when a guard module changes. The comparison commit fixes this; building the Bun arm
   from a clean checkout of it (C008-IF-005 `checkout`) is the right rule and the plan should keep it for every rebuild.
4. **Rust copy of the writing-commands table and allowlist constants.** The copy is checked against one TypeScript state. The
   rows `check`, `review-baseline` and `pack` are CHG-004's and arrive as `C004-T-011` to `-013`; a spike built before them has
   24 rows and is correct for its commit; one built after has 27. The record's commit decides which is right.
5. **Placement of spike files** (blast-radius §2 and §4). The mechanisms that can fail an unrelated check are the
   `*.test.ts` discovery (M1), the workflow trigger (M4), `target/` and executables not ignored (M5), CRLF in a record (M6) and a
   record in a phase folder (M9). None is a churn risk; each is removed by a placement or a writer rule.
6. **Untracked noise.** `bash.exe.stackdump` sits untracked at the repository root and is not the spike's; commit by path.

## Evidence

- **E-40** `tests/guards/bash-corpus.json:3` › `-` — at HEAD 453 cases (`git grep -c` in spec evidence `E-19`), 456 in the working tree; the three added cases are for the `usage` command and come from the task that is in progress.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; the working tree is uncommitted CHG-004 work

- **E-41** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-011-check-command.md:33` › `-` — the task modifies `src/cli/writing-commands.ts` and `tests/guards/bash-corpus.json` ("writing row and its three corpus cases"); the tasks for `review-baseline` (`T-012-change-set-engine.md:37`) and `pack` (`T-013-input-packs.md:34`) do the same; status `todo` for all three, chained by `depends_on` (`-011` after `-010`, `-012` after `-011`, `-013` after `-012`).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; read only the frontmatter and change tables of the task files

- **E-42** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-003-usage-setting-and-record.md:35` › `-` — the task in progress modifies `src/io/paths.ts` (`transcriptFolder`), `src/cli/writing-commands.ts` (row `usage`), `tests/guards/bash-corpus.json` (three cases) and `tests/guards/writing-commands.test.ts` (lines 35-41 of the task).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-43** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-042-bundle-packages-checks.md:33` › `-` — the task rebuilds `plugins/architect/scripts/sdd.mjs`, adds `bench/results/` files from the lint and guard benches and edits `docs/chg004-evidence.md`; `T-049-release-commit.md:33-34` sets version 0.2.0 in `package.json`, `plugin.json` and rebuilds the bundle again.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127

- **E-44** `src/cli/commands.ts:487` › `guardPath` — the guard rows sit in the file that nine CHG-004 tasks edit (tasks listing a `src/cli` target: `T-003`, `T-008`, `T-010`, `T-011`, `T-012`, `T-013`, `T-014`, `T-015`, `T-017`); 27 commits at HEAD; modified in the working tree (15 lines). Line 487 is the working-tree line (spec evidence `E-1`).
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; task list from a grep of the change tables, not from a read of each file

- **E-45** `scripts/test.mjs:1` › `-` — 12 commits in its history; `scripts/check.mjs:1` 5; `.gitignore:1` 6; `src/hooks/guard-bash.ts:1` 12; `src/io/paths.ts:1` 8; `src/cli/commands.ts:1` 27; `plugins/architect/scripts/sdd.mjs:1` 75; `tests/guards/path-corpus.json:1` 2; `tests/replay/adapters/copilot-hooks.ts:1` 2; `.github/workflows/check.yml:1` 1.
  - layer: grep · confidence: medium
  - commit: bb98f03 · pattern: none
  - disclosures: ripwire failed: exit 127; counts from `git log --oneline -- <file> | wc -l`
