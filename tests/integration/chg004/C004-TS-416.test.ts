// C004-TC for C004-TS-416 (C004-AC-405.1, C004-REQ-405): the pack of a revision holds a linked task of the next phase.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, mustRun, pack, reword } from "./change-fixture.ts";

test("C004-TS-416 — pack of a revision holds a linked task", () => {
  const f = approvedFixture();
  try {
    mustRun(f, "change", "revise", "001", "10-spec", "--reason", "reword the retention");
    reword(f, "C001-REQ-101");
    const p = pack(f, "approval");
    const task = p.entries(3).get("C001-T-001");
    assert.ok(task, [...p.entries(3).keys()].join(", "));
    assert.equal(task.head, "`C001-T-001` — `20-plan/50-tasks/T-001-retention.md:1` — linked to `C001-REQ-101`");
    assert.match(task.text!, /^\n*# C001-T-001 — Task 001\n[\s\S]*Keep the export file 30 days\./);
    assert.ok(!p.text.includes("`C001-T-002`"), "C001-T-002 is in the pack");
    assert.ok(!p.text.includes("Name the export file."), "the text of C001-T-002 is in the pack");
  } finally {
    f.cleanup();
  }
});
