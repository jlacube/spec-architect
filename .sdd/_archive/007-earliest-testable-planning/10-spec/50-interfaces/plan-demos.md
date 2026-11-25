---
id: "C007-IF-01"
artifact: spec/interface
change: "CHG-007"
phase: 10-spec
status: draft
kind: conventions
---
# C007-IF-01 — Plan demos and lite checkpoints

How the demo table, the demo-run step, the demo-run entry, the evidence place and the `Try it` line are written in the plan
files, and what the lint reads of them. The parts of a row and their meaning are stated in C007-REQ-102, C007-REQ-109,
C007-REQ-110 and C007-REQ-120; this contract gives their syntax. Terms: `../40-domain/glossary-delta.md`. IDs inside
backticks and fenced blocks are examples. Delta to C001-IF-06 §3 and to the task body of C001-IF-03 §3 (§11). It settles OQ-3
(§6). Shipped texts that carry it: the planning skill in full, the plan templates (§10), and the plan rubric, which is
self-contained (glossary delta) and says in its own words what its items use of it (C007-REQ-203; §13).

## §1 Files

| File | Profile | Holds | Section |
|---|---|---|---|
| `20-plan/10-strategy.md` | full | the demo table, one row per milestone | §2 |
| `20-plan/plan.md`, section Strategy | lite | the demo table as the checkpoint table | §2 |
| task: file of `20-plan/50-tasks/` (full), task section of `20-plan/plan.md` (lite) | both | the demo-run step and the demo-run entry, when the task is a carrier task; an optional `Try it` line | §5, §7 |
| `20-plan/handoff.md` | both | nothing of this contract; its Ordered task list gives the order (§4) | §4 |
| `docs/demos/` of the repository | both | the demo evidence, written by the implementer | §6 |

The contract adds no ID type, no frontmatter key, no `sdd` subcommand or option, no task and no hand-off line.

## §2 Demo table

One table form serves both profiles. A row is the demo block or the demo exception of the milestone that it names in a full
plan, and one checkpoint row in a lite plan, whose demo table is the checkpoint table.

### §2.1 Columns

| Column | The planner writes | Present for the lint (§8) when the cell |
|---|---|---|
| `After` | the ID of exactly one task | holds a task ID |
| `Steps` | one or more commands, requests or user actions, in their order | is not empty |
| `Expected result` | what the person who performs the steps sees, receives or opens | is not empty |
| `Scenarios` | one or more TS IDs, DoD IDs or both, as §2.2 gives them for the row, separated by commas | holds a TS ID or a DoD ID, a global item included (§2.4, rule 6) |
| `Reason` | one listed reason (§3) | is a listed reason |
| `Why` | one sentence | is not empty |
| `Milestone` (full only) | the ID of exactly one milestone of the Milestones table | (no part; it assigns the row, §2.4 rule 7) |

### §2.2 Rows

| Row | `After`, `Steps`, `Expected result` | `Scenarios` | `Reason` | `Why` |
|---|---|---|---|---|
| Demo | filled | filled | empty | empty |
| Demo exception, reason `foundation` | filled: the smallest check | empty | `foundation` | filled |
| Demo exception, another reason | empty | empty | `no-visible-effect` or `external-dependency` | filled |

**Kind of a row.** A row whose `Reason` is not empty states a demo exception, and its `After`, `Steps` and `Expected result`
are a smallest check. Every other row states a demo. The measure of C007-NFR-601 and the plan rubric use the kind; the lint
does not need it (§8).

**`Scenarios` of a demo** (Q-reldemo-01; meaning of the IDs: C007-REQ-102). A DoD ID (glossary delta) is of one of two kinds: an
item of the change's own DoD, such as `C004-DOD-006`, or a global item, such as `DOD-G-06` (form and place: C001-IF-04 §2).
That a global item counts is the conductor's reading of P-01's answer, not P-01's words (§13).

| Row of a | `Scenarios` holds |
|---|---|
| feature milestone | one or more TS IDs; DoD IDs of either kind may stand beside them |
| release or close milestone | TS IDs, DoD IDs of either kind, or a mix of them; a global item alone is enough |

The plan rubric judges the IDs (C007-REQ-203): DoD IDs alone in the row of a feature milestone are a finding, and so is, in any
row, an ID that is not defined (a global item: in the constitution) or one that the demo neither shows nor proves. The lint takes
a TS ID or a DoD ID of either kind in any row.

**Order of rows.** Full: the order of the milestones. Lite: the order in which the checkpoints are reached; the first row
is the first checkpoint row of C007-REQ-104.

### §2.3 Place

- **Full.** Section `## 4. Demos` of `20-plan/10-strategy.md`, after `## 3. Milestones` (§10). One row per milestone. The
  Milestones table keeps its five columns. The `Milestone` column is the second one and never the first: a first cell that
  holds a milestone ID defines that ID again (E-159, E-161) and makes the row a milestone row for LINT-PLAN-001 (E-158).
- **Lite.** Sub-section `### Checkpoints` of the level-2 section `## Strategy` of `20-plan/plan.md` (§10), without the
  column `Milestone` (a lite plan has no milestone ID, E-110). No level-2 section is added.

### §2.4 Reading rule

1. **Lines read.** Full: `20-plan/10-strategy.md`. Lite: in `20-plan/plan.md`, the lines from the level-2 heading whose text
   is exactly `Strategy` (the key of the upgrade's map, E-112) to the line before the next heading of level 1 or 2.
2. **Left out.** Frontmatter, the lines of fenced code blocks, and HTML comments, each from `<!--` to the next `-->`, on one
   line or over several (a `<!--` that is never closed is text). A line of which nothing but blanks remains without its
   comment text, and a blank line inside a comment, is left out whole: it is no blank line. So a commented-out row is no row.
3. **Table.** A run of lines whose first non-blank character is `|`. A line that rule 2 leaves out for a comment does not end
   the run: the run goes on with the next line, so the rows after a commented-out row are rows of the same table. A line of a
   fenced code block and every other line without that character end it. The first line of the run is the header; a separator
   line is no row (E-101, E-124). Line numbers (§8) are those of the file.
4. **Demo table.** A table whose header has the four columns `After`, `Steps`, `Expected result` and `Scenarios`, or the two
   columns `Reason` and `Why`, in any order and any letter case. Other columns are ignored. A part whose column is absent is
   empty. The Milestones table and the sequencing table (`Decision`, `Reason`, `Source`) are no demo tables. The planner
   writes one demo table (§2.3); where the lines of rule 1 hold several, their rows are read together, in the order of the
   file, as the rows of the plan's demo table.
5. **Cell.** The text between two unescaped pipes, `\|` read as `|`, trimmed. A cell is empty when it holds no text or one
   dash only (`-`, `–` or `—`).
6. **IDs.** Read as the workspace model reads them, in full or in short form, with or without backticks. A global item is read
   in a `Scenarios` cell only, by this rule and not by the model: the text `DOD-G-` in capital letters with two or more digits
   after it, bounded on both sides as the model bounds an ID (`src/model/ids.ts:34-36`; E-241), with or without backticks. It
   has this one form, without a change number: neither `C004-DOD-G-06` nor `DOD-G-6` is one.
7. **Milestone of a row.** The first milestone ID in its `Milestone` cell. A row without one names no milestone.

### §2.5 Cell text

- A row is one line. A pipe inside a cell is written `\|`, also inside backticks, and stands for `|`.
- One step stands alone; more steps are numbered `1.`, `2.` and separated by `<br>`.
- Commands, requests and literal output stand in backticks. An ID that a command or an output contains stands in backticks
  too, so that TR-12 does not read it.
- The IDs of `After`, `Scenarios` and `Milestone` are plain text, so that TR-12 checks that each ID of the workspace model is
  defined: a task, a milestone, a TS ID and a DoD ID of the change alike.
- A global item is plain text too, but TR-12 does not see it. TR-12 reports references of the model (E-107), and the model reads
  none in `DOD-G-06`, because its IDs have the digits directly after the type (`src/model/ids.ts:32-36` › `SCAN`; pinned by
  `tests/unit/model/ids.test.ts:28-31`; E-241 to E-243, E-245). So a global item raises no TR-12 finding, whether the
  constitution holds it or not, and no other rule looks it up (E-244: the feature DoD rows skip it). The planner takes the ID
  from the constitution, and the plan rubric asks whether it is defined there (C007-REQ-203).
- A cell without content is blank or holds `—`.

### §2.6 Examples

Full (`10-strategy.md` of change 004):

```markdown
## 3. Milestones
| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C004-M-01 | One order | One stored order is exported | C004-TS-101 passes | C004-T-001, C004-T-002 |
| C004-M-02 | New schema | The orders table uses the new schema | C004-TS-104 passes | C004-T-003 |
| C004-M-03 | Day filter | The orders of one day are exported | C004-TS-102 passes | C004-T-004 |
| C004-M-04 | Release | Version 1.2.0 is published, the change archived | C004-DOD-006 is met | C004-T-005, C004-T-006 |

## 4. Demos
| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C004-T-002 | C004-M-01 | `orders export --order 17` | `orders.csv` opens with 1 row: 17, Ana, 42.50 | C004-TS-101 | — | — |
| — | C004-M-02 | — | — | — | no-visible-effect | The export writes the same file before and after the new schema. |
| C004-T-004 | C004-M-03 | 1. `orders export --day 2026-03-01`<br>2. open `orders.csv` | 3 rows, all of 2026-03-01 | C004-TS-102, C004-TS-103 | — | — |
| C004-T-005 | C004-M-04 | `gh release view v1.2.0` | the release v1.2.0 with the file `orders-1.2.0.tgz` | C004-DOD-006 | — | — |
```

`C004-T-006` is the archive task. `C004-M-04` covers another task too, so its demo is no archive demo and is carried by
`C004-T-005` (§4; §5.4, rule 2). With `C004-T-006` in a further milestone of its own, the row of that milestone could show an
archive demo, which may name a global item alone, here the item that asks for the archive:

```markdown
| C004-T-006 | C004-M-05 | 1. open `.sdd/_archive/004-csv-export/`<br>2. open `.sdd/_living/CAP-export.md` | the archived change folder, and the requirement `C004-REQ-101` in `CAP-export.md` | DOD-G-06 | — | — |
```

Lite (`plan.md` of change 005):

```markdown
## Strategy

### Checkpoints
| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C005-T-001 | `node cli.mjs` | the usage line | — | foundation | No export code exists before the set-up. |
| C005-T-003 | `node cli.mjs export \| sort` | 3 rows in order | C005-TS-101 | — | — |
```

## §3 Listed reasons

`foundation`, `no-visible-effect`, `external-dependency`: the closed list of C007-REQ-109, with its meanings. The planner
writes the word in lower case. The lint compares the trimmed cell without its wrappers (wrappers as in C006-REQ-101), in
any letter case, with the three words.

## §4 Order that `After` refers to

The Ordered task list of `handoff.md` as LINT-HAND-002 reads it: each table row or list item of that section that names a
task is an entry for the first task ID it holds (E-129, E-130); the entries stand in line order. The `After` of a row that
has `Steps` names the last covered task: of the covered tasks other than the archive task, the one whose entry comes last
(C007-REQ-112; Q-archive-01). Where the archive task is the only covered task, the `After` of an archive demo names it. No
other `After` does, and no other row states an archive demo (C007-REQ-127; §5.4, rule 2). The `After` of a demo exception other
than `foundation` is empty.

**When.** The other parts of a row are written before its covered tasks are cut (C007-REQ-107). `After` follows when the tasks
have their order, and holds for the Ordered task list as it stands when that section is written (C007-REQ-112): then `After`,
the demo-run step and the demo-run entry are confirmed, or corrected where another covered task is the last (C007-REQ-125).

## §5 Carrier task

A task is a carrier task when an `After` cell names it. The link has three places, all in the plan: the `After` cell, the
demo-run step in the task's Verification and the demo-run entry in its Done when.

### §5.1 Demo-run step

The last list item of the section `## Verification` (full), or the last indented list item of the field
`- **Verification:**` (lite). One text for both profiles, with one slot, the evidence place (§6):

```markdown
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/004-csv-export/C004-T-002/`, without secrets such as passwords, tokens and keys.
```

The step points to the row and does not copy it, so a row is changed in one place. It names neither the task's own ID nor
one file only, so it stays correct when a revision moves it and when the upgrade moves the table (§9). Its last words carry
rule 6 of §6 to the implementer.

### §5.2 Demo-run entry (Done-when entry)

A checkbox item of the section `## Done when` (full), or of the field `- **Done when:**` (lite), with the same slot:

```markdown
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-csv-export/C004-T-002/`
```

### §5.3 Rules

1. **Recognition** (rubric, eval checks and tests; the lint reads neither place). The demo-run step is a list item of
   Verification, and the demo-run entry a checkbox item of Done when, whose text after the marker starts with `Demo run`.
   Both name the evidence place in backticks.
2. **Number.** A carrier task holds one demo-run step and one demo-run entry. Another task holds neither, a dropped one
   included. Where two or more rows name the same task, the step says `each row whose After names this task`, and their
   evidence shares the one place.
3. **Smallest check.** A row with the reason `foundation` is carried in the same way.
4. **Move** (C007-REQ-114). The `After` cell, the demo-run step and the demo-run entry move together, and the evidence place
   takes the ID of the new carrier task. Evidence that was recorded before the move stays where it is.
5. **Lite form.** Both are indented under their field, so the field reader takes them as its continuation lines (E-83) and
   `sdd task set` writes its report fields after them (C005-REQ-127):

```markdown
- **Verification:**
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/005-csv-export/C005-T-003/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The export test passes
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/005-csv-export/C005-T-003/`
```

### §5.4 Archive task

The archive task is the task that runs `sdd archive` for its own change (C005-IF-002). It is often the last task of the last
milestone. It is taken out of the task loop and runs on P-01's go-ahead only (E-202, E-204), so it carries a demo run in one
case only (Q-archive-01; C007-NG-05).

1. **Rule.** The last covered task other than the archive task carries the demo run (C007-REQ-112; §4). So it is made before
   P-01 is asked for the archive, and the demo shows what exists then.
2. **Exception.** An archive demo is a demo whose Expected result shows the archive itself, for example that the folder
   `.sdd/_archive/<NNN>-<slug>/` exists. It is allowed only where the archive task is the only covered task of its milestone or
   checkpoint row (C007-REQ-127), and its `After` names that task (C007-REQ-112). Such a milestone or row shows an archive demo
   or states a demo exception. Where another task is covered too, the demo shows what exists before the archive (rule 1), so
   that the optional demo run of rule 3 never leaves the result of another task without one, also after a revision that adds
   such a task; an archive demo there is a finding of the plan rubric (C007-REQ-205). The `Scenarios` of an archive demo may
   hold a global item alone (§2.2, §2.6).
3. **Optional.** The demo run of an archive demo is optional, and the step and the entry both state it (C007-REQ-113). It is
   not required when P-01 archives the change by `/architect:archive`, which runs `sdd archive` and no step of the task (E-203,
   E-205): then no evidence is recorded, and none is missing.
4. **Form.** In an archive task, the step of §5.1 starts with `Demo run (optional), after the step that runs sdd archive:` in
   place of `Demo run:`, and the entry of §5.2 starts with `Demo run, when made, gave its Expected result;` in place of
   `Demo run gave its Expected result;`. Both end with the closing words
   `; not required when P-01 archives the change by /architect:archive` (the step in place of its full stop). So `(optional)` in
   the step and `when made` in the entry state that the demo run is optional, and the closing words of both name the case in
   which no task step is performed. The rest of both texts stays:

```markdown
- Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/004-csv-export/C004-T-006/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive
- [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/004-csv-export/C004-T-006/`; not required when P-01 archives the change by /architect:archive
```

5. **Paths.** Steps of an archive demo that name the change folder give it as `.sdd/_archive/<NNN>-<slug>/`. The plan file of
   the demo-run step is named without that folder and is found in it.
6. **No report.** An archived change accepts no `task set` and no `defect add` (C005-REQ-117), and the evidence place needs
   neither (§6): the plan names it, and the archive does not move it.

## §6 Evidence place

`docs/demos/<NNN>-<slug>/<T-ID>/`, relative to the repository root (the folder that holds `.sdd/`), with `/` separators.
`<NNN>-<slug>` is the name of the change folder, which the archive keeps; `<T-ID>` is the full ID of the carrier task.

1. **Files.** A transcript is a text file that gives each step as performed, in order, followed by what it gave. A screenshot
   is an image that shows the Expected result as seen. One file of either kind is enough. The demo-run step leaves the file
   names to the implementer; `transcript.txt` and `screenshot.png` are examples.
2. **Recorded by** the implementer while verifying the carrier task, and committed with that task's commit, so the commit in
   the task report leads to it.
3. **Named by** the demo-run step and the demo-run entry, that is, by the plan (C007-REQ-116). A row of the demo table holds
   no evidence reference: its `After` leads to the carrier task, where the place stands once. A report note may repeat it; none
   is asked for.
4. **Again.** A later demo run of the same carrier task has the same place: its files replace the earlier ones or stand beside
   them; git keeps what is replaced.
5. **Another folder.** `docs/demos/` is the default. Where P-01 or the repository's constitution names another folder
   outside `.sdd/`, the planner writes that folder in its place. The place that the demo-run step names is the one that
   holds.
6. **No secrets.** Demo evidence holds no password, token, key or other secret: git keeps every version of it, and
   LINT-SEC-001 reads `.sdd/` only, so no rule scans this place. The demo-run step says so to the implementer (§5.1):
   `sdd-implement` is unchanged (C007-DEC-004), and a demo reaches the implementer only through its carrier task
   (C007-CON-10).
7. **Not read.** No `sdd` subcommand reads, writes, moves or requires it. P-01 opens it when P-01 chooses (C007-NG-05).

Why it fits: no file of the place is in a phase folder, so the approval hash of `20-plan` does not change (E-151, E-154;
C007-REQ-115); the implementer skill writes nothing under `.sdd/` but reports (`.claude/skills/sdd-implement/SKILL.md:91`,
E-246) and commits the other files of a task with it; an adopter's repository needs no prepared folder and no plugin file.

## §7 `Try it` line

```markdown
- **Try it:** run `orders export --order 17`; `orders.csv` opens with 1 row
```

- **Form.** One line that begins at its first character with `- **Try it:**`, followed by one tangible check of the task's
  own result: a command, request or user action, and what it shows. At most one per task; a task without it is complete.
- **Place.** Full: the last line of the section `## Intent`. Lite: the task field after `Done when`.
- **Not read.** No lint rule, no other `sdd` subcommand and no rubric item reads it. It is no demo, has no evidence place and
  is inside the approval hash of `20-plan` in both profiles.

## §8 Lint rule `LINT-DEMO-001`

Catalogue row (severity, condition, fix): `errors.md`. A pure rule (C001-CON-13) of scope `file` and phase `20-plan`, with
one module and one fixture pair (C001-NFR-503).

**Inputs.** The folder of the change; `profile`, `status` and `phases.20-plan.status` of its `change.md`; and one parsed plan
file: full `20-plan/10-strategy.md`, lite `20-plan/plan.md`. No other file, no task, no hand-off, no approval record, and not the
constitution, so a global item is read by its form (§2.4, rule 6).

**Runs** when the plan is open and its plan file exists; the plan is open when these three hold:

1. the folder is not under `.sdd/_archive/`;
2. the `status` of the change is neither `stopped` nor `archived`;
3. `phases.20-plan.status` is `draft`, `in-review`, `in-revision` or `stale`.

Otherwise the rule reports nothing for the change: a lite change without `20-plan/plan.md` and a full change without
`20-plan/10-strategy.md` raise no finding, in any status. The four statuses of 3 are read alike, and `sdd lint`, the Lint line
of `sdd gate show` and `sdd gate approve` run the same rule (§12).

**Complete row.** A row that has all four of `After`, `Steps`, `Expected result` and `Scenarios` present (§2.1), or both
`Reason` and `Why` present. The two tests are independent: a row that passes one is complete whatever its other cells hold.

| Profile | Subject | Finding when | Findings |
|---|---|---|---|
| full | each milestone: each ID of type M that is found in the first cell of a table row of the file, as LINT-PLAN-001 reads it (E-158) | no complete row names the milestone | one per milestone ID |
| lite | the checkpoint table: the demo tables of the Strategy section (§2.4) | none of its rows is complete | one per file |

A full strategy without a milestone, and a carried row that names none, give no finding; the plan rubric reports such a
strategy (C007-REQ-122, C007-REQ-201). In a lite plan one complete row is enough.

| Profile | Path | Line | IDs | Message |
|---|---|---|---|---|
| full | `<change folder>/20-plan/10-strategy.md` | first row that holds the milestone ID in its first cell | the milestone ID | `<M-ID> has no complete demo block and no complete demo exception: <detail>` |
| lite | `<change folder>/20-plan/plan.md` | header of the first demo table, else the Strategy heading, else 1 | none | `No complete checkpoint row: <detail>` |

`<detail>` is the first that applies:

| Profile | `<detail>` | Applies when |
|---|---|---|
| full | `no row of the demo table names it` | no row names the milestone |
| lite | `the Strategy section holds no checkpoint table` | the Strategy section, or a demo table in it, is absent |
| lite | `the checkpoint table has no row` | its demo tables have no row |
| both | `the row on line <n> lacks <parts>` | otherwise; `<n>` is the first such row. `<parts>` names the absent ones of `Reason` and `Why` when one of these two cells is not empty, else the absent ones of `After`, `Steps`, `Expected result` and `Scenarios`, in column order, separated by `, ` |

**Not checked** (C007-CON-02): whether `After` is a task of the milestone, the last covered one or the archive task, whether
the IDs exist (TR-12 does that for the IDs of the model; no rule does it for a global item, §2.5), whether the demo shows or
proves what `Scenarios` names, whether `Scenarios` holds a TS ID or DoD IDs only, the demo-run step, the demo-run entry, the
evidence place, the smallest check, the order of rows and tasks, the substance or the number of demos, and the `Try it` line.
The plan rubric asks what `Scenarios` may name, whether it is defined and whether the demo shows or proves it (C007-REQ-203).

While a plan is being written, a milestone whose demo still lacks its `After` is reported, and so is a lite plan in which no
row is complete yet (C007-REQ-107). The finding ends once `After` is filled (§4). A demo exception is complete without
`After`, also with the reason `foundation`.

## §9 Upgrade of a lite plan to full

1. The upgrade moves the body of the section Strategy, line by line, into `20-plan/10-strategy.md` (E-112, E-113;
   C006-REQ-109). `### Checkpoints`, the guidance comment where it was left (§10) and the table are part of that body, so the
   table lines arrive unchanged. The comment holds no ID, so it raises no TR-12 finding there either. No entry of the upgrade's
   map is needed for that. `src/workspace/upgrade.ts` is expected to stay as it is; it changes only if a scenario of
   C007-CAP-03 shows that it must (C007-REQ-301; C007-DEC-004 has the file in scope).
2. There §2.4 reads the lines as rows of the demo table. Without a `Milestone` column a row names no milestone, so it is the
   demo block or the demo exception of none until item 3.
3. **Giving a row its milestone.** In the open full plan the planner adds the column `Milestone` to the header, the separator
   and the rows of the carried table, second in the order, and writes one milestone ID per row. The parts stay as they are.
   The table may stay under its heading: rules 1 and 4 of §2.4 take every demo table of the file.
4. The demo-run steps, the demo-run entries and the `Try it` lines stay in the task files (E-119) and need no edit: the step
   names both files, and the evidence place holds no profile.
5. A lite plan without a checkpoint table gives a strategy without a demo table; the upgrade adds none.
6. A table outside the section Strategy is no checkpoint table. The lint does not count it, and the upgrade moves it with the
   text around it (E-115, E-117).

## §10 Templates

The strategy template gets this section after `## 3. Milestones`, whose table does not change:

```markdown
## 4. Demos
<!-- Guidance: one row per milestone. A demo fills After, Steps, Expected result and Scenarios (TS IDs, and DoD IDs beside them where the demo proves such an item; a release or close milestone may give DoD IDs alone: DOD-nnn of the change or DOD-G-nn of the constitution). A demo exception fills Reason (foundation, no-visible-effect or external-dependency) and Why, and with foundation also After, Steps and Expected result of the smallest check that runs. After is the covered task that comes last in the Ordered task list, the archive task left out unless it is the only covered task. Milestone is never the first column. -->

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
```

The section Strategy of the lite plan template gets:

```markdown
### Checkpoints
<!-- Guidance: one or more rows, in the order in which they are reached; one complete row at least. A demo fills After, Steps, Expected result and Scenarios (TS IDs, and DoD IDs beside them where the demo proves such an item; a release or close row may give DoD IDs alone: DOD-nnn of the change or DOD-G-nn of the constitution). A demo exception fills Reason (foundation, no-visible-effect or external-dependency) and Why, and with foundation also After, Steps and Expected result of the smallest check that runs. After is the covered task that comes last in the Ordered task list, the archive task left out unless it is the only covered task. -->

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
```

The `Try it` line, as the last line of `## Intent` in the full task template and as the last field of the task in the lite
plan template:

```markdown
- **Try it:** <!-- optional: one command, request or user action and what it shows; leave the line out when the task has none -->
```

In both plan templates the guidance comment is one line that stands above the table: directly below the heading, with a blank
line between it and the table header, so that rows follow the separator line. It is no row (§2.4, rule 2). The planner may
leave or delete it.

**No ID in plain text.** TR-12 reads an HTML comment like any other text and exempts an ID only in backticks, in double quotes
or in a fenced block (E-248, E-249). An ID that an adopter's workspace does not define, such as that of this contract, would
therefore give each new plan there an error-severity finding, and would break the test of the scaffolded lite plan (E-251). So
no text that this contract gives for a template or for a task (this section, §5.1, §5.2, §5.4, §7) holds an ID of the
workspace model outside backticks, and the two guidance comments hold none at all; `DOD-nnn` and `DOD-G-nn` have no digits and
are none (§2.5).

The table scaffolded by `sdd change new` has no row, so it is not complete (C007-REQ-121). No template line of `handoff.md`
changes. An override in `.sdd/_templates/` without these parts stays valid: the planner writes the demo table without it too
(C007-REQ-101, C007-REQ-119), in the form that the planning skill states (C007-TS-153), and a task without the optional
`Try it` line is complete (§7).

## §11 Deltas to the contracts in force

**C001-IF-06 §3**, line of `20-plan/plan.md`; the other lines and §2 stay:

```text
├── 20-plan/plan.md        sections: Strategy (with the checkpoint table under `### Checkpoints`), Tasks (IF-03 §3 fields per task, optional `Try it`), Test mapping, Risks
```

**C001-IF-03 §3**, body sections of a task: names and order stay, and so do the frontmatter keys. Added: the demo-run step in
Verification and the demo-run entry in Done when of a carrier task (§5), and the optional `Try it` line at the end of Intent
(§7).

**C001-IF-06 §1 to §3** get no entry for demo evidence: it lies outside `.sdd/`.

The delta to C002-IF-010 §2.2 (cap exceptions of the planner eval cases) is no part of the plan files: `README.md`, Deltas.

## §12 Compatibility

- **Not open.** A plan that is `not-started` or `approved`, and the plan of a stopped or archived change, is not read and
  stays without a finding (C007-REQ-124; Q-legacy-01). The lint computes no hash: a plan that is edited after its approval is
  read once `sdd stale check` has set it `stale`.
- **Stale plan at G3** (Q-stale-01, which amends Q-legacy-01). A stale plan is open. `sdd lint` and `sdd gate show` report its
  missing demos while it is stale, so the finding stands before P-01 decides, and setting it `in-review` changes nothing.
  `sdd gate approve` refuses it with ERR-CLI-010 on either path, from `in-review` (the gate procedure) and from `stale` (the
  command alone), until the rows are there or P-01 waives the finding.
- **Plans of before CHG-007.** An approved plan that goes stale, by a revision of an earlier phase or by the stale check of
  C005-REQ-122, or that a revision reopens, raises the finding from then on. It states its demos, demo exceptions or checkpoint
  rows before it is approved again, unless P-01 waives the finding; its tasks need no new cut.
- The other plan rules, the ID definitions and the approval hash keep their reading (C007-CON-07), so LINT-HAND-003 still
  skips a stale plan. The demo table has no first cell that defines an ID, and the demo-run step and the demo-run entry are
  ordinary list items for LINT-TASK-001.
- An older CLI ignores all of it: to it a demo table is a table without a milestone ID in its first cells.

## §13 Decisions

No ADR now: each choice is inside this contract, and P-01 approves it at G2.

**Form of a demo (§2).**

| Candidate | Outcome |
|---|---|
| One demo table in both profiles, the milestone in a later column | chosen: a checkpoint row is a demo block as it stands (C006-REQ-109), no ID is defined twice, one reader serves both profiles |
| Further columns in the Milestones table | rejected: eleven columns, and a carried row has no milestone row to join, so it would be rewritten |
| A sub-section with fields per milestone | rejected: its heading defines the milestone twice (E-160, E-161), and a row would be rewritten |
| A second table keyed by milestone ID in its first cell | rejected: defines the ID twice and is read by LINT-PLAN-001 as milestone rows (E-158, E-159) |
| A fenced YAML block per milestone | rejected: unread by P-01 at G3 without effort, and a row would be rewritten |

**Global items in `Scenarios` (§2.2; §2.4, rule 6).** P-01's answer to Q-reldemo-01 is "TS or DoD ID" and does not name the
global items. That they count is the conductor's reading of it (`../questions-log.md`), which P-01 sees at G2.

| Candidate | Outcome |
|---|---|
| Own DoD items only: no global item in `Scenarios` | rejected (conductor): it needs no second ID form, but a close or an archive that proves a global item only, such as `DOD-G-06`, could link nothing that it proves, so the planner would name another item, the forced link that Q-reldemo-01 was asked to avoid |
| Read by its form, by the reader of the demo table alone | chosen: presence only (C007-CON-02), one plan file read (C007-CON-11), and the model's IDs stay (C007-CON-07); whether the constitution defines the item and the demo proves it is asked by the plan rubric (C007-REQ-203) |
| A new form of the model's IDs, so that TR-12 checks it | rejected: changes the model and its pinned test (§2.5), and each global item named in an existing spec or plan becomes a reference that nothing defines |
| Looked up in the constitution by `LINT-DEMO-001` | rejected: a second input, and a check of the link beyond presence, which the plan rubric makes (C007-REQ-203) |

**Text that the critic has of this contract.** The conductor's decision in the critique of the specification; reason:
C007-REQ-203.

| Candidate | Outcome |
|---|---|
| A self-contained plan rubric | chosen: the critic's agent file, its brief and the host mappings stay (C007-CON-05), and a review needs one text; the cost is that a meaning stands in two texts, the words of both pinned by scenarios (C007-TS-119, C007-TS-164, C007-TS-165; C007-TS-201, C007-TS-203, C007-TS-205, C007-TS-207, C007-TS-209) |
| The phase-plan skill puts the planning skill into the critic's brief | rejected: each plan review reads a second skill, and a review that is started without that brief has the items and not their meanings |
| The planning skill among the skills of the critic | rejected: changes the agent file and puts the whole skill into each review of every phase |

**Place of the checkpoint table (§2.3).**

| Candidate | Outcome |
|---|---|
| `### Checkpoints` inside Strategy | chosen: the upgrade carries it as it is, and the four level-2 sections of a lite plan stay |
| A level-2 section with a new entry in the upgrade's map | rejected: new code, and the heading that names the table is not moved (C006-REQ-109) |
| Between `## Tasks` and the first task | rejected: the upgrade moves that text to `20-plan/00-index.md` (E-117) |

**Evidence place (§6; OQ-3).**

| Candidate | Outcome |
|---|---|
| A folder per carrier task under `docs/demos/`, named by the plan | chosen: outside the hash, untouched by the archive, holds text and images, written by the unchanged implementer, and needs nothing in an adopter's repository |
| A folder of the change outside the phase folders (`.sdd/<NNN>-<slug>/demos/`) | rejected: outside the hash too, but the implementer skill writes nothing under `.sdd/` but reports, and a Markdown transcript there would be read for IDs |
| `20-plan/evidence/` | rejected: inside the hash, so the approved plan goes stale (E-154; C007-REQ-115) |
| The report note of the carrier task | rejected: one line, replaced by the next note (E-148), no image, none after the archive (C005-REQ-117) |
| The body of the task's commit message | rejected: no image, lost when commits are squashed, not a place that the plan can name |
| One evidence document per change, as this repository keeps (E-143) | rejected as the rule: a habit of this repository; possible through §6 rule 5 |
