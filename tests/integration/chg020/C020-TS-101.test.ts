// C020-TC-001 (C020-TS-101, C020-AC-101.1, C020-REQ-101): the conductor's tool line names the scheduling tools and the usage tool, in the
// order of row A0 of C020-IF-001; no other agent file names one of the four; the tool check PLG-TOOLS-001 passes against row A0.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import tools from "../../../scripts/check/tools.mjs";
import { context } from "../../../scripts/check/lib.mjs";
import { agentTools, FOUR, recordCase, rowA0 } from "./rows.ts";

const AGENTS = join(repoRoot(), "plugins", "architect", "agents");

test("C020-TS-101 — the conductor's tool line is the exact set of row A0, in its order, ToolSearch after it only in case (b)", () => {
  const { exact, mayAdd } = rowA0();
  for (const name of FOUR) assert.ok(exact.includes(name), `row A0 names ${name}`);
  const want = recordCase(repoRoot()) === "b" ? [...exact, ...mayAdd] : exact;
  assert.deepEqual(agentTools(join(AGENTS, "sdd-conductor.md")), want);
});

test("C020-TS-101 — no other agent file names CronCreate, CronList, CronDelete or the usage tool", () => {
  for (const file of readdirSync(AGENTS).filter((n) => n.endsWith(".md") && n !== "sdd-conductor.md")) {
    const listed = agentTools(join(AGENTS, file));
    for (const name of FOUR) assert.ok(!listed.includes(name), `${file} names ${name}`);
  }
});

test("C020-TS-101 — PLG-TOOLS-001 passes against row A0 of C020-IF-001", () => {
  assert.deepEqual(tools.check(context({ repo: repoRoot() })), []);
});
