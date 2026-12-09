// The usage record `.sdd/usage.jsonl` (C004-IF-002, C004-IF-003 §7): one entry per line in append order. Readers skip
// and count a line that does not parse or does not match C004-IF-002; an append rewrites the file atomically with every
// earlier line byte for byte and the new line last (C004-INV-02, C001-REQ-126). No other module writes the file.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { writeFileAtomic } from "../io/atomic.ts";

export const RECORD_FILE = "usage.jsonl";

export const PHASES_USAGE = ["00-ideation", "10-spec", "20-plan"] as const;
export const EVENTS = ["approval", "revise", "stop"] as const;
export const KINDS_USAGE = ["first pass", "correction", "revision"] as const;
export const ROLES = [
  "main",
  "sdd-researcher",
  "sdd-cartographer",
  "sdd-options-analyst",
  "sdd-spec-writer",
  "sdd-test-designer",
  "sdd-architect",
  "sdd-planner",
  "sdd-critic",
  "sdd-auditor",
  "other",
] as const;

export type UsagePhase = (typeof PHASES_USAGE)[number];
export type UsageEvent = (typeof EVENTS)[number];
export type RevisionKind = (typeof KINDS_USAGE)[number];
export type Role = (typeof ROLES)[number];

export interface Figures {
  total: number;
  input: number;
  cache_creation: number;
  cache_reads: number;
  output: number;
  working_time: number;
  sdd_calls: number;
  requests: number;
}

export type RoleFigures = Omit<Figures, "working_time">;

export interface UsageEntry {
  schema: 1;
  change: string;
  phase: UsagePhase;
  event: UsageEvent;
  time: string;
  kind: RevisionKind | null;
  opens: "correction" | "revision" | null;
  baseline: boolean;
  host: "claude-code";
  window_opened: string | null;
  totals: Figures | null;
  by_role: Partial<Record<Role, RoleFigures>> | null;
  unassigned: Figures | null;
  unreadable: { files: number; lines: number };
}

const KEYS = ["schema", "change", "phase", "event", "time", "kind", "opens", "baseline", "host", "window_opened", "totals", "by_role", "unassigned", "unreadable"];
const FIGURE_KEYS = ["total", "input", "cache_creation", "cache_reads", "output", "working_time", "sdd_calls", "requests"];
const ROLE_KEYS = FIGURE_KEYS.filter((k) => k !== "working_time");

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isCount = (v: unknown) => Number.isSafeInteger(v) && (v as number) >= 0;
const hasExactly = (o: Record<string, unknown>, keys: string[]) => Object.keys(o).length === keys.length && keys.every((k) => k in o);
/** ISO 8601 date and time with an offset (RFC 3339 `date-time`). */
const isDateTime = (v: unknown) =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(v) && !Number.isNaN(Date.parse(v));
const isFigures = (v: unknown, keys = FIGURE_KEYS) => isObject(v) && hasExactly(v, keys) && keys.every((k) => isCount(v[k]));

/** True when `v` matches C004-IF-002 (`usage-entry.schema.json`). */
export function isUsageEntry(v: unknown): v is UsageEntry {
  if (!isObject(v) || !hasExactly(v, KEYS)) return false;
  if (v["schema"] !== 1 || v["host"] !== "claude-code" || typeof v["baseline"] !== "boolean") return false;
  if (typeof v["change"] !== "string" || !/^CHG-\d{3}$/.test(v["change"])) return false;
  if (!(PHASES_USAGE as readonly unknown[]).includes(v["phase"]) || !(EVENTS as readonly unknown[]).includes(v["event"])) return false;
  if (!isDateTime(v["time"])) return false;
  if (v["kind"] !== null && !(KINDS_USAGE as readonly unknown[]).includes(v["kind"])) return false;
  const opens = v["opens"];
  if (v["event"] === "revise" ? opens !== "correction" && opens !== "revision" : opens !== null) return false;
  if (v["window_opened"] !== null && !isDateTime(v["window_opened"])) return false;
  if (v["totals"] !== null && !isFigures(v["totals"])) return false;
  if (v["unassigned"] !== null && !isFigures(v["unassigned"])) return false;
  const byRole = v["by_role"];
  if (byRole !== null) {
    if (!isObject(byRole)) return false;
    for (const [role, f] of Object.entries(byRole)) {
      if (!(ROLES as readonly string[]).includes(role) || !isFigures(f, ROLE_KEYS)) return false;
      if (role === "main" && (f as Record<string, unknown>)["sdd_calls"] !== 0) return false;
    }
  }
  const u = v["unreadable"];
  if (!isObject(u) || !hasExactly(u, ["files", "lines"]) || !isCount(u["files"]) || !isCount(u["lines"])) return false;
  if (v["window_opened"] === null && (v["kind"] !== null || v["totals"] !== null)) return false;
  if (v["totals"] === null && byRole !== null) return false;
  return true;
}

export interface UsageRecord {
  entries: UsageEntry[];
  /** Lines that do not parse or do not match C004-IF-002 (empty lines are not counted). */
  skipped: number;
}

export const recordPath = (root: string) => join(root, ".sdd", RECORD_FILE);

/** Reads the record; a missing file is an empty record. */
export function readRecord(root: string): UsageRecord {
  const file = recordPath(root);
  if (!existsSync(file)) return { entries: [], skipped: 0 };
  const entries: UsageEntry[] = [];
  let skipped = 0;
  for (const raw of readFileSync(file, "utf8").split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line.trim() === "") continue;
    let v: unknown;
    try {
      v = JSON.parse(line);
    } catch {
      skipped++;
      continue;
    }
    if (isUsageEntry(v)) entries.push(v);
    else skipped++;
  }
  return { entries, skipped };
}

/** One record line: the entry's JSON with its keys in schema order. */
export function entryLine(e: UsageEntry): string {
  return JSON.stringify(Object.fromEntries(KEYS.map((k) => [k, (e as unknown as Record<string, unknown>)[k]])));
}

/**
 * Appends entries in the given order: one atomic rewrite with the earlier bytes unchanged and the new lines last
 * (an LF is added first when the file does not end with one). Throws AtomicWriteError on failure; nothing is changed.
 */
export function appendEntries(root: string, entries: readonly UsageEntry[]): void {
  if (entries.length === 0) return;
  const file = recordPath(root);
  const before = existsSync(file) ? readFileSync(file) : Buffer.alloc(0);
  const sep = before.length > 0 && before[before.length - 1] !== 0x0a ? "\n" : "";
  const added = Buffer.from(sep + entries.map((e) => entryLine(e) + "\n").join(""), "utf8");
  writeFileAtomic(file, Buffer.concat([before, added]));
}
