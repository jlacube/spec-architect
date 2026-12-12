// C004-TC for C004-TS-319 (C004-AC-310.1, C004-REQ-310): a reason with a pipe and a line break stays in its Gate log cell.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedFixture, gateLog, mustRun } from "./change-fixture.ts";

test("C004-TS-319 — reason with a pipe and a line break", () => {
  const f = approvedFixture();
  try {
    mustRun(f, "change", "revise", "001", "10-spec", "--kind", "revision", "--reason", "a | b\nc");
    const rows = gateLog(f);
    const header = f.read("change.md").split("\n").find((l) => l.startsWith("| Date |"))!;
    assert.equal(rows.at(-1)![3], '"a \\| b c"');
    assert.equal(rows.at(-1)!.length, header.slice(1, -1).split("|").length);
  } finally {
    f.cleanup();
  }
});
