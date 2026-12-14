---
id: C010-T-035
title: "Bash guard: free text that the shell could alter, with the file form as the way out"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-08
status: todo
depends_on: [C010-T-002, C010-T-004, C010-T-034]
implements: [C010-REQ-505, C010-REQ-506, C010-NFR-201, C010-NFR-301]
satisfies_ac: [C010-AC-505.1, C010-AC-506.1]
verified_by: [C010-TS-506, C010-TS-519, C010-TS-520, C010-TS-521, C010-TS-522]
components: [C010-COMP-002, C010-COMP-012, C010-COMP-019]
risk_refs: [C010-RISK-001, C010-RISK-003, C010-RISK-008, C010-RISK-009, C010-RISK-011, C010-RISK-012, C010-RISK-014]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-035 — Bash guard: free text that the shell could alter, with the file form as the way out

## Intent

Build the check of C010-IF-011 §4: a free text in the argument form that holds a form of CHG-013, or in Bash on Windows a part with a `/` that does not pass, is refused, and the reason names the form and the `-file` option.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/hooks/guard-bash.ts` | the check between steps 5 and 6, on the options of `src/cli/text-options.ts`; the forms come from the function that step 6 calls |
| modify | `tests/guards/bash-corpus.json`, `open-rows.ts`, `shell-forms.test.ts`, `shell-reasons.test.ts`, `cap03/hook-adapter.test.ts` | new cases, `form_only`, `platforms`; the changed rows with C010-REQ-506 |
| modify | `SAFETY.md` › section 4 | the sentence of C010-COMP-019 |
| modify | the bundle and the four reports | closing steps |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-034 done; no open defect on the texts with a `/` of C010-T-002.
- The rules of CHG-018 stand before the check: in a session folder of an agent folder row 5 of its refusal texts gives the reason, and a `--cwd`
  or a path word that step 3 or 5 refuses keeps its row (C010-IF-011 §5, "Reasons of CHG-018 stand"). The check reads the options of
  `src/cli/text-options.ts` and not its column "Mark", which is the text check's.

## Step outline (no production code)

1. Write the cases from the Examples rows; characters that do not show stand as JSON escapes.
2. Run them and name the failing rows. Build the check for Bash, then for PowerShell, then row 3.
3. Build the reason. Texts that the CLI refuses in a file too stay with step 6.
4. Write C010-TS-522: each allowed text goes through its real shell into a record and is read back (part (b) of C010-NFR-301).
5. Write the sentence in `SAFETY.md`. Run the closing steps and `node bench/guards.mjs`; p95 stays within 300 ms.

## Verification

- `node scripts/test.mjs chg010 chg018 guards integration/mcp cap03/hook-adapter cli/guard-message contracts/claude-behaviour unit/replay cap06/release-check`
- `npm run replay -- suite`, `node bench/guards.mjs`
- the closing steps, with the results named there
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-035/`

## Done when

- [ ] The scenarios above pass; 0 altered texts in C010-TS-522 on each shell
- [ ] Every refused text passes when it is given again by file
- [ ] The record of C010-TS-506 lists every changed result and reason
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
