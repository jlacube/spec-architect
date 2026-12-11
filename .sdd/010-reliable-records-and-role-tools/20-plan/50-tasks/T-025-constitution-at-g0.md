---
id: C010-T-025
title: "Gate G0: the constitution allows record commits"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-06
status: todo
depends_on: [C010-T-024]
implements: [C010-REQ-216, C010-REQ-219]
satisfies_ac: [C010-AC-216.1, C010-AC-219.1]
verified_by: [C010-TS-254, C010-TS-255, C010-TS-262]
components: [C010-COMP-018]
risk_refs: [C010-RISK-020]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-025 — Gate G0: the constitution allows record commits

## Intent

Bring the rule on record commits and the wording on rejected blockers to P-01, record his decision with the new verb and commit the approved text with `sdd commit` (C010-DOD-013). **The task stops for P-01 at step 2.**

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `.sdd/_constitution/constitution.md` › `Version control`, `Quality bar`, version | the row of C010-IF-010 §1 with `yes`, its sentence, and the bar if P-01 approves it |
| modify | `plugins/architect/templates/constitution/constitution.md` | the same words, the row with `no` |
| add | `tests/integration/chg010/` | C010-TS-254, C010-TS-255, C010-TS-262 |

## Preconditions

- C010-T-024 done, so that the new gate commit exists when P-01 reads the text on it. The implementer prepares the texts; the conductor presents G0.

## Step outline (no production code)

1. Write the proposals into a draft for the conductor: the sentence below the table (named files, records only, never code, never a push), the Quality bar that counts a blocker rejected by P-01 as settled, and the corrected sentences on the gate commit, which no longer takes the whole change folder and no longer refuses when other changes are staged (C010-IF-010 §5). These sentences say "from 0.3.0 on", because the gates here run the installed release until then.
2. The conductor asks P-01 at G0. The points are decided apart from each other, in his words.
3. Write the approved words into both files. Keep the constitution without the first two if he approves neither; the verb then refuses in this repository, which is a valid result.
4. Record the decision with `node plugins/architect/scripts/sdd.mjs gate constitution … --note-file <path>`, the bundle of this tree, because the installed release lacks the verb.
5. Commit the constitution with `sdd commit` of the same bundle, then template and tests with this task.
6. Tell the conductor the result for the Quality bar: C010-T-029 writes the text that follows from it.

## Verification

- `node scripts/test.mjs chg010 cli/template cap01 unit/workspace`
- `npm run check`

## Done when

- [ ] The last row of the Approval section holds P-01's words and the hash of the present text
- [ ] C010-TS-254 and C010-TS-255 pass, and C010-TS-262 for the decision that P-01 took
- [ ] With the row on record commits: the commit of the constitution was made by the verb. Without it: P-01's decision is recorded, the refusal of the verb is in the evidence, the implementer committed the file with git, and the conductor has asked P-01 what this means for C010-DOD-013
- [ ] C010-DOD-013 has its entry in `docs/chg010-evidence.md`
