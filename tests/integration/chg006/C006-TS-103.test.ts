// C006-TC-003 — verifies C006-TS-103 (C006-AC-101.1, C006-REQ-101): LINT-TASK-005 counts a lite marker whose
// value reads as true.
import { test } from "node:test";
import { assertFinding, lintRow, MARKED } from "./plan-lines.ts";

for (const [form, lines] of MARKED) {
  test(`C006-TS-103 — ${form}: ${JSON.stringify(lines)} counts for LINT-TASK-005`, () => {
    assertFinding(lintRow(lines));
  });
}
