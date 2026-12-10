// Synthetic facts for the tables of the usage engine (C004-ADR-003 item 5): sessions, turns and dispatches as the Given
// steps of the CAP-01 scenarios state them, and the entry of a gate event validated against C004-IF-002.
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormatsModule from "ajv-formats";
import { assignRequests, type Assignment } from "../../../src/usage/assign.ts";
import { buildEntry } from "../../../src/usage/entry.ts";
import type { DispatchFacts, Interval, MainSessionFacts, PromptFact, RequestFact, ShellCallFact } from "../../../src/usage/reader.ts";
import { isUsageEntry, type UsageEntry } from "../../../src/usage/record.ts";
import { type GateEvent, type PhaseWindow, windowsOf } from "../../../src/usage/windows.ts";
import { specFile } from "../../helpers/spec-file.ts";

/** Local time of one day. */
export const at = (h: number, m = 0, s = 0) => new Date(2026, 11, 1, h, m, s).getTime();

/** "A request 100/20/500/30 at 10:05", or "a request of 400". */
export const request = (time: number, f: number | [number, number, number, number]): RequestFact => {
  const [input, cacheCreation, cacheReads, output] = typeof f === "number" ? [f, 0, 0, 0] : f;
  return { time, input, cacheCreation, cacheReads, output };
};

export interface TurnGiven {
  time: number;
  named: string | null;
  command?: string;
  requests?: RequestFact[];
  calls?: Partial<ShellCallFact>[];
  questions?: Interval[];
  /** Times of further records. */
  records?: number[];
}

export function session(name: string, turns: TurnGiven[]): MainSessionFacts {
  const prompts = turns.map((t): PromptFact => ({ time: t.time, command: t.command ?? null, named: t.named, several: false, phaseWord: null }));
  const requests = turns.flatMap((t) => t.requests ?? []);
  const shellCalls = turns.flatMap((t) => t.calls ?? []).map((c): ShellCallFact => ({ time: 0, verb: "gate approve", change: "002", phase: "10-spec", decision: null, ...c }));
  const questions = turns.flatMap((t) => t.questions ?? []);
  const times = [...prompts, ...requests, ...shellCalls].map((x) => x.time).concat(turns.flatMap((t) => t.records ?? []), questions.flatMap((q) => (q.end === null ? [q.start] : [q.start, q.end])));
  return { session: name, prompts, requests, shellCalls, questions, times: times.sort((a, b) => a - b) };
}

export function dispatch(name: string, first: number, requests: RequestFact[], o: { role?: DispatchFacts["role"]; sddCalls?: number } = {}): DispatchFacts {
  return { session: name, first, role: o.role ?? "other", requests, sddCalls: o.sddCalls ?? 0, times: [first, ...requests.map((r) => r.time)].sort((a, b) => a - b) };
}

export const approval = (phase: GateEvent["phase"], time: number): GateEvent => ({ phase, event: "approval", time, opens: null });
export const revise = (phase: GateEvent["phase"], time: number, opens: "correction" | "revision" = "revision"): GateEvent => ({ phase, event: "revise", time, opens });

const ajv = new Ajv2020({ strict: false, allErrors: true });
(addFormatsModule as unknown as (a: Ajv2020) => void)(ajv);
const schema = JSON.parse(readFileSync(specFile("004", "10-spec/50-interfaces/usage-entry.schema.json"), "utf8")) as object;
const validate = ajv.compile(schema);

/** Throws unless the entry matches `usage-entry.schema.json`, the record's own check and C004-INV-03. */
export function checked(e: UsageEntry): UsageEntry {
  if (!validate(JSON.parse(JSON.stringify(e)))) throw new Error(`schema: ${JSON.stringify(validate.errors)}\n${JSON.stringify(e)}`);
  if (!isUsageEntry(e)) throw new Error(`isUsageEntry: ${JSON.stringify(e)}`);
  for (const f of [e.totals, e.unassigned, ...Object.values(e.by_role ?? {})]) if (f && f.total !== f.input + f.cache_creation + f.output) throw new Error("C004-INV-03");
  return e;
}

export interface Given {
  mains: MainSessionFacts[];
  dispatches?: DispatchFacts[];
  /** The gate events of change 002, the last ones among `live` giving an entry each. */
  events: GateEvent[];
  ideation?: number | null;
  /** The entries already in the record. */
  record?: UsageEntry[];
}

/** The entries of the events from index `from` on, each computed as its live gate event saw the facts of `g`. */
export function entries(g: Given, from = g.events.length - 1, baseline = false): UsageEntry[] {
  const out: UsageEntry[] = [...(g.record ?? [])];
  for (let n = from; n < g.events.length; n++) {
    const now = baseline ? Infinity : g.events[n]!.time;
    const windows = windowsOf(baseline ? g.events : g.events.slice(0, n + 1), g.ideation ?? null);
    out.push(checked(buildEntry({ change: "002", event: g.events[n]!, baseline, windows, assignment: assignment(g, windows, now), earlier: out, unreadable: { files: 0, lines: 0 } })));
  }
  return out.slice(g.record?.length ?? 0);
}

/** The assignment of the facts recorded up to `now`. */
export function assignment(g: Given, windows: readonly PhaseWindow[], now = Infinity): Assignment {
  const upTo = <T extends { time: number }>(xs: T[]) => xs.filter((x) => x.time <= now);
  const mains = g.mains.map((s) => ({ ...s, prompts: upTo(s.prompts), requests: upTo(s.requests), shellCalls: upTo(s.shellCalls), questions: s.questions.filter((q) => q.start <= now), times: s.times.filter((t) => t <= now) }));
  const dispatches = (g.dispatches ?? []).filter((d) => d.first <= now).map((d) => ({ ...d, requests: upTo(d.requests), times: d.times.filter((t) => t <= now) }));
  return assignRequests({ mains, dispatches }, (p) => p.named, new Map([["002", windows]]));
}
