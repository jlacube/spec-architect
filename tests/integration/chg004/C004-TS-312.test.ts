// C004-TC-105 (C004-TS-312, C004-AC-309.1, C004-REQ-309): gate-protocol states that after P-01 approves the gate of a correction the
// conductor approves, in phase order, every phase in revision or stale and the phase whose gate was open, with P-01's answer as
// `--note`, and that no phase is approved before that answer; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { APPROVE_ORDER, NONE_BEFORE, places } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-312 — ${pkg}: re-approval in phase order with P-01's words`, () => {
    const { gate } = places(pkg);
    for (const rule of [APPROVE_ORDER, NONE_BEFORE]) assert.ok(holdsRule(gate, rule), `lacks: ${rule}`);
  });
