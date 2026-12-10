// C004-TC for C004-TS-217 (C004-AC-210.1, C004-REQ-210): an error of the lint does not stop the trace, the stale check or the status write.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { requirement, REQUIREMENTS, specFixture } from "./change-fixture.ts";

test("C004-TS-217 — lint errors do not stop the other steps", () => {
  const f = specFixture();
  try {
    writeFileSync(join(f.dir, REQUIREMENTS), f.read(REQUIREMENTS) + "\n" + requirement("C001-REQ-103", "Format", "write an export file as CSV", "C001-US-101", null));
    const sddMd = join(f.root, ".sdd", "SDD.md");
    const before = readFileSync(sddMd, "utf8");
    f.edit("change.md", 'title: "Export to CSV"', 'title: "Export to a CSV file"');
    const r = f.sdd("check", "001");
    assert.equal(r.code, 1, r.stdout + r.stderr);
    const errors = Number(/^Lint: (\d+) error · /.exec(r.stdout)?.[1]);
    assert.ok(errors >= 1, r.stdout);
    assert.equal(r.stdout.split("\n").filter((l) => l.startsWith("error ")).length, errors, "one line per error");
    assert.match(r.stdout, /^Coverage: .*TR-02 2\/3 · /m);
    assert.match(r.stdout, /^Stale: none$/m);
    assert.ok(f.read("trace.json").includes('"C001-REQ-103"'));
    assert.notEqual(readFileSync(sddMd, "utf8"), before, "the status block is rewritten");
  } finally {
    f.cleanup();
  }
});
