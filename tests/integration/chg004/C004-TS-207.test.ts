// C004-TC-075 (C004-TS-207, C004-AC-205.1, C004-REQ-205): gate-protocol states, above its wiring section, that the gate presentation lists
// each critic finding of the phase still open with its ID and severity; in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { aboveWiring, conductorTexts, holdsRule, OPEN_FINDINGS, PACKAGES } from "./conductor-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-207 — ${pkg}: gate-protocol lists the open findings with ID and severity at every gate`, () => {
    assert.ok(holdsRule(aboveWiring(conductorTexts(pkg)["gate-protocol"]), OPEN_FINDINGS), `gate-protocol lacks: ${OPEN_FINDINGS}`);
  });
