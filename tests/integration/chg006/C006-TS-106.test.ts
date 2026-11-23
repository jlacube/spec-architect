// C006-TC-006 — verifies C006-TS-106 (C006-AC-102.1, C006-REQ-102): a full archive task with another value
// blocks the archive (the scenario's change 003 is change 004 here, see archive-cases.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { archiveCase } from "../chg005/archive-cases.ts";

const ROWS = [
  ["false", "boolean false"],
  ['"true"', "string"],
  ["'true'", "string"],
  ["yes", "string"],
  ["tRUE", "string"],
  ["1", "integer"],
  ["", "null"],
] as const;

for (const [value, form] of ROWS) {
  test(`C006-TS-106 — archive_task: ${value} (${form}) blocks the archive`, () => {
    const c = archiveCase([{ status: "done" }, { status: "done" }, { status: "todo", marked: true, markerValue: value, title: "Archive CHG-004 into living specs" }]);
    try {
      const r = c.archive();
      assert.equal(r.code, 2);
      assert.match(r.stderr, /^ERR-CLI-009/);
      assert.match(r.stderr, /C004-T-003/);
      assert.ok(c.activeExists());
      assert.ok(!c.archivedExists());
    } finally {
      c.cleanup();
    }
  });
}
