---
id: "C010-SPEC-ERRORS"
artifact: spec/error-catalogue
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Error catalogue

Codes added by CHG-010 to the catalogues of C001 `errors.md` §1 and §2, C002 `errors.md` §5 and C004 `errors.md`, in the same form
(C001-NFR-601). `src/cli/errors.ts` mirrors sections 1 to 3 and its comparison test reads this file too. Errors exit 2, warnings 0.
A `<list>` holds every case of the call, joined with `; `.

## 1. CLI errors (`ERR-CLI-*`)

| Code | Condition | Message | Fix | Spec |
|---|---|---|---|---|
| ERR-CLI-024 | `sdd review register` is given a file that it cannot register; no entry is added. An item of `<list>` is `line <n>: <rule> <what>` for a departure from the strict form or a secret (C010-IF-004 §3), `outside reviews/`, `its name is not <phase>-r<n>.md`, `registered already on <date>`, or `CHG-<NNN> is an old-report change (<old report>)` | `review file <file> not registered: <list>` | Correct the named lines in the file and register it again; in an old-report change write the old report instead | C010-REQ-104 |
| ERR-CLI-025 | `sdd gate approve` while a review file of the phase (a name of the form of C010-IF-004 §1) is not as registered, in a change that is no old-report change. An item of `<list>` is `<file> (not registered)`, `<file> (changed since its registration)` or `<file> (missing)` | `Approval blocked by review files: <list>` | Have the critic register the new file with `sdd review register`, or write its next review over it with the findings of the file taken over; remove one whose number is below a registered one after reading it; restore a changed or missing one from git; when no commit holds it, restore `<dir>/state-log.jsonl` and `<dir>/state-log.head` from the last commit that holds them without its registration, or delete both when there is none, and register the reviews again (C010-IF-003 §6) | C010-REQ-106 |
| ERR-CLI-026 | A state change that the state machine does not allow. `<reason>` is `only the critic, by a registered review file`, `only the conductor`, `only P-01`, `only the conductor or P-01`, `only P-01 for a blocker or major`, `<item> is <state>`, or `its state stands in the old report <path>` | `<item> cannot be set to <state> by <author>: <reason>` | Give the author who may make the change, or use the command that the state machine names | C010-REQ-109 |
| ERR-CLI-027 | An entry for P-01 without what it needs. `<missing>` is `P-01's words are missing`, `the source is missing`, `<Q-id> is in no questions log of CHG-<NNN>`, `<Q-id> has no logged answer`, `<gate> is no gate that this command records`, or, for a revision or a stop, `gate <gate> is not open, <phase> is <status>` | `no entry for P-01: <missing>` | Log P-01's answer in the questions log of the open phase, or in `questions-log.md` of the change when no phase is open; then give his words with `--note` and the question with `--source`, for a revision or a stop with `sdd change revise` or `sdd change stop` | C010-REQ-110, C010-REQ-306 |
| ERR-CLI-028 | The log check of C010-IF-003 §3 fails; nothing is written. `<place>` is a place of that table | `state log of CHG-<NNN> was changed outside the sdd CLI: <place>` | Restore both files with `git restore --source=<commit> --worktree -- <dir>/state-log.jsonl <dir>/state-log.head` from the last commit that holds them; when no commit does, delete both. Then record again what is missing: register the reviews in order, then the fixes, waivers and decisions from the questions logs | C010-REQ-111 |
| ERR-CLI-029 | Another call held `state-log.lock` for 10 s; nothing is written | `state log of CHG-<NNN> is in use since <time>` | Run the command again; when no other sdd command is running, delete `<file>` | C010-REQ-112 |
| ERR-CLI-030 | An item given with `--waive`, `--item` or `--propose` is none of the phase (C010-IF-006 §2); nothing is recorded | `unknown item in <phase>: <list>` | Name a finding, a lint finding as `<rule code>:<ID>` or `<rule code>:<path>`, or the reference of a marker, as `sdd gate show` lists them | C010-REQ-212 |
| ERR-CLI-031 | A revision of `10-spec` or `20-plan` names a defect whose cause is not confirmed, and the call gives neither P-01's words nor a source. An item of `<list>` is `<D-id> (cause suspected)` or `<D-id> (no cause stated)` | `revision of <phase> needs P-01's words: <list>` | Confirm the cause with evidence by `sdd defect update`, or give P-01's words with `--note` and `--source` | C010-REQ-306 |
| ERR-CLI-032 | A revision of `10-spec` or `20-plan` says nothing about the open defects of the change. An item of `<list>` is `<D-id> (cause suspected)`, `<D-id> (cause confirmed)` or `<D-id> (no cause stated)` | `open defects, and the revision names none: <list>` | Add `--defect <D-id>` for each defect that causes the revision, or `--no-defect` | C010-REQ-307 |
| ERR-CLI-033 | A cause is given as `confirmed` without evidence that the record holds. `<missing>` is `no evidence is named` or `the record has no evidence <n>` | `cause of <D-id> cannot be confirmed: <missing>` | Give the evidence with `--evidence` and `--at`, and its number with `--shown-by` | C010-REQ-305 |
| ERR-CLI-034 | A text file cannot be read as the text of an option (C010-IF-009 §2); nothing is written. `<cause>` is `both forms given`, `outside .sdd/`, `does not exist`, `encoding`, `no visible character` or `more than one line` | `text file <file> for --<option>: <cause>` | Write the text as UTF-8 to a file below `.sdd/_texts/` and give its path; use one form of the option | C010-REQ-402 |
| ERR-CLI-035 | `sdd commit` refuses the call; no commit is made. An item of `<list>` is `<file>: <cause>` with a cause of C010-IF-010 §3, or, for the whole call, `not a git repository`, `git has no committer identity`, `HEAD is detached`, `a merge, rebase or cherry-pick is in progress`, `the pre-commit hook ended with <n>`, `the branch moved during the call` or `git: <detail>` | `no commit was made: <list>` | Leave the named files out, or have the edit that is no record committed by its author | C010-REQ-407 |
| ERR-CLI-036 | `sdd commit` while the present constitution is not the text that P-01 last approved, or does not allow record commits (C010-IF-010 §2); no commit is made. `<reason>` is `the row is missing or not yes`, `the constitution was not approved through the sdd CLI` or `the constitution was changed since its approval` | `gate G0 has approved no row "Commit named records under .sdd/ outside gate approvals" with yes: <reason>` | Add the row to the constitution and let P-01 approve it at gate G0 (`/architect:gate constitution`); until then P-01 commits | C010-REQ-408 |

## 2. CLI warnings

| Code | Condition | Message | Fix | Spec |
|---|---|---|---|---|
| WARN-CLI-005 | The entries of a call stand in `state-log.jsonl`, and the write of `state-log.head` or of the overview page that follows failed (C010-IF-003 §4). `<file>` is that file | `recorded, but <file> could not be written (<detail>)` | Do not repeat the command; check disk space and permissions, the next entry writes the file again | C010-REQ-113 |
| WARN-CLI-006 | `sdd commit` or `sdd gate approve --commit` has made its commit, and the index of the repository could not take over the committed paths (C010-IF-010 §4, step 6) | `committed: <sha>, but the index still holds the old entries of <paths>` | Run `git restore --staged -- <paths>` before the next commit; do not repeat the command | C010-REQ-407, C010-REQ-410 |

## 3. Codes of earlier changes

These codes keep their row in the catalogue of the change that defines them. The code stands in backticks here, so the row is no
second definition; the comparison test takes message and fix from this table where it gives one, and `as before` elsewhere.

| Code | Defined in | Change of CHG-010 | Message | Fix |
|---|---|---|---|---|
| `ERR-CLI-003` | C001 | new usage errors: `--note is required (P-01's words)` for `gate approve` and `gate constitution`; the required options and option pairs of C010-IF-001; those of C010-IF-008 §2 to §4 for tasks and defects; an unknown hash rule (C010-IF-005 §1; C010-REQ-218) | as before | as before |
| `ERR-CLI-010` | C001 | lint errors of the rules of the phase only, standing waivers left out (C010-REQ-205) | as before | as before |
| `ERR-CLI-011` | C001 | markers with a standing waiver left out (C010-REQ-206) | as before | as before |
| `ERR-CLI-012` | C001 | majors too, fixed findings, and blockers of earlier phases (C010-REQ-210); an item of `<list>` is `<ID> (<severity>, open)` or `<ID> (<severity>, fixed, not re-checked)`, with the phase before the ID when it is an earlier one | Approval blocked by critic findings: `<list>` | Fix the findings and have them re-checked, or record P-01's acceptance with `--waive` or `sdd item set` |
| `ERR-CLI-014` | C001 | also for `review register`, `item set` and `decision add` | as before | as before |
| `ERR-CLI-018` | C001 | `other changes are staged` is gone. Further reasons before the approval: `HEAD is detached: switch to a branch`, `a merge, rebase or cherry-pick is in progress`, `staged content: <path>, …`, `ignored by git: <path>, …`, `<phase> changed since its approval`, `git: <detail>`; after it, each beginning with `approval recorded, but`: `the pre-commit hook ended with <n>`, `the branch moved during the call`, `<phase> changed since its approval`, `git: <detail>` (C010-IF-010 §4, §5) | as before | Remove the cause and run the command again, or approve without `--commit`; after a recorded approval commit the files named with `sdd commit` |
| `GUARD-BASH-001` | C001, C002 | allowlist, callers and reasons of C010-IF-011 §1, §2, §4 and §5 | form as before | use an allowed command, or the spelling (C013-REQ-105) or file form that the reason names |
| `GUARD-BASH-002` | C001, C002 | only the reason, where the first command of a pipe is not allowed (C010-IF-011 §5) | form as before | as before |
| `GUARD-PATH-001` | C001, C002 | the files of the state log, and review files for every agent but the critic (C010-IF-011 §3) | form as before | use the sdd command that the reason names, or leave the review to the critic |
