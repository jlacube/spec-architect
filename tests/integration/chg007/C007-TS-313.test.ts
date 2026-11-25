// C007-TC-068 — verifies C007-TS-313 (C007-AC-302.1, C007-REQ-302): text that is no checkpoint table is not taken for one.
import assert from "node:assert/strict";
import { PLAN } from "./lite-plan.ts";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { addMilestones, beforeTasks, bundleLint, inSection, inStrategy, inTask, r2, ROWS as FOUR, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

const ROWS: { cells: string[]; build: (text: string) => string }[] = [
  { cells: ["in Strategy, a table with the columns Milestone, Goal, Exit criterion (checkable) and Tasks, its first cell \"1 — Dogfood base\""], build: inStrategy("| Milestone | Goal | Exit criterion (checkable) | Tasks |\n|---|---|---|---|\n| 1 — Dogfood base | One order is exported | The scenario passes | the first two |") },
  { cells: ["a \"Try it\" line in the task section \"C001-T-002\""], build: inTask(2, { last: ["- **Try it:** run `node cli.mjs export`; `orders.csv` opens"] }) },
  { cells: ["in Strategy, the four rows R1 to R4 with their header inside a fenced code block"], build: inStrategy(`\`\`\`markdown\n${tableLines(FOUR).join("\n")}\n\`\`\``) },
  { cells: ["in Strategy, the sentence \"Demo: run node cli.mjs export after C001-T-002\""], build: inStrategy("Demo: run node cli.mjs export after C001-T-002") },
  { cells: ["in Strategy, the four rows R1 to R4 with their header inside an HTML comment"], build: inStrategy(`<!--\n${tableLines(FOUR).join("\n")}\n-->`) },
  { cells: ["in the section Risks, a table with the columns of the checkpoint table and the row R2"], build: inSection("Risks", tableLines([r2()]).join("\n")) },
  { cells: ["between \"## Tasks\" and the first task section, a table with the columns of the checkpoint table and the row R2"], build: beforeTasks(tableLines([r2()]).join("\n")) },
];

outline("C007-TS-313", ROWS, ({ cells, build }) => {
  withPlan(upgradePlan({ form: "none", edit: build }), (ws) => {
    assert.ok(cells[0] !== "" && !ws.read(PLAN).includes("### Checkpoints"));
    upgrade(ws);
    addMilestones(ws, "C001-T-002");
    const found = bundleLint(ws).filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(found.map((f) => f.message), ["C001-M-01 has no complete demo block and no complete demo exception: no row of the demo table names it"]);
  });
});
