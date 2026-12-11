---
id: "C010-PLAN-ROLLOUT"
artifact: plan/rollout
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Rollout and rollback

CHG-010 is carried by the release 0.3.0, after 0.2.0 (C010-ADR-001). Until then its work is committed in this repository only, and the sessions here load the installed release. No task pushes before
C010-T-064, and nothing is pushed, tagged or published without P-01's word for that step.

## Migration steps

The update rewrites no file and repeats no gate (C010-CON-05): old approvals keep hash rule 1, old reports keep the old reader, archived changes stay as they are.

| Step | What | Task |
|---|---|---|
| 1 | **Switches in this repository,** each one commit: S1 hash rule 2, S2 gates on the state log, S3 gate commit by the new builder, S4 plugin texts (C010-ADR-004). Until 0.3.0 is installed, gates of this repository run the installed release, so its approvals and Gate log rows keep the old form | C010-T-010, C010-T-016, C010-T-024, C010-T-026, C010-T-027, C010-T-028, C010-T-029 |
| 2 | **Gate G0 in this repository.** P-01 decides on the row and sentence for record commits and on the Quality bar for rejected blockers. The decision is recorded and committed by the bundle of the tree | C010-T-025 |
| 3 | **Release 0.3.0:** version carriers and CHANGELOG, release checks, then npm, host packages, marketplace entry, tag and GitHub release with P-01 | C010-T-062, C010-T-063, C010-T-064 |
| 4 | **Update of a workspace.** All sessions that use it update together, also those on other branches or machines: an older CLI marks phases approved by rule 2 as stale and does not see review files (C010-RISK-028) | C010-T-062 (release notes) |
| 5 | **Open changes after the update.** A change that holds an old report keeps it, and its findings count by the old rule to its end. A change without a report gets review files from its first review. Waivers and decisions of both go into the state log from the next command on. A phase approved before the update stays approved; its links are protected from its next approval on, and `sdd stale check` names it until then | C010-T-010, C010-T-016 |
| 6 | **Archive** after the publish: `sdd archive 010` merges requirements and glossary into the living specs | C010-T-065 |

### What a user has to do

| Situation | Step | Without it |
|---|---|---|
| several sessions, machines or people use one workspace | update all of them at the same time; `sdd --version` prints `0.3.0` in each | C010-RISK-028 |
| an open plan has a hand-off from before the update | report a defect with `sdd defect add --ref <ID> --by implementer --summary "…"`; its other commands still work | the command is refused once and names `--by` |
| the conductor is to commit records outside gates | add the row `Commit named records under .sdd/ outside gate approvals` with `yes` to the section `## Version control` of the constitution and approve it at G0 (`/architect:gate constitution`) | `sdd commit` refuses with ERR-CLI-036, and the user commits records himself, as before |
| the constitution is edited later | approve it at G0 again before the next record commit | `sdd commit` refuses every call |
| gate commits or record commits are used in a repository with a `pre-commit` hook | git 2.36 or later (`git --version`) | `sdd gate approve --commit` refuses before the approval and `sdd commit` refuses, both with `git: <detail>`; an approval without `--commit` still works |
| a project enforces rules with a `commit-msg` or `prepare-commit-msg` hook | nothing can be set: of the hooks only `pre-commit` runs on these two commits (C010-IF-010 §4) | their messages do not pass that rule |
| the conductor is to answer on pull requests | a GitHub token that can only read, with the permissions that the README names; Claude Code in Bash only | without a sign-in the conductor says that it cannot read them |

## Feature flags

| Flag | Where | Default | Effect when on | Task |
|---|---|---|---|---|
| `Commit named records under .sdd/ outside gate approvals` | `## Version control` of `.sdd/_constitution/constitution.md` | `no` (template; a missing row is no) | `sdd commit` runs, and the conductor commits its records in the same turn (C010-IF-010 §1, §2) | C010-T-023, C010-T-025 |
| `Commit .sdd/ at each gate approval` | the same table | as each repository has it today | unchanged; `yes` now also makes `sdd gate show` name what stops a gate commit, and the commit holds approved phases and records instead of the whole change folder | C010-T-024 |

Nothing else can be switched: hash rule, state log, gate checks and guard rows hold for every workspace from the update on.

## Rollback

Before the release a rollback is the revert of the faulty task's commit with the bundle, then `sdd task set <task-id> --status in-progress` for that task and the Verification of every done task that depends on
it. The later commits that build on it are reverted first, the newest before the others, and their tasks reopened. Where that would take back more than two tasks, the fault is corrected in a new commit of the
reopened task instead. A revert leaves the result files, the session table and the spike records as they are.

| ID | Trigger | Steps | Linked to |
|---|---|---|---|
| C010-RB-001 | A revert or merge conflicts in the bundle, or bundle and `src/` differ | Take either side, run `npm run build` on the resulting source and commit the bundle with it; never merge its text. After a guard commit run the closing steps of CHG-013 too, because the reports must come from this bundle | C010-T-004, C010-T-010, C010-T-016, C010-T-024, C010-T-031, C010-T-056 |
| C010-RB-002 | **S1** is faulty: an old approval reads as stale, or a comparison takes the wrong rule | Revert C010-T-010; rule 2 stays in its module, unused. Approvals by rule 1 are not touched. A phase that the tree's CLI approved in between has a hash of rule 2: the reverted CLI reads it as stale although its text is unchanged, and it needs a new approval. In this repository there is none, because gates run the installed release; `stale check` on CHG-004, CHG-008 and CHG-010 shows it | C010-T-010, C010-T-009 |
| C010-RB-003 | **S2** is faulty: a sound approval is refused, or a finding does not count | Revert C010-T-016 as a whole: reading and writing go back together, so no waiver stands in a place that nobody reads. A state log written in between stays as a file and counts at no gate; its waivers are then given again with `--waive`. In this repository no change has one | C010-T-016, C010-T-017, C010-T-018 |
| C010-RB-004 | **S3** is faulty: a gate commit takes a wrong file, leaves one out or stops without cause | Approve without `--commit` from then on; the approval does not depend on the commit. Revert C010-T-024: the old commit of the whole change folder comes back, with its refusal while anything is staged. Commits that were made stay, and nothing is amended. A missing gate commit is made with git by P-01 | C010-T-024, C010-T-022 |
| C010-RB-005 | `sdd commit` takes a wrong file or refuses a right one | Set the row to `no` by a decision at G0: the verb then refuses and changes nothing, in a released version too, without a new release. A wrong record commit that is not pushed is undone with `git revert` by P-01 or the implementer. Then correct C010-T-022 or C010-T-023 in a reopened task | C010-T-023, C010-T-025, C010-T-022 |
| C010-RB-006 | **S4:** a plugin text is wrong | Before counted runs: correct it in the reopened task, or revert its commit with pins and anchors together. C010-T-026 to C010-T-029 name each other's commands, so one of them is reverted alone only when no later one is done. After counted runs: the runs of every case that reads the text start again (C010-RISK-024). After C010-T-056: that task and C010-T-057 run again | C010-T-026, C010-T-027, C010-T-028, C010-T-029, C010-T-030 |
| C010-RB-007 | A guard commit allows or refuses wrongly | Revert guard, corpus, bundle and reports together, then run the closing steps. A wrong allow comes before all other work. After the release P-01 decides at once on 0.3.1 and deprecates 0.3.0 when a command that writes was allowed; until it is out, the host's own permission rules are the way to refuse the command | C010-T-031, C010-T-032, C010-T-033, C010-T-034, C010-T-035 |
| C010-RB-008 | ERR-CLI-028 or ERR-CLI-029 in a real change | The state log is never edited. Lock: when no `sdd` command runs, P-01 or the implementer deletes the file that the message names. Log: one of the two ways of C010-IF-003 §6 with the command of the message, then record again what is missing from review files and questions logs. The approvals stay valid, because the log lies outside every phase folder; only the next gate waits | C010-T-012, C010-T-017 |
| C010-RB-009 | A verb or option that no text names yet is faulty | Before C010-T-026: revert its task, or correct it when a later one builds on it. From C010-T-026 on a text calls it, so it is corrected and not reverted | C010-T-003, C010-T-004, C010-T-005, C010-T-006, C010-T-014, C010-T-015, C010-T-019, C010-T-021 |
| C010-RB-010 | An eval case, stand-in or cap row is wrong | Set the task that runs it `blocked`, start no session, and correct it in C010-T-036 or C010-T-038 to C010-T-041, reopened. Its earlier runs stay in the table and do not count | C010-T-036, C010-T-038, C010-T-039, C010-T-040, C010-T-041 |
| C010-RB-011 | The release fails | **Before the npm publish:** revert the commit of C010-T-062 and reopen it; the carriers go back to 0.2.0 with the bundle rebuilt. **After it:** no unpublish and no second 0.3.0. P-01 deprecates the version if needed, and the fix goes out as 0.3.1. Users are told to go forward to it, not back, because of C010-RB-012 | C010-T-062, C010-T-063, C010-T-064, C010-M-11 |
| C010-RB-012 | **A workspace goes back from 0.3.0 to 0.2.0** | All sessions go back together. (1) Do this between gates. (2) Phases approved by rule 2 read as stale; approve each again with the old CLI, whose approval a later 0.3.0 accepts as one of rule 1. (3) The old CLI does not read the state log: findings, waivers and decisions in it count at no gate, and a change with review files shows 0 findings. So a change with a file in `reviews/` is not taken to a gate with the old CLI; it waits for 0.3.1. (4) The files `state-log.jsonl`, `state-log.head` and `reviews/` stay where they are. After the way forward the log passes its check again, since nobody has written to it; a waiver given with the old CLI in between has to be recorded again. (5) The row on record commits has no effect on the old CLI | C010-T-064, C010-T-010, C010-T-016 |
| C010-RB-013 | The lint after the archive has a new error, or a wrong requirement was replaced | Undo the archive by git before any commit and any other `sdd` command, open a defect and set C010-T-065 `blocked`. Once the archive is committed, a fix is a new change | C010-T-065, C010-M-12 |

## Communication

- **During the implementation.** Every stop for P-01 goes through the conductor (`handoff.md`, "Where the implementer stops for P-01"). When C010-T-023 is done, the conductor tells the session of CHG-008 how many rows
  `src/cli/writing-commands.ts` then holds. When a session asks P-01 to push `main`, the conductor adds where CHG-010 stands (C010-RISK-015).
- **Release notes of 0.3.0** (C010-T-062): what users see of each capability, then the points of C010-DOD-012, each with its step from "What a user has to do". To "update together" belongs the reason that an older CLI
  counts no findings of a change with review files. Git 2.36, the hooks that do not run and the read-only token stand there too.
- **README and doctor** (C010-T-030): review files, overview page, text files, the two commits with their hook, and the permissions of the read-only token.
- **After the publish** the conductor tells P-01 three things for this repository: update every session now; approvals that stand keep hash rule 1; a change that starts from then on has review files.
