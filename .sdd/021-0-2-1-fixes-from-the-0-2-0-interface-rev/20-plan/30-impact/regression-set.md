---
id: "C021-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Regression set

Commit `d213217e`. ripwire is not installed, so no test-gate verb ran: the set is found by grep and Read over imports, command names, test IDs
and pinned texts, not by execution. Every entry carries the disclosure "ripwire absent". Evidence E-97 to E-113.

## 1. Tests that fail without an edit

| Test or file | Why it goes red | Edit | Component | Evidence |
|---|---|---|---|---|
| `tests/integration/cli/frontend.test.ts`, catalogue test | WARN-CLI-007 is in the code catalogue and in no `errors.md` of its list | add `specFile("021", ...errors.md)` to `ERRORS_MD`, in the task that adds the code; the Condition cell equals the catalogue text word for word | C021-COMP-001 | E-97, E-98 |
| `tests/integration/chg004/C004-TS-148.test.ts`, first test | reads the entry of the `plugin.json` version and wants the parts of CHG-004, 006 and 007 | replaced by C021-TS-401, which reads the 0.2.0 entry; its second test (guard) stays | C021-COMP-007 | E-99 |
| `tests/integration/chg005/C005-TS-129.test.ts` | README step 6 names another version than `plugin.json` | `plugins/architect/README.md:114` to 0.2.1, same commit as the bump | C021-COMP-007 | E-100 |
| `tests/integration/cli/version.test.ts`, repository versions | only if `package.json` is not bumped with `plugin.json` | bump both and `package-lock.json` | C021-COMP-007 | E-101 |

`sdd-cli-delta.md` of this change is **not** needed in `SDD_CLI_MD`: the command test compares the set of command names, and this change adds
no command (E-97). Adding the file does no harm, since every row of its table names an existing command.

## 2. Tests that stay green and need a header edit

| Test | Header today | Change to | Component | Evidence |
|---|---|---|---|---|
| `tests/integration/cap08/TS-814.test.ts:1-4` | C020-TS-139, C020-AC-113.1, C020-REQ-113 | C021-TS-114, C021-AC-103.1, C021-REQ-103 (CAP-01 acceptance note) | C021-COMP-002 | E-102 |
| `tests/integration/chg020/C020-TS-129.test.ts:1` | names C020-REQ-113 among others | add or swap to C021-REQ-103; the scenario itself stays (C020-REQ-108) | C021-COMP-002 | E-103 |
| `tests/integration/chg020/C020-TS-137.test.ts:1` | C020-AC-113.1, C020-REQ-113 | C021-AC-103.1, C021-REQ-103; the scenario stays | C021-COMP-002 | E-104 |

Both chg020 tests read their examples from the archived CHG-020 spec, so replacing the living requirement does not reach them.

## 3. Pins that an edit can shift or break

| Test | Pin | Holds if | Component | Evidence |
|---|---|---|---|---|
| `tests/integration/cap01/wiring.test.ts` | `archive.md` splits into 19 pieces; splice at 18, heading expected at line 20 | step 2 stays two lines, no line is added | C021-COMP-006 | E-105 |
| `tests/integration/cap01/constructs.test.ts` | line 15 of `archive.md` is the `AskUserQuestion` line | the same | C021-COMP-006 | E-106 |
| `tests/integration/cap03/package.test.ts` | install notes: every backticked slash command is `/architect:<name>` or `/init`; order of steps | the added `.prompt` sentence has no other backticked slash form | C021-COMP-007 | E-107 |
| `tests/integration/cap06/checklist.test.ts` | install notes keep "model picker" and "footer of each reply names the model" | item 4 of the notes keeps both | C021-COMP-007 | E-108 |

## 4. Tests that read this repository's `.sdd/`

| Test | Reads | Effect | Evidence |
|---|---|---|---|
| `frontend.test.ts`, lint on a copy of the workspace | every change whose current phase is approved | once `20-plan` of CHG-021 is approved, its phase files must lint without error or warning during all of implementation | E-109 |
| `tests/integration/cap01/TS-105.test.ts`, `tests/unit/model/graph.test.ts` | a copy, or the folder list, of `.sdd/` | none expected | E-109 |

No test reads a spec file of CHG-021 today, and no test reads `.sdd/_living/` of this repository: the `_living` paths in tests are temporary
workspaces, and `specFile` resolves `10-spec/` paths only in change folders.

## 5. Run per component (green, no edit expected)

| Test | Reaches | Layer | Task |
|---|---|---|---|
| `frontend.test.ts`, `chg004/revise-kind.test.ts`, `C004-TS-413`, `tests/unit/gate/revise.test.ts`, `tests/guards/writing-commands.test.ts` | phase values, usage errors | grep | C021-COMP-001 |
| `gate/record.test.ts`, `TS-814.test.ts`, `C004-TS-106`, `C005-TS-149`, `C007-TS-150`, `C004-TS-315` to `C004-TS-319`, `C004-TS-332`, `cap09/TC-1131-archive-resume.test.ts`, `tests/unit/usage/history.test.ts`, `reader.test.ts` | revise, Stop, status (E-110, E-111) | grep | C021-COMP-002 |
| `TS-801`, `TS-805`, `C005-TS-146`, `C004-TS-102`, `C004-TS-113`, `C004-TS-128` to `C004-TS-132`, `C007-TS-160`, `chg004/change-fixture.ts` users | `gate show` lines | grep | C021-COMP-002, C021-COMP-004 |
| `estimate-measured.test.ts`, `usage-reading-on.test.ts`, `C004-TS-104`, `C004-TS-154`, `C004-TS-326` to `C004-TS-329`, `tests/unit/usage/estimate.test.ts`, `windows.test.ts` | open window, `Measured`, `Target` (all first pass or active window) | grep | C021-COMP-003 |
| cap09 `TS-914` to `TS-922`, `C005-TS-147`, `C018-TS-134` to `C018-TS-136`, `cap04/TS-411`, `TS-412` | archive; a warning needs a second active change that cites the same ID (fixtures not checked one by one) | grep | C021-COMP-004 |
| `chg004/pack-command.test.ts`, `C004-TS-405` to `C004-TS-421`, `faults.test.ts` | `pack` | grep | C021-COMP-005 |
| `cap06/structure-checks.test.ts` (appends a line to `archive.md`), the target package tests of cap01 to cap03 | plugin texts in the packages | grep | C021-COMP-006 |
| `cli/version.test.ts`, `chg005/C005-TS-129`, `npm-build/npm-staging.test.ts`, `cap11/TS-1101.test.ts` | version, bundle | grep | C021-COMP-007 |
| `tests/unit/check/test-runner.test.ts`, and one full `npm run check` with its coverage step | the test runner `scripts/test.mjs` (critic CR-1, Q-testrunner-01) | read | none: test tooling |

Eval files that name the touched behaviour and are not part of `npm test` (paid): `evals/cap08/TS-817.eval.mjs` (Stop at G1),
`evals/chg004/C004-TS-136.eval.mjs`, `evals/targets/generator/TS-132.eval.mjs`. No test calls `writePack`, `planArchive` or `checkOptions`
directly, so C021-TS-306 is a new unit test.

## 6. Living files that name replaced IDs (no test reads them)

`.sdd/_constitution/glossary.md:274` and `.sdd/_living/CAP-conductor.md:1113` name C020-REQ-113 (E-112, E-113). The requirement itself stands
in `.sdd/_living/CAP-gates.md:342-427`; C004-REQ-122 and `C004-TS-148` stand in `.sdd/_living/CAP-cost-and-token-efficiency.md:906-926`. The
archive merges the two capability files; the glossary row and the sentence of `CAP-conductor.md` are prose that a task or the archive task has
to edit.

## 7. Evidence

- **E-97** `tests/integration/cli/frontend.test.ts:19-22` › `ERRORS_MD` — the catalogue files are those of CHG-001, 002, 004 and 020; `SDD_CLI_MD` lists the matching command tables, and the command test (:70-80) compares a set of names.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-98** `tests/integration/cli/frontend.test.ts:37-56` › `CATALOGUE` — compares code, condition, message and fix of every row that starts with an unquoted `ERR-CLI` or `WARN-CLI` code, and wants exit code 0 for a WARN.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-99** `tests/integration/chg004/C004-TS-148.test.ts:21-28` › `entryOf` — takes the CHANGELOG entry of the current `plugin.json` version and requires the level-3 parts of the three changes.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-100** `tests/integration/chg005/plugin-text.ts:34-42` › `readmeVersionProblem()` — compares the version of the README hand-off step with `plugin.json`.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-101** `tests/integration/cli/version.test.ts:83` › `-` — "PLG-VER-001: the repository's own versions agree".
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-102** `tests/integration/cap08/TS-814.test.ts:1-4` › `-` — header comment with the scenario, criterion and requirement IDs.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-103** `tests/integration/chg020/C020-TS-129.test.ts:1` › `-` — header names C020-REQ-113; its examples come from `chg020/rows.ts:14`, which reads the CHG-020 spec.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-104** `tests/integration/chg020/C020-TS-137.test.ts:1` › `-` — header names C020-AC-113.1 and C020-REQ-113.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-105** `tests/integration/cap01/wiring.test.ts:283-301` › `-` — asserts 19 pieces for `archive.md`, splices at index 18 and expects the heading at line 20.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-106** `tests/integration/cap01/constructs.test.ts:280-281` › `-` — rows `commands/archive.md` line 15 for both targets; :340 expects the generator error at line 15.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-107** `tests/integration/cap03/package.test.ts:313-339` › `-` — slash-command form and the order of the install steps.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-108** `tests/integration/cap06/checklist.test.ts:426-428` › `-` — two anchors in the Copilot install notes.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-109** `tests/integration/cli/frontend.test.ts:207-216` › `-` — copies `.sdd/` of the repository and lints every change whose current phase is approved; `cap01/TS-105.test.ts:38-50` and `tests/unit/model/graph.test.ts:96-101` read the real folder too.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-110** `tests/integration/gate/record.test.ts:23-36` › `-` — a Stop by `gate record 004 10-spec` asserts status, reason and the refused approval, not the gate cell, so the current-phase rule does not reach it.
  - layer: grep · confidence: high · commit: d213217e · disclosures: ripwire absent
- **E-111** `tests/integration/chg004/C004-TS-106.test.ts:7-11` › `ROWS` — `change stop` in state `plan-in-review` expects an entry of `20-plan`, which is the current phase.
  - layer: grep · confidence: medium · commit: d213217e · disclosures: ripwire absent
- **E-112** `.sdd/_constitution/glossary.md:274` › `-` — the row "Revision request" names C020-REQ-113.
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
- **E-113** `.sdd/_living/CAP-conductor.md:1113` › `-` — a Domain note says that C020-REQ-113 replaces C004-REQ-310.
  - layer: grep · confidence: high · commit: d213217e · disclosures: none
