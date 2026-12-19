---
name: planning
description: How the planner writes the plan of an SDD change — strategy and milestones, task files with their frontmatter and sections, the dependency graph and critical path, risks, rollout and rollback, observability, the hand-off with its ordered task list, and the single-file lite plan. Use for every plan-phase artifact the planner owns.
---

# Planning

The plan says **how** and **in what order** the change is built and verified, precisely enough
that any implementer can start without asking. It never contains production code.

## Strategy (`10-strategy.md`)

Approach, sequencing rationale, and milestones `M-<seq>`: each with a goal, an exit criterion
(checkable), its task IDs (LINT-PLAN-001) and either a demo block or a demo exception, one row of the
demo table (LINT-DEMO-001; section Demos).

**Cut for an early demo.** Each milestone or checkpoint row ends with a result that a person sees,
calls or runs. Cut the work by these means:

- The thinnest end-to-end path first: the first milestone or checkpoint row shows the smallest part of
  the change that runs from its entry point to a result that a user can see, call or run.
- Vertical slices after it: each later one goes through every layer that its result needs and shows a
  result that no earlier one shows.
- The thinnest option of each layer for the first slice.
- Stand-ins for the parts that are not built yet: dummy data, a console or an API call in place of a UI.
- Foundations limited to what the next slice uses.

Write the demo of a milestone or row (Steps, Expected result, Scenarios) or its demo exception before
you cut its covered tasks; `After` follows when the tasks have their order. Keep the tasks of the first
milestone or checkpoint row few. Set-up belongs to its first task, and no task of it builds one layer
alone: each one runs through the layers that its part of the path needs.

## Demos (full: `10-strategy.md`, lite: `plan.md`)

A demo is a tangible check of what a milestone or a checkpoint row delivers; an automated test report
can be one but is not the main point. What it shows depends on the project type:

| Project type | Tangible check | Expected cost of one run |
|---|---|---|
| UI | a screen or a user step | none beyond the implementer's session |
| API or backend | a request and its shown response | none beyond the implementer's session |
| CLI | a command and its printed output | none beyond the implementer's session |
| library | a small example program and its output | none beyond the implementer's session |
| agent prompts | one scripted run on a fixture at the dev tier, with its recorded transcript | one paid model run |

**Terms**

- Covered tasks: in a full plan the tasks of the Tasks cell that are not dropped; in a lite plan the
  tasks that are not dropped and whose results the Steps of the row use. The last covered task is, of
  the covered tasks other than the archive task, the one that comes last in the Ordered task list.
- A release or close milestone (or checkpoint row) is one whose covered tasks publish, prove or archive
  the change and add no behaviour that a scenario of the change describes. A feature milestone is every
  other milestone or checkpoint row.
- A token demo is one whose Expected result would be the same without the covered tasks, such as the
  print of a version that they do not change. Write none. A release or close milestone that shows a
  version which its covered tasks change is no token demo.
- An archive demo is a demo whose Expected result shows the archive itself, what `sdd archive` writes or
  prints; the output of `sdd archive --dry-run` is none.

**Parts of a demo block**, one row of the demo table each:

- **After** — the ID of one task: the demo runs when that task is done (section Carrier task).
- **Steps** — one or more commands, requests or user actions, in the order in which they are performed.
- **Expected result** — what the person who performs the steps then sees, receives or opens.
- **Scenarios** — the IDs of acceptance scenarios whose behaviour the demo shows, and the IDs of DoD
  items that the demo proves: `DOD-nnn` of the change or a global item `DOD-G-nn` of the constitution,
  taken from there.
- **Scenarios** of a feature milestone hold one or more TS IDs; DoD IDs may stand beside them. Those of a
  release or close milestone hold TS IDs, DoD IDs, or a mix of them; a global item alone is enough.

**Parts of a demo exception**, for a milestone or row without a demo:

- A demo exception has a Reason and a Why, one sentence that says why this reason applies.
- Reason is one of a closed list, in lower case: foundation, no-visible-effect or external-dependency.
  Cost is no reason, and neither is the release or the close of a change: it shows a command output.
- `foundation`: set-up or a spike. Prefer a thin demo, also in the first milestone.
- `no-visible-effect`: a migration or a refactor that a user cannot see.
- `external-dependency`: something that the demo needs is unavailable.
- With foundation only, the row also fills After, Steps and Expected result with the smallest check that
  runs; it has no Scenarios.

**Form of the demo table**

- Full plan: the section `## 4. Demos` of `10-strategy.md`, after the milestones, with one row per
  milestone, in their order.
- Lite plan: the sub-section `### Checkpoints` of the section Strategy of `plan.md`, whose rows stand in
  the order in which they are reached.
- A template that lacks the table changes nothing: write it with this header line and a separator line.

```markdown
| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
| After | Steps | Expected result | Scenarios | Reason | Why |
```

- The first header is that of a full plan, the second that of a lite plan. Milestone holds one milestone
  ID and is never the first column: a first cell with a milestone ID would define that ID again.
- A demo leaves Reason and Why blank or —. A demo exception leaves every part blank or — that its reason
  does not ask for.
- A row is one line. One step stands alone; more steps are numbered `1.`, `2.` and separated by `<br>`.
- A pipe inside a cell is escaped with a backslash, also inside backticks.
- Commands, requests and literal output stand in backticks, and so does an ID inside them; the IDs of
  After, Scenarios and Milestone are plain text, so that the trace checks them.

### Carrier task

- After names the covered task that comes last in the Ordered task list, the archive task left out
  unless it is the only covered task and the demo is an archive demo. Confirm it when that list is
  written, and correct it where another task is the last.
- This holds for the After of a demo block, of a checkpoint row and of a smallest check.
- The After of a demo exception with no-visible-effect or external-dependency stays empty.
- The task that an After names is the carrier task. It holds one demo-run step and one demo-run entry;
  another task holds neither.
- The demo-run step is the last list item of Verification, in these words:

```markdown
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/<NNN>-<slug>/<T-ID>/`, without secrets such as passwords, tokens and keys.
```

- The demo-run entry is a checkbox of Done when, in these words:

```markdown
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/<NNN>-<slug>/<T-ID>/`
```

- Where two or more rows name the same task, the step says "each row whose After names this task".
- A smallest check, reason foundation, is carried in the same way.
- In a lite plan the demo-run step and the demo-run entry are indented under their field.
- The evidence place is `docs/demos/<NNN>-<slug>/<T-ID>/`, relative to the repository root, with the name of
  the change folder and the full ID of the carrier task.
- The demo-run step and the demo-run entry both name the evidence place; a row of the table does not.
- A transcript (a text file) or a screenshot of the run is the demo evidence, without secrets.
- Where P-01 or the repository's constitution names another folder outside `.sdd/`, write that folder.

**Archive task**

- An archive demo is allowed only where the archive task is the only covered task of its milestone or
  row. Where another task is covered too, the demo shows what exists before the archive.
- Such a milestone or row shows an archive demo or states a demo exception, not with `foundation`.
- The demo run of an archive demo is optional, and no other demo run is.
- The step of an archive task starts with `Demo run (optional), after the step that runs sdd archive:` in
  place of `Demo run:`.
- Its entry starts with `Demo run, when made, gave its Expected result;` in place of `Demo run gave its
  Expected result;`.
- They both end with `; not required when P-01 archives the change by /architect:archive`; the rest of
  their texts stays.
- The Steps of an archive demo name the change folder as `.sdd/_archive/<NNN>-<slug>/`.

**Revision**

- In a revision that adds, drops or reorders tasks so that a carrier task is no longer the last covered
  task, After, the demo-run step and the demo-run entry move together to the task that then is; the
  evidence place takes the ID of the new carrier task. Recorded evidence stays where it is.
- In a revision, an archive demo whose archive task is no longer the only covered task is replaced by
  another demo or by a demo exception; step and entry take the ordinary form in the new carrier task.
- In a revision, a demo whose milestone or row then covers the archive task only is replaced by an archive
  demo, or by a demo exception with another reason than foundation.
- In a revision, a row that becomes an exception with another reason than foundation loses its After, and
  the former carrier task its step and entry.

## Tasks (`50-tasks/T-<seq>-<slug>.md`)

```yaml
---
id: C004-T-031
title: Add expiry validation to payment-method selection
milestone: C004-M-2
status: todo                 # todo | in-progress | blocked | done | dropped
depends_on: [C004-T-029]
implements: [C004-REQ-012]
satisfies_ac: [C004-AC-012.1]
verified_by: [C004-TS-040, C004-TC-077]
components: [C004-COMP-03]
risk_refs: [C004-RISK-004]
estimate: M                  # S | M | L
report: { commit: null, completed_at: null, notes: null }
---
```

Body sections, in this order: **Intent** (2–4 sentences) · **Targets** (table: Kind ∈ add,
modify, delete, rename; Target `path › symbol`; Change) · **Preconditions** · **Step outline**
(numbered, no production code: signatures belong in `50-interfaces/`) · **Verification**
(runnable commands; a carrier task ends with its demo-run step) · **Done when** (checkboxes; a carrier
task holds its demo-run entry).

- Size: a task fits one focused session (S ≤ ½ day, M ≤ 1 day, L ≤ 2 days); split anything bigger.
- Every REQ is implemented by at least one task (TR-06); every task links a REQ/AC and a TS/TC
  (TR-07).
- `depends_on` forms an acyclic graph (TR-11); allocate the tasks of a step in one `sdd id next T --change <NNN> --count <n>` call.
- **Archive task.** The task whose steps run `sdd archive <NNN>` for this change, and only that task,
  carries the optional key `archive_task: true` (lite: the field `- **Archive task:** true`), so its own
  status does not block the archive. A task that builds an archive feature of the product is not it. At
  most one per change (LINT-TASK-005).

## Work breakdown (`40-work-breakdown.md`)

- A Mermaid `flowchart` with one `subgraph` per milestone containing its task nodes (node ID = task
  ID with `-` → `_`), and one edge per `depends_on` pair (dependency → dependent).
- A **Critical path** list: the longest chain of dependent tasks by estimate, in dependency order.
- A table: milestone, task, title, estimate, depends on.

## Test plan (`60-test-plan.md`, written by the test-designer)

Each scenario TS maps to test cases `TC-<seq>`: level (unit, integration, e2e, eval, manual),
location, test data, environment; manual cases name who executes them.

## Risks (`70-risks.md`)

`RISK-<seq>`: description, likelihood and impact (low, medium, high), mitigation (a task ID, or
"accepted by P-NN"), trigger, owner, and the T or COMP IDs it concerns. Every hotspot a task
touches has a risk (TR-15).

## Rollout (`75-rollout.md`)

Migration steps; feature flags with default values; rollback steps `RB-<seq>`, each linked to a T
or M ID; communication notes. Or exactly: "No rollout impact — <reason>".

## Observability (`78-observability.md`)

When the change has NFRs: one row per NFR — the log, metric, trace or alert that evidences it and
the task that implements that signal (LINT-OBS-001).

## Hand-off (`handoff.md`)

Sections, in this order of importance (all required):

- **Reading order** — constitution, spec index, capability files, strategy, tasks.
- **Rules** — do not change requirements; report a spec defect instead of working around one.
- **Ordered task list** — every non-dropped task exactly once, in a topological order of
  `depends_on` (no task before a task it depends on), each line `ID — title — path` with the path
  relative to the repository root (`.sdd/<NNN>-<slug>/20-plan/50-tasks/T-…md`).
  The Ordered task list holds the covered tasks of each milestone or checkpoint row before the tasks that
  only later milestones or rows cover, except where `depends_on` requires another order.
- **Reporting protocol** — one sentence naming the first command a one-time install (Node.js 20 or
  later), then one block of these five lines, in this order, with no comment line:
  `npm install -g architect-sdd@<version>`, `sdd task set <task-id> --status in-progress`,
  `sdd task set <task-id> --status done --commit <sha> --note "<summary>"`,
  `sdd task set <task-id> --status blocked --reason "<why>"`, `sdd defect add --ref <ID> --summary "<what is wrong>"`.
  `<version>` is what `sdd --version` prints in this session: run it and write that version (a
  template read with `sdd template show` holds `{{VERSION}}`; replace it the same way). Then the
  frontmatter fallback for implementers who cannot run the CLI (edit `status` and `report` in the
  task file). LINT-HAND-003 checks the install line while the plan is open.
- **Definition of change done** — all tasks done, DoD evidence filled, no open defect.

## Lite plan (`20-plan/plan.md`)

One file with the sections **Strategy** (with the checkpoint table), **Tasks** (one sub-section per task,
headed `### <T-ID> — <title>`, carrying the task fields above as a list: Status, Depends on, Implements,
Satisfies AC, Verified by, Estimate, Targets, Verification, Done when; the archive task adds
`Archive task: true`), **Test mapping** (TS → TC table) and **Risks**; plus `handoff.md`. No `50-tasks/`
folder.

- `### Checkpoints` in Strategy holds the checkpoint table, the demo table of a lite plan, with one or more
  rows; one complete row at least (LINT-DEMO-001).
- A checkpoint row has either the parts of a demo block or the parts of a demo exception.
