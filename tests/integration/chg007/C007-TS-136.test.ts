// C007-TC-026 — verifies C007-TS-136 (C007-AC-118.1, C007-REQ-118): the same findings with and without the Try it line.
import assert from "node:assert/strict";
import { type Finding, fullPlan, taskPath, withPlan } from "./full-plan.ts";
import { litePlan, PLAN } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full", "draft", "with the value \"run orders export and open the file it writes\""] },
  { cells: ["full", "draft", "with no value"] },
  { cells: ["full", "approved", "with the value \"run orders export and open the file it writes\""] },
  { cells: ["lite", "draft", "with the value \"run orders export and open the file it writes\""] },
  { cells: ["lite", "draft", "with no value"] },
  { cells: ["lite", "approved", "with the value \"run orders export and open the file it writes\""] },
];

/** Inserts `line` after the last line of the section Intent (full) or of the field Done when of the first task (lite). */
function added(profile: string, text: string, line: string): string {
  const lines = text.split("\n");
  const at = profile === "full" ? lines.indexOf("Export the orders.") : lines.indexOf("  - [ ] The tests pass");
  assert.ok(at > 0);
  lines.splice(at + 1, 0, ...(profile === "full" ? ["", line] : [line]));
  return lines.join("\n");
}

const withoutLines = (found: Finding[]): unknown[] => found.map((f) => ({ ...f, line: undefined })).map((f) => JSON.stringify(f)).sort();

outline("C007-TS-136", ROWS, ({ cells }) => {
  const [profile, status, value] = cells as [string, string, string];
  const line = `- **Try it:**${value === "with no value" ? "" : ` ${/"(.*)"/.exec(value)![1]}`}`;
  const full = profile === "full";
  withPlan(full ? fullPlan({ planStatus: status }) : litePlan({ nnn: "002", planStatus: status }), (ws) => {
    const file = full ? taskPath(1) : PLAN;
    const text = ws.read(file);
    assert.ok(!text.includes("Try it"));
    const first = ws.lint().findings;
    assert.equal(first.some((f) => f.code === "LINT-DEMO-001"), status === "draft", "the first run reports the missing demo of an open plan");
    ws.write(file, added(profile, text, line));
    assert.ok(ws.read(file).split("\n").includes(line));
    assert.deepEqual(withoutLines(ws.lint().findings), withoutLines(first));
  });
});
