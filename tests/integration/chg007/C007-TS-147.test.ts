// C007-TC-038 — verifies C007-TS-147 (C007-AC-123.1, C007-REQ-123): a lite plan with a complete checkpoint row.
import assert from "node:assert/strict";
import { withPlan } from "./full-plan.ts";
import { checkpoints, liteDemo, liteException, litePlan, liteTable } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[]; build: string }[] = [
  { cells: ["under \"### Checkpoints\", a table with one complete demo row"], build: checkpoints(liteDemo()) },
  { cells: ["under \"### Checkpoints\", a table with one complete exception row of the reason external-dependency"], build: checkpoints(liteException("external-dependency")) },
  { cells: ["under \"### Checkpoints\", a table with one exception row of the reason foundation, a sentence and no smallest check"], build: checkpoints(liteException("foundation")) },
  { cells: ["under \"### Checkpoints\", a table with one row without Steps and, after it, one complete demo row"], build: checkpoints(liteDemo({ Steps: "" }), liteDemo({ After: "C003-T-002" })) },
  { cells: ["under \"### Checkpoints\", a table with one complete demo row whose After names the first task and whose Steps is \"node --version\""], build: checkpoints(liteDemo({ After: "C003-T-001", Steps: "`node --version`" })) },
  { cells: ["under \"### Checkpoints\", a table with one complete demo row whose After is T-001 and whose Scenarios is TS-101 (short IDs)"], build: checkpoints(liteDemo({ After: "T-001", Scenarios: "TS-101" })) },
  { cells: ["under \"### Checkpoints\", a table with one complete demo row whose Scenarios is C003-DOD-001"], build: checkpoints(liteDemo({ Scenarios: "C003-DOD-001" })) },
  { cells: ["no heading \"### Checkpoints\", but a table with one complete demo row"], build: liteTable(liteDemo()) },
  { cells: ["two checkpoint tables, the first without a row, the second with one complete demo row"], build: `${checkpoints()}\nThe second part.\n\n${liteTable(liteDemo())}` },
  { cells: ["under \"### Checkpoints\", a table with one complete demo row whose Scenarios is DOD-G-02"], build: checkpoints(liteDemo({ Scenarios: "DOD-G-02" })) },
];

outline("C007-TS-147", ROWS, ({ build }) => {
  withPlan(litePlan({ strategy: build }), (ws) => {
    assert.ok(ws.read("20-plan/plan.md").includes(build));
    assert.deepEqual(ws.demoFindings(), []);
  });
});
