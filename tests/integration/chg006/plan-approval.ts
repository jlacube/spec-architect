// Lite plans rewritten and approved for C006-TS-108 … 111 (C006-REQ-103, C006-REQ-104): the fixture change 004
// of `liteChange()` stores the approval of its default plan, so every rewritten plan gets its own approval here.
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { phaseHash, recordApproval } from "../../../src/gate/hash.ts";
import { runBundled } from "../cli/helpers.ts";
import { changeMd } from "../workspace-fixtures.ts";
import { litePlan } from "../chg005/lite-fixture.ts";
import { placementCase, type PlacementCase } from "../chg005/report-placement.ts";

/** Writes `plan` as the `20-plan/plan.md` of the lite change 004 in `dir` and records the approval of that text. */
export function approvePlan(dir: string, plan: string): void {
  writeFileSync(join(dir, "20-plan", "plan.md"), plan);
  const { hash } = phaseHash(dir, "20-plan");
  writeFileSync(
    join(dir, "change.md"),
    changeMd({
      nnn: "004",
      title: "x",
      profile: "lite",
      phase: "20-plan",
      phases: {
        "00-ideation": { status: "approved" },
        "10-spec": { status: "approved" },
        "20-plan": { status: "approved", approved_hash: hash, approved_at: "2026-11-17", approved_by: "p01" },
      },
    }),
  );
  assert.equal(recordApproval(dir, "20-plan", "2026-11-17").hash, hash);
}

/** The task section C004-T-002 of C006-TS-108, without its tail. */
const T002 = ["### C004-T-002 — CSV download", "- **Status:** in-progress", "- **Done when:**", "  - [ ] CSV rows written"];

/** The plan of C006-TS-108: `litePlan()` up to C004-T-002, its section and `tail`, with or without a final line feed. */
export function planEndingWith(tail: readonly string[], finalLineFeed: boolean): string {
  const base = litePlan();
  const prefix = base.slice(0, base.indexOf("### C004-T-002"));
  return prefix + [...T002, ...tail].join("\n") + (finalLineFeed ? "\n" : "");
}

/** The hash that `sdd hash 004 20-plan` prints. */
export function planHash(root: string): string {
  const r = runBundled(["hash", "004", "20-plan"], { cwd: root });
  assert.equal(r.code, 0, r.stderr);
  return r.stdout.trim();
}

/** The heading line that follows the task section C004-T-001 in `mappingCase()`. */
export const MAPPING = "## Test mapping";

/** The approved plan of C006-TS-110: the task section C004-T-001 followed by the heading line `## Test mapping`. */
export function mappingCase(): PlacementCase & { dir: string } {
  const c = placementCase(["### C004-T-001 — CSV export", "- **Status:** todo", "- **Done when:**", "  - [ ] CSV rows written"], "mapping");
  try {
    const dir = join(c.planPath, "..", "..");
    approvePlan(dir, c.before.join("\n"));
    return { ...c, dir };
  } catch (e) {
    c.cleanup();
    throw e;
  }
}

/** Inserts `line` directly before the heading line `## Test mapping` of the plan of `c`. */
export function insertBeforeMapping(c: PlacementCase, line: string): void {
  const at = c.before.indexOf(MAPPING);
  assert.ok(at > 0);
  writeFileSync(c.planPath, [...c.before.slice(0, at), line, ...c.before.slice(at)].join("\n"));
}
