---
id: "C013-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-013"
phase: 20-plan
status: draft
---
# CHG-013 — Hand-off to the implementer

## Reading order
1. `.sdd/_constitution/constitution.md`: Global DoD, Forbidden technologies, Version control, Language & conventions.
2. `.sdd/013-git-option-hole-in-the-command-filter/10-spec/spec.md`: Domain notes first, then C013-IF-001 and C013-IF-002, then the requirement and the
   scenarios that your task names.
3. `.sdd/013-git-option-hole-in-the-command-filter/10-spec/dod.md`.
4. `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md`: Strategy with the closing steps of a guard commit, then your task and the rows of the
   Test mapping that it names.
5. From C013-T-003 on: `docs/spikes/S-09-shell-words.md`, which C013-T-001 writes.
6. When a text cites them: the E-nn entries in `.sdd/013-git-option-hole-in-the-command-filter/00-ideation/evidence/baseline-survey.md`.

## Rules
- Do not change approved spec artifacts; report a spec defect instead.
- Write the tests listed in a task's `verified_by` first, then implement.
- Commit once per task with the task ID in the message. The report lines that `sdd task set` and `sdd defect add` write go into a small commit of their own, as
  in the history of this repository ("CHG-013: C013-T-001 done (<sha>)").
- **Order.** No commit changes `src/hooks/guard-bash.ts` before the commit of C013-T-001 (C013-NFR-002, C013-DOD-003).
- **Safety.** A refused spelling is only ever given to these five receivers:
  1. the guard, for its decision: a test, the replay of the Copilot guard hook, or a call file on the standard input of `guard-bash`;
  2. the script that prints its words;
  3. git in a scratch repository with the harmless pager script;
  4. the sdd MCP server, in its tests and its two replays. It refuses the git options itself and starts the words as read, without a shell. In the replay its
     PATH holds only stubs and Node.js (`tests/replay/adapters/package.ts:58`), so only `node` and the sdd CLI really run, inside the throw-away fixture.
     `bench/mcp-refusals.mjs` asks the server too: it takes only cases that the server refuses, in a temporary folder, but with your own PATH, so it runs
     after closing step 4 only;
  5. OpenCode, in the replay of closing step 4 and nowhere else, after "Check before the OpenCode replay" in `plan.md` has passed. There the shell and git are
     real; the check says where a file lands and why no program starts.

  Keep the spellings in files. Never type one in a shell of your session, and never try one against the live guard of a session, your own or that of an agent
  you start.
- **Record of the shell facts.** "What a result of the record leads to" in `plan.md` says for each kind of result whether you go on, add a form or open a
  defect. A contradiction stops the work on that form only. The conductor and P-01 decide the defect, and the conductor revises the spec; the five steps there say
  in which order your commits and that edit land. The rows go into the list of open rows first, so that `npm run check` stays green for every session.
- **Shared files.** C004-T-012 and C004-T-013 of CHG-004 change `tests/guards/bash-corpus.json`, the bundle, the replay reports and `src/cli/commands.ts` in
  another session, on the same branch and in the same folder. Those two tasks and C013-T-002 to C013-T-004 run one after the other, never at the same time. Agree on
  the turn through the conductor before you start. Case IDs are the next free `BG-` number at that moment.
- **Own hunks.** Commit only what your task changed, and name the files in the commit. Leave every other change in the folder as it is, above all under `.sdd/`.
- **One commit for guard and corpus.** It also holds the rebuilt bundle and the four regenerated reports. Follow the closing steps of a guard commit; the
  option `--version 0.0.1` is part of each replay.
- **Tests that bind the work** are listed in `plan.md`. Do not change one to make it pass. If a rule cannot be built without that, open a defect.
- **No push.** Nobody pushes before the last guard commit is on `main`: that of C013-T-002, reopened for C013-REQ-109, beside those of C013-T-003 and C013-T-004. This holds also from another session or to another branch. P-01
  pushes (C013-DOD-006).
- Every `--note` and `--reason` value and every report field edited by hand is one line; a second line makes the approved plan stale.

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.1.1
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status`
and fill `report.commit`, `report.completed_at` and `report.notes`.

CHG-013 is a lite change, so its tasks are sections of `plan.md` without frontmatter. The fallback there is to write the lines `- **Status:** <status>`,
`- **Commit:** <sha>`, `- **Completed at:** <YYYY-MM-DD>` and `- **Notes:** <text>` in exactly this form, the last three after the Done when list of the task.

- C013-T-001 reports in its note the number of facts and the length of the lists B, C and D.
- C013-T-006 reports the final implementation commit as its commit and names its own evidence commit in the note.
- If a review or a measurement of C013-T-006 fails, set C013-T-006 `blocked`, reopen the task that owns the fault with `--status in-progress`, fix it there, and
  start C013-T-006 again.

## Definition of change done
- Every task other than C013-T-007 is `done` before C013-T-007 runs `sdd archive 013`.
- `docs/chg013-evidence.md` holds the evidence of C013-DOD-001 to C013-DOD-005 and of DOD-G-01 to DOD-G-07.
- No open defect of CHG-013.
- `.sdd/_living/CAP-packaging-safety.md` holds C013-REQ-101 to C013-REQ-109.
- C013-DOD-006 is proved after the push of P-01, which may come after the archive.

### After the last task
For the conductor:

1. **Push and C013-DOD-006.** Directly before the push run `git fetch --all`, then
   `git log --oneline --remotes -- .sdd/013-git-option-hole-in-the-command-filter .sdd/_archive/013-git-option-hole-in-the-command-filter .sdd/010-reliable-records-and-role-tools`.
   It prints nothing: no public branch holds a description yet. If it prints a commit, do not record the item as proved; tell P-01. Then P-01 pushes `main`. After it,
   for each commit of C013-T-002 to C013-T-004 that the evidence file names, `git merge-base --is-ancestor <sha> origin/main` exits 0, and
   `git log --oneline origin/main -- src/hooks/guard-bash.ts` lists every one of them, the one with C013-REQ-109 included. Write the three outputs into `docs/chg013-evidence.md`, the empty one too.
2. **CHG-010.** Nothing to do: its spec and plan, approved on 2026-12-11, build on this change.
3. **CHG-008.** Its comparison commit is cut after this change; the case counts in its texts are out of date.
4. **CHG-004.** Give it the line for the release notes of 0.2.0 from `plan.md`, Rollout and rollback.

## Ordered task list
| # | Task | Title | File |
|---|---|---|---|
| 1 | C013-T-001 | Record of the shell facts, with its harmless script | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
| 2 | C013-T-002 | Git options refused in every spelling, with the allowed spellings pinned | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
| 3 | C013-T-003 | Bash forms and Git Bash paths refused, with the corpus mark and the replay rule | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
| 4 | C013-T-004 | PowerShell forms refused, with the reasons and the caller name | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
| 5 | C013-T-005 | Rules and limits in `SAFETY.md` and in the conventions of the agents | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
| 6 | C013-T-006 | Measurements, reviews and DoD evidence on the final implementation commit | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
| 7 | C013-T-007 | Archive CHG-013 into the living specs | `.sdd/013-git-option-hole-in-the-command-filter/20-plan/plan.md` |
