---
id: C010-T-031
title: "Corpus cases per caller, caller names, and the cases of the new writing rows"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-08
status: todo
depends_on: [C010-T-023]
implements: [C010-REQ-501, C010-REQ-502, C010-NFR-201]
satisfies_ac: [C010-AC-501.1]
verified_by: [C010-TS-506]
components: [C010-COMP-012, C010-COMP-013]
risk_refs: [C010-RISK-001, C010-RISK-003, C010-RISK-008, C010-RISK-009, C010-RISK-010, C010-RISK-011, C010-RISK-012]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-031 — Corpus cases per caller, caller names, and the cases of the new writing rows

## Intent

Prepare the guard work without changing a decision: the corpus learns the field `callers` (C010-IF-011 §4; `10-strategy.md` §1), each caller passes its name, and the six writing rows get the cases that wait since C010-T-003.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `tests/guards/fixture.ts`, `corpus-format.test.ts`, `bash-corpus.test.ts` | the field with its check; a case is decided once per caller it names, with the options of C010-IF-011 §6 |
| modify | `tests/replay/expect.ts`, `tests/unit/replay/expect.test.ts` | a case whose list does not name the caller of the mechanism is not applicable, after the platform rule |
| modify | `src/hooks/guard-bash.ts` › `BashOptions`, `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts` | the values `copilot-hook` and `mcp-server`; nothing reads them yet |
| modify | `tests/guards/bash-corpus.json`, `tests/guards/writing-commands.test.ts` | 18 cases for the six rows; the pending list is empty |
| add | `tests/fixtures/chg010/bash-corpus-before.json` | the corpus as it stood before this task, for C010-TS-506 |
| modify | the bundle and the four reports under `docs/releases/*/0.0.1/` | closing steps |

## Preconditions

- The freeze of C008-T-023 is done, or P-01 has released the guard tasks (C010-ADR-001 item 1). The report names which.
- C010-T-023 done; CHG-013 archived; no open work of another session on these files.
- The base is `src/hooks/guard-bash.ts` and the corpus as CHG-018 left them (archived: `.sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor/`),
  with the cases of CHG-020 (from `BG-794`). Every case of both keeps its decision and its rule, and the copy of step 1 holds them.

## Step outline (no production code)

1. Copy the corpus, then add the field with its tests. With no case that uses it everything stays green.
2. Let the callers pass their names. The native OpenCode rules take the cases that name `mcp-server`.
3. Add the 18 cases and write the test of C010-TS-506 over the copied corpus; its list of changed cases is empty here.
4. Run the closing steps of a guard commit (plan of CHG-013, "Closing steps of a guard commit", and the check before the OpenCode replay).

## Verification

- `node scripts/test.mjs guards integration/mcp unit/replay cap02/permissions cap03/hook-adapter cap06/release-check cap06/copilot contracts/claude-behaviour`
- the closing steps, with the results named there

## Done when

- [ ] Every case from before has the decision and the rule that it had
- [ ] Each of the six rows has its three cases
- [ ] The replays of the Copilot hook and of the sdd MCP server report 0 differing; `npm run check` exits 0
