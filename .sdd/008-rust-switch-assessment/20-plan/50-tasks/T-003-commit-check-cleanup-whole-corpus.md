---
id: "C008-T-003"
title: "Commit check, fixture cleanup and whole-corpus runs of the parity driver"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-01"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-111, C008-REQ-112, C008-REQ-121, C008-NFR-301]
satisfies_ac: [C008-AC-111.1, C008-AC-112.1, C008-AC-121.1]
verified_by: [C008-TC-134, C008-TC-136, C008-TC-139, C008-TC-140, C008-TC-151, C008-TC-156, C008-TC-902]
components: [C008-COMP-006]
risk_refs: [C008-RISK-006, C008-RISK-024]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-003 — Commit check, fixture cleanup and whole-corpus runs of the parity driver

## Intent

Finish the parity driver: the check that each corpus file equals the same file at the commit of the run, before the first
case (C008-REQ-121; C008-ERR-004); the removal of every fixture folder in the hard cases, a junction out of the fixture
and a read-only file included (C008-REQ-111); and the whole-corpus runs of the Node arm that show every case accounted
for and a second run giving the same result (C008-TS-139, C008-TS-140). A dev parity run of the Node arm gives the first
reading of C008-NFR-301 long before the measured run.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `spikes/c008/tools/parity/run.ts` | commit check of both corpus files against `git rev-parse <commit>:<file>` and `git hash-object` before the fixtures; C008-ERR-004 naming the file and the commit |
| modify | `spikes/c008/tools/lib/fixtures.ts` | removal that does not follow links or junctions out of the fixture and that clears the read-only attribute before deleting |
| add | `spikes/c008/tools/test/driver-result.test.ts` | driver tests of C008-TS-134, C008-TS-136, C008-TS-151, C008-TS-156; parity runs of C008-TS-139 and C008-TS-140 against the Node arm of the dev worktree |

## Preconditions

- C008-T-002 done.

## Step outline (no production code)

1. Add the commit check; it reads only the two corpus files, so an edit elsewhere in the repository does not stop a run
   (C008-TS-156).
2. Make the fixture removal safe for junctions and read-only files; the removal runs in every outcome of a run, a 60 s
   limit and an arm that cannot start included (C008-TS-134 rows).
3. Write the tests. C008-TS-139 and C008-TS-140 count the cases in the two corpus files at the commit of the dev
   worktree; C008-T-025 runs them again at commit C, where their result is the evidence of C008-DOD-002.
4. In a dev worktree of the latest C008 commit (`10-strategy.md` §1 rule 4), run the driver with the Node arm and write
   the result into `spikes/c008/out/dev/`. Expect 0 differing decisions; any other result is a driver defect to fix here
   before the Rust guard is run (C008-NFR-301).
5. Log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-1(3[469]|40|5[16])" "spikes/c008/tools/test/**/*.test.ts"`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/parity/run.ts --arm <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev` in the dev worktree ends with exit 0

## Done when

- [ ] The tests of C008-TS-134, C008-TS-136, C008-TS-139, C008-TS-140, C008-TS-151 and C008-TS-156 pass on REF-WIN
- [ ] The dev parity result of the Node arm shows 0 differing decisions, error readings included
- [ ] Progress reported
