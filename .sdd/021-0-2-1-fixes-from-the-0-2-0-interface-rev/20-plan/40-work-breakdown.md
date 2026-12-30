---
id: "C021-PLAN-WBS"
artifact: plan/work-breakdown
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Work breakdown

Milestones, demos and paid runs: `10-strategy.md` §3 to §5.

```mermaid
flowchart TB
  subgraph C021_M_01["M-01 Phase values and pack place"]
    C021_T_013["T-013 test runner in batches"]
    C021_T_001["T-001 phase values, pack label"]
  end
  subgraph C021_M_02["M-02 Stop and revise"]
    C021_T_002["T-002 status check, phase of a Stop"]
  end
  subgraph C021_M_03["M-03 Figures during a correction"]
    C021_T_003["T-003 suspended window"]
    C021_T_004["T-004 benchmark"]
  end
  subgraph C021_M_04["M-04 Overlap notices"]
    C021_T_005["T-005 overlap check, archive warning"]
    C021_T_006["T-006 overlap line at the gates"]
  end
  subgraph C021_M_05["M-05 Release commit with its evidence"]
    C021_T_007["T-007 release commit"]
    C021_T_008["T-008 DoD evidence"]
  end
  subgraph C021_M_06["M-06 Release 0.2.1"]
    C021_T_009["T-009 packages, free checks"]
    C021_T_010["T-010 paid checks"]
    C021_T_011["T-011 publish with P-01"]
  end
  subgraph C021_M_07["M-07 Close"]
    C021_T_012["T-012 archive"]
  end
  C021_T_013 --> C021_T_001
  C021_T_001 --> C021_T_002
  C021_T_002 --> C021_T_003
  C021_T_003 --> C021_T_004
  C021_T_003 --> C021_T_005
  C021_T_005 --> C021_T_006
  C021_T_004 --> C021_T_007
  C021_T_006 --> C021_T_007
  C021_T_007 --> C021_T_008
  C021_T_008 --> C021_T_009
  C021_T_009 --> C021_T_010
  C021_T_010 --> C021_T_011
  C021_T_011 --> C021_T_012
```

## Tasks

| Milestone | Task | Title | Estimate | Depends on |
|---|---|---|---|---|
| C021-M-01 | C021-T-013 | Run the test files in batches, so that the test command stays below the Windows limit | L | — |
| C021-M-01 | C021-T-001 | Refuse unknown phase values everywhere and keep packs in their folder (D1) | M | C021-T-013 |
| C021-M-02 | C021-T-002 | Stop under the current phase, once; no revise of a stopped or archived change (D3, D4) | L | C021-T-001 |
| C021-M-03 | C021-T-003 | Show the figures of a later phase while an earlier one is corrected (D2) | M | C021-T-002 |
| C021-M-03 | C021-T-004 | Benchmark the figures of a suspended window against the 0.2.0 CLI | S | C021-T-003 |
| C021-M-04 | C021-T-005 | Overlap check, its warning at the archive and the archive command text | M | C021-T-003 |
| C021-M-04 | C021-T-006 | Overlap line in the gate summary of the spec and of the plan | M | C021-T-005 |
| C021-M-05 | C021-T-007 | Release commit 0.2.1: changelog, Copilot install notes and version | M | C021-T-004, C021-T-006 |
| C021-M-05 | C021-T-008 | Evidence of the Definition of Done on the release commit | L | C021-T-007 |
| C021-M-06 | C021-T-009 | Package 0.2.1 once and pass the free release checks | M | C021-T-008 |
| C021-M-06 | C021-T-010 | Paid release checks: one Stop session, the Copilot runs and the VS Code checklist | L | C021-T-009 |
| C021-M-06 | C021-T-011 | Publish 0.2.1 with P-01 and check the published packages | S | C021-T-010 |
| C021-M-07 | C021-T-012 | Record the waived results of CHG-004, hand over to CHG-010 and archive CHG-021 | S | C021-T-011 |

## Critical path

1. C021-T-013 → C021-T-001 → C021-T-002 → C021-T-003 → C021-T-005 → C021-T-006 → C021-T-007 → C021-T-008 → C021-T-009 → C021-T-010 →
   C021-T-011 → C021-T-012.
2. C021-T-004 is the only task beside it. With one implementer it runs between C021-T-003 and C021-T-005, so that the demo of C021-M-03 comes
   before the work on C021-M-04.

## Estimates

The implementer is an AI session, so the sizes are hours of such a session, not days of a person: **S** up to 45 minutes, **M** 45 to 90
minutes, **L** more than 90 minutes. P-01's waiting time is not included, except where the table says so.

**Basis:** the times between the in-progress commit and the commit of the finished work, read from git for tasks of the same kind, done by the
same kind of implementer.

| Work | Estimate | Basis | Confidence |
|---|---|---|---|
| C021-T-013 | 1½ to 2 h | two runs of the full check, one before and one after the edit, of about 39 min each (`docs/release-0.2.0-evidence.md`); for the edit itself no time of a like task is recorded | low |
| C021-T-001 to C021-T-006, code and tests | 5 to 7½ h | ten code tasks of CHG-004 took 43 to 106 min each, seven tasks of CHG-020 39 to 66 min each | medium |
| C021-T-007 and C021-T-008 | 3 to 4 h | final commit of CHG-004 52 min, its evidence 2 h 28 min; the full check alone about 39 min | medium |
| C021-T-009, C021-T-011, C021-T-012 | 2 to 3 h together | only single steps are recorded, such as the archives of CHG-004 and CHG-020 with a few minutes each | low |
| C021-T-010 without the checklist | about 45 min | the Copilot runner about 30 min, the Stop session about 2.5 min | medium |
| C021-T-010, VS Code checklist | up to about 10 h from start to end | the checklist of 0.2.0, whose record includes P-01's waiting time and does not separate it | low |

Together about 12 to 17 hours of work without the checklist, plus up to about 10 hours elapsed for the checklist. Defects, a new release commit
and a new installation of the tested host versions are not included.
