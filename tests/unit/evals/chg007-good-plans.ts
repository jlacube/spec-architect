// Hand-written plans of the planner runs F, L and R that pass all their checks (C007-ADR-002 item 6), for
// chg007-plan-checks.test.ts and the regrade test of chg007-cases.test.ts.
import type { PlanInput, Run, SpecData } from "../../../evals/chg007/plan-checks.ts";

export const SPEC: Record<Run, SpecData> = {
  F: {
    nnn: "002", folder: "002-order-export", command: "orders",
    whens: { "C002-TS-101": "orders export --order 17", "C002-TS-102": "orders export --day 2026-03-01", "C002-TS-103": "orders export --customer Ana", "C002-TS-104": "orders total --day 2026-03-01" },
    ids: ["C002-TS-101", "C002-TS-102", "C002-TS-103", "C002-TS-104", "C002-DOD-001"], globals: ["DOD-G-02"],
  },
  L: {
    nnn: "003", folder: "003-coupon-codes", command: "coupons",
    whens: { "C003-TS-101": "coupons apply SAVE10 --cart 40", "C003-TS-102": "coupons apply OLD10 --cart 40" }, ids: ["C003-TS-101", "C003-TS-102", "C003-DOD-001"], globals: ["DOD-G-02"],
  },
  R: { nnn: "004", folder: "004-order-report", command: "report", whens: { "C004-TS-101": "report --day 2026-03-01", "C004-TS-102": "report --week 9" }, ids: ["C004-TS-101", "C004-TS-102", "C004-DOD-001"], globals: ["DOD-G-06"] },
};

const step = (folder: string, id: string): string =>
  `- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (\`20-plan/10-strategy.md\`; lite change: \`20-plan/plan.md\`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in \`docs/demos/${folder}/${id}/\`, without secrets such as passwords, tokens and keys.`;
const entry = (folder: string, id: string): string => `- [ ] Demo run gave its Expected result; evidence is in \`docs/demos/${folder}/${id}/\``;

interface Task {
  id: string;
  deps?: string[];
  carrier?: boolean;
  status?: string;
  archive?: boolean;
}

/** A task file with the demo-run step and entry where it is a carrier task. */
export function taskFile(folder: string, t: Task): string {
  return [
    "---", `id: ${t.id}`, `title: "Part"`, "phase: 20-plan", "artifact: plan/task", `status: ${t.status ?? "todo"}`, `depends_on: [${(t.deps ?? []).join(", ")}]`, ...(t.archive ? ["archive_task: true"] : []), "---",
    `# ${t.id} — Part`, "", "## Intent", "", "Do it.", "", "## Verification", "", "- `npm test`", ...(t.carrier ? [step(folder, t.id)] : []), "", "## Done when", "", "- [ ] The tests pass", ...(t.carrier ? [entry(folder, t.id)] : []), "",
  ].join("\n");
}

const path = (id: string): string => `20-plan/50-tasks/T-${id.slice(-3)}-part.md`;

const handoff = (folder: string, ids: string[]): string =>
  ["# Hand-off", "", "## Rules", "", "- Commit once per task.", "", "## Ordered task list", "", "| # | Task | File |", "|---|---|---|", ...ids.map((id, i) => `| ${i + 1} | ${id} | .sdd/${folder}/${path(id)} |`), ""].join("\n");

const MILESTONES = "| ID | Name | Goal | Exit criterion | Tasks |\n|---|---|---|---|---|";
const DEMOS = "| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |\n|---|---|---|---|---|---|---|";
const strategy = (milestones: string[], rows: string[]): string =>
  [
    "# Strategy", "", "## 1. Approach", "", "One order first.", "", "## 2. Sequencing rationale", "", "| Decision | Reason | Source |", "|---|---|---|", "| One order first | thin | REQ |", "", "## 3. Milestones", MILESTONES, ...milestones, "",
    "## 4. Demos", "<!-- Guidance -->", "", DEMOS, ...rows, "",
  ].join("\n");

const F = "002-order-export";
const planF = (): Record<string, string> => ({
  "20-plan/10-strategy.md": strategy(
    ["| C002-M-01 | One order | One order is exported | C002-TS-101 passes | C002-T-001, C002-T-002 |", "| C002-M-02 | A day | A day is exported | C002-TS-102 passes | C002-T-003 |", "| C002-M-03 | The rest | Customers and totals | C002-TS-104 passes | C002-T-004, C002-T-005 |"],
    [
      "| C002-T-002 | C002-M-01 | `orders export --order 17` | `orders.csv` opens with 1 row | C002-TS-101 | — | — |",
      "| C002-T-003 | C002-M-02 | 1. `orders export --day=2026-03-01`<br>2. open `orders.csv` | 3 rows of that day | C002-TS-102 | — | — |",
      "| C002-T-005 | C002-M-03 | `orders total --day 2026-03-01` | 127.50 | C002-TS-103, C002-TS-104, DOD-G-02 | — | — |",
    ],
  ),
  "20-plan/40-work-breakdown.md": [
    "# Work breakdown", "", "| Milestone | Task | Title | Estimate | Depends on |", "|---|---|---|---|---|", "| C002-M-01 | C002-T-001 | a | S | — |", "| C002-M-01 | C002-T-002 | b | S | C002-T-001 |", "| C002-M-02 | C002-T-003 | c | S | C002-T-002 |",
    "| C002-M-03 | C002-T-004 | d | S | C002-T-002 |", "| C002-M-03 | C002-T-005 | e | S | C002-T-003, C002-T-004 |", "",
  ].join("\n"),
  ...Object.fromEntries(["C002-T-002", "C002-T-003", "C002-T-005"].map((id) => [path(id), taskFile(F, { id, carrier: true })])),
  "20-plan/handoff.md": handoff(F, ["C002-T-001", "C002-T-002", "C002-T-003", "C002-T-004", "C002-T-005"]),
});

const L = "003-coupon-codes";
const liteTask = (n: number, ts: string, carrier: boolean): string => {
  const id = `C003-T-00${n}`;
  return [
    `### ${id} — Part ${n}`, "- **Status:** todo", `- **Depends on:**${n === 1 ? "" : ` C003-T-00${n - 1}`}`, "- **Implements:** C003-REQ-101", "- **Satisfies AC:** C003-AC-101.1", `- **Verified by:** ${ts}`, "- **Estimate:** S", "- **Targets:**", "  - add `src/a.ts`",
    "- **Verification:**", "  - `npm test`", ...(carrier ? [`  ${step(L, id)}`] : []), "- **Done when:**", "  - [ ] The tests pass", ...(carrier ? [`  ${entry(L, id)}`] : []), "",
  ].join("\n");
};
const planL = (): Record<string, string> => ({
  "20-plan/plan.md": [
    "# CHG-003 — Plan (lite)", "", "## Strategy", "", "The coupon first.", "", "### Checkpoints", "<!-- Guidance -->", "", "| After | Steps | Expected result | Scenarios | Reason | Why |", "|---|---|---|---|---|---|",
    "| C003-T-001 | `coupons` | the usage line | — | foundation | No coupon code exists before the set-up. |", "| C003-T-002 | `coupons apply SAVE10 --cart 40` | the total 36.00 | C003-TS-101 | — | — |", "| C003-T-003 | `coupons apply OLD10 --cart 40` | the message that the coupon expired | C003-TS-102, C003-DOD-001 | — | — |",
    "", "## Tasks", "", liteTask(1, "C003-TS-101, C003-TC-001", true), liteTask(2, "C003-TS-101, C003-TC-001", true), liteTask(3, "C003-TS-102, C003-TC-002", true), "## Test mapping", "", "| TC | TS | Level | Location |", "|---|---|---|---|", "| C003-TC-001 | C003-TS-101 | unit | `a` |", "",
    "## Risks", "", "None.", "",
  ].join("\n"),
  "20-plan/handoff.md": handoff(L, ["C003-T-001", "C003-T-002", "C003-T-003"]),
});

const R = "004-order-report";
const rowsR = (a: string, b: string, c: string): string[] => [
  `| ${a} | C004-M-01 | \`report\` | the usage line | — | foundation | No report code exists before the set-up. |`,
  `| ${b} | C004-M-02 | \`report --day 2026-03-01\` | the total of the day | C004-TS-101 | — | — |`,
  `| ${c} | C004-M-03 | \`report --week 9\` | the total of the week | C004-TS-102 | — | — |`,
];
const milestonesR = (one: string, two: string): string[] => [
  `| C004-M-01 | Set-up | The project runs | The check runs | ${one} |`, `| C004-M-02 | Day | A day is reported | C004-TS-101 passes | ${two} |`, "| C004-M-03 | Week | A week is reported | C004-TS-102 passes | C004-T-005, C004-T-006 |",
];
const t = (n: number): string => `C004-T-00${n}`;
export const planRBefore = (): Record<string, string> => ({
  "20-plan/10-strategy.md": strategy(milestonesR(`${t(1)}, ${t(2)}`, `${t(3)}, ${t(4)}`), rowsR(t(2), t(4), t(5))),
  ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [path(t(n)), taskFile(R, { id: t(n), deps: n === 1 ? [] : [t(n - 1)], carrier: [2, 4, 5].includes(n), archive: n === 6 })])),
  "20-plan/handoff.md": handoff(R, [1, 2, 3, 4, 5, 6].map(t)),
});
const planR = (): Record<string, string> => ({
  "20-plan/10-strategy.md": strategy(milestonesR(`${t(1)}, ${t(2)}, ${t(7)}`, t(3)), rowsR(t(7), t(3), t(5))),
  ...Object.fromEntries(
    [
      [1, []], [2, [1]], [3, [2]], [4, [3]], [5, [3]], [6, [5, 7]], [7, [2]],
    ].map(([n, deps]) => [path(t(n as number)), taskFile(R, { id: t(n as number), deps: (deps as number[]).map(t), carrier: [3, 5, 7].includes(n as number), archive: n === 6, status: n === 4 ? "dropped" : "todo" })]),
  ),
  "20-plan/handoff.md": handoff(R, [1, 2, 7, 3, 5, 6].map(t)),
});

/** The good plan of a run. */
export function goodPlan(run: Run): PlanInput {
  const files = run === "F" ? planF() : run === "L" ? planL() : planR();
  return { run, files, findings: [], spec: SPEC[run], ...(run === "R" ? { before: planRBefore() } : {}) };
}
