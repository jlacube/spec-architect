// C007-TC-040 — verifies C007-TS-161 (C007-AC-123.1, C007-REQ-123): an open lite plan without the file plan.md.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { withPlan } from "./full-plan.ts";
import { litePlan } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["draft"] },
  { cells: ["stale"] },
];

outline("C007-TS-161", ROWS, ({ cells }) => {
  withPlan(litePlan({ plan: null, planStatus: cells[0]! }), (ws) => {
    assert.deepEqual(readdirSync(join(ws.dir, "20-plan")), ["handoff.md"]);
    assert.ok(ws.read("change.md").includes(`20-plan: { status: ${cells[0]} }`));
    assert.deepEqual(ws.demoFindings(), []);
  });
});
