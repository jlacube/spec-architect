// C004-TC for C004-TS-417 (C004-AC-405.1, C004-REQ-405): a pack with nothing changed, and a pack without a critic report.
import { test } from "node:test";
import assert from "node:assert/strict";
import { type ChangeFixture, fixRoundEdits, mustRun, pack, packFiles, specFixture, writeCriticReport } from "./change-fixture.ts";

const EXAMPLES: { report: string; edits: string; setup: (f: ChangeFixture) => void; after: (f: ChangeFixture) => void; check: (p: ReturnType<typeof pack>) => void }[] = [
  {
    report: "with the critic report",
    edits: "no edit",
    setup: writeCriticReport,
    after: () => {},
    check: (p) => {
      assert.match(p.section(1), /^## 1\. Changed IDs\n### Added\nnone\n### Modified\nnone\n### Removed\nnone\n/);
      for (const n of [2, 3] as const) assert.match(p.section(n), /\nnone\n/);
      for (const n of [1, 2, 3] as const) assert.equal(p.entries(n).size, 0);
      assert.ok(!/```text/.test(p.section(1) + p.section(2) + p.section(3)), "no ID text");
      assert.deepEqual([...p.entries(4).keys()], ["CR-1", "CR-2"]);
    },
  },
  {
    report: "without a critic report",
    edits: "the fix-round edits",
    setup: () => {},
    after: fixRoundEdits,
    check: (p) => {
      assert.deepEqual([...p.entries(1).keys()], ["C001-TS-103", "C001-AC-101.1", "C001-REQ-101"]);
      assert.match(p.section(1), /### Removed\n- `C001-REQ-102`\n/);
      for (const id of ["C001-US-101", "C001-TS-101", "C001-NFR-101", "C001-DOD-001"]) assert.ok(p.entries(3).has(id), id);
      assert.match(p.section(4), /^## 4\. Open findings\nnone\n/);
      assert.equal(p.entries(4).size, 0);
    },
  },
];

for (const { report, edits, setup, after, check } of EXAMPLES) {
  test(`C004-TS-417 — pack ${report}, ${edits}`, () => {
    const f = specFixture();
    try {
      setup(f);
      mustRun(f, "review-baseline", "001", "10-spec");
      after(f);
      const p = pack(f, "review");
      assert.equal(packFiles(f).length, 1);
      check(p);
    } finally {
      f.cleanup();
    }
  });
}
