// C007-TC-030 — verifies C007-TS-141 (C007-AC-121.1, C007-REQ-121): a scaffolded lite plan has no complete checkpoint row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { type Finding, planWs } from "./full-plan.ts";
import { ok, setPlanStatus } from "./gate-plan.ts";
import { PLAN } from "./lite-plan.ts";
import { section, templateTable } from "./text-rule.ts";

test("C007-TS-141 — scaffolded lite plan has no complete checkpoint row", () => {
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-c007-new-")));
  try {
    ok({ root }, "init");
    ok({ root }, "change", "new", "Export to CSV", "--profile", "lite", "--kind", "brownfield");
    const ws = planWs(root, "001-export-to-csv", () => {});
    const plan = ws.read(PLAN);
    setPlanStatus(ws, "draft");
    const r = runBundled(["lint", "001", "--json"], { cwd: root });
    assert.equal(r.code, 1, r.stderr);
    assert.equal(ws.read(PLAN), plan);

    const { header, separator } = templateTable("lite");
    const table = section(plan, "Checkpoints").split("\n").filter((l) => l.startsWith("|"));
    assert.deepEqual(table, [header, separator]);
    const { findings } = JSON.parse(r.stdout) as { findings: Finding[] };
    const own = findings.filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(
      own.map((f) => [f.severity, f.path, f.line, f.message]),
      [["error", ".sdd/001-export-to-csv/20-plan/plan.md", ws.lineOf(PLAN, (l) => l === header), "No complete checkpoint row: the checkpoint table has no row"]],
    );
    assert.deepEqual(findings.filter((f) => f.code === "TR-12" && f.path.endsWith("20-plan/plan.md")), []);
  } finally {
    rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
});
