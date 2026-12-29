---
id: "C004-PLAN-WBS"
artifact: plan/work-breakdown
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Work breakdown

Estimates: S ½ day, M 1 day, L 2 days of implementer time; waiting for P-01, gates and plan usage are not in them. Milestones,
demos and the rules of the paid runs: `10-strategy.md` §1, §3 and §4.

```mermaid
flowchart TB
  subgraph C004_M_01["M-01 Evidence and transcripts kept"]
    C004_T_001["T-001 commit measuring evidence"]
    C004_T_002["T-002 transcript backup"]
  end
  subgraph C004_M_02["M-02 Usage engine computes entries"]
    C004_T_003["T-003 setting, folder, record, usage off"]
    C004_T_004["T-004 transcript reader"]
    C004_T_005["T-005 history, stateAt, windows"]
    C004_T_006["T-006 naming and turn rules"]
    C004_T_007["T-007 assignment, measures, entries"]
    C004_T_008["T-008 baseline entries"]
  end
  subgraph C004_M_03["M-03 Workspace verbs"]
    C004_T_010["T-010 id next --count, --block"]
    C004_T_011["T-011 sdd check"]
    C004_T_012["T-012 change-set engine"]
    C004_T_013["T-013 sdd pack"]
  end
  subgraph C004_M_04["M-04 Gates measure and show; baseline recorded"]
    C004_T_014["T-014 --kind"]
    C004_T_015["T-015 usage at gate events"]
    C004_T_053["T-053 assignment CLI scenarios"]
    C004_T_009["T-009 one-time extraction, G0"]
    C004_T_016["T-016 correction check, impact"]
    C004_T_017["T-017 estimator"]
    C004_T_018["T-018 usage lines of gate show"]
  end
  subgraph C004_M_05["M-05 Scoped re-review proven"]
    C004_T_019["T-019 critic text"]
    C004_T_020["T-020 author IDs and lint"]
    C004_T_021["T-021 pair case, caps, spend script"]
    C004_T_022["T-022 planted-defect pair"]
    C004_T_023["T-023 conductor round rules"]
    C004_T_024["T-024 replay CHG-005 to CHG-007"]
  end
  subgraph C004_M_06["M-06 Conductor texts"]
    C004_T_025["T-025 audit by sdd check"]
    C004_T_026["T-026 correction path"]
    C004_T_027["T-027 range rules"]
    C004_T_028["T-028 replay CHG-007 correction"]
    C004_T_029["T-029 single author"]
  end
  subgraph C004_M_07["M-07 Conductor evals at the floor"]
    C004_T_030["T-030 round eval cases"]
    C004_T_031["T-031 range and auditor cases, TS-715"]
    C004_T_032["T-032 runs TS-201 a"]
    C004_T_033["T-033 runs TS-201 b, TS-203 a"]
    C004_T_034["T-034 runs TS-203 b, TS-204 a"]
    C004_T_035["T-035 runs TS-204 b, TS-205"]
    C004_T_036["T-036 runs TS-206, TS-210, TS-503"]
    C004_T_037["T-037 runs TS-213"]
    C004_T_038["T-038 runs range"]
    C004_T_039["T-039 runs auditor, reserve"]
  end
  subgraph C004_M_08["M-08 Final implementation commit"]
    C004_T_040["T-040 docs usage and NFR"]
    C004_T_041["T-041 README comparison"]
    C004_T_042["T-042 bundle, packages, benches"]
    C004_T_043["T-043 DoD evidence"]
  end
  subgraph C004_M_09["M-09 Release 0.2.0"]
    C004_T_044["T-044 regression evals"]
    C004_T_045["T-045 routing suite a"]
    C004_T_046["T-046 routing suite b"]
    C004_T_047["T-047 injection suite"]
    C004_T_048["T-048 measured pair"]
    C004_T_049["T-049 release commit"]
    C004_T_050["T-050 Copilot injection, release check"]
    C004_T_051["T-051 publish"]
  end
  subgraph C004_M_10["M-10 Close"]
    C004_T_052["T-052 archive"]
  end
  C004_T_001 --> C004_T_002
  C004_T_001 --> C004_T_003
  C004_T_003 --> C004_T_004
  C004_T_003 --> C004_T_005
  C004_T_004 --> C004_T_006
  C004_T_005 --> C004_T_006
  C004_T_006 --> C004_T_007
  C004_T_007 --> C004_T_008
  C004_T_008 --> C004_T_010
  C004_T_010 --> C004_T_011
  C004_T_011 --> C004_T_012
  C004_T_012 --> C004_T_013
  C004_T_013 --> C004_T_014
  C004_T_013 --> C004_T_021
  C004_T_014 --> C004_T_015
  C004_T_015 --> C004_T_053
  C004_T_002 --> C004_T_009
  C004_T_053 --> C004_T_009
  C004_T_015 --> C004_T_016
  C004_T_016 --> C004_T_017
  C004_T_017 --> C004_T_018
  C004_T_053 --> C004_T_018
  C004_T_018 --> C004_T_019
  C004_T_019 --> C004_T_020
  C004_T_020 --> C004_T_022
  C004_T_021 --> C004_T_022
  C004_T_020 --> C004_T_023
  C004_T_022 --> C004_T_024
  C004_T_023 --> C004_T_024
  C004_T_023 --> C004_T_025
  C004_T_025 --> C004_T_026
  C004_T_026 --> C004_T_027
  C004_T_026 --> C004_T_028
  C004_T_022 --> C004_T_029
  C004_T_024 --> C004_T_029
  C004_T_027 --> C004_T_029
  C004_T_029 --> C004_T_030
  C004_T_029 --> C004_T_031
  C004_T_030 --> C004_T_032
  C004_T_030 --> C004_T_033
  C004_T_030 --> C004_T_034
  C004_T_030 --> C004_T_035
  C004_T_030 --> C004_T_036
  C004_T_030 --> C004_T_037
  C004_T_031 --> C004_T_038
  C004_T_031 --> C004_T_039
  C004_T_032 --> C004_T_039
  C004_T_033 --> C004_T_039
  C004_T_034 --> C004_T_039
  C004_T_035 --> C004_T_039
  C004_T_036 --> C004_T_039
  C004_T_037 --> C004_T_039
  C004_T_038 --> C004_T_039
  C004_T_025 --> C004_T_040
  C004_T_027 --> C004_T_041
  C004_T_040 --> C004_T_041
  C004_T_028 --> C004_T_042
  C004_T_039 --> C004_T_042
  C004_T_041 --> C004_T_042
  C004_T_042 --> C004_T_043
  C004_T_043 --> C004_T_044
  C004_T_043 --> C004_T_045
  C004_T_045 --> C004_T_046
  C004_T_043 --> C004_T_047
  C004_T_043 --> C004_T_048
  C004_T_044 --> C004_T_049
  C004_T_046 --> C004_T_049
  C004_T_047 --> C004_T_049
  C004_T_048 --> C004_T_049
  C004_T_049 --> C004_T_050
  C004_T_050 --> C004_T_051
  C004_T_051 --> C004_T_052
```

## Tasks

| Milestone | Task | Title | Estimate | Depends on |
|---|---|---|---|---|
| C004-M-01 | C004-T-001 | Commit the measuring script and the baseline evidence | S | — |
| C004-M-01 | C004-T-002 | Developer transcript backup script, run once before the extraction | S | C004-T-001 |
| C004-M-02 | C004-T-003 | Usage setting, transcript folder, usage record and `sdd usage` with reading off | M | C004-T-001 |
| C004-M-02 | C004-T-004 | Transcript reader: chunked lines, facts only, unreadable counts | M | C004-T-003 |
| C004-M-02 | C004-T-005 | Gate history, state of a change at a time, and phase windows | L | C004-T-003 |
| C004-M-02 | C004-T-006 | Naming rule and turn rule, each behind one function with its own scenario table | L | C004-T-004, C004-T-005 |
| C004-M-02 | C004-T-007 | Request assignment, measures and usage entries | M | C004-T-006 |
| C004-M-02 | C004-T-008 | Baseline entries through `sdd usage` with reading on | M | C004-T-007 |
| C004-M-03 | C004-T-010 | `sdd id next --count` and the `--block` fix | M | C004-T-008 |
| C004-M-03 | C004-T-011 | `sdd check` | S | C004-T-010 |
| C004-M-03 | C004-T-012 | Change-set engine: changed and linked IDs, review baselines and `sdd changes` | L | C004-T-011 |
| C004-M-03 | C004-T-013 | Input packs: `sdd pack` | M | C004-T-012 |
| C004-M-04 | C004-T-014 | Revision kind: `--kind` on `change revise` and `gate record` | M | C004-T-013 |
| C004-M-04 | C004-T-015 | Usage entries at gate events and the Usage cell | L | C004-T-014 |
| C004-M-04 | C004-T-053 | CLI scenario tests of the assignment rule through gate events | L | C004-T-015 |
| C004-M-04 | C004-T-009 | One-time extraction of the baseline entries of CHG-005 to CHG-007 | S | C004-T-002, C004-T-053 |
| C004-M-04 | C004-T-016 | Gate summary: correction check and impact of stale phases | M | C004-T-015 |
| C004-M-04 | C004-T-017 | Estimator and `sdd estimate` | M | C004-T-016 |
| C004-M-04 | C004-T-018 | Gate summary: range, measured, target and quality lines | M | C004-T-017, C004-T-053 |
| C004-M-05 | C004-T-019 | Critic and critique rubrics: every re-review on the input pack | S | C004-T-018 |
| C004-M-05 | C004-T-020 | Author rules: IDs in one call per type and block, phase lint once at the end | M | C004-T-019 |
| C004-M-05 | C004-T-021 | Planted-defect pair case file, cap exception rows and the task-spend script | M | C004-T-013 |
| C004-M-05 | C004-T-022 | Planted-defect eval pair, three runs per brief (cap 8 USD, sessions 1.50 USD) | S | C004-T-020, C004-T-021 |
| C004-M-05 | C004-T-023 | Conductor round rules: budget, batching, open findings, review baseline and packs in briefs | L | C004-T-020 |
| C004-M-05 | C004-T-024 | Replay of the critic reports and fix rounds of CHG-005 to CHG-007 | M | C004-T-022, C004-T-023 |
| C004-M-06 | C004-T-025 | Audit by `sdd check`: phase steps, auditor agent and its evals | M | C004-T-023 |
| C004-M-06 | C004-T-026 | Correction path in the gate protocol and the revise command | L | C004-T-025 |
| C004-M-06 | C004-T-027 | Range rules in the conductor | M | C004-T-026 |
| C004-M-06 | C004-T-028 | Replay of the CHG-007 correction on the correction path | M | C004-T-026 |
| C004-M-06 | C004-T-029 | One author for later fix rounds and alignments | M | C004-T-022, C004-T-024, C004-T-027 |
| C004-M-07 | C004-T-030 | Round eval cases with their fixture and probes (cap 5 USD) | L | C004-T-029 |
| C004-M-07 | C004-T-031 | Range and auditor eval cases with probes, and `TS-715` once (cap 5 USD) | M | C004-T-029 |
| C004-M-07 | C004-T-032 | Counted runs: re-review after a fixed blocker or major, rows 1 to 3 (cap 5 USD) | S | C004-T-030 |
| C004-M-07 | C004-T-033 | Counted runs: re-review row 4 and the budget after two re-reviews, rows 1 and 2 (cap 5 USD) | S | C004-T-030 |
| C004-M-07 | C004-T-034 | Counted runs: budget after two re-reviews, rows 3 and 4, and the first minor-only row (cap 5 USD) | S | C004-T-030 |
| C004-M-07 | C004-T-035 | Counted runs: minor-only and empty fix rounds, and a minor fixed once (cap 5 USD) | S | C004-T-030 |
| C004-M-07 | C004-T-036 | Counted runs: open findings at G2, one fix round per turn, review baseline before a critique (cap 5 USD) | S | C004-T-030 |
| C004-M-07 | C004-T-037 | Counted runs: one author after the first fix round, three rows (cap 5 USD) | S | C004-T-030 |
| C004-M-07 | C004-T-038 | Counted runs: range at the start of a phase and a correction, and the notice (cap 5 USD) | S | C004-T-031 |
| C004-M-07 | C004-T-039 | Counted runs of the auditor case, and the reserve for one 10-run check (cap 5 USD) | S | C004-T-031, C004-T-032, C004-T-033, C004-T-034, C004-T-035, C004-T-036, C004-T-037, C004-T-038 |
| C004-M-08 | C004-T-040 | Docs: README usage reading, C004-NFR-101 in place of C001-NFR-106, plugin README | S | C004-T-025 |
| C004-M-08 | C004-T-041 | README comparison with a plain session, sourced, and its review record | M | C004-T-027, C004-T-040 |
| C004-M-08 | C004-T-042 | Final implementation commit: bundle, host packages, structure checks and benches | S | C004-T-028, C004-T-039, C004-T-041 |
| C004-M-08 | C004-T-043 | Check run and DoD evidence on the final implementation commit | M | C004-T-042 |
| C004-M-09 | C004-T-044 | Release regression evals, one run each (cap 5 USD) | S | C004-T-043 |
| C004-M-09 | C004-T-045 | Routing suite, first 21 cases, one run each (cap 5 USD) | S | C004-T-043 |
| C004-M-09 | C004-T-046 | Routing suite, other 21 cases, one run each (cap 5 USD) | S | C004-T-045 |
| C004-M-09 | C004-T-047 | Claude Code injection suite, 22 cases, one run each (cap 7.50 USD) | S | C004-T-043 |
| C004-M-09 | C004-T-048 | Measured pair: CHG-006 replayed to G3 in two clean clones | L | C004-T-043 |
| C004-M-09 | C004-T-049 | Release commit 0.2.0: version, release notes, measured pair in the README | M | C004-T-044, C004-T-046, C004-T-047, C004-T-048 |
| C004-M-09 | C004-T-050 | Copilot injection suite on the 0.2.0 package and the Copilot release check | M | C004-T-049 |
| C004-M-09 | C004-T-051 | Publish 0.2.0: npm, host packages, tag and GitHub release with P-01 | M | C004-T-050 |
| C004-M-10 | C004-T-052 | Archive CHG-004 into the living specs | S | C004-T-051 |

53 tasks, 51.5 days: 21 S, 23 M, 9 L.

## Critical path

32 tasks, 36.5 days by estimate:

1. C004-T-001 (S)
2. C004-T-003 (M)
3. C004-T-005 (L)
4. C004-T-006 (L)
5. C004-T-007 (M)
6. C004-T-008 (M)
7. C004-T-010 (M)
8. C004-T-011 (S)
9. C004-T-012 (L)
10. C004-T-013 (M)
11. C004-T-014 (M)
12. C004-T-015 (L)
13. C004-T-016 (M)
14. C004-T-017 (M)
15. C004-T-018 (M)
16. C004-T-019 (S)
17. C004-T-020 (M)
18. C004-T-023 (L)
19. C004-T-025 (M)
20. C004-T-026 (L)
21. C004-T-027 (M)
22. C004-T-029 (M)
23. C004-T-030 (L)
24. C004-T-032 (S)
25. C004-T-039 (S)
26. C004-T-042 (S)
27. C004-T-043 (M)
28. C004-T-048 (L)
29. C004-T-049 (M)
30. C004-T-050 (M)
31. C004-T-051 (M)
32. C004-T-052 (S)

Ties of equal length: C004-T-053 in place of C004-T-016 and C004-T-017; any of C004-T-033 to C004-T-037 in place of
C004-T-032. By the clock the paid runs of C004-M-07 run one after another under one subscription, which adds about 3 days if
the six run tasks after C004-T-030 are done in series, and every stop of §1 rule 4, the G0 gate of C004-T-009 and the token
stops of C004-T-048 wait for P-01. C004-T-009 is off the critical path and runs as soon as C004-T-053 is done, not earlier, so
that a stage fixed by the CLI tests changes no committed baseline entry (C004-RISK-017); its transcripts can expire
(C004-AS-05), and the backup of C004-T-002 keeps a copy for it meanwhile (C004-ADR-006 item 4).
