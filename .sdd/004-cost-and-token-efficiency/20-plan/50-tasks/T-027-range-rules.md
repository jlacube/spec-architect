---
id: C004-T-027
title: "Range rules in the conductor"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-06
status: done
depends_on: [C004-T-026]
implements: [C004-REQ-114, C004-REQ-115, C004-REQ-116, C004-REQ-121]
satisfies_ac: [C004-AC-114.1, C004-AC-115.1, C004-AC-116.1, C004-AC-121.1]
verified_by: [C004-TS-133, C004-TS-134, C004-TS-135, C004-TS-136, C004-TS-137, C004-TS-147]
components: [C004-COMP-010, C004-COMP-007]
risk_refs: []
estimate: M
report: { commit: 6e652baa, completed_at: 2026-12-20, notes: "Range stated by the shown sdd estimate output with the Compare line (D-004 to D-006); re-grade of the four step 6 and 8 transcripts passes C004-TS-133 and C004-TS-134; 1.6265 USD notional over 4 sessions" }
---

# C004-T-027 — Range rules in the conductor

## Intent

Make the conductor run `sdd estimate` before the first dispatch of a phase or revision and state the printed range to P-01,
marked as measured on Claude Code on OpenCode and Copilot VS Code, naming the README section that compares Architect with a
plain session (C004-REQ-114, C004-REQ-115, C004-REQ-121); and run it again at the end of each phase step, telling P-01 once
per window when the measured total passes the top, only with usage reading on (C004-REQ-116).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/phase-ideation/SKILL.md`, `phase-spec/SKILL.md`, `phase-plan/SKILL.md` | the range at Step 1 and the check at the end of each step, inside existing steps |
| modify | `plugins/architect/agents/sdd-conductor.md` | the host mark, through the host wording that the generated packages carry; pinned lines unchanged |
| modify | `plugins/architect/targets/copilot.json`, `plugins/architect/targets/opencode.json` | the variant that adds `measured on Claude Code` in the generated conductor, if the rule needs a host variant |
| add | `tests/integration/chg004/` | text tests of C004-TS-135 (on both generated packages) and C004-TS-137 |
| modify | `plugins/architect/skills/phase-ideation/SKILL.md`, `phase-spec/SKILL.md`, `phase-plan/SKILL.md` (D-004) | Step 1: the range that `sdd estimate` printed is stated to P-01 in a message before the first dispatch (C004-TS-133) |
| modify | `plugins/architect/skills/gate-protocol/SKILL.md` §7 Correction path, `plugins/architect/commands/revise.md`, and the wiring variants and pins they move (`targets/*/wiring/`, `wiring.test.ts`) (D-004) | after the revise command and before the first dispatch, run `sdd estimate` for the revised phase and state its range, or `no recorded change` (C004-TS-134) |
| add | `docs/chg004-evidence.md` › section of C004-T-027 (D-004) | the reopening, the commit of the fix and the two re-probes of step 6 with their session rows |
| modify | `src/usage/estimate.ts` or the `estimate` printer in `src/cli/commands.ts`, its unit tests, the bundle `plugins/architect/scripts/sdd.mjs` (D-006) | after the range line, always `Compare: README, section "<heading>"` with the heading of C004-TS-144 (`50-interfaces/sdd-cli-delta.md`, C004-REQ-121); `--json` unchanged |
| modify | `evals/chg004/` › the graders of C004-TS-133, C004-TS-134 and C004-TS-147, and `tests/unit/evals/chg004-range-cases.test.ts` (D-006) | grade the `sdd estimate` call and its result instead of a conductor message (C004-AC-114.1, C004-AC-121.1 as revised) |
| modify | `tests/integration/chg004/C004-TS-137.test.ts`, `evals/chg004/C004-TS-136.eval.mjs` › its grader, and `tests/unit/evals/chg004-range-cases.test.ts` (Q-notice-01) | the text test checks "end of each step", "top" and "usage reading" in place of "once"; the C004-TS-136 grader passes on an `sdd estimate 008 10-spec` call after the end of step 3 whose result holds `above the top of the range`, and no longer grades a conductor message |
| modify | `plugins/architect/agents/sdd-conductor.md` › the range line, the phase skills' Step 1, gate-protocol §7 and `commands/revise.md` (D-005) | the range, or `no recorded change`, is written to P-01 as a message of its own after the estimate and before any Agent call, never in the same step as the estimate (Q-rangemsg-01); pins and wiring variants that move |

## Preconditions

- C004-T-026 done; `sdd estimate` exists (C004-T-017). The README heading that the rule names is fixed here and written by
  C004-T-041 with the same words.

## Step outline (no production code)

1. Fix the heading of the README comparison section (it holds "plain session", C004-TS-144) and use it in the rule.
2. Write the range and notice rules into the steps; the notice rule names "once", "top" and "usage reading", and no notice
   while reading is off.
3. Add the host mark for OpenCode and Copilot VS Code by the generator's variant mechanism, without a second text per host
   (C004-CON-03).
4. Write the text tests; run the structure checks and the generator; commit.
5. **After D-004** (the probes of C004-T-031 failed C004-TS-133 and C004-TS-134): reopen this task. Make the phase skills
   state the range in a message before the first dispatch, and bring the correction path (gate-protocol §7,
   `commands/revise.md`) through the same rule: `sdd estimate` for the revised phase after the revise command, the range or
   `no recorded change` stated before the first dispatch. Extend the text tests to both places; run the checks and the
   generator; one commit.
6. Re-probe with the case files of C004-T-031: one session of C004-TS-133 and one of C004-TS-134 at `caps.usd` 0.50, a task
   limit of 1.00 USD, each recorded in the session table of C004-DOD-010 under this task. A failed re-probe: set this task
   `blocked` and report to the conductor; do not start C004-T-032.
7. **After D-005** (both re-probes of step 6 failed: the estimate ran, then the Agent call came with no message;
   Q-rangemsg-01, `questions-log.md` round 8): write into the conductor's range line, and into the texts of step 5,
   that the range, or `no recorded change`, goes to P-01 as a message of its own after the estimate and before any Agent
   call, never in the same step as the estimate. Keep TGT-SIZE-001; extend the text tests; run the checks and the
   generator; one commit.
8. Re-probe once more: one session each of C004-TS-133 and C004-TS-134 at `caps.usd` 0.50, a new limit of 1.00 USD for
   steps 7 and 8, rows in the session table of C004-DOD-010 under this task. A failed re-probe: set this task `blocked` and
   report to the conductor, who takes the choice between a spec revision and a waiver to P-01; no further fix round in this
   task.
9. **After D-006** (the step 8 re-probes failed; P-01 chose a spec revision, Q-rangeshown-01 in `../10-spec/questions-log.md`
   round 8: the `sdd estimate` output shown before the first dispatch is the stated range, and C004-REQ-121 is met by that
   output): add the `Compare: README, section "<heading>"` line to the `estimate` output with its unit test, rebuild the
   bundle, and change the graders of C004-TS-133, C004-TS-134 and C004-TS-147 and their grader tests to the revised
   scenarios. The conductor texts of steps 5 and 7 stay; no text is reworded. Run the full check; one commit.
10. Re-grade the four transcripts of steps 6 and 8 with the new graders of C004-TS-133 and C004-TS-134, at no cost, and
    record the result. C004-TS-147 needs the new line, so it is graded on the counted runs of C004-T-038 only. No new
    session in this task. A re-grade that fails: set this task `blocked` and report to the conductor.
11. **After Q-notice-01** (`../10-spec/questions-log.md` round 9; G2 `3c1fb2c1`): reopen this task. Change the C004-TS-137
    text test and the C004-TS-136 grader with its grader tests as the Targets row of Q-notice-01 says. **No conductor text
    changes:** the phase skills' "Notice" line already runs `sdd estimate` at the end of each step, and its "tell P-01
    once" stays as an allowed message; a text change would start new counted runs of every conductor case (`10-strategy.md`
    rule 6). Re-grade the transcript of the C004-T-031 probe of C004-TS-136 with the new grader, at no cost, and record the
    result. Run the full check; one commit. A re-grade that fails: set this task `blocked` and report to the conductor.

## Verification

- `npm test -- chg004`, `npm test -- cap01`, `npm test -- cap02`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] C004-TS-135 (both rows) and C004-TS-137 pass
- [ ] After D-004 and D-005: the text tests cover the conductor's range line, the phase skills and the correction path
- [ ] After D-006: the `estimate` output holds the `Compare: README` line, the graders follow the revised C004-TS-133,
      C004-TS-134 and C004-TS-147, and the re-grade of step 10 passes, before C004-T-032 starts
- [ ] After Q-notice-01: the C004-TS-137 test and the C004-TS-136 grader follow the revised scenarios, no conductor text
      changed since the C004-T-027 step 9 commit, and the re-grade of step 11 passes, before C004-T-038 starts
- [ ] The conductor stays within its size budget on every host (`TGT-SIZE-001`)
