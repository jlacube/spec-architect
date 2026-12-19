// C004-TC-102 (C004-TS-333, C004-AC-306.1, C004-REQ-302, C004-REQ-306): the correction path and the full revision path state that a correction that
// fails the criteria is switched by `sdd change revise <NNN> <phase> --kind revision`, which ends it, and that the full revision path then
// dispatches `sdd-critic` for its re-review; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { places, SWITCH } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-333 — ${pkg}: the switch ends the correction and the critic re-reviews`, () => {
    assert.ok(holdsRule(places(pkg).path, SWITCH), `lacks: ${SWITCH}`);
  });
