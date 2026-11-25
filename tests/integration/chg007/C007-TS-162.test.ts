// C007-TC-017 — verifies C007-TS-162 (C007-AC-113.1, C007-REQ-113): archive without the optional demo run of the archive itself.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { archive, archivePlan } from "./archive-plan.ts";
import { withPlan } from "./full-plan.ts";
import type { Profile } from "./gate-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full"] },
  { cells: ["lite"] },
];

outline("C007-TS-162", ROWS, ({ cells }) => {
  withPlan(archivePlan(cells[0] as Profile, true), (ws) => {
    assert.equal(existsSync(join(ws.root, "docs")), false);
    const { out, archived } = archive(ws);
    assert.ok(existsSync(archived));
    assert.ok(!/docs\/demos|demo/i.test(out), out);
  });
});
