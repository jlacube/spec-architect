// C007-TC-060 — verifies C007-TS-305 (C007-AC-301.1, C007-REQ-301): the forms of the checkpoint table.
import assert from "node:assert/strict";
import { PLAN } from "./lite-plan.ts";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { type PlanEdit, r2, R1, R3, r4, ROWS as FOUR, runs, STRATEGY, tableLines, upgrade, upgradePlan } from "./upgrade-plan.ts";

const ROWS: { cells: string[]; build: PlanEdit }[] = [
  { cells: ["the row R2 as its only row"], build: { rows: [r2()] } },
  { cells: ["the checkpoint table as the lite plan template scaffolds it, its header and its separator without a row"], build: { rows: [] } },
  { cells: ["no heading \"### Checkpoints\" and no guidance comment above the table"], build: { form: "table" } },
  { cells: ["a row R2 whose Expected result is empty"], build: { rows: [R1, r2({ expected: "" }), R3, r4()] } },
  { cells: ["CRLF line endings in \"20-plan/plan.md\""], build: { eol: "\r\n" } },
  { cells: ["twelve rows, R2 with After \"C001-T-002\" repeated with the Steps \"--day 2026-03-01\" to \"--day 2026-03-12\""], build: { rows: Array.from({ length: 12 }, (_, i) => r2({ steps: `node cli.mjs export --day 2026-03-${String(i + 1).padStart(2, "0")}` })) } },
];

outline("C007-TS-305", ROWS, ({ cells, build }) => {
  withPlan(upgradePlan(build), (ws) => {
    const lines = tableLines(build.rows ?? FOUR);
    const before = ws.read(PLAN);
    assert.equal(before.includes("\r\n"), cells[0]!.startsWith("CRLF"));
    assert.equal(before.includes("### Checkpoints"), build.form !== "table");
    assert.equal(runs(before, lines), 1);
    upgrade(ws);
    assert.equal(runs(ws.read(STRATEGY), lines), 1, ws.read(STRATEGY));
    assert.equal(runs(ws.read(STRATEGY), [lines[0]!]), 1);
  });
});
