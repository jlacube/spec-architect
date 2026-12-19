---
id: C004-T-023
title: "Conductor round rules: budget, batching, open findings, review baseline and packs in briefs"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-05
status: done
depends_on: [C004-T-020]
implements: [C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-205, C004-REQ-207, C004-REQ-208, C004-REQ-501, C004-REQ-502]
satisfies_ac: [C004-AC-201.1, C004-AC-202.1, C004-AC-203.1, C004-AC-204.1, C004-AC-205.1, C004-AC-207.1, C004-AC-208.1, C004-AC-501.1, C004-AC-502.1]
verified_by: [C004-TS-202, C004-TS-207, C004-TS-211, C004-TS-212, C004-TS-501, C004-TS-502]
components: [C004-COMP-010, C004-COMP-011]
risk_refs: []
estimate: L
report: { commit: d3ed8431, completed_at: 2026-12-19, notes: "Round rules in the three phase skills, open findings in gate-protocol, fix-round questions in interview-protocol, the pack in the brief; six text tests pass on the plugin and both packages" }
---

# C004-T-023 — Conductor round rules: budget, batching, open findings, review baseline and packs in briefs

## Intent

Write into the existing steps of the conductor's texts the round rules of C004-CAP-02 and C004-CAP-05: the round budget and
the minors-once rule (C004-REQ-201 to C004-REQ-204), the open findings at every gate (C004-REQ-205), one fix round per
critique in one turn (C004-REQ-207), a round's questions asked together after its last hand-back (C004-REQ-208), the review
baseline before each critique (C004-REQ-502) and the input pack named in every fix, alignment and re-review brief
(C004-REQ-501). The single-author rule is not part of this task (C004-T-029).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/phase-ideation/SKILL.md`, `phase-spec/SKILL.md`, `phase-plan/SKILL.md` | review and fix steps; the headings Step 1 to Step 8 stay (C004-CON-03) |
| modify | `plugins/architect/skills/interview-protocol/SKILL.md` | the batching rule above the wiring heading; the pin at line 136 (`wiring.test.ts:159-160`) and its anchor move with the edit; the two `chg006` sentences stay |
| modify | `plugins/architect/skills/gate-protocol/SKILL.md` | open findings with ID and severity at every gate, above the wiring section; the constant `SKILL.md:99` of `wiring.test.ts:275` moves with the edit |
| modify | `plugins/architect/agents/sdd-conductor.md`, `plugins/architect/skills/phase-ideation/SKILL.md` › section `Specialist brief` | the pack in the brief (E-167); lines 19, 49, 64 and 69 of the conductor keep their text and number |
| modify | `tests/integration/cap01/wiring.test.ts`, `tests/integration/cap01/constructs.test.ts`, `plugins/architect/targets/copilot.json`, `plugins/architect/targets/opencode.json` | pins and anchors moved by the edits, in the same commit |
| add | `tests/integration/chg004/` | text tests of C004-TS-202, C004-TS-207, C004-TS-211, C004-TS-212, C004-TS-501 and C004-TS-502, on the source plugin and each generated package |

## Preconditions

- C004-T-020 done; `sdd review-baseline` and `sdd pack` exist (C004-T-012, C004-T-013).

## Step outline (no production code)

1. Write each rule into the step that it governs, as one rule per sentence in the words the text tests quote; no text may
   keep "re-run the critic until it reports no finding".
2. Put rules that only the conductor needs into the conductor's own skills, not into `sdd-conventions` (`30-impact/hotspots.md`
   §3 item 3); keep the conductor within its 64,000-character budget (`TGT-SIZE-001`).
3. Move every line pin and target anchor that an edit shifts, in the same commit.
4. Write the six text tests, each Examples row a case.
5. Run the structure checks and the generator; commit.

## Verification

- `npm test -- chg004`, `npm test -- cap01`, `npm test -- cap02`, `npm test -- cap03`, `npm test -- chg006`, `npm test -- chg007`
- `node scripts/check/run.mjs`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] The six text tests pass in the source plugin and both packages
- [ ] Each phase skill keeps exactly the headings Step 1 to Step 8 (`ideation-skill.test.ts`)
- [ ] Every pin and anchor test passes; no `PLG-SIZE-001`, `PLG-DUP-001` or `TGT-SIZE-001`
