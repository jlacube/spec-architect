// API of the usage engine (C004-COMP-006, C004-ADR-003): `usageReport()` for `sdd usage`, and the figure forms of
// C004-IF-003 §8. Usage reading is decided first (setting.ts); while it is off no transcript path is resolved.
import { usageReadingOn } from "./setting.ts";
import { readRecord, type Figures, type UsageEntry } from "./record.ts";

const group = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** `<h> h <mm> min`, under one hour `<m> min`, under one minute `<s> s`; rounded down (C004-IF-003 §8). */
export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  return `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")} min`;
}

/** Local `YYYY-MM-DD HH:MM` of an ISO time. */
export function formatTime(iso: string): string {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** The figures in the order of C004-IF-003 §8, or `not measured`. */
export function formatFigures(f: Figures | null): string {
  if (f === null) return "not measured";
  return [
    `total ${group(f.total)}`,
    `input ${group(f.input)}`,
    `cache creation ${group(f.cache_creation)}`,
    `cache reads ${group(f.cache_reads)}`,
    `output ${group(f.output)}`,
    `working time ${formatDuration(f.working_time)}`,
    `sdd calls ${group(f.sdd_calls)}`,
    `requests ${group(f.requests)}`,
  ].join(" · ");
}

/** The entry line of `sdd usage` (C004-IF-003 §8). */
export function formatEntry(e: UsageEntry): string {
  const head = `${formatTime(e.time)} ${e.phase} ${e.event}`;
  if (e.window_opened === null) {
    return e.event === "revise" ? `${head}: opens ${e.opens}` : `${head}: closes no window`;
  }
  const opens = e.event === "revise" ? ` · opens ${e.opens}` : "";
  return `${head} (${e.kind})${e.baseline ? " baseline" : ""}: ${formatFigures(e.totals)}${opens}`;
}

export interface UsageReport {
  change: string;
  reading: boolean;
  appended: number;
  entries: UsageEntry[];
  open_window: Record<string, unknown> | null;
  unassigned: Record<string, unknown> | null;
  /** Record lines that do not parse or match C004-IF-002 (not part of `--json`). */
  skipped: number;
}

/**
 * `sdd usage <NNN>` (C004-IF-001): the change's entries from the record. With usage reading off it opens no
 * transcript and appends nothing. `change` is `CHG-<NNN>`.
 */
export function usageReport(root: string, change: string): UsageReport {
  const reading = usageReadingOn(root);
  const record = readRecord(root);
  const entries = record.entries.filter((e) => e.change === change);
  return { change, reading, appended: 0, entries, open_window: null, unassigned: null, skipped: record.skipped };
}

/** The human lines of a report (C004-IF-001, Output `usage`). */
export function usageLines(r: UsageReport): string[] {
  const lines = [`Usage ${r.change} — usage reading ${r.reading ? "on" : "off"}`, ...r.entries.map(formatEntry)];
  if (!r.reading) lines.push("open window: not measured (usage reading off)");
  if (r.skipped > 0) lines.push(`record lines skipped: ${r.skipped}`);
  if (r.appended > 0) lines.push(`appended: ${r.appended} baseline entries`);
  return lines;
}

/** The `--json` document of a report. */
export function usageJson(r: UsageReport): Record<string, unknown> {
  return { change: r.change, reading: r.reading, appended: r.appended, entries: r.entries, open_window: r.open_window, unassigned: r.unassigned };
}
