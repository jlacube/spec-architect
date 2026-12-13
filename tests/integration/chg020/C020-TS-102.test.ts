// C020-TC-002 (C020-TS-102, C020-AC-101.1, C020-REQ-101): ToolSearch on the conductor's tool line follows the case that the record of
// the live test states (`Case: a` or `Case: b` in docs/spikes/S-11-scheduling-live.md); the Examples row of that case runs, with the
// tool check of C020-TC-001. The test fails when the record holds neither line or both.
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import tools from "../../../scripts/check/tools.mjs";
import { context } from "../../../scripts/check/lib.mjs";
import { agentTools, examples, recordCase } from "./rows.ts";

const { header, rows } = examples("C020-TS-102");
const recorded = recordCase(repoRoot());

const ofCase = rows.filter((row) => row[header.indexOf("case")] === recorded);

test(`C020-TS-102 — the Examples hold exactly one row for the recorded case ${recorded}`, () => {
  assert.equal(ofCase.length, 1);
});

ofCase.forEach((row) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-102 row of case ${cell("case")} (the record's case): the line ${cell("holds")} ToolSearch`, () => {
    const line = agentTools(join(repoRoot(), "plugins", "architect", "agents", "sdd-conductor.md"));
    const count = line.filter((n) => n === "ToolSearch").length;
    if (cell("case") === "a") assert.equal(count, 0, line.join(", "));
    else {
      assert.equal(count, 1, line.join(", "));
      assert.equal(line[line.indexOf("ToolSearch") - 1], "mcp__ccd_session_mgmt__get_usage");
    }
    assert.deepEqual(tools.check(context({ repo: repoRoot() })), []);
  });
});
