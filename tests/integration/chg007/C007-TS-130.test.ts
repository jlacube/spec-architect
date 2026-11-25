// C007-TC-021 — verifies C007-TS-130 (C007-AC-115.1, C007-REQ-115): evidence of a demo of the archive itself.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { archive, archivePlan, hash, record, runTexts, TRANSCRIPT } from "./archive-plan.ts";
import { taskPath, withPlan } from "./full-plan.ts";
import type { Profile } from "./gate-plan.ts";
import { PLAN } from "./lite-plan.ts";
import { outline } from "./outline.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full"] },
  { cells: ["lite"] },
];

outline("C007-TS-130", ROWS, ({ cells }) => {
  const profile = cells[0] as Profile;
  withPlan(archivePlan(profile, true), (ws) => {
    const { archived, approved } = archive(ws);
    record(ws, "docs/demos/002-csv-export/C002-T-006/transcript.txt", TRANSCRIPT);
    const md = readFileSync(join(archived, "change.md"), "utf8");
    assert.ok(md.includes(approved), "the archive keeps the approved hash");
    assert.equal(hash(ws), approved);
    const plan = readFileSync(join(archived, ...(profile === "full" ? taskPath(6) : PLAN).split("/")), "utf8");
    const { step } = runTexts(6, { archive: true });
    assert.ok(plan.includes(step) && step.includes("`docs/demos/002-csv-export/C002-T-006/`"), step);
    assert.match(step, /^- Demo run \(optional\), after the step that runs sdd archive:/);
  });
});
