// C021-TC-034 — verifies C021-TS-202 (C021-AC-201.1, C021-REQ-201): what the warning says. Overlap fixture with the tags of each
// Examples row (`overlap-fixture.ts`); effect and action by the second table of C021 `errors.md` §1. One case per row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { overlapFixture, req, warnings } from "./overlap-fixture.ts";

const ROWS: { here: string; profile: "full" | "lite"; there: string; effect: string; action: string }[] = [
  { here: "MODIFIED", profile: "full", there: "MODIFIED", effect: "replaced", action: "cite the new requirement C004-REQ-101 in C005-REQ-201 and carry over its content" },
  { here: "MODIFIED", profile: "full", there: "REMOVED", effect: "replaced", action: "cite the new requirement C004-REQ-101 in C005-REQ-201 only if it is to be removed too" },
  { here: "MODIFIED", profile: "full", there: "RENAMED", effect: "replaced", action: "cite the new requirement C004-REQ-101 in C005-REQ-201" },
  { here: "MODIFIED", profile: "lite", there: "MODIFIED", effect: "replaced", action: "cite the new requirement C004-REQ-101 in C005-REQ-201 and carry over its content" },
  { here: "REMOVED", profile: "full", there: "MODIFIED", effect: "removed", action: "cite C001-REQ-101 in C005-REQ-201 no more" },
  { here: "REMOVED", profile: "full", there: "REMOVED", effect: "removed", action: "cite C001-REQ-101 in C005-REQ-201 no more" },
  { here: "REMOVED", profile: "full", there: "RENAMED", effect: "removed", action: "cite C001-REQ-101 in C005-REQ-201 no more" },
];

ROWS.forEach((row, i) => {
  test(`C021-TS-202 row ${i + 1}: this change ${row.here}, ${row.profile} change 005 ${row.there}`, () => {
    const f = overlapFixture({ reqs: [req("C004-REQ-101", `${row.here} C001-REQ-101`)], c005: { profile: row.profile, reqs: [{ id: "C005-REQ-201", delta: `${row.there} C001-REQ-101` }] } });
    try {
      const r = f.sdd(["archive", "004", "--dry-run"]);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const w = warnings(r.stdout);
      assert.deepEqual(
        w,
        [`WARN-CLI-007: \`C001-REQ-101\` is \`${row.effect}\` by this archive, and \`C005-REQ-201\` of \`CHG-005\` cites it as \`${row.there}\`. Fix: After this archive, in \`CHG-005\`: \`${row.action}\``],
        r.stdout,
      );
      if (row.here === "REMOVED") assert.doesNotMatch(w[0]!, /new requirement/, "names no new requirement");
      if (row.there !== "MODIFIED") assert.doesNotMatch(w[0]!, /carry over/, "names no carry-over");
      if (row.there === "RENAMED" && row.here === "MODIFIED") assert.doesNotMatch(w[0]!, /only if/, "names no condition");
    } finally {
      f.cleanup();
    }
  });
});
