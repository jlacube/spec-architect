// C007-TC-065 — verifies C007-TS-310 (C007-AC-301.1, C007-REQ-301): a refused upgrade leaves the table in the lite plan.
import { test } from "node:test";
import assert from "node:assert/strict";
import { overrideCopy, titleLine } from "../chg006/upgrade-fixture.ts";
import { runBundled } from "../cli/helpers.ts";
import { PLAN } from "./lite-plan.ts";
import { withPlan } from "./full-plan.ts";
import { exists, runs, STRATEGY, tableLines, upgradePlan } from "./upgrade-plan.ts";

test("C007-TS-310 — refused upgrade leaves the table in the lite plan", () => {
  withPlan(upgradePlan(), (ws) => {
    overrideCopy({ root: ws.root, dir: ws.dir, cleanup: ws.cleanup }, STRATEGY, titleLine("# House strategy for C001-REQ-999"));
    const before = ws.read(PLAN);
    assert.equal(runs(before, tableLines()), 1);
    const r = runBundled(["change", "profile", "001", "full"], { cwd: ws.root });
    assert.equal(r.code, 3, r.stdout + r.stderr);
    assert.ok(r.stderr.startsWith("ERR-CLI-016") && r.stderr.includes("C001-REQ-999"), r.stderr);
    assert.equal(ws.read(PLAN), before);
    assert.match(ws.read("change.md"), /^profile: "?lite"?$/m);
    assert.equal(exists(ws, STRATEGY), false);
  });
});
