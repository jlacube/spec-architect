// C004-TC-104 (C004-TS-311, C004-AC-308.1, C004-REQ-308): gate-protocol states that the gate of a correction is one gate with the old and
// new value and, per phase in revision or stale, the modified IDs of `sdd changes` since its last approval, and that the phase whose gate
// was open at the order is shown at that same gate; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { ONE_GATE, OPEN_GATE, places } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-311 — ${pkg}: the whole diff at one gate`, () => {
    const { gate } = places(pkg);
    for (const rule of [ONE_GATE, OPEN_GATE]) assert.ok(holdsRule(gate, rule), `lacks: ${rule}`);
  });
