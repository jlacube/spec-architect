---
id: "C022-PLAN-IMPACT-REGRESSIONSET"
artifact: plan/impact
change: "CHG-022"
phase: 20-plan
status: draft
---
# CHG-022 — Regression set

Commit `e3fbb282`. ripwire is not installed, so no test-gate verb ran: the set comes from imports, script names and pinned texts (grep and
Read), not from execution. No command below has been run. Evidence E-48 to E-52; see also `blast-radius.md`.

## 1. Commands per part

A filter is a substring of the test file path (`scripts/test.mjs:38-40`). `npm test` runs `build.mjs` first, which writes both shipped bundles.

| Part | Command | Protects | Component |
|---|---|---|---|
| Runner | `npm test -- unit/check/test-runner integration/contracts/claude-behaviour unit/replay/expect security/no-network` | batches, totals, filters, preload, runner in a copy | C022-COMP-002, C022-COMP-003 |
| Project check | `npm test -- integration/cap11/TS-1118 integration/cap11/TS-1120 integration/cap06/structure-checks unit/check/coverage` | `--steps`, header line, workflow command, broken-plugin runs | C022-COMP-001 |
| Coverage | `npm test -- unit/check/coverage unit/check/encoding unit/check/test-runner` | threshold, skip on Node 20, path mapping | C022-COMP-002 |
| Unsteady tests | `npm test -- integration/mcp/shell integration/cap07/TS-705` | the two tests themselves | C022-COMP-005 |
| MCP command tool | `npm test -- integration/mcp chg018 unit/replay/adapters` | `run_command`, limits, process ends | C022-COMP-007 |
| README and package texts | `npm test -- integration/chg004/C004-TS-105 integration/chg004/C004-TS-144 integration/chg004/C004-TS-146 integration/cap11/TS-1116 integration/cap11/TS-1101 integration/cli/version smoke` | README headings and pinned sections, root version | C022-COMP-006 |

- **E-48** `scripts/test.mjs:223-226` › `TIMING` — `TS-705.test.ts` runs alone after the other files; `unit/check/test-runner.test.ts:16` names the same file as `SERIAL`, so a change of the scheduling reaches both.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-49** `tests/integration/cap07/TS-705.test.ts:34-35` › `times` — the five times are sorted before they are asserted (median at most 800 ms) and printed only on failure; the order of the runs is lost today.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-50** `tests/integration/mcp/shell.test.ts:696` › `output caps and timeout` — the timeout tests are this one and `C002-TS-687` (`:783-810`, asserts one start of `taskkill.exe` from System32). A change of `killTree()` must keep the second.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-51** `tests/integration/mcp/client.ts:176` › `serverWorkspace` — its clean-up removes the folder without a retry; every test that uses a server workspace shares it.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent

## 2. Where the filters are not enough

- **E-52** `tests/integration/cli/helpers.ts:12` › `CLI` — a change of how the bundles are found (override) reaches the groups of `blast-radius.md` section 4, which is most of the suite. The guard is then the full `npm test`, not a filter.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- A coverage run in a copy is guarded by no existing test: none asserts that tracked files and shipped bundles stay unchanged. The new scenarios of `C022-AC-107.1` are the first.
- The runner fixtures copy a fixed file list (E-26); a red runner test after adding a module may mean only that the list is short.
- Files in `fixtures` folders are never collected by `test.mjs`; `tests/unit/lint/fixtures.test.ts` also runs as its own check step.
