// C007-TC-069 — verifies C007-TS-316 (C007-AC-302.1, C007-REQ-302): a demo table outside Strategy moves with the text around it.
import assert from "node:assert/strict";
import { PLAN } from "./lite-plan.ts";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { beforeTasks, inSection, r2, runs, STRATEGY, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

const TABLE = tableLines([r2()]).join("\n");

const ROWS: { cells: string[]; build: (text: string) => string }[] = [
  { cells: ["in the section Risks", "70-risks.md"], build: inSection("Risks", TABLE) },
  { cells: ["in the section Test mapping", "60-test-plan.md"], build: inSection("Test mapping", TABLE) },
  { cells: ["between \"## Tasks\" and the first task section", "00-index.md"], build: beforeTasks(TABLE) },
];

outline("C007-TS-316", ROWS, ({ cells, build }) => {
  const lines = TABLE.split("\n");
  withPlan(upgradePlan({ form: "none", edit: build }), (ws) => {
    assert.equal(runs(ws.read(PLAN), lines), 1);
    upgrade(ws);
    assert.equal(runs(ws.read(`20-plan/${cells[1]}`), lines), 1, ws.read(`20-plan/${cells[1]}`));
    for (const l of lines) assert.ok(!ws.read(STRATEGY).includes(l), l);
  });
});
