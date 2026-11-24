// C007-TC-033 — verifies C007-TS-144 (C007-AC-122.1, C007-REQ-122): only the incomplete milestones are named.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { change002, lint } from "../chg005/lint-fixture.ts";

const MILESTONES = ["C002-M-01", "C002-M-02", "C002-M-03", "C002-M-04"];

const TABLES = [
  ...MILESTONES.map((id) => `| ${id} | ${id} | Ship it | Tests pass | C002-T-001 |`),
  "",
  "## 4. Demos",
  "",
  "| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |",
  "|---|---|---|---|---|---|---|",
  "| C002-T-001 | C002-M-01 | `thing report` | the report is printed | C002-TS-101 | — | — |",
  "| — | C002-M-03 | — | — | — | external-dependency | The report server is not delivered yet. |",
  "",
].join("\n");

test("C007-TS-144 — only the incomplete milestones are named", () => {
  const ws = change002();
  try {
    const file = join(ws.dir, "20-plan", "10-strategy.md");
    const row = "| C002-M-01 | One | Ship it | Tests pass | C002-T-001 |\n";
    const text = readFileSync(file, "utf8");
    assert.equal(text.split(row).length, 2);
    writeFileSync(file, text.split(row).join(TABLES));

    const r = lint(ws.root, ["002"]);
    const found = r.findings.filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(found.map((f) => f.ids), [["C002-M-02"], ["C002-M-04"]]);
    for (const f of found) {
      assert.equal(f.severity, "error");
      assert.ok(f.message.includes(f.ids?.[0] ?? "-"), f.message);
      assert.ok(f.message.endsWith("no row of the demo table names it"), f.message);
    }
  } finally {
    ws.cleanup();
  }
});
