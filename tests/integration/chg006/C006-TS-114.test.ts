// C006-TC-014 — verifies C006-TS-114 (C006-AC-105.1, C006-REQ-105): one active folder decides over two archived
// folders with its number (rule L4 of C005-IF-001).
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, rmSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { liteChange } from "../chg005/lite-fixture.ts";

test("C006-TS-114 — sdd hash 004 10-spec prints the active folder's hash beside two archived folders", () => {
  const ws = liteChange();
  try {
    const active = join(ws.root, ".sdd", "004-csv-export");
    cpSync(ws.dir, active, { recursive: true });
    rmSync(ws.dir, { recursive: true, force: true });
    const before = runBundled(["hash", "004", "10-spec"], { cwd: ws.root });
    assert.equal(before.code, 0, before.stderr);
    const h = before.stdout.trim();
    assert.match(h, /^sha256:[0-9a-f]{64}$/);

    for (const name of ["004-old-export", "004-old-import"]) cpSync(active, join(ws.root, ".sdd", "_archive", name), { recursive: true });

    const r = runBundled(["hash", "004", "10-spec"], { cwd: ws.root });
    assert.equal(r.code, 0, r.stderr);
    assert.equal(r.stdout.trim(), h);
    assert.doesNotMatch(r.stdout + r.stderr, /ERR-CLI-002/);
  } finally {
    ws.cleanup();
  }
});
