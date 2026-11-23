# CHG-006 — Evidence

Evidence of the DoD items of CHG-006 (`.sdd/006-0-1-1-interface-follow-ups/10-spec/dod.md`). C006-T-001 wrote the
DOD-G-03 baseline; C006-T-007 fills every entry other than DOD-G-03 and DOD-G-06, which C006-T-008 fills.

## DOD-G-03 — Baseline of the workspace lint before CHG-006

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of CHG-006
- **Head commit:** `a6674d9135a2b549924fc6ee6664899978db4364`
- **Date:** 2026-11-23
- **Exit code:** 1; 26 error-severity findings, all in the not-started specs of CHG-003 and CHG-004

| Code | Path | ID | Findings |
|---|---|---|---|
| LINT-US-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| LINT-US-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-12 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101, C003-US-101 | 1 |
| TR-05 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 6 |
| LINT-US-002 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| TR-01 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| LINT-US-001 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| TR-12 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 1 |
| TR-01 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101, C004-US-101 | 1 |
| TR-05 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 6 |

## R8 — Regression run of the final implementation commit

- **Final implementation commit X:** `93c78ab8456856c1b8905264e60d2b68e65a3064` (C006-T-009, second commit; the head
  commit when C006-T-007 started)
- **Environment:** REF-WIN, Windows 11, Git Bash, Node v22.22.3, npm 10.9.8; clean checkout of X (`git worktree`) at
  `C:\Sandbox\runs\c6r8`, removed afterwards; `npm ci`, and `npm ci --prefix evals --omit=optional` (`evals/README.md`)
- **Run:** 2026-11-23, 21:10:07Z to 21:36:48Z

| Command | Exit | Result |
|---|---|---|
| `node --version` | 0 | `v22.22.3` |
| `npm run build` | 0 | `built plugins/architect/scripts/sdd.mjs (architect-plugin@0.1.1)` |
| `git diff --exit-code -- plugins/architect/scripts/sdd.mjs` | 0 | no output |
| `npm run check` | 0 | 10 PASS of 10 steps, coverage step `PASS` with figures |
| `git status --porcelain`, after the run | 0 | no output |

**Run 1 was not valid (20:49:18Z to 21:04:44Z, same commit).** The steps "unit and integration tests" and "coverage"
failed, and C006-T-007 was set `blocked` before the second run. The three causes lie in how the run was set up; no
file of the repository was changed between the runs:

| Failure | Cause | Check |
|---|---|---|
| Unit and integration tests: no test of the 332 files ran | the checkout path had 108 characters, so the command line of the test run had 55,119, above the 32,767 that Windows allows | the same spawn gives `ENAMETOOLONG`; at `C:\Sandbox\ClaudeCode\Architect` it has 29,555 characters and starts |
| Coverage: `reading 'startOffset'` in each of the 21 batches | Node v22.13.0; C001-NFR-502 is measured on Node 22.22.3 (`scripts/check/coverage.mjs`) | passes on v22.22.3 |
| C002-TS-704 (coverage batches): no Agent SDK | `evals/node_modules` is not installed by the root `npm ci` | passes with the `evals` install |

## C006-DOD-001 and DOD-G-01 — Scenarios

`npm run check` of the R8 run, step "unit and integration tests": 2,232 tests, 2,227 pass, 0 fail, 5 skipped, then the
timing test 1 of 1; lint fixtures 64 of 64. Every case of CHG-006 passes; none is skipped. 238 cases:

| Scenario | Cases | Scenario | Cases | Scenario | Cases | Scenario | Cases |
|---|---|---|---|---|---|---|---|
| C006-TS-101 | 21 | C006-TS-108 | 5 | C006-TS-115 | 3 | C006-TS-123 | 11 |
| C006-TS-102 | 18 | C006-TS-109 | 5 | C006-TS-116 | 2 | C006-TS-124 | 13 |
| C006-TS-103 | 21 | C006-TS-110 | 9 | C006-TS-117 | 1 | C006-TS-125 | 3 |
| C006-TS-104 | 18 | C006-TS-111 | 1 | C006-TS-119 | 2 | C006-TS-126 | 1 |
| C006-TS-105 | 3 | C006-TS-112 | 8 | C006-TS-120 | 15 | C006-TS-127 | 13 |
| C006-TS-106 | 7 | C006-TS-113 | 8 | C006-TS-121 | 27 | C006-TS-128 | 10 |
| C006-TS-107 | 7 | C006-TS-114 | 1 | C006-TS-122 | 4 | C006-TS-129 | 1 |

C006-TS-118 is retired. No scenario is verified at level `eval` or manually. The five skipped tests are none of CHG-006:
the symbolic link to the launcher (needs a privilege on Windows), the POSIX lookup (POSIX only), and three checks of
recorded eval transcripts, which are not in the repository and so not in a clean checkout.

## C006-DOD-002 — Row full, G2 of C005-TS-111

`tests/integration/chg005/C005-TS-111.test.ts` holds four rows; all pass in the R8 run, among them
`ok 1351 - full change at G2: a pre-phase 20-plan/questions-log.md changes no finding` (the others: 1348 lite G1,
1349 lite G2, 1350 full G1).

## C006-DOD-003 — Coverage (C001-NFR-502)

Coverage step of the R8 run, Node v22.22.3, over `src/` (127 files, 1 not loaded by any test): `PASS`.

| Figure | Result | Threshold |
|---|---|---|
| Lines | 95.82% (10,343 / 10,794) | 85.00% |
| Branches | 83.39% (4,934 / 5,917) | 75.00% |

## C006-DOD-004 — Tracked bundle rebuilt from the source (C006-NFR-001)

In the clean checkout of X: `npm run build` printed `built plugins/architect/scripts/sdd.mjs (architect-plugin@0.1.1)`
and `built build/npm/sdd-mcp.mjs (architect-plugin@0.1.1)`, exit 0; `git diff --exit-code --
plugins/architect/scripts/sdd.mjs` printed nothing, exit code 0 (threshold 0).

## C006-DOD-005 — Size of the interview-protocol skill

On X, the body of `plugins/architect/skills/interview-protocol/SKILL.md` has 8,137 characters (method of PLG-SIZE-001,
`scripts/check/size.mjs`), at most 24,000.

## DOD-G-02 — `npm run check` on REF-WIN

Exit 0 on X (R8 above): typecheck, claude plugin validate, build, unit and integration tests, lint fixtures, artifact
encoding scan, plugin structure checks, target structure checks, architect-sdd tarball check and coverage, each `PASS`.

## DOD-G-04 — Review of the implementation against the contracts

Reviewed by the implementer (Claude Code session of C006-T-007), 2026-11-23, by reading X against the CHG-005 contracts
(`.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md`, Interfaces) with the deltas of `spec.md` § Interfaces. The code
changes since the baseline are `liteMarked` in `src/model/archive-task.ts`, one line of `changeProfile` in
`src/cli/commands.ts`, the rebuilt bundle and one line of the skill.

| Contract | Code | Result |
|---|---|---|
| C005-IF-002, lite value (C006-REQ-101) | `src/model/archive-task.ts:22` `liteMarked`: trim, then paired `*`, `_` or backtick removed from the outside in with a trim after each, then `true` in any letter case | matches; C006-TS-101 to C006-TS-104 |
| C005-IF-002, full value (C006-REQ-102) | `src/model/archive-task.ts:12` `fullMarked`: the YAML boolean true only; unchanged | matches; C006-TS-105 to C006-TS-107, C006-TS-119 |
| C005-IF-005 §2 step 2a (C006-REQ-103, C006-REQ-104) | `src/gate/hash.ts` `dropReportFields`, `normalizeLitePlan`: lines of a task section that begin with one of the four texts are removed, every other line is kept; unchanged | matches; C006-TS-108 to C006-TS-111 |
| C005-IF-001 rule L4 (C006-REQ-105) | `src/cli/commands.ts` `lookupChange`, `src/lint/engine.ts` selection by number: ERR-CLI-002 for more than one folder at the deciding step; unchanged | matches; C006-TS-112 to C006-TS-114 |
| C005-IF-003 §2 (C006-REQ-106, C006-REQ-108 to C006-REQ-110) | `src/cli/commands.ts:428` gives `upgradeToFull` the `.sdd` folder of the workspace root, as `changeNew` gives it to `createChange`; resolution, confinement, renderer, parts and comparison unchanged | matches; C006-TS-115, C006-TS-116, C006-TS-120 to C006-TS-129 |
| C005-IF-004 item 4 (C006-REQ-107) | `plugins/architect/skills/interview-protocol/SKILL.md:89` "numbered from 1 per log file"; line 121 "Count rounds per phase" kept | matches; C006-TS-117 |

No error code, message, fix or exit code changed (`src/cli/errors.ts` is unchanged).

## DOD-G-05 — NFR results

C006-NFR-001: C006-DOD-004. Skill size: C006-DOD-005. C001-NFR-502: C006-DOD-003. Network: the R8 run printed
`network calls during the tests: 0 (C001-NFR-202)` in each of its test steps.

## DOD-G-07 — Open spec defects

`sdd status --brief`: `CHG-006 20-plan approved · tasks 8/10 · 0 open defects`. D-001 (on C006-REQ-106) is closed with
the resolution "Fixed by C006-T-010 (8573cd7) and shown by C006-T-005 (a3c02a7): sdd change profile <NNN> full honours
.sdd/_templates/ overrides; C006-TS-116 and C006-TS-120 pass". C006-TS-116 (2 of 2) and C006-TS-120 (15 of 15) pass in
the R8 run (C006-DOD-001).

## DOD-G-03 — Workspace lint after the archive compared with the baseline

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, after `sdd archive 006`, before its commit
- **Head commit:** e792a26 (the change folder as committed before the archive), with the archive in the working tree
- **Date:** 2026-11-23
- **Exit code:** 1; 26 error-severity findings

Compared by code, path and ID, the 26 findings are the 26 of the baseline: each of its 16 rows with the same number of
findings, no row lost and no row added. **New findings: none.** No finding has its path in the archive path set
(`.sdd/registry.json`, `.sdd/SDD.md`, `.sdd/_living/CAP-0-1-1-fixes.md`, `.sdd/_constitution/glossary.md` and the change
folder), and none has the code LINT-TASK-005. All are in the not-started specs of CHG-003 and CHG-004. No waiver.

## DOD-G-06 — Living specs updated by the archive

Before the archive, 2026-11-23: `stale check 006` gave `approved (hash matches)` for the three phases; `archive 006
--dry-run` exited 0 with the operations below; P-01 confirmed it in chat; `git status --porcelain` of the change folder,
`.sdd/_living/CAP-0-1-1-fixes.md` and `.sdd/_constitution/glossary.md` printed nothing. `archive 006` exited 0:

```text
archive CHG-006: 14 operation(s)
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-101
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-102
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-103
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-104
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-105
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-106
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-107
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-108
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-109
.sdd/_living/CAP-0-1-1-fixes.md: add C006-REQ-110
.sdd/_constitution/glossary.md: redefine Archive-task marker
.sdd/006-0-1-1-interface-follow-ups/change.md: set-status CHG-006 — archived
.sdd/006-0-1-1-interface-follow-ups: move CHG-006 — to .sdd/_archive/006-0-1-1-interface-follow-ups
.sdd/registry.json, .sdd/SDD.md: regenerate CHG-006
archived: CHG-006 → .sdd/_archive/006-0-1-1-interface-follow-ups
```

`.sdd/_living/CAP-0-1-1-fixes.md` holds C006-REQ-101 to C006-REQ-110, each once, with its acceptance; of its earlier lines
only `updated:` changed. `.sdd/_constitution/glossary.md`: the row "Archive-task marker" names C006-REQ-101 and
C006-REQ-102, and no other term changed. `sdd status --json` gives CHG-006 the status `archived` (the table of `sdd status`
lists non-archived changes only). C006-T-008 keeps the status `in-progress` in the archive (C005-REQ-117).
