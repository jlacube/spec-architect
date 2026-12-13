// C020-TC-006 (C020-TS-106, C020-AC-102.1, C020-REQ-102): every other grant of both packages stays as it was: the granted tools of every
// agent and prompt file of the Copilot and OpenCode packages equal those at base commit B (tests/fixtures/chg020/grants-at-base.json,
// written once by C020-T-002 from the plugin source of B; this test runs no git), and ToolSearch maps to [] in both tables.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { generated, grants } from "./rows.ts";

const SOURCE = join(repoRoot(), "plugins", "architect");
const base = JSON.parse(readFileSync(join(repoRoot(), "tests", "fixtures", "chg020", "grants-at-base.json"), "utf8")) as { base_commit: string; copilot: Record<string, string[]>; opencode: Record<string, string[]> };

for (const target of ["copilot", "opencode"] as const) {
  test(`C020-TS-106 — every agent and prompt file of the ${target} package grants the same tools as at B ${base.base_commit.slice(0, 7)}`, () => {
    generated(SOURCE, target, ({ code, stderr, dir }) => {
      assert.equal(code, 0, stderr.join("\n"));
      assert.deepEqual(grants(dir, target), base[target]);
    });
  });
  test(`C020-TS-106 — ToolSearch maps to [] in the ${target} table`, () => {
    const table = JSON.parse(readFileSync(join(SOURCE, "targets", `${target}.json`), "utf8")) as { tools: Record<string, unknown> };
    assert.deepEqual(table.tools["ToolSearch"], []);
  });
}
