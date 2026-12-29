---
id: C004-T-025
title: "Audit by `sdd check`: phase steps, auditor agent and its evals"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-06
status: done
depends_on: [C004-T-023]
implements: [C004-REQ-211, C004-REQ-212, C004-REQ-213]
satisfies_ac: [C004-AC-211.1, C004-AC-212.1, C004-AC-213.1]
verified_by: [C004-TS-220, C004-TS-221, C004-TS-223]
components: [C004-COMP-010, C004-COMP-014]
risk_refs: []
estimate: M
report: { commit: 3a5562c7, completed_at: 2026-12-19, notes: "Phase steps and gate-protocol run sdd check; no auditor dispatch; auditor runs one sdd check; TS-715 and the routing eval rewritten; three text tests pass on the plugin and both packages" }
---

# C004-T-025 — Audit by `sdd check`: phase steps, auditor agent and its evals

## Intent

Make every phase step that calls for an audit tell the conductor to run `sdd check <NNN>` itself (C004-REQ-211), remove every
dispatch of the auditor from the phase steps (C004-REQ-212), and make the auditor run the check command and return its counts,
coverage and stale phases (C004-REQ-213). The auditor stays in the package and the host packages (C004-CON-06), and its
`description` keeps its routing trigger words.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/phase-spec/SKILL.md` (Step 6), `phase-plan/SKILL.md` (Step 7), `phase-ideation/SKILL.md` (Step 7), `plugins/architect/skills/gate-protocol/SKILL.md` (§2) | `sdd check` in place of the auditor dispatch |
| modify | `plugins/architect/agents/sdd-conductor.md` | line 44 changed in place |
| modify | `plugins/architect/agents/sdd-auditor.md` | lines 15 to 18 become one `sdd check` call; line 13 and the `cli-auditor` anchor unchanged |
| modify | `evals/cap07/TS-715.eval.mjs` | one unchained `sdd check` call and the reply of C004-REQ-213; rewritten, not dropped |
| modify | `evals/targets/routing/ROUTE-auditor.eval.mjs` | matches `check`; its one run is in C004-T-050 |
| modify | `plugins/architect/README.md` | the auditor row (:155) |
| add | `tests/integration/chg004/` | text tests of C004-TS-220, C004-TS-221 and C004-TS-223 |

## Preconditions

- C004-T-023 done (sequenced plugin texts); `sdd check` exists (C004-T-011).

## Step outline (no production code)

1. Replace the auditor steps by the check command in each phase skill and the gate protocol; the conductor's Agent allowlist
   keeps the nine specialists (`TS-219` of CHG-002).
2. Rewrite the auditor body around one call; keep its frontmatter and `description` (`agents-if09.test.ts`).
3. Rewrite `TS-715` and the routing eval; no session in this task (their runs: C004-T-031, C004-T-050).
4. Write the three text tests; the bash guard check of C004-TS-220 runs `decideBash` on `sdd check 001`.
5. Run the structure checks and the generator; commit.

## Verification

- `npm test -- chg004`, `npm test -- cap01`, `npm test -- cap02`, `npm test -- guards`
- `node scripts/check/run.mjs`
- `npm run generate -- --target copilot --target opencode`, then `node scripts/check/targets/run.mjs`

## Done when

- [ ] C004-TS-220, C004-TS-221 and C004-TS-223 pass in the source plugin and both packages
- [ ] No phase skill, phase command or conductor file tells to dispatch `sdd-auditor`; each package still holds the auditor
