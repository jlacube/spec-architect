// C020-TC-007 (C020-TS-107, C020-AC-102.1, C020-REQ-102): a table without the entry of the usage tool stops the conductor for that host:
// a copy of plugins/architect in a temporary folder whose targets/copilot.json lacks the key; the generator reports ERR-GEN-001 with the
// tool name and the target, and the package it writes holds no conductor agent file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { generated } from "./rows.ts";

test("C020-TS-107 — without the key of the usage tool the Copilot package has no conductor", () => {
  const top = mkdtempSync(join(tmpdir(), "sdd-c020-ts107-"));
  try {
    const source = join(top, "architect");
    cpSync(join(repoRoot(), "plugins", "architect"), source, { recursive: true });
    const file = join(source, "targets", "copilot.json");
    const table = JSON.parse(readFileSync(file, "utf8")) as { tools: Record<string, unknown> };
    assert.ok("mcp__ccd_session_mgmt__get_usage" in table.tools, "the table of the final commit has the key");
    delete table.tools["mcp__ccd_session_mgmt__get_usage"];
    writeFileSync(file, JSON.stringify(table, null, 2) + "\n");
    generated(source, "copilot", ({ stderr, dir }) => {
      const line = stderr.find((l) => l.includes("ERR-GEN-001"));
      assert.ok(line, stderr.join("\n"));
      assert.ok(line.includes('tool name "mcp__ccd_session_mgmt__get_usage" has no entry in the'), line);
      assert.ok(line.includes("copilot"), line);
      assert.equal(existsSync(join(dir, "agents", "sdd-conductor.agent.md")), false, "no conductor agent file");
    });
  } finally {
    rmSync(top, { recursive: true, force: true });
  }
});
