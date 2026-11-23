// C006-TC-005 — verifies C006-TS-105 (C006-AC-102.1, C006-REQ-102): a full archive task marked by the YAML 1.2
// boolean true does not block the archive (the scenario's change 003 is change 004 here, see archive-cases.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { archiveCase } from "../chg005/archive-cases.ts";

for (const [value, form] of [["true", "boolean true"], ["True", "boolean true, capitalised"], ["TRUE", "boolean true, upper case"]] as const) {
  test(`C006-TS-105 — archive_task: ${value} (${form}) does not block the archive`, () => {
    const c = archiveCase([{ status: "done" }, { status: "done" }, { status: "todo", marked: true, markerValue: value, title: "Archive CHG-004 into living specs" }]);
    try {
      const r = c.archive();
      assert.equal(r.code, 0, r.stderr);
      assert.ok(c.archivedExists());
      assert.ok(!c.activeExists());
    } finally {
      c.cleanup();
    }
  });
}
