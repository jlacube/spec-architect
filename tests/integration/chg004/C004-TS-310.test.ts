// C004-TC-103 (C004-TS-310, C004-AC-307.1, C004-REQ-307): before the gate of a correction, P-01 is shown every place where the old value
// still stands or told that none is left, the questions logs and critic reports are listed as kept, and the conductor runs
// `sdd check <NNN>` first; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { CHECK_FIRST, KEPT_LISTED, places, REMAINING } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-310 — ${pkg}: the remaining places and sdd check before the gate`, () => {
    const { path } = places(pkg);
    for (const rule of [REMAINING, KEPT_LISTED, CHECK_FIRST]) assert.ok(holdsRule(path, rule), `lacks: ${rule}`);
  });
