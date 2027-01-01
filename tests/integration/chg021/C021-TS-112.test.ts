// C021-TC-012 — verifies C021-TS-112 (C021-AC-102.1, C021-REQ-102): with usage reading off, the Gate log row takes the current phase and
// the usage record stays as it is. Timed fixture "plan" (`correction-fixture.ts`) with usage reading off; one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { timedFixture } from "./correction-fixture.ts";

for (const record of ["none", 3] as const) {
  test(`C021-TS-112: usage reading off, ${record === "none" ? 'no file ".sdd/usage.jsonl"' : 'a ".sdd/usage.jsonl" of 3 lines'}: the row takes 20-plan`, () => {
    const f = timedFixture({ state: "plan", reading: false, record });
    try {
      const before = f.record();
      if (record === 3) assert.equal(before!.toString("utf8").split("\n").filter(Boolean).length, 3);
      const rows = f.gateLog().length;
      const r = f.sdd("gate", "record", "001", "10-spec", "--decision", "stop", "--note", "out of budget");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.ok(r.stdout.split("\n").includes("recorded: CHG-001 20-plan stop"), r.stdout);
      const log = f.gateLog();
      assert.equal(log.length, rows + 1);
      assert.equal(log.at(-1)![1], "G3 (plan)");
      assert.equal(log.at(-1)![2], "**Stop**");
      if (record === "none") assert.equal(f.record(), null, "the workspace holds no file .sdd/usage.jsonl");
      else assert.ok(f.record()!.equals(before!), ".sdd/usage.jsonl is byte for byte as before");
    } finally {
      f.cleanup();
    }
  });
}
