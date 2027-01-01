// C021-TC-045 — verifies C021-TS-306 (C021-AC-302.1, C021-REQ-302; C021-ADR-001): the pack writer itself refuses a label that
// leads out of `packs/`. `writePack()` is called in process for change 004 with the label "../x"; no command line reaches this check
// (C021 architecture §6.1). The contained fixture gives the folder and checks the label by the containment rule before the call.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { CliError } from "../../../src/cli/errors.ts";
import { writePack } from "../../../src/gate/pack.ts";
import { containedFixture, diff } from "../../integration/chg021/contained-fixture.ts";

test("C021-TS-306: writePack() refuses the label ../x with ERR-CLI-016 naming it; no packs folder, no file written", () => {
  const f = containedFixture();
  try {
    const before = f.snapshot();
    let thrown: unknown = null;
    f.withLabel("../x", () => {
      try {
        writePack(f.change004, "10-spec", "HEAD", [], "../x");
      } catch (e) {
        thrown = e;
      }
    });
    assert.ok(thrown instanceof CliError, `ERR-CLI-016 expected, got ${String(thrown)}`);
    assert.equal(thrown.code, "ERR-CLI-016");
    assert.equal(thrown.message, "Internal error: `pack label ../x does not match [a-z0-9-]{1,40}`");
    assert.ok(!existsSync(f.packs), ".sdd/004-demo/packs/ does not exist");
    assert.deepEqual(diff(before, f.snapshot()), { added: [], removed: [], changed: [] }, "no file is written");
  } finally {
    f.cleanup();
  }
});
