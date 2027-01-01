// C021-TC-021 / C021-TC-057 — verifies C021-TS-121 (C021-AC-104.1, C021-REQ-104): a revise of a stopped or archived change and a Stop of
// an archived one are refused with ERR-CLI-014 and write no file. One case per Examples row; usage reading on, a record of 3 lines. The
// interrupted archive is made by setting the status `archived` by hand, the folder still directly under `.sdd/`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { diff, NO_CHANGE, type TimedFixture, timedFixture } from "./correction-fixture.ts";

type State = "stopped, 20-plan in review" | "stopped during a correction" | "interrupted archive";

/** Change 001 in the state of the row. */
function stateFixture(state: State): TimedFixture {
  const f = timedFixture({ state: state === "stopped during a correction" ? "correction" : "plan", record: 3 });
  if (state === "interrupted archive") f.setField("status", "archived");
  else {
    f.setField("status", "stopped");
    f.setField("stopped", '{ reason: "earlier stop", date: 2026-12-01 }');
  }
  return f;
}

const ROWS: readonly { state: State; status: string; args: string[] }[] = [
  { state: "stopped, 20-plan in review", status: "stopped", args: ["change", "revise", "001", "10-spec", "--kind", "correction", "--reason"] },
  { state: "stopped, 20-plan in review", status: "stopped", args: ["gate", "record", "001", "10-spec", "--decision", "revise", "--note"] },
  { state: "stopped during a correction", status: "stopped", args: ["change", "revise", "001", "10-spec", "--kind", "revision", "--reason"] },
  { state: "interrupted archive", status: "archived", args: ["change", "revise", "001", "10-spec", "--kind", "correction", "--reason"] },
  { state: "interrupted archive", status: "archived", args: ["gate", "record", "001", "10-spec", "--decision", "revise", "--note"] },
  { state: "interrupted archive", status: "archived", args: ["gate", "record", "001", "20-plan", "--decision", "stop", "--note"] },
  { state: "interrupted archive", status: "archived", args: ["change", "stop", "001", "--reason"] },
];

for (const [i, row] of ROWS.entries()) {
  test(`C021-TS-121 row ${i + 1}: sdd ${row.args.join(" ")} "cap is 1.50 USD" is refused for a change ${row.state}`, () => {
    const f = stateFixture(row.state);
    try {
      const before = f.snapshot();
      const r = f.sdd(...row.args, "cap is 1.50 USD");
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.match(r.stderr, /^ERR-CLI-014: /, r.stderr);
      assert.ok(r.stderr.includes("`001`") && r.stderr.includes(`\`${row.status}\``), `names change 001 and the status ${row.status}: ${r.stderr}`);
      assert.deepEqual(diff(before, f.snapshot()), NO_CHANGE, "no file of the workspace is added, changed or removed");
    } finally {
      f.cleanup();
    }
  });
}
