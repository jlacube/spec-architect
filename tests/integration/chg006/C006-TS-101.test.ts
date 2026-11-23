// C006-TC-001 — verifies C006-TS-101 (C006-AC-101.1, C006-REQ-101): a lite archive task whose value reads as
// true does not block the archive.
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { archiveCase } from "../chg005/archive-cases.ts";
import { MARKED, rewriteSection } from "./plan-lines.ts";

for (const [form, lines] of MARKED) {
  test(`C006-TS-101 — ${form}: ${JSON.stringify(lines)} does not block the archive`, () => {
    const c = archiveCase([{ status: "done" }, { status: "done" }, { status: "todo", title: "Archive CHG-004 into living specs" }], { lite: true });
    try {
      rewriteSection(join(c.root, ".sdd", "004-x"), "C004-T-003", lines, "status");
      const r = c.archive();
      assert.equal(r.code, 0, r.stderr);
      assert.ok(c.archivedExists());
      assert.ok(!c.activeExists());
      assert.equal(c.status("C004-T-003", true), "todo");
    } finally {
      c.cleanup();
    }
  });
}
