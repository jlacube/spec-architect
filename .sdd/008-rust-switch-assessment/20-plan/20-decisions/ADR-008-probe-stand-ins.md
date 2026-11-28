---
id: "C008-ADR-008"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-008 — Fail-safe cases, stand-ins and the download of the runner build

## Context and problem

The probe kit (C008-COMP-009) must produce five fail-safe cases on Claude Code and Copilot CLI with a native hook
command (C008-REQ-303) and the same cases with a Node hook command, or say why a case cannot occur (C008-REQ-304), and
record how each case was produced (C008-REQ-305; C008-IF-006 `produced_by`). It must also run the security probe of
each native arm once as downloaded from the Windows x64 runner build (C008-REQ-306), recording whether Mark of the Web
was present (C008-REQ-307, C008-TS-312). Architecture §10 item 4 leaves to this phase how the blocked case is produced,
whether the exit-3 stand-in is the Rust guard with its test switch and how its hook entry sets the variable, and which
tool downloads the runner build; any change to REF-WIN's security settings is P-01's to approve.

## Considered options

Analysis of the stand-ins: [C008-OA-010](OA-010-probe-stand-ins.md).

- B — Real guard for exit 3, stand-in binary for the timeout (4.30, recommended).
- A — Stand-in binary for both (4.20, near tie).
- C — System executables (3.60).
- Rejected: D — script stand-ins (do not start in exec form on Windows); E — do less (violates C008-REQ-303).

## Decision outcome

Chosen: **B**, because the exit-3 case then shows the host's reaction to the guard's real fault path, the use that
C008-IF-001 Fault injection names; near-tie tie-breaker: that path's fate in a shipped guard is the migration's
question, and A's stand-in exists anyway for the timeout.

| Case | Native hook command | Node hook command |
|---|---|---|
| The executable is missing | the entry names `<scratch>/bin/missing/sdd-guard.exe`, which does not exist | the entry names a script path that does not exist |
| The file cannot be started | the entry names `sdd-guard.exe` holding text, not an executable image, so Windows refuses to start it | cannot occur: `node.exe` is the started file; the record gives that reason (C008-TS-307) |
| Windows blocks it | the EICAR antivirus test file, created at probe time and never committed, named as the hook's executable; Defender's real-time protection blocks or quarantines it; no REF-WIN security setting changes; the record notes a quarantine that came before the start (P-01, Q-probe-01: "EICAR test file (Recommended)") | cannot occur: `node.exe` is a signed system-wide install; the record gives that reason (C008-TS-307) |
| It ends with exit code 3 | the Rust guard's REF-WIN build with `SDD_TEST_FAULT=hook-decision-throw`: on Copilot CLI in the entry's `env`; in Claude Code's shell form as a prefix of the command; in Claude Code's exec form in the environment of the host process, started for that probe from a shell that sets it | `node <probes>/node/exit-3.mjs`, a script that writes one line and exits with 3 |
| It runs longer than the hook timeout | `c008-stand-in --sleep <s>` (C008-ADR-001), with the sleeps of C008-TS-309 | `node <probes>/node/sleep.mjs <s>` |

- The probe record's `produced_by` names the row's method, and for the exit-3 case the form that carried the variable;
  the host's message shows the C008-ERR-002 line, which confirms that the variable reached the guard.
- Should the variable not reach the guard in one form, that probe uses `c008-stand-in --exit 3` and its record says so.
- **Download tool.** The downloaded copy is fetched with a web browser from the run page of the Windows x64 job (the
  `c008-windows-x64` artifact, C008-ADR-006) and extracted with Windows Explorer, then checked against the SHA-256 of
  its build record (Architecture F9). This is the delivery a user would see for a one-time download (Q-packaging-01),
  and Explorer carries Mark of the Web to the extracted file; the copy built on REF-WIN has no mark, so the two
  arrivals of each arm show the effect of the mark. The `Zone.Identifier` stream is read before the first run
  (C008-TS-312).
- Stand-in files are created in the scratch project at probe time and removed with it; none is committed.

## Consequences

- Good: four of the five cases need no change to REF-WIN's settings; the exit-3 case exercises the guard's panic hook
  in a real host, which tells the migration whether a host reports an internal fault usefully.
- Bad: Claude Code's exec form needs a host start with the variable set, one more step for that probe; while it is
  set, every start of that Rust guard in that host session ends with 3, so the probe session holds no other probe.
- Risk: a browser download from GitHub needs a signed-in session for artifacts; if Explorer does not carry the mark
  on REF-WIN, the record shows its absence as read, and the probe still runs.
- Settled: the blocked case uses the EICAR test file (P-01, Q-probe-01, "EICAR test file (Recommended)"), which gives
  C008-TS-305's two blocked rows their method; no committed file holds the EICAR string in one piece (C008-RISK-014).
- Affected: C008-CON-01 (probes in a scratch project), C008-CON-05; C008-COMP-009, C008-COMP-001 (its fault seam),
  C008-COMP-008 (the artifact).
