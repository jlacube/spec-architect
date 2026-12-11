---
id: C010-T-033
title: "Bash guard: git forms, version probes, and refusals that name their cause"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-08
status: todo
depends_on: [C010-T-032]
implements: [C010-REQ-501, C010-REQ-505, C010-NFR-201]
satisfies_ac: [C010-AC-501.1, C010-AC-505.1]
verified_by: [C010-TS-501, C010-TS-502, C010-TS-503, C010-TS-504, C010-TS-505, C010-TS-506, C010-TS-517, C010-TS-518]
components: [C010-COMP-012, C010-COMP-014]
risk_refs: [C010-RISK-001, C010-RISK-003, C010-RISK-008, C010-RISK-011, C010-RISK-012]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-033 — Bash guard: git forms, version probes, and refusals that name their cause

## Intent

Admit the rows of C010-REQ-501 by caller and make each refusal name the word that no allowed form admits, or what is missing (C010-IF-011 §1, §5).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/hooks/guard-bash.ts` | shapes 2 and 3 of git; the lift for `git grep -o` in the function that compares a word; both probe lists; the reasons of §5 but that for free text; the `Allowed:` part by caller |
| modify | `scripts/generate/emit/opencode-permissions.ts`, `plugins/architect/targets/opencode.json` | exact patterns of C010-IF-011 §7; gap rows |
| modify | `tests/guards/bash-corpus.json`, `tests/guards/open-rows.ts`, `shell-forms.test.ts`, `shell-reasons.test.ts` | new cases; `BG-487` is allowed; the rows of CHG-013 that change, each with its requirement |
| modify | `tests/integration/cli/guard-message.test.ts`, `cap02/permissions.test.ts`, `cap03/hook-adapter.test.ts` | the text for a caller that is not given; probes and the list of git cases; the rows of `C013-TS-120` |
| modify | the bundle and the four reports | closing steps |
| add | `tests/integration/chg010/` | the scenarios above, the conductor's `gh` rows apart |

## Preconditions

- C010-T-032 done; the toolchain result of C010-T-002 is known. When P-01 widened the row of the hook callers by a revision, its probes go into `VERSION_PROBES`.

## Step outline (no production code)

1. Write the corpus cases, two where the result differs by caller, and the tests. Run them and name the failing rows in the commit message.
2. Build the shapes and the lists, then the reasons. `if (entry) {` and `const dialect = dialectOf(tool);` stay once each.
3. Change the generator and the table together.
4. Extend the record of C010-TS-506: each changed result with its row, each changed reason with its requirement.
5. Hold each new refused `git` case against the check before the OpenCode replay, then run the closing steps.

## Verification

- `node scripts/test.mjs chg010 guards integration/mcp cli/guard-message cap02/permissions cap03/hook-adapter contracts/claude-behaviour unit/replay cap06/release-check`
- `npm run replay -- suite`
- the closing steps, with the results named there

## Done when

- [ ] The scenarios above pass
- [ ] Every row of C010-REQ-501 has an allowed case and a refused neighbour per caller
- [ ] No message offers a command that its caller does not get
