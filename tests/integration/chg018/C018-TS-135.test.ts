// C018-TC-035 (C018-TS-135, C018-AC-108.1, C018-REQ-108): the value of `capability` is listed with the other unmet preconditions.
import { test } from "node:test";
import assert from "node:assert/strict";
import { checksum } from "../cap09/archive-fixture.ts";
import { runBundled } from "../cli/helpers.ts";
import { l019 } from "./fixtures.ts";

test("C018-TS-135 — the value is listed with the other unmet preconditions", () => {
  const fx = l019({ capability: "../x", planStatus: "draft", defects: [{ id: "D-001", status: "open" }] });
  try {
    const before = checksum(fx.root);
    const r = runBundled(["archive", "019", "--dry-run"], { cwd: fx.root });
    assert.notEqual(r.code, 0, r.stdout);
    assert.match(r.stderr, /^ERR-CLI-009: /);
    for (const s of ["G3", "D-001", "../x"]) assert.ok(r.stderr.includes(s), `${s} in ${r.stderr}`);
    assert.equal(checksum(fx.root), before, "no file under .sdd/ changed");
  } finally {
    fx.cleanup();
  }
});
