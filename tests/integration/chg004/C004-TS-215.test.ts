// C004-TC for C004-TS-215 (C004-AC-210.1, C004-REQ-210): the check of a clean change writes the trace and the status and exits 0.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { approvedFixture } from "./change-fixture.ts";

test("C004-TS-215 — check of a clean change", () => {
  const f = approvedFixture();
  try {
    const written = ["trace.json", "10-spec/80-traceability.md", "10-spec/85-open-items.md"];
    for (const file of written) rmSync(join(f.dir, file), { force: true });
    const r = f.sdd("check", "001");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(
      r.stdout,
      "Lint: 0 error · 0 warn · 0 info\nCoverage: TR-01 2/2 · TR-02 2/2 · TR-03 2/2 · TR-04 2/2 · TR-05 2/2 · TR-05 2/2 · TR-06 2/2 · TR-07 2/2 · TR-08 2/2\nStale: none\n",
    );
    for (const file of written) assert.ok(existsSync(join(f.dir, file)), file);
    assert.match(readFileSync(join(f.root, ".sdd", "SDD.md"), "utf8"), /^\| 001 \|.*Export to CSV/m);
  } finally {
    f.cleanup();
  }
});
