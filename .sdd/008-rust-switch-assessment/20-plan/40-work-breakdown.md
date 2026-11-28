---
id: "C008-PLAN-WBS"
artifact: plan/work-breakdown
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Work breakdown

Estimates are size ceilings of implementer time: S ½ day, M 1 day, L 2 days. Waiting for P-01, for CHG-004's corpus
tasks (C004-T-011 to C004-T-013), for runner jobs and for gates is not in them. The six port tasks C008-T-016 to
C008-T-021 add up to 8 days at their ceilings; their hours are bounded by the 45-hour time box and the 90-hour stop of
`10-strategy.md` §1 rule 1 (box count), not by these estimates. C008-T-022 stops under its limit of 16 hours of
`mcp_server`, its L ceiling, overrun at most by its last session's stated overrun (Q-stretch-01; rule 1, Taking a limit). Milestones, rules and demos: `10-strategy.md` §1, §3 and §4.

```mermaid
flowchart TB
  subgraph C008_M_01["M-01 Parity driver on stub arms"]
    C008_T_001["T-001 spike folder, README, hours log"]
    C008_T_002["T-002 tool library, driver run path"]
    C008_T_003["T-003 commit check, cleanup, whole corpus"]
  end
  subgraph C008_M_02["M-02 Rust guard test suite ready"]
    C008_T_004["T-004 suite engine and record"]
    C008_T_005["T-005 row table on the Node reference"]
  end
  subgraph C008_M_03["M-03 Spike bench"]
    C008_T_006["T-006 warm runs, session, records"]
    C008_T_007["T-007 cold runs on fresh copies"]
  end
  subgraph C008_M_04["M-04 Builds and runner workflow proven"]
    C008_T_008["T-008 REF-WIN build step, Bun pin"]
    C008_T_009["T-009 licence check module"]
    C008_T_010["T-010 runner workflow"]
    C008_T_011["T-011 runner dry run, push 1"]
  end
  subgraph C008_M_05["M-05 Report, effort and probe tooling"]
    C008_T_012["T-012 decision step, record checks"]
    C008_T_013["T-013 report rendering"]
    C008_T_014["T-014 effort recorder"]
    C008_T_015["T-015 probe kit"]
  end
  subgraph C008_M_06["M-06 Rust guard port ended"]
    C008_T_016["T-016 workspace, binary shell"]
    C008_T_017["T-017 JSON reader, strings, input"]
    C008_T_018["T-018 Node path and fs rules"]
    C008_T_019["T-019 path guard decision"]
    C008_T_020["T-020 bash guard decision"]
    C008_T_021["T-021 parity loop, CHG-004 rows, end"]
  end
  subgraph C008_M_07["M-07 Stretch step decided"]
    C008_T_022["T-022 Rust sdd-mcp server or not reached"]
  end
  subgraph C008_M_08["M-08 Measured runs at commit C"]
    C008_T_023["T-023 freeze, measurement worktree"]
    C008_T_024["T-024 REF-WIN builds, test report"]
    C008_T_025["T-025 REF-WIN parity, guard test record"]
    C008_T_026["T-026 REF-WIN bench session"]
    C008_T_027["T-027 measured runner run, push 2"]
  end
  subgraph C008_M_09["M-09 Probes recorded"]
    C008_T_028["T-028 launch probes"]
    C008_T_029["T-029 fail-safe probes"]
    C008_T_030["T-030 security probes"]
    C008_T_031["T-031 OpenCode probes or not reached"]
  end
  subgraph C008_M_10["M-10 Report reviewed and decided"]
    C008_T_032["T-032 effort record"]
    C008_T_033["T-033 summary and report"]
    C008_T_034["T-034 review records of the measures"]
    C008_T_035["T-035 review records of the report"]
    C008_T_036["T-036 go/no-go, final DoD evidence"]
  end
  subgraph C008_M_11["M-11 Close"]
    C008_T_037["T-037 archive CHG-008"]
  end
  C008_T_001 --> C008_T_002
  C008_T_002 --> C008_T_003
  C008_T_002 --> C008_T_004
  C008_T_004 --> C008_T_005
  C008_T_002 --> C008_T_006
  C008_T_006 --> C008_T_007
  C008_T_002 --> C008_T_008
  C008_T_002 --> C008_T_009
  C008_T_003 --> C008_T_010
  C008_T_006 --> C008_T_010
  C008_T_008 --> C008_T_010
  C008_T_009 --> C008_T_010
  C008_T_010 --> C008_T_011
  C008_T_016 --> C008_T_011
  C008_T_002 --> C008_T_012
  C008_T_012 --> C008_T_013
  C008_T_009 --> C008_T_014
  C008_T_002 --> C008_T_015
  C008_T_005 --> C008_T_016
  C008_T_016 --> C008_T_017
  C008_T_016 --> C008_T_018
  C008_T_017 --> C008_T_019
  C008_T_018 --> C008_T_019
  C008_T_017 --> C008_T_020
  C008_T_018 --> C008_T_020
  C008_T_003 --> C008_T_021
  C008_T_019 --> C008_T_021
  C008_T_020 --> C008_T_021
  C008_T_021 --> C008_T_022
  C008_T_007 --> C008_T_023
  C008_T_011 --> C008_T_023
  C008_T_013 --> C008_T_023
  C008_T_014 --> C008_T_023
  C008_T_015 --> C008_T_023
  C008_T_022 --> C008_T_023
  C008_T_023 --> C008_T_024
  C008_T_024 --> C008_T_025
  C008_T_025 --> C008_T_026
  C008_T_023 --> C008_T_027
  C008_T_015 --> C008_T_028
  C008_T_024 --> C008_T_028
  C008_T_015 --> C008_T_029
  C008_T_024 --> C008_T_029
  C008_T_015 --> C008_T_030
  C008_T_024 --> C008_T_030
  C008_T_027 --> C008_T_030
  C008_T_015 --> C008_T_031
  C008_T_024 --> C008_T_031
  C008_T_024 --> C008_T_032
  C008_T_027 --> C008_T_032
  C008_T_026 --> C008_T_033
  C008_T_028 --> C008_T_033
  C008_T_029 --> C008_T_033
  C008_T_030 --> C008_T_033
  C008_T_031 --> C008_T_033
  C008_T_032 --> C008_T_033
  C008_T_033 --> C008_T_034
  C008_T_033 --> C008_T_035
  C008_T_034 --> C008_T_036
  C008_T_035 --> C008_T_036
  C008_T_036 --> C008_T_037
```

External precondition, outside the graph (`depends_on` names tasks of this change only): C008-T-021 starts its last
step, the CHG-004 writing rows and the dev-parity check, only when C004-T-013 is done (`10-strategy.md` §1 rule 3).

## Tasks

| Milestone | Task | Title | Estimate | Depends on |
|---|---|---|---|---|
| C008-M-01 | C008-T-001 | Spike folder, README, ignore rules and hours log | S | — |
| C008-M-01 | C008-T-002 | Shared tool library and parity driver run path | L | C008-T-001 |
| C008-M-01 | C008-T-003 | Commit check, fixture cleanup and whole-corpus runs of the parity driver | M | C008-T-002 |
| C008-M-02 | C008-T-004 | Rust guard test suite engine and guard test record | M | C008-T-002 |
| C008-M-02 | C008-T-005 | Row table of the Rust guard tests, checked on the Node reference | M | C008-T-004 |
| C008-M-03 | C008-T-006 | Spike bench: warm runs, session state and timing records | L | C008-T-002 |
| C008-M-03 | C008-T-007 | Spike bench: cold runs on fresh copies | M | C008-T-006 |
| C008-M-04 | C008-T-008 | REF-WIN build step, Bun pin and build records | M | C008-T-002 |
| C008-M-04 | C008-T-009 | Licence check from `cargo metadata` | M | C008-T-002 |
| C008-M-04 | C008-T-010 | Runner workflow `c008-spike.yml` | M | C008-T-003, C008-T-006, C008-T-008, C008-T-009 |
| C008-M-04 | C008-T-011 | Runner dry run (push approval 1) | S | C008-T-010, C008-T-016 |
| C008-M-05 | C008-T-012 | Report generator: record checks, conditions and conclusion | L | C008-T-002 |
| C008-M-05 | C008-T-013 | Report generator: summary and generated report parts | M | C008-T-012 |
| C008-M-05 | C008-T-014 | Effort recorder | M | C008-T-009 |
| C008-M-05 | C008-T-015 | Probe kit and probe-record helper | M | C008-T-002 |
| C008-M-06 | C008-T-016 | Cargo workspace, guard binary shell and stand-in | M | C008-T-005 |
| C008-M-06 | C008-T-017 | JSON reader, ECMAScript strings and hook input | M | C008-T-016 |
| C008-M-06 | C008-T-018 | Node path and file-system rules in Rust | L | C008-T-016 |
| C008-M-06 | C008-T-019 | Path guard decision | M | C008-T-017, C008-T-018 |
| C008-M-06 | C008-T-020 | Bash guard decision | L | C008-T-017, C008-T-018 |
| C008-M-06 | C008-T-021 | Parity loop, CHG-004 writing rows and end of the port | M | C008-T-003, C008-T-019, C008-T-020 |
| C008-M-07 | C008-T-022 | Stretch step: Rust sdd-mcp server, or the not-reached record | L | C008-T-021 |
| C008-M-08 | C008-T-023 | Freeze the comparison commit and create the measurement worktree | S | C008-T-007, C008-T-011, C008-T-013, C008-T-014, C008-T-015, C008-T-022 |
| C008-M-08 | C008-T-024 | REF-WIN builds and spike test report at commit C | M | C008-T-023 |
| C008-M-08 | C008-T-025 | REF-WIN parity runs and guard test record | M | C008-T-024 |
| C008-M-08 | C008-T-026 | REF-WIN bench session: warm and cold runs | M | C008-T-025 |
| C008-M-08 | C008-T-027 | Measured runner run and runner records (push approval 2) | S | C008-T-023 |
| C008-M-09 | C008-T-028 | Launch probes | M | C008-T-015, C008-T-024 |
| C008-M-09 | C008-T-029 | Fail-safe probes | M | C008-T-015, C008-T-024 |
| C008-M-09 | C008-T-030 | Security probes | S | C008-T-015, C008-T-024, C008-T-027 |
| C008-M-09 | C008-T-031 | OpenCode probes, or the not-reached record | S | C008-T-015, C008-T-024 |
| C008-M-10 | C008-T-032 | Effort record at the comparison commit | S | C008-T-024, C008-T-027 |
| C008-M-10 | C008-T-033 | Assessment summary and report | M | C008-T-026, C008-T-028, C008-T-029, C008-T-030, C008-T-031, C008-T-032 |
| C008-M-10 | C008-T-034 | Review records of the measures | M | C008-T-033 |
| C008-M-10 | C008-T-035 | Review records of the report | M | C008-T-033 |
| C008-M-10 | C008-T-036 | Go/no-go record and final DoD evidence | S | C008-T-034, C008-T-035 |
| C008-M-11 | C008-T-037 | Archive CHG-008 into the living specs | S | C008-T-036 |

Total: 37 tasks; 9 S, 22 M, 6 L; 38.5 days at the ceilings, of which C008-T-022 (2 days) runs only when the stretch step
is reached.

## Critical path

The longest chain by estimate, 19 days (17 days when the stretch step is not reached), in dependency order:

1. C008-T-001 (S)
2. C008-T-002 (L)
3. C008-T-004 (M)
4. C008-T-005 (M)
5. C008-T-016 (M)
6. C008-T-018 (L)
7. C008-T-020 (L)
8. C008-T-021 (M)
9. C008-T-022 (L)
10. C008-T-023 (S)
11. C008-T-024 (M)
12. C008-T-025 (M)
13. C008-T-026 (M)
14. C008-T-033 (M)
15. C008-T-034 (M)
16. C008-T-036 (S)
17. C008-T-037 (S)

C008-T-035 runs beside C008-T-034 with the same estimate. In the calendar the external wait for C004-T-013 can make
C008-T-021 the gating task; every tool task (C008-M-01 to C008-M-05) has slack against the port.
