---
id: "C008-T-032"
title: "Effort record at the comparison commit"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-10"
status: todo
depends_on: [C008-T-024, C008-T-027]
implements: [C008-REQ-115, C008-REQ-116, C008-REQ-117, C008-REQ-118, C008-NFR-801]
satisfies_ac: [C008-AC-115.1, C008-AC-116.1, C008-AC-117.1, C008-AC-118.1]
verified_by: [C008-TC-144, C008-TC-145, C008-TC-146, C008-TC-147, C008-TC-148, C008-TC-908]
components: [C008-COMP-010]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-032 — Effort record at the comparison commit

## Intent

Run the effort recorder of C008-T-014 at commit C: the hours per bucket from the hours log with the authoring mode, the
lines per module of ideation survey §8.1 with the ported lines beside each total, the lines of `src/` and of the Rust
product and test files, the linked and build-only crates with versions and licences, and the licence checks per binary and
platform target from the runner records and, when built, the server's REF-WIN check (C008-REQ-115 to C008-REQ-118,
C008-NFR-801; C008-IF-007).

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/effort/` | the effort record of commit C |
| modify | `spikes/c008/dod-evidence.md` | row of C008-DOD-015: the licence check per platform target as the effort record gives it |

## Preconditions

- C008-T-024 and C008-T-027 done (the server's REF-WIN licence check when built, and the runner licence checks,
  committed); the end-of-port line and `stretch-step.md` exist.

## Step outline (no production code)

1. Log this task's hours first, so that the `rest_of_spike` figure includes them; later hours of the report and reviews
   are not in the record, which states the date it was assembled.
2. Run the recorder with `--commit <C>`, the hours log, `--stretch spikes/c008/records/stretch-step.md` and
   `spikes/c008/records/licence/`.
3. Check: the seven modules are named with their ported lines beside their totals, 0 included; no module's ported lines
   exceed its total; the mode is "agent sessions under P-01's review" with no share; `mcp_server` hours present exactly when
   `stretch-step.md` states "completed" or "reached, not completed", and then equal to its stretch figure, 0 included
   (`10-strategy.md` §1 rule 1, Taking a limit; C008-TS-144 to C008-TS-147); the server's crates and licence check
   present exactly when the server built at commit C (its licence check file from C008-T-024); `rust_guard` gives `code`, `tests` and `parity_fixes`,
   C008-T-005's hours among the tests, and `hours.log` names the hours log whose header states the measuring rule of
   `10-strategy.md` §1 rule 2 (Q-hours-01); the licence count is 0 on each target built (C008-DOD-015).
4. Commit the record by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/effort/run.ts --commit <C> --hours spikes/c008/records/hours-log.md --stretch spikes/c008/records/stretch-step.md --licence spikes/c008/records/licence --out spikes/c008/records/effort` ends with exit 0
- The effort record is valid against C008-IF-007

## Done when

- [ ] The effort record of commit C is committed and valid against C008-IF-007
- [ ] Its licence checks show 0 linked crates outside the allowlist on each platform target built, or the conductor has the count for P-01
- [ ] Progress reported
