---
id: C004-T-026
title: "Correction path in the gate protocol and the revise command"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-06
status: done
depends_on: [C004-T-025]
implements: [C004-REQ-301, C004-REQ-302, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309, C004-REQ-311]
satisfies_ac: [C004-AC-301.1, C004-AC-302.1, C004-AC-304.1, C004-AC-305.1, C004-AC-306.1, C004-AC-307.1, C004-AC-308.1, C004-AC-309.1, C004-AC-311.1]
verified_by: [C004-TS-301, C004-TS-302, C004-TS-307, C004-TS-308, C004-TS-309, C004-TS-333, C004-TS-310, C004-TS-311, C004-TS-312, C004-TS-316, C004-TS-321]
components: [C004-COMP-010, C004-COMP-011]
risk_refs: []
estimate: L
report: { commit: 08f76c75, completed_at: 2026-12-19, notes: "Correction path in gate-protocol section 7 and the revise command with --kind; eleven text tests pass on the plugin and both packages" }
---

# C004-T-026 — Correction path in the gate protocol and the revise command

## Intent

Write the correction path into `gate-protocol` and `commands/revise.md`: the criteria of the glossary delta, the revise with
`--kind correction` on the earliest phase that states the old value, one author's replacement everywhere but questions logs
and critic reports, no critic while the correction is open, the remaining places and `sdd check` before the gate, one gate
with the whole diff, approvals in phase order with P-01's words, the switch to the full revision path, and the impact list of
every re-approved phase from `sdd changes --since approval` (C004-REQ-301 to C004-REQ-309, C004-REQ-311; C004-COMP-011).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/gate-protocol/SKILL.md` | the path above the wiring section; the wiring section and its host variants unchanged; `wiring.test.ts:275` moves with the edit |
| modify | `plugins/architect/commands/revise.md` | `--kind` passed through; the correction steps; no more than 10 lines shared with an agent body (`PLG-DUP-001`) |
| modify | `tests/integration/cap01/wiring.test.ts`, `plugins/architect/targets/copilot.json`, `plugins/architect/targets/opencode.json` | pins and anchors moved by the edits |
| add | `tests/integration/chg004/` | text tests of the scenarios in `verified_by` |

## Preconditions

- C004-T-025 done; `--kind`, the correction check and the impact lines exist (C004-T-014, C004-T-016).

## Step outline (no production code)

1. Write the criteria test of the glossary delta and the two paths, with the switch by `sdd change revise <NNN> <phase> --kind
   revision`, after which the critic re-reviews (C004-TS-333).
2. Name the author per phase as C004-REQ-305 states; questions logs and critic reports keep the old value.
3. Write the gate of a correction: old and new value, `sdd changes --since approval` per phase in revision or stale and the
   phase whose gate was open, approvals in phase order with P-01's answer as the words of each row.
4. Pass `--kind` in `commands/revise.md` (C004-TS-316).
5. Write the text tests; move pins and anchors; run the structure checks and the generator; commit.

## Verification

- `npm test -- chg004`, `npm test -- cap01`, `npm test -- cap02`
- `node scripts/check/run.mjs`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] The text tests in `verified_by` pass in the source plugin and both packages, each Examples row a case
- [ ] `question-variants.test.ts` and the plain-text fallback lines of `wiring.test.ts:184-197` pass unchanged
- [ ] No `PLG-DUP-001` or `PLG-SIZE-001` finding
