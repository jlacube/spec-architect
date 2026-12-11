---
id: C010-T-030
title: "README and doctor text, and the reviews of permissions and duties"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-07
status: todo
depends_on: [C010-T-007, C010-T-029]
implements: [C010-REQ-407, C010-REQ-504, C010-REQ-601]
satisfies_ac: [C010-AC-407.1, C010-AC-504.1, C010-AC-601.1]
verified_by: [C010-TS-449, C010-TS-514, C010-TS-515, C010-TS-516, C010-TS-605]
components: [C010-COMP-019]
risk_refs: [C010-RISK-005, C010-RISK-015, C010-RISK-019, C010-RISK-024, C010-RISK-029]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-030 — README and doctor text, and the reviews of permissions and duties

## Intent

Describe for users the review files, the overview page, the text files, both commits with their hook, and the GitHub token that can only read. Have two facts checked by a person who did not write them. It is the last task before the evals that changes an agent text.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/README.md` | `Workspace layout`, `Optional tools`, a part on the two commits; the sentence that `tests/integration/chg005/plugin-text.ts` reads stays |
| modify | `README.md` | only where it names a changed form |
| modify | `plugins/architect/commands/doctor.md`, the doctor variants in `targets/*/wiring/` | the recommendation; the eight rows and three outcome lines stay |
| modify | `tests/integration/cap05/doctor-variants.test.ts` | the SHA-256 of the doctor text |
| add | `tests/integration/chg010/` | C010-TS-449, C010-TS-514, C010-TS-515 |
| modify | `docs/chg010-evidence.md` | the records of C010-TS-516 and C010-TS-605 |

## Preconditions

- C010-T-007 and C010-T-029 done. P-01 makes a fine-grained token and a repository with one open pull request and one finished run; the token reaches no file and no session of an agent.

## Step outline (no production code)

1. The reviewer runs the five commands with the smallest set of read permissions and adds one at a time until all work (C010-TS-516; C010-DOD-015).
2. Write the README and doctor texts with exactly these permissions.
3. A reviewer who wrote none of the agent texts lists each duty of the four agents with its tool (C010-TS-605). A duty without a tool goes back to C010-T-026 or C010-T-027.
4. Write the tests, change the pinned hash, generate and commit.

## Verification

- `node scripts/test.mjs chg010 cap05 chg005 cap11/TS-11 npm-build`
- `npm run generate -- --target copilot --target opencode`
- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-030/`

## Done when

- [ ] The scenarios above pass; both review records say `passed` and name reviewer, date and commit
- [ ] README and doctor name the same permissions, those of the record, and no others
- [ ] No record holds a token
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
