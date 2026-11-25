// C007-TC-067 — verifies C007-TS-312 (C007-AC-302.1, C007-REQ-302): a lite plan scaffolded before CHG-007.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PLAN } from "./lite-plan.ts";
import { pluginText } from "./text-rule.ts";
import { withPlan } from "./full-plan.ts";
import { filesWithDemoTable, STRATEGY, STRATEGY_LINE, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-312 — lite plan scaffolded before CHG-007", () => {
  withPlan(upgradePlan({ form: "none" }), (ws) => {
    const plan = ws.read(PLAN);
    assert.deepEqual(plan.split("\n").filter((l) => l.startsWith("## ")), ["## Strategy", "## Tasks", "## Test mapping", "## Risks"]);
    assert.ok(!plan.includes("Checkpoints") && !plan.includes("| After |"));
    upgrade(ws);
    const template = pluginText("templates/full/20-plan/10-strategy.md").split("{{P}}").join("C001").split("{{CHANGE}}").join("CHG-001").split("\n");
    const end = template.indexOf("---", 1);
    const title = template.find((l) => l.startsWith("# "))!;
    const expected = [...template.slice(0, end + 1), title, STRATEGY_LINE];
    assert.deepEqual(ws.read(STRATEGY).split("\n").filter((l) => l.trim() !== ""), expected);
    assert.deepEqual(filesWithDemoTable(ws), []);
  });
});
