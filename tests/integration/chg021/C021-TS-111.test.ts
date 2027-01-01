// C021-TC-011 — verifies C021-TS-111 (C021-AC-102.1, C021-REQ-102): a Stop during a correction closes the window of the corrected phase,
// not the suspended one. Correction fixture of C021-AC-101.1 (`correction-fixture.ts`); one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { correctionFixture } from "./correction-fixture.ts";

const ROWS = [
  { args: ["gate", "record", "001", "20-plan", "--decision", "stop", "--note"], line: "recorded: CHG-001 10-spec stop" },
  { args: ["gate", "record", "001", "10-spec", "--decision", "stop", "--note"], line: "recorded: CHG-001 10-spec stop" },
  { args: ["change", "stop", "001", "--reason"], line: "stopped: CHG-001" },
] as const;

for (const row of ROWS) {
  test(`C021-TS-111: sdd ${row.args.join(" ")} "out of budget" during a correction closes the 10-spec window only`, () => {
    const f = correctionFixture();
    try {
      const before = f.record()!;
      const rows = f.gateLog().length;
      const r = f.sdd(...row.args, "out of budget");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.ok(r.stdout.split("\n").includes(row.line), r.stdout);
      const log = f.gateLog();
      assert.equal(log.length, rows + 1, "the Gate log gains exactly one row");
      assert.equal(log.at(-1)![1], "G2 (spec)");
      assert.equal(log.at(-1)![2], "**Stop**");
      assert.ok(log.at(-1)![3]!.includes("out of budget"));
      const after = f.record()!;
      assert.ok(after.subarray(0, before.length).equals(before), "earlier lines byte for byte as before: no entry closes the 20-plan window");
      const added = f.entries().slice(before.toString("utf8").split("\n").filter(Boolean).length);
      assert.equal(added.length, 1, "exactly one entry is added");
      assert.equal(added[0]!.event, "stop");
      assert.equal(added[0]!.phase, "10-spec");
      assert.equal(added[0]!.kind, "correction");
      assert.equal(added[0]!.totals?.total, 300_000);
    } finally {
      f.cleanup();
    }
  });
}
