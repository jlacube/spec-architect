---
id: C010-T-056
title: "Final implementation commit: bundle, host packages, structure checks and benches"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-10
status: todo
depends_on: [C010-T-037, C010-T-055]
implements: [C010-REQ-601]
satisfies_ac: [C010-AC-601.1]
verified_by: [C010-TS-602]
components: [C010-COMP-001, C010-COMP-012, C010-COMP-014]
risk_refs: [C010-RISK-001, C010-RISK-010, C010-RISK-030, C010-RISK-032]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-056 — Final implementation commit: bundle, host packages, structure checks and benches

## Intent

Name the final implementation commit of `10-spec/70-dod.md` and take C010-DOD-017 and C010-DOD-018 on it. After it only the release tasks change files outside `.sdd/` and `docs/` (`10-strategy.md` §1).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/scripts/sdd.mjs` | equal to the build |
| add | `bench/results/` | the results of the guard bench and both lint benches |
| modify | `docs/chg010-evidence.md` | C010-DOD-017, C010-DOD-018, the hash of the commit |

## Preconditions

- Every task before this one is done, C010-T-007 and C010-T-035 included; no defect is open.

## Step outline (no production code)

1. Run the build; commit the bundle if it differs.
2. Generate both packages and run the plugin, target and encoding checks; no finding, `PLG-SIZE-001` and `PLG-DUP-001` included.
3. Run the three benches with nothing else running.
4. Check that the four replay reports are newer than the last change of bundle and corpus; else run the closing steps once more.
5. Commit and record the hash.

## Verification

- `npm run build`, then `git status --porcelain plugins/architect/scripts`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`, `node scripts/check/encoding.mjs`
- `node bench/guards.mjs`, `node bench/lint.mjs`, `node bench/lint-quick.mjs` print `pass`

## Done when

- [ ] C010-DOD-017 and C010-DOD-018 have their outputs in the evidence file
- [ ] The final implementation commit is named there
