// C021-TC-002 — verifies C021-TS-102 (C021-AC-101.1, C021-REQ-101): the Target lines of 20-plan count the suspended window. The workspace
// of `targetFixture()`: entries of change 001 summing to 15,000,000 / 22,800 s / 230 calls, CHG-007 as the baseline, and the suspended
// window with 1,200,000 tokens, 2 h 10 min and 10 sdd calls of a specialist.
import { test } from "node:test";
import assert from "node:assert/strict";
import { targetFixture } from "./correction-fixture.ts";

const line = (out: string, nfr: string) => {
  const found = out.split("\n").filter((l) => l.includes(`(${nfr})`));
  assert.equal(found.length, 1, `one line of ${nfr}:\n${out}`);
  return found[0]!;
};

test("C021-TS-102: gate show 001 20-plan: the three Target lines include the suspended window", () => {
  const f = targetFixture();
  try {
    const r = f.sdd("gate", "show", "001", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const total = line(r.stdout, "C004-NFR-101");
    assert.match(total, /: 16,200,000 · threshold 16,000,000 /, total);
    assert.ok(total.endsWith("above"), total);
    const time = line(r.stdout, "C004-NFR-102");
    assert.match(time, /: 8 h 30 min · threshold 9 h 00 min /, time);
    assert.ok(time.endsWith("within"), time);
    const calls = line(r.stdout, "C004-NFR-103");
    assert.match(calls, /: 240 · threshold 280 /, calls);
    assert.ok(calls.endsWith("within"), calls);
    for (const l of [total, time, calls]) assert.ok(!l.includes("open window not measured"), l);
  } finally {
    f.cleanup();
  }
});
