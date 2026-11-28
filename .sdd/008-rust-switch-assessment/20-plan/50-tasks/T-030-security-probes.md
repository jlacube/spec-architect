---
id: "C008-T-030"
title: "Security probes"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-09"
status: todo
depends_on: [C008-T-015, C008-T-024, C008-T-027]
implements: [C008-REQ-306, C008-REQ-307]
satisfies_ac: [C008-AC-306.1, C008-AC-307.1]
verified_by: [C008-TC-310, C008-TC-311, C008-TC-312, C008-TC-313]
components: [C008-COMP-009]
risk_refs: [C008-RISK-002, C008-RISK-022]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-030 — Security probes

## Intent

Run the four security probes on REF-WIN: the unsigned Rust guard and the unsigned Bun arm, each once as built on REF-WIN
at commit C and once as downloaded from the Windows x64 runner build of commit C (C008-REQ-306). The download is made with
a web browser from the run page and extracted with Windows Explorer, then checked against the SHA-256 of its build record
(C008-ADR-008, Download tool). Each record states the executable, its arrival and Mark of the Web, the Smart App Control
state, what Defender, SmartScreen and Smart App Control did with any detection name, and whether it ran (C008-REQ-307).

**Authoring:** agent session under P-01's review; P-01 makes the browser download if the implementer has no signed-in
session (`10-strategy.md` §5) · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/probes/` | four security probe records, or the build record "not-built" named for an arrival whose build failed |
| add | `spikes/c008/records/probes/evidence/` | the `Zone.Identifier` stream of each executable before its first run, the controls' messages, screenshots |

## Preconditions

- C008-T-015, C008-T-024 and C008-T-027 done; the `c008-windows-x64` artifact of the measured run is within its retention.
- No security setting of REF-WIN changes (C008-COMP-009; Q-probe-01).

## Step outline (no production code)

1. Built on REF-WIN: copy each executable from the worktree's `spikes/c008/out/measured/` to a new folder under the
   temporary folder; read its `Zone.Identifier` stream (`Get-Item -Stream Zone.Identifier`), expected absent.
2. Downloaded: download the `c008-windows-x64` artifact in a browser, extract it with Explorer into a new folder; check
   each executable's SHA-256 against its runner build record; read its `Zone.Identifier` stream before the first run.
3. Run each executable once with a guard form and an allow input of the kit; observe and record the reactions of the
   three controls, with detection names from Defender's history.
4. Write the records with the helper; delete the copies; copy records and evidence; log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/probes/run.ts --kind security --in <answers file> --out spikes/c008/records/probes` ends with exit 0 for each probe
- `Get-FileHash -Algorithm SHA256` of each downloaded executable equals the SHA-256 of its runner build record

## Done when

- [ ] A valid security probe record exists for each Examples row of C008-TS-310, or the build record "not-built" in its place, each with the Mark of the Web reading taken before the first run
- [ ] Progress reported
