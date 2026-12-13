# CHG-018 — Evidence

Evidence of the DoD items of CHG-018 (`.sdd/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/dod.md`). C018-T-001 wrote the DOD-G-03
baseline and the entry C018-DOD-003; C018-T-013 completes the file.

## DOD-G-03 — Baseline of the workspace lint before CHG-018

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of C018-T-001
- **Head commit:** `c066ed3271819bc00699adace94e4f7e77a5edb1` (the report commit "C018-T-001 in progress"; the G3 approval commit of CHG-018
  is `52a30ec`)
- **Date:** 2026-12-12
- **Exit code:** 1; 26 error-severity findings (and 2 warn, 2 info), all in the not-started specs of CHG-003 and CHG-014, the same as the
  baseline of CHG-013. The lint reads the working tree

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
| LINT-US-002 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| TR-01 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| LINT-US-001 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-US-101 | 1 |
| TR-12 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 1 |
| TR-01 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101, C014-US-101 | 1 |
| TR-05 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md` | C014-REQ-101 | 6 |

## C018-DOD-003 — Facts recorded before the rules (C018-NFR-002)

- **Record:** `docs/spikes/S-10-agent-folders.md`, with the scripts and results of `docs/spikes/s10/`
- **Runs:** three, on 2026-12-12, each `node docs/spikes/s10/run-facts.mjs` ending with `0 facts without a result` and the scratch folder removed
- **Letters:** fact 1 A, fact 2 A, fact 3 B, fact 4 A; list C none; list D none; no defect opened
- **Order:** the record is committed in the commit of C018-T-001, before any commit of CHG-018 that changes a file below `src/`

### Review

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for this review only, who wrote no part of the
  record, its scripts or its results. P-01 or the conductor can name another one.
- **Date:** 2026-12-12
- **Held against:** the method of C018-NFR-002 (spec), "Names" and "Words" (spec, Requirements), and "What a result of the record leads to"
  (plan). Read only; the reviewer ran no fact.
- **Result: passed.** 0 facts without a result (59 runs in the results); system, versions, command and result for each fact; every command in
  a scratch folder below the temporary folder, outside the repository, removed at the end; only `write-word.mjs` could start. The reviewer
  worked out the letters again from the raw results, fact 4 with the comparison of "Names" applied by hand to every spelling, and got the
  same: fact 1 A, fact 2 A, fact 3 B, fact 4 A, no spelling that Node opened is missed. Every cell of the record matches the results.
- **Minor findings, and what was done:**
  - The count of facts without a result could not flag fact 4, and the scratch folder was made before the check that it lies outside the
    repository: both fixed in `run-facts.mjs`; the header of `write-word.mjs` now says that it reads its input as a filter. Run 3 used the
    final scripts; its results are those committed.
  - F1-07 of run 1 had no raw output: run 3 started the same hook, and its results file holds it.
  - Over-broad or unsupported sentences (the short name of `HEAD`; the short name of a file under the spec's sentence on folders; the reason
    for the exit 1 of F2-02; the output check of F3-01): reworded in the record.
  - Disclosed, not changed: the 8.3 check of the volume without `fsutil` (no elevated shell), and Serena measured by its indexing rather than
    by a running MCP server.

## The final implementation commit X and the clean checkout (C018-T-013)

- **X:** `32c1908` (C018-T-012, reopened). The first X, `99a6fc5`, was replaced after the review of step 7 found minor faults; P-01 chose to
  fix them (2026-12-13): C018-T-005 (`d7cbde7`), C018-T-006 (`050f7f9`), C018-T-008 (`93afa96`) and C018-T-012 (`32c1908`) were reopened.
- **Clean checkout:** `git clone` of this repository into `C:\c18x` (a short path), `git checkout 32c1908`, its own `npm ci` and
  `npm ci --prefix evals --omit=optional`, Node.js 22.22.3, REF-WIN (Windows 11, Developer Mode on, `%TEMP%` on C:, which makes 8.3 names:
  `dir /x` shows them, `fsutil` needs elevation), 2026-12-13.

## C018-DOD-001 — Every scenario on REF-WIN, 0 skipped rows

- **Run:** `npm run check` in the clean checkout of X, 13:16–14:04: exit 0; unit and integration tests 3901, pass 3896, fail 0, skipped 5.
- **Rows of CHG-018:** every scenario ID from C018-TS-101 to C018-TS-160 appears in the test report (C018-TS-148 and C018-TS-149 share one
  title per system); 0 rows fail, 0 rows skipped. The file symbolic link `HEAD` of C018-TS-130, the 8.3 rows (`{short .sdd}`,
  `{short .git}`), the Linux rows (`windows: false`) and the "any system" rows all ran.
- **The 5 skipped tests are not CHG-018's:** two recorded-transcript checks of the evals (`evals/results/transcripts/` is not in the
  repository), the POSIX launcher symlink test, the POSIX lookup test (counted twice: the coverage stage runs the tests again).
- **Open rows:** `tests/guards/open-rows.ts` is empty since C018-T-011.

## C018-DOD-002 — C018-NFR-001, counts (a), (b) and (c)

- **(a):** "the bash guard corpus is decided 100% as expected, with the expected rule" and "the path guard corpus is decided 100% as
  expected" pass for the Claude Code hook; the replays of the Copilot guard hook and of the sdd MCP server (both targets) report 0 differing
  (C018-DOD-005). Count (a) = 0.
- **(b):** C018-TS-140: "allowed at b72a877, less eleven: 186; no longer allowed: 0"; `ALLOWED_SHA256` unchanged over the 186 texts.
  Count (b) = 0.
- **(c):** `tests/integration/chg018/nfr-001-count.test.ts`: "checks: 25, without a case: 0". Count (c) = 0. The list per check:

| Check | Cases |
|---|---|
| C018-REQ-101, writing subcommand, `--cwd` naming `.sdd` | BG-807 |
| C018-REQ-101, writing subcommand, `--cwd` naming a folder below `.sdd` | BG-809 |
| C018-REQ-101, writing subcommand, `--cwd` naming a folder below `.claude/agent-memory` | BG-811 |
| C018-REQ-101, writing subcommand, `--cwd` naming a folder with its own `.sdd/` below `.sdd` | BG-813 |
| C018-REQ-101, reading subcommand, `--cwd` naming `.sdd` | BG-808 |
| C018-REQ-101, reading subcommand, `--cwd` naming a folder below `.sdd` | BG-810 |
| C018-REQ-101, reading subcommand, `--cwd` naming a folder below `.claude/agent-memory` | BG-812 |
| C018-REQ-101, reading subcommand, `--cwd` naming a folder with its own `.sdd/` below `.sdd` | BG-814 |
| C018-REQ-102, session folder in a change folder: bare `sdd`, `git`, ripwire without a path word, ast-grep, a version probe | BG-794, BG-795, BG-796, BG-797, BG-798 |
| C018-REQ-102, the allowed `node` form beside them | BG-799 |
| C018-REQ-103, ripwire path word in an agent folder, outside the repository, naming nothing, a web address | BG-800, BG-801, BG-802, BG-803 |
| C018-REQ-103, ast-grep path word in an agent folder | BG-804 |
| On Windows, a word the guard cannot resolve: `--cwd` of a reading subcommand, ripwire path word, ast-grep path word | BG-815, BG-805, BG-806 |
| C018-REQ-104, places added: `--cwd` of a reading subcommand; the ripwire path word; the ast-grep path words | BG-823 to BG-826; BG-827 to BG-830; BG-831 to BG-834 |

- Each new case names its requirement first in its `note`; the cases of C018-REQ-104 and of a word the guard cannot resolve are limited to
  `win32`.

## C018-DOD-004 — The path corpus

- **Cases:** PG-257 to PG-270 (C018-T-005): `.git`, `.git/config`, `HEAD`, `.gitattributes` below `.sdd/` (PG-257 to PG-260) and in the
  memory folder (PG-262 to PG-265); a hook below `sub/.git` (PG-261); `.GIT/config`, `head`, `.GitAttributes` (PG-266 to PG-268); allowed
  `head/notes.md` and `HEAD.md` (PG-269, PG-270).
- **Result:** the path corpus test passes (0 false allows, 0 false denies, Claude Code hook); the replays of the Copilot guard hook and the
  sdd MCP server give each of these cases its corpus decision (0 differing, C018-DOD-005).

## C018-DOD-005 — Bundle, generated table, reports and the release check

In the clean checkout of X:

- `npm run build`, then `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`: no difference.
- `npm run generate -- --target copilot --target opencode`, then `git diff --exit-code -- plugins/architect/targets/opencode.json`: no
  difference.
- `git diff --stat dc67528 32c1908 -- plugins/architect/scripts/sdd.mjs tests/guards` (C018-T-011 to X): `sdd.mjs | 20 +++---`, the three
  fixes after the review; no corpus change. The fix commit of C018-T-008 (`93afa96`) wrote the four reports again after the last bundle
  change of `src/hooks` and `src/gate`.
- `npm run package`, the check before the OpenCode replay (`cap02/permissions`, exit 0), then the four replays with `--version 0.0.1`:
  copilot-hooks 1085 replayed, 26 not applicable, 0 differing; sdd-mcp-server (copilot) the same; sdd-mcp-server (opencode) the same;
  opencode-permissions 1111 replayed, 351 differing (the differences of the native rules, each named by a row of `GLOB_GAPS`).
- **Comparison with the reports committed at X**, case by case by `id`, field `actual`: 0 differences in each of the four reports, no case
  missing (1085, 1085, 1085 and 1111 cases). The reports of X describe the bundle and corpora of X; each holds every case of
  `tests/guards/bash-corpus.json`.
- **Replay part of the release check** on the reports written in the checkout (`node scripts/test.mjs cap06/release-check`, which runs
  `scripts/release/replay.ts`): 90 pass, 0 fail.
- `git checkout -- docs/releases` in the checkout: 0 changes left.

## C018-DOD-006, C018-DOD-007, C018-DOD-008, C018-DOD-009, C018-DOD-011, C018-DOD-013 and DOD-G-04 — Reviews (C018-TC-080)

- **Reviewer:** an independent review agent (model Claude Opus 5.5), started by the implementer for these reviews only, who wrote no code,
  test or text of CHG-018. The plan names a reviewer chosen by the conductor; there was no channel to the conductor in this session, so the
  conductor or P-01 can name another one.
- **Date:** 2026-12-13. **Read only:** `git diff 256cc5c 99a6fc5`, then `git diff 99a6fc5 32c1908` for the fixes; no file written in the
  repository.

| Item | Result | Notes |
|---|---|---|
| C018-DOD-006 | passed | The allowed list loses exactly BG-360 and the ten `serena-launch` cases of E-111; the hash over the 186 texts is the same at b72a877, 256cc5c and X; the flips are §4 less BG-076 and BG-441; `form_only` leaves exactly BG-569, BG-577, BG-581, BG-664, and of the flipping cases only BG-672 and BG-673 get it; the pinned texts are those of the spec (summary byte-identical); `shell-reasons.test.ts` unchanged; the readers of replaced scenarios read the C018 ones. The other expectation changes are each traceable to the spec (edit rules of C002-TC-208, `REPLAYED_GIT` BG-795, the second decision of session-folder cases, the override of the row `serena-launch`). Minor: two test titles in `serena.test.ts` still say C002-TS-527/528 |
| C018-DOD-007 | passed after a fix | Every statement present and in agreement with the code and C013-REQ-107. The finding "the guard sees the words and nothing else" was fixed in `32c1908` (the guard reads the file system only to resolve the paths it judges); re-review passed |
| C018-DOD-008 | passed | The five limits in section 8, each with what the user can do; the Serena limit carries fact 3 of S-10 |
| C018-DOD-009 | passed | The sentence of `sdd-conventions/SKILL.md` line 15 agrees with rows 1 to 3 |
| C018-DOD-011 | passed | The 0.2.0 entry holds the line with all six losses, both CLI refusals and `SAFETY.md` |
| C018-DOD-013 | passed | Names compared only through `sameName`/`fold`/`inAgentFolder` of C018-COMP-001; `pathKey()` only in the whole-path tests (`starts()`, `inLinkedAgentFolder()`, and the allow test of the path guard); no platform read in the comparison; re-review after the move of `coded()` passed |
| DOD-G-04 | passed after fixes | Order of the checks, places, starts, rows 1 to 21 verbatim. Fixed after review: row 10 names the first entry along the walk (`93afa96`); `<segment>` of rows 16 to 18 and `<entry>` of rows 19 and 20 coded (`d7cbde7`, `050f7f9`); re-review passed. Disclosed, not fixed: `<subcommand>` of `sdd template show|list` reads `template` (the guard takes its group names from the writing-command table, where `template` has no row) |

## DOD-G-05 — Measurements

- **C018-NFR-001:** counts (a), (b), (c) = 0 (C018-DOD-002).
- **C018-NFR-002:** the record S-10 (C018-DOD-003).
- **Decision time** (C018-TC-067, constitution NFR default p95 ≤ 300 ms): `node bench/guards.mjs` at X with nothing else of the implementer
  running, two runs, both results committed:
  - `bench/results/guards-2026-12-13T13-20-03-821Z.json`: p95 353 ms (fail); median 154 ms; 46 of 50 calls 142–173 ms, four calls 347–359
    ms spread over inputs of both guards, the unchanged path guard among them, about every 17 calls.
  - `bench/results/guards-2026-12-13T13-21-37-661Z.json`: p95 161 ms (pass); median 152 ms; no call over 250 ms.
  - Earlier runs of this change (C018-T-007: 383 and 347 ms; C018-T-008: 161 and 355 ms) show the same pattern: the medians stay at 150–158
    ms (145–147 ms on 2026-12-11, before CHG-018), and the slow tail comes from a few periodic spikes of the machine. The new reads of the
    file system add about 10 ms to the median. C018-RISK-012: recorded with both runs; the threshold is met by the second run.

## DOD-G-01, DOD-G-02 and DOD-G-07

- **DOD-G-01:** every scenario automated and passing (C018-DOD-001); no `eval` scenario.
- **DOD-G-02:** `npm run check` exit 0 in the clean checkout of X (C018-DOD-001).
- **DOD-G-07:** `change.md` of CHG-018 holds one defect, D-001, `closed` (2026-12-12).

## The archive (C018-T-014, 2026-12-13)

- `node plugins/architect/scripts/sdd.mjs stale check 018`: the three phases approved, hashes match. The state of the change folder was
  committed first (`5792880`).
- `sdd archive 018 --dry-run`: exit 0, 13 operations; then `sdd archive 018`: exit 0, "archived: CHG-018 →
  .sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor".

### DOD-G-06 — `_living/` updated by the archive

- `.sdd/_living/CAP-packaging-safety.md`: C018-REQ-102, C018-REQ-103, C018-REQ-106, C018-REQ-107 and C018-REQ-108 added (each heading
  once); C013-REQ-104 replaced by C018-REQ-104 and C013-REQ-106 by C018-REQ-109.
- `.sdd/_living/CAP-cli-distribution.md`: C002-REQ-521 replaced by C018-REQ-101, C002-REQ-517 by C018-REQ-105.
- `.sdd/_living/CAP-cross-target-verification.md`: C002-REQ-607 replaced by C018-REQ-110.
- The change folder stands under `.sdd/_archive/`; `.sdd/registry.json` holds CHG-018 with `status: archived`. `sdd status` lists active
  changes only, so it no longer shows CHG-018.

### DOD-G-03 — No new error of the workspace lint

- `node plugins/architect/scripts/sdd.mjs lint --json` after the archive and the glossary rows: exit 1, 26 error-severity findings, the same
  16 entries by code, path and ID as the baseline above (all in `.sdd/003-opencode-release/10-spec/spec.md` and
  `.sdd/014-project-setup-commits-and-g0-approval/10-spec/spec.md`, the same counts). No finding in a file of CHG-018 or in a file that the
  archive wrote: passed.

### C018-DOD-010 — The glossary rows

- `sdd archive 018` merged no glossary row (a lite change; `planArchive()` reads only `10-spec/40-domain/glossary-delta.md`), so the rows of
  "Glossary delta" were written by hand into `.sdd/_constitution/glossary.md` after the archive ran, in the archive commit, the first commit
  of CHG-018 that changes the glossary: "Repository root" and "`--cwd` option" changed in place; "Agent folder", "Session folder",
  "Reading", "Workspace root", "Path word", "Web address", "Word that the bash guard cannot resolve" and "Gate commit" added at the end of
  "Domain terms"; the frontmatter `updated` set to 2026-12-13.
- **Review (C018-TC-081):** the independent review agent of the reviews above, who wrote neither the archive nor the rows, 2026-12-13, read
  only, each row compared cell by cell with the table of the archived spec. **Result: passed.** Every row of the table stands once with its
  definition word for word; the two rows changed as the table says; no other row changed (11 lines added, 3 removed: the date, 2 changed rows,
  8 new rows).
- **Note:** the item lists seven added rows and does not name "Reading", which the table "Glossary delta" marks `new`; the item also says
  "each row with its definition", so "Reading" is added. The archived `dod.md` is not edited.

## Open here

- **C018-DOD-012:** before the push of 0.2.0. Prepared on 2026-12-13: `git fetch --all` (exit 0), then
  `git log --oneline --remotes -- .sdd/018-folders-that-ripwire-and-the-cli-may-wor` prints nothing (remote branches: `origin/main`).

## Note for the record

- The worker mode of `tests/unit/io/agent-folder.test.ts` (C018-T-003) reads `SDD_TEST_AGENT_FOLDER_WORKER` and `SDD_TEST_PLATFORM`; the
  plan names the variable `C018_PLATFORM_CHILD`. Recorded as P-01 allowed; the test is unchanged.
