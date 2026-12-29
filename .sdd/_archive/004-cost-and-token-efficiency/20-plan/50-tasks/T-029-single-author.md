---
id: C004-T-029
title: "One author for later fix rounds and alignments"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-06
status: done
depends_on: [C004-T-022, C004-T-024, C004-T-027]
implements: [C004-REQ-209]
satisfies_ac: [C004-AC-209.1]
verified_by: [C004-TS-214]
components: [C004-COMP-010, C004-COMP-013]
risk_refs: []
estimate: M
report: { commit: 680cc961, completed_at: 2026-12-19, notes: "Conditions: C004-T-022 TS-209 pass and TS-208 3 of 3 (ee248e05), C004-T-024 passed (64f02329); TS-214 passes in source and both packages; pair texts untouched" }
---

# C004-T-029 — One author for later fix rounds and alignments

## Intent

Write the rule of C004-REQ-209 as C004-ADR-001 records it: every fix round after the first and every alignment goes to one
author with leave to edit every file of the phase (the conductor in `00-ideation`, `sdd-spec-writer` in `10-spec`,
`sdd-planner` in `20-plan`), the first fix round keeping the file owners in parallel; the brief names the pack, carries each
finding's fix and states the rule of each other role's file kind (C004-ADR-001, Consequences). Built last, and only when its
condition holds.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/phase-ideation/SKILL.md`, `phase-spec/SKILL.md`, `phase-plan/SKILL.md` | fix and alignment steps; headings unchanged |
| modify | `plugins/architect/agents/sdd-spec-writer.md`, `plugins/architect/agents/sdd-planner.md` | the one-author duty, below the pinned line 19 |
| add | `tests/integration/chg004/` | text test of C004-TS-214 |

## Preconditions

- C004-T-022 recorded C004-TS-209 `pass` and C004-TS-208 at 3 of 3, or at 2 of 3 as a proposed waiver; C004-T-024 recorded
  `passed`. Otherwise this task is set `blocked`, a defect is opened on C004-REQ-209 and the conductor takes the spec into
  revision before the release (C004-REQ-209 rationale).
- C004-T-027 done (sequenced plugin texts).

## Step outline (no production code)

1. Check the two records named in the preconditions; stop as stated when either fails.
2. Write the rule into the fix and alignment steps of the three phase skills and the author duty into the two agents.
3. Do not edit `sdd-critic.md`, `critique-rubrics` or `sdd-conventions`: the counted pair runs of C004-T-022 read them.
4. Write the text test; run the structure checks and the generator; commit. No text read by a conductor eval changes after
   this commit (`10-strategy.md` §1 rule 6).

## Verification

- `npm test -- chg004`, `npm test -- cap01`, `npm test -- cap03`
- `node scripts/check/run.mjs`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-029/`

## Done when

- [ ] The condition records are cited in the task report
- [ ] C004-TS-214 passes in the source plugin and both packages
- [ ] `git diff` of this task's commit touches none of the texts that the pair read
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-029/`
