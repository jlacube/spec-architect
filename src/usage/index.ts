// API of the usage engine (C004-COMP-006, C004-ADR-003): `usageReport()` for `sdd usage`, `usageForGateEvent()` and
// `appendUsageEntry()` for the gate events, the Usage cell of an approval, and the figure forms of
// C004-IF-003 §8. Usage reading is decided first (setting.ts); while it is off no transcript path is resolved. The input
// of the pure stages is gathered here: the files of the period read (§2), the Gate logs, the one `git log` call.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CliError } from "../cli/errors.ts";
import { transcriptFolder } from "../io/paths.ts";
import { findRepositoryRoot } from "../io/repo-root.ts";
import { isoDate } from "../workspace/change.ts";
import { assignRequests, type Assignment } from "./assign.ts";
import { appendBaseline, baselineEntries } from "./baseline.ts";
import { buildEntry, closedBy, isoTime } from "./entry.ts";
import { type ChangeState, createdAt, folderBirth, gateLogRows, type GateRow, type GitHistory, readGitHistory, type RowTimes, stateAt, timeRows } from "./history.ts";
import { measure } from "./measures.ts";
import { namedChange, takesByState } from "./naming.ts";
import { type MainSessionFacts, type PromptFact, type ReadFacts, readTrace, readTranscripts, type Unreadable } from "./reader.ts";
import { appendEntries, type Figures, readRecord, type UsageEntry, type UsagePhase } from "./record.ts";
import { usageReadingOn } from "./setting.ts";
import { activeIntervals, eventsOfEntries, eventsOfRows, type GateEvent, type PhaseWindow, windowsAt, windowsOf } from "./windows.ts";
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

/** The figures of the open window of a change, which no entry closes yet. */
export interface OpenWindow {
  phase: PhaseWindow["phase"];
  kind: PhaseWindow["kind"];
  since: string;
  /** null when it was not measured (no transcript folder). */
  totals: Figures | null;
}

/** The unassigned figures since the last entry of the record. */
export interface Unassigned {
  since: string;
  totals: Figures | null;
}

export interface UsageReport {
  change: string;
  reading: boolean;
  appended: number;
  entries: UsageEntry[];
  open_window: OpenWindow | null;
  unassigned: Unassigned | null;
  // What follows is not part of `--json`.
  /** Whether a window is open cannot be told: a gate event or an opening has no time. */
  openUnknown: boolean;
  /** Record lines that do not parse or match C004-IF-002. */
  skipped: number;
  /** Files and lines that could not be read; null when no transcript was read. */
  unreadable: Unreadable | null;
  warnings: CliError[];
  /** The data of the `usage.read` event; null when no transcript was read. */
  read: ReturnType<typeof readTrace> | null;
}

const min = (times: readonly number[]): number | null => (times.length > 0 ? Math.min(...times) : null);

/**
 * What one command reads, and the changes of the workspace as the pure stages need them: Gate log rows, states, names and
 * windows. Each is derived only when a prompt or a revise call asks for it (C004-ADR-003 item 3), `git log` runs at most
 * once, and a file is read at most once over all passes (C004-IF-003 §2).
 */
class Workspace {
  readonly passes: ReadFacts[] = [];
  readonly #root: string;
  readonly #folder: string | null;
  readonly #record: readonly UsageEntry[];
  readonly #dirs = new Map<string, { dir: string; archived: boolean }>();
  readonly #rows = new Map<string, GateRow[]>();
  readonly #tried = new Set<string>();
  #git: GitHistory | null = null;
  #everyMain = false;
  // Derived from the main sessions read so far: emptied by each pass.
  #timed = new Map<string, RowTimes>();
  #names = new Map<PromptFact, string | null>();

  /** `folder` is the transcript folder, or null when it does not exist. */
  constructor(root: string, folder: string | null, record: readonly UsageEntry[]) {
    this.#root = root;
    this.#folder = folder;
    this.#record = record;
    for (const archived of [true, false]) {
      const base = archived ? join(root, ".sdd", "_archive") : join(root, ".sdd");
      if (!existsSync(base)) continue;
      for (const d of readdirSync(base, { withFileTypes: true })) if (d.isDirectory() && /^\d{3}-/.test(d.name)) this.#dirs.set(d.name.slice(0, 3), { dir: join(base, d.name), archived });
    }
  }

  get mains(): MainSessionFacts[] {
    return this.passes.flatMap((p) => p.mains);
  }

  get unreadable(): Unreadable {
    return { files: this.passes.reduce((n, p) => n + p.unreadable.files, 0), lines: this.passes.reduce((n, p) => n + p.unreadable.lines, 0) };
  }

  #read(o: { since: number | null; mainSessionsOnly?: boolean }): void {
    if (this.#folder === null) return;
    const pass = readTranscripts(this.#folder, { ...o, numbers: new Set(this.#dirs.keys()), skip: new Set(this.#tried) });
    this.passes.push(pass);
    for (const s of pass.sessions) this.#tried.add(s);
    this.#timed = new Map();
    this.#names = new Map();
  }

  /** Reads every main-session file whatever its modification time: the first exception of §2. */
  readEveryMain(): void {
    if (this.#everyMain) return;
    this.#everyMain = true;
    this.#read({ since: null, mainSessionsOnly: true });
  }

  /** Reads the files of the period from `since` on, then the main-session files that the two exceptions of §2 ask for. */
  readPeriod(since: number): void {
    this.#read({ since });
    if (this.#everyMain) return;
    // §4 item 3: the Revise and Stop rows of the day of a phase command without a number are timed from the files
    // modified since that day.
    const dated = new Set([...this.#dirs.keys()].flatMap((n) => this.rows(n).filter((r) => r.event !== "approval").map((r) => r.date)));
    const days = this.mains.flatMap((s) => s.prompts).filter((p) => takesByState(p) && dated.has(isoDate(new Date(p.time)))).map((p) => new Date(p.time).setHours(0, 0, 0, 0));
    const first = min(days);
    if (first !== null && first < since) this.#read({ since: first, mainSessionsOnly: true });
    if (this.#named().some((n) => this.needsEveryMain(n, since))) this.readEveryMain();
  }

  rows(nnn: string): GateRow[] {
    let rows = this.#rows.get(nnn);
    if (!rows) {
      const file = join(this.#dirs.get(nnn)?.dir ?? this.#root, "change.md");
      this.#rows.set(nnn, (rows = this.#dirs.has(nnn) && existsSync(file) ? gateLogRows(readFileSync(file, "utf8")) : []));
    }
    return rows;
  }

  #history(): GitHistory {
    return (this.#git ??= readGitHistory(this.#root));
  }

  /** The §9 times of the rows of a change, from the main sessions read so far. */
  timed(nnn: string): RowTimes {
    let t = this.#timed.get(nnn);
    if (!t) this.#timed.set(nnn, (t = timeRows(nnn, this.rows(nnn), this.#history(), this.mains)));
    return t;
  }

  #state(nnn: string, t: number): ChangeState {
    const { dir, archived } = this.#dirs.get(nnn)!;
    return stateAt({ rows: this.rows(nnn), times: this.timed(nnn).times, created: createdAt(this.#history().added.get(nnn), folderBirth(dir)), archived }, t);
  }

  /** `namedChange()` on this workspace. */
  readonly nameOf = (p: PromptFact): string | null => {
    let name = this.#names.get(p);
    if (name === undefined) this.#names.set(p, (name = namedChange(p, this.#dirs.keys(), (nnn, t) => this.#state(nnn, t))));
    return name;
  };

  /** The changes that a prompt or a gate call of the files read names. */
  #named(): string[] {
    const names = this.mains.flatMap((s) => [...s.prompts.map(this.nameOf), ...s.shellCalls.map((c) => c.change)]);
    return [...new Set(names.filter((n): n is string => n !== null && this.#dirs.has(n)))];
  }

  #entries(nnn: string): UsageEntry[] {
    return this.#record.filter((e) => e.change === `CHG-${nnn}`);
  }

  /** The rows of a change without an entry. Entries and rows are matched from the last one on, by phase, event and day. */
  #withoutEntry(nnn: string): Set<GateRow> {
    const rows = this.rows(nnn);
    const left = new Set(rows);
    let end = rows.length;
    for (const e of this.#entries(nnn).reverse()) {
      const at = rows.slice(0, end).map((r) => r.phase === e.phase && r.event === e.event && r.date === isoDate(new Date(e.time))).lastIndexOf(true);
      if (at < 0) continue;
      left.delete(rows[at]!);
      end = at;
    }
    return left;
  }

  /**
   * The gate events of a change (§5.1, §7): those of its entries, and for a row without an entry its §9 time when it has
   * one; for a change without entries those of its rows, or null when §9 cannot time every one.
   */
  events(nnn: string): GateEvent[] | null {
    const entries = this.#entries(nnn);
    const rows = this.rows(nnn);
    if (entries.length === 0) {
      if (rows.length === 0) return [];
      const t = this.timed(nnn);
      return t.failure === null ? eventsOfRows(rows, t.times) : null;
    }
    const left = this.#withoutEntry(nnn);
    if (left.size === 0) return eventsOfEntries(entries);
    const { times } = this.timed(nnn);
    const extra = rows.flatMap((r, i) => (left.has(r) ? (eventsOfRows([r], [times[i] ?? null]) ?? []) : []));
    return [...eventsOfEntries(entries), ...extra].sort((a, b) => a.time - b.time);
  }

  /** The opening of `00-ideation` that the record gives. */
  #recordedIdeation(nnn: string): number | null {
    const e = this.#entries(nnn).find((x) => x.phase === "00-ideation" && x.kind === "first pass" && x.window_opened !== null);
    return e ? Date.parse(e.window_opened!) : null;
  }

  /**
   * True when the windows of a change that reach past `since` need main sessions from before it: the opening of its
   * `00-ideation`, or the time of a Revise or Stop row without an entry.
   */
  needsEveryMain(nnn: string, since: number): boolean {
    const left = this.#withoutEntry(nnn);
    if ([...left].some((r) => r.event !== "approval")) return true;
    const events = this.events(nnn);
    if (events === null || this.#recordedIdeation(nnn) !== null) return false;
    const approved = events.find((e) => e.phase === "00-ideation" && e.event === "approval");
    return approved === undefined || approved.time > since;
  }

  /** The windows of a change; with `next`, the gate event under way applied after its earlier events (§7). */
  windows(nnn: string, next: GateEvent | null = null): PhaseWindow[] {
    const events = this.events(nnn);
    if (events === null) return [];
    const prompts = this.mains.flatMap((s) => s.prompts).filter((p) => p.command === "/architect:ideate" && this.nameOf(p) === nnn);
    return windowsOf(next ? [...events, next] : events, this.#recordedIdeation(nnn) ?? min(prompts.map((p) => p.time)));
  }

  /** Assigns the requests of the files read; `windows` are those of `nnn`, the same objects that the result refers to. */
  assign(nnn: string, windows: readonly PhaseWindow[]): Assignment {
    const all = new Map<string, readonly PhaseWindow[]>(this.#named().filter((n) => n !== nnn).map((n) => [n, this.windows(n)]));
    all.set(nnn, windows);
    return assignRequests({ mains: this.mains, dispatches: this.passes.flatMap((p) => p.dispatches) }, this.nameOf, all);
  }
}

/** The window that the next gate event of a change closes: the active one; none after a Stop, which no event follows (§7). */
const openWindow = (events: readonly GateEvent[] | null, windows: readonly PhaseWindow[], now: number): PhaseWindow | null =>
  events?.at(-1)?.event === "stop" ? null : windowsAt(windows, now).active;

const lastTime = (entries: readonly UsageEntry[]): number | null => (entries.length > 0 ? Math.max(...entries.map((e) => Date.parse(e.time))) : null);

/**
 * `sdd usage <NNN>` (C004-IF-001): the change's entries from the record. With usage reading on, a change without entries
 * first gets its baseline entries, all or none (C004-IF-003 §9), and the open window and the unassigned figures since the
 * last entry are measured. With usage reading off it opens no transcript and appends nothing. `change` is `CHG-<NNN>`.
 */
export function usageReport(root: string, change: string, env: Readonly<Record<string, string | undefined>>): UsageReport {
  const reading = usageReadingOn(root);
  const { entries: record, skipped } = readRecord(root);
  const report: UsageReport = { change, reading, appended: 0, entries: record.filter((e) => e.change === change), open_window: null, unassigned: null, openUnknown: false, skipped, unreadable: null, warnings: [], read: null };
  if (!reading) return report;
  const started = performance.now();
  const now = Date.now();
  const nnn = change.slice("CHG-".length);
  const folder = transcriptFolder(env, findRepositoryRoot(root));
  const w = new Workspace(root, existsSync(folder) ? folder : null, record);

  if (!existsSync(folder)) {
    report.warnings.push(new CliError("WARN-CLI-002", { folder }));
    const events = w.events(nnn);
    const open = openWindow(events, w.windows(nnn), now);
    if (open) report.open_window = { phase: open.phase, kind: open.kind, since: isoTime(open.opened), totals: null };
    else report.openUnknown = events === null || (events.at(-1)?.event !== "stop" && w.needsEveryMain(nnn, now));
    const last = lastTime(record);
    if (last !== null) report.unassigned = { since: isoTime(last), totals: null };
    return report;
  }

  // The period read (§2): from the opening of the windows measured, or the last entry when that is earlier, to now.
  const baseline = report.entries.length === 0;
  if (baseline || w.needsEveryMain(nnn, now)) w.readEveryMain();
  const before = w.windows(nnn);
  const measured = baseline ? before : [openWindow(w.events(nnn), before, now)].filter((x) => x !== null);
  w.readPeriod(min([...measured.map((x) => x.opened), lastTime(record)].filter((t) => t !== null)) ?? now);

  const windows = w.windows(nnn);
  const assignment = w.assign(nnn, windows);
  report.unreadable = w.unreadable;
  let last = lastTime(record);
  if (baseline) {
    const b = baselineEntries({ change: nnn, rows: w.rows(nnn), timed: w.timed(nnn), windows, assignment, record, unreadable: w.unreadable });
    if (b.entries === null) report.warnings.push(new CliError("WARN-CLI-004", { NNN: nnn, reason: b.reason }));
    else {
      report.appended = appendBaseline(root, change, b.entries);
      const after = readRecord(root).entries;
      report.entries = after.filter((e) => e.change === change);
      last = lastTime(after);
    }
  }
  const events = w.events(nnn);
  const open = openWindow(events, windows, now);
  if (open) {
    const set = assignment.requests.filter((r) => r.window === open);
    report.open_window = { phase: open.phase, kind: open.kind, since: isoTime(open.opened), totals: measure(set, assignment.activity, activeIntervals(open, windows, now)).totals };
  } else report.openUnknown = events === null;
  if (last !== null) {
    const since = last;
    const set = assignment.requests.filter((r) => r.window === null && r.request.time > since);
    report.unassigned = { since: isoTime(since), totals: measure(set, assignment.activity, [[since, now]]).totals };
  }
  report.read = readTrace(w.passes, performance.now() - started);
  return report;
}

/** A gate event under way: the change number, the phase of the entry, the event and, for a revise, the kind it opens. */
export interface GateEventInput {
  change: string;
  phase: UsageEntry["phase"];
  event: UsageEntry["event"];
  opens?: "correction" | "revision";
}

export interface GateUsage {
  entry: UsageEntry;
  /** WARN-CLI-002 when the transcript folder is missing. */
  warnings: CliError[];
  /** The data of the `usage.read` event; null when no transcript was read. */
  read: ReturnType<typeof readTrace> | null;
}

/**
 * Step 2 of a gate event (C004-IF-001, Gate events; C004-ADR-003 item 4): the usage entry of the event at `now`, or null
 * while usage reading is off, in which case no transcript path is resolved (C004-REQ-102). A missing transcript folder
 * gives an entry with null figures and WARN-CLI-002; an unreadable transcript or line is counted in the entry.
 */
export function usageForGateEvent(root: string, input: GateEventInput, env: Readonly<Record<string, string | undefined>>, now: number = Date.now()): GateUsage | null {
  if (!usageReadingOn(root)) return null;
  const started = performance.now();
  const { entries: record } = readRecord(root);
  const folder = transcriptFolder(env, findRepositoryRoot(root));
  const present = existsSync(folder);
  const w = new Workspace(root, present ? folder : null, record);
  const event: GateEvent = { phase: input.phase, event: input.event, time: now, opens: input.event === "revise" ? (input.opens ?? "revision") : null };
  const nnn = input.change;
  if (!present) {
    const entry = buildEntry({ change: nnn, event, baseline: false, windows: w.windows(nnn, event), assignment: null, earlier: record, unreadable: { files: 0, lines: 0 } });
    return { entry, warnings: [new CliError("WARN-CLI-002", { folder })], read: null };
  }
  // The period read (§2): from the opening of the window that the event closes, or the last entry when that is earlier.
  if (w.needsEveryMain(nnn, now)) w.readEveryMain();
  const closed = closedBy(w.windows(nnn, event), event);
  w.readPeriod(min([closed?.opened ?? null, lastTime(record)].filter((t) => t !== null)) ?? now);
  const windows = w.windows(nnn, event);
  const entry = buildEntry({ change: nnn, event, baseline: false, windows, assignment: w.assign(nnn, windows), earlier: record, unreadable: w.unreadable });
  return { entry, warnings: [], read: readTrace(w.passes, performance.now() - started) };
}

/**
 * The open window of `phase` at `now`, the active one or one that an earlier phase suspends (C021-REQ-101; C021-IF-002 §2);
 * none after a Stop, which no event follows (C021-IF-002 §4).
 */
const openWindowOf = (events: readonly GateEvent[] | null, windows: readonly PhaseWindow[], phase: UsagePhase, now: number): PhaseWindow | null => {
  if (events?.at(-1)?.event === "stop") return null;
  const { active, suspended } = windowsAt(windows, now);
  return [active, ...suspended].find((x) => x?.phase === phase) ?? null;
};

/**
 * The open window of `phase` of a change measured at `now` (C004-ADR-003 item 2, for the estimator and `gate show`), or null
 * while usage reading is off. The window is the active one or a suspended one (C021-REQ-101); its figures are those of its
 * own active intervals. Reads only the transcripts of that window's period; `window` is null when the phase has no open
 * window or that cannot be told. A missing transcript folder gives the window with null totals and WARN-CLI-002. `sdd usage`
 * and the gate events keep the active window (`openWindow`).
 */
export function openWindowFigures(root: string, nnn: string, phase: UsagePhase, env: Readonly<Record<string, string | undefined>>, now: number = Date.now()): { window: OpenWindow | null; warnings: CliError[] } | null {
  if (!usageReadingOn(root)) return null;
  const { entries: record } = readRecord(root);
  const folder = transcriptFolder(env, findRepositoryRoot(root));
  const present = existsSync(folder);
  const w = new Workspace(root, present ? folder : null, record);
  const shape = (o: PhaseWindow, totals: Figures | null): OpenWindow => ({ phase: o.phase, kind: o.kind, since: isoTime(o.opened), totals });
  if (!present) {
    const o = openWindowOf(w.events(nnn), w.windows(nnn), phase, now);
    return { window: o && shape(o, null), warnings: [new CliError("WARN-CLI-002", { folder })] };
  }
  if (w.needsEveryMain(nnn, now)) w.readEveryMain();
  const first = openWindowOf(w.events(nnn), w.windows(nnn), phase, now);
  if (!first) return { window: null, warnings: [] };
  w.readPeriod(first.opened);
  const windows = w.windows(nnn);
  const o = openWindowOf(w.events(nnn), windows, phase, now);
  if (!o) return { window: null, warnings: [] };
  const assignment = w.assign(nnn, windows);
  return { window: shape(o, measure(assignment.requests.filter((r) => r.window === o), assignment.activity, activeIntervals(o, windows, now)).totals), warnings: [] };
}

/** Step 4 of a gate event: appends the entry; on failure WARN-CLI-003, the gate event standing (C004-CON-01). */
export function appendUsageEntry(root: string, entry: UsageEntry): CliError | null {
  try {
    appendEntries(root, [entry]);
    return null;
  } catch (e) {
    const detail = e instanceof CliError ? e.message : e instanceof Error ? e.message : String(e);
    return new CliError("WARN-CLI-003", { detail: detail.replace(/\s+/g, " ").trim() });
  }
}

/**
 * The Usage cell of an approval (C004-IF-005 §2): the measured figures of the window it closes when that window holds at
 * least one request, else null (the caller writes the `--usage` text or `unavailable`).
 */
export function usageCell(entry: UsageEntry | null): string | null {
  const f = entry?.totals;
  if (!f || f.requests === 0) return null;
  return `total ${group(f.total)} · cache reads ${group(f.cache_reads)} · output ${group(f.output)} · working time ${formatDuration(f.working_time)}`;
}

/** The human lines of a report (C004-IF-001, Output `usage`). */
export function usageLines(r: UsageReport): string[] {
  const lines = [`Usage ${r.change} — usage reading ${r.reading ? "on" : "off"}`, ...r.entries.map(formatEntry)];
  if (!r.reading) lines.push("open window: not measured (usage reading off)");
  else if (r.open_window) lines.push(`open window ${r.open_window.phase} (${r.open_window.kind}) since ${formatTime(r.open_window.since)}: ${formatFigures(r.open_window.totals)}`);
  else lines.push(r.openUnknown ? "open window: not measured" : "no open window");
  if (r.unassigned) lines.push(`unassigned since ${formatTime(r.unassigned.since)}: ${formatFigures(r.unassigned.totals)}`);
  if (r.unreadable) lines.push(`unreadable: ${r.unreadable.files} files · ${r.unreadable.lines} lines`);
  if (r.skipped > 0) lines.push(`record lines skipped: ${r.skipped}`);
  if (r.appended > 0) lines.push(`appended: ${r.appended} baseline entries`);
  return lines;
}

/** The `--json` document of a report. */
export function usageJson(r: UsageReport): Record<string, unknown> {
  return { change: r.change, reading: r.reading, appended: r.appended, entries: r.entries, open_window: r.open_window, unassigned: r.unassigned };
}
