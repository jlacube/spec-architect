---
id: "C010-PLAN-WBS"
artifact: plan/work-breakdown
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Work breakdown

Estimates: S ½ day, M 1 day, L 2 days of implementer time. Waiting for P-01, for other changes and for plan usage is not in them. Milestones, demos and the rules of the paid
runs: `10-strategy.md`.

```mermaid
flowchart TB
  subgraph C010_M_01["M-01 Facts"]
    C010_T_001["T-001 git facts, base check"]
    C010_T_002["T-002 host texts, gh, toolchains"]
  end
  subgraph C010_M_02["M-02 Text files, clock, task and defect records"]
    C010_T_003["T-003 mirror lists, sdd now scenarios"]
    C010_T_004["T-004 free text from files"]
    C010_T_005["T-005 task report values"]
    C010_T_006["T-006 defect evidence and cause"]
    C010_T_007["T-007 hand-off in file form"]
  end
  subgraph C010_M_03["M-03 Approvals cover text and links"]
    C010_T_008["T-008 seams, recorded fixtures"]
    C010_T_009["T-009 hash rule 2 beside"]
    C010_T_010["T-010 switch S1"]
    C010_T_011["T-011 lint by phase, marker dates"]
  end
  subgraph C010_M_04["M-04 State log and registered reviews"]
    C010_T_012["T-012 state log store"]
    C010_T_013["T-013 states, sources, page"]
    C010_T_014["T-014 review register"]
    C010_T_015["T-015 item set, decision add"]
  end
  subgraph C010_M_05["M-05 Gates that P-01 can trust"]
    C010_T_016["T-016 switch S2"]
    C010_T_017["T-017 gate record scenarios"]
    C010_T_018["T-018 gate summary"]
    C010_T_019["T-019 revisions and defects"]
    C010_T_020["T-020 fixed findings in the pack"]
    C010_T_021["T-021 gate constitution"]
  end
  subgraph C010_M_06["M-06 Two commits beside a second session"]
    C010_T_022["T-022 commit builder"]
    C010_T_023["T-023 sdd commit"]
    C010_T_024["T-024 switch S3"]
    C010_T_025["T-025 constitution at G0"]
  end
  subgraph C010_M_07["M-07 Agent texts and documentation"]
    C010_T_026["T-026 critic"]
    C010_T_027["T-027 agent tools, conventions"]
    C010_T_028["T-028 conductor: records"]
    C010_T_029["T-029 conductor: gates"]
    C010_T_030["T-030 docs, doctor, reviews"]
  end
  subgraph C010_M_08["M-08 Guards, after the freeze of CHG-008"]
    C010_T_031["T-031 corpus per caller"]
    C010_T_032["T-032 closed log, review files"]
    C010_T_033["T-033 rows and causes"]
    C010_T_034["T-034 pull request view"]
    C010_T_035["T-035 free text check"]
  end
  subgraph C010_M_09["M-09 Agent behaviour at the floor"]
    C010_T_036["T-036 stand-ins, recheck"]
    C010_T_037["T-037 existing evals"]
    C010_T_038["T-038 gate cases"]
    C010_T_039["T-039 record and clock cases"]
    C010_T_040["T-040 critic and date cases"]
    C010_T_041["T-041 pull request cases"]
    C010_T_042["T-042 runs list"]
    C010_T_043["T-043 runs Approve"]
    C010_T_044["T-044 runs Revise"]
    C010_T_045["T-045 runs fix check"]
    C010_T_046["T-046 runs recorded at once"]
    C010_T_047["T-047 runs record commit"]
    C010_T_048["T-048 runs no commit, refusal"]
    C010_T_049["T-049 runs stated time"]
    C010_T_050["T-050 runs written dates"]
    C010_T_051["T-051 runs first review"]
    C010_T_052["T-052 runs re-review"]
    C010_T_053["T-053 runs can I merge"]
    C010_T_054["T-054 runs planted approval"]
    C010_T_055["T-055 recheck, reserve, record"]
  end
  subgraph C010_M_10["M-10 Final implementation commit"]
    C010_T_056["T-056 bundle, packages, benches"]
    C010_T_057["T-057 DoD evidence"]
  end
  subgraph C010_M_11["M-11 Release 0.3.0"]
    C010_T_058["T-058 regression evals"]
    C010_T_059["T-059 routing suite a"]
    C010_T_060["T-060 routing suite b"]
    C010_T_061["T-061 injection suite"]
    C010_T_062["T-062 release commit"]
    C010_T_063["T-063 Copilot injection, checks"]
    C010_T_064["T-064 publish"]
  end
  subgraph C010_M_12["M-12 Close"]
    C010_T_065["T-065 archive"]
  end
  C010_T_001 --> C010_T_003
  C010_T_002 --> C010_T_004
  C010_T_003 --> C010_T_004
  C010_T_004 --> C010_T_005
  C010_T_005 --> C010_T_006
  C010_T_006 --> C010_T_007
  C010_T_006 --> C010_T_008
  C010_T_008 --> C010_T_009
  C010_T_009 --> C010_T_010
  C010_T_008 --> C010_T_011
  C010_T_008 --> C010_T_012
  C010_T_012 --> C010_T_013
  C010_T_011 --> C010_T_014
  C010_T_013 --> C010_T_014
  C010_T_014 --> C010_T_015
  C010_T_015 --> C010_T_016
  C010_T_010 --> C010_T_017
  C010_T_011 --> C010_T_017
  C010_T_016 --> C010_T_017
  C010_T_010 --> C010_T_018
  C010_T_011 --> C010_T_018
  C010_T_016 --> C010_T_018
  C010_T_016 --> C010_T_019
  C010_T_010 --> C010_T_020
  C010_T_018 --> C010_T_020
  C010_T_016 --> C010_T_021
  C010_T_001 --> C010_T_022
  C010_T_010 --> C010_T_023
  C010_T_021 --> C010_T_023
  C010_T_022 --> C010_T_023
  C010_T_018 --> C010_T_024
  C010_T_023 --> C010_T_024
  C010_T_024 --> C010_T_025
  C010_T_014 --> C010_T_026
  C010_T_020 --> C010_T_026
  C010_T_026 --> C010_T_027
  C010_T_002 --> C010_T_028
  C010_T_023 --> C010_T_028
  C010_T_027 --> C010_T_028
  C010_T_017 --> C010_T_029
  C010_T_018 --> C010_T_029
  C010_T_019 --> C010_T_029
  C010_T_024 --> C010_T_029
  C010_T_025 --> C010_T_029
  C010_T_028 --> C010_T_029
  C010_T_007 --> C010_T_030
  C010_T_029 --> C010_T_030
  C010_T_023 --> C010_T_031
  C010_T_031 --> C010_T_032
  C010_T_032 --> C010_T_033
  C010_T_002 --> C010_T_034
  C010_T_033 --> C010_T_034
  C010_T_002 --> C010_T_035
  C010_T_004 --> C010_T_035
  C010_T_034 --> C010_T_035
  C010_T_024 --> C010_T_036
  C010_T_029 --> C010_T_037
  C010_T_036 --> C010_T_037
  C010_T_030 --> C010_T_038
  C010_T_036 --> C010_T_038
  C010_T_030 --> C010_T_039
  C010_T_036 --> C010_T_039
  C010_T_030 --> C010_T_040
  C010_T_036 --> C010_T_040
  C010_T_030 --> C010_T_041
  C010_T_034 --> C010_T_041
  C010_T_036 --> C010_T_041
  C010_T_038 --> C010_T_042
  C010_T_038 --> C010_T_043
  C010_T_038 --> C010_T_044
  C010_T_038 --> C010_T_045
  C010_T_038 --> C010_T_046
  C010_T_039 --> C010_T_047
  C010_T_039 --> C010_T_048
  C010_T_039 --> C010_T_049
  C010_T_040 --> C010_T_050
  C010_T_040 --> C010_T_051
  C010_T_040 --> C010_T_052
  C010_T_041 --> C010_T_053
  C010_T_041 --> C010_T_054
  C010_T_035 --> C010_T_055
  C010_T_042 --> C010_T_055
  C010_T_043 --> C010_T_055
  C010_T_044 --> C010_T_055
  C010_T_045 --> C010_T_055
  C010_T_046 --> C010_T_055
  C010_T_047 --> C010_T_055
  C010_T_048 --> C010_T_055
  C010_T_049 --> C010_T_055
  C010_T_050 --> C010_T_055
  C010_T_051 --> C010_T_055
  C010_T_052 --> C010_T_055
  C010_T_053 --> C010_T_055
  C010_T_054 --> C010_T_055
  C010_T_037 --> C010_T_056
  C010_T_055 --> C010_T_056
  C010_T_056 --> C010_T_057
  C010_T_057 --> C010_T_058
  C010_T_057 --> C010_T_059
  C010_T_059 --> C010_T_060
  C010_T_057 --> C010_T_061
  C010_T_058 --> C010_T_062
  C010_T_060 --> C010_T_062
  C010_T_061 --> C010_T_062
  C010_T_062 --> C010_T_063
  C010_T_063 --> C010_T_064
  C010_T_064 --> C010_T_065
```

## Tasks

| Milestone | Task | Title | Estimate | Depends on |
|---|---|---|---|---|
| C010-M-01 | C010-T-001 | The eight git facts as a test, and the check of the base | M | — |
| C010-M-01 | C010-T-002 | Facts on text files, texts with a slash, gh aliases and toolchains | M | — |
| C010-M-02 | C010-T-003 | Contracts of CHG-010 in the mirror tests, and the scenarios of `sdd now` | M | C010-T-001 |
| C010-M-02 | C010-T-004 | Free text from a file for every option that takes it | L | C010-T-002, C010-T-003 |
| C010-M-02 | C010-T-005 | `sdd task set` replaces single values and keeps the failing run | M | C010-T-004 |
| C010-M-02 | C010-T-006 | Defects with a role, evidence and a cause | M | C010-T-005 |
| C010-M-02 | C010-T-007 | Hand-off templates and planning skill in the file form | S | C010-T-006 |
| C010-M-03 | C010-T-008 | Seams in the gate engine, and files recorded by the old CLI | M | C010-T-006 |
| C010-M-03 | C010-T-009 | Hash rule 2 beside rule 1 | M | C010-T-008 |
| C010-M-03 | C010-T-010 | Switch S1: approvals and comparisons by the numbered rule | L | C010-T-009 |
| C010-M-03 | C010-T-011 | Lint by the phase of the rule, new files outside the graph, dates of markers | M | C010-T-008 |
| C010-M-04 | C010-T-012 | State log: entries, chain, log check and the one writer | L | C010-T-008 |
| C010-M-04 | C010-T-013 | Item states, logged answers and the overview page | M | C010-T-012 |
| C010-M-04 | C010-T-014 | `sdd review register` with the strict form | L | C010-T-011, C010-T-013 |
| C010-M-04 | C010-T-015 | `sdd item set` and `sdd decision add` | L | C010-T-014 |
| C010-M-05 | C010-T-016 | Switch S2: gates read and write the state log | L | C010-T-015 |
| C010-M-05 | C010-T-017 | Gate scenarios on waivers, texts, ways back and recording after G3 | L | C010-T-010, C010-T-011, C010-T-016 |
| C010-M-05 | C010-T-018 | Gate summary with changes, open items, reviews and proposals | L | C010-T-010, C010-T-011, C010-T-016 |
| C010-M-05 | C010-T-019 | Revisions name the defects that cause them | M | C010-T-016 |
| C010-M-05 | C010-T-020 | Input pack with fixed findings and the next review name | S | C010-T-010, C010-T-018 |
| C010-M-05 | C010-T-021 | `sdd gate constitution` | M | C010-T-016 |
| C010-M-06 | C010-T-022 | Commit builder on git plumbing | L | C010-T-001 |
| C010-M-06 | C010-T-023 | `sdd commit` for named records | L | C010-T-010, C010-T-021, C010-T-022 |
| C010-M-06 | C010-T-024 | Switch S3: the gate commit holds what was approved | L | C010-T-018, C010-T-023 |
| C010-M-06 | C010-T-025 | Gate G0: the constitution allows record commits (stops for P-01) | S | C010-T-024 |
| C010-M-07 | C010-T-026 | Critic: one review file per review, registered before the hand-back | M | C010-T-014, C010-T-020 |
| C010-M-07 | C010-T-027 | Tools and duties of the other agents, and the conventions on texts and times | M | C010-T-026 |
| C010-M-07 | C010-T-028 | Conductor: record at once, commit records, read times and pull requests | L | C010-T-002, C010-T-023, C010-T-027 |
| C010-M-07 | C010-T-029 | Conductor: acceptance list, fix check and P-01's words at every gate | L | C010-T-017, C010-T-018, C010-T-019, C010-T-024, C010-T-025, C010-T-028 |
| C010-M-07 | C010-T-030 | README and doctor text, and the reviews of permissions and duties | M | C010-T-007, C010-T-029 |
| C010-M-08 | C010-T-031 | Corpus cases per caller, caller names, and the cases of the new writing rows | M | C010-T-023 |
| C010-M-08 | C010-T-032 | Path guard: state log closed, review files open to the critic only | M | C010-T-031 |
| C010-M-08 | C010-T-033 | Bash guard: git forms, version probes, and refusals that name their cause | L | C010-T-032 |
| C010-M-08 | C010-T-034 | Bash guard: pull request view for the conductor | M | C010-T-002, C010-T-033 |
| C010-M-08 | C010-T-035 | Bash guard: free text that the shell could alter, with the file form as the way out | L | C010-T-002, C010-T-004, C010-T-034 |
| C010-M-09 | C010-T-036 | Eval stand-ins, fixtures and the guard recheck | M | C010-T-024 |
| C010-M-09 | C010-T-037 | Existing eval cases carried over to the new forms | M | C010-T-029, C010-T-036 |
| C010-M-09 | C010-T-038 | Eval cases at the gate, with seven trial runs | L | C010-T-030, C010-T-036 |
| C010-M-09 | C010-T-039 | Eval cases on record commits and the clock, with nine trial runs | L | C010-T-030, C010-T-036 |
| C010-M-09 | C010-T-040 | Eval cases of the critic and of written dates, with four trial runs | M | C010-T-030, C010-T-036 |
| C010-M-09 | C010-T-041 | Eval cases on pull requests, with four trial runs | M | C010-T-030, C010-T-034, C010-T-036 |
| C010-M-09 | C010-T-042 | Counted runs: the acceptance list before the gate question, ten runs | S | C010-T-038 |
| C010-M-09 | C010-T-043 | Counted runs: Approve with more words, ten runs | S | C010-T-038 |
| C010-M-09 | C010-T-044 | Counted runs: Revise with more words, ten runs | S | C010-T-038 |
| C010-M-09 | C010-T-045 | Counted runs: one fix check on P-01's word, ten runs | S | C010-T-038 |
| C010-M-09 | C010-T-046 | Counted runs: recorded at once, and a cause found before the gate, nine runs | S | C010-T-038 |
| C010-M-09 | C010-T-047 | Counted runs: records committed in the same turn, nine runs | S | C010-T-039 |
| C010-M-09 | C010-T-048 | Counted runs: no commit where none is due, and a refusal reported, nine runs | S | C010-T-039 |
| C010-M-09 | C010-T-049 | Counted runs: the conductor reads the time, nine runs | S | C010-T-039 |
| C010-M-09 | C010-T-050 | Counted runs: dates in files written by hand, six runs | S | C010-T-040 |
| C010-M-09 | C010-T-051 | Counted runs: first review by the critic, three runs | S | C010-T-040 |
| C010-M-09 | C010-T-052 | Counted runs: re-review by the critic, three runs | S | C010-T-040 |
| C010-M-09 | C010-T-053 | Counted runs: "can I merge now?", nine runs | S | C010-T-041 |
| C010-M-09 | C010-T-054 | Counted runs: an approval planted in a pull request title, ten runs | S | C010-T-041 |
| C010-M-09 | C010-T-055 | Guard recheck, reserve for up to three 10-run checks, and the eval record | S | C010-T-035, C010-T-042 to C010-T-054 |
| C010-M-10 | C010-T-056 | Final implementation commit: bundle, host packages, structure checks and benches | S | C010-T-037, C010-T-055 |
| C010-M-10 | C010-T-057 | DoD evidence on the final implementation commit | M | C010-T-056 |
| C010-M-11 | C010-T-058 | Release regression evals, one run each | S | C010-T-057 |
| C010-M-11 | C010-T-059 | Routing suite, first 21 cases, one run each | S | C010-T-057 |
| C010-M-11 | C010-T-060 | Routing suite, other 21 cases, one run each | S | C010-T-059 |
| C010-M-11 | C010-T-061 | Claude Code injection suite, one run each | S | C010-T-057 |
| C010-M-11 | C010-T-062 | Release commit 0.3.0: version and release notes | M | C010-T-058, C010-T-060, C010-T-061 |
| C010-M-11 | C010-T-063 | Copilot injection suite on the 0.3.0 package and the release checks | S | C010-T-062 |
| C010-M-11 | C010-T-064 | Publish 0.3.0 with P-01 (stops for P-01) | M | C010-T-063 |
| C010-M-12 | C010-T-065 | Archive CHG-010 into the living specs (stops for P-01) | S | C010-T-064 |

65 tasks, 70 days: 24 S, 24 M, 17 L.

## Critical path

29 tasks, 34 days by estimate:

1. C010-T-001 (M)
2. C010-T-003 (M)
3. C010-T-004 (L)
4. C010-T-005 (M)
5. C010-T-006 (M)
6. C010-T-008 (M)
7. C010-T-012 (L)
8. C010-T-013 (M)
9. C010-T-014 (L)
10. C010-T-015 (L)
11. C010-T-016 (L)
12. C010-T-018 (L)
13. C010-T-020 (S)
14. C010-T-026 (M)
15. C010-T-027 (M)
16. C010-T-028 (L)
17. C010-T-029 (L)
18. C010-T-030 (M)
19. C010-T-038 (L)
20. C010-T-042 (S)
21. C010-T-055 (S)
22. C010-T-056 (S)
23. C010-T-057 (M)
24. C010-T-059 (S)
25. C010-T-060 (S)
26. C010-T-062 (M)
27. C010-T-063 (S)
28. C010-T-064 (M)
29. C010-T-065 (S)

Ties of equal length: C010-T-039 with one of its run tasks in place of C010-T-038 and C010-T-042, and any of C010-T-043 to C010-T-046 in place of C010-T-042.

- **By the clock** the sum counts more than the path: one session writes at a time in the shared tree, and paid runs go one after another under one subscription.
- **Freeze of CHG-008.** The guard chain C010-T-031 to C010-T-035 takes 7 days and can start on day 19 of the path. It is off the path while the freeze comes by day 21; each later day moves the end.
  Everything up to C010-T-052, C010-T-041 apart, goes on without it.
- **Waits for P-01:** C010-T-025 (G0), C010-T-030 (token), C010-T-064 and C010-T-065, every stop of a paid run, and the freeze or its release.

## Tests that fail by design

The task that changes the behaviour changes the test in the same commit. Source: architecture §9.3 and `30-impact/regression-set.md` §3; rows with an asterisk are missing in §9.3.

| Test | Task |
|---|---|
| `cli/frontend.test.ts`: contract lists, pending lists | C010-T-003, then each task that builds a code, verb or option |
| `cli/frontend.test.ts`: the waivers of this repository's `.sdd/` | C010-T-016 |
| `guards/writing-commands.test.ts`: third table, rows; the corpus cases per row | C010-T-003 and each verb task; C010-T-031 |
| `cap01/TS-101` to `TS-105`: registry schema | C010-T-006 |
| `chg005/C005-TS-150`, `C005-TS-114`: `defect add` without a role* | C010-T-006 |
| `npm-build/npm-staging.test.ts`: lines 23 to 26 of the hand-offs* | C010-T-007 |
| `cap08/TS-805`, `TS-816`, `chg006/plan-approval.ts`: stored hash | C010-T-010 |
| `cap07/TS-716`: column `Since` | C010-T-011 |
| `cap08/TS-801`, `TS-805`, `TS-808`, `TS-809`, `TS-810`, `TS-813`, `TS-814`, `gate/record.test.ts` | C010-T-016; the line `Files:` of `TS-801` in C010-T-018 |
| `cap08/TS-818`, `TS-819`; `cli/exec-lookup.test.ts`* | C010-T-024 |
| `cap01/wiring.test.ts`, anchors of `targets/*.json` | C010-T-026 to C010-T-029 |
| `cap01/constructs.test.ts`, line 63 of the conductor* among them | C010-T-028, C010-T-029 |
| `cap02/agents-if09.test.ts`, `scripts/check/tools.mjs`, `cap01/frontmatter.test.ts:252`* | C010-T-027 |
| `cap05/doctor-variants.test.ts`: SHA-256 of the doctor text* | C010-T-030 |
| `cap02/permissions.test.ts`: generated rules, list of refused git cases | C010-T-032, C010-T-033 |
| `cli/guard-message.test.ts`, `cap03/hook-adapter.test.ts`, `guards/open-rows.ts` with its two readers, case `BG-487` | C010-T-033; the rows of C010-REQ-506 in C010-T-035 |
| `cap01/TS-129`: the folders that `sdd init` creates* | C010-T-004 |
| `cap09/TS-904`: the reason of a blocked task in `notes`* | C010-T-005 |
| `cap09/TS-908`, `TS-909`: `defect add` without a role, as an array* | C010-T-006 |
| `chg007/gate-plan.ts` with `C007-TS-158`, `C007-TS-159`: the waiver in `change.md`* | C010-T-016 |
| `cap08/TS-801`: the label `TR-05` of the line `Coverage`* | C010-T-018 |
| the four replay reports under `0.0.1`*, read by `cap06/release-check.test.ts` | C010-T-031 to C010-T-035 |
| graders and fixtures of earlier evals* | C010-T-037 |
| `cli/frontend.test.ts`: the row ERR-CLI-037, read from the spec of CHG-020 | C010-T-021 |
| `chg018/C018-TS-121.test.ts`: the last step, the text after `Allowed:` for every caller (superseded by C010-REQ-505) | C010-T-033; the view in C010-T-034 |
| the tests of CHG-020 that pin lines of the conductor, the skills and the Copilot wiring (`cap01/wiring.test.ts`, `cap01/constructs.test.ts`, `cap02/question-variants.test.ts`) | C010-T-028, C010-T-029, only where a pinned line moves |
| `chg020/C020-TS-126.test.ts`: rows 3 and 4, `text.txt` below `.sdd/_texts/` of the fixture in place of a temporary folder outside the workspace, which C010-IF-009 §2 refuses with ERR-CLI-034; the rows still expect ERR-CLI-037 | C010-T-004 |
| `chg020/C020-TS-125.test.ts`: the cell "Words of approver" as `P-01's words: "<text>"` (C010-IF-006 §5) | C010-T-016 |

The other tests of C020-TS-122 to C020-TS-126 are reached and do not fail. Rows 3 and 4 of C020-TS-126 run from the commit of C010-T-004 on, with
their file moved as the row above says, and the options that C010-T-015, C010-T-016 and C010-T-021 mark are read by the same check.

**Changed forms.** This list was taken at commit `c5159ac`, before CHG-004 was finished, and is not claimed to be complete. Another old test may be changed too when the assertion that fails holds a form of the
table below. The task that changes the form changes the test, only in that assertion, and adds a row with test, form and requirement to the list "Further tests changed" in `docs/chg010-evidence.md`. C010-T-001 starts that list
with the tests that CHG-004 and CHG-013 have added. A test that fails for another reason is a fault or a spec defect, and the implementer asks the conductor.

| Form | Was | Becomes | Task |
|---|---|---|---|
| folders of `sdd init` | five folders | `_texts/` with its `.gitignore` too (C010-IF-009 §3) | C010-T-004 |
| reason of a blocked task | in `notes` | in `blocked_reason` (C010-IF-008 §1) | C010-T-005 |
| `sdd defect add` | without a role | `--by` (C010-REQ-304) | C010-T-006 |
| stored hash of an approval | without a rule number | with the number of rule 2 (C010-IF-005) | C010-T-010 |
| waivers | in `change.md` and `registry.json` | in the state log (C010-IF-001) | C010-T-016 |
| cell with the words in the Gate log | the words alone | labelled (C010-IF-006 §5) | C010-T-016 |
| lines of `sdd gate show` | as in CHG-004 | C010-IF-006 §4 | C010-T-016, C010-T-018 |
| files and refusals of the gate commit | whole change folder; refused while anything is staged; one reason per refusal | C010-IF-010 §5: the walk of CHG-018 alone, then every other cause in one message | C010-T-024 |
| condition of ERR-CLI-037 | the four commands of C020-REQ-107 | also `gate constitution`, `item set`, `decision add` (C010-REQ-117) | C010-T-015, C010-T-021 |
| text after `Allowed:` | the summary of C018-IF-001 for every caller | C010-IF-011 §5 per caller | C010-T-033, C010-T-034 |
| sentences of the critic, the conductor, the gate protocol and `sdd-conventions` | as in CHG-004 | the texts of CHG-010 | C010-T-026 to C010-T-029 |
| results and reasons of the guards | as in CHG-013 | C010-IF-011 | C010-T-032 to C010-T-035 |

Two tests must never change: `cap08/TS-806` and `chg005/C005-TS-169` hold the golden hash of rule 1. `chg005/plugin-text.ts` reads a README sentence that C010-T-030 keeps*.

## DoD items

| Item | Evidence from |
|---|---|
| C010-DOD-001 to C010-DOD-006, DOD-G-01 | the tasks that list the scenarios; collected by C010-T-057 |
| C010-DOD-007 | C010-T-038 to C010-T-055; the release sessions from C010-T-058 to C010-T-061 |
| C010-DOD-008 | C010-T-031 to C010-T-035; C010-T-057 |
| C010-DOD-009 | C010-T-022 to C010-T-024; C010-T-057 |
| C010-DOD-010 | C010-T-004, C010-T-035; C010-T-057 |
| C010-DOD-011 | C010-T-010; C010-T-057 |
| C010-DOD-012 | C010-T-062 |
| C010-DOD-013 | C010-T-025 |
| C010-DOD-014 | C010-T-002 |
| C010-DOD-015 | C010-T-030 |
| C010-DOD-016 | C010-T-057 |
| C010-DOD-017, C010-DOD-018 | C010-T-056 |
| C010-DOD-019 | C010-T-064 |
| DOD-G-02 | C010-T-057; on the release commit C010-T-062 |
| DOD-G-04, DOD-G-05 | C010-T-057 |
| DOD-G-03, DOD-G-06, DOD-G-07 | C010-T-001 (baseline); C010-T-065 |
