// C004-TC for C004-TS-143 (C004-AC-118.1, C004-REQ-118): no quality line without baseline entries of the profile.
import { test } from "node:test";
import assert from "node:assert/strict";
import { baselineChange, naming, targetWorkspace, TS139, ts141 } from "./target-fixture.ts";

test("C004-TS-143 — no quality line without baseline entries of the profile", () => {
  const given = ts141(["D-001"], [["G2 (spec)", "D-001"]]);
  const ws = targetWorkspace({
    ...given,
    changes: { ...given.changes, "007": { profile: "full" } },
    entries: [...baselineChange("CHG-007", { total: 20_000_000, working_time: 36_000, sdd_calls: 560 }), ...TS139.entries.filter((e) => e.change === "CHG-009")],
  });
  try {
    const r = ws.show("009", "20-plan");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.deepEqual(naming(r.stdout, "C004-NFR-301"), []);
  } finally {
    ws.cleanup();
  }
});
