// C004-TC-100 (C004-TS-308, C004-AC-305.1, C004-REQ-305): the correction path states one author for every place of the old value, the
// questions logs and critic reports kept, and the conductor as the author when only ideation artifacts state it; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { holdsRule, PACKAGES } from "./conductor-texts.ts";
import { CONDUCTOR_AUTHOR, ONE_AUTHOR, places, RECORDS_KEPT } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-308 — ${pkg}: one author, every place, records kept`, () => {
    const { path } = places(pkg);
    assert.ok(path, "gate-protocol has no section 7. Correction path");
    for (const rule of [ONE_AUTHOR, RECORDS_KEPT, CONDUCTOR_AUTHOR]) assert.ok(holdsRule(path, rule), `lacks: ${rule}`);
  });
