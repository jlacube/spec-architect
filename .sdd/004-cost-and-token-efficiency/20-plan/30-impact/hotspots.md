---
id: "C004-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Hotspots

Churn, size and reach of the files that `blast-radius.md` and `regression-set.md` list, with the risk each carries for the plan.
This file continues the numbering at E-184.

## 1. Method and disclosures

- Commit `f211f20`. **ripwire is absent** (exit 127), so `ripwire --hotspots` was not available. Churn is the number of commits that
  touched the file, counted with `git log --oneline -- <file> | wc -l` (the repository has 1,099 commits); size is the number of
  non-empty lines (Grep count mode); fan-in is the number of importing or reaching files from `blast-radius.md`. **Complexity was
  not measured**: no tool for it is on the ladder, so the Complexity column gives size and fan-in. Every entry carries
  `ripwire failed: exit 127`.
- A path is in the first table when the plan touches it and it has at least 10 commits, or at least 10 importing or reaching files,
  or a size budget that its edit consumes, or a line-number pin that its edit can break. All other touched or reached files are
  in the second table.
- **`TR-15` reads the first column of the first table** (header `File`): a task whose Targets cell names one of these paths as a bare
  path needs a risk that references the task or one of its components, else the rule warns. The second table uses another header on
  purpose, so that its rows create no such duty. The risks are written in step 6 (`70-risks.md`).
- The Task column names the realizing component (architecture §2); the planner replaces it by task IDs in step 4. The Risk column
  describes the risk in words; risk IDs are allocated in step 6.
- CHG-003 (`.sdd/003-opencode-release/`) has all three phases `not-started`; no file of this list is claimed by another active change.

## 2. Ranking

Order: churn, then fan-in, then budget or pin. Generated files count (the bundle).

| File | Churn | Complexity | Task | Risk |
|---|---|---|---|---|
| `plugins/architect/scripts/sdd.mjs` | 75 commits (of 1,099), the highest of the files touched | generated bundle of 14,421 non-empty lines, not edited by hand; fan-in: `runBundled` in the tests, the hooks, `bench/*.mjs`, the Copilot copy, `architect-sdd` | C004-COMP-001, C004-COMP-002, C004-COMP-003, C004-COMP-004, C004-COMP-005, C004-COMP-006, C004-COMP-007 | **High.** Every code component reaches the hooks, the benches and the Copilot copy only through a rebuilt bundle; a source commit without the rebuild leaves the bundled tests on old code; `npm run check` rebuilds with source maps and restores the shipped bundle, which can leave a dirty tree (C004-DOD-013) |
| `src/cli/commands.ts` | 27 commits | 574 non-empty lines; fan-in `run.ts` and 3 tests, but its `COMMANDS` table is read by every `sdd` call | C004-COMP-001, C004-COMP-002 | **Medium to high.** One table takes six rows and three options and the gate handlers (`gateApprove` :144, `changeRevise` :174, `gateRecord` :193, `idNext` :434) change; the file is the most edited source file after the bundle |
| `tests/integration/cap06/cap-exceptions.test.ts` | 20 commits | 437 non-empty lines; one literal of 97 rows compared by `deepEqual`, a total, two explicit lists | C004-COMP-017 | Medium. Two new rows change the literal, the total and both lists together, in list order; the test reads each row's case file, so the case file exists before the test runs |
| `tests/integration/cli/frontend.test.ts` | 20 commits | 184 non-empty lines; compares two mirrors against the CHG-001 and CHG-002 contracts and runs every `COMMANDS` row | C004-COMP-001 | Medium. Three tests fail until the CHG-004 contract files are listed and every new row has `sampleArgs`; the lint of a copy of this repository's `.sdd/` (:172) runs on the same file |
| `evals/harness/caps.mjs` | 19 commits | 269 non-empty lines; a frozen list of 97 rows; `capCheck()` decides the session cap | C004-COMP-017 | Medium, with a spend effect: a wrong key or cap in a new row changes what a paid critic run may cost (C004-NFR-104); the two rows must equal the row of C004-IF-007 §1 |
| `tests/integration/cap01/constructs.test.ts` | 12 commits | 402 non-empty lines; line-numbered pins on the conductor (49, 64, 69) and auditor (13) | C004-COMP-010, C004-COMP-014 | Medium. A line added above a pinned line fails the test and the unmapped-construct test that lists the lines (:336-337) |
| `tests/integration/cap01/wiring.test.ts` | 9 commits | 548 non-empty lines; line-numbered pins on three CLI anchors, the interview wiring heading, the file-inspection anchor, the gate-protocol line 99 and a 26-line critic | C004-COMP-010, C004-COMP-011, C004-COMP-012, C004-COMP-013, C004-COMP-014 | **High by coupling.** Six texts the change edits have a number in this file; the number and the target-table anchor (`targets/*.json`) must move together with a text edit |
| `plugins/architect/targets/copilot.json`, `plugins/architect/targets/opencode.json` | 10 and 9 commits | 300 non-empty lines each (copilot); seven variants anchored on exact source lines or a section | C004-COMP-010, C004-COMP-011, C004-COMP-013, C004-COMP-014 | Medium. An edited anchor line without the matching edit here is `ERR-GEN-002`; the Copilot and OpenCode packages stop generating |
| `plugins/architect/skills/sdd-conventions/SKILL.md` | 9 commits | 122 non-empty lines; about 9,089 characters (E-11); inlined into **all ten** agents; anchors on lines 13 and 16-18 | C004-COMP-013 | **High by multiplier.** Every added character is paid by every dispatch of every agent, against the aim of C004-NFR-103; the anchor lines must not move |
| `plugins/architect/agents/sdd-conductor.md` | 7 commits | 70 non-empty lines; preloads seven skills, 47,867 characters of 64,000 (E-10); lines 19, 49, 64, 69 pinned | C004-COMP-010 | **Medium to high, a size and pin risk.** About 16,100 characters of headroom serve the conductor-side rules of C004-CAP-02, C004-CAP-03 and C004-CAP-05 in six skills; Copilot and OpenCode inline them (`TGT-SIZE-001`) |
| `plugins/architect/skills/interview-protocol/SKILL.md` | 7 commits | 118 non-empty lines; about 8,134 characters; wiring heading at line 136 pinned; two sentences pinned by `chg006` | C004-COMP-010 | Medium. The rule `ask the round's questions together after its last hand-back` goes above line 136, so the pin moves with it |
| `plugins/architect/skills/gate-protocol/SKILL.md` | 3 commits | 88 non-empty lines; about 8,114 characters; wiring section at line 99 pinned in an error text | C004-COMP-011 | Medium. The correction path, the one-gate rule and the open findings add the most text of any single skill; the wiring section and its host variants stay as they are |
| `plugins/architect/skills/planning/SKILL.md` | 4 commits | 204 non-empty lines; 14,841 characters (E-10); read by 17 test files of `chg007`; size capped at 24,000 by a test | C004-COMP-013 | Medium. One sentence at line 188; the seventeen readers are the check |
| `plugins/architect/agents/sdd-critic.md` | 1 commit | 24 non-empty lines, 26 lines in all, pinned by a count | C004-COMP-012 | Medium. The re-review rule is one line (:22); a second line moves `CRITIC_LINE` and the tests that plant line 26 |
| `plugins/architect/agents/sdd-auditor.md` | 2 commits | 22 non-empty lines; line 13 pinned; two paid evals and one routing eval read its commands | C004-COMP-014 | Medium. The body is replaced by one command; line 13 and the `cli-auditor` anchor stay |
| `src/gate/gate.ts` | 7 commits | 185 non-empty lines; one production caller of each function; 17 test files approve through the fixture | C004-COMP-002 | **High by concentration.** Five of the requirements of C004-COMP-002 land in this file: the usage entry, the Usage cell, the Revise kind, the summary lines and the correction check; every approval and every Revise row passes through it |
| `src/io/paths.ts` | 8 commits | 309 non-empty lines; 19 production importers, 5 tests | C004-COMP-009 | Low to medium. Additive; the platform code of the transcript folder lives here and nowhere else (C004-CON-07) |
| `tests/integration/cap08/gate-fixture.ts` | 2 commits | 35 lines; fan-in 17 files | C004-COMP-002 | Low if it stays unedited; a constitution or transcript fixture for usage reading is better added beside it than inside it |
| `docs/nfr-results.md` | 12 commits | rows per NFR; `C001-NFR-106` at :28, :52, :360 | C004-COMP-016 | Low. Four rows added with the result `pending`; the citations that name the old NFR change (C004-DOD-009) |
| `scripts/measure/session-usage.mjs` | 0 commits (untracked) | 652 non-empty lines; Node built-ins only; the method of the usage engine (E-109 to E-112) | C004-COMP-006 | **High until committed.** It is not in git; the engine follows it, the one-time extraction needs transcripts that Claude Code deletes after `cleanupPeriodDays` (R-001), and `docs/chg004-usage/` is untracked too |

### Other touched or reached files

| Touched file | Churn | Size and reach | Task | Remark |
|---|---|---|---|---|
| `src/cli/run.ts` | 6 commits | 146 non-empty lines; reads `COMMANDS` at five places | C004-COMP-001 | no edit expected; the help list grows by six rows |
| `src/cli/errors.ts` | 9 commits | 78 non-empty lines; mirrored by `frontend.test.ts` | C004-COMP-001 | five rows added; the mirror test needs the CHG-004 `errors.md` |
| `src/cli/writing-commands.ts` | 1 commit | 22 rows | C004-COMP-001 | four rows added; no code |
| `src/hooks/guard-bash.ts` | 12 commits | reads `WRITING_COMMANDS` at :175, :186-187 | C004-COMP-001 | not edited (C004-IF-006); listed for its churn and its reach to the three guards |
| `src/workspace/ledger.ts` | 1 commit | 146 non-empty lines; one production caller | C004-COMP-004 | `--count` in one read-modify-write; no lock |
| `src/gate/revise.ts` | 1 commit | 34 non-empty lines; one importer; no direct test | C004-COMP-003 | generalised into the change-set engine; the only tests are through `gate show` (E-138) |
| `src/workspace/layout.ts` | 1 commit | `ROOT_FILES` at :2 | C004-COMP-006 | one name added |
| `src/workspace/change-md.ts` | 2 commits | `appendGateLog` :107, two callers | C004-COMP-002 | columns unchanged |
| `plugins/architect/skills/phase-spec/SKILL.md`, `phase-plan/SKILL.md`, `phase-ideation/SKILL.md` | 2, 2 and 3 commits | 90, 46 and 170 non-empty lines | C004-COMP-010 | edits inside Step 6 or 7 and Step 8; the eight headings stay (C004-CON-03) |
| `plugins/architect/skills/critique-rubrics/SKILL.md` | 4 commits | 168 non-empty lines; critic only | C004-COMP-012 | the section at :186 only |
| `plugins/architect/commands/revise.md` | 1 commit | 18 non-empty lines | C004-COMP-011 | the correction path text; `PLG-DUP-001` and the size check apply |
| `plugins/architect/agents/sdd-spec-writer.md`, `sdd-planner.md`, `sdd-architect.md`, `sdd-test-designer.md` | 2, 2, 1 and 1 commits | 31, 27, 24 and 23 non-empty lines | C004-COMP-013 | the ID and lint rules at lines 20 to 29, below the pinned line 19 |
| `plugins/architect/skills/diagramming/SKILL.md`, `ears-requirements`, `acceptance-scenarios`, `architecture-decisions`, `dod-catalogue`, `options-analysis` | not counted | 78, 59, 31, 41, 28 and 62 non-empty lines | C004-COMP-013 | one sentence each on one ID per call (E-153); no text test reads them |
| `plugins/architect/templates/constitution/constitution.md`, `plugins/architect/commands/init.md` | 2 and not counted | one section added; init lists the sections at :32-33 | C004-COMP-015 | the tarball staging copies the template |
| `README.md`, `plugins/architect/README.md`, `CHANGELOG.md`, `docs/dogfood.md` | 2, 8, 2 and 5 commits | 52 non-empty lines for the root README | C004-COMP-016 | the plugin README holds the auditor row (:155) and the workspace layout (:162) |
| `tests/guards/bash-corpus.json` | 6 commits | 4,105 non-empty lines | C004-COMP-001 | twelve cases added; replayed per host by `npm run replay` |
| `tests/guards/writing-commands.test.ts` | 5 commits | 129 non-empty lines | C004-COMP-001 | reads the CHG-002 table only; extended to the CHG-004 table |
| `tests/integration/gate/record.test.ts` | 1 commit | 37 lines | C004-COMP-002 | one expected text (:17) |
| `evals/cap07/TS-714.eval.mjs`, `TS-715.eval.mjs`, `critic.mjs` | 1, 2 and 1 commits | 60, 43 and 74 non-empty lines | C004-COMP-012, C004-COMP-014, C004-COMP-017 | `TS-715` rewritten for one command; `TS-714` brief with a pack; the pair case file beside them |
| `tests/integration/cap01/TS-114.test.ts`, `tests/unit/workspace/ledger.test.ts` | not counted | single-ID cases | C004-COMP-004 | stay; batch cases added |

## 3. Risk reading

1. **The bundle and the working tree.** `plugins/architect/scripts/sdd.mjs` has the highest churn of any file here, and the checks
   rebuild it: a CHG-004 source commit is incomplete until the bundle in the same commit equals the build (C004-DOD-013). The Copilot
   package copies the bundle bytes, so a stale bundle gives a stale package as well.
2. **Six texts share their line numbers with tests and two target tables.** `wiring.test.ts` and `constructs.test.ts` hold numbers for
   the conductor, the auditor, the critic, `sdd-conventions`, `interview-protocol` and `gate-protocol`; both `targets/*.json`
   hold the exact anchor text. A text task that adds a line above a pin carries the test edit and the anchor edit in the same commit, or
   it keeps the line count. This is the largest source of avoidable red tests in the plan.
3. **The conductor and `sdd-conventions` carry the size cost.** The conductor's six inlined skills hold 16,100 characters of headroom
   (E-10); `sdd-conventions` is inlined ten times, so its growth is the most expensive per character, which works against C004-NFR-103.
   Rules that only the conductor needs go into the conductor's own skills; rules that every author needs go into the author agents' bodies
   or one sentence of `sdd-conventions`.
4. **The gate engine is one file with five requirements.** `src/gate/gate.ts` realizes the usage entry, the Usage cell, the Revise kind, the
   summary lines and the correction check; the 17 fixture importers and the gate-event tests (`regression-set.md` §4.2) all pass through
   it, and with usage reading off every one of them must stay unchanged.
5. **The usage engine starts from an untracked script.** `scripts/measure/session-usage.mjs` and `docs/chg004-usage/` are not in git; the
   spec's method (E-109 to E-112) cannot be rebuilt from a clone of HEAD, and the one-time extraction of CHG-005 to CHG-007 depends on
   transcripts that Claude Code deletes after `cleanupPeriodDays`.
6. **Hot tests are edited by several tasks.** `frontend.test.ts` (20 commits) is edited for the commands and the errors, `cap-exceptions.test.ts`
   (20 commits) for the two rows, `writing-commands.test.ts` for the table; tasks that touch the same file are sequenced, not parallel.
7. **Hardly any direct test of the change-set code.** `src/gate/revise.ts` has no test of its own (E-138); the generalised impact function
   and the two writers need tests that call them directly, since `gate show` tests assert one line only.

## 4. Evidence

- **E-184** `plugins/architect/scripts/sdd.mjs:1` › `-` — 75 commits of 1,099 in the repository touch the tracked bundle, the most of the files in `blast-radius.md`; 14,421 non-empty lines (Grep count).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-185** `src/cli/commands.ts:1` › `-` — 27 commits and 574 non-empty lines; the handlers `gateApprove` (:144), `changeRevise` (:174), `gateRecord` (:193), `idNext` (:434) and the table (:554-592) are the places the change edits.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-186** `tests/integration/cap06/cap-exceptions.test.ts:1` › `-` — 20 commits and 437 non-empty lines; `tests/integration/cli/frontend.test.ts` 20 commits and 184 non-empty lines.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-187** `evals/harness/caps.mjs:1` › `-` — 19 commits and 269 non-empty lines; `tests/guards/writing-commands.test.ts` 5 commits and 129 non-empty lines.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-188** `tests/integration/cap01/constructs.test.ts:1` › `-` — 12 commits and 402 non-empty lines; `tests/integration/cap01/wiring.test.ts` 9 commits and 548 non-empty lines.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-189** `plugins/architect/targets/copilot.json:1` › `-` — 10 commits and 300 non-empty lines; `opencode.json` 9 commits; the variants sit at lines 105-274 of both.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-190** `plugins/architect/skills/sdd-conventions/SKILL.md:1` › `-` — 9 commits and 122 non-empty lines; inlined by ten agents (`tests/integration/cap01/wiring.test.ts:438`).
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-191** `plugins/architect/agents/sdd-conductor.md:1` › `-` — 7 commits and 70 non-empty lines; `interview-protocol` 7 commits and 118 lines; `gate-protocol` 3 commits and 88 lines; `phase-ideation` 3 commits and 170 lines; `phase-spec` 2 commits and 90 lines; `phase-plan` 2 commits and 46 lines.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-192** `plugins/architect/skills/planning/SKILL.md:1` › `-` — 4 commits and 204 non-empty lines; `critique-rubrics` 4 commits and 168 lines; `sdd-critic.md` 1 commit and 24 lines; `sdd-auditor.md` 2 commits and 22 lines; `commands/revise.md` 1 commit and 18 lines.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-193** `src/gate/gate.ts:1` › `-` — 7 commits and 185 non-empty lines; `src/cli/run.ts` 6 commits and 146 lines; `src/cli/errors.ts` 9 commits and 78 lines; `src/io/paths.ts` 8 commits and 309 lines; `src/hooks/guard-bash.ts` 12 commits; `src/workspace/ledger.ts` 1 commit and 146 lines; `src/gate/revise.ts` 1 commit and 34 lines; `src/workspace/layout.ts` 1 commit; `src/workspace/change-md.ts` 2 commits; `src/cli/writing-commands.ts` 1 commit.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-194** `docs/nfr-results.md:28` › `-` — 12 commits; `docs/dogfood.md` 5 commits; `README.md` 2, `plugins/architect/README.md` 8 and `CHANGELOG.md` 2 commits; `plugins/architect/templates/constitution/constitution.md` 2 commits.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-195** `scripts/measure/session-usage.mjs:1` › `-` — 652 non-empty lines; `git ls-files scripts/measure docs/chg004-usage` prints nothing, and `git status` at the start of this step lists both folders as untracked; the file is the reference of C004-COMP-006.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-196** `tests/integration/cap08/gate-fixture.ts:20` › `approvedChange` — 2 commits and 35 lines; 17 files import it (grep of `gate-fixture`): `chg005/C005-TS-168`, `cli/exec-lookup`, `gate/record` and fourteen under `cap07` and `cap08`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-197** `tests/guards/bash-corpus.json:1` › `-` — 6 commits and 4,105 non-empty lines; `evals/cap07/TS-714.eval.mjs` 1 commit and 60 lines, `TS-715.eval.mjs` 2 commits and 43 lines, `critic.mjs` 1 commit and 74 lines; `tests/integration/gate/record.test.ts` 1 commit.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-198** `.sdd/003-opencode-release/change.md:7` › `-` — CHG-003 is `active` with phase `00-ideation` and all three phases `not-started`; its folder names none of `caps.mjs`, `CAP_EXCEPTIONS`, `sdd-conductor.md`, `writing-commands` or `frontend.test`.
  - layer: grep · confidence: high
  - commit: f211f20 · pattern: none
  - disclosures: ripwire failed: exit 127
