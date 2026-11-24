---
id: "C007-SPEC-NFR"
artifact: spec/nfr
change: "CHG-007"
phase: 10-spec
status: draft
id_block: { NFR: "101-899 by category, as in CHG-001: 1xx performance and cost, 6xx usability" }
---
# C007 — Non-functional requirements

The constitution's NFR defaults and the NFRs of the archived changes apply unchanged. Those that bind this change and
need no threshold of their own here: skill and agent size (constitution, "Skill size"; C001-NFR-105; C007-CON-03), lint
time (C001-NFR-101, C001-NFR-102), detection and false positives of the lint rule on its fixtures (C001-NFR-303), one
module and fixture per rule (C001-NFR-503), actionable findings (C001-NFR-601) and eval session caps (C002-NFR-105), whose
0.50 USD holds for every eval of CHG-007 but the three cases of C007-NFR-101. Both NFRs below are `Delta: ADDED`. Reference
machine: REF-WIN as in CHG-001. Planner runs F, L and R: `../20-capabilities/CAP-01-planning/acceptance.md`, "Planner runs";
planner eval case: `../70-dod.md`; "case F" is the planner eval case of run F.

## 1. Performance and cost

### C007-NFR-101 — Spend of the planner evals
- **Category:** Performance efficiency / resource utilisation
- **Statement:** WHILE the planner evals of CHG-007 run, THE Claude Code eval runner SHALL keep their recorded spend within the threshold.
- **Metric:** session cap (`caps.usd`) of each eval session of CHG-007, in USD; sum of the recorded costs (`cost_usd`) of all sessions of one planner eval case, in USD; the same sum over all eval sessions of one plan task. A session cap is the cost at which the runner stops a session (C002-IF-010 §2.2, Claude Code spend cap), not a limit of its recorded cost: the runner compares after each reading, so the recorded cost of a stopped session is above its cap by the model calls that the last reading had not counted, with no fixed allowance, and the runner records that overshoot. The sums take every recorded cost in full, with the overshoot and with failed and repeated sessions. The cost of a subscription session is notional and bills no money
- **Threshold:** session cap 1.00 USD for a session of one of the three planner eval cases (runs F, L and R), and the cap of C002-NFR-105 (0.50 USD) for every other eval session of CHG-007; ≤ 3.00 USD per planner eval case; ≤ 5 USD per plan task. Where P-01's recorded answer (stop rule below) sets another limit for a case, that limit holds in its place, for that case and for the plan task that runs it
- **Method:** `caps.usd`, `auth` and `cost_usd` of each session in the result files under `evals/results/`, and for a session without a result record the cost that the runner booked in `evals/results/spend-chg002.json`; summed per case and per plan task after each call of the runner, in the table of C007-DOD-009. Each case runs 3 times, in one plan task that runs no other of the three cases; the first run of case F is called alone, as the probe of its cost (Q-runf-01), and is one of the three. The sums come from these files because the runner's total-spend limit (`--max-total-usd`, E-178) does not count subscription sessions (`evals/harness/run.mjs:17-18`, `:144`). **Stop rule:** no further session of a case starts before P-01's answer for that case is recorded, the 10-run check of DOD-G-01 included, (1) after any result below 3 of 3 (2, 1 or 0 runs passed, or a first run of case F that failed), (2) once the sum of the case has reached 3.00 USD, or the limit that P-01 set in its place, (3) after a first run of case F whose recorded cost is above its session cap. The answer names what follows (the 10-run check, three runs on a corrected text, or another step) and the limits and the pass rule of the case where they change; a pass rule below the floor of DOD-G-01 needs the waiver of that item too. **Counted runs** of a case: its three runs; after a 10-run check, the ten runs of that check in their place; after a correction of a text that the run reads (agent, skill, template, brief or fixture), the three runs on the corrected text in the place of all earlier ones. After such a correction a case that P-01's answer does not name keeps its counted runs. A run that does not count stays in the sums
- **Environment:** REF-WIN, Claude Code with `--auth subscription`, dev tier (E-177) with 3 runs per case, unless P-01's recorded answer names another number
- **Rationale:** P-01 answer to Q-early-02, which lifts the 0.50 USD per run of C007-DEC-005 for these three cases only (the same exception as in CHG-005, E-180) and keeps its 5 USD per plan task; C007-CON-04. Q-early-02 brings a 2 of 3 result to P-01; the stop rule does so for every result below 3 of 3, so a step that P-01 decided breaks no limit. Q-runf-01 has run F write task files, at a cost that is not measured yet; hence its probe. The runner applies 1.00 USD only to a case that its exception table names (E-179, E-180), so each of the three cases gets a row there. Measured cost of one run of this repository's planner: 0.22 to 0.71 USD, that is 0.22 to 0.23 for the work breakdown only (E-181), 0.51 to 0.55 (E-182), 0.60 to 0.65 (E-183) and 0.61 to 0.69 (E-201, C005-TS-121) for a whole lite plan, 0.54 to 0.71 (E-199, C005-TS-141) and 0.65 to 0.70 (E-200, C005-TS-143) for a full plan's strategy and task files; three runs of one case 1.81 to 2.04 USD (E-199, E-200)
- **DoD:** C007-DOD-009

## 6. Usability

### C007-NFR-601 — Share of the tasks before the first demo
- **Category:** Usability / time to the first tangible result
- **Statement:** WHEN the planner writes the plan of the eval's fixture change (run F), THE planner SHALL place the first entry-point demo within the threshold.
- **Metric:** percentage of the entries of the Ordered task list section of `handoff.md` (entries: C007-IF-01 §4) that stand before the carrier task of the first entry-point demo (glossary delta), the first being the one whose carrier task comes first in that list (the measure of `../../00-ideation/evidence/baseline-survey.md` §2; kind of a row: C007-IF-01 §2.2, so a smallest check is no demo; a plan without an entry-point demo counts as 100 %)
- **Threshold:** ≤ one third of the entries (3 × the entries before that task ≤ all entries), one entry before it being within the threshold in a list of any length; met in each counted run of case F (C007-NFR-101), after a 10-run check in at least 9 of the 10 (DOD-G-01). Where P-01's recorded answer (stop rule of C007-NFR-101) sets another pass rule for the case, that rule holds in its place
- **Method:** C007-TS-108 on the full plan of run F only: the eval's check computes the metric from the generated plan files; runs L and R are not measured. The check finds an entry-point demo by the rule "Entry-point demo in the checks of runs F and L" of `../20-capabilities/CAP-01-planning/acceptance.md`, from what the spec of the fixture change gives: the command of its entry point and, in the When of each scenario, the input of that command. The baseline is tier C of the survey, the headline result end to end; therefore a demo of another kind, however early, is not measured. A counted run passes C007-TS-107 (row F) as well as C007-TS-108
- **Environment:** REF-WIN, eval harness on Claude Code with the model of the planner's agent file (E-172), dev tier (E-177) with 3 runs
- **Rationale:** ideation §4.1 G-2 ("clearly earlier than the survey's tier-C baseline (48% to 95% of tasks)"); C007-DEC-005. Threshold: P-01 answer to Q-early-01, about 15 points below the best measured plan; one task is always allowed because a toy plan has few tasks. Runs: Q-early-02, the floor of DOD-G-01 for a scenario at level `eval`. The entry point and the input keep a token demo out of the measure (ideation §9, risk 1: the eval checks demo content). Rests on C007-AS-01 and C007-AS-03. It sets no lint limit (C007-NG-02)
- **DoD:** C007-DOD-008
