---
id: "C021-CAP-03"
artifact: spec/acceptance
change: "CHG-021"
phase: 10-spec
status: draft
capability: "workspace"
---
# C021-CAP-03 — Acceptance criteria and scenarios

Every scenario is an untagged automated test. Fixture IDs are examples, not IDs of this repository.

**Contained fixture.** Each test case makes a temporary folder of its own, `<tmp>`, with two folders:

- `<tmp>/work/repo`: a git repository with one commit and the active changes `.sdd/004-demo` and `.sdd/005-other`, each with files in
  all three phase folders; the command runs in it;
- `<tmp>/outside`: empty. It exists because the CLI 0.2.0 creates no folder but `packs/`, so that a missing fix shows as a file there.

**Containment rule.** No value may lead a write out of `<tmp>`, even when the fix is missing. From `.sdd/004-demo/packs/` five `..`
segments reach `<tmp>`, so no value climbs higher, and every absolute path names `<tmp>/outside`. Before it starts the CLI, the test
computes the target of the value, joined to `packs/` and resolved against it, and fails without a run when a target lies outside `<tmp>`.

"No file is written" means: the list of all files under `<tmp>` and the content of each are the same before and after the run.

## C021-REQ-301

#### C021-AC-301.1 — Every command refuses a phase that is not exactly one of the three, names it and writes no file

```gherkin
Scenario Outline: C021-TS-301 — every command with a phase refuses an unknown one
  Given the contained fixture
  When "sdd <command>" runs
  Then it fails with "ERR-CLI-003", whose message names "30-build", and exit code 2
  And no file is written
  Examples:
    | command                                              |
    | pack 004 --phase 30-build --since HEAD               |
    | pack 004 --phase 30-build --since approval           |
    | changes 004 --phase 30-build --since HEAD            |
    | changes 004 --phase 30-build --since review          |
    | lint 004 --phase 30-build                            |
    | gate show 004 30-build                               |
    | gate approve 004 30-build --note n                   |
    | gate record 004 30-build --decision revise --note n  |
    | change revise 004 30-build --reason r                |
    | review-baseline 004 30-build                         |
    | estimate 004 30-build                                |
    | hash 004 30-build                                    |
```

```gherkin
Scenario Outline: C021-TS-302 — path forms and near misses are refused
  Given the contained fixture
  When "sdd pack 004 --phase <value> --since HEAD" runs, and then "sdd changes 004 --phase <value> --since HEAD"
  Then each fails with "ERR-CLI-003", whose message names the value, and exit code 2
  And no file is written, and "<tmp>/outside" is still empty
  Examples:
    | value                                           |
    | 10-Spec                                         |
    | 10-spec/                                        |
    | ./10-spec                                       |
    | ../../../../../outside/pack                     |
    | ..\..\..\..\..\outside\pack                     |
    | 10-spec/../../../../../../outside/pack          |
    | <tmp>/outside/pack, absolute, with "/"          |
    | <tmp>\outside\pack, absolute, with "\"          |
```

```gherkin
Scenario Outline: C021-TS-303 — the three phases are still accepted
  Given the contained fixture
  When "sdd <command>" runs
  Then the exit code is 0 and the output holds no "ERR-CLI-003"
  Examples:
    | command                                       |
    | pack 004 --phase 00-ideation --since HEAD     |
    | pack 004 --phase 10-spec --since HEAD         |
    | pack 004 --phase 20-plan --since HEAD         |
    | changes 004 --phase 00-ideation --since HEAD  |
    | changes 004 --phase 10-spec --since HEAD      |
    | changes 004 --phase 20-plan --since HEAD      |
    | changes 004 --since HEAD                      |
```

All rows of C021-TS-302 run on Windows and on POSIX systems.

## C021-REQ-302

#### C021-AC-302.1 — A pack is written in `packs/` of the named change and nowhere else

```gherkin
Scenario Outline: C021-TS-304 — place of the pack
  Given the contained fixture, in which no change has a "packs" folder
  When "sdd pack 004 --phase 10-spec --since HEAD<option>" runs in <folder>
  Then the exit code is 0
  And the only new files under "<tmp>" are ".sdd/004-demo/packs/.gitignore" and one pack, <pack>
  And every file that was there before is byte-identical
  Examples:
    | option              | folder                             | pack                                                                                     |
    |                     | "<tmp>/work/repo"                  | in ".sdd/004-demo/packs/", with a name that starts with "10-spec-commit-" and ends ".md" |
    |  --name fix-round-2 | "<tmp>/work/repo"                  | ".sdd/004-demo/packs/fix-round-2.md"                                                     |
    |  --name fix-round-2 | "<tmp>/work/repo/.sdd/005-other"   | ".sdd/004-demo/packs/fix-round-2.md"                                                     |
```

```gherkin
Scenario Outline: C021-TS-305 — no other option moves the pack
  Given the contained fixture
  When "sdd pack 004 --phase 10-spec <options>" runs
  Then it fails with "<code>" and exit code 2
  And no file is written, and "<tmp>/outside" is still empty
  Examples:
    | options                                              | code        |
    | --since HEAD --name ../../../../../outside/pack      | ERR-CLI-003 |
    | --since HEAD --name ..\..\..\..\..\outside\pack      | ERR-CLI-003 |
    | --since ../../../../../outside/pack                  | ERR-CLI-023 |
```

The phase, the third value that a caller can set in the file name, is covered by C021-TS-302.

```gherkin
Scenario: C021-TS-306 — the pack writer itself refuses a label that leads out of "packs/"
  Given the contained fixture, in which no change has a "packs" folder
  When the pack writer is called for change 004 with the label "../x"
  Then the call fails with "ERR-CLI-016", whose message names the label "../x"
  And ".sdd/004-demo/packs/" does not exist, and no file is written
```

C021-TS-306 is a unit test: no command line reaches this check (`../../60-architecture/architecture.md` §6.1). The containment rule
holds for the call as for a run of the CLI: joined to `packs/`, the label names `<tmp>/work/repo/.sdd/004-demo/x.md`, inside `<tmp>`.

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C021-REQ-301 | C021-TS-303 | C021-TS-303 | C021-TS-302 | C021-TS-301 | n/a | n/a: a refused command writes nothing, so a repeat meets the same state | C021-TS-302 |
| C021-REQ-302 | C021-TS-304 | C021-TS-304 | C021-TS-302 | C021-TS-305, C021-TS-306 | n/a | n/a: a pack of the same label is replaced, as C004-REQ-405 has it; the place is the same | C021-TS-302, C021-TS-305, C021-TS-306 |

Authorization: the CLI has no roles. The bash guard decides which commands an agent may run, and this change leaves its rules as
they are.
