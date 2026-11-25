// C007-TC-056 — verifies C007-TS-302 (C007-AC-301.1, C007-REQ-301): a carried row is accepted as the demo block or the demo exception of a milestone.
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { addColumn, addMilestones, bundleLint, ROWS as CARRIED, STRATEGY, upgrade, upgradePlan } from "./upgrade-plan.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["R1", "C001-T-001", "demo exception \"foundation\""] },
  { cells: ["R2", "C001-T-002", "demo block"] },
  { cells: ["R3", "C001-T-003", "demo exception \"no-visible-effect\""] },
  { cells: ["R4", "C001-T-004", "demo block"] },
];

outline("C007-TS-302", ROWS, ({ cells }) => {
  const [row, task] = cells as [string, string];
  const line = CARRIED[Number(row.slice(1)) - 1]!;
  withPlan(upgradePlan(), (ws) => {
    upgrade(ws);
    addMilestones(ws, task);
    addColumn(ws, line);
    assert.equal(ws.read(STRATEGY).split("\n").filter((l) => l.startsWith("|") && l.split("|")[2]?.trim() === "C001-M-01").length, 1);
    assert.deepEqual(bundleLint(ws).filter((f) => ["LINT-DEMO-001", "LINT-PLAN-001", "TR-12"].includes(f.code)), []);
  });
});
