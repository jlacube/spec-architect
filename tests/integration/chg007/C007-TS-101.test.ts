// C007-TC-001 — verifies C007-TS-101 (C007-AC-101.1, C007-REQ-101): the milestone fields are still checked by LINT-PLAN-001.
import assert from "node:assert/strict";
import { demo, demos, fullPlan, M1, type Milestone, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[]; build: Milestone }[] = [
  { cells: ["a goal, an exit criterion and the task ID \"C002-T-001\"", "0"], build: M1 },
  { cells: ["an exit criterion and the task ID \"C002-T-001\", but no goal", "1"], build: { ...M1, goal: "" } },
  { cells: ["a goal and the task ID \"C002-T-001\", but no exit criterion", "1"], build: { ...M1, exit: "" } },
  { cells: ["a goal and an exit criterion, but no task ID", "1"], build: { ...M1, tasks: "" } },
];

outline("C007-TS-101", ROWS, ({ cells, build }) => {
  withPlan(fullPlan({ milestones: [{ ...build, tasks: build.tasks && "C002-T-001" }], rest: demos(demo({ After: "C002-T-001" })) }), (ws) => {
    const { findings } = ws.lint();
    const plan = findings.filter((f) => f.code === "LINT-PLAN-001");
    assert.equal(plan.filter((f) => f.severity === "error" && f.ids?.includes("C002-M-01")).length, Number(cells[1]), JSON.stringify(plan));
    assert.deepEqual(findings.filter((f) => f.code === "LINT-DEMO-001"), []);
  });
});
