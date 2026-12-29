---
id: "C004-PLAN-STRATEGY"
artifact: plan/strategy
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Strategy

## 1. Approach

The plan builds the measuring path first, because its one-time input, the transcripts of CHG-005 to CHG-007, can disappear
(C004-AS-05). It then builds the CLI verbs that the new conductor rules call, proves the scoped re-review and the round
budget before the single-author rule is written (C004-ADR-001), runs the conductor evals on the final texts, and closes with
the final implementation commit, the release 0.2.0 (Q-release-02, C004-OA-004) and the archive.

- **Evidence first.** C004-T-001 commits `scripts/measure/` and `docs/chg004-usage/`, which the spec and the ADRs cite and a
  clone of HEAD does not hold (`30-impact/blast-radius.md` §1). C004-T-002 adds the developer backup of C004-ADR-006 and runs it
  once, before the extraction, so that baseline entries can be computed again from the copy (C004-ADR-003, Consequences).
- **Usage engine as pure stages.** C004-T-003 to C004-T-008 follow the module table of C004-ADR-003 and the reader of
  C004-ADR-002. The naming rule of C004-IF-003 §4 lives only in `src/usage/naming.ts`, the turn rule of §5.3 only in
  `changeOfTurn()` of `src/usage/assign.ts`, each with its own scenario table (C004-T-006); the state of a change at a time
  (§4 item 3: Gate log, gate commits, creation time) only in `stateAt()` of `src/usage/history.ts` (C004-T-005). They follow C004-REQ-107 as corrected
  by CR-15 and CR-16 (C004-TS-163, C004-TS-165 to C004-TS-167).
- **One-time extraction after the CLI tests of the assignment rule, behind its gate.** C004-T-009 runs only when C004-T-053
  has run the naming and turn scenarios through the CLI and gate events, so that a stage fixed there changes no committed
  entry (C004-RISK-017). Until then the backup of C004-T-002 holds the input: when a file of the archive is gone from the live
  folder, the extraction reads the extracted copy (C004-ADR-006 item 4). It stops for P-01's G0 amendment of the
  constitution's `## Usage` row (Q-stats-02) and then runs the built CLI for 005, 006 and 007. The entries are recorded under
  the rule in force and never recomputed (Q-baseline-01, Q-extraction-01).
- **CLI before texts.** The workspace verbs (C004-T-010 to C004-T-013) and the gate changes (C004-T-014 to C004-T-018, with the
  CLI scenario tests of the assignment rule in C004-T-053) come
  before any plugin text, so that each text names verbs that exist. `id next --count` carries the `--block` fix with one
  regression test (Q-idblock-01).
- **Sequenced hot files.** Every task that edits `src/cli/commands.ts`, `src/gate/gate.ts`, `tests/integration/cli/frontend.test.ts`,
  `tests/guards/writing-commands.test.ts` or `tests/guards/bash-corpus.json` is a link of one chain (`30-impact/hotspots.md` §3
  item 6). C004-T-003 makes the two mirror tests read the CHG-004 contracts (`sdd-cli-delta.md`, `errors.md`,
  `hooks-contract-delta.md`) with pending lists of the verbs, codes and writing rows still to come; each verb task removes its
  own entries; C004-T-018 leaves the lists empty.
- **Each source commit carries the rebuilt bundle.** A task that edits `src/` runs `npm run build` and commits
  `plugins/architect/scripts/sdd.mjs` with it (C004-DOD-013).
- **Scenario tests.** Untagged scenarios become tests named by their TS ID under `tests/integration/chg004/`, each Examples row a
  case (C004-DOD-001). Pure stages of the usage engine are also tested by tables built from the same Given steps (C004-ADR-003
  item 5). A TS listed by several tasks has its test file written by the first task that can make every row pass, as its Step
  outline says; later tasks run it. Where `60-test-plan.md` splits the rows or steps of a TS between two tasks (C004-TS-413,
  C004-TS-332, C004-TS-154), the first task writes the file with its own rows and its done-check names them; the second adds
  the rest and its done-check names the whole TS.
- **Plugin texts last among code tasks.** C004-T-019 to C004-T-029 edit the critic, the author rules, the conductor rules, the
  audit, the correction path, the ranges and, last, the single author. Each text task moves the line pins and host anchors
  that its edit shifts in the same commit (`30-impact/blast-radius.md` §3 items 1 and 2; `30-impact/regression-set.md` §3) and
  runs `npm run generate -- --target copilot --target opencode` and both structure checks before its commit.
- **Single author under its condition.** C004-T-029 starts only when the planted-defect pair (C004-T-022, C004-DOD-012) and the
  replay of CHG-005 to CHG-007 (C004-T-024, C004-DOD-019) passed. When either fails, the task is set `blocked`, a defect is
  opened on C004-REQ-209, and the conductor takes the spec into revision before the release (C004-REQ-209 rationale;
  C004-ADR-001). C004-T-029 edits no text that the pair read (`sdd-critic.md`, `critique-rubrics`, `sdd-conventions`).
- **Final implementation commit.** C004-T-042 makes the final implementation commit of `10-spec/70-dod.md` and C004-T-043 takes
  the DoD evidence on it. The release tasks C004-T-044 to C004-T-051 commit eval results, the pair record, the README pair
  section, the version carriers, the CHANGELOG and the marketplace entry after it. **Reading of this plan (Q-finalcommit-01,
  P-01's answer "Release commits don't move it"):** commits of the release tasks C004-T-044 to C004-T-051 do not move the final
  implementation commit, whatever files they change; it stays the commit of C004-T-042, as C004-OA-005 orders ("after the final
  implementation commit … before the release commit"), and the DoD evidence of C004-T-043 stays valid for them. DOD-G-02 runs
  again on the release commit of C004-T-049, as `70-dod.md` asks for the release. A commit of any other task that changes a file
  outside `.sdd/` and `docs/` after C004-T-042 does move it: C004-T-042 and C004-T-043 then run again on the new commit before
  any release task goes on (C004-RISK-024).
- **Release evals at their floor (Q-release-02).** C004-DOD-018 asks for the release-tier evals at the floor of DOD-G-01. Under
  P-01's answer to Q-release-02 ("0.2.0 + routing/injection"), the ten regression evals of C004-T-044 meet it with one passing
  run each; the routing and injection suites meet their own floors of DOD-G-01 (`60-test-plan.md` §5, "Floors"). The evals of
  `30-impact/regression-set.md` §6 that no task runs are listed in `60-test-plan.md` §6.3, with C004-RISK-035.
- **Spec defects.** A scenario that cannot pass as stated is a defect: `sdd defect add --ref <ID>`, the task `blocked`, no
  workaround.

**Paid runs.** Every eval task states its cap. Rules of all of them, stated once here:

1. Each runner call gives `--auth subscription --label c004-t<nnn> --task C004-T-<nnn>` with the number of its task, so that
   its result files and ledger entries name the task (C004-ADR-005 item 2). The routing suite `evals/delegation/suite.mjs`
   takes no `--task` option (its usage line, `suite.mjs:23-24`): its calls give `--auth subscription --label c004-t<nnn>`, and
   the label names the task (C004-ADR-005 item 1; C004-T-045).
2. Before each call the task runs `node evals/harness/task-spend.mjs --label c004-t<nnn> --task C004-T-<nnn> --limit <limit>
   --next-cap <cap>` and calls the runner only after `next session: start`. Limit 5 USD and cap 0.50 USD for every task but
   C004-T-022 (limit 8 USD, cap 1.50 USD, one session per call) and C004-T-047 (limit 7.50 USD, cap 0.50 USD,
   Q-injspend-01). A call of N sessions starts only while the sum plus N × 0.50 USD stays at or under the task's limit (C004-ADR-005 item 3; C004-NFR-104; C004-DOD-010). No session above 0.50 USD starts
   outside the pair: no call passes `--cap-exception`, no row runs whose session cap in `evals/harness/caps.mjs` is above
   0.50 USD, and no session is rerun at a higher cap (C004-NFR-104, which P-01 keeps). A session that ends at its cap
   passes when every event its grader reads came before the cap and its assertions hold; it is a failed run under rule 4
   when the cap cut off an event that its grader reads (Q-capgrade-01, `questions-log.md` round 12). A cut-off event counts
   only when it could have changed the result of a check: checks that were already met and that only look for text being
   present cannot be undone by a later event (Q-ts815-01, round 13). A lower session cap
   set by a case file stands (Q-ts219cap-01).
3. After each call the script's table goes into `docs/chg004-evidence.md`, failed, repeated and ledger-only sessions included,
   before the next call (C004-DOD-010).
4. **Stop.** A counted run that fails is recorded in the table, and the case's remaining counted runs go on. The task is set
   `blocked` with the facts, and the conductor takes it to P-01, when a case can no longer reach its floor (2 of 3 for a
   conductor case; for a release eval or the regression eval `TS-715` of C004-T-031, the floor that its task states), or when the script prints a stop while sessions of
   the task remain. A case that ends at 2 of 3: a standard case gets its 10-run check in the reserve of C004-T-039 or in a task
   that P-01 approves; C004-TS-208 goes to P-01 as a proposed waiver at the gate, with no 10-run check (C004-DOD-012).
   C004-T-022 is the one exception to the stop: it runs all its sessions and ends `done` with the condition result recorded
   (its step 5), also when C004-TS-208 or C004-TS-209 fails; the conductor then keeps C004-T-029 from starting
   (C004-ADR-001).
5. **Change total.** The conductor asks P-01 before the sum of all eval sessions of CHG-004 passes 75 USD notional (C004-OA-004,
   Recommendation).
6. **Counted runs on final texts.** Counted runs of the conductor cases start after C004-T-029, on a clean tree with the rebuilt
   bundle committed and `npm test` passing. A text change after a counted run starts new counted runs of every case that reads
   the text. Dev and probe runs do not count.
7. **Run counts.** Three counted runs per case: P-01 classed every CHG-004 eval scenario standard under DOD-G-01 (Q-evalclass-01,
   answer "All standard, in an ADR"), and C004-ADR-007, the release ADR of this plan, records that class and its reasons. A case that a later revision classes high-risk takes 10 runs in
   an added task (C004-RISK-022).
8. Nothing is pushed or published without P-01.

**Plan usage outside the runner.** The measured pair (C004-T-048) runs in two clean clones on the subscription, not through
the runner, so no USD cap applies. Its Architect side loads the plugin folder `plugins/architect/` of this repository at the
final implementation commit, and its figures come from that folder's bundle and from `scripts/measure/` of this repository,
neither of which the clones hold. The task stops and the conductor asks P-01 when the Architect side passes 8.9 M tokens or
the plain side passes 3 M tokens (Q-pair-01, C004-OA-005). The Copilot injection suite and the VS Code checklist (C004-T-050)
bill Copilot AI Credits under the spending rule that the task states.

## 2. Sequencing rationale

| Decision | Reason | Source |
|---|---|---|
| Evidence commit and transcript backup come first | The spec cites the measuring script and the baseline document; the backup must exist before the extraction fixes the rule | C004-ADR-006; C004-ADR-003; Q-extraction-01 |
| The usage engine precedes every other CLI part | The extraction needs transcripts that Claude Code may delete; nothing else in the change has an input that expires; the backup of C004-T-002 keeps a copy meanwhile | C004-AS-05; Q-stats-01; C004-ADR-006 |
| History, with `stateAt()` and creation times, and windows come before naming and turns | A bare phase command names the single change that qualifies at the prompt's time, which needs the state of each change at that time: its Gate log, gate commits and creation time | C004-REQ-107 (CR-16); C004-IF-003 §4 items 2 and 3 |
| The extraction waits for the CLI tests of the assignment rule (C004-T-053) | Its entries are never recomputed, so a stage that the CLI tests fix must not change a committed entry; gate events, estimates and the gate summary are not needed by it | C004-RISK-017; Q-baseline-01; Q-extraction-01; C004-ADR-003 |
| `--kind` precedes usage at gate events | The entry of a Revise carries the revision kind (C004-TS-106 runs `change revise --kind correction`) | C004-REQ-310; C004-REQ-104 |
| The change-set engine precedes the correction check and the pack | Both read `changedIds()` and `linkedIds()` | C004-ADR-004 |
| The estimator precedes the usage lines of `gate show` | The Range, Measured, Target and Quality lines come from it | C004-COMP-007; C004-IF-005 §1 |
| The critic text and the author rules precede the pair | The pair's critic preloads `sdd-conventions`; a counted run must read the final texts | C004-NFR-302; C004-DOD-012 |
| The round rules precede the replay of CHG-005 to CHG-007 | C004-DOD-019 names the commit of the replayed rules | C004-DOD-019 |
| The single-author text comes after the pair and the replay | Its condition | C004-REQ-209; C004-ADR-001 |
| Conductor evals run after the last text task | Counted runs read the final conductor, its skills and `sdd-conventions` | DOD-G-01 |
| The conductor eval run tasks hold at most nine sessions, the reserve of C004-T-039 at most ten | Nine sessions at the 0.50 USD cap, one overrunning turn included, stay under 5 USD | C004-DOD-010; C005-ADR-002 (worst 0.55 USD per session) |
| The release eval tasks C004-T-044 to C004-T-047 hold 10 to 22 sessions each | The nine-session bound does not hold for them. Their 5 USD limit rests on the check of rule 2 before every call (N sessions only while the sum plus N × 0.50 USD stays within 5 USD, else a stop of rule 4 for P-01) and on their expected costs of 0.13 to 0.33 USD per run. The routing suite runs one case per call with `--max-cost-usd 0.50`, the only spend bound of `claude plugin eval`, which is a ceiling per call (`docs/release-0.1.0-evidence.md` §4.1) | C004-OA-004; C004-ADR-005; C004-NFR-104; Q-release-02 |
| Release evals and the measured pair follow the final implementation commit | Both measure the bundle and plugin texts that the release ships, as they stand at that commit | C004-DOD-018; C004-OA-005 |
| The Copilot injection suite follows the release commit | The Copilot release check reads the summary of the package it releases | C004-OA-004; C005-T-024 |
| The archive comes last | DOD-G-06 | DOD-G-06 |

## 3. Milestones

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C004-M-01 | Evidence and transcripts kept | The cited evidence is in git and a copy of the development transcripts lies outside the repository | `git ls-files scripts/measure docs/chg004-usage` lists the measuring script, the backup script and the baseline documents; the backup archive exists in P-01's folder with the file count of the source | C004-T-001, C004-T-002 |
| C004-M-02 | Usage engine computes entries | The built CLI computes usage entries by the assignment rule, and `sdd usage` computes the baseline entries of a change with reading on | the CLI tests of C004-TS-101, C004-TS-103, C004-TS-104, C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159 and C004-TS-164 pass; the stage tables built from C004-TS-109 to C004-TS-125, C004-TS-150, C004-TS-156 and C004-TS-160 to C004-TS-167 pass, the `stateAt()` table with rows 1 to 3 of C004-TS-166 included | C004-T-003, C004-T-004, C004-T-005, C004-T-006, C004-T-007, C004-T-008 |
| C004-M-03 | Workspace verbs | IDs in batches, the check command, changed IDs, review baselines and input packs work from the CLI | C004-TS-215 to C004-TS-219 and C004-TS-401 to C004-TS-421 pass, with the `--block` regression test | C004-T-010, C004-T-011, C004-T-012, C004-T-013 |
| C004-M-04 | Gates measure and show; baseline recorded | Gate events record usage and the revision kind; `gate show` prints the correction check, the impact of stale phases and the usage lines; `sdd estimate` prints ranges; after the CLI tests of the assignment rule, the baseline entries of CHG-005 to CHG-007 are committed | C004-TS-102, C004-TS-106 to C004-TS-108, C004-TS-113 to C004-TS-116, C004-TS-128 to C004-TS-132, C004-TS-138 to C004-TS-143, C004-TS-152, C004-TS-154, C004-TS-157, C004-TS-158, C004-TS-303 to C004-TS-306, C004-TS-313 to C004-TS-315, C004-TS-317 to C004-TS-320, C004-TS-322 to C004-TS-332 pass, and the CLI tests of C004-TS-109 to C004-TS-112, C004-TS-117 to C004-TS-125, C004-TS-150, C004-TS-156 and C004-TS-160 to C004-TS-167 pass through gate events; the pending lists of the mirror tests are empty; `.sdd/usage.jsonl` holds baseline entries of CHG-005, CHG-006 and CHG-007, or the warning of each missing one is recorded | C004-T-014, C004-T-015, C004-T-053, C004-T-009, C004-T-016, C004-T-017, C004-T-018 |
| C004-M-05 | Scoped re-review proven | The critic reviews the input pack, the authors allocate in batches and lint once, and the scoped brief finds as many planted defects as the whole-phase brief | C004-TS-504 to C004-TS-506 pass; C004-TS-209 passes and C004-TS-208 passes 3 of 3 (or its 2 of 3 is recorded as a proposed waiver) within 8 USD; the replay record of C004-DOD-019 states `passed` | C004-T-019, C004-T-020, C004-T-021, C004-T-022, C004-T-023, C004-T-024 |
| C004-M-06 | Conductor texts | The conductor, its skills, the gate protocol, the revise command and the auditor carry every rule of C004-CAP-02, C004-CAP-03 and C004-CAP-05 and the range rules | the `@text` scenarios of C004-CAP-02, C004-CAP-03 and C004-CAP-05, C004-TS-135 and C004-TS-137 pass; host packages generate with no finding; the replay record of C004-DOD-020 states `passed` | C004-T-025, C004-T-026, C004-T-027, C004-T-028, C004-T-029 |
| C004-M-07 | Conductor evals at the floor | Every `@eval` scenario of the conductor and the auditor passes at its floor | each case of C004-TS-133, C004-TS-134, C004-TS-136, C004-TS-147, C004-TS-201, C004-TS-203 to C004-TS-206, C004-TS-210, C004-TS-213, C004-TS-222 and C004-TS-503 passes 3 of 3, or 9 of 10 after a 10-run check; every task sum is at most 5 USD | C004-T-030, C004-T-031, C004-T-032, C004-T-033, C004-T-034, C004-T-035, C004-T-036, C004-T-037, C004-T-038, C004-T-039 |
| C004-M-08 | Final implementation commit | The docs are updated, the bundle and the packages are rebuilt and every DoD item has its evidence | C004-TS-105, C004-TS-144 pass; the review record of C004-TS-145 is `passed`; `docs/chg004-evidence.md` covers C004-DOD-001 to C004-DOD-016, C004-DOD-019 and C004-DOD-020 on the final implementation commit | C004-T-040, C004-T-041, C004-T-042, C004-T-043 |
| C004-M-09 | Release 0.2.0 | The release evidence of Q-release-02 is met, the measured pair is in the README, and 0.2.0 is published | `docs/release-0.2.0-evidence.md` records the four release eval tasks, the Copilot injection summary, the Copilot release check with its replay reports and VS Code checklist record, and the measured pair; C004-TS-146 and C004-TS-148 pass and the review record of C004-TS-149 is `passed`; `npm view architect-sdd@0.2.0 version` prints `0.2.0` and the tag `v0.2.0` exists | C004-T-044, C004-T-045, C004-T-046, C004-T-047, C004-T-048, C004-T-049, C004-T-050, C004-T-051 |
| C004-M-10 | Close | CHG-004 is archived into the living specs | `.sdd/_archive/004-cost-and-token-efficiency/` exists and DOD-G-06 has its evidence | C004-T-052 |

## 4. Demos

`sdd` in the Steps stands for `node <repository>/plugins/architect/scripts/sdd.mjs`, the bundle of the working tree. "The demo
workspace" is a temporary git repository outside this repository made with `sdd init` and `sdd change new "Export to CSV"
--profile full`, whose constitution sets `Read session usage | yes` and whose `CLAUDE_CONFIG_DIR` points at a folder with the
sample transcripts of `tests/integration/chg004/` (C004-T-015). No step starts a paid session and no step reads a transcript of this repository: the demos of C004-M-05 and
C004-M-07 read recorded result files.

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C004-T-002 | C004-M-01 | — | — | — | foundation | The milestone commits evidence and makes a copy of transcripts; no scenario of the spec covers either (`10-spec/10-context/scope.md` §1, plan items), and the later milestones show their use |
| C004-T-008 | C004-M-02 | 1. write the fixture workspace of the C004-TS-126 test with its sample transcripts into a temporary folder outside this repository (C004-T-008, step 4), set `CLAUDE_CONFIG_DIR` to its transcript folder and run `sdd usage 005` in it<br>2. note the size of its `.sdd/usage.jsonl`, run `sdd usage 005` again and compare the size | Step 1 prints three baseline entries of CHG-005 at 09:00, 11:00 and 13:00 with the totals 300, 500 and 700, and appends them; step 2 prints the same entries, appends nothing and the size is unchanged | C004-TS-126, C004-TS-151 | — | — |
| C004-T-013 | C004-M-03 | 1. in the demo workspace, `sdd id next REQ --change 001 --count 3`<br>2. `sdd review-baseline 001 10-spec`, change one word of a requirement, then `sdd changes 001 --since review --phase 10-spec`<br>3. `sdd pack 001 --phase 10-spec --since review`<br>4. `sdd check 001` | Step 1 prints three IDs in ascending order; step 2 lists the changed requirement as modified with its linked IDs; step 3 prints the path of a pack under `packs/` that holds the requirement's text; step 4 prints the lint counts, the coverage line and no stale phase | C004-TS-402, C004-TS-405, C004-TS-415, C004-TS-215 | — | — |
| C004-T-018 | C004-M-04 | 1. in the demo workspace with `10-spec` approved, `sdd change revise 001 10-spec --kind correction --reason "retention 45 days"`<br>2. `sdd gate show 001 10-spec`<br>3. `sdd estimate 001 10-spec` | Step 1 appends a Gate log row `**Revise** (correction)` and one usage entry; step 2 prints `Correction check: pass`, the Range line with `no recorded change` and the Measured line of the open window; step 3 prints the same range | C004-TS-315, C004-TS-303, C004-TS-326, C004-TS-131 | — | — |
| C004-T-024 | C004-M-05 | 1. `node evals/harness/task-spend.mjs --label c004-t022 --task C004-T-022 --limit 8 --next-cap 1.50`<br>2. open the pair record and the replay record in `docs/chg004-evidence.md` | Step 1 prints six or seven sessions, each with `caps.usd` 1.50, and a sum of at most 8 USD; step 2 shows the scoped sum not below the whole-phase sum, C004-TS-208 per run, and the replay result `passed` | C004-TS-208, C004-TS-209, C004-DOD-019 | — | — |
| C004-T-029 | C004-M-06 | 1. `npm test -- chg004`<br>2. `npm run generate -- --target copilot --target opencode`<br>3. open the generated conductor of the OpenCode package | Step 1 passes every text test of the change; step 2 reports no finding; step 3 shows the range rule with `measured on Claude Code`, the single-author rule and the correction path | C004-TS-135, C004-TS-214, C004-TS-220, C004-TS-301 | — | — |
| C004-T-039 | C004-M-07 | for each eval task of C004-M-07, `node evals/harness/task-spend.mjs --label c004-t<nnn> --task C004-T-<nnn> --limit 5 --next-cap 0.50` | Each prints its sessions with `caps.usd` 0.50 and a sum of at most 5 USD; the record in `docs/chg004-evidence.md` shows every case at 3 of 3, or 9 of 10 after its check | C004-TS-201, C004-TS-133, C004-TS-222, C004-TS-503 | — | — |
| C004-T-043 | C004-M-08 | 1. `git show --stat` of the final implementation commit that `docs/chg004-evidence.md` names<br>2. `npm run build`, then `git status --porcelain plugins/architect/scripts`<br>3. `sdd check --help`, `sdd usage --help`, `sdd estimate --help` | Step 1 shows the commit; step 2 prints nothing; step 3 prints the help of each verb with exit code 0 | C004-DOD-013, C004-DOD-001 | — | — |
| C004-T-051 | C004-M-09 | 1. `npm view architect-sdd@0.2.0 version`<br>2. `git tag --list v0.2.0`<br>3. open the 0.2.0 entry of `CHANGELOG.md` | Step 1 prints `0.2.0`; step 2 prints `v0.2.0`; step 3 shows a part for each of CHG-004, CHG-006 and CHG-007 | C004-DOD-017, C004-TS-148 | — | — |
| C004-T-052 | C004-M-10 | — | — | — | no-visible-effect | The archive moves the change folder and merges its requirements and glossary into the living specs; nothing a user runs changes |

## 5. Eval spend by task

Notional USD on the subscription. Expected from C004-OA-004 (0.30 per conductor session, 1.13 per pair session, the release
suites as estimated there); the limit is the task's stop line of §1 rule 2.

| Task | Sessions | Session cap | Task limit | Expected |
|---|---|---|---|---|
| C004-T-022 planted-defect pair | 6, a seventh only for one failed run | 1.50 | 8.00 | 6.80 |
| C004-T-030 round eval cases, probes | 8 | 0.50 | 5.00 | 2.40 |
| C004-T-031 range and auditor cases, probes, `TS-715` (`TS-714` not run) | 5 | 0.50 | 5.00 | 1.50 |
| C004-T-032 to C004-T-038, counted runs | 9 each | 0.50 | 5.00 each | 2.70 each |
| C004-T-039 auditor counted runs and reserve | 3, up to 7 more for one 10-run check | 0.50 | 5.00 | 0.90 to 3.00 |
| C004-T-044 release regression evals, `toy-g3` left out (Q-toyg3-01) | 10 | 0.50 | 5.00 | 3.33 |
| C004-T-045 routing suite, first 21 cases | 21 | 0.50 | 5.00 | 2.85 |
| C004-T-046 routing suite, other 21 cases | 21 | 0.50 | 5.00 | 2.85 |
| C004-T-047 Claude Code injection suite, with INJ-22 and the reruns of Q-injcap-01 and Q-injexp-01 | 22, then up to 5 more | 0.50 | 7.50 | 4.50, then about 2 to 2.50 |
| **Total** | **159 to 172** | | **80.50** | **about 46 to 49** |

The task limits add up to 80.50 USD; rule 5 of §1 stops the change at 75 USD for P-01. The release set of Q-release-02 is the
0.1.1 evidence pattern without the first `toy-g3` session, whose 6.00 USD cap exception C004-NFR-104 does not allow
(Q-toyg3-01, P-01's answer "Leave toy-g3 out"); `docs/release-0.2.0-evidence.md` names it as left out with that reason. For
the same cap, `TS-714` of CHG-001 is not run (recorded sessions of 0.55 to 1.13 USD, E-118): the edited critic is checked by the
pair of C004-T-022, and the gap stands with the other critic evals in `60-test-plan.md` §6.3. Outside the runner: the Copilot injection
suite (C004-T-050, about 2.20 USD of Copilot AI Credits), the VS Code checklist (C004-T-050, at least about 4 USD of them) and the measured pair (C004-T-048, plan usage bounded by its token
stops).
