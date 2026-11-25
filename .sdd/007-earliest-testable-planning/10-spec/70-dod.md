---
id: "C007-SPEC-DOD"
artifact: spec/dod
change: "CHG-007"
phase: 10-spec
status: draft
---
# C007 — Definition of Done

Scenarios and their verification levels (untagged, `@eval`, `@review`): the head of each capability's `acceptance.md`.
**Final implementation commit** — the last commit of a CHG-007 task that changes a file outside `.sdd/` and `docs/`; the
evidence of every item is taken on it, after `npm run build`. **Planner eval case** — one of the planner runs F, L and R of
C007-CAP-01 (`20-capabilities/CAP-01-planning/acceptance.md`, "Planner runs"), run as one case row of the Claude Code eval
runner, three times (Q-early-02). **Counted runs, stop rule** — of a planner eval case: C007-NFR-101. **P-01's answer** — the
recorded answer that the stop rule asks for, for that case. **Places that the new rule reaches** — by role, the table of
`60-architecture/architecture.md` §9.3 and section 8 of `evidence/spec-evidence.md`: (a) a test that lints an open plan with
the whole rule set and expects no finding; (b) a test or a bench that approves an open plan, a stale one included, with
`sdd gate approve` and expects the approval; (c) the fixture of an eval case that approves an open plan with `sdd gate
approve`, or that gives an open plan with a written strategy which no planner of the case is briefed to write, whether the
flow of the case lints that plan or not; (d) the lint fixture suite; (e) a test pinned to a changed template. A further place
of one of these roles that a run shows counts with them. The places known at commit `7bae733`:

| Role | Places |
|---|---|
| (a) | the tests of `tests/integration/cap06/plan-fixture.ts` that lint the plan as open (C001-TS-603, C001-TS-618; E-86 to E-88) |
| (b) | `tests/integration/chg005/C005-TS-171.test.ts` with `lite-fixture.ts` (E-206, E-207); the second test of `tests/integration/cap08/TS-814.test.ts`, which approves a stale plan without demos, with `gate-fixture.ts` and the plan of (a) (E-223 to E-225); `tests/integration/faults.test.ts` and `bench/faults.mjs` with `tests/fixtures/gen-large.mjs` (E-208 to E-210) |
| (c) | `fxGate`, variant `ready-to-archive`, of `evals/harness/fixtures.mjs` (C002-TS-132; E-211, E-212); `revised` of `evals/cap08/revise.mjs` (C001-TS-815; E-213): an unscoped `sdd lint` reports its plan, the G2 lint of its own case does not (E-214 to E-216); the fixtures of C001-TS-609 and C005-TS-120 (E-166) |
| (d) | `tests/lint-fixtures/` (E-89) |
| (e) | `tests/unit/workspace/templates.test.ts` (E-40); `tests/integration/cap01/lite-architecture.test.ts:111` (a new lite plan from the template has no TR-12; E-251) |

Read and not reached: E-217 to E-221, E-224 (the other tests of `TS-814.test.ts`) and E-226 to E-231. The places of role (c)
are found without a paid run: the fixture of every eval case under `evals/` is built without a model session, and `sdd lint`, without
`--phase`, runs on the workspace that it gives; a fixture whose build stops at a refused `gate approve`, or whose workspace
gives a `LINT-DEMO-001` finding, is one, unless the brief of its case has the planner write the reported file. The toy chain
(`evals/toy/toy-g3.eval.mjs`, E-98) keeps its end-state check, which the planner's plan has to meet, and is not run: it holds
no plan fixture, and each chain is paid. No item needs a paid run beyond the nine of the three planner eval cases, unless
P-01's answer names more: a case whose fixture gets its row is built and linted, and not run. The change has no release of
its own (C007-DEC-005, C007-NG-03), so no item names a published package.

## Feature DoD

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C007-DOD-001 | Every untagged scenario of C007-CAP-01 is an automated unit or integration test that carries its TS ID, with each Examples row a case of its own, and passes in the `npm run check` run on REF-WIN | test-report | C007-CAP-01 |
| C007-DOD-002 | Every `@eval` scenario of C007-CAP-01 passes on Claude Code through the Claude Code eval runner, with the model of the planner's agent file, at the dev tier and with `--auth subscription`, in 3 of 3 counted runs of its planner eval case, or in at least 9 of the 10 counted runs after a 10-run check, unless P-01's answer sets another pass rule for that case; a record gives per case its runs with their result files, which of them count and why, each stop of the stop rule (a result below 3 of 3 among them) and P-01's answer to it with its date, and shows that no session of the case started between a stop and its answer | test-report | C007-CAP-01 |
| C007-DOD-003 | Every untagged scenario of C007-CAP-02 (C007-TS-201, 203, 205, 207, 209) is an automated test that carries its TS ID and passes in the run of C007-DOD-001 | test-report | C007-CAP-02 |
| C007-DOD-004 | A record for each `@review` scenario of C007-CAP-02 (C007-TS-202, 204, 206, 208, 210) names the reviewer, who did not write the rubric items, the date and the texts that the reviewer got: the plan rubric, the plan of the row and the scenarios and DoD items that it names, and neither the planning skill nor the glossary nor C007-IF-01 (head of `20-capabilities/CAP-02-quality/acceptance.md`); and gives for each Examples row the result found and the result `passed` or `failed` against the row; every row is `passed` | review-record | C007-CAP-02 |
| C007-DOD-005 | Every scenario of C007-CAP-03 is an automated integration test that carries its TS ID, with each Examples row a case of its own, and passes in the run of C007-DOD-001 | test-report | C007-CAP-03 |
| C007-DOD-006 | The rule of C007-REQ-122 and C007-REQ-123 (`LINT-DEMO-001`) has one module, one entry in `src/lint/rules/index.ts`, a fixture pair `bad` and `good` under `tests/lint-fixtures/LINT-DEMO-001/` and the fix text of `50-interfaces/errors.md`; every test of the roles (a), (b), (d) and (e) of the places that the new rule reaches, the second test of `tests/integration/cap08/TS-814.test.ts` (approval of a stale plan) among them, passes in the run of C007-DOD-001, and the fixture of each test of the roles (a) and (b) states a complete row per milestone (full) or one complete row (lite), with no waiver, rule filter or other plan status added because of the rule | test-report | C007-REQ-122, C007-REQ-123, C007-REQ-124, DOD-G-05 |
| C007-DOD-007 | The line and branch coverage of the CLI source in the `npm run check` run of C007-DOD-001 meets the thresholds of C001-NFR-502 | coverage-report | C007-REQ-115, C007-REQ-118, C007-REQ-122, C007-REQ-123, C007-REQ-124, C007-REQ-301, C007-REQ-302 |
| C007-DOD-008 | For each run of run F, the ones that do not count marked as such, and for no run of L or R, a record gives the entries of the Ordered task list, the first entry-point demo with its carrier task, the number of entries before it and the percentage of C007-NFR-601, as the check of C007-TS-108 computes them from the generated plan files; in each counted run (after a 10-run check in at least 9 of the 10) at most one third of the entries, or one entry, stand before that task (Q-early-01) and the run passes C007-TS-107 (row F) as well as C007-TS-108, unless P-01's answer sets another pass rule for case F; the record names for each run the row of the first milestone as a demo row or an exception row; the check passes C007-TS-152 before the first paid run | metric-snapshot | C007-NFR-601 |
| C007-DOD-009 | A table of all eval sessions of CHG-007, failed, repeated and not counted ones included, extended after each call of the runner, gives for each its result file or ledger entry, case, plan task, auth mode, session cap (`caps.usd`) and `cost_usd` with the overshoot above the cap, and the sums per planner eval case and per plan task; every session of the three cases has the auth mode `subscription` and the session cap 1.50 USD, given by the row of that case among the three rows that the delta to C002-IF-010 §2.2 (`50-interfaces/README.md`) adds to the cap exceptions, except session 1 of case F, which ran at the session cap 1.00 USD before P-01's first answer of 2026-11-25 (`questions-log.md`, "Revision decision — 2026-11-25"), stays in the table and in both sums and does not count; and `tests/integration/cap06/cap-exceptions.test.ts`, which pins the list, holds these three rows and passes in the run of C007-DOD-001; no plan task runs two of the three cases; the first run of case F was called alone (Q-runf-01); the session cap of every other eval session of CHG-007 is within the threshold of C007-NFR-101; the sum of each case is within its limit (F 8.00 USD, L 4.50 USD, R 4.50 USD) and the sum of each plan task within its own (the plan task of case F, C007-T-012, 8.00 USD; every other plan task 5 USD), or within the limit that a later answer of P-01 sets in its place for that case and its plan task; and no session of a case started after a stop of the stop rule (a first run of case F above its cap and a sum that had reached its limit among them) without P-01's answer | metric-snapshot | C007-NFR-101 |
| C007-DOD-010 | The body of each of `planning`, `phase-plan` and `critique-rubrics` (`SKILL.md`) has at most 24,000 characters, and the skills preloaded by any one agent have at most 64,000: the plugin structure check and the target structure checks report no size finding in the run of C007-DOD-001 | command-output | C007-REQ-106, C007-REQ-107, C007-REQ-111, C007-REQ-125, C007-REQ-126, C007-REQ-127, C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205, DOD-G-05 |
| C007-DOD-011 | The tracked bundle `plugins/architect/scripts/sdd.mjs` is rebuilt: after `npm run build`, `git status --porcelain plugins/architect/scripts` prints nothing, and that bundle reports `LINT-DEMO-001` on the `bad` fixture of C007-DOD-006 and not on the `good` one; with that bundle, every bench of the role (b) of the places that the new rule reaches exits 0 (`node bench/faults.mjs` among them); `node bench/lint.mjs` and `node bench/lint-quick.mjs`, run on REF-WIN with that bundle, each print `pass` against the thresholds of C001-NFR-101 and C001-NFR-102, with their result files under `bench/results/`; and a record of the fixture of every eval case, built without a model session and linted without `--phase`, gives the result of its build, its `LINT-DEMO-001` findings and, for a finding in a file that the brief of its case has the planner write, that file; the build of every fixture of the role (c), the four known ones among them, meets no refused `gate approve`, and its workspace gives no such finding, because its plan states a complete row per milestone (full) or one complete row (lite), with no waiver and no other plan status added because of the rule | command-output | C007-REQ-122, C007-REQ-123, C007-REQ-301, C007-REQ-302, DOD-G-05 |
| C007-DOD-012 | The host packages are regenerated with `npm run generate -- --target copilot --target opencode`: the command and the target structure checks report no finding, the generated planner agent of each package holds the catalogue table of C007-REQ-111, the meaning of the two terms of C007-REQ-126 and the limit on archive demos of C007-REQ-127, the generated critic agent of each package holds the five items of C007-REQ-201 to C007-REQ-205 with the meaning of the same two terms and the other meanings that the words of C007-TS-201, 203, 205, 207 and 209 give, and the packaging stages the changed plan templates of `architect-sdd` byte-identical to the source templates | command-output | C007-REQ-103, C007-REQ-106, C007-REQ-111, C007-REQ-117, C007-REQ-121, C007-REQ-126, C007-REQ-127, C007-REQ-201, C007-REQ-202, C007-REQ-203, C007-REQ-204, C007-REQ-205 |
| C007-DOD-013 | `git diff --stat` from the G3 approval commit to the final implementation commit lists no file under `plugins/architect/targets/` (mappings and wiring; C007-CON-05), `.claude/skills/sdd-implement/` (C007-NG-01), not the critic's agent file `plugins/architect/agents/sdd-critic.md` (the plan rubric is self-contained, C007-COMP-04), none under `src/gate/` or `src/model/` (C007-CON-07), not the two hand-off templates `plugins/architect/templates/*/20-plan/handoff.md` (Q-demorun-01, C007-CON-10), and no module of `src/lint/rules/` but the new one and `index.ts`; it lists `src/workspace/upgrade.ts` only when a record gives a run in which a scenario of C007-CAP-03 fails with the new lint rule and the new templates in place and with `src/workspace/upgrade.ts` as at the G3 approval commit (commit of the run, command, TS ID, output, and the Then step that fails; C007-REQ-301, C007-IF-01 §9); and `plugins/architect/.claude-plugin/plugin.json` keeps its version unless a release change set it | command-output | global |

C007-DOD-002, C007-DOD-008 and C007-DOD-009 take the runs and the pass floor from P-01's answers to Q-early-01 and
Q-early-02 (`questions-log.md`, round 2) and to Q-runf-01 (round 3), and the session cap and the limits from P-01's answers of
2026-11-25 (`questions-log.md`, "Revision decision — 2026-11-25").

## Inherited global items

- **DOD-G-01** — applies to every scenario of the three capabilities. C007-DOD-001, C007-DOD-003 and C007-DOD-005 are its
  instances for the untagged scenarios and C007-DOD-004 for the `@review` ones (manual, executed record). For the `@eval`
  scenarios (C007-DOD-002) the planner eval cases are not high-risk cases of a release ADR, so the 3 of 3 floor applies; three
  runs per case meet it without a waiver, and a result below 3 of 3 goes to P-01 before any further session, the 10-run check
  included (Q-early-02; stop rule of C007-NFR-101). A pass rule below this floor that P-01 sets needs the waiver of this item.
- **DOD-G-02** — applies on the final implementation commit, with the places that the new rule reaches updated
  (C007-DOD-006, C007-DOD-011).
- **DOD-G-03** — applies to this repository's `.sdd/`: the active changes 003 and 004 have `20-plan` `not-started`, the
  archived plans are not open (C007-REQ-124), and the plan of CHG-007 is approved while it is implemented; if it goes stale or
  is reopened, it is open again and the item asks for its demos or demo exceptions (Q-stale-01).
- **DOD-G-04** — applies to C007-IF-01 (the demo table, the demo run in the carrier task, the evidence place, the `Try it`
  line, the templates), to the deltas of `50-interfaces/README.md` (C001-IF-06 §3, C001-IF-03 §3, C002-IF-010 §2.2), to the row of `50-interfaces/errors.md` and to the
  CLI contract of the upgrade (C006-REQ-109, C006-REQ-110).
- **DOD-G-05** — applies to C007-NFR-101 (C007-DOD-009), C007-NFR-601 (C007-DOD-008) and the inherited limits named in
  `30-nfr/nfr.md`: skill and agent size (C007-DOD-010), lint correctness and one module per rule (C007-DOD-006), CLI
  coverage (C007-DOD-007), full and quick lint time with the new rule (C001-NFR-101, C001-NFR-102; C007-DOD-011), and the eval
  session caps of C002-NFR-105 (C007-DOD-009).
- **DOD-G-06** — applies: `sdd archive 007` replaces C001-REQ-601 and C001-REQ-618 in `_living/CAP-planning.md` by
  C007-REQ-101 and C007-REQ-119, adds the ADDED requirements to `CAP-planning.md`, `CAP-quality.md` and `CAP-workspace.md`,
  and merges `40-domain/glossary-delta.md` into `_constitution/glossary.md`.
- **DOD-G-07** — applies to the defects of CHG-007 at the close of the change.
