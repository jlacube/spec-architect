// C004-TC for C004-TS-159 (C004-AC-111.1, C004-REQ-111): no baseline entries without gate commits, each Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { baselineWorkspace, ROWS, TURNS } from "./baseline-fixture.ts";

const APPROVED = ROWS.slice(0, 2).map(({ gate, decision }) => ({ gate, decision }));
const EXAMPLES = [
  { repository: true, given: 'approvals made without "--commit"', reason: 'no gate commit "CHG-005: G1 (ideation) approved by <name>" was found for its approvals' },
  { repository: false, given: "a workspace folder that is not a git repository", reason: "not a git repository" },
];

for (const { repository, given, reason } of EXAMPLES) {
  test(`C004-TS-159 — no baseline entries without gate commits: ${given}`, () => {
    const ws = baselineWorkspace({ repository, rows: APPROVED, turns: TURNS.slice(0, 2) });
    try {
      const r = ws.usage();
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.match(r.stdout, /^WARN-CLI-004: /);
      assert.ok(r.stdout.includes(`no baseline entries for CHG-005: ${reason}`), r.stdout);
      assert.equal(ws.record(), null, "nothing is appended");
      assert.doesNotMatch(r.stdout, /^appended:/m);
    } finally {
      ws.cleanup();
    }
  });
}
