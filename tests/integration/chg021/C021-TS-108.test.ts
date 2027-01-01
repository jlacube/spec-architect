// C021-TC-008 — verifies C021-TS-108 (C021-AC-101.1, C021-REQ-101; C021-NG-06): `sdd usage` still shows the active window only. The
// correction fixture: one `open window` line, for 10-spec and the kind correction since 11:30 with total 300,000; none for 20-plan; no
// file of the workspace changes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { correctionFixture, diff, NO_CHANGE } from "./correction-fixture.ts";

test("C021-TS-108: sdd usage 001 shows the active 10-spec window only and writes no file", () => {
  const f = correctionFixture();
  try {
    const before = f.snapshot();
    const r = f.sdd("usage", "001");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const open = r.stdout.split("\n").filter((l) => l.startsWith("open window"));
    assert.equal(open.length, 1, r.stdout);
    assert.ok(open[0]!.startsWith("open window 10-spec (correction) since 2026-12-01 11:30: total 300,000 · "), open[0]);
    assert.ok(!open.some((l) => l.includes("20-plan")));
    assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE, "no file of the workspace is added, changed or removed");
  } finally {
    f.cleanup();
  }
});
