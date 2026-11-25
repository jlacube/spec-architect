// C007-TC-042 — verifies C007-TS-150 (C007-AC-124.1, C007-REQ-124): the workspace lint names the open plans only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInProcess } from "../cli/helpers.ts";
import { type Finding, fullFiles, M1, planWorkspace, withPlan } from "./full-plan.ts";
import { ok } from "./gate-plan.ts";
import { liteFiles } from "./lite-plan.ts";

/** The files of a change under `.sdd/<folder>`, renumbered from 002. */
const change = (nnn: string, folder: string, files: Record<string, string>): Record<string, string> =>
  Object.fromEntries(Object.entries(files).map(([rel, text]) => [`.sdd/${folder}/${rel}`, text.split("002").join(nnn)]));

test("C007-TS-150 — workspace lint names the open plans only", () => {
  const full = (planStatus: string, status = "active"): Record<string, string> => fullFiles({ milestones: [M1], planStatus, status });
  const ws = planWorkspace("002-csv-export", full("approved"), {
    ...change("001", "_archive/001-first", full("approved", "archived")),
    ...change("003", "003-coupon-codes", liteFiles()),
    ...change("004", "004-fourth", full("stale")),
    ...change("005", "005-fifth", full("in-review")),
  });
  withPlan(ws, () => {
    ok(ws, "change", "stop", "005", "--reason", "superseded");
    const stopped = readFileSync(join(ws.root, ".sdd", "005-fifth", "change.md"), "utf8");
    assert.ok(/^status: "?stopped"?$/m.test(stopped) && stopped.includes("20-plan: { status: in-review }"), stopped);

    const r = runInProcess(["lint", "--json"], { cwd: ws.root });
    assert.ok(r.code === 0 || r.code === 1, r.stderr);
    const found = (JSON.parse(r.stdout) as { findings: Finding[] }).findings.filter((f) => f.code === "LINT-DEMO-001");
    assert.deepEqual(found.map((f) => f.path).sort(), [".sdd/003-coupon-codes/20-plan/plan.md", ".sdd/004-fourth/20-plan/10-strategy.md"]);
  });
});
