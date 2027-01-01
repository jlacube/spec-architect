---
id: C021-T-004
title: "Benchmark the figures of a suspended window against the 0.2.0 CLI"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-03
status: done
depends_on: [C021-T-003]
implements: [C021-NFR-001]
satisfies_ac: [C021-AC-101.1]
verified_by: [C021-TC-058]
components: [C021-COMP-003]
risk_refs: [C021-RISK-008]
estimate: S
report: { commit: ead30585, completed_at: 2027-01-01, notes: "counted run 2027-01-01 12:15 after the D-001 ruling: estimate 177.5<=269 ms, gate show 208<=243 ms, pass; first result file 09-44-36 committed as not counting (one transcript more in the suspended workspace, series not alternated); full check green" }
---

# C021-T-004 — Benchmark the figures of a suspended window against the 0.2.0 CLI

## Intent

C021-NFR-001 limits the time of `sdd estimate` and `sdd gate show` for a suspended window to what 0.2.0 needs for the same window when it is
active. This task writes that benchmark and makes a first run. The run that counts for C021-DOD-007 is made on the release commit
(C021-T-008).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `bench/suspended-window.mjs` | the benchmark, started by itself: it compares with one fixed older version, so it is no part of `bench/run.mjs` |
| modify | `bench/lib.mjs` › `timeCli()`, `measure()` | an optional path of the CLI to time; the default stays the bundle of the working tree |
| add | `bench/results/` | the result file of the first run; `.gitignore` names the folder, so it is added with `git add -f` |

## Preconditions

- C021-T-003 done; the tag `v0.2.0` is in the local repository.

## Step outline (no production code)

1. Take the 0.2.0 CLI from the tag: write `plugins/architect/` as it stands at `v0.2.0` into a new temporary folder and check that its
   `--version` prints 0.2.0. Use no path of this machine in the script.
2. Build two workspaces with the same transcripts, which reach back to before the opening of the `20-plan` window. In one, a Revise of
   `10-spec` of kind `revision` suspends that window; the other has no Revise.
3. Before timing, check that 0.2.1 prints a `Measured` line in the first workspace and 0.2.0 prints one in the second. Without this
   check a fast but empty answer would pass.
4. For `estimate` and for `gate show`, one warm-up and 10 timed runs of each CLI, in one session. Pass when the median of 0.2.1 is at or under
   the p95 of 0.2.0.
5. Write both series, the median, the p95, both versions and the verdict per command into one result file. Remove the temporary folders.
6. Run it on REF-WIN with nothing else running. If a verdict fails, record a defect on C021-NFR-001 and set the task `blocked`; do not
   repeat the run until it passes.
7. Commit the script, the changed `bench/lib.mjs` and the result file, the last one added with `git add -f`.

## Verification

- `node bench/suspended-window.mjs`: exit 0 and a result file with four series of 10 times
- `node bench/run.mjs --skip-faults`: runs as before with the changed `bench/lib.mjs`
- `npm run check`: exit 0
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-004/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] The result file is in the commit and holds both series for both commands, and both verdicts pass
- [ ] The benchmark checks the `Measured` line of both CLIs before it times them
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-004/`
