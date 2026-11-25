// C007-TC-061 — verifies C007-TS-306 (C007-AC-301.1, C007-REQ-301): cell text that looks like markup, a template key or an ID stays text.
import assert from "node:assert/strict";
import { PLAN } from "./lite-plan.ts";
import { withPlan } from "./full-plan.ts";
import { outline } from "./outline.ts";
import { R1, r2, R3, r4, STRATEGY, traceIds, upgrade, upgradePlan } from "./upgrade-plan.ts";

const ROWS: { cells: string[]; build: string }[] = [
  { cells: ["\"node cli.mjs export | sort\" with the escaped pipe"], build: "node cli.mjs export \\| sort" },
  { cells: ["\"node cli.mjs export --format {{VERSION}}\""], build: "node cli.mjs export --format {{VERSION}}" },
  { cells: ["\"node cli.mjs export <!-- no comment -->\""], build: "node cli.mjs export <!-- no comment -->" },
  { cells: ["\"node cli.mjs export ## Tasks\""], build: "node cli.mjs export ## Tasks" },
  { cells: ["\"node cli.mjs export\" followed by \"`C001-M-01`\" in a code span"], build: "node cli.mjs export `C001-M-01`" },
];

outline("C007-TS-306", ROWS, ({ cells, build }) => {
  const row = r2({ steps: build });
  withPlan(upgradePlan({ rows: [R1, row, R3, r4()] }), (ws) => {
    assert.ok(cells[0]!.length > 0 && ws.read(PLAN).split("\n").includes(row));
    const before = traceIds(ws);
    upgrade(ws);
    assert.equal(ws.read(STRATEGY).split("\n").filter((l) => l === row).length, 1);
    assert.deepEqual(traceIds(ws), before);
  });
});
