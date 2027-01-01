---
id: "C024-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-024"
phase: 20-plan
status: draft
---
# CHG-024 — Regression set

Commit `a0a19336`. ripwire is not installed, so no test-gate verb ran: the set comes from imports, command arguments and pinned texts (grep,
Serena, Read), not from execution. No command below has been run. Evidence E-57 to E-64; see also `blast-radius.md`.

## 1. Tests that fail by design and have to follow

| Test file | Pin today | What follows | Evidence |
|---|---|---|---|
| `tests/integration/chg004/conductor-texts.ts:35` (used by `C004-TS-220.test.ts`) | `CHECK_RULE`: `sdd check <NNN>` closed by a backtick | add `--report` to the string | E-57 |
| `tests/integration/chg004/correction-texts.ts:26` (used by `C004-TS-310.test.ts`) | `CHECK_FIRST`, the same call | the same | E-57 |
| `tests/integration/chg004/C004-TS-223.test.ts:14` | regex with the backtick directly after `<NNN>` | add `--report` to the regex | E-57 |

No other test was found that quotes a changed call, usage line, option list or count. The generated packages follow the source texts; no
recorded text of the seven files was found.

## 2. Pins that should stay green

| Pin | Why it holds | Evidence |
|---|---|---|
| command table and help, `integration/cli/frontend.test.ts` | no new command or error code; the `lint` usage regex has no end anchor | E-58 |
| list of writing commands, `guards/writing-commands.test.ts` | compares name, condition and guard only, so a treatment property passes | E-59 |
| the same list in `cap02/permissions.test.ts` and `chg020/C020-TS-113.test.ts` | read names; no row is added | E-59 |
| text lines, `cap01/wiring.test.ts`, `cap01/constructs.test.ts` | pinned lines are not edited and no line is added above them | E-60 |
| exit codes, `cap07/TS-704.test.ts` | without `--report` the codes stay | E-61 |

- **Becomes vacuous:** `cap01/lite-architecture.test.ts:111-112` asserts no `TR-12` in a fresh plan before the phase starts. It stays green
  because untouched files are now left out; the started case (`:113-119`) is still judged (E-62).
- **Depends on the live workspace:** `cli/frontend.test.ts:208-233` lints a copy of this repository's `.sdd/` after `status --write` (E-58).
- **Timing:** `cap07/TS-705.test.ts:11` holds the quick lint to a median of 800 ms; the template comparison runs inside it. CHG-022 changes
  this test (E-63).

## 3. Commands per component

A filter is a substring of the test file path; several filters are OR-ed. `npm test` builds first. New tests of this change need their own
filter (for example `integration/chg024`, if the planner names the folder so).

| Component | Command |
|---|---|
| C024-COMP-001 | `npm test -- unit/workspace/templates integration/cap01/TS-12 integration/cli/template integration/chg005/C005-TS-11 integration/npm-build/npm-staging` |
| C024-COMP-002 | `npm test -- unit/lint unit/evals/lint-fixtures integration/cap07 integration/cap01/TS-124 integration/cap01/lite-architecture integration/cap06 integration/chg005/C005-TS-146 integration/chg005/C005-TS-175 integration/chg007/C007-TS-141 integration/mcp/quick-lint integration/cap11/hooks-feedback integration/cli/frontend` |
| C024-COMP-003 | `npm test -- integration/trace integration/cap01/TS-117 integration/cap07/TS-70 integration/cap08/TS-812 integration/chg004/check-command integration/cap09/TS-913 determinism` |
| C024-COMP-004 | `npm test -- unit/hooks/session-start-output integration/cap01/TS-10 integration/cap01/TS-13 integration/cap01/TS-129 integration/cap09/TS-906 integration/cap11/hooks-feedback determinism` |
| C024-COMP-005 | `npm test -- integration/cli guards/ integration/cap02/permissions integration/cap08/TS-814 integration/cap09 integration/chg004/check-command integration/chg005/C005-TS-149 integration/chg005/C005-TS-150 integration/chg020 integration/chg021 integration/faults integration/gate` |
| C024-COMP-006 | `npm test -- integration/gate integration/cap08 integration/chg021 unit/gate integration/chg005/C005-TS-146 integration/chg018/C018-TS-13` |
| C024-COMP-007 | `npm test -- integration/chg004 integration/chg005 integration/chg007 integration/cap01/wiring integration/cap01/constructs integration/cap02 integration/cap03/package integration/cap06/structure-checks` |

Size budgets of skills and agents and the generation of all targets are check steps as well as tests; the full check of the change covers
them (E-64).

## Evidence

- **E-57** `tests/integration/chg004/C004-TS-223.test.ts:14` › `-` — the three pins; `holdsRule` users of `CHECK_RULE` and `CHECK_FIRST` are `C004-TS-220.test.ts:19` and `C004-TS-310.test.ts:12`.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent; not executed
- **E-58** `tests/integration/cli/frontend.test.ts:173` › `-` — usage regex; command list at :71-81, synopsis options at :83-106, repository copy at :208-233.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-59** `tests/guards/writing-commands.test.ts:65` › `key()` — name, condition and guard; other users `cap02/permissions.test.ts:140` and `chg020/C020-TS-113.test.ts:42`.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-60** `tests/integration/cap01/wiring.test.ts:202` › `-` — line 13 of `sdd-conventions` and `sdd-auditor`, line 16 and `gate-protocol` line 145; `constructs.test.ts:182-210`.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
- **E-61** `tests/integration/cap07/TS-704.test.ts:45` › `-` — expects `ERR-CLI-003` for an unknown flag of `lint`.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
- **E-62** `tests/integration/cap01/lite-architecture.test.ts:111-119` › `-` — not-started and started case.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-63** `tests/integration/cap07/TS-705.test.ts:35` › `times` — median of the quick lint at most 800 ms on `fx-large`.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-64** `scripts/check/size.mjs:1` › `-` — per-skill and per-agent size budgets; also `cap02/skills-portability.test.ts:16`. The margin left was not measured.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
