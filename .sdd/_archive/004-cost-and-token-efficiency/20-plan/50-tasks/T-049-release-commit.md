---
id: C004-T-049
title: "Release commit 0.2.0: version, release notes, measured pair in the README"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: done
depends_on: [C004-T-044, C004-T-046, C004-T-047, C004-T-048]
implements: [C004-REQ-120, C004-REQ-122]
satisfies_ac: [C004-AC-120.1, C004-AC-122.1]
verified_by: [C004-TS-146, C004-TS-148, C004-TS-149]
components: [C004-COMP-016]
risk_refs: []
estimate: M
report: { commit: 5cc22db9, completed_at: 2026-12-25, notes: "Release commit 0.2.0: version in four carriers and bundle, CHANGELOG entry passed independent review C004-TS-149 on the committed blob, README measured pair, C004-TS-146 and C004-TS-148 pass, full check passed" }
---

# C004-T-049 — Release commit 0.2.0: version, release notes, measured pair in the README

## Intent

Make the release commit of 0.2.0 (Q-release-02): the version in every carrier, the CHANGELOG entry with a part for each of
CHG-004, CHG-006 and CHG-007 (C004-REQ-122), the measured pair in the README comparison section as one example and not as a
general ratio (C004-REQ-120), and the release evidence file of C004-DOD-018. DOD-G-02 runs again on this commit, as
`10-spec/70-dod.md` asks for the release. The release commit does not move the final implementation commit: the DoD evidence of
C004-T-043 stays on the commit of C004-T-042 (Q-finalcommit-01; `10-strategy.md` §1, "Final implementation commit").

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `package.json`, `package-lock.json`, `plugins/architect/.claude-plugin/plugin.json`, `plugins/architect/README.md` (install step `architect-sdd@0.2.0`) | version 0.2.0 (`30-impact/blast-radius.md` §4) |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt with the new version |
| modify | `CHANGELOG.md` | the 0.2.0 entry: CHG-004, CHG-006 (rollout and rollback of its plan), CHG-007 (communication of its rollout); the 0.1.0 entry unchanged |
| modify | `README.md` | the measured pair in the section whose heading holds "plain session" |
| add | `docs/release-0.2.0-evidence.md` | the release evidence: the deterministic steps of the 0.1.1 pattern, C004-T-044 to C004-T-047, the pair, then C004-T-050 |
| add | `tests/integration/chg004/` | text tests of C004-TS-146 and C004-TS-148 |
| modify | `docs/chg004-evidence.md` | the review record of C004-TS-149 |

## Preconditions

- C004-T-044, C004-T-046, C004-T-047 and C004-T-048 done.
- A reviewer named by the conductor for C004-TS-149.

## Step outline (no production code)

1. Set 0.2.0 in every carrier; rebuild the bundle; `C005-TS-130` ties the README step to the plugin version.
2. Write the CHANGELOG entry from the rollout and rollback section of `.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/plan.md`,
   the communication section of `.sdd/_archive/007-earliest-testable-planning/20-plan/75-rollout.md` and the user-visible changes
   of CHG-004; name the new lint error `LINT-DEMO-001` and the refusal ERR-CLI-016 of template overrides.
3. Write the pair into the README from `docs/chg004-pair.md`: both totals, both working times, the differences, "one example",
   "not a general ratio".
4. Write the text tests; run `npm run check` on REF-WIN on this commit (DOD-G-02).
5. The reviewer checks every planned item against the entry (C004-TS-149) and records the result per item.
6. Commit the release commit; nothing is pushed.

## Verification

- `npm run check`
- `npm test -- chg004`, `npm test -- chg005`
- `node plugins/architect/scripts/sdd.mjs --version` prints `0.2.0`

## Done when

- [ ] C004-TS-146 and C004-TS-148 pass; the review record of C004-TS-149 is `passed` for every item
- [ ] `npm run check` passes on the release commit (DOD-G-02), recorded in `docs/release-0.2.0-evidence.md`
- [ ] `docs/release-0.2.0-evidence.md` records the release evals and the pair
