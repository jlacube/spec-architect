// Baseline entries of a past change (C004-IF-003 §9, C004-ADR-003 `baseline.ts` row): one entry per row of its Gate log,
// all of them or none, with the reason of WARN-CLI-004 when there are none. `baselineEntries()` is pure;
// `appendBaseline()` is the guarded append: a change with entries is never recomputed (Q-baseline-01).
import type { Assignment } from "./assign.ts";
import { buildEntry } from "./entry.ts";
import type { GateRow, RowTimes } from "./history.ts";
import type { Unreadable } from "./reader.ts";
import { appendEntries, readRecord, type UsageEntry } from "./record.ts";
import { eventsOfRows, type PhaseWindow } from "./windows.ts";

export const NO_REQUEST = "no request of it was found in the session transcripts";

export interface BaselineInput {
  /** The change number. */
  change: string;
  rows: readonly GateRow[];
  /** The times of the rows, or why there are none (`timeRows()`). */
  timed: RowTimes;
  /** The windows of the change, the same objects that `assignment` was made with. */
  windows: readonly PhaseWindow[];
  assignment: Assignment;
  /** The entries of the record, of other changes only. */
  record: readonly UsageEntry[];
  unreadable: Unreadable;
}

export type Baseline = { entries: UsageEntry[]; reason: null } | { entries: null; reason: string };

/** The baseline entries in time order, or the `<reason>` of WARN-CLI-004. A change without a gate event has none to compute. */
export function baselineEntries(i: BaselineInput): Baseline {
  if (i.rows.length === 0) return { entries: [], reason: null };
  if (i.timed.failure !== null) return { entries: null, reason: i.timed.failure };
  const windows = new Set(i.windows);
  if (!i.assignment.requests.some((r) => r.window !== null && windows.has(r.window))) return { entries: null, reason: NO_REQUEST };
  const entries: UsageEntry[] = [];
  for (const event of eventsOfRows(i.rows, i.timed.times)!)
    entries.push(buildEntry({ change: i.change, event, baseline: true, windows: i.windows, assignment: i.assignment, earlier: [...i.record, ...entries], unreadable: i.unreadable }));
  return { entries, reason: null };
}

/**
 * Appends the baseline entries of `change` (`CHG-<NNN>`) in one atomic rewrite, unless the record holds an entry of the
 * change by now; returns the number of entries appended.
 */
export function appendBaseline(root: string, change: string, entries: readonly UsageEntry[]): number {
  if (readRecord(root).entries.some((e) => e.change === change)) return 0;
  appendEntries(root, entries);
  return entries.length;
}
