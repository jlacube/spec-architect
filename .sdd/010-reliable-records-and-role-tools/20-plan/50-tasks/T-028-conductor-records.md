---
id: C010-T-028
title: "Conductor: record at once, commit records, read times and pull requests"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-07
status: todo
depends_on: [C010-T-002, C010-T-023, C010-T-027]
implements: [C010-REQ-108, C010-REQ-109, C010-REQ-409, C010-REQ-503, C010-REQ-601, C010-REQ-602]
satisfies_ac: [C010-AC-108.1, C010-AC-409.1, C010-AC-503.1, C010-AC-601.1, C010-AC-602.1]
verified_by: [C010-TS-130, C010-TS-160, C010-TS-433, C010-TS-511, C010-TS-604, C010-TS-606]
components: [C010-COMP-015]
risk_refs: [C010-RISK-005, C010-RISK-006, C010-RISK-009, C010-RISK-015, C010-RISK-019]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-028 — Conductor: record at once, commit records, read times and pull requests

## Intent

Write the conductor's duties outside the gate into its existing steps: fixes, waivers and decisions recorded before the next dispatch; the right questions log; no review of its own; record commits; date and IDs in briefs; the clock; the pull request view.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/agents/sdd-conductor.md` | hard rules on the shell, on reviews, on times and on record commits |
| modify | `plugins/architect/skills/interview-protocol/SKILL.md`, `phase-ideation/SKILL.md`, `phase-spec/SKILL.md`, `phase-plan/SKILL.md` | the table of C010-REQ-108; recording in the fix steps; the briefs of C010-IF-012 §3. The rule that no round follows G3 goes |
| modify | `plugins/architect/commands/decide.md` | decision with words and source, also without an open phase |
| modify | `plugins/architect/targets/*.json` and their wiring, `tests/integration/cap01/wiring.test.ts`, `constructs.test.ts` | the sentence that this host has no pull request view; the pins on the conductor's lines as CHG-020 left them (19, 49, 63, 64 and 69 before it) and those that CHG-020 added |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-002, C010-T-023 and C010-T-027 done. When C010-T-002 opened a defect on the aliases, the part on pull requests waits for it.
- The texts start from those of CHG-020: its conductor, its wiring sections of the hosts (C020-IF-006) and its rule on clock times of the
  conductor (C020-REQ-105), committed before CHG-010 starts. This task edits them and undoes none of their rules.

## Step outline (no production code)

1. Write the text tests, each Examples row a case.
2. Write each rule into the step that it governs, as one rule per sentence. A rule that only the conductor needs does not go into `sdd-conventions`.
   The rule of C020-REQ-105 on a time of day that the conductor states stays where CHG-020 put it; this task adds what C010-REQ-602 adds to it,
   every date and the briefs of agents without a shell, and does not state the rule a second time.
3. The text on pull requests says what to answer when the guard refuses or `gh` is not signed in, so it holds before and after C010-T-034.
4. Free text goes into a file first, P-01's answers included.
5. Move pins and anchors in the same commit; check the size of the conductor; generate and commit.

## Verification

- `node scripts/test.mjs chg010 chg020 cap01 cap02 cap03 cap05 cap08 chg005 chg006 chg007`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] The text tests pass in the source plugin and both packages
- [ ] No text asks P-01 to commit records
- [ ] The conductor stays within `PLG-SIZE-001` and `TGT-SIZE-001`, with room for C010-T-029 named in the report
