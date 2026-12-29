---
id: C004-T-051
title: "Publish 0.2.0: npm, host packages, tag and GitHub release with P-01"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: done
depends_on: [C004-T-050]
implements: [C004-REQ-122]
satisfies_ac: [C004-AC-122.1]
verified_by: [C004-TC-195]
components: [C004-COMP-016]
risk_refs: []
estimate: M
report: { commit: 9d02cefb, completed_at: 2026-12-29, notes: "architect-sdd 0.2.0 on npm, Copilot release check released, tag v0.2.0 on 0c9da6e1 and GitHub release with corrected assets, each go-ahead of P-01 recorded with its date, demo run as expected" }
---

# C004-T-051 — Publish 0.2.0: npm, host packages, tag and GitHub release with P-01

## Intent

Publish the release (C004-DOD-017): `architect-sdd` 0.2.0 on npm first, then the Copilot target package and the Claude Code
plugin with the marketplace entry, then the tag `v0.2.0` and the GitHub release, which P-01 makes. Nothing is pushed or
published without P-01's go-ahead at each step. The commit of the marketplace entry does not move the final implementation
commit (Q-finalcommit-01; `10-strategy.md` §1, "Final implementation commit").

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | the marketplace entry of the plugin | version 0.2.0 |
| add | `docs/releases/` | the release records of each target and `zip.sha256` |
| modify | `docs/release-0.2.0-evidence.md` | the publish steps with their outputs |

## Preconditions

- C004-T-050 done; P-01's go-ahead for each publish step.

## Step outline (no production code)

1. Run `npm run package` and `npm run smoke:npm` and the tarball check; with P-01's go-ahead publish `architect-sdd@0.2.0`.
2. Build the Copilot target package and the plugin zip with `zip.sha256`; complete the Copilot release check to `released`.
3. Update the marketplace entry; P-01 pushes, makes the tag `v0.2.0` and the GitHub release.
4. Record each step; make the demo run of C004-M-09; commit the evidence.

## Verification

- `npm view architect-sdd@0.2.0 version` prints `0.2.0`
- `git tag --list v0.2.0` prints `v0.2.0`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-051/`

## Done when

- [ ] 0.2.0 is on npm, the host packages and the marketplace entry carry 0.2.0, and the tag exists
- [ ] Every publish step had P-01's go-ahead, recorded with its date
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-051/`
