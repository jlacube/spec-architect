---
id: C004-T-042
title: "Final implementation commit: bundle, host packages, structure checks and benches"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-08
status: done
depends_on: [C004-T-028, C004-T-039, C004-T-041]
implements: [C004-REQ-115, C004-REQ-212, C004-REQ-213]
satisfies_ac: [C004-AC-115.1, C004-AC-212.1, C004-AC-213.1]
verified_by: [C004-TS-135, C004-TS-221]
components: [C004-COMP-001, C004-COMP-010, C004-COMP-014]
risk_refs: []
estimate: S
report: { commit: b3d065af, completed_at: 2026-12-21, notes: "Final implementation commit b3d065af1950b2424e2b2ced3ce06fa25f2768b9: bundle equals build, both packages regenerated with no finding, structure checks clean, three benches pass" }
---

# C004-T-042 — Final implementation commit: bundle, host packages, structure checks and benches

## Intent

Make the final implementation commit of `10-spec/70-dod.md` and take on it the command evidence of C004-DOD-013 to
C004-DOD-016: the tracked bundle equals the build, the host packages regenerate with the range rules and the auditor, no size
or duplicate finding, and the three benches pass on REF-WIN. After this commit no task changes a file outside `.sdd/` and
`docs/` but the release tasks C004-T-044 to C004-T-051, whose commits do not move the final implementation commit
(Q-finalcommit-01; `10-strategy.md` §1, "Final implementation commit").

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt; equal to the build |
| add | `bench/results/` | the result files of `bench/lint.mjs`, `bench/lint-quick.mjs` and the guard bench |
| modify | `docs/chg004-evidence.md` | C004-DOD-013 to C004-DOD-016 with their outputs; the hash of the final implementation commit |

## Preconditions

- C004-T-028, C004-T-039 and C004-T-041 done; every other task that changes a file outside `.sdd/` and `docs/` is done.

## Step outline (no production code)

1. `npm run build`; commit the bundle if it differs; check `git status --porcelain plugins/architect/scripts`.
2. Run the help of the six new verbs and `id next … --count`, `change revise … --kind`, `gate record … --kind` with the bundle;
   each exits 0.
3. `npm run generate -- --target copilot --target opencode`; read the generated conductors for the range rules and the mark,
   and check that each package holds the auditor; run both structure checks and the encoding scan.
4. Run the three benches on REF-WIN with the bundle; keep their result files.
5. Record everything; the commit of this task is the final implementation commit.

## Verification

- `npm run build`, then `git status --porcelain plugins/architect/scripts`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`, `node scripts/check/encoding.mjs`
- `node bench/lint.mjs`, `node bench/lint-quick.mjs` and the guard bench each print `pass`

## Done when

- [ ] C004-DOD-013 to C004-DOD-016 have their outputs in `docs/chg004-evidence.md`
- [ ] C004-TS-135 and C004-TS-221 pass on the generated packages
- [ ] The final implementation commit is named in the evidence
