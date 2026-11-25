// C007-TC-058 — verifies C007-TS-317 (C007-AC-301.1, C007-REQ-301): a carried row with a DoD ID is accepted as the demo block of a milestone.
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { addColumn, addMilestones, bundleLint, R1, R3, r2, r4, STRATEGY, upgrade, upgradePlan } from "./upgrade-plan.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["C001-DOD-001", "an item of the change's own DoD"] },
  { cells: ["DOD-G-02", "a global item of the constitution"] },
];

outline("C007-TS-317", ROWS, ({ cells }) => {
  const item = cells[0]!;
  withPlan(upgradePlan({ rows: [R1, r2(), R3, r4(item)] }), (ws) => {
    ws.write("10-spec/dod.md", `${ws.read("10-spec/dod.md").trimEnd()}\n| C001-DOD-001 | The export works | test-report | C001-REQ-101 |\n`);
    upgrade(ws);
    addMilestones(ws, "C001-T-004");
    addColumn(ws, r4(item));
    const found = bundleLint(ws);
    assert.deepEqual(found.filter((f) => f.code === "LINT-DEMO-001" || (f.code === "TR-12" && f.path.endsWith(STRATEGY))), []);
  });
});
