---
id: C010-T-034
title: "Bash guard: pull request view for the conductor"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-08
status: todo
depends_on: [C010-T-002, C010-T-033]
implements: [C010-REQ-502, C010-REQ-505, C010-NFR-201]
satisfies_ac: [C010-AC-502.1, C010-AC-505.1]
verified_by: [C010-TS-507, C010-TS-508, C010-TS-509, C010-TS-510, C010-TS-517, C010-TS-518]
components: [C010-COMP-012, C010-COMP-013, C010-COMP-014]
risk_refs: [C010-RISK-001, C010-RISK-008, C010-RISK-009, C010-RISK-011, C010-RISK-012, C010-RISK-014, C010-RISK-019]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-034 — Bash guard: pull request view for the conductor

## Intent

Admit the five `gh` commands of C010-REQ-502 for the conductor in Bash on Claude Code and for nobody else, from one list that neither the generator nor the server reads.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/hooks/guard-bash.ts` | `PULL_REQUEST_VIEW` (C010-IF-011 §2), its check, its part of the `Allowed:` text |
| modify | `tests/guards/bash-corpus.json`, the bundle and the four reports | cases per command, option and caller |
| add | `tests/integration/chg010/` | the scenarios above; C010-TS-510 with a native stand-in for `gh` from `plantExe()` |

## Preconditions

- C010-T-033 done. The alias part of C010-T-002 is recorded and opened no defect (C010-DOD-014); else this task waits for the revision.
- The rules of CHG-018 stand before the view: in a session folder of an agent folder row 5 of its refusal texts refuses a `gh` command of the
  conductor too (C010-TS-621, row 3), and the part of the view in the `Allowed:` text follows the text of C010-IF-011 §5.

## Step outline (no production code)

1. Write the cases: the allowed one for `claude-hook`, the refused one for the other callers, and every row of C010-TS-508.
2. Build the list and its check: number, fields, digits and listed words, each option once.
3. Search the generated OpenCode package for `gh` (count (b) of C010-NFR-201) and let the stand-in count starts over the CLI and server tests (count (c)).
4. Run the closing steps of a guard commit.

## Verification

- `node scripts/test.mjs chg010 chg018 guards integration/mcp integration/cli cap02/permissions cap03/hook-adapter unit/replay cap06/release-check`
- the closing steps, with the results named there

## Done when

- [ ] The scenarios above pass
- [ ] Counts (b) and (c) of C010-NFR-201 are 0
- [ ] No file under `src/` outside the guard names `gh`
