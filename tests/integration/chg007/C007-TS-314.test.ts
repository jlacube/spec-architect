// C007-TC-070 — verifies C007-TS-314 (C007-AC-302.1, C007-REQ-302): a lite plan whose Strategy is empty or missing.
import assert from "node:assert/strict";
import { PLAN } from "./lite-plan.ts";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { filesWithDemoTable, STRATEGY_LINE, upgrade, upgradePlan } from "./upgrade-plan.ts";

const ROWS: { cells: string[]; build: (text: string) => string }[] = [
  { cells: ["has the heading \"## Strategy\" and no text in it"], build: (t) => t.split(`${STRATEGY_LINE}\n`).join("") },
  { cells: ["has no heading \"## Strategy\""], build: (t) => t.split(`## Strategy\n\n${STRATEGY_LINE}\n`).join("") },
];

outline("C007-TS-314", ROWS, ({ cells, build }) => {
  withPlan(upgradePlan({ form: "none", edit: build }), (ws) => {
    const plan = ws.read(PLAN);
    assert.equal(plan.includes(STRATEGY_LINE), false);
    assert.equal(plan.includes("## Strategy"), cells[0]!.startsWith("has the heading"));
    upgrade(ws);
    assert.deepEqual(filesWithDemoTable(ws), []);
  });
});
