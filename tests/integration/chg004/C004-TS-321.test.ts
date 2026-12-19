// C004-TC-116 (C004-TS-321, C004-AC-311.1, C004-REQ-311): gate-protocol states that the gate of a revision or a correction presents, for
// every phase it re-approves, the IDs added, modified and removed since that phase's last approval, each with its linked IDs, as
// `sdd changes` lists them; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { IMPACT, places } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-321 — ${pkg}: the impact list of every re-approved phase`, () => {
    assert.ok(holdsRule(places(pkg).gate, IMPACT), `lacks: ${IMPACT}`);
  });
