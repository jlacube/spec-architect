// C007-TC-036 — verifies C007-TS-156 (C007-AC-122.1, C007-REQ-122): the lint performs no step of a demo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { demo, demos, fullPlan, STRATEGY, withPlan } from "./full-plan.ts";

const STEPS = "`node -e \"require('fs').writeFileSync('ran.txt','')\"`";

test("C007-TS-156 — lint performs no step of a demo", () => {
  withPlan(fullPlan({ rest: demos(demo({ Steps: STEPS })) }), (ws) => {
    assert.ok(ws.read(STRATEGY).includes(STEPS));
    assert.deepEqual(ws.demoFindings(), []);
    assert.equal(readdirSync(ws.root, { recursive: true, encoding: "utf8" }).some((p) => p.endsWith("ran.txt")), false);
    assert.equal(existsSync("ran.txt"), false);
  });
});
