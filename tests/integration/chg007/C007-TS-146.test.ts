// C007-TC-037 — verifies C007-TS-146 (C007-AC-122.1, C007-REQ-122): an open full plan without a milestone.
import { existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { demo, demos, type FullOptions, fullPlan, strategy, STRATEGY, withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[]; build: FullOptions }[] = [
  { cells: ["no \"10-strategy.md\""], build: { strategy: null } },
  { cells: ["a \"10-strategy.md\" whose tables hold no row with a milestone ID in its first cell"], build: { strategy: strategy([], "") } },
  { cells: ["a \"10-strategy.md\" without a milestone row and with a demo table whose one row is incomplete and names no milestone"], build: { strategy: strategy([], demos(demo({ Milestone: "", Steps: "" }))) } },
];

outline("C007-TS-146", ROWS, ({ build }, n) => {
  withPlan(fullPlan(build), (ws) => {
    assert.equal(existsSync(join(ws.dir, ...STRATEGY.split("/"))), n > 1);
    assert.deepEqual(ws.demoFindings(), []);
  });
});
