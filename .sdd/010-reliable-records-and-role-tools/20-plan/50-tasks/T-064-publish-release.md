---
id: C010-T-064
title: "Publish 0.3.0 with P-01"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-063]
implements: [C010-REQ-504]
satisfies_ac: [C010-AC-504.1]
verified_by: [C010-TS-514]
components: [C010-COMP-019]
risk_refs: [C010-RISK-027, C010-RISK-029]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-064 — Publish 0.3.0 with P-01

## Intent

Publish the release (C010-DOD-019) in the order of C004-T-051: npm, host packages, marketplace entry, tag and GitHub release. **Nothing is pushed or published before P-01 has said so for that step; he makes the push, the tag and the GitHub release.**

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | the marketplace entry of the plugin | version 0.3.0 |
| add | `docs/releases/` | the release records of each target with `zip.sha256` |
| modify | `docs/release-0.3.0-evidence.md`, `docs/chg010-evidence.md` | each step with its output and P-01's go-ahead; C010-DOD-019 |

## Preconditions

- C010-T-063 done; P-01 is present.

## Step outline (no production code)

1. Run `npm run package`, the tarball check and `npm run smoke:npm`.
2. Publish the npm package on P-01's word, then complete the records of the host packages to `released`.
3. Update the marketplace entry. P-01 pushes, makes the tag `v0.3.0` and the GitHub release.
4. Install the release in a clean profile and run `sdd --version` and `sdd now`, as a check of the install: `sdd now` ships since 0.2.0 (CHG-020).
5. Make the demo run and commit the evidence.

## Verification

- `npm view architect-sdd@0.3.0 version` prints `0.3.0`
- `git tag --list v0.3.0` prints `v0.3.0`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-064/`

## Done when

- [ ] npm, the host packages, the marketplace entry and the tag carry 0.3.0
- [ ] Every publish step has P-01's go-ahead with its date
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
