// C007-TC-019 — verifies C007-TS-128 (C007-AC-115.1, C007-REQ-115): evidence recorded after G3.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { approvedHash, evidencePlan, hash, PNG, record, TRANSCRIPT } from "./archive-plan.ts";
import { taskPath, withPlan } from "./full-plan.ts";
import { ok, phaseStatus, type Profile } from "./gate-plan.ts";
import { PLAN } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full", "a 40-line transcript", "docs/demos/002-csv-export/C002-T-003/transcript.txt"] },
  { cells: ["full", "a PNG screenshot", "docs/demos/002-csv-export/C002-T-003/screenshot.png"] },
  { cells: ["lite", "a 40-line transcript", "docs/demos/002-csv-export/C002-T-003/transcript.txt"] },
  { cells: ["lite", "a PNG screenshot", "docs/demos/002-csv-export/C002-T-003/screenshot.png"] },
  { cells: ["full", "a 40-line transcript, the place that the demo-run step names", "evidence/export/transcript.txt"] },
];

outline("C007-TS-128", ROWS, ({ cells }) => {
  const [profile, evidence, file] = cells as [Profile, string, string];
  const folder = file.slice(0, file.lastIndexOf("/") + 1);
  withPlan(evidencePlan(profile, folder), (ws) => {
    assert.ok(ws.read(profile === "full" ? taskPath(3) : PLAN).includes(`record the transcript or the screenshot in \`${folder}\``));
    const before = hash(ws);
    assert.equal(before, approvedHash(ws));
    record(ws, file, evidence.includes("PNG") ? PNG : TRANSCRIPT);
    assert.ok(existsSync(join(ws.root, ...file.split("/"))));
    assert.equal(hash(ws), before);
    ok(ws, "stale", "check", "002");
    assert.equal(phaseStatus(ws), "approved");
  });
});
