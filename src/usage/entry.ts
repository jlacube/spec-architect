// The usage entry of a gate event (C004-IF-003 §7, C004-IF-002, C004-ADR-003 `entry.ts` row). Pure: the window that the
// event closes or opens, the figures of that window, the entry's interval and its unassigned figures. Each unassigned
// request is counted once, against the earlier lines of the record and the earlier entries of the same run (C004-INV-05).
import type { Assignment, TurnActivity } from "./assign.ts";
import { intersect, measure, type Span, subtract } from "./measures.ts";
import type { Unreadable } from "./reader.ts";
import type { UsageEntry } from "./record.ts";
import { activeIntervals, type GateEvent, type PhaseWindow } from "./windows.ts";

/** ISO 8601 date and time with the local offset; milliseconds only when there are any, so that the order of times is kept. */
export function isoTime(t: number): string {
  const d = new Date(t);
  const p = (n: number, w = 2) => String(Math.abs(n)).padStart(w, "0");
  const offset = -d.getTimezoneOffset();
  const ms = d.getMilliseconds();
  return (
    `${p(d.getFullYear(), 4)}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${ms ? `.${p(ms, 3)}` : ""}` +
    `${offset < 0 ? "-" : "+"}${p(Math.trunc(offset / 60))}:${p(offset % 60)}`
  );
}

/**
 * The interval (from, to] of an entry (§7): for a live entry from the previous live entry of the record, for a baseline
 * entry from the previous baseline entry of the same change; for the first one from its `window_opened`, else empty.
 * `earlier` are the entries written before it, in order.
 */
export function intervalOf(e: Pick<UsageEntry, "change" | "baseline" | "time" | "window_opened">, earlier: readonly UsageEntry[]): Span {
  const previous = earlier.filter((x) => x.baseline === e.baseline && (!e.baseline || x.change === e.change)).at(-1);
  return [Date.parse(previous?.time ?? e.window_opened ?? e.time), Date.parse(e.time)];
}

export interface EntryInput {
  /** The change number. */
  change: string;
  event: GateEvent;
  baseline: boolean;
  /** The windows of the change with the event itself applied, the same objects that `assignment` was made with. */
  windows: readonly PhaseWindow[];
  /** null when no transcript was read (missing folder): the entry has no figures. */
  assignment: Assignment | null;
  /** The entries written before this one: the record, then the earlier entries of the same run. */
  earlier: readonly UsageEntry[];
  unreadable: Unreadable;
}

/** The window that the event closes: the one of its phase that was open until the event's time. */
export const closedBy = (windows: readonly PhaseWindow[], e: GateEvent): PhaseWindow | null => windows.find((w) => w.phase === e.phase && w.closed === e.time && w.opened < e.time) ?? null;

const GATE_VERBS: Record<GateEvent["event"], readonly string[]> = { approval: ["gate approve"], revise: ["change revise", "gate record"], stop: ["change stop", "gate record"] };

/** The turn in which the gate event runs: the one with the last shell call of the event's command for the change up to its time. */
function gateTurn(i: EntryInput): TurnActivity | null {
  let best: { turn: TurnActivity; time: number } | null = null;
  for (const turn of i.assignment?.activity.values() ?? [])
    for (const c of turn.calls) if (c.change === i.change && GATE_VERBS[i.event.event].includes(c.verb) && c.time <= i.event.time && (!best || c.time > best.time)) best = { turn, time: c.time };
  return best?.turn ?? null;
}

/** Builds the entry of a gate event. */
export function buildEntry(i: EntryInput): UsageEntry {
  const closed = closedBy(i.windows, i.event);
  const head = { change: `CHG-${i.change}`, baseline: i.baseline, time: isoTime(i.event.time), window_opened: closed && isoTime(closed.opened) };
  const turn = gateTurn(i);
  const gate = turn && { turn, time: i.event.time };
  let window: ReturnType<typeof measure> | null = null;
  let unassigned: UsageEntry["unassigned"] = null;
  if (i.assignment) {
    const { requests, activity } = i.assignment;
    if (closed) window = measure(requests.filter((r) => r.window === closed), activity, activeIntervals(closed, i.windows, i.event.time), gate);
    const holds = (s: Span, t: number) => s[0] < t && t <= s[1];
    const own = intervalOf(head, i.earlier);
    const before = i.earlier.map((e, n) => intervalOf(e, i.earlier.slice(0, n)));
    const set = requests.filter((r) => r.window === null && holds(own, r.request.time) && !before.some((s) => holds(s, r.request.time)));
    unassigned = measure(set, activity, subtract(intersect([own], [own]), before), gate).totals;
  }
  return {
    schema: 1,
    change: head.change,
    phase: i.event.phase,
    event: i.event.event,
    time: head.time,
    kind: closed?.kind ?? null,
    opens: i.event.event === "revise" ? (i.event.opens ?? "revision") : null,
    baseline: i.baseline,
    host: "claude-code",
    window_opened: head.window_opened,
    totals: window?.totals ?? null,
    by_role: window?.by_role ?? null,
    unassigned,
    unreadable: { files: i.unreadable.files, lines: i.unreadable.lines },
  };
}
