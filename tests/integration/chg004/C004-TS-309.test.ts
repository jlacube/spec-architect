// C004-TC-101 (C004-TS-309, C004-AC-306.1, C004-REQ-306): no step of the correction path dispatches `sdd-critic`, and the path states that
// the critic is not dispatched while a correction is open; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { NO_CRITIC, numberedSteps, places } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-309 — ${pkg}: the correction path dispatches no critic`, () => {
    const { path } = places(pkg);
    const steps = numberedSteps(path);
    assert.ok(steps.length >= 4, `the correction path has ${steps.length} numbered steps`);
    assert.deepEqual(steps.filter((s) => /sdd-critic/.test(s)), [], "a step names sdd-critic");
    assert.ok(holdsRule(path, NO_CRITIC), `lacks: ${NO_CRITIC}`);
  });
