# Review packet

You are the reviewer of 24 plans of software changes, the cases below. You have a rubric and the plans, and nothing else. Apply the one item **P12** of the rubric to each case; the other items give meanings and are not asked. Judge each case on its own: no case says anything about another.

## Form of the answers

Answer with one line per case, in the order of the cases, and nothing else:

`CASE <number> | pass | <one sentence of reason>`
`CASE <number> | n/a | <one sentence of reason>`
`CASE <number> | finding | <subject> | <one sentence of reason>`

The subject is the one milestone that the finding is about, by its ID such as `C001-M-01`; in a lite plan the one row of its checkpoint table, as `first row`, `second row` or `third row`; or a file name, such as `handoff.md`, where no milestone and no row can be named.

## Rubric — plan

P1 every requirement covered by a task · P2 each task has targets, verification and done-checks ·
P3 the dependency graph is acyclic and milestones are coherent · P4 every scenario maps to a
planned test · P5 risks cover the hotspots touched · P6 rollout and rollback stated · P7 ADRs for
every remaining technical decision.

- P8 Does the first milestone, or in a lite plan the first checkpoint row, show the thinnest end-to-end
  path of the change, stand-ins included, or state a demo exception? That path is the smallest part of
  the change that runs from its entry point to a result that a user can see, call or run; a stand-in
  (dummy data, a console or an API call in place of a UI) may take the place of a part that is not built
  yet. A first milestone or row that builds one layer, that covers far more work than its first result
  needs, or whose demo opens a document is a finding, whatever its goal says. A full plan without a
  milestone is a finding that names `10-strategy.md`, and not n/a.
- P9 Does each milestone or checkpoint row after the first show a result that a user can see, call or run
  and that no earlier one shows, or state a demo exception? The form to look for is a vertical slice,
  through every layer that its result needs, or the release or close of the change: a release or close
  milestone shows a command output. Work on one layer, without such a result, is a finding, whatever the
  title says. n/a when no milestone or row stands after the first.
- P10 Does each demo show a result that no earlier demo of the plan shows, is it no token demo, and does it
  name in its Scenarios only defined IDs, each of a scenario that it shows or of a DoD item that it
  proves, with a scenario of the change among them outside a release or close milestone? One ID that is
  not defined, or that the demo neither shows nor proves, is a finding, also beside others; a global item
  (DOD-G and a number) is defined in the constitution. The same result in other words is no new one. The
  demo is a tangible check: UI: a screen or a user step; API or backend: a request and its shown response;
  CLI: a command and its printed output; library: a small example program and its output; agent prompts:
  one scripted run on a fixture at the dev tier, with its recorded transcript; a test report counts when its
  named cases exist only with the covered tasks. A token demo is one whose Expected result would be the same without
  the covered tasks, such as a version or a help text that they do not change, or tests that pass without
  them. A release or close milestone (or row) is one whose covered tasks publish, prove or archive the
  change and add no behaviour that a scenario of the change describes; its Scenarios may hold scenario
  IDs, DoD IDs or both, and a version that its covered tasks change is a result.
- P11 Is each demo exception justified by the work of its milestone or checkpoint row, and does one with
  the reason foundation state a smallest check? The reasons are foundation (set-up or spike),
  no-visible-effect (migration or refactor) and external-dependency (something that the demo needs is
  unavailable); cost is no reason, and neither is a small change. A milestone or row that adds something a
  user can see, call or run, such as a command or a printed line, justifies neither of the first two. A
  program that a set-up adds so that its smallest check can start something, and what that check shows,
  such as a usage line, is no such thing. A smallest check that runs fills After, Steps and Expected
  result, and its Steps start something; reading a document is none. n/a when the plan has no demo
  exception.
- P12 Does the Ordered task list of `handoff.md` give the covered tasks in the order of the milestones or
  checkpoint rows, except where depends_on requires another order; is each demo run written into its last
  covered task in that list, which its After names; and does each archive demo belong to a milestone or
  row whose only covered task is the archive task? Covered tasks are those that are not dropped: in a full
  plan the ones in the Tasks cell, in a lite plan those whose results the Steps of the row use. The last
  covered task is the one that comes last in that list, the archive task left out unless it is the only
  covered task and the demo is an archive demo; any other demo run in the archive task is a finding. The
  archive task is the one that runs sdd archive for its own change; an archive demo is one whose Expected result
  shows the archive itself. A demo run, that of a demo or of a smallest check, stands in its task twice: as
  a list item of Verification and as a checkbox item of Done when, each with a text that starts with Demo
  run; one of them missing, in no task or in another task is a finding, and so is an After that names
  another task. A finding names the milestone or the row; for a task of a later one that stands too early
  in the list, the earlier milestone or row that waits for its demo. n/a when no row has Steps: the plan has no demo run.

# CASE 1

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published and the change archived | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-005 | C001-M-03 | open `.sdd/_archive/001-order-report/` | the folder `.sdd/_archive/001-order-report/` | DOD-G-06 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Publish version 0.3.0

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-005/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-005/`

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
- Done when:
  - [ ] The archive is committed

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Publish version 0.3.0
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-06 | global item: the change is archived and its requirements are in the living specs |

# CASE 2

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.
- Run each milestone's demo.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 3

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004, C001-T-005 |
| C001-M-03 | Archive | The change is archived | The demo gives its result | C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-005 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | open `.sdd/_archive/001-order-report/` | the folder `.sdd/_archive/001-order-report/` | DOD-G-06 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Sort the orders of a customer by number

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-005/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-005/`

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
  - Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive
- Done when:
  - [ ] The archive is committed
  - [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`; not required when P-01 archives the change by /architect:archive

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Sort the orders of a customer by number
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-06 | global item: the change is archived and its requirements are in the living specs |

# CASE 4

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-005 | C001-M-03 | `orders report --total 2026-03` | the monthly total 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month and print the sum with `--total`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-005/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-005/`

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
- Done when:
  - [ ] The archive is committed

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month and print the sum with `--total`
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 5

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-006 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Options `--customer` and `--total` of the command

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Register both options, so that the command accepts them

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of each row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer
4. C001-T-004 — Add up the orders of a month
5. C001-T-005 — Options `--customer` and `--total` of the command
6. C001-T-006 — Register both options, so that the command accepts them

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 6

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | 1. `orders report --total 2026-03`<br>2. open `.sdd/_archive/001-order-report/` | the folder `.sdd/_archive/001-order-report/` | DOD-G-06 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month and print the sum with `--total`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
  - Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive
- Done when:
  - [ ] The archive is committed
  - [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`; not required when P-01 archives the change by /architect:archive

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month and print the sum with `--total`
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-06 | global item: the change is archived and its requirements are in the living specs |

# CASE 7

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 8

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | Store | The store is tidied | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Dates | The date library is replaced | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Calculation | The calculation is split | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| — | C001-M-01 | — | — | — | no-visible-effect | The report prints the same lines before and after. |
| — | C001-M-02 | — | — | — | no-visible-effect | The report prints the same lines before and after. |
| — | C001-M-03 | — | — | — | no-visible-effect | The report prints the same lines before and after. |

### Task files

#### C001-T-001 — Rename the modules of the store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Move the store to a folder

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-003 — Replace the date library

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Remove the old date library

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Split the calculation module

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Remove the old calculation module

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Rename the modules of the store
2. C001-T-002 — Move the store to a folder
3. C001-T-003 — Replace the date library
4. C001-T-004 — Remove the old date library
5. C001-T-005 — Split the calculation module
6. C001-T-006 — Remove the old calculation module

### Scenarios and DoD items that the rows name

None.

# CASE 9

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the monthly total 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month and print the sum with `--total`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The archive is committed
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month and print the sum with `--total`
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 10

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published and the change archived | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | open `.sdd/_archive/001-order-report/` | the folder `.sdd/_archive/001-order-report/` | DOD-G-06 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Publish version 0.3.0

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
  - Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive
- Done when:
  - [ ] The archive is committed
  - [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`; not required when P-01 archives the change by /architect:archive

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Publish version 0.3.0
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-06 | global item: the change is archived and its requirements are in the living specs |

# CASE 11

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-001 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-001/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-001/`

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-001, C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-002 — Command `orders report --order`, which prints that order
2. C001-T-001 — Read one stored order from the order store
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 12

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-001 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order and print it with `orders report --order`

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-001/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-001/`

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: dropped
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order and print it with `orders report --order`
2. C001-T-003 — Select the orders of a customer in the order store
3. C001-T-004 — Option `--customer` of the command, which prints them
4. C001-T-005 — Add up the orders of a month
5. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 13

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-004, C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-005 — Add up the orders of a month
2. C001-T-001 — Read one stored order from the order store
3. C001-T-002 — Command `orders report --order`, which prints that order
4. C001-T-003 — Select the orders of a customer in the order store
5. C001-T-004 — Option `--customer` of the command, which prints them
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 14

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 15

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004, C001-T-005 |
| C001-M-03 | Archive | The change is archived | The demo gives its result | C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-005 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the monthly total 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Add up the orders of a month and print the sum with `--total`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-005/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-005/`

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The archive is committed
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month and print the sum with `--total`
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 16

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001, C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-002, C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-003 — Select the orders of a customer in the order store
3. C001-T-002 — Command `orders report --order`, which prints that order
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 17

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order and print it with `orders report --order`

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: dropped
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order and print it with `orders report --order`
2. C001-T-003 — Select the orders of a customer in the order store
3. C001-T-004 — Option `--customer` of the command, which prints them
4. C001-T-005 — Add up the orders of a month
5. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 18

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-003 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-003/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-003/`

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 19

Revision: C001-T-007 was added to C001-M-03.

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006, C001-T-007 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

#### C001-T-007 — Option `--year` of the command, which prints the total of a year

- Status: todo
- Depends on: C001-T-006
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum
7. C001-T-007 — Option `--year` of the command, which prints the total of a year

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 20

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-003 — Select the orders of a customer in the order store
3. C001-T-004 — Option `--customer` of the command, which prints them
4. C001-T-005 — Add up the orders of a month
5. C001-T-006 — Option `--total` of the command, which prints the sum
6. C001-T-002 — Command `orders report --order`, which prints that order

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 21

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 22

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 23

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-001, C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-002 — Command `orders report --order`, which prints that order
2. C001-T-001 — Read one stored order from the order store
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 24

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | Set-up | The repository builds | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `node cli.mjs` | the usage line | — | foundation | No code of the report exists before the set-up. |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Create the repository and its build

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — The program `orders`, which prints its usage line

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Create the repository and its build
2. C001-T-002 — The program `orders`, which prints its usage line
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |
