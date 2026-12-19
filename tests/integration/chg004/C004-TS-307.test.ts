// C004-TC-099 (C004-TS-307, C004-AC-304.1, C004-REQ-304): "/architect:revise" and gate-protocol state that a correction runs
// `sdd change revise <NNN> <phase> --kind correction` on the earliest phase in which the old value stands; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { EARLIEST, places } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-307 — ${pkg}: a correction revises the earliest phase that states the old value`, () => {
    assert.ok(holdsRule(places(pkg).both, EARLIEST), `lacks: ${EARLIEST}`);
  });
