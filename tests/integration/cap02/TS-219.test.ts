// C001-TC-219 — verifies C001-TS-219 (C001-AC-217.1, C001-REQ-217): conductor spawn allowlist.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { repoRoot } from "../../helpers.ts";
import { specFile } from "../../helpers/spec-file.ts";

const SPECIALISTS = ["researcher", "cartographer", "options-analyst", "spec-writer", "test-designer", "architect", "planner", "critic", "auditor"].map((n) => `architect:sdd-${n}`);

test('the conductor\'s tools allow "Agent(" with exactly the nine sdd specialists', () => {
  const fm = splitFrontmatter(readFileSync(join(repoRoot(), "plugins", "architect", "agents", "sdd-conductor.md"), "utf8")).data ?? {};
  const tools = String(fm["tools"]);
  const m = /Agent\(([^)]*)\)/.exec(tools);
  assert.ok(m, tools);
  assert.deepEqual(m[1]!.split(",").map((s) => s.trim()).sort(), [...SPECIALISTS].sort());
  assert.equal((tools.match(/Agent\(/g) ?? []).length, 1);
});

test("the conductor's frontmatter matches C001-IF-09 A0", () => {
  const fm = splitFrontmatter(readFileSync(join(repoRoot(), "plugins", "architect", "agents", "sdd-conductor.md"), "utf8")).data ?? {};
  assert.equal(fm["name"], "sdd-conductor");
  assert.equal(fm["model"], "opus");
  assert.equal(fm["effort"], "xhigh");
  const rest = String(fm["tools"]).replace(/Agent\([^)]*\),\s*/, "").split(",").map((s) => s.trim());
  // Row A0 of C020-IF-001 (CHG-020) replaces row A0 of C001-IF-09: the names after Agent(...), the exact set alone or followed by the
  // names of its "may add" cell (C020-T-002; P-01's decision of 2026-12-13 on this pin, which the regression set of CHG-020 missed).
  const c020 = readFileSync(specFile("020", "10-spec/spec.md"), "utf8");
  const a0 = c020.slice(c020.indexOf("### C020-IF-001")).split("\n").find((l) => l.startsWith("| A0 |"))!.split("|").map((c) => c.trim());
  const names = (cell: string) => cell.replace(/`/g, "").replace(/Agent\([^)]*\),\s*/, "").split(",").map((s) => s.trim()).filter((s) => s !== "");
  const exact = names(a0[5]!);
  assert.ok([exact, [...exact, ...names(a0[6]!)]].some((w) => JSON.stringify(w) === JSON.stringify(rest)), rest.join(", "));
  assert.deepEqual(exact.slice(0, 11), ["AskUserQuestion", "Read", "Glob", "Grep", "Write", "Edit", "Bash", "TaskCreate", "TaskUpdate", "TaskList", "Skill"]);
  assert.deepEqual(String(fm["skills"]).split(",").map((s) => s.trim()), ["sdd-conventions", "interview-protocol", "options-analysis", "gate-protocol", "phase-ideation", "phase-spec", "phase-plan"]);
  for (const k of ["hooks", "mcpServers", "permissionMode", "initialPrompt"]) assert.equal(k in fm, false, k);
});
