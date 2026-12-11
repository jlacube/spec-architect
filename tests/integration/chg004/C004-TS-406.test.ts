// C004-TC for C004-TS-406 (C004-AC-402.1, C004-REQ-402): the same changes against a commit and against the review baseline, each Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedSpecFixture, type ChangeFixture, changes, commitAll, FIX_ROUND, fixRoundEdits, mustRun } from "./change-fixture.ts";

const EXAMPLES: { baseline: string; setup: (f: ChangeFixture) => string; kind: string }[] = [
  { baseline: "the commit of the approval", setup: (f) => commitAll(f), kind: "commit" },
  {
    baseline: "its review baseline",
    setup: (f) => {
      commitAll(f);
      mustRun(f, "review-baseline", "001", "10-spec");
      return "review";
    },
    kind: "review",
  },
];

for (const { baseline, setup, kind } of EXAMPLES) {
  test(`C004-TS-406 — other baselines: ${baseline}`, () => {
    const f = approvedSpecFixture();
    try {
      const since = setup(f);
      fixRoundEdits(f);
      const c = changes(f, since);
      assert.deepEqual(c.ids, FIX_ROUND);
      assert.equal(c.doc.since.kind, kind);
      assert.match(c.doc.since.ref, kind === "commit" ? /^[0-9a-f]{40}$/ : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
    } finally {
      f.cleanup();
    }
  });
}
