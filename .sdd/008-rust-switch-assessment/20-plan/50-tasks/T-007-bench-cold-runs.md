---
id: "C008-T-007"
title: "Spike bench: cold runs on fresh copies"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-03"
status: todo
depends_on: [C008-T-006]
implements: [C008-REQ-207, C008-REQ-208, C008-REQ-213]
satisfies_ac: [C008-AC-207.1, C008-AC-208.1, C008-AC-213.1]
verified_by: [C008-TC-213, C008-TC-215, C008-TC-216, C008-TC-218, C008-TC-219, C008-TC-227, C008-TC-228, C008-TC-229]
components: [C008-COMP-007]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-007 — Spike bench: cold runs on fresh copies

## Intent

Add the cold path of the spike bench (flow F4): per configuration, 50 fresh copies, each timed once with the next bench
input and deleted after its run with its compile-cache folder; a deletion that fails is tried again before the next run
and after the last, and any path left is listed in the cold record with its error; a copy that cannot start refuses the
configuration and the bench goes on (C008-REQ-207, C008-REQ-208, C008-REQ-213; `10-spec/40-domain/state-machines.md` §2).
At most one fresh copy exists at a time (Architecture §6, Process hygiene).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `spikes/c008/tools/bench/run.ts` | `--kind cold` path: fresh copy into a new folder under the temporary folder (for the Node configurations the copied `sdd.mjs` run by `node`, with an empty cache folder for the compile-cache one), one timed run, deletion, retries, start failure as refusal, record with the copy method and the paths left |
| add | `spikes/c008/tools/test/bench-cold.test.ts` | bench tests of the TS IDs in `verified_by`, with the cold rows of C008-TS-213 (row 2) and C008-TS-228 (rows 2 and 4), whose warm rows C008-T-006 wrote; C008-TS-227 uses a holder process that keeps a file open without delete sharing |

## Preconditions

- C008-T-006 done.

## Step outline (no production code)

1. Write the cold path on the warm path's spawn, environment and record code; the copy method (file copy, new folder per
   copy) goes into the record (C008-REQ-206).
2. Write the retry: before the next copy is written and after the last run, each path left is deleted again; the record
   lists what still exists with its error (C008-REQ-213).
3. Write the tests; C008-TS-216 uses REF-WIN's Node and the Node arm of a dev worktree; C008-TS-229 uses a 13-byte text
   file as the Rust configuration's executable.
4. Run the tests on REF-WIN; afterwards list the temporary folder and check that no fresh copy or cache folder of the
   tests is left; log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-2(1[35689]|2[789])" "spikes/c008/tools/test/**/*.test.ts"`

## Done when

- [ ] The bench tests of C008-TS-215, C008-TS-216, C008-TS-218, C008-TS-219, C008-TS-227 and C008-TS-229 pass on REF-WIN, each Examples row a case
- [ ] Every row of C008-TS-213 and C008-TS-228, warm and cold, passes on REF-WIN
- [ ] No fresh copy or cache folder of the tests is left under the temporary folder
- [ ] Progress reported
