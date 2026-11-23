// C006-TC-010 — verifies C006-TS-110 (C006-AC-104.1, C006-REQ-104): a line of a task section is compared with the
// four report-field texts byte for byte.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedHash } from "../chg005/lite-fixture.ts";
import { insertBeforeMapping, mappingCase, planHash } from "./plan-approval.ts";

const ROWS: [line: string, same: boolean, form: string][] = [
  ["* **Status:** done", false, "asterisk bullet"],
  ["- Status: done", false, "no bold"],
  ["  - **Status:** done", false, "indented bullet"],
  ["- **status:** done", false, "lower-case field name"],
  ["- **Status**: done", false, "colon after the bold"],
  ["-  **Commit:** a1b2c3d", false, "two spaces after the dash"],
  ["- **Status:** done", true, "exact form (control)"],
  ["- **Status:**done", true, "exact form, no space after the text"],
  ["- **Completed at:** 2026-11-23", true, "exact form (control)"],
];

for (const [line, same, form] of ROWS) {
  test(`C006-TS-110 — ${form}: ${JSON.stringify(line)} gives a hash ${same ? "equal to" : "different from"} the approved one`, () => {
    const c = mappingCase();
    try {
      assert.equal(planHash(c.root), approvedHash(c.dir, "20-plan"), "approved before the insertion");
      insertBeforeMapping(c, line);
      if (same) assert.equal(planHash(c.root), approvedHash(c.dir, "20-plan"));
      else assert.notEqual(planHash(c.root), approvedHash(c.dir, "20-plan"));
    } finally {
      c.cleanup();
    }
  });
}
