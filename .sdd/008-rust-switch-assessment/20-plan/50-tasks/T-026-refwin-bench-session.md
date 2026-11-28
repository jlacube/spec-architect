---
id: "C008-T-026"
title: "REF-WIN bench session: warm and cold runs"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-08"
status: todo
depends_on: [C008-T-025]
implements: [C008-REQ-202, C008-REQ-203, C008-REQ-204, C008-REQ-205, C008-REQ-206, C008-REQ-207, C008-REQ-208, C008-REQ-213, C008-REQ-214]
satisfies_ac: [C008-AC-203.1, C008-AC-204.1, C008-AC-205.1, C008-AC-206.1, C008-AC-207.1, C008-AC-208.1, C008-AC-213.1, C008-AC-214.1]
verified_by: [C008-TC-203, C008-TC-205, C008-TC-206, C008-TC-209, C008-TC-214, C008-TC-217, C008-TC-909]
components: [C008-COMP-007]
risk_refs: [C008-RISK-002, C008-RISK-010, C008-RISK-017, C008-RISK-024]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-026 — REF-WIN bench session: warm and cold runs

## Intent

Time on REF-WIN at commit C each of the four configurations whose arm built there (a not-built arm is covered by its
build record): warm runs in one bench session with Defender real-time protection on
(C008-REQ-203 to C008-REQ-206, C008-REQ-214), then the cold runs on 50 fresh copies of each configuration (C008-REQ-207,
C008-REQ-208, C008-REQ-213). These are the decision figures of both speed bars (C008-CON-04). The session runs alone on
the machine (`10-strategy.md` §1 rule 10). The temporary-folder listing of C008-DOD-016 follows the last cold run, which
comes after the last parity run of C008-T-025.

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/timing/` | one warm and one cold timing record of commit C per configuration whose arm built on REF-WIN (four of each when every arm built), one session ID for the warm ones |
| add | `spikes/c008/records/temp-listing.txt` | the listing of the temporary folder after the last cold run, LF only (C008-DOD-016) |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-016; the timing record paths for C008-DOD-007 |

## Preconditions

- C008-T-025 done.
- **P-01 confirms the window** (`10-strategy.md` §5): no CHG-004 bench, eval, replay or `npm run check`, no probe and no
  other measured run on REF-WIN during the session.
- Defender real-time protection on; a shell without `NODE_OPTIONS`; the bench inputs check of C008-ADR-007 passed at
  commit C in C008-T-024's test report.

## Step outline (no production code)

1. Run the warm path in the worktree with the four configurations — the Node arm, the Node arm with the compile cache,
   the Bun arm and the Rust guard — named by the descriptors of C008-T-024; an arm not built on REF-WIN has no
   configuration, its build record stands in its place.
2. Read the records: a refused record of a native arm is a finding; a refused compile-cache record or a changed session
   (C008-ERR-008, C008-ERR-009) means the session is redone in a new window, since the report generator would stop with
   C008-ERR-012 (Q-refused-01).
3. Run the cold path with the same configurations; then list the temporary folder for `sdd-guard-*` fixture folders,
   fresh copies and cache folders of the spike and write the listing.
4. Check Defender's detection history for the session's executables (`Get-MpThreatDetection`) and write any detection
   into the run notes; a detection during the session makes its figures suspect and is reported to the conductor.
5. Copy the records into the main working tree; fill the evidence rows; log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/bench/run.ts --kind warm --config node=<descriptor> --config node-compile-cache=<descriptor> --config bun=<descriptor> --config rust=<descriptor> --commit <C> --out spikes/c008/out/measured` ends with exit 0, with `--config bun=…` or `--config rust=…` left out when that arm's REF-WIN build record says "not-built"
- The same with `--kind cold` ends with exit 0

## Done when

- [ ] Per configuration whose arm built on REF-WIN, one warm timing record of one unchanged session and one cold timing record of commit C are committed (four of each when every arm built), each valid against C008-IF-004, with the compile-cache record measured; for an arm not built, its REF-WIN build record "not-built" stands in place of its timing records
- [ ] The listing shows no fixture folder, fresh copy or cache folder of the spike (C008-DOD-016)
- [ ] Progress reported
