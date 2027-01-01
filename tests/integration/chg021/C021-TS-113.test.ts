// C021-TC-013 — verifies C021-TS-113 (C021-AC-102.1, C021-REQ-102): without a transcript folder the Stop stands, under the current phase,
// with null figures and WARN-CLI-002. Timed fixture "plan" without transcripts (`correction-fixture.ts`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { timedFixture } from "./correction-fixture.ts";

test("C021-TS-113: no transcript folder: the Stop is recorded under 20-plan with null figures and WARN-CLI-002", () => {
  const f = timedFixture({ state: "plan", transcripts: false });
  try {
    const before = f.entries().length;
    const rows = f.gateLog().length;
    const r = f.sdd("gate", "record", "001", "10-spec", "--decision", "stop", "--note", "out of budget");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    const out = r.stdout + r.stderr;
    assert.match(out, /WARN-CLI-002/);
    assert.ok(out.includes(f.transcripts), `the warning names the transcript folder ${f.transcripts}: ${out}`);
    assert.match(f.read("change.md"), /^status: stopped$/m);
    const log = f.gateLog();
    assert.equal(log.length, rows + 1);
    assert.equal(log.at(-1)![1], "G3 (plan)");
    assert.equal(log.at(-1)![2], "**Stop**");
    const added = f.entries().slice(before);
    assert.equal(added.length, 1);
    assert.equal(added[0]!.event, "stop");
    assert.equal(added[0]!.phase, "20-plan");
    assert.equal(added[0]!.totals, null, "null totals");
  } finally {
    f.cleanup();
  }
});
