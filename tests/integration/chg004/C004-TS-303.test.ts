// C004-TC for C004-TS-303 (C004-AC-303.1, C004-REQ-303): the correction check passes when no ID is added or removed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { type ChangeFixture, correctionCheck, days45, openCorrection, REQUIREMENTS, reword, summary } from "./change-fixture.ts";

/** The block of C001-REQ-102 moved above C001-REQ-101 in the same file. */
function moveUp(f: ChangeFixture): void {
  const text = f.read(REQUIREMENTS);
  const a = text.indexOf("### C001-REQ-101");
  const b = text.indexOf("### C001-REQ-102");
  f.edit(REQUIREMENTS, text.slice(a), text.slice(b).trimEnd() + "\n\n" + text.slice(a, b).trimEnd() + "\n");
}

const ROWS: [string, (f: ChangeFixture) => void][] = [
  ['"30 days" replaced by "45 days" in "C001-REQ-101" and "C001-T-001"', days45],
  ['the statement of "C001-REQ-101" reworded', (f) => reword(f, "C001-REQ-101")],
  ['the block of "C001-REQ-102" moved above "C001-REQ-101" in the same file', moveUp],
];

for (const [edit, apply] of ROWS) {
  test(`C004-TS-303 — correction check passes: ${edit}`, () => {
    const f = openCorrection();
    try {
      apply(f);
      assert.equal(correctionCheck(summary(f, "10-spec")), "Correction check: pass");
    } finally {
      f.cleanup();
    }
  });
}
