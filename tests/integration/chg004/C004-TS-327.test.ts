// C004-TC for C004-TS-327 (C004-AC-313.1, C004-REQ-313): no measured figures with usage reading off.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gateWorkspace } from "./fixtures.ts";

for (const reading of ["no", null]) {
  test(`C004-TS-327 — no measured figures with usage reading ${reading === null ? "absent" : reading}`, () => {
    const ws = gateWorkspace({ usage: reading });
    try {
      const r = ws.sdd("gate", "show", "001", "10-spec");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.ok(!/^(Measured|Range) /m.test(r.stdout), r.stdout);
      assert.ok(!r.stdout.includes("1,200,000") && !r.stdout.includes("9,000,000"), r.stdout);
    } finally {
      ws.cleanup();
    }
  });
}
