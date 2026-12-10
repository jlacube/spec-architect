// C004-T-007 (C004-REQ-109, C004-REQ-110, C004-INV-05; C004-IF-003 §5.5, §5.6): each request to one window or to none.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assignRequests } from "../../../src/usage/assign.ts";
import { type PhaseWindow, windowsOf } from "../../../src/usage/windows.ts";
import { approval, at, dispatch, request, revise, session } from "./facts.ts";

const run = (mains: Parameters<typeof assignRequests>[0]["mains"], dispatches: ReturnType<typeof dispatch>[], windows: Record<string, PhaseWindow[]>) =>
  assignRequests({ mains, dispatches }, (p) => p.named, new Map(Object.entries(windows)));
const phases = (a: ReturnType<typeof run>) => a.requests.map((r) => (r.window ? `${r.change} ${r.window.phase} ${r.window.kind}` : "unassigned"));

test("a request goes to the active window of its turn's change at its time", () => {
  const w = { "002": windowsOf([approval("10-spec", at(11)), revise("10-spec", at(13), "correction"), approval("10-spec", at(13, 40))], null) };
  const a = run([session("s", [{ time: at(11, 5), named: "002", requests: [request(at(11, 6), 1), request(at(13), 1), request(at(13, 20), 1), request(at(13, 40), 1), request(at(13, 41), 1)] }])], [], w);
  assert.deepEqual(phases(a), ["002 20-plan first pass", "002 20-plan first pass", "002 10-spec correction", "002 10-spec correction", "002 20-plan first pass"]);
});

test("C004-TS-118, C004-TS-121: the requests of a dispatch take the window at its first record, whenever they are made", () => {
  const w = { "002": windowsOf([approval("00-ideation", at(9)), approval("10-spec", at(11))], null), "003": windowsOf([], at(9, 30)) };
  const mains = [session("s", [{ time: at(9, 10), named: "002" }, { time: at(9, 30), named: "003", command: "/architect:ideate" }])];
  const a = run(mains, [dispatch("s", at(9, 12), [request(at(9, 12), 1), request(at(9, 40), 1), request(at(11, 20), 1)])], w);
  assert.deepEqual(phases(a), Array(3).fill("002 10-spec first pass"));
});

test("C004-TS-123, C004-TS-124: no open window, no change, no prompt yet, or a main session that was not read: unassigned", () => {
  const w = { "002": windowsOf([approval("10-spec", at(11)), approval("20-plan", at(12))], null) };
  const mains = [session("s", [{ time: at(12, 20), named: "002", requests: [request(at(12, 10), 1), request(at(12, 20), 1)] }]), session("t", [{ time: at(11, 5), named: null, requests: [request(at(11, 6), 1)] }])];
  const a = run(mains, [dispatch("gone", at(11, 30), [request(at(11, 30), 1)])], w);
  assert.deepEqual(phases(a), Array(4).fill("unassigned"));
  assert.deepEqual(a.requests.map((r) => r.turn !== null), [false, true, true, false]);
});

test("every request read appears once, and a turn's activity holds its dispatches' records", () => {
  const mains = [session("s", [{ time: at(10), named: null, requests: [request(at(10, 1), 1)], records: [at(10, 2)] }, { time: at(10, 5), named: null }])];
  const a = run(mains, [dispatch("s", at(10, 3), [request(at(10, 9), 1)])], {});
  assert.equal(a.requests.length, 2);
  const [first, second] = [...a.activity.values()];
  assert.deepEqual(first!.records, [at(10), at(10, 1), at(10, 2), at(10, 3), at(10, 9)]);
  assert.deepEqual(second!.records, [at(10, 5)]);
});
