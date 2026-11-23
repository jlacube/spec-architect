// C006-TC-008 — verifies C006-TS-108 (C006-AC-103.1, C006-REQ-103): a task report at the end of a lite plan leaves
// the approval hash unchanged.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { approvedHash, liteChange, phaseStatus } from "../chg005/lite-fixture.ts";
import { approvePlan, planEndingWith, planHash } from "./plan-approval.ts";

const ROWS: [tail: string[], finalLineFeed: boolean][] = [
  [[], false],
  [["- **Completed at:** —"], false],
  [["- **Commit:** 0a0a0a0", "- **Completed at:** —"], false],
  [[], true],
  [["- **Completed at:** —"], true],
];

for (const [tail, lf] of ROWS) {
  test(`C006-TS-108 — tail ${JSON.stringify(tail)}, ${lf ? "with a line feed" : "without a line terminator"}: hash unchanged by task set`, () => {
    const ws = liteChange();
    try {
      approvePlan(ws.dir, planEndingWith(tail, lf));

      const r = runBundled(["task", "set", "C004-T-002", "--status", "done", "--commit", "a1b2c3d"], { cwd: ws.root });
      assert.equal(r.code, 0, r.stderr);

      const plan = readFileSync(join(ws.dir, "20-plan", "plan.md"), "utf8");
      assert.equal(plan.endsWith("\n"), lf, "the file ends as before");
      const last = (lf ? plan.slice(0, -1) : plan).split("\n").at(-1)!;
      assert.match(last, /^- \*\*(Status|Commit|Notes|Completed at):\*\*/);

      assert.equal(planHash(ws.root), approvedHash(ws.dir, "20-plan"));

      const s = runBundled(["stale", "check", "004"], { cwd: ws.root });
      assert.equal(s.code, 0, s.stderr);
      assert.doesNotMatch(s.stdout, /stale \(/);
      assert.equal(phaseStatus(ws.dir, "20-plan"), "approved");
    } finally {
      ws.cleanup();
    }
  });
}
