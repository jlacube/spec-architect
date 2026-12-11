---
id: C010-T-026
title: "Critic: one review file per review, registered before the hand-back"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-07
status: todo
depends_on: [C010-T-014, C010-T-020]
implements: [C010-REQ-101, C010-REQ-102, C010-REQ-601]
satisfies_ac: [C010-AC-101.1, C010-AC-102.1, C010-AC-601.1]
verified_by: [C010-TS-101, C010-TS-104, C010-TS-603]
components: [C010-COMP-016]
risk_refs: [C010-RISK-005, C010-RISK-006, C010-RISK-015, C010-RISK-023]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-026 — Critic: one review file per review, registered before the hand-back

## Intent

Tell the critic to write each review as one new file in the strict form, to register it and to correct what the registration names; give results only for what it checked, and in a fix check only for the findings of the brief.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/agents/sdd-critic.md` | file rule and steps; the file keeps 26 lines |
| modify | `plugins/architect/skills/critique-rubrics/SKILL.md` › `Findings` | the strict form of C010-IF-004 §3 in place of the old one, with two lines on old-report changes; the section `Rubric — plan` unchanged |
| modify | `tests/integration/cap01/wiring.test.ts`, `plugins/architect/targets/*.json` | pins and anchors that the edit moves |
| add | `tests/integration/chg010/` | C010-TS-101, C010-TS-104 and the critic row of C010-TS-603, on the source plugin and both packages |

## Preconditions

- C010-T-014 and C010-T-020 done: verb and pack exist.

## Step outline (no production code)

1. Write the text tests from the Examples rows.
2. Write the rules into the existing steps. The form stands once, in the skill; the agent names the steps. No text tells the critic to change a Status line.
3. Keep 26 lines. When the duties do not fit, report it: `C002-TS-673` and `CRITIC_LINE` then change in the same commit, with the conductor's word.
4. Let the bash guard decide the critic's call of the verb in the test of C010-TS-104, as data.
5. Generate both packages and commit.

## Verification

- `node scripts/test.mjs chg010 cap01 cap02 chg007 cap07`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] The text tests pass in the source plugin and both packages
- [ ] The example of C010-IF-004 §2 registers without a departure when it is written by the rules of the skill
- [ ] No size or duplicate finding
