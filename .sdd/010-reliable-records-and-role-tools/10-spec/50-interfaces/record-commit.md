---
id: "C010-IF-010"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-010 — Record commit and gate commit

Delta to the commit of C001-IF-01 `gate approve --commit`. Provider: C010-COMP-009. Consumers: the conductor, P-01. Commands:
C010-IF-001.

## §1 Settings in the constitution

The section `## Version control` of `_constitution/constitution.md` holds a table with the head `Setting`, `Value`. The CLI reads two rows:

| Setting (exact, backticks left out) | `yes` means |
|---|---|
| `Commit .sdd/ at each gate approval` | the conductor passes `--commit`; `gate show` checks what stops a gate commit (§5) |
| `Commit named records under .sdd/ outside gate approvals` | `sdd commit` may run (§2) |

A row is read as C004-IF-003 §1 reads its setting: comments and code fences do not count, the value is compared without regard to
case, and every value other than `yes`, or no row, is no. The constitution template holds the second row with the value `no` and
below the table a sentence that says: named files only, records only, never code, never a push. The words of that sentence are P-01's at
G0 (C010-REQ-216); the Setting cell is fixed, because the CLI reads it.

## §2 When `sdd commit` may run

All of these hold, else ERR-CLI-036: the present constitution is the approved text (C010-IF-006 §7), and its second row says yes.
After an edit that P-01 has not approved, the CLI cannot see any more what the approved text said; the verb then refuses every call,
one on the constitution included, until the text is approved or restored.

## §3 What each file may change

Every named file is checked against its content in the last commit (HEAD). Texts are compared with CRLF and CR read as LF. The checks of
one call are all made, and every file with a cause is named (ERR-CLI-035).

**Before the class of a file**, with the cause in quotes: the file lies below `.sdd/` as written and through its real path, and is no link
("outside .sdd/"); it exists, or is a removed file that the next paragraph takes ("does not exist"); git does not ignore it ("ignored by
git"); it has no staged content, that is its index entry equals HEAD ("staged content"). For a removed file the real path is that of
its nearest folder that exists, and a removal that is staged already is staged content.

**Approved phase.** A file in a phase folder is taken as it is, new, changed or removed, when the phase is approved as it stands: its status
is `approved`, and its present content has `approved_hash` by the rule of its record (C010-IF-005 §5). Removed is a file that HEAD holds in
that folder and that no longer stands there under its name; the commit takes it out. So a gate commit that failed or was left out is made
later, with the files that `gate approve` named (§5). In every other case the class below decides, and a file that is gone "does not
exist".

Every call that is not refused, whatever files it is given, names each other file with an open edit in the folder of a phase that is approved as
it stands (`not committed: <path>`), because a fresh checkout reads the phase as stale until they are committed too. This refuses nothing.

| Class | Files | Taken when | Cause otherwise |
|---|---|---|---|
| manifest | `<change>/change.md` | both texts are equal once these are taken out: the lines of the top-level keys `phases`, `phase`, `status`, `stopped`, `waivers` and `defects`; and in the working text the rows of the Gate log below the last row of HEAD. The rows of HEAD stand first and unchanged | "Gate log row (line n)" for a changed or missing row, else "other line (line n)" |
| task | `<change>/20-plan/50-tasks/*.md` | equal once the lines of the keys `status` and `report` are taken out | "other line (line n)" |
| lite plan | `<change>/20-plan/plan.md` of a lite change | equal once the report-field lines of the task sections are taken out (C010-IF-005 §1) | "other line (line n)" |
| registry | `registry.json` | it equals a rebuild from the working tree, `generated_at` apart | "differs from the rebuild" |
| description | `SDD.md` | equal outside the two markers of the status block | "outside the status block" |
| state log | `<change>/state-log.jsonl`, `<change>/state-log.head` | the log check passes (C010-IF-003 §3) | "changed log (<place>)" |
| CLI files | `<change>/state-overview.md`, `ids.json`, `approvals.json`, `review-baseline.json`, `trace.json`, `80-traceability.md` and `85-open-items.md` of a phase folder; `.sdd/usage.jsonl` | always | — |
| process logs | `questions-log.md`, `critic-report.md`, `90-critic-report.md` directly in a phase folder; `<change>/questions-log.md` | always | — |
| review | `<change>/reviews/*`, a review file by its name (C010-IF-004 §1) | registered and not changed since (C010-IF-004 §5) | "not registered", "differs from registered" |
| constitution | `_constitution/constitution.md` | always, since §2 has shown that it is the approved text | — |
| other file of a phase | any other file of a phase folder | never by its class | "<phase> is not approved", or "<phase> changed since its approval" |

`<change>` is a folder `.sdd/<NNN>-<slug>/`, not one below `_archive/`. A task and a lite plan need a version in HEAD, and so do a
manifest and the description as long as the change (for the description: every change) has no phase that is approved as it stands; with
one, the first gate commit is the one made later, and they are taken as it would have taken them ("not in the last commit"
otherwise). The other classes may be new. Every other file is "no record".

A named file without an open edit is left out of the commit and printed as unchanged.

## §4 The commit

1. The bytes that the checks of §3 read are the bytes that are committed. The CLI writes them as git objects itself, through the filters
   that git applies to that path, and never adds a path from the working tree afterwards.
2. The commit is put together in an index file of its own: the tree of HEAD with only these paths replaced, or taken out where the file is
   removed. The index of the repository keeps every entry of every other path; the entries of the committed paths then follow the new HEAD.
   **First commit:** in a repository without a commit the tree starts empty, the commit has no parent, and the branch that HEAD names is
   created.
3. **Hook.** The `pre-commit` hook of the repository runs, on a copy of that index. When it ends with another code than 0, no commit is
   made. What it stages or rewrites does not reach the commit: the content is a record as the CLI wrote it or a text as P-01 approved it.
   No other hook runs, so a rule that a project enforces with `commit-msg` or `prepare-commit-msg` does not reach these two messages; the
   README says so. A signature is made where the repository signs its commits.
4. The branch moves only when HEAD is still the commit of the checks. When another session has committed in between, the CLI reads the files
   again, makes the checks of the call again on the new HEAD and goes on at step 1, three times at most; then the call ends with "the
   branch moved during the call". Nothing of the other commit is lost, because the new tree starts from it.
5. Nothing is amended, no reference but the branch is written, and nothing is pushed.
6. When the branch has moved and only the index cannot take over the committed paths, the commit stands and the call ends with WARN-CLI-006. Until somebody
   repairs the index, the next plain `git commit` would take the record back, so the conductor gives P-01 the files and the command at once (C010-REQ-409).

**Other git failures,** such as an index that another git process holds or a signature that fails, end the call where they happen with `git: <detail>` in ERR-CLI-035 or
ERR-CLI-018. The detail names what git said.

**Hook and version of git.** The hook runs through `git hook run`, which git has since version 2.36. Where the repository has no `pre-commit` hook that can run, step 3 is left out
and the CLI does not ask for the command. Where it has one and git lacks the command, git can make no commit (next paragraph); this is never read as a veto of the hook.

**Git can make no commit:** no git work tree; no committer identity; a detached HEAD, since no branch could take the commit; a merge, rebase
or cherry-pick in progress; a `pre-commit` hook and a git without `git hook run` (`git: <detail>`). This is checked before step 1. After a refusal at any step the index, the branch and the working tree are as
before.

**Message of a record commit.** Subject `sdd records CHG-<NNN>: <n> files` (`1 file` for one; several changes as `CHG-004, CHG-010`; without
a change `sdd records: <n> files`); the body lists the paths, one per line. `sdd commit` has no option for a message. The subject cannot
match `CHG-<NNN>: <gate> approved by <name>`, which C004-IF-003 §9 reads back.

## §5 Gate commit

`gate approve --commit` keeps its message and its option. New are its files, the way of §4 and what stops it. It stays the gate commit of
the glossary: the commit that `sdd gate approve --commit` makes once the approval is recorded, now of the files below and no longer of the
whole change folder (C010-REQ-410). *Revised 2026-12-14 (D-004, D-005):* the walk of C018-IF-003 (C018-REQ-107), built by CHG-018 in
`commitPreconditions()`, keeps its place and its reasons; the order and the message of the causes below follow it.

**Files**, those without an open edit left out:

- every file below the folders of the phases that `change.md` gives as `approved` after this approval, untracked ones and names that start
  with `_` included; a link that leads outside the repository is left out and named;
- every file that HEAD holds below these folders and that no longer stands there under its name: the commit takes it out and prints
  `removed: <path>`;
- `change.md`, and every review file of the change that is registered and not changed since;
- at the change root `ids.json`, `approvals.json`, `review-baseline.json`, `trace.json`, `state-log.jsonl`, `state-log.head`,
  `state-overview.md` and `questions-log.md`;
- `.sdd/SDD.md` and `.sdd/registry.json`.

**Stops it before anything is recorded** (ERR-CLI-018, C010-REQ-411). `gate show` names the same causes (C010-IF-006 §3, check 3).

**Order and message.** *Revised 2026-12-14 (D-004).*

1. **The walk of C018-IF-003 first.** It reads the whole change folder, the parts that the commit leaves out included, before the first git
   call. An entry that counts as `.git`, or a file or link that counts as `HEAD`, ends the call with ERR-CLI-018 and row 19 of the refusal
   texts of CHG-018 as `<reason>`; a folder that it cannot read ends it with row 20. Nothing else is looked for, so the message names that
   one entry, as C018-IF-003 shows it.
2. **Then the other rows of the table below,** each looked for; staged content and ignored files only where git can make a commit.
   `<reason>` holds the reason of each row that holds, in the order of the table, joined with `; `, so one refusal names every file, phase
   and state of git that stops the commit (C010-REQ-411).

| Reason in the message | When | Stops only the commit |
|---|---|---|
| row 19 or 20 of the refusal texts of CHG-018, alone (step 1) | the walk finds an entry `.git`, a file or link `HEAD`, or a folder that it cannot read (C018-REQ-107) | no: P-01 moves the entry out of the change folder, or makes the folder readable, before the gate question (C010-IF-006 §3) |
| `not a git repository`, `git has no committer identity …`, `HEAD is detached: switch to a branch`, `a merge, rebase or cherry-pick is in progress`, `git: <detail>` | git can make no commit (§4) | yes |
| `staged content: <path>, …` | a file of the list above has an index entry other than HEAD. Staged content of every other path stays staged and stops nothing | yes |
| `ignored by git: <path>, …` | an untracked file in one of these phase folders that git ignores. The approval covers it, and the project keeps it out of git | yes |
| `<phase> changed since its approval` | the present content of an earlier phase with the status `approved` differs from its `approved_hash` | no: the phase needs `sdd stale check` and a new approval, or its text back |

For example, after a walk that found nothing:

```text
ERR-CLI-018: Cannot commit the approval: `staged content: .sdd/010-x/change.md; ignored by git: .sdd/010-x/10-spec/evidence/run.log; 00-ideation changed since its approval`. Fix: Remove the cause and run the command again, or approve without `--commit`; after a recorded approval commit the files named with `sdd commit`
```

**Same content as approved.** Before the branch moves, the CLI computes the hash of each approved phase over the files of its folder as the
new commit holds them, so over what a fresh checkout gets, by the rule of its record (C010-IF-005 §5). A difference from `approved_hash`
refuses the commit: `approval recorded, but <phase> changed since its approval`.

**After the approval** the commit can still fail: by that difference, by the `pre-commit` hook, by another git failure (§4), or because the branch kept moving. As today,
the approval then stands. The command names each file that the commit would have held or taken out (`not committed: <path>`), the conductor
tells P-01 the cause, and makes the commit with `sdd commit` on these files once the cause is gone; after a difference the approved text has
to be back first, or the phase is approved again. Where the constitution has no rule on record commits, P-01 makes it. The time of the
approval stands in the state log, so nothing needs the subject of a gate commit in that case.

**Commit left out on purpose.** When `gate approve` runs without `--commit` in a git repository whose constitution says yes to gate
commits (§1), as after a cause that stops only the commit (C010-IF-006 §3), it prints the same lines `not committed: <path>` after the
approval. The conductor makes the commit later with these files, as above.

**Left out.** Every other file of the change folder with an open edit is printed as `left out: <path>`, files that git ignores apart: the
folders of phases that are not approved, review files that are not registered, files in `reviews/` that are none, and everything else beside
the phase folders.
