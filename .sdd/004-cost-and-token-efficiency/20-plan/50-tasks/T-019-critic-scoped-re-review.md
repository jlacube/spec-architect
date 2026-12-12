---
id: C004-T-019
title: "Critic and critique rubrics: every re-review on the input pack"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-05
status: done
depends_on: [C004-T-018]
implements: [C004-REQ-206]
satisfies_ac: [C004-AC-206.1]
verified_by: [C004-TC-192]
components: [C004-COMP-012]
risk_refs: []
estimate: S
report: { commit: "4537670", completed_at: 2026-12-12, notes: "critic and critique-rubrics: every re-review reviews the changed and linked IDs of its input pack and lists them in reviewed_ids; critic still 26 lines; TS-714 brief names a pack; structure and target checks 0 findings; npm run check green" }
---

# C004-T-019 — Critic and critique rubrics: every re-review on the input pack

## Intent

Change the critic's re-review rule from "a revision reviews the changed and linked IDs" to "every re-review, after a fix round
or in revision, reviews the changed and linked IDs of the input pack its brief names and lists that set in `reviewed_ids`"
(C004-REQ-206, MODIFIED C001-REQ-714). The first critique still reviews the whole phase and the critic may open any file. The
first plugin text task; the pair (C004-T-022) reads this text.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/agents/sdd-critic.md` | the rule at line 22, changed in place; the file stays 26 lines (`wiring.test.ts:347`, `:355`) |
| modify | `plugins/architect/skills/critique-rubrics/SKILL.md` › section `Re-review of a revision` | becomes the re-review section for both cases, with the pack and `reviewed_ids` |
| modify | `evals/cap07/TS-714.eval.mjs` › `BRIEF` | the brief names an input pack written by `sdd pack` on its fixture (`30-impact/regression-set.md` §3); no session in this task, and no task of CHG-004 runs it (C004-T-031, Intent) |

## Preconditions

- C004-T-018 done: every CLI verb exists, so the text names verbs that run.

## Step outline (no production code)

1. Rewrite line 22 of the critic in place, keeping the line count.
2. Rewrite the re-review section of `critique-rubrics`; leave the `Rubric — plan` section untouched (`C007-TS-205`).
3. Update the brief of `TS-714` to name a pack, so that the case stays consistent with the critic; it is not run in CHG-004,
   since its sessions cost more than the 0.50 USD cap of C004-NFR-104 (C004-T-031, Intent); the pair of C004-T-022 checks
   the edited critic. C004-TC-173 records this edit as not run; it is no check of this task.
4. Run the structure checks and the generator; commit.

## Verification

- `npm test -- cap01`, `npm test -- chg007`, `npm test -- unit/evals`
- `node scripts/check/run.mjs`
- `node --check evals/cap07/TS-714.eval.mjs`, then `git grep -n "sdd pack" -- evals/cap07/TS-714.eval.mjs`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] The critic file has 26 lines and every re-review rule names the input pack and `reviewed_ids`
- [ ] No text says that only a revision is scoped
- [ ] `TS-714.eval.mjs` passes `node --check`, and its brief names an input pack written by `sdd pack`
- [ ] Structure checks and the generator report no finding
