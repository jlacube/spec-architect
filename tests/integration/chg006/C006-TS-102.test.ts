// C006-TC-002 — verifies C006-TS-102 (C006-AC-101.1, C006-REQ-101): a lite archive task whose value does not
// read as true blocks the archive.
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { archiveCase } from "../chg005/archive-cases.ts";
import { rewriteSection, UNMARKED } from "./plan-lines.ts";

for (const [form, lines] of UNMARKED) {
  test(`C006-TS-102 — ${form}: ${JSON.stringify(lines)} blocks the archive`, () => {
    const c = archiveCase([{ status: "done" }, { status: "done" }, { status: "todo", title: "Archive CHG-004 into living specs" }], { lite: true });
    try {
      rewriteSection(join(c.root, ".sdd", "004-x"), "C004-T-003", lines, "status");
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
