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
verified_by: [C004-TS-135, C004-TS-137]
components: [C004-COMP-010]
risk_refs: []
estimate: M
report: { commit: c73589d3, completed_at: 2026-12-19, notes: "Range and notice rules in the phase skills, range line in the conductor, host mark measured on Claude Code by the range-host variant; C004-TS-135 and C004-TS-137 pass" }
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

## Verification

- `npm test -- chg004`, `npm test -- cap01`, `npm test -- cap02`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] C004-TS-135 (both rows) and C004-TS-137 pass
- [ ] The conductor stays within its size budget on every host (`TGT-SIZE-001`)
