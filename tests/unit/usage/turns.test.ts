// C004-T-006 (C004-REQ-107, C004-REQ-108; C004-IF-003 §5.3, §5.4): the turn rule, `changeOfTurn()`, and the turn of a
// dispatch, with tables from the Given steps of C004-TS-117 to C004-TS-119, C004-TS-156, C004-TS-161 to C004-TS-163,
// C004-TS-165 and C004-TS-167. What a prompt names is given here; its rule has its own table in naming.test.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changeAt, turnAt, type Turn, turnOfDispatch, turnsOf } from "../../../src/usage/assign.ts";
import type { DispatchFacts, MainSessionFacts, ShellCallFact } from "../../../src/usage/reader.ts";
import type { PhaseWindow } from "../../../src/usage/windows.ts";

const at = (h: number, m = 0) => Date.UTC(2026, 11, 1, h, m);
interface Prompt {
  time: number;
  command?: string;
  named: string | null;
}
const session = (prompts: Prompt[], shellCalls: Partial<ShellCallFact>[] = []): MainSessionFacts => ({
  session: "s1",
  requests: [],
  questions: [],
  times: [],
  prompts: prompts.map((p) => ({ time: p.time, command: p.command ?? null, named: p.named, several: false, phaseWord: null })),
  shellCalls: shellCalls.map((c) => ({ time: 0, verb: "change revise", change: "002", phase: "10-spec", decision: null, ...c })),
});
const win = (phase: PhaseWindow["phase"], opened: number, closed: number | null = null, kind: PhaseWindow["kind"] = "first pass"): PhaseWindow => ({ phase, kind, opened, closed });
const turns = (prompts: Prompt[], windows: Record<string, PhaseWindow[]>, calls: Partial<ShellCallFact>[] = []): Turn[] => turnsOf(session(prompts, calls), (p) => p.named, new Map(Object.entries(windows)));
const first = (t: Turn[]) => t.map((x) => x.changes[0]!.change);
const SPEC_002 = [win("10-spec", at(9))];
const SPECIFY: Prompt = { time: at(9, 10), command: "/architect:specify", named: "002" };
const dispatch = (firstRecord: number, name = "s1"): DispatchFacts => ({ session: name, first: firstRecord, role: "sdd-critic", requests: [], sddCalls: 0, times: [firstRecord] });

test("C004-TS-117: a turn takes the change it names when a window of it is open, else the previous turn's change", () => {
  const w = { "002": SPEC_002, "003": [win("00-ideation", at(8))] };
  assert.deepEqual(first(turns([SPECIFY, { time: at(9, 20), named: "003" }], w)), ["002", "003"]);
  assert.deepEqual(first(turns([SPECIFY, { time: at(9, 20), named: null }], w)), ["002", "002"]);
});

test("C004-TS-156: a seeded change without an open window, named in passing, keeps the previous turn's change", () => {
  assert.deepEqual(first(turns([SPECIFY, { time: at(9, 20), named: "003" }, { time: at(9, 30), named: null }], { "002": SPEC_002, "003": [] })), ["002", "002", "002"]);
  assert.deepEqual(first(turns([SPECIFY, { time: at(9, 20), named: "001" }], { "002": SPEC_002 })), ["002", "002"], "an archived change without windows");
});

test("C004-TS-161: the turn that orders a correction takes the change by its own revise call, and so do the next turns", () => {
  // The revise entry was appended a moment after the call's record.
  const w = { "002": [win("20-plan", at(11), at(12)), win("10-spec", at(13, 2) + 400, null, "correction")] };
  const t = turns([{ time: at(13), named: "002" }, { time: at(13, 29), named: null }], w, [{ time: at(13, 2) }]);
  assert.deepEqual(t.map((x) => x.changes), [
    [{ from: at(13), change: "002" }, { from: at(13, 2), change: "002" }],
    [{ from: at(13, 29), change: "002" }],
  ]);
});

test("C004-TS-162: a window that another session opens during the turn does not move it", () => {
  const w = { "002": SPEC_002, "003": [win("00-ideation", at(9, 25))] };
  const t = turns([SPECIFY, { time: at(9, 20), named: "003" }], w);
  assert.deepEqual(t[1]!.changes, [{ from: at(9, 20), change: "002" }]);
  assert.equal(changeAt(t[1]!, at(9, 30)), "002");
});

test("C004-TS-163 and C004-TS-165: a /architect:new turn keeps the previous change; the ideate prompt opens its window and takes 003", () => {
  const prompts: Prompt[] = [SPECIFY, { time: at(9, 20), command: "/architect:new", named: null }, { time: at(9, 30), command: "/architect:ideate", named: "003" }];
  const w = { "002": SPEC_002, "003": [win("00-ideation", at(9, 30))] };
  assert.deepEqual(first(turns(prompts, w)), ["002", "002", "003"]);
  assert.deepEqual(first(turns(prompts.slice(0, 2), { "002": [win("10-spec", at(9), at(9, 25))] })), ["002", "002"], "the same before the ideate prompt exists");
  assert.deepEqual(first(turns([SPECIFY, { ...prompts[2]!, command: "go" }], w)), ["002", "002"], "only the ideate prompt opens the window itself");
});

test("C004-TS-167: a turn that names no change takes the change of its revise call from the call on, not before", () => {
  const w = { "002": [win("10-spec", at(13, 2), null, "correction")], "003": [] };
  const t = turns([{ time: at(13), command: "/architect:revise", named: null }, { time: at(13, 29), named: null }], w, [{ time: at(13, 2) }]);
  assert.deepEqual([changeAt(t[0]!, at(13, 1)), changeAt(t[0]!, at(13, 5)), changeAt(t[1]!, at(13, 30))], [null, "002", "002"]);
});

test("a later revise call of the same turn moves it again; gate record --decision revise counts, a stop does not", () => {
  const w = { "002": [win("10-spec", at(13, 2), null, "correction")], "003": [win("00-ideation", at(13, 8), null, "revision")] };
  const t = turns([{ time: at(13), named: null }], w, [{ time: at(13, 2) }, { time: at(13, 5), verb: "gate record", decision: "stop", change: "003" }, { time: at(13, 8), verb: "gate record", decision: "revise", change: "003", phase: "00-ideation" }]);
  assert.deepEqual(t[0]!.changes, [{ from: at(13), change: null }, { from: at(13, 2), change: "002" }, { from: at(13, 8), change: "003" }]);
});

test("a revise call that no Revise follows before the next prompt (it was refused) does not move the turn", () => {
  const refused = { "002": [win("20-plan", at(11), at(12))] };
  assert.deepEqual(turns([{ time: at(13), named: null }], refused, [{ time: at(13, 2) }])[0]!.changes, [{ from: at(13), change: null }]);
  const later = { "002": [win("10-spec", at(13, 40), null, "correction")] };
  assert.deepEqual(turns([{ time: at(13), named: null }, { time: at(13, 30), named: null }], later, [{ time: at(13, 2) }])[0]!.changes, [{ from: at(13), change: null }]);
});

test("a /architect:revise prompt that times a Revise row opens the window itself (§9 item 2)", () => {
  const w = { "005": [win("10-spec", at(14), at(15), "revision")] };
  assert.deepEqual(first(turns([{ time: at(14), command: "/architect:revise", named: "005" }], w)), ["005"]);
  assert.deepEqual(first(turns([{ time: at(14), named: "005" }], w)), [null], "another prompt at that time opens nothing");
});

test("C004-TS-118: a dispatch that runs into the next turn stays with the turn in which it started", () => {
  const t = turns([SPECIFY, { time: at(9, 30), command: "/architect:ideate", named: "003" }], { "002": SPEC_002, "003": [win("00-ideation", at(9, 30))] });
  const turn = turnOfDispatch(dispatch(at(9, 12)), new Map([["s1", t]]))!;
  assert.equal(turn.start, at(9, 10));
  assert.equal(changeAt(turn, at(9, 12)), "002");
});

test("C004-TS-119: parallel dispatches of one turn all belong to it", () => {
  const t = turns([SPECIFY], { "002": SPEC_002 });
  const by = new Map([["s1", t]]);
  for (const ms of [0, 5, 900]) assert.equal(turnOfDispatch(dispatch(at(9, 11) + ms), by), t[0]);
});

test("a time before the first prompt, and a dispatch whose main session was not read, have no turn", () => {
  const t = turns([SPECIFY], { "002": SPEC_002 });
  assert.equal(turnAt(t, at(9)), null);
  assert.equal(turnAt(t, at(9, 10)), t[0]);
  assert.equal(turnOfDispatch(dispatch(at(9, 11), "other"), new Map([["s1", t]])), null);
});
