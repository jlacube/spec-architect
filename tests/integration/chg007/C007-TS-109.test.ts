// C007-TC-007 — verifies C007-TS-109 (C007-AC-104.1, C007-REQ-104): a demo exception in the first place is accepted.
import assert from "node:assert/strict";
import { demo, demos, exception, fullPlan, M1, M2, type PlanWs, withPlan } from "./full-plan.ts";
import { checkpoints, liteDemo, liteException, litePlan } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[]; build: () => PlanWs }[] = [
  { cells: ["full", "the row of \"C002-M-01\"", "the row of \"C002-M-02\""], build: () => fullPlan({ milestones: [M1, M2], rest: demos(exception("external-dependency"), demo({ After: "C002-T-003", Milestone: "C002-M-02", Scenarios: "C002-TS-102" })) }) },
  { cells: ["lite", "the first row", "the second row"], build: () => litePlan({ nnn: "002", strategy: checkpoints(liteException("external-dependency"), liteDemo({ After: "C002-T-002" }, "002")) }) },
];

outline("C007-TS-109", ROWS, ({ cells, build }) => {
  withPlan(build(), (ws) => {
    assert.ok(ws.read("change.md").includes(`profile: ${cells[0]}\n`));
    assert.deepEqual(ws.demoFindings(), []);
  });
});
