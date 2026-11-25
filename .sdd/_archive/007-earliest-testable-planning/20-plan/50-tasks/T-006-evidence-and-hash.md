---
id: C007-T-006
title: "Demo evidence outside the approval hash, through the archive"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-03
status: done
depends_on: [C007-T-004]
implements: [C007-REQ-113, C007-REQ-115]
satisfies_ac: [C007-AC-113.1, C007-AC-115.1]
verified_by: [C007-TS-128, C007-TS-129, C007-TS-130, C007-TS-131, C007-TS-155, C007-TS-162]
components: [C007-COMP-08]
risk_refs: [C007-RISK-017, C007-RISK-018]
estimate: M
report: { commit: fa2e93e, completed_at: 2026-11-25, notes: "Six scenarios, 13 cases pass; the commit holds test files only; npm run check 10 of 10" }
---

# C007-T-006 — Demo evidence outside the approval hash, through the archive

## Intent

Prove with the CLI as it is that demo evidence under `docs/demos/` never makes an approved plan stale, survives the archive where it is,
and is required by no command. No product code is expected to change.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/chg007/archive-plan.ts` | a change per profile ready for `sdd archive`, with an archive task, on the builders of `gate-plan.ts` |
| add | `tests/integration/chg007/C007-TS-128.test.ts`, `C007-TS-129.test.ts`, `C007-TS-130.test.ts`, `C007-TS-131.test.ts`, `C007-TS-155.test.ts`, `C007-TS-162.test.ts` | one test per Examples row (13 cases) |

## Preconditions

- C007-T-004 done (gate builders).

## Step outline (no production code)

1. Write the builders. The carrier tasks hold the demo-run step and entry of C007-IF-01 §5.1 and §5.2, the archive task those of §5.4,
   taken from the contract's text through `tests/helpers/spec-file.ts`. The PNG is a few bytes written by the test.
2. Write the six files with the bundle: hash, `stale check`, `archive`; for an archived plan the hash is compared with the approved hash of
   its `change.md`.
3. A failing row is a defect against the requirement; `src/gate/` and `src/archive/` are not edited here.
4. Commit the tests.

## Verification

- `npm test -- chg007`
- `npm run check`

## Done when

- [ ] The six scenarios pass, one case per Examples row
- [ ] The commit holds test files only
- [ ] Progress reported
