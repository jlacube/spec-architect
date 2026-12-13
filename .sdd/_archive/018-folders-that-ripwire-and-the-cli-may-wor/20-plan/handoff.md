---
id: "C018-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-018"
phase: 20-plan
status: draft
---
# CHG-018 — Hand-off to the implementer

CHG-018 makes the guards refuse every allowed command that would make the sdd CLI, ripwire or ast-grep work in an agent folder, ripwire
outside the repository, or any program but the `node` form of the sdd CLI run in a session folder in an agent folder; it refuses writes of
`.git`, `HEAD` and `.gitattributes`, a gate commit of a change folder that holds a repository, and a living-file name with parts of a path. It
ships with 0.2.0. Start after G3 is approved. Paths below are relative to the repository root.

## Reading order
1. `.sdd/_constitution/constitution.md`: Global DoD, Forbidden technologies, Version control, Language & conventions.
2. `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/spec.md`: Requirements, "Words" and "Names", first; then Interfaces
   ("Refusal texts", C018-IF-001 to C018-IF-003), "What the plan must know", and the requirement and scenarios that your task names.
3. `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/10-spec/dod.md`.
4. `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md`: Strategy, with "Decisions of the plan", the closing steps of a guard
   commit, "Tests that bind the work" and "Ordering with CHG-004 and CHG-010"; then your task and the rows of the Test mapping that it names.
5. The decisions that your task names: `20-plan/20-decisions/ADR-001-unicode-name-comparison.md` (C018-ADR-001) and
   `ADR-002-gate-commit-walk.md` (C018-ADR-002); `20-plan/questions-log.md` (Q-linkgap-01 to Q-linkgap-03).
6. `20-plan/30-impact/`: `regression-set.md` (the R1 to R4 entries that the task cites), `hotspots.md` §3 to §5, `blast-radius.md` §3.
7. From C018-T-003 on: `docs/spikes/S-10-agent-folders.md`, which C018-T-001 writes.

## Rules
- Do not change approved spec artifacts; report a spec defect instead (`sdd defect add`), set the task `blocked`, and do not work around it.
- Write the tests listed in a task's Verified by first, see the new refused rows fail, then implement.
- Commit once per task with the task ID at the start of the message, naming the files you commit. The report lines that `sdd task set` and
  `sdd defect add` write go into a small commit of their own ("CHG-018: C018-T-001 done (<sha>)").
- **Order.** No commit changes a file below `src/` before the commit of C018-T-001 (C018-NFR-002, C018-DOD-003). Work in the order of the list
  below; while a task is `blocked`, go on with the next entry whose Depends on are all `done`.
- **Shared tree with CHG-004.** CHG-004 runs in another session on the same branch and folder. Before you start a task, agree the turn with the
  conductor: the table "Ordering with CHG-004 and CHG-010" of `plan.md` names, per task, the CHG-004 tasks it must not run beside and the CHG-004
  task it must land before. In short: C018-T-002 before `C004-T-022` starts; C018-T-006 and C018-T-010 never beside `C004-T-014`, `C004-T-015` or
  `C004-T-017`; C018-T-002, C018-T-005, C018-T-007, C018-T-008 and C018-T-010 never beside a host-package task of CHG-004 (`C004-T-019`,
  `C004-T-020`, `C004-T-023`, `C004-T-025`, `C004-T-026`, `C004-T-027`, `C004-T-029`); every commit of CHG-018 outside `.sdd/` and `docs/`,
  C018-T-013's included, before `C004-T-042`.
- **Paid sessions of CHG-004.** While a paid session of CHG-004 is under way (`C004-T-022`, `C004-T-030`, `C004-T-031` with its one run of
  `TS-715`, which is never repeated, `C004-T-032` to `C004-T-039`, and `C004-T-044` to `C004-T-047` after `C004-T-042`), no CHG-018 task runs
  and no file of CHG-018 is uncommitted under `src`, `tests`, `plugins`, `scripts`, `evals`, `bench`, `docs` or `package.json`. A task runs
  from `in-progress` to its commit; C018-T-014 from its step 1 to its commit. Each preconditions list of C018-T-005 to C018-T-011, C018-T-013
  and C018-T-014 says so. A commit that changes the bundle or a host package (C018-T-005 to C018-T-011) lands between two series, never inside
  one; a series is the paid sessions of one CHG-004 task, from its first to its last. The conductor agrees the window with the conductor of
  CHG-004 ("Paid sessions of CHG-004" in `plan.md`). A bench run of C018-T-007 or C018-T-008 leaves no result file behind.
- **Own hunks.** Commit only what your task changed. Leave every other change in the folder as it is, above all under `.sdd/`, and commit nothing
  of `.claude/agent-memory/`.
- **Safety.** A refused command or spelling is data in a file. Give it only to the guard (a test, a replay, or a call file on the standard input
  of `guard-bash` or `guard-path`), to the scripts of C018-T-001 in a scratch folder, or to the sdd MCP server and OpenCode in their replays.
  Never type one in a shell of your session, and never try one against the live guard of a session. Fixtures with `.git`, `HEAD` or links are
  built in temporary folders outside the repository and removed after the test.
- **One commit for guard and corpus.** It holds code, tests, corpus, generated tables, the rebuilt bundle and the four regenerated reports; follow
  the closing steps of a guard commit in `plan.md`, with `--version 0.0.1` in each replay. A conflict in the bundle or a report is solved by a
  build or a replay, never by merging text.
- **Tests that bind the work** are listed in `plan.md`; do not change one to make it pass. If a rule cannot be built without that, open a defect.
- **Record of the facts.** "What a result of the record leads to" in `plan.md` says for each kind of result whether you go on or open a defect;
  a defect stops only the work it names.
- **No push.** Nobody pushes before the release of 0.2.0, also not from another session or to another branch; P-01 pushes (C018-DOD-012).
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

In this repository the install is not needed: `sdd` in the four other lines is `node plugins/architect/scripts/sdd.mjs`, the bundle as last built
and committed. Run no `sdd` command while `npm run build` or `npm run check` runs.

**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status`
and fill `report.commit`, `report.completed_at` and `report.notes`.

CHG-018 is a lite change, so its tasks are sections of `plan.md` without frontmatter. The fallback there is to write the lines
`- **Status:** <status>`, `- **Commit:** <sha>`, `- **Completed at:** <YYYY-MM-DD>` and `- **Notes:** <text>` in exactly this form, the last
three after the Done when list of the task.

- C018-T-001 reports in its note the number of runs and the letter of each fact.
- C018-T-012 is the final implementation commit X. C018-T-013 reports X as its commit and names its own evidence commit in the note. It
  commits no replay report: in a clean checkout of X it replays the four reports from the bundle of X and compares each case's decision with
  the report committed at X (its step 4). A difference reopens C018-T-012, which commits the four reports again in a new commit; that commit
  becomes X.
- The reviews of C018-TC-080 (C018-T-013) and C018-TC-081 (C018-T-014) are done by a reviewer whom the conductor names and who wrote none of
  what is reviewed; the implementer records role, date and result.
- If a review or a measurement of C018-T-013 fails, set C018-T-013 `blocked`, reopen the task that owns the fault with `--status in-progress`, fix
  it there, and start C018-T-013 again.
- C018-T-014 is set `in-progress` before the archive and keeps that status in the archive.

## Definition of change done
- Every task other than C018-T-014 is `done` before C018-T-014 runs `sdd archive 018`.
- `docs/chg018-evidence.md` holds the evidence of C018-DOD-001 to C018-DOD-011 and C018-DOD-013 and of DOD-G-01 to DOD-G-07, taken on the final
  implementation commit, which is an ancestor of the commit of `C004-T-042`.
- No open defect of CHG-018 (DOD-G-07), D-001 and every defect that the record opened included. The conductor closes D-001 with
  `sdd defect close`, the revised spec as its resolution, when G2 of the revision is approved and before G3; no task closes it.
- `.sdd/_living/CAP-packaging-safety.md` holds the ADDED requirements, each MODIFIED one has replaced the entry it cites, and the glossary holds
  the rows of "Glossary delta" (C018-DOD-010).
- C018-DOD-012 is proved after the push of 0.2.0, which may come after the archive.

### After the last task
For the conductor:

1. **Push and C018-DOD-012.** Directly before the push of 0.2.0 run `git fetch --all`, then
   `git log --oneline --remotes -- .sdd/018-folders-that-ripwire-and-the-cli-may-wor .sdd/_archive/018-folders-that-ripwire-and-the-cli-may-wor`.
   It prints nothing. If it prints a commit, do not record the item; tell P-01. After P-01 has pushed, for each commit of C018-T-003 to C018-T-012
   that the evidence file names, `git merge-base --is-ancestor <sha> origin/main` exits 0. Write the outputs into `docs/chg018-evidence.md`,
   the empty one too.
2. **CHG-004.** Give it the line of `CHANGELOG.md` from C018-T-012 for the release notes of 0.2.0. Its draft `C004-IF-006` still keeps the `--cwd`
   of `changes` and `estimate` unrestricted; its next revision takes the text of C018-IF-001, "Contract texts that change".
3. **CHG-010.** Its defects `D-002` to `D-005` are resolved by a revision of CHG-010 before its tasks `C010-T-023`, `C010-T-024` and `C010-T-032`
   to `C010-T-035` start.
4. **CHG-008.** Its parity corpus takes the changed rules as new rows; the case counts in its texts are out of date.

## Ordered task list
| # | Task | Title | File |
|---|---|---|---|
| 1 | C018-T-001 | Record of the four facts, with its harmless scripts | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 2 | C018-T-002 | The sentence on `--cwd` in the conventions | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 3 | C018-T-003 | Name and agent-folder module | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 4 | C018-T-004 | Fixtures with `src`, allowed cases pinned, replay rule for a session folder | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 5 | C018-T-005 | Path guard: names refused in writes, with the OpenCode `edit` rules | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 6 | C018-T-006 | sdd CLI: gate commit walk and archive name check | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 7 | C018-T-007 | Bash guard: session folder, workspace root and script word of the `node` form | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 8 | C018-T-008 | Bash guard: path words of ripwire and ast-grep | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 9 | C018-T-009 | Bash guard: `--cwd` of every subcommand | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 10 | C018-T-010 | Bash guard: Serena, the reasons of the `deny` rows and the summary | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 11 | C018-T-011 | Bash guard: places of Git Bash, allowed spellings and the count of C018-NFR-001 | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 12 | C018-T-012 | `SAFETY.md` and the line of `CHANGELOG.md` | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 13 | C018-T-013 | Measurements, reviews and DoD evidence on the final implementation commit | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
| 14 | C018-T-014 | Archive CHG-018 into the living specs, with the glossary rows | `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/20-plan/plan.md` |
