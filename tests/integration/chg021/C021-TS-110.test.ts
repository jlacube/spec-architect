// C021-TC-010 / C021-TC-056 — verifies C021-TS-110 (C021-AC-102.1, C021-REQ-102): a Stop by `gate record` is recorded under the current
// phase of the change, whichever phase the command names. One case per Examples row; timed fixture "plan" or "spec"
// (`correction-fixture.ts`), usage reading on, requests with total 1,200,000 in the open window of the current phase.
import { test } from "node:test";
import assert from "node:assert/strict";
import { timedFixture } from "./correction-fixture.ts";

const ROWS = [
  { named: "10-spec", current: "20-plan", gate: "G3 (plan)" },
  { named: "00-ideation", current: "20-plan", gate: "G3 (plan)" },
  { named: "20-plan", current: "10-spec", gate: "G2 (spec)" },
  { named: "20-plan", current: "20-plan", gate: "G3 (plan)" },
] as const;

for (const [i, row] of ROWS.entries()) {
  test(`C021-TS-110 row ${i + 1}: gate record names ${row.named} while the current phase is ${row.current}: recorded under ${row.current}`, () => {
    const f = timedFixture({ state: row.current === "10-spec" ? "spec" : "plan" });
    try {
      const before = f.record()!;
      const rows = f.gateLog().length;
      const r = f.sdd("gate", "record", "001", row.named, "--decision", "stop", "--note", "out of budget");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.ok(r.stdout.split("\n").includes(`recorded: CHG-001 ${row.current} stop`), r.stdout);
      const text = f.read("change.md");
      assert.match(text, /^status: stopped$/m);
      assert.match(text, /^stopped: \{ reason: "out of budget", date: 2026-12-01 \}$/m);
      const log = f.gateLog();
      assert.equal(log.length, rows + 1, "the Gate log gains exactly one row");
      const last = log.at(-1)!;
      assert.equal(last[1], row.gate);
      assert.equal(last[2], "**Stop**");
      assert.ok(last[3]!.includes("out of budget"), last.join(" | "));
      const after = f.record()!;
      assert.ok(after.subarray(0, before.length).equals(before), "the earlier lines of .sdd/usage.jsonl are byte for byte as before");
      const added = f.entries().slice(before.toString("utf8").split("\n").filter(Boolean).length);
      assert.equal(added.length, 1, "exactly one entry is added");
      const e = added[0]!;
      assert.equal(e.event, "stop");
      assert.equal(e.phase, row.current);
      assert.equal(e.kind, "first pass");
      assert.equal(e.totals?.total, 1_200_000);
    } finally {
      f.cleanup();
    }
  });
}
