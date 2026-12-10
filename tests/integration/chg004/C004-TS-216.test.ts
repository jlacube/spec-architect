// C004-TC for C004-TS-216 (C004-AC-210.1, C004-REQ-210): the stale check runs before the status write, the trace write after the edit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { approvedFixture, mustRun, REQUIREMENTS } from "./change-fixture.ts";

test("C004-TS-216 — stale check before the status", () => {
  const f = approvedFixture();
  try {
    const hash = () => (JSON.parse(f.read("trace.json")) as { nodes: { id: string; content_hash: string }[] }).nodes.find((n) => n.id === "C001-REQ-101")!.content_hash;
    mustRun(f, "trace", "001", "--write");
    const before = hash();
    f.edit(REQUIREMENTS, "keep an export file 30 days", "hold an export file 30 days");
    const r = f.sdd("check", "001");
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^Stale: 10-spec \(hash changed\) · 20-plan \(earlier phase stale\)$/m);
    assert.match(f.read("change.md"), /^  10-spec: \{ status: stale,/m);
    assert.match(f.read("change.md"), /^  20-plan: \{ status: stale,/m);
    const status = readFileSync(join(f.root, ".sdd", "SDD.md"), "utf8").split("\n").find((l) => l.startsWith("| 001 |"));
    assert.ok(status?.includes("stale"), status);
    const changed = hash();
    assert.match(before, /^sha256:/);
    assert.notEqual(changed, before);
    mustRun(f, "trace", "001", "--write");
    assert.equal(hash(), changed, "the hash of the changed text");
    assert.match(f.sdd("check", "001").stdout, /^Stale: 10-spec \(hash changed\) · 20-plan \(earlier phase stale\)$/m, "a second check names them too");
  } finally {
    f.cleanup();
  }
});
