// Measures of a set of requests (C004-IF-003 §6, C004-ADR-003 `measures.ts` row). Pure: token totals by type, working
// time without the waiting for P-01 (C004-INV-04), the dispatches' sdd calls, and the figures by role.
import type { AssignedRequest, Assignment, TurnActivity } from "./assign.ts";
import { type Figures, type Role, ROLES, type RoleFigures } from "./record.ts";

/** A silence longer than this between two records of a turn is no working time (§6, E-111). */
export const SILENCE_MS = 15 * 60_000;

/** An interval from one time to a later one, in epoch ms. */
export type Span = [number, number];

/** Sorted, disjoint spans covering the same times. */
export function union(spans: readonly Span[]): Span[] {
  const out: Span[] = [];
  for (const [a, b] of [...spans].filter(([a, b]) => a < b).sort((x, y) => x[0] - y[0])) {
    const last = out.at(-1);
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}

/** The parts of `spans` that lie in no span of `minus`. */
export function subtract(spans: readonly Span[], minus: readonly Span[]): Span[] {
  let out = [...spans];
  for (const [c, d] of minus) out = out.flatMap(([a, b]): Span[] => [[a, Math.min(b, c)], [Math.max(a, d), b]]).filter(([a, b]) => a < b);
  return out;
}

/** The parts of `spans` that lie in a span of `bounds` (disjoint). */
export const intersect = (spans: readonly Span[], bounds: readonly Span[]): Span[] =>
  spans.flatMap(([a, b]) => bounds.map(([c, d]): Span => [Math.max(a, c), Math.min(b, d)])).filter(([a, b]) => a < b);

/**
 * The working spans of a turn: from its prompt to its last record, or to `until` when that is later (the turn in which a
 * gate event runs ends at the event's time), less every silence of more than 15 minutes and every open question.
 */
export function workingSpans(a: TurnActivity, until: number | null = null): Span[] {
  const marks = [a.turn.start, ...a.records, ...(until !== null && until > (a.records.at(-1) ?? a.turn.start) ? [until] : [])].sort((x, y) => x - y);
  const spans: Span[] = [];
  for (let i = 1; i < marks.length; i++) if (marks[i]! - marks[i - 1]! <= SILENCE_MS) spans.push([marks[i - 1]!, marks[i]!]);
  return subtract(union(spans), a.questions.map((q): Span => [q.start, q.end ?? Infinity]));
}

const empty = (): RoleFigures => ({ total: 0, input: 0, cache_creation: 0, cache_reads: 0, output: 0, sdd_calls: 0, requests: 0 });

function add(f: RoleFigures, r: AssignedRequest["request"]): void {
  f.input += r.input;
  f.cache_creation += r.cacheCreation;
  f.output += r.output;
  f.cache_reads += r.cacheReads;
  f.total = f.input + f.cache_creation + f.output;
  f.requests++;
}

/**
 * The figures of a set of requests: `totals`, and the same by role without the working time. `bounds` are the times that
 * count for the working time: a window's active intervals, or the interval of an entry. `gate` is the turn in which the
 * gate event runs, with the event's time.
 */
export function measure(set: readonly AssignedRequest[], activity: Assignment["activity"], bounds: readonly Span[], gate: { turn: TurnActivity; time: number } | null = null): { totals: Figures; by_role: Partial<Record<Role, RoleFigures>> } {
  const all = empty();
  const roles = new Map<Role, RoleFigures>();
  const dispatches = new Set<NonNullable<AssignedRequest["dispatch"]>>();
  for (const r of set) {
    const role = r.dispatch?.role ?? "main";
    const f = roles.get(role) ?? empty();
    roles.set(role, f);
    add(f, r.request);
    add(all, r.request);
    if (r.dispatch && !dispatches.has(r.dispatch)) {
      dispatches.add(r.dispatch);
      f.sdd_calls += r.dispatch.sddCalls;
      all.sdd_calls += r.dispatch.sddCalls;
    }
  }
  const turns = new Set(set.map((r) => r.turn).filter((t) => t !== null));
  const spans = [...turns].flatMap((t) => workingSpans(activity.get(t)!, gate?.turn.turn === t ? gate.time : null));
  const ms = union(intersect(spans, bounds)).reduce((n, [a, b]) => n + b - a, 0);
  const { total, input, cache_creation, cache_reads, output, sdd_calls, requests } = all;
  return {
    totals: { total, input, cache_creation, cache_reads, output, working_time: Math.floor(ms / 1000), sdd_calls, requests },
    by_role: Object.fromEntries(ROLES.filter((r) => roles.has(r)).map((r) => [r, roles.get(r)!])),
  };
}
