// C020-TC-014 (C020-TS-114, C020-REQ-104): `sdd now --utc` is a usage error (ERR-CLI-003, exit 2) with nothing on standard output and
// nothing written in an empty folder (a listing before and after).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { snapshot } from "./rows.ts";

test("C020-TS-114 — sdd now refuses --utc with ERR-CLI-003", () => {
  const root = mkdtempSync(join(tmpdir(), "sdd-c020-now-"));
  try {
    const r = runBundled(["now", "--utc"], { cwd: root });
    assert.equal(r.code, 2);
    assert.ok(r.stderr.startsWith("ERR-CLI-003"), r.stderr);
    assert.equal(r.stdout, "");
    assert.deepEqual(snapshot(root), {});
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
