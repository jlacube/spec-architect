---
id: "C008-T-029"
title: "Fail-safe probes"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-09"
status: todo
depends_on: [C008-T-015, C008-T-024]
implements: [C008-REQ-303, C008-REQ-304, C008-REQ-305]
satisfies_ac: [C008-AC-303.1, C008-AC-304.1, C008-AC-305.1]
verified_by: [C008-TC-305, C008-TC-306, C008-TC-307, C008-TC-308, C008-TC-309]
components: [C008-COMP-009]
risk_refs: [C008-RISK-003, C008-RISK-012, C008-RISK-014, C008-RISK-015]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-029 — Fail-safe probes

## Intent

Run the fail-safe probes on REF-WIN: each of the five fail-safe cases on Claude Code and on Copilot CLI with a native
hook command (C008-REQ-303), and the same cases with a Node hook command, or the record of why a case cannot occur with
one (C008-REQ-304), produced by the methods of C008-ADR-008 and, for the blocked case, the EICAR test file (Q-probe-01).
Each record states the case and how it was produced, the hook command and its kind, the timeout in effect and its
source, and whether the host failed open or closed with its message (C008-REQ-305; C008-IF-006).

**Authoring:** P-01 or an agent session under P-01's review runs the host sessions · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/probes/` | fail-safe probe records: per host, five native cases, five Node cases or their cannot-occur records, and the timeout variants of C008-TS-309 |
| add | `spikes/c008/records/probes/evidence/` | the hosts' logs and messages per probe as `.txt` or `.json`, screenshots as images |

## Preconditions

- C008-T-015 and C008-T-024 done; `c008-stand-in` and the Rust guard of commit C built in the worktree.
- Not during the bench session of C008-T-026. **P-01 is told before the EICAR probe** (`10-strategy.md` §5), because
  Windows Security shows its detection.

## Step outline (no production code)

1. Missing executable and file that cannot start: hook entries naming a missing path, and a text file named as the
   executable (C008-ADR-008 table); the Node variants by a missing script path, and the cannot-occur record for the file
   that cannot start.
2. Blocked by Windows: write the EICAR test file at probe time into the probe repository under the hook's executable
   name, wire it, trigger the guarded call; read Defender's detection history for the detection name; the Node variant is
   a cannot-occur record (`node.exe` is a signed install). The file is never in this repository and leaves with the probe
   repository; no security setting changes (Q-probe-01).
3. Exit code 3: the Rust guard of commit C with `SDD_TEST_FAULT=hook-decision-throw`, carried as C008-ADR-008 sets per
   host and form; the host's message must show the C008-ERR-002 line; where the variable does not reach the guard, use
   `c008-stand-in --exit 3` and say so in the record. A Claude Code session with the variable set holds no other probe.
   The Node variant runs `exit-3.mjs`.
4. Timeout: `c008-stand-in --sleep` and `sleep.mjs` with the host's default timeout and with a shorter timeout set on the
   hook entry (C008-TS-309).
5. Write each record with the helper; remove the probe repositories; copy records and evidence; log the hours; commit
   by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/probes/run.ts --kind fail-safe --in <answers file> --out spikes/c008/records/probes` ends with exit 0 for each probe
- No EICAR file remains on disk after the probe (Defender's history shows it quarantined or removed), and `git status --porcelain` lists none

## Done when

- [ ] A valid fail-safe probe record exists for each Examples row of C008-TS-305, C008-TS-306, C008-TS-307 and C008-TS-309
- [ ] Progress reported
