// C004-TC for C004-TS-405 (C004-AC-402.1, C004-REQ-402): the IDs changed since the last approval, each with its linked IDs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedSpecFixture, changes, FIX_ROUND, fixRoundEdits, mustRun } from "./change-fixture.ts";

test("C004-TS-405 — changes since the last approval", () => {
  const f = approvedSpecFixture();
  try {
    fixRoundEdits(f);
    const c = changes(f, "approval");
    assert.deepEqual(c.ids, FIX_ROUND);
    for (const id of ["C001-US-101", "C001-NFR-101", "C001-DOD-001"]) assert.ok(c.linked("C001-REQ-101").includes(id), `${id} in ${c.linked("C001-REQ-101")}`);
    assert.ok(c.linked("C001-AC-101.1").includes("C001-TS-101"), `C001-TS-101 in ${c.linked("C001-AC-101.1")}`);
    for (const id of Object.values(FIX_ROUND).flat()) assert.ok(!c.linked(id).includes("C001-AC-101.1"), id);
    assert.ok(c.linked("C001-REQ-102").includes("C001-DOD-002"));
    for (const id of Object.values(FIX_ROUND).flat()) assert.ok(!c.linked(id).includes("C001-NFR-102"), id);
    const text = mustRun(f, "changes", "001", "--since", "approval", "--phase", "10-spec").stdout;
    assert.match(
      text,
      /^10-spec since approval \d{4}-\d{2}-\d{2}: 1 added · 2 modified · 1 removed\n  added C001-TS-103 \(10-spec\/20-capabilities\/CAP-01-export\/acceptance\.md:\d+\) — linked none\n  modified C001-AC-101\.1 \(10-spec\/20-capabilities\/CAP-01-export\/acceptance\.md:\d+\) — linked C001-TS-101\n  modified C001-REQ-101 \(10-spec\/20-capabilities\/CAP-01-export\/requirements\.md:6\) — linked (?:C001-[A-Z]+-[\d.]+, )*C001-US-101\n  removed C001-REQ-102 — linked (?:C001-[A-Z]+-[\d.]+, )*C001-US-102\n$/,
    );
  } finally {
    f.cleanup();
  }
});
