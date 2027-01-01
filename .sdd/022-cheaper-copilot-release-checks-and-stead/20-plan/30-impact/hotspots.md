---
id: "C022-PLAN-IMPACT-HOTSPOTS"
artifact: plan/impact
change: "CHG-022"
phase: 20-plan
status: draft
---
# CHG-022 — Hotspots

Commit `e3fbb282`. ripwire is not installed, so no hotspot verb ran: churn is the number of commits of `git log -- <file>`; complexity was not
measured. Evidence E-53 to E-56.

## 1. Ranking

| File | Churn | Complexity | Component | Risk |
|---|---|---|---|---|
| `scripts/test.mjs` | 13 | not measured; 351 lines | C022-COMP-002 | changed by CHG-021 just now; CHG-023 changes it again; runs every test (E-53, E-54) |
| `scripts/check.mjs` | 5 | not measured; 88 lines | C022-COMP-001 | CHG-023 changes it too; output and exit code are pinned by tests (E-54) |
| `tests/integration/mcp/shell.test.ts` | 12 | not measured; over 800 lines | C022-COMP-005 | large shared test file; CHG-023 changes test files that start processes (E-54) |
| `package.json` | 16 | not measured | C022-COMP-001, C022-COMP-004 | another session is bumping the version in it now (E-55) |

## 2. Other touched files

| Touched file | Churn | Component | Note |
|---|---|---|---|
| `tests/integration/mcp/client.ts` | 5 | C022-COMP-005 | helper of all MCP tests; CHG-023 names such helpers |
| `tests/unit/check/test-runner.test.ts` | 2 | C022-COMP-002 | new in CHG-021; `C023-DEC-001` of CHG-023 reworks it |
| `tests/integration/cli/helpers.ts` | 9 | C022-COMP-002 | only with an override; CHG-023 changes how it starts the CLI |
| `tests/integration/cap07/TS-705.test.ts` | 3 | C022-COMP-005 | small |
| `src/mcp/tools/shell.ts` | 4 | C022-COMP-007 | only after a confirmed cause, and P-01 is asked first |
| `README.md` | 6 | C022-COMP-006 | one section |

## 3. Overlap with other changes

- **E-53** `scripts/test.mjs:300-350` › `BATCH_LIMIT` — the batch logic came with CHG-021 (commit `e344b6c4`, task `C021-T-013`), together with `test-runner.test.ts`; no later commit has changed either.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-54** `.sdd/023-fewer-processes-and-temp-folders-on-wind/00-ideation/ideation.md:97-99` › `-` — CHG-023 has `check.mjs`, `test.mjs`, `scripts/check/`, the test helpers and the test files that start processes or make temporary folders in scope. It repairs neither unsteady test and starts building only after CHG-022, on a separate go (`:103`). What CHG-022 adds to the runner is its starting point.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-55** `package.json:11-23` › `scripts` — CHG-021's release task and CHG-022's new entries share the file; CHG-022 has no reason to touch the version line.
  - layer: grep · confidence: high · commit: e3fbb282 · disclosures: ripwire absent
- **E-56** `.sdd/024-command-and-lint-fixes/10-spec/spec.md:816-821` › `C024-TS-142` — CHG-024 changes `src` (CLI, gate, lint, hook) and texts, and its specification names no change of `check.mjs` or `test.mjs`. It rebuilds the shipped `sdd.mjs` and adds a test over `scripts` of `package.json`, `scripts/` and the workflows.
  - layer: grep · confidence: medium · commit: e3fbb282 · disclosures: ripwire absent
