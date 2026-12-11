---
id: C010-T-062
title: "Release commit 0.3.0: version and release notes"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-058, C010-T-060, C010-T-061]
implements: [C010-REQ-204, C010-REQ-216, C010-REQ-304, C010-REQ-408]
satisfies_ac: [C010-AC-204.1, C010-AC-216.1, C010-AC-304.1, C010-AC-408.1]
verified_by: [C010-TS-214, C010-TS-312, C010-TS-431]
components: [C010-COMP-019]
risk_refs: [C010-RISK-001, C010-RISK-027, C010-RISK-028, C010-RISK-029, C010-RISK-030]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-062 — Release commit 0.3.0: version and release notes

## Intent

Set 0.3.0 in every carrier and write the CHANGELOG entry with the points of C010-DOD-012. The task follows C004-T-049 without its README pair.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `package.json`, `package-lock.json`, `plugins/architect/.claude-plugin/plugin.json`, `plugins/architect/README.md` (install step) | version 0.3.0 |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt with the version |
| modify | `CHANGELOG.md` | the entry of 0.3.0; earlier entries unchanged |
| modify | `docs/release-0.3.0-evidence.md`, `docs/chg010-evidence.md` | the deterministic steps; the review of C010-DOD-012; DOD-G-02 on this commit |

## Preconditions

- C010-T-058, C010-T-060 and C010-T-061 done. No change but CHG-010 stands in the tree since 0.2.0, or the conductor says what the entry says about it.

## Step outline (no production code)

1. Set the version and build.
2. Write the entry: what users see of each capability, then each point of C010-DOD-012, with the command for each step that a user has to take.
3. Run `npm run check` on the commit.
4. A reviewer who did not write the entry checks every point of C010-DOD-012 and records the result. Nothing is pushed.

## Verification

- `npm run check`
- `node plugins/architect/scripts/sdd.mjs --version` prints `0.3.0`

## Done when

- [ ] Every carrier says 0.3.0, and the bundle equals the build
- [ ] The review of C010-DOD-012 says `passed` for each point
- [ ] DOD-G-02 is recorded on this commit
