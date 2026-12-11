// Review baselines of a change (C004-REQ-403, C004-IF-004 §1): `<change>/review-baseline.json`, the per-ID content hashes of a
// phase as they were at a critique. A state file at the change root: in no phase hash, and the gate engine never reads it.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { writeTextAtomic } from "../io/atomic.ts";
import { isoTime } from "../usage/entry.ts";
import { idHashes, PHASES } from "./hash.ts";

export const REVIEW_BASELINE_FILE = "review-baseline.json";

export interface ReviewBaseline {
  /** ISO 8601 with the local offset, to the second. */
  recorded_at: string;
  ids: Record<string, string>;
}

export function readReviewBaselines(changeDir: string): Record<string, ReviewBaseline> {
  const p = join(changeDir, REVIEW_BASELINE_FILE);
  return existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as Record<string, ReviewBaseline>) : {};
}

/** Stores the review baseline of a phase in place of its earlier one; the records of the other phases stay. */
export function recordReviewBaseline(changeDir: string, phase: string, now: Date = new Date()): ReviewBaseline {
  const record: ReviewBaseline = { recorded_at: isoTime(Math.floor(now.getTime() / 1000) * 1000), ids: idHashes(changeDir, phase) };
  const all = { ...readReviewBaselines(changeDir), [phase]: record };
  const ordered = Object.fromEntries(PHASES.filter((p) => p in all).map((p) => [p, all[p]]));
  writeTextAtomic(join(changeDir, REVIEW_BASELINE_FILE), JSON.stringify(ordered, null, 2) + "\n");
  return record;
}
