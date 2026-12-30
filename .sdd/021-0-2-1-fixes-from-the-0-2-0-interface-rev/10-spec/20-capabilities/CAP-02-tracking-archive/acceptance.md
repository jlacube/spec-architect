---
id: "C021-CAP-02"
artifact: spec/acceptance
change: "CHG-021"
phase: 10-spec
status: draft
capability: "tracking-archive"
---
# C021-CAP-02 — Acceptance criteria and scenarios

Every scenario is an untagged automated test. Fixture IDs are examples, not IDs of this repository.

**Overlap fixture.** A workspace with usage reading off. `_living/CAP-orders.md` holds `C001-REQ-101`, `C001-REQ-102` and
`C001-REQ-103`. Change 004 is active and meets every archive precondition; its `C004-REQ-101` is MODIFIED `C001-REQ-101`. Change
005 is active, with a draft spec; its `C005-REQ-201` is MODIFIED `C001-REQ-101`. A scenario states only what differs from this.

**Control fixture.** The overlap fixture in which `C005-REQ-201` is ADDED, so that there is no overlap.

The wording of the warning is set in `../../50-interfaces/`; the scenarios assert its code and the facts that C021-REQ-201 names.

## C021-REQ-201

#### C021-AC-201.1 — One warning per overlap, in the dry run and in the real run, and the archive does what it does without an overlap

```gherkin
Scenario Outline: C021-TS-201 — the warning leaves the archive as it is
  Given the overlap fixture and the control fixture
  When "<command>" runs in each of them
  Then both runs end with exit code 0
  And the run in the overlap fixture prints one line with "WARN-CLI-007", and the run in the control fixture prints none
  And without that line both runs print the same operations in the same order
  And afterwards <state>
  Examples:
    | command                   | state                                                                                                               |
    | sdd archive 004 --dry-run | every file of both workspaces is byte-identical to its content before the run                                       |
    | sdd archive 004           | the files under ".sdd/_living/" and the folder of change 004 under ".sdd/_archive/" are the same in both workspaces |
```

```gherkin
Scenario Outline: C021-TS-202 — what the warning says
  Given the overlap fixture in which "C004-REQ-101" is <this delta> and the <profile> change 005 holds "C005-REQ-201" as <other delta>
  When "sdd archive 004 --dry-run" runs
  Then the output holds one "WARN-CLI-007" warning, which names "C001-REQ-101", "CHG-005" and "C005-REQ-201"
  And the warning says that change 005 has to <action>
  Examples:
    | this delta            | profile | other delta           | action                                                                                             |
    | MODIFIED C001-REQ-101 | full    | MODIFIED C001-REQ-101 | cite the new requirement "C004-REQ-101" and carry over its content                                 |
    | MODIFIED C001-REQ-101 | full    | REMOVED C001-REQ-101  | cite the new requirement "C004-REQ-101" only if it is to be removed too, and names no carry-over   |
    | MODIFIED C001-REQ-101 | full    | RENAMED C001-REQ-101  | cite the new requirement "C004-REQ-101", and names no condition and no carry-over                  |
    | MODIFIED C001-REQ-101 | lite    | MODIFIED C001-REQ-101 | cite the new requirement "C004-REQ-101" and carry over its content                                 |
    | REMOVED C001-REQ-101  | full    | MODIFIED C001-REQ-101 | cite "C001-REQ-101" no more, and names no new requirement                                          |
    | REMOVED C001-REQ-101  | full    | REMOVED C001-REQ-101  | cite "C001-REQ-101" no more, and names no new requirement                                          |
    | REMOVED C001-REQ-101  | full    | RENAMED C001-REQ-101  | cite "C001-REQ-101" no more, and names no new requirement                                          |
```

```gherkin
Scenario: C021-TS-203 — one warning for each overlap
  Given the overlap fixture in which change 004 also holds "C004-REQ-102" as REMOVED "C001-REQ-102"
  And change 005 also holds "C005-REQ-202" as MODIFIED "C001-REQ-102"
  And an active change 006 holds "C006-REQ-101" as MODIFIED "C001-REQ-101"
  When "sdd archive 004 --dry-run" runs
  Then the output holds exactly three "WARN-CLI-007" warnings
  And they name "C001-REQ-101" with "C005-REQ-201", "C001-REQ-101" with "C006-REQ-101", and "C001-REQ-102" with "C005-REQ-202"
```

```gherkin
Scenario Outline: C021-TS-204 — no warning without an overlap
  Given the overlap fixture in which <difference>
  When "sdd archive 004 --dry-run" runs
  Then the output holds no "WARN-CLI-007"
  And the exit code is 0
  Examples:
    | difference                                                                                             |
    | "C005-REQ-201" is MODIFIED "C001-REQ-103"                                                              |
    | "C005-REQ-201" is ADDED and names "C001-REQ-101" in its Rationale only                                 |
    | change 005 has the status "stopped"                                                                    |
    | change 005 has the status "archived" and its folder is still outside ".sdd/_archive/"                  |
    | "C004-REQ-101" is RENAMED "C001-REQ-101"                                                               |
```

```gherkin
Scenario Outline: C021-TS-205 — a refused archive stays refused, with the warning
  Given the overlap fixture in which a task of change 004 that is not its archive task has the status "todo"
  When "<command>" runs
  Then the output holds one "WARN-CLI-007" warning that names "C001-REQ-101", "CHG-005" and "C005-REQ-201"
  And the command fails with "ERR-CLI-009", which lists that task, and exit code 2
  And every file of the workspace is byte-identical to its content before the run
  Examples:
    | command                   |
    | sdd archive 004 --dry-run |
    | sdd archive 004           |
```

```gherkin
Scenario: C021-TS-207 — an interrupted archive is completed, with the warning
  Given the overlap fixture in which "sdd archive 004" was interrupted after it had set the status "archived" and before it moved the folder of change 004, which still lies directly under ".sdd/"
  When "sdd archive 004" runs again on the same day
  Then the exit code is 0
  And the output holds one "WARN-CLI-007" warning that names "C001-REQ-101", "CHG-005" and "C005-REQ-201"
  And the folder of change 004 lies under ".sdd/_archive/" and no longer directly under ".sdd/"
  And every file under ".sdd/_living/" is byte-identical to that of the same archive in one uninterrupted run
```

## C021-REQ-202

#### C021-AC-202.1 — The archive command tells the conductor to show each overlap warning before the confirmation

```gherkin
Scenario Outline: C021-TS-206 — the shipped command text puts the warning before the confirmation
  Given the archive command of the <package>
  When the text test reads its numbered steps in order
  Then a step tells the conductor to show P-01 each "WARN-CLI-007" warning of the preview
  And that instruction stands after the step that runs "sdd archive <NNN> --dry-run" and before the step "Confirm"
  Examples:
    | package                                                      |
    | source plugin, file "plugins/architect/commands/archive.md" |
    | Copilot target package, built by the generator               |
    | OpenCode target package, built by the generator              |
```

C021-TS-206 proves the instruction, not that a model follows it. An eval would add that: the transcript of a run on the overlap
fixture, in which the warning reaches P-01 before the question. It needs at least three paid runs (DOD-G-01) and is not asked for:
the CLI prints the warning by itself in the preview that the conductor already has to show. C002-TS-131 and C002-TS-120 stay in
force and hold the line positions of the source file (E-57, E-58).

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C021-REQ-201 | C021-TS-201 | C021-TS-202 | C021-TS-203, C021-TS-204, C021-TS-207 | C021-TS-205 | n/a | C021-TS-201, C021-TS-207 | n/a: the warning is a fixed text with IDs and takes over no free text of the other change |
| C021-REQ-202 | C021-TS-206 | C021-TS-206 | n/a: one fixed text, no range of values | n/a: a refused preview ends the command before the confirmation, as today | n/a | n/a: one preview and one confirmation per run of the command | n/a: P-01 alone starts the command and confirms |

Authorization: the CLI has no roles; whoever can run `sdd` in the repository can archive.
