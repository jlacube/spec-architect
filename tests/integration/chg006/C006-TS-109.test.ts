// C006-TC-009 — verifies C006-TS-109 (C006-AC-103.1, C006-REQ-103): lines appended by hand to the end of a lite
// plan without a final line terminator.
import { test } from "node:test";
import assert from "node:assert/strict";
import { appendFileSync } from "node:fs";
import { join } from "node:path";
import { approvedHash, liteChange } from "../chg005/lite-fixture.ts";
import { approvePlan, planEndingWith, planHash } from "./plan-approval.ts";

const TASK: string[] = [];
const RISKS = ["## Risks", "No CSV risk found."];

const ROWS: [last: string, tail: string[], lines: string[], same: boolean][] = [
  ["task section", TASK, ["- **Status:** done"], true],
  ["task section", TASK, ["- **Status:** done", "- **Commit:** a1b2c3d", "- **Notes:** CSV download done", "- **Completed at:** 2026-11-23"], true],
  ["task section", TASK, ["  - [ ] CSV rows documented"], false],
  ["task section", TASK, ["- **Completed at:** 2026-11-23", "  - [ ] CSV rows documented"], false],
  ["## Risks, no task section", RISKS, ["- **Status:** done"], false],
];

for (const [last, tail, lines, same] of ROWS) {
  test(`C006-TS-109 — ${last}, appended ${JSON.stringify(lines)}: hash ${same ? "equal to" : "different from"} the approved one`, () => {
    const ws = liteChange();
    try {
      approvePlan(ws.dir, planEndingWith(tail, false));
      appendFileSync(join(ws.dir, "20-plan", "plan.md"), lines.map((l) => `\n${l}`).join(""));
      if (same) assert.equal(planHash(ws.root), approvedHash(ws.dir, "20-plan"));
      else assert.notEqual(planHash(ws.root), approvedHash(ws.dir, "20-plan"));
    } finally {
      ws.cleanup();
    }
  });
}
