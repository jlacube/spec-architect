// C007-TC-022 — verifies C007-TS-155 (C007-AC-115.1, C007-REQ-115): evidence recorded before the archive stays where it is.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { approvedHash, archive, archivePlan, hash, record, TRANSCRIPT } from "./archive-plan.ts";
import { withPlan } from "./full-plan.ts";
import type { Profile } from "./gate-plan.ts";
import { outline } from "./outline.ts";

const FILE = "docs/demos/002-csv-export/C002-T-005/transcript.txt";

const ROWS: { cells: string[] }[] = [
  { cells: ["full"] },
  { cells: ["lite"] },
];

outline("C007-TS-155", ROWS, ({ cells }) => {
  withPlan(archivePlan(cells[0] as Profile, false), (ws) => {
    record(ws, FILE, TRANSCRIPT);
    assert.equal(hash(ws), approvedHash(ws));
    const before = readFileSync(join(ws.root, ...FILE.split("/")));
    const { archived, approved } = archive(ws);
    assert.ok(readFileSync(join(ws.root, ...FILE.split("/"))).equals(before));
    assert.ok(readFileSync(join(archived, "change.md"), "utf8").includes(approved));
    assert.equal(hash(ws), approved);
  });
});
