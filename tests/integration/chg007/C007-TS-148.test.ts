// C007-TC-039 — verifies C007-TS-148 (C007-AC-123.1, C007-REQ-123): a lite plan without a complete checkpoint row.
import assert from "node:assert/strict";
import { rowLine, withPlan } from "./full-plan.ts";
import { checkpoints, LITE_COLUMNS, liteDemo, liteException, litePlan, liteTable, type LiteText, PLAN } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const PLAIN = "After C003-T-001, the step `coupons apply SAVE10` gives the expected result \"the total 36.00\" (C003-TS-101).";
const strategy = (text: string): LiteText => ({ strategy: text });

const ROWS: { cells: string[]; build: LiteText }[] = [
  { cells: ["the sections Strategy, Tasks, Test mapping and Risks, but no checkpoint table", "the line of \"## Strategy\"", "the Strategy section holds no checkpoint table"], build: {} },
  { cells: ["no heading \"## Strategy\"", "the line 1", "the Strategy section holds no checkpoint table"], build: { heading: null } },
  { cells: ["the heading \"## Strategy and approach\" in place of \"## Strategy\", with a complete row", "the line 1", "the Strategy section holds no checkpoint table"], build: { heading: "## Strategy and approach", strategy: checkpoints(liteDemo()) } },
  { cells: ["a table with a complete demo row in the section Test mapping, none in Strategy", "the line of \"## Strategy\"", "the Strategy section holds no checkpoint table"], build: { mapping: liteTable(liteDemo()) } },
  { cells: ["a table with a complete demo row in a fenced code block of Strategy", "the line of \"## Strategy\"", "the Strategy section holds no checkpoint table"], build: strategy(`### Checkpoints\n\n\`\`\`markdown\n${liteTable(liteDemo())}\`\`\`\n`) },
  { cells: ["the four parts of a demo as plain text in Strategy, but no checkpoint table", "the line of \"## Strategy\"", "the Strategy section holds no checkpoint table"], build: strategy(PLAIN) },
  { cells: ["a checkpoint table without a row", "the line of its header", "the checkpoint table has no row"], build: strategy(checkpoints()) },
  { cells: ["a checkpoint table whose one complete row stands in an HTML comment", "the line of its header", "the checkpoint table has no row"], build: strategy(checkpoints(`<!-- ${rowLine(liteDemo(), LITE_COLUMNS)} -->`)) },
  { cells: ["a checkpoint table with one row whose After holds no task ID", "the line of its header", "the row on line L lacks After"], build: strategy(checkpoints(liteDemo({ After: "the last task" }))) },
  { cells: ["a checkpoint table with one row whose Steps is blank", "the line of its header", "the row on line L lacks Steps"], build: strategy(checkpoints(liteDemo({ Steps: "" }))) },
  { cells: ["a checkpoint table with one row whose Expected result is blank", "the line of its header", "the row on line L lacks Expected result"], build: strategy(checkpoints(liteDemo({ "Expected result": "" }))) },
  { cells: ["a checkpoint table with one row whose Scenarios holds no TS ID and no DoD ID", "the line of its header", "the row on line L lacks Scenarios"], build: strategy(checkpoints(liteDemo({ Scenarios: "C003-REQ-101" }))) },
  { cells: ["a checkpoint table with one row of the Reason cost and a sentence", "the line of its header", "the row on line L lacks Reason"], build: strategy(checkpoints(liteException("cost"))) },
  { cells: ["a checkpoint table with one row of the Reason foundation and a blank Why", "the line of its header", "the row on line L lacks Why"], build: strategy(checkpoints(liteException("foundation", { Why: "" }))) },
  { cells: ["a checkpoint table with two rows, the first without Steps, the second with a Reason and without Why", "the line of its header", "the row on line L lacks Steps"], build: strategy(checkpoints(liteDemo({ Steps: "" }), liteException("foundation", { Why: "" }))) },
];

outline("C007-TS-148", ROWS, ({ cells, build }) => {
  withPlan(litePlan(build), (ws) => {
    const lines = ws.read(PLAN).split("\n");
    const header = lines.findIndex((l) => l.startsWith("| After |")) + 1;
    const line = cells[1] === "the line 1" ? 1 : cells[1] === "the line of its header" ? header : ws.lineOf(PLAN, (l) => l === "## Strategy");
    assert.ok(line > 0);
    const { code, findings } = ws.lint();
    const own = findings.filter((f) => f.code === "LINT-DEMO-001");
    assert.equal(own.length, 1, JSON.stringify(own));
    const f = own[0]!;
    assert.deepEqual([f.severity, f.path, f.line, f.ids ?? []], ["error", ".sdd/003-coupon-codes/20-plan/plan.md", line, []]);
    assert.equal(f.message, `No complete checkpoint row: ${cells[2]!.replace("line L", `line ${header + 2}`)}`);
    assert.equal(code, 1);
  });
});
