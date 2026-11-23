// C006-TC-004 — verifies C006-TS-104 (C006-AC-101.1, C006-REQ-101): LINT-TASK-005 does not count a lite value
// that does not read as true.
import { test } from "node:test";
import { assertNoFinding, lintRow, UNMARKED } from "./plan-lines.ts";

for (const [form, lines] of UNMARKED) {
  test(`C006-TS-104 — ${form}: ${JSON.stringify(lines)} does not count for LINT-TASK-005`, () => {
    assertNoFinding(lintRow(lines));
  });
}
