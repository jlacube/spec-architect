---
id: C007-T-018
title: "Eval fixture sweep, benches and host packages"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-07
status: done
depends_on: [C007-T-013, C007-T-014, C007-T-017]
implements: [C007-REQ-103, C007-REQ-122, C007-REQ-123]
satisfies_ac: [C007-AC-122.1, C007-AC-123.1]
verified_by: [C007-TS-142, C007-TS-143, C007-TS-147, C007-TS-148]
components: [C007-COMP-06, C007-COMP-09, C007-COMP-05]
risk_refs: [C007-RISK-001, C007-RISK-002, C007-RISK-012, C007-RISK-018, C007-RISK-022]
estimate: S
report: { commit: 143d885, completed_at: 2026-11-25, notes: "Sweep: 227 rows, 214 built, 12 without a workspace, 0 refused approvals, 0 findings in a file that its planner is not briefed to write, 1 accepted gap; benches pass (lint p95 1132 ms, quick 281 ms, faults 0 failing state files); both packages 0 findings; three templates of architect-sdd byte-identical; nothing that C007-DOD-013 excludes; npm run check 10 of 10" }
---

# C007-T-018 — Eval fixture sweep, benches and host packages

## Intent

Run the sweep of C007-T-011 with the final bundle and keep its table (C007-DOD-011), run the benches with that bundle and generate the host
packages. Its commit is expected to be the final implementation commit of the DoD.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `bench/results/` | the result files of the lint benches and the fault bench (the folder is ignored by git: added with `git add -f`, as the tracked ones were) |
| modify | `docs/chg007-evidence.md` | the sweep table, the bench results and the records of C007-DOD-011 and C007-DOD-012 |

## Preconditions

- C007-T-013, C007-T-014 and C007-T-017 done: no shipped text is due for a correction. C007-T-011, done before them, gave the sweep script and its
  first sweep.
- REF-WIN, with no other load during the benches; at least 2 GB free on the drive of the temporary folder.

## Step outline (no production code)

1. Run `npm run build`; `git status --porcelain plugins/architect/scripts` prints nothing.
2. Run the sweep. A build that a refused approval stops, or a finding in a file that the brief of its case does not have the planner write, is a
   place of role (c) that came up after the first sweep: repair that fixture with complete rows in this task and run the sweep again; the last
   run is the confirmation; the record of C007-DOD-011 is the run of C007-T-019 on the final implementation commit (C007-ADR-005 item 8). A person
   confirms from the brief the column on planner-written files. A gap of the machine is read and accepted as in C007-T-011 step 8.
3. Run the bundle on the fixture pair of the rule, and the three benches; each lint bench prints `pass` against its threshold.
4. Generate both packages and run the target checks. Read in each generated planner agent the catalogue table, the two terms and the limit on
   archive demos, in each generated critic agent the five items with their meanings; stage `architect-sdd` and compare its plan
   templates byte for byte.
5. Commit repaired fixtures, bench results and the evidence document. The evidence file names the commit of the script that gave the table.

A test that a repair makes this task edit imports an eval module that locates files by its own place at run time by file URL, as
`tests/unit/evals/toy-g3.test.ts` does; the test build bundles static imports into `build/tests/`.

## Verification

- `npm run build`
- `npm test -- unit/evals`
- `node evals/harness/lint-fixtures.mjs` prints 0 for both conditions of role (c); each gap of the machine that it prints is accepted by the conductor's recorded answer
- `node plugins/architect/scripts/sdd.mjs lint 004 --cwd tests/lint-fixtures/LINT-DEMO-001/bad`
- `node bench/faults.mjs`
- `node bench/lint.mjs`
- `node bench/lint-quick.mjs`
- `npm run generate -- --target copilot --target opencode`
- `node scripts/check/targets/run.mjs`
- `npm test -- npm-build`
- `npm run check`

## Done when

- [ ] The sweep table lists every case row with its build, findings and planner-written files. The build of every fixture of role (c) meets no refused
  `gate approve`, and its workspace gives no `LINT-DEMO-001` finding (C007-DOD-011); each other failed build is a named gap that the conductor's recorded answer accepts
- [ ] The benches exit 0 and their result files are committed
- [ ] The entries of C007-DOD-011 and C007-DOD-012 are complete, but for the sweep record that C007-T-019 takes
- [ ] `git diff --stat` since the G3 commit lists nothing that C007-DOD-013 excludes
- [ ] Progress reported
