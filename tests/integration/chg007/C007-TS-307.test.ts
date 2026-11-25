// C007-TC-062 — verifies C007-TS-307 (C007-AC-301.1, C007-REQ-301): strategy text, demo run entries and Try it lines beside the table.
import { test } from "node:test";
import assert from "node:assert/strict";
import { contractFences } from "./text-rule.ts";
import { withPlan } from "./full-plan.ts";
import { changeFiles, inTask, runs, STRATEGY, STRATEGY_LINE, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-307 — strategy text, demo run entries and Try it lines beside the table", () => {
  const own = (text: string): string => text.replace("docs/demos/004-csv-export/C004-T-002/", "docs/demos/001-export-to-csv/C001-T-002/");
  const step = own(contractFences("§5.1")[0]!);
  const entry = own(contractFences("§5.2")[0]!);
  const tryIt = "- **Try it:** run `node cli.mjs export`; `orders.csv` opens";
  for (const t of [step, entry]) assert.ok(t.includes("`docs/demos/001-export-to-csv/C001-T-002/`"), t);
  assert.ok(step.includes("`20-plan/10-strategy.md`") && step.includes("`20-plan/plan.md`"));
  withPlan(upgradePlan({ edit: inTask(2, { verification: [step], doneWhen: [entry], last: [tryIt] }) }), (ws) => {
    upgrade(ws);
    const task = changeFiles(ws).filter((p) => p.startsWith("20-plan/50-tasks/T-002-"));
    assert.equal(task.length, 1);
    const lines = ws.read(task[0]!).split("\n");
    for (const l of [`  ${step}`, `  ${entry}`, tryIt]) assert.ok(lines.includes(l), lines.join("\n"));
    assert.ok(ws.read(STRATEGY).split("\n").includes(STRATEGY_LINE));
    assert.equal(runs(ws.read(STRATEGY), tableLines()), 1);
    const index = changeFiles(ws).includes("20-plan/00-index.md") ? ws.read("20-plan/00-index.md") : "";
    for (const l of tableLines()) assert.ok(!index.includes(l), index);
  });
});
