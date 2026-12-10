// Assignment of turns and dispatches to changes (C004-IF-003 §5.3 and §5.4, C004-ADR-003 `assign.ts` row). Pure. The turn
// rule lives in `changeOfTurn()` only, the naming rule in `namedChange()` of naming.ts only.
import type { DispatchFacts, MainSessionFacts, PromptFact } from "./reader.ts";
import { isOpenAt, type PhaseWindow } from "./windows.ts";

/** A change number, or null for none, from a time on. */
export interface Span {
  from: number;
  change: string | null;
}

/** A turn of a main session: from its prompt to the session's next prompt. */
export interface Turn {
  session: string;
  /** Time of its prompt. */
  start: number;
  /** Time of the session's next prompt; Infinity for the last turn. */
  next: number;
  /** The change it belongs to over time, the first span from `start` (§5.3). */
  changes: Span[];
}

/** What `changeOfTurn()` needs to know of a turn. */
export interface TurnFacts {
  prompt: PromptFact;
  next: number;
  /** The change its prompt names (`namedChange()`), or null. */
  named: string | null;
  /** The revise calls of its main session in the turn: their time and change, ascending. */
  reviseCalls: readonly { time: number; change: string }[];
}

/**
 * The turn rule (§5.3): the change of a turn over time. `previous` is the change that the session's previous turn has at
 * its end, `windows` the windows of each change.
 *
 * A turn belongs to the change its prompt names when a window of that change is open at the prompt, or the turn opens one
 * itself: by its `/architect:ideate` prompt, by its `/architect:revise` prompt that times a Revise row (§9), or by its own
 * revise call. Else it keeps `previous`. From each own revise call on it belongs to the change of that call. A window that
 * another session opens during the turn does not count.
 */
export function changeOfTurn(t: TurnFacts, previous: string | null, windows: ReadonlyMap<string, readonly PhaseWindow[]>): Span[] {
  const { prompt, named } = t;
  // A call counts when a Revise of its change opens a window between the call and the session's next prompt: the entry that
  // the call appended, or the Gate log row that takes the call's own time.
  const calls = t.reviseCalls.filter((c) => (windows.get(c.change) ?? []).some((w) => w.kind !== "first pass" && w.opened >= c.time && w.opened < t.next));
  const opensByPrompt = (w: PhaseWindow) => w.opened === prompt.time && prompt.command === (w.kind === "first pass" ? "/architect:ideate" : "/architect:revise") && (w.kind !== "first pass" || w.phase === "00-ideation");
  const own = named !== null && ((windows.get(named) ?? []).some((w) => isOpenAt(w, prompt.time) || opensByPrompt(w)) || calls.some((c) => c.change === named));
  return [{ from: prompt.time, change: own ? named : previous }, ...calls.map((c) => ({ from: c.time, change: c.change }))];
}

/** The change of a turn at `time`, a time of the turn or later. */
export const changeAt = (t: Turn, time: number): string | null => (t.changes.filter((s) => s.from <= time).at(-1) ?? t.changes[0]!).change;

/** The turns of a main session in order, each with its change; `nameOf` is `namedChange()` on the workspace. */
export function turnsOf(s: MainSessionFacts, nameOf: (p: PromptFact) => string | null, windows: ReadonlyMap<string, readonly PhaseWindow[]>): Turn[] {
  const turns: Turn[] = [];
  let previous: string | null = null;
  s.prompts.forEach((prompt, i) => {
    const next = s.prompts[i + 1]?.time ?? Infinity;
    const reviseCalls = s.shellCalls
      .filter((c) => c.time >= prompt.time && c.time < next && c.change !== null && (c.verb === "change revise" || (c.verb === "gate record" && c.decision === "revise")))
      .map((c) => ({ time: c.time, change: c.change! }));
    const changes = changeOfTurn({ prompt, next, named: nameOf(prompt), reviseCalls }, previous, windows);
    previous = changes.at(-1)!.change;
    turns.push({ session: s.session, start: prompt.time, next, changes });
  });
  return turns;
}

/** The turn of a session's turns that holds `time`; null before its first prompt. */
export const turnAt = (turns: readonly Turn[], time: number): Turn | null => turns.find((t) => t.start <= time && time < t.next) ?? null;

/**
 * The turn that a dispatch belongs to: the one of its main session in which its first record falls, whatever the times of
 * its later requests (§5.4, C004-REQ-108). Null when the main session was not read or has no prompt yet.
 */
export const turnOfDispatch = (d: DispatchFacts, turnsBySession: ReadonlyMap<string, readonly Turn[]>): Turn | null => turnAt(turnsBySession.get(d.session) ?? [], d.first);
