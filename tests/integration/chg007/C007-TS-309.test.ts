// C007-TC-064 — verifies C007-TS-309 (C007-AC-301.1, C007-REQ-301): the table is carried under a template override of the strategy.
import { test } from "node:test";
import assert from "node:assert/strict";
import { overrideLines } from "../chg006/upgrade-fixture.ts";
import { withPlan } from "./full-plan.ts";
import { runs, STRATEGY, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-309 — table carried under a template override of the strategy", () => {
  withPlan(upgradePlan(), (ws) => {
    overrideLines({ root: ws.root, dir: ws.dir, cleanup: ws.cleanup }, STRATEGY, ["---", "house_style: csv", "status: draft", "---", "# House strategy", "House body text."]);
    upgrade(ws);
    const lines = ws.read(STRATEGY).split("\n");
    const end = lines.indexOf("---", 1);
    const style = lines.indexOf("house_style: csv");
    const title = lines.indexOf("# House strategy");
    assert.ok(style > 0 && style < end && title > end && lines.indexOf(tableLines()[0]!) > title, lines.join("\n"));
    assert.equal(runs(ws.read(STRATEGY), tableLines()), 1);
    assert.ok(!lines.includes("House body text."));
  });
});
