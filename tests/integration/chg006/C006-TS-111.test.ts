// C006-TC-011 — verifies C006-TS-111 (C006-AC-104.1, C006-REQ-104): a report field in another form makes the
// approved lite plan stale.
import { test } from "node:test";
import assert from "node:assert/strict";
import { runBundled } from "../cli/helpers.ts";
import { phaseStatus } from "../chg005/lite-fixture.ts";
import { insertBeforeMapping, mappingCase } from "./plan-approval.ts";

test("C006-TS-111 — an asterisk-bullet Status line before ## Test mapping makes 20-plan stale", () => {
  const c = mappingCase();
  try {
    insertBeforeMapping(c, "* **Status:** done");
    const s = runBundled(["stale", "check", "004"], { cwd: c.root });
    assert.match(s.stdout, /20-plan: stale \(hash changed\)/);
    assert.equal(phaseStatus(c.dir, "20-plan"), "stale");
  } finally {
    c.cleanup();
  }
});
