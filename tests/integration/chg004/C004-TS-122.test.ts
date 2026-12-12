// C004-TC for C004-TS-122 (C004-AC-109.1, C004-REQ-109): the window of a Revise gives its revision kind.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { approveArgs, at, scenario } from "./fixtures.ts";

for (const kind of ["correction", "revision"]) {
  test(`C004-TS-122 — the window of a Revise gives its revision kind: ${kind}`, () => {
    const s = scenario();
    try {
      s.sessions([{ time: at(13, 10), prompt: "go on with 002", requests: [{ time: at(13, 20), input: 900 }] }]);
      s.at(at(9), ...approveArgs("002", "00-ideation"));
      s.at(at(11), ...approveArgs("002", "10-spec"));
      s.at(at(12), ...approveArgs("002", "20-plan"));
      s.at(at(13), "change", "revise", "002", "10-spec", "--kind", kind, "--reason", "cap is 1.50 USD");
      const lines = () => readFileSync(join(s.root, ".sdd", "usage.jsonl"), "utf8").split("\n");
      const first = lines().find((l) => l.includes('"phase":"10-spec"') && l.includes('"event":"approval"'))!;
      assert.match(first, /"kind":"first pass"/);
      s.at(at(13, 40), ...approveArgs("002", "10-spec"));
      const e = s.of("002").at(-1)!;
      assert.deepEqual([e.phase, e.kind, e.totals!.total], ["10-spec", kind, 900]);
      assert.ok(lines().includes(first), "the entry of the approval at 11:00 is byte for byte as before");
    } finally {
      s.cleanup();
    }
  });
}
