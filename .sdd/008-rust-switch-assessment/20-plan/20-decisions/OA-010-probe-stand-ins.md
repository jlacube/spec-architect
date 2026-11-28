---
id: "C008-OA-010"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "Stand-ins of the fail-safe probes"
---

# C008-OA-010 — Stand-ins of the fail-safe probes

## Problem

Decide what the native hook command names in the fail-safe cases "it ends with exit code 3" and "it runs longer than
the hook timeout in effect" (C008-REQ-303; C008-TS-305, C008-TS-309), and with that whether the exit-3 stand-in is the
Rust guard with its test switch (Architecture §10 item 4; C008-IF-001 Fault injection, "Who sets it"). The host sees a
start failure, an exit code or the run time, not which native arm caused it, so one probe per case serves both native
arms (C008-REQ-303, rationale).

Binding: every case runs on Claude Code and Copilot CLI with a native hook command (C008-REQ-303, Must) and is recorded
with how it was produced (C008-REQ-305; C008-IF-006 `produced_by`); probes run in a scratch project on REF-WIN
(C008-COMP-009). Claude Code's command hook has an exec form (`command` with `args`, no shell) and a shell form (Git
Bash on Windows), and in exec form on Windows a `.cmd` or `.bat` file does not start (C008-R-001 §A); a Copilot CLI hook
entry has `exec`, `bash`, `powershell` and `command` fields and an `env` field (C008-R-001 §B). `sdd guard-path` reads no
`SDD_TEST_FAULT`, so a Node hook command needs its own stand-in for exit 3 (C008-IF-001 Fault injection).

Out of scope: the cases "the executable is missing" and "the file cannot be started" (produced without a stand-in, see
C008-ADR-008); the case "Windows blocks it", whose production may change REF-WIN's security settings and is P-01's to
decide (Architecture §10 item 4); the download tool of the security probe (C008-ADR-008).

## Criteria

| Criterion | Weight |
|---|---|
| Realism: the host sees what the real guard would give (exit 3 with the C008-ERR-002 line; a native process that outlives the timeout) | 30% |
| One stand-in for both launch forms on both hosts | 25% |
| Little extra code and no change to REF-WIN's settings | 20% |
| Deterministic and repeatable: exact exit code and sleep, no dependence on a shell profile or a slow interpreter start | 25% |

## Candidates

- **A — Stand-in binary:** a small Rust binary of the spike workspace with `--exit <n>` and `--sleep <s>` serves both
  cases.
- **B — Real guard for exit 3, stand-in for the timeout:** the Rust guard with `SDD_TEST_FAULT=hook-decision-throw`
  produces exit 3 through its real fault path; the stand-in binary of A serves the timeout only.
- **C — System executables:** `cmd.exe /d /c exit 3` and `powershell.exe -NoProfile -Command Start-Sleep -Seconds <s>`.
- **D — Script stand-ins:** a `.cmd` or `.ps1` file named directly as the hook command.
- **E — Do less:** produce only the cases that need no stand-in and record the others as not produced.

## Scores

| Candidate | Realism | Both forms, both hosts | Little code, no settings change | Deterministic | Weighted |
|---|---|---|---|---|---|
| A — Stand-in binary | 3 | 5 | 4 | 5 | 4.20 |
| B — Real guard for exit 3, stand-in for the timeout | 5 | 4 | 4 | 4 | 4.30 |
| C — System executables | 2 | 5 | 5 | 3 | 3.60 |
| D — Script stand-ins | 2 | 1 | 5 | 3 | 2.60 |
| E — Do less | 1 | 5 | 5 | 5 | 3.80 |

- **A.** Exact and form-independent; realism 3: the exit-3 line is the stand-in's, not the guard's panic path.
- **B.** Exit 3 comes from the guard's own panic hook, with the C008-ERR-002 line the host would show for a real fault
  (5). Forms 4: a Copilot CLI entry sets the variable in `env` and Claude Code's shell form can prefix it, but Claude
  Code's exec form cannot set a variable on the entry, so that probe starts the host with the variable in its
  environment (`sdd guard-path` of the Node hook command reads no switch, so it is unaffected). Deterministic 4: the
  probe must confirm the variable reached the guard (the host's message shows the line).
- **C.** No code, but system binaries signed by Microsoft stand in for an unsigned guard, and PowerShell's start-up
  and profile add time and variance to a timeout case (3).
- **D.** A `.cmd` file does not start in exec form on Windows (C008-R-001 §A), so one script cannot serve both forms.
- **E.** Violates C008-REQ-303, a Must requirement; scored only for completeness.

## Sensitivity

B leads A by 0.10, a near tie. A passes B if determinism weighs more than realism (for example realism 20%,
determinism 35%: A 4.40, B 4.20); that would favour a stand-in whose exit line is not the guard's over the fault path
a shipped guard would take. Lowering B's forms score to 3 (should Claude Code's exec form need a host restart per
probe) gives B 4.05 and makes A first.

## Presented

1. B — Real guard for exit 3, stand-in for the timeout (Recommended)
2. A — Stand-in binary
3. C — System executables

## Recommendation

**B**, because the exit-3 case then shows what a host does with the guard's real fault path, the use C008-IF-001
Fault injection names for this seam. Near-tie tie-breaker against A: B tests the very path whose fate in a shipped
guard the migration change decides (keep or drop the switch, C008-IF-001 Fault injection, Limit), and A's stand-in is
built anyway for the timeout case, so falling back to A for one form costs nothing.

## Rejected

- D — Script stand-ins: a `.cmd` file does not start in Claude Code's exec form on Windows (C008-R-001 §A).
- E — Do less: violates C008-REQ-303.
