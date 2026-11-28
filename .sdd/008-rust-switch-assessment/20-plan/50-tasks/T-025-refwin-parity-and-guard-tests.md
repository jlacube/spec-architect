---
id: "C008-T-025"
title: "REF-WIN parity runs and guard test record"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-08"
status: todo
depends_on: [C008-T-024]
implements: [C008-REQ-113, C008-REQ-202, C008-NFR-301]
satisfies_ac: [C008-AC-113.1, C008-AC-202.1, C008-AC-101.2, C008-AC-102.3]
verified_by: [C008-TC-101, C008-TC-102, C008-TC-103, C008-TC-104, C008-TC-105, C008-TC-106, C008-TC-107, C008-TC-108, C008-TC-109, C008-TC-110, C008-TC-111, C008-TC-112, C008-TC-113, C008-TC-114, C008-TC-115, C008-TC-116, C008-TC-117, C008-TC-118, C008-TC-119, C008-TC-120, C008-TC-139, C008-TC-140, C008-TC-141, C008-TC-149, C008-TC-153, C008-TC-154, C008-TC-155, C008-TC-203, C008-TC-902, C008-TC-913]
components: [C008-COMP-006, C008-COMP-015]
risk_refs: [C008-RISK-004, C008-RISK-009, C008-RISK-017, C008-RISK-019]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-025 — REF-WIN parity runs and guard test record

## Intent

In the measurement worktree at commit C, produce the parity results on REF-WIN of the Node arm (twice, C008-TS-140), of
the Bun arm and of the Rust guard when each built there (C008-REQ-113; C008-TS-105, C008-TS-112), and one full run of the
Rust guard test suite against the release build of the Rust guard and the Node reference of commit C, whose guard test
record is the evidence of C008-DOD-001 (C008-COMP-015). The Node arm's result is the check of the driver
(C008-NFR-301, C008-DOD-013); the other results are findings (Q-parity-01).

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/parity/` | REF-WIN parity results of commit C: two of the Node arm, one per native arm built on REF-WIN |
| add | `spikes/c008/records/guard-tests/` | the guard test record of commit C, when the Rust guard built on REF-WIN |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-001, C008-DOD-003, C008-DOD-013, C008-DOD-019 |

## Preconditions

- C008-T-024 done; the arm descriptors of its build step exist in the worktree.
- A shell without `NODE_OPTIONS` (`10-strategy.md` §1 rule 9).

## Step outline (no production code)

1. Run the parity driver in the worktree with the Node arm's descriptor and `--commit <C>`; run it a second time.
   Both must show 0 differing decisions, error readings included (C008-NFR-301). Any other result is a driver defect, not
   a finding: stop and fix the driver on `main`; the conductor decides whether commit C is cut again.
2. Run it with the Bun arm and with the Rust guard, each only when its REF-WIN build record says built; differing cases
   are findings. An arm not built has no result and its build record stands in its place (C008-TS-141).
3. When the Rust guard built, run the guard test suite in full with the Rust guard's and the Node arm's descriptors.
   Check `reference_misses`: 0 is required (C008-DOD-019). A reference miss is a defect of its row: `sdd defect add --ref
   <TS ID>`, the task `blocked` until the row is revised and the suite runs again (C008-ERR-014).
4. Copy the records into the main working tree; fill the evidence rows (for C008-DOD-013, also the in-process corpus
   tests' pass of C008-T-023's gate); log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/parity/run.ts --arm <descriptor> --commit <C> --out spikes/c008/out/measured` ends with exit 0 for each arm run
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <Rust guard descriptor> --node <Node arm descriptor> --commit <C> --out spikes/c008/out/measured` ends with exit 0

## Done when

- [ ] The two Node-arm results of commit C show 0 differing decisions and the same applicable, differing and not-run cases (C008-TS-139, C008-TS-140)
- [ ] A REF-WIN parity result of commit C exists for each native arm built on REF-WIN; the guard test record exists with `reference_misses` 0, or the Rust guard's build record "not-built" stands in their place
- [ ] Progress reported
