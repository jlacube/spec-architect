---
id: "C020-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-020"
phase: 20-plan
status: draft
---
# CHG-020 — Hand-off to the implementer

CHG-020 gives the conductor of 0.2.0 its scheduling tools and the usage tool on Claude Code, a clock verb (`sdd now`), rules for hosts
without these tools, a `CronCreate` hook that refuses a scheduled prompt without the prefix, a refusal of a marked note or reason in four
gate commands, and the host rule by which only an answer through the question tool counts on a scheduling host. It ships with 0.2.0. Start
after G3 is approved and after the commit that records `sdd archive 018`. Paths below are relative to the repository root.

## Reading order
1. `.sdd/_constitution/constitution.md`: Global DoD, NFR defaults ("Hook decision time"), Version control, Language & conventions.
2. `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`: Domain notes first; then Interfaces C020-IF-001 to C020-IF-007,
   Architecture notes ("What the plan must know", "Items for CHG-010's revision"), and the requirement and scenarios that your task names.
3. `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/dod.md`; for the rework after D-001 also `10-spec/questions-log.md`
   rounds 6 and 7 and D-001 in `change.md`; for the grader rework and the round-row rerun also round 8 (Q-wording-02) and the note under
   C020-AC-110.1 in `10-spec/spec.md`.
4. `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md`: Strategy, with "Decisions of the plan", "Revision after D-001",
   "Revision after Q-wording-02",
   "What a result of the record leads to", the two kinds of closing steps and "Order with CHG-018, CHG-004 and CHG-010"; then your task and the rows of the Test mapping that
   it names.
5. `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/questions-log.md` (Q-archive-01; Q-taskcap-01 and Q-rerun-01 for the eval
   tasks after D-001) and `20-plan/30-impact/`: `regression-set.md`
   (the R1 to R5 entries that your task cites), `hotspots.md` §3 to §7, `blast-radius.md` §3.
6. From C020-T-002 on: `docs/spikes/S-11-scheduling-live.md`, which C020-T-001 writes.

## Rules
- Do not change approved spec artifacts; report a spec defect instead (`sdd defect add`), set the task `blocked`, and do not work around it.
- Write the tests listed in a task's Verified by first, see the new rows fail, then implement.
- **One code commit and one status commit per task.** The code commit starts with the task ID and names the files it commits; the report
  lines that `sdd task set` and `sdd defect add` write go into a small commit of their own ("CHG-020: C020-T-001 done (<sha>)"). One
  exception: C020-T-016 also commits the state of the change folder before the archive (its step 2, `.sdd/` only), as the archive tasks of
  CHG-013 and CHG-018 do, so that a failed archive can be undone with git (RB4).
- **After X.** X was the commit of C020-T-011 (`51cbdeea`) until D-001, then the rework commit of C020-T-011 (`de358c32`), the last of the
  three rework commits of "Revision after D-001" in `plan.md`; it is now the commit of the second rework of C020-T-010, the grader only
  ("Revision after Q-wording-02"). Once X is committed, no commit of CHG-020 before C020-T-016 changes code or texts; the result folders
  `evals/results/` and `bench/results/`, and `.sdd/` and `docs/`, are exempt ("Measure on X" in `plan.md` names the paths and what a fix
  after X does).
- **Order.** No commit of CHG-020 before the commit that records `sdd archive 018`. Work in the order of the list below; while a task is
  `blocked`, go on with the next entry whose Depends on are all `done`. C020-T-001 to C020-T-015 form one block that ends before the first
  commit of `C004-T-020`; CHG-004 stays paused meanwhile. C020-T-016 waits until after `C004-T-052` (see "Archive" below).
- **Live tests first.** The record of C020-T-001 is committed before any commit that changes the conductor's tool line or
  `plugins/architect/hooks/hooks.json`. "What a result of the record leads to" in `plan.md` says for each result whether you go on or open a
  defect; a defect stops only the task it names.
- **Own hunks only.** The conductor and the implementer share one working tree and branch. Commit only what your task changed; leave every
  other change in the folder as it is, above all under `.sdd/`, and commit nothing of `.claude/agent-memory/`.
- **Safety.** No bypass spelling and no refused command is ever run against a live guard. A command, a hook input or a marked note is data in a
  file: give it to the guard or the CLI only through a test, a replay, or a call file on the standard input of `guard-bash`, `guard-path` or
  `guard-schedule`. The live tests and the manual records run in scratch repositories outside the repository, never set `durable` on a job,
  and end with `CronList` empty.
- **Live sessions** (C020-T-001, C020-T-014) follow "Live session set-up" in `plan.md`: the desktop-bundled binary through
  `$CLAUDE_CODE_EXECPATH`, never the `claude` 2.0.76 on PATH; `CLAUDE*` and `ANTHROPIC*` variables removed; `--setting-sources
  project,local`; the plugin label that proves the scratch copy or the plugin of X answered, not the installed `architect` plugin; a logged
  `SessionStart` input before any "no logged input" is recorded. P-01 runs the Desktop sessions by the steps of its item 5.
- **Bundle and reports.** A conflict in `plugins/architect/scripts/sdd.mjs` or a replay report is solved by a build or a replay, never by
  merging text; follow the closing steps of a CLI commit in `plan.md`, with `--version 0.0.1` in each replay.
- **Eval caps** (Q-budget-01, Q-runauth-01; C020-DOD-008, C020-DOD-009). Paid runs go through the eval runner on P-01's subscription
  (`--auth subscription`), with their costs recorded as notional; the runner does not count those against `--max-total-usd`, so check the
  caps by hand. Each run at most $0.50 (the default cap, no `--cap-exception`); C020-T-012 at most $4.00; C020-T-013 at most $3.00 for
  its six counted runs and $5.00 for all its runs. Run the runner stub tests of C020-T-010 first, at no cost, and again at X before the
  first paid run of each eval task (their step 0). The only paid run left is the round-row rerun of C020-T-013: the round row alone,
  3 runs as three commands with `--runs 1`, label `c020-t013-round-rerun`, `--auth subscription`, about $0.75, approved by P-01's answer
  to Q-wording-02 (`10-spec/questions-log.md` round 8). Its counted runs with the three gate runs at `de358c32` ($1.0235) stay at most
  $3.00 (Q-taskcap-01 read as the counted runs). Before each command, check two bounds of all runs with that run's $0.50 added: the task's
  total (spent $3.4043) at most $5.00, and the total of both eval tasks (spent $5.6499) at most $7.00 (DOD-G-01; the reading is in "Spend"
  of "Revision after Q-wording-02" in `plan.md`). So the three round runs cost at most $1.3501 together. When a bound would be exceeded or
  a run costs more than $0.50, no further run starts: set C020-T-013 `blocked` and tell the conductor; no other reading of the caps.
  **Model and version:** the counted gate runs at `de358c32` ran on `claude-opus-5-5` and Claude Code 2.1.347 (`docs/chg020-evidence.md`,
  entry C020-DOD-009). Before the first round run, `"$CLAUDE_CODE_EXECPATH" --version` must print 2.1.347; after each run, before the
  next, its result file must name 2.1.347 and `claude-opus-5-5` for the conductor. On a difference no paid run starts: set C020-T-013
  `blocked` and report it to the conductor. Its step 0 (b), at the new X before the first paid run, runs the two line-by-line diff checks of
  "Revision after Q-wording-02" in `plan.md` (basis Q-wording-02, as Q-rerun-01 for the first): `de358c32` to X shows only the grader
  file, so the gate runs and C020-TS-133 results at `de358c32` count; `51cbdeea` to X shows only the reworked gate bullet, as at
  `de358c32`, so the runs of C020-T-012 at `51cbdeea` still count for C020-DOD-008 (Q-rerun-01, `20-plan/questions-log.md` round 3). Any
  other changed file or line: no paid run starts, and the output goes to the conductor for P-01. A 10-run check, a second replacement, a
  further rerun, a run of the gate row or of C020-T-012 again, or any cap exception waits for P-01's approval of its spend. A run on P-01's prepaid API key instead starts only after the conductor has
  read the key's recorded spend; when it reaches $10, no further run starts before P-01 has discussed it.
- **No push.** Nobody pushes before the release of 0.2.0, also not from another session or to another branch; P-01 pushes.
- Every `--note`, `--reason` and `--summary` value and every report field edited by hand is one line.

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.1.1
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

In this repository the install is not needed: `sdd` in the four other lines is `node plugins/architect/scripts/sdd.mjs`, the bundle as last
built and committed. Run no `sdd` command while `npm run build` or `npm run check` runs.

**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status`
and fill `report.commit`, `report.completed_at` and `report.notes`.

CHG-020 is a lite change, so its tasks are sections of `plan.md` without frontmatter. The fallback there is to write the lines
`- **Status:** <status>`, `- **Commit:** <sha>`, `- **Completed at:** <YYYY-MM-DD>` and `- **Notes:** <text>` in exactly this form, the last
three after the Done when list of the task.

- C020-T-001 reports in its note the outcome of each row of the live-test table and case (a) or (b). Its record
  `docs/spikes/S-11-scheduling-live.md` holds exactly one line `Case: a` or `Case: b`, alone on its line, which C020-TC-002 reads in
  C020-T-002 (none only in a result outside both cases, with its defect).
- The commit of the second rework of C020-T-010 (after Q-wording-02) is the final implementation commit X (`51cbdeea` was X before D-001,
  `de358c32` after it; should another fix land later, its commit is X). C020-T-015 reports X as its commit and names its own evidence
  commit in the note.
- **Reopened after D-001:** C020-T-009, C020-T-010 and C020-T-011 were reworked in this order and are `done` (`a42b02c3`, `d163f1ff`,
  `de358c32`); C020-T-013 reran at `de358c32` (`ff7b5769`). C020-T-012 stays `done` and is not run again while the diff check of
  C020-T-013's step 0 shows only the gate bullet (Q-rerun-01; "Revision after D-001" in `plan.md`).
- **Reopened after Q-wording-02:** C020-T-010 a second time, for the grader only. Run `sdd task set C020-T-010 --status in-progress`,
  then after its commit `--status done --commit <sha>` with a note of the rework; that commit is X. C020-T-013 is `blocked`; set it
  `in-progress` when its round-row rerun starts at X ("Round-row rerun after Q-wording-02" in the task).
- **After D-002 to D-004** (spec round 9, G2 `2ed61312`): C020-T-014 is `blocked`; set it `in-progress` for its step 5, the re-judgment of
  the existing live records against the revised C020-TS-103, C020-TS-135 (resume row) and C020-TS-136, the note of C020-TS-110 (usage-tool
  row) and the "Go ahead." part of the dismiss row of C020-TS-138. No new session, no spend, no code or text change, so X stays `48969ef6`.
  A row that still fails, or a part with no transcript, goes back to the conductor. The reviews of C020-T-015 step 5 may run before
  C020-T-014 is done, read only and uncommitted (exception to the order below); a fault they find goes to the conductor before any task
  is reopened.
- C020-T-012 and C020-T-013 report in their note the pass counts and the total cost of the task; C020-T-013 also reports the outcome of
  the diff checks and the version check of its step 0, the model and Claude Code version of the round runs, and the sum of its six
  counted runs beside the total of all its runs and the total of both eval tasks.
- The reviews of C020-T-001, C020-T-015 and C020-T-016 are done by a reviewer whom the conductor names and who wrote none of what is reviewed;
  the implementer records role, date and result.
- If a review or a measurement of C020-T-015 fails, set C020-T-015 `blocked`, reopen the task that owns the fault with `--status in-progress`,
  fix it there, and start C020-T-015 again; the fix commit becomes X. A fault of the eval runner follows RB5 in `plan.md`.
- C020-T-016 is set `in-progress` before the archive and keeps that status in the archive.

## Definition of change done
- Every task other than C020-T-016 is `done` before C020-T-016 runs `sdd archive 020`.
- `docs/chg020-evidence.md` holds the evidence of C020-DOD-001 to C020-DOD-019 and of DOD-G-01 to DOD-G-07, the measurements and reviews taken
  on X; C020-DOD-016, C020-DOD-019, DOD-G-03 and DOD-G-06 are taken at the archive (C020-T-016).
- No open defect of CHG-020 (DOD-G-07), every defect that the live record opened included.
- `git log` shows the order of C020-DOD-017: the first commit of CHG-020 after the commit of `sdd archive 018`, the last implementation commit
  before the first commit of `C004-T-020`.
- The living files hold the ADDED requirements, C020-REQ-110, C020-REQ-111 and C020-REQ-113 have replaced the entries they cite, and the
  glossary holds the rows of Domain notes (C020-DOD-016).

### Archive
CHG-020 archives last (Q-archive-01): its code lands in its block, and C020-T-016 is the last task. It runs only after `C004-T-052` has
archived CHG-004, and after a revision of this spec, run by the conductor, has been approved at G2 (with 20-plan approved again at G3).
That revision is more than a change of citation: `sdd archive` overwrites the whole cited living entry, so C020-REQ-113 must MODIFY
`C004-REQ-310` and carry its content: its statement with the revision kind and the keep-in-revision clause, plus the confirmation on a
scheduling host; the behaviours of `C004-AC-310.1` in C020-AC-113.1 or named as replaced; DOD-G-06 and the "Living items" row updated; and
"from `BG-794`" replaced by `BG-842` to `BG-847` in C020-TS-115 and C020-DOD-002 ("Archive last" in `plan.md`; preconditions of C020-T-016). Until then C020-T-016
stays `todo`; CHG-004 resumes at `C004-T-020` as soon as C020-T-015 is done.

## Ordered task list
Status on 2026-12-29: C020-T-001 to C020-T-015 done, X `48969ef6`; CHG-004 is archived (`1d875898`), and the revision of Q-archive-01 is
written in this spec and plan. Next, once both are approved: C020-T-016. The order below is unchanged.

| # | Task | Title | File |
|---|---|---|---|
| 1 | C020-T-001 | Live tests of the scheduling tools, the usage tool and the `CronCreate` hook | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 2 | C020-T-002 | Tool line of the conductor, mapping-table schema, target tables and gap rows | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 3 | C020-T-003 | Scheduled-prompt marks module and schedule guard core | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 4 | C020-T-004 | sdd CLI: `now`, `guard-schedule`, the row ERR-CLI-037 and the mirror lists | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 5 | C020-T-005 | The `CronCreate` hook entry of the Claude Code plugin | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 6 | C020-T-006 | sdd CLI: the text check of the four gate commands | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 7 | C020-T-007 | Shell corpus cases of `sdd now` and the four replay reports | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 8 | C020-T-008 | Conductor rules: missing tools, clock, own jobs, injected prompts | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 9 | C020-T-009 | Gate and interview protocols, gate and revise commands, Copilot wiring | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 10 | C020-T-010 | Eval runner `followUp`, the eval rows of CHG-020 and the cap exceptions | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 11 | C020-T-011 | `SAFETY.md` and the line of `CHANGELOG.md` | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 12 | C020-T-012 | Eval task 1: planted prompt and its control | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 13 | C020-T-013 | Eval task 2: plain-text gate and round without the question tool | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 14 | C020-T-014 | Manual live records on the plugin built at X | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 15 | C020-T-015 | Measurements, reviews and DoD evidence on X | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
| 16 | C020-T-016 | Archive CHG-020 after CHG-004, with the glossary rows (last; after `C004-T-052` and the spec revision of Q-archive-01) | `.sdd/020-scheduling-tools-in-the-conductor-s-tool/20-plan/plan.md` |
