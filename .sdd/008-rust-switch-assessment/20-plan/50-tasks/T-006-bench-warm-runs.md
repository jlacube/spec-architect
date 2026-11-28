---
id: "C008-T-006"
title: "Spike bench: warm runs, session state and timing records"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-03"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-202, C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-214]
satisfies_ac: [C008-AC-202.1, C008-AC-203.1, C008-AC-204.1, C008-AC-205.1, C008-AC-206.1, C008-AC-214.1]
verified_by: [C008-TC-207, C008-TC-208, C008-TC-210, C008-TC-211, C008-TC-212, C008-TC-213, C008-TC-224, C008-TC-225, C008-TC-226, C008-TC-228, C008-TC-911]
components: [C008-COMP-007, C008-COMP-005]
risk_refs: []
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-006 — Spike bench: warm runs, session state and timing records

## Intent

Write the spike bench's warm path (flow F3): one bench session that reads its state at the start and the end, times
each configuration by the method of `bench/guards.mjs` (one warm-up run, at least 50 timed runs over the eight bench
inputs in rotation, wall-clock time of one spawned process), switches the compile cache on through `NODE_COMPILE_CACHE`
only, and writes one timing record per configuration (C008-REQ-203 to C008-REQ-206, C008-REQ-214; C008-IF-004). The
eight inputs are a checked copy (C008-ADR-007). A refused or changed record is a finding written into the record
(C008-ERR-007 to C008-ERR-009).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/bench/inputs.ts` | the eight `[guard form, hook input]` pairs of `bench/guards.mjs:11-19`, built by the `at` and `hook` shapes from the repository root of the run (C008-ADR-007 item 1) |
| add | `spikes/c008/tools/lib/session.ts` | session state: Node, Bun and Rust toolchain versions, Defender real-time protection, Smart App Control state, last boot time, machine (operating system, processor, cores, memory); read at start and end; reused by the probe kit |
| add | `spikes/c008/tools/bench/run.ts` | `--kind warm` path: configurations by descriptor, environment per run (C008-REQ-214 removals; `NODE_COMPILE_CACHE` naming the cache folder of the compile-cache configuration only, C008-REQ-205), warm-up with input 0, timed run `i` with input `i mod 8`, exit-code check against the Node arm's code for the same input (C008-ERR-007), cache check after the warm-up (C008-ERR-008), nearest-rank p50 and p95, state check at the end (C008-ERR-009), records with `removed_env` |
| add | `spikes/c008/tools/test/bench-warm.test.ts` | bench tests of the TS IDs in `verified_by` with the stub configuration of C008-CAP-02 acceptance |
| add | `spikes/c008/tools/test/bench-inputs.test.ts` | the check of C008-ADR-007 item 2: blob of `bench/guards.mjs` equal to the blob at the given commit, and `INPUTS` loaded through a module load hook deep-equal to the copy; the hook lives in this test only |

## Preconditions

- C008-T-002 done. Node v22.13.0 (or later) installed on REF-WIN; Bun and the Rust toolchain may be missing at this
  stage: the session records "absent" for a missing tool, and the tests use the Node arm and stubs only.

## Step outline (no production code)

1. Write the inputs copy and its check test; run the check against the HEAD of a dev worktree.
2. Write the session-state reader; read Defender's state with `Get-MpComputerStatus` and Smart App Control's from its
   documented registry value, started once per read, outside any timed run.
3. Write the warm path. One code path for every configuration: the descriptor and `NODE_COMPILE_CACHE` are the only
   differences (C008-COMP-007). The spawn and timing use `tools/lib/spawn.ts`; the clock starts before the spawn call
   and stops at the process's exit event.
4. Write the bench tests; C008-TS-210 and C008-TS-211 use REF-WIN's Node and the Node arm of the dev worktree; C008-TS-226
   uses a stub Bun executable for the version reads. Of C008-TS-213 and C008-TS-228, only the warm rows (C008-TS-213
   row 1; C008-TS-228 rows 1, 3 and 5) are written here; their cold rows time cold runs and are written in
   `bench-cold.test.ts` by C008-T-007.
5. Run the bench tests on REF-WIN from a shell without `NODE_OPTIONS` (`10-strategy.md` §1 rule 9); log the hours;
   commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-2(0[78]|1[0-3]|2[4-68])|inputs" "spikes/c008/tools/test/**/*.test.ts"`
- `git show --name-only --format= HEAD` after the commit lists paths under `spikes/c008/` only, none under `bench/`

## Done when

- [ ] The bench tests of C008-TS-207, C008-TS-208, C008-TS-210 to C008-TS-212, C008-TS-224 to C008-TS-226, and the warm rows of C008-TS-213 (row 1) and C008-TS-228 (rows 1, 3, 5) pass on REF-WIN, each Examples row a case
- [ ] The inputs check passes at the HEAD of the dev worktree; no commit of this task changes a file under `bench/`
- [ ] Every timing record the tests write is valid against C008-IF-004
- [ ] Progress reported
