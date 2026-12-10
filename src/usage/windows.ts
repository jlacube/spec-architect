// Phase windows of a change (C004-IF-003 §5.1, §5.2 and §7, C004-ADR-003 `windows.ts` row; glossary delta, Phase window).
// Pure: the gate events of one change — its record entries, or its timed Gate log rows when it has none — to its windows,
// and the active and the suspended windows at a time. Times are epoch milliseconds; a window's interval is (opened, closed].
import type { GateRow } from "./history.ts";
import { PHASES_USAGE, type RevisionKind, type UsageEntry, type UsageEvent, type UsagePhase } from "./record.ts";

/** One gate event of a change with its time. */
export interface GateEvent {
  phase: UsagePhase;
  event: UsageEvent;
  time: number;
  /** For a Revise: the kind of the window it opens. */
  opens: "correction" | "revision" | null;
}

export interface PhaseWindow {
  phase: UsagePhase;
  kind: RevisionKind;
  opened: number;
  /** null while the window is open. */
  closed: number | null;
}

/** The gate events of a change's record entries, in append order. */
export const eventsOfEntries = (entries: readonly UsageEntry[]): GateEvent[] => entries.map((e) => ({ phase: e.phase, event: e.event, time: Date.parse(e.time), opens: e.opens }));

/** The gate events of a change's Gate log rows; null when a row has no time (all or nothing, §9). */
export function eventsOfRows(rows: readonly GateRow[], times: readonly (number | null)[]): GateEvent[] | null {
  const events: GateEvent[] = [];
  for (const [i, r] of rows.entries()) {
    const time = times[i] ?? null;
    if (time === null) return null;
    events.push({ phase: r.phase, event: r.event, time, opens: r.opens });
  }
  return events;
}

/**
 * The windows of a change, by phase and then by opening. `ideation` is the time of the first `/architect:ideate` prompt
 * that names the change, or null when none was found. That prompt opens the first pass of `00-ideation` only before the
 * phase's first approval: one typed later starts no first pass, and its window would never close.
 */
export function windowsOf(events: readonly GateEvent[], ideation: number | null): PhaseWindow[] {
  const windows: PhaseWindow[] = [];
  PHASES_USAGE.forEach((phase, i) => {
    const own = events.filter((e) => e.phase === phase);
    const firstApproval = (p: UsagePhase) => events.find((e) => e.phase === p && e.event === "approval")?.time ?? null;
    let opening = i === 0 ? ideation : firstApproval(PHASES_USAGE[i - 1]!);
    const approved = firstApproval(phase);
    if (i === 0 && opening !== null && approved !== null && opening > approved) opening = null;
    let open: PhaseWindow | null = null;
    const start = (opened: number, kind: RevisionKind) => windows.push((open = { phase, kind, opened, closed: null }));
    for (const e of own) {
      if (opening !== null && opening <= e.time) {
        start(opening, "first pass");
        opening = null;
      }
      // TypeScript does not see the assignment inside start().
      const current = open as PhaseWindow | null;
      if (current) current.closed = e.time;
      open = null;
      if (e.event === "revise") start(e.time, e.opens ?? "revision");
    }
    if (opening !== null) start(opening, "first pass");
  });
  return windows;
}

/** True when `t` lies in the interval (opened, closed] of the window; a window not yet closed is open from then on. */
export const isOpenAt = (w: PhaseWindow, t: number): boolean => w.opened < t && (w.closed === null || t <= w.closed);

/** The active window at `t` — the open one of the earliest phase — and the open ones that it suspends (§5.2). */
export function windowsAt(windows: readonly PhaseWindow[], t: number): { active: PhaseWindow | null; suspended: PhaseWindow[] } {
  const open = windows.filter((w) => isOpenAt(w, t)).sort((a, b) => PHASES_USAGE.indexOf(a.phase) - PHASES_USAGE.indexOf(b.phase));
  return { active: open[0] ?? null, suspended: open.slice(1) };
}

/** The intervals (from, to] in which `w` is active up to `now`: its own, less those of the windows of earlier phases. */
export function activeIntervals(w: PhaseWindow, windows: readonly PhaseWindow[], now: number): [number, number][] {
  let parts: [number, number][] = [[w.opened, w.closed ?? now]];
  for (const e of windows) {
    if (PHASES_USAGE.indexOf(e.phase) >= PHASES_USAGE.indexOf(w.phase)) continue;
    const [from, to] = [e.opened, e.closed ?? now];
    parts = parts.flatMap(([a, b]): [number, number][] => [[a, Math.min(b, from)], [Math.max(a, to), b]]);
    parts = parts.filter(([a, b]) => a < b);
  }
  return parts.filter(([a, b]) => a < b).sort((x, y) => x[0] - y[0]);
}
