---
id: C004-T-020
title: "Author rules: IDs in one call per type and block, phase lint once at the end"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-05
status: done
depends_on: [C004-T-019]
implements: [C004-REQ-503, C004-REQ-504]
satisfies_ac: [C004-AC-503.1, C004-AC-504.1]
verified_by: [C004-TS-504, C004-TS-505, C004-TS-506]
components: [C004-COMP-013]
risk_refs: []
estimate: M
report: { commit: cb709910, completed_at: 2026-12-19, notes: "ID rule (one sdd id next call with --count per type and block) and phase-lint rule in sdd-conventions, the four author agents and seven skills; C004-TS-504 to 506 pass on the plugin and both packages" }
---

# C004-T-020 — Author rules: IDs in one call per type and block, phase lint once at the end

## Intent

Replace every author text that says one `sdd id next` call per ID with one call per type and block with `--count`
(C004-REQ-503), and every text that lints between writes with one phase lint after the last write and again after fixing its
findings (C004-REQ-504); the post-write hook stays (C004-TS-506). The texts are `sdd-conventions`, the four author agents and
the skills that state the old rules (C004-COMP-013; E-153).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/sdd-conventions/SKILL.md` | one sentence each for `--count` and the lint rule, inside lines 14-15 or after line 18; lines 13 and 16 to 18 unchanged (host anchors) |
| modify | `plugins/architect/agents/sdd-architect.md`, `sdd-planner.md`, `sdd-spec-writer.md`, `sdd-test-designer.md` | the ID and lint rules at lines 20 to 29, below the pinned line 19 |
| modify | `plugins/architect/skills/planning/SKILL.md` | the sentence at line 188, changed in place (17 `chg007` readers) |
| modify | `plugins/architect/skills/diagramming/SKILL.md`, `ears-requirements/SKILL.md`, `acceptance-scenarios/SKILL.md`, `architecture-decisions/SKILL.md`, `dod-catalogue/SKILL.md`, `options-analysis/SKILL.md` | one sentence each |
| add | `tests/integration/chg004/` | text tests of C004-TS-504 to C004-TS-506, on the source plugin and each generated package |

## Preconditions

- C004-T-019 done (sequenced plugin texts).

## Step outline (no production code)

1. Edit each place of E-153 as a sentence change; keep `sdd-conventions` growth to the two sentences, since ten agents inline
   it (`30-impact/hotspots.md` §3 item 3).
2. Check that no text still states a contrary rule (the `@text` pass condition of C004-CAP-02 acceptance, Test kinds).
3. Write the three text tests; run the `chg007` tests on the planning skill.
4. Run the structure checks and the generator; commit.

## Verification

- `npm test -- chg004`, `npm test -- chg007`, `npm test -- cap01`
- `node scripts/check/run.mjs`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] C004-TS-504 to C004-TS-506 pass in the source plugin and both packages
- [ ] No author text states one call per ID or a lint between writes
- [ ] The anchors on lines 13 and 16 to 18 of `sdd-conventions` are unchanged and no `PLG-SIZE-001` is reported
