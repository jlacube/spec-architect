---
id: "C007-PLAN-WBS"
artifact: plan/work-breakdown
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Work breakdown

Estimates: S ½ day, M 1 day, L 2 days of implementer time; waiting for P-01 and for plan usage is not in them. Milestones and demos:
`10-strategy.md` §3 and §4.

```mermaid
flowchart TB
  subgraph C007_M_01["M-01 Missing demo reported"]
    C007_T_021["T-021 relative test paths"]
    C007_T_001["T-001 rule for full plans"]
  end
  subgraph C007_M_02["M-02 Both profiles and the gate"]
    C007_T_002["T-002 every form of a full row"]
    C007_T_003["T-003 lite plans"]
    C007_T_004["T-004 open statuses and the gate"]
  end
  subgraph C007_M_03["M-03 Templates and the life of a demo row"]
    C007_T_005["T-005 plan templates"]
    C007_T_006["T-006 evidence, hash, archive"]
    C007_T_007["T-007 upgrade"]
  end
  subgraph C007_M_04["M-04 Planner writes an early demo"]
    C007_T_008["T-008 planning skill and planner"]
    C007_T_009["T-009 phase-plan skill"]
    C007_T_010["T-010 plan checks"]
    C007_T_011["T-011 planner eval cases, first sweep"]
    C007_T_012["T-012 run F"]
  end
  subgraph C007_M_05["M-05 Lite plans and revisions"]
    C007_T_013["T-013 run L"]
    C007_T_014["T-014 run R"]
  end
  subgraph C007_M_06["M-06 Critic judges the demos"]
    C007_T_015["T-015 plan rubric"]
    C007_T_016["T-016 review packets"]
    C007_T_017["T-017 blind review"]
  end
  subgraph C007_M_07["M-07 Close"]
    C007_T_018["T-018 sweep, benches, packages"]
    C007_T_019["T-019 DoD evidence"]
    C007_T_020["T-020 archive"]
  end
  C007_T_021 --> C007_T_001
  C007_T_001 --> C007_T_002
  C007_T_002 --> C007_T_003
  C007_T_003 --> C007_T_004
  C007_T_003 --> C007_T_005
  C007_T_004 --> C007_T_006
  C007_T_005 --> C007_T_007
  C007_T_005 --> C007_T_008
  C007_T_008 --> C007_T_009
  C007_T_003 --> C007_T_010
  C007_T_010 --> C007_T_011
  C007_T_004 --> C007_T_012
  C007_T_007 --> C007_T_012
  C007_T_009 --> C007_T_012
  C007_T_011 --> C007_T_012
  C007_T_012 --> C007_T_013
  C007_T_012 --> C007_T_014
  C007_T_013 --> C007_T_014
  C007_T_006 --> C007_T_015
  C007_T_007 --> C007_T_015
  C007_T_009 --> C007_T_015
  C007_T_010 --> C007_T_015
  C007_T_015 --> C007_T_016
  C007_T_016 --> C007_T_017
  C007_T_013 --> C007_T_018
  C007_T_014 --> C007_T_018
  C007_T_017 --> C007_T_018
  C007_T_018 --> C007_T_019
  C007_T_019 --> C007_T_020
```

## Tasks
| Milestone | Task | Title | Estimate | Depends on |
|---|---|---|---|---|
| C007-M-01 | C007-T-021 | Test runner passes relative paths, so the test command stays below the Windows limit | S | — |
| C007-M-01 | C007-T-001 | LINT-DEMO-001 for full plans, with its fixtures and the rebuilt bundle | M | C007-T-021 |
| C007-M-02 | C007-T-002 | Every form of a demo row in a full plan | L | C007-T-001 |
| C007-M-02 | C007-T-003 | LINT-DEMO-001 for lite plans, with the repaired lite fixtures | M | C007-T-002 |
| C007-M-02 | C007-T-004 | Open plan statuses, stale plans and the gate | M | C007-T-003 |
| C007-M-03 | C007-T-005 | Plan templates with the demo table and the Try it line | M | C007-T-003 |
| C007-M-03 | C007-T-006 | Demo evidence outside the approval hash, through the archive | M | C007-T-004 |
| C007-M-03 | C007-T-007 | Upgrade carries the checkpoint table | M | C007-T-005 |
| C007-M-04 | C007-T-008 | Planning skill and planner agent | M | C007-T-005 |
| C007-M-04 | C007-T-009 | Phase-plan skill, steps 4 and 6 | S | C007-T-008 |
| C007-M-04 | C007-T-010 | Plan checks of the planner runs on the one reader | L | C007-T-003 |
| C007-M-04 | C007-T-011 | Planner eval cases F, L and R with their cap rows, and the fixture sweep | L | C007-T-010 |
| C007-M-04 | C007-T-012 | Planner eval case F, three runs | S | C007-T-004, C007-T-007, C007-T-009, C007-T-011 |
| C007-M-05 | C007-T-013 | Planner eval case L, three runs | S | C007-T-012 |
| C007-M-05 | C007-T-014 | Planner eval case R, three runs | S | C007-T-012, C007-T-013 |
| C007-M-06 | C007-T-015 | Plan rubric items on demos, and the check that no scenario test is missing | M | C007-T-006, C007-T-007, C007-T-009, C007-T-010 |
| C007-M-06 | C007-T-016 | Blind review packets and their comparison | L | C007-T-015 |
| C007-M-06 | C007-T-017 | Blind review of the 81 rows | M | C007-T-016 |
| C007-M-07 | C007-T-018 | Eval fixture sweep, benches and host packages | S | C007-T-013, C007-T-014, C007-T-017 |
| C007-M-07 | C007-T-019 | Check run and DoD evidence on the final implementation commit | M | C007-T-018 |
| C007-M-07 | C007-T-020 | Archive CHG-007 into the living specs | S | C007-T-019 |

21 tasks, 21.5 days: 7 S, 10 M, 4 L.

## Critical path

13 tasks, 13 days by estimate:

1. C007-T-021 (S)
2. C007-T-001 (M)
3. C007-T-002 (L)
4. C007-T-003 (M)
5. C007-T-005 (M)
6. C007-T-008 (M)
7. C007-T-009 (S)
8. C007-T-015 (M)
9. C007-T-016 (L)
10. C007-T-017 (M)
11. C007-T-018 (S)
12. C007-T-019 (M)
13. C007-T-020 (S)

The path through the paid runs (C007-T-010, C007-T-011, then C007-T-012, C007-T-013 and C007-T-014 one after the other) has 12 days. By the clock it can become
the longest one: each stop of the stop rule waits for P-01 (`10-strategy.md` §1).
