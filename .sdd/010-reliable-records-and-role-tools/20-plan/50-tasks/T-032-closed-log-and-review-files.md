---
id: C010-T-032
title: "Path guard: state log closed, review files open to the critic only"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-08
status: todo
depends_on: [C010-T-031]
implements: [C010-REQ-507, C010-NFR-201]
satisfies_ac: [C010-AC-507.1]
verified_by: [C010-TS-523, C010-TS-524, C010-TS-525]
components: [C010-COMP-012, C010-COMP-013, C010-COMP-014]
risk_refs: [C010-RISK-001, C010-RISK-008, C010-RISK-011, C010-RISK-012, C010-RISK-016]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-032 — Path guard: state log closed, review files open to the critic only

## Intent

Build the two rules of C010-IF-011 §3 for every caller of the path guard, with the rules of §7 for OpenCode and the gaps that a glob leaves.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/hooks/guard-path.ts` › `decidePath()`, `PathOptions` | both rules after the folder rule, on all readings of the path; an option that says the agent is not known |
| modify | `src/hooks/copilot.ts`, `src/mcp/tools/files.ts` | the agent of a subagent; "not known" from the server |
| modify | `scripts/generate/emit/opencode-permissions.ts` › `editRules()`, `GLOB_GAPS`; `plugins/architect/targets/opencode.json` | three rules after `.sdd/*`; two gap rows |
| modify | `tests/guards/path-corpus.json`, `tests/integration/cap02/permissions.test.ts`, the bundle and the reports | new cases; new rules |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-031 done.

## Step outline (no production code)

1. Write the cases: another letter case, a short name, `..`, a link, a missing file, an archived change, and names that only look alike.
2. Run them: the new refusals fail. Build the rules with the readings that the folder rule computes already.
3. Change the generator and the table together (ERR-GEN-004).
4. Run the closing steps of a guard commit.

## Verification

- `node scripts/test.mjs chg010 guards integration/mcp/files cap02/permissions cap03 cap06`
- `npm run generate -- --target copilot --target opencode`
- the closing steps, with the results named there

## Done when

- [ ] The scenarios above pass, and the 256 path cases from before keep their decision
- [ ] The message says who writes the file
- [ ] The CLI itself still writes the log under every host
