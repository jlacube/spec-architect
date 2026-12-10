// C004-T-007 (C004-REQ-105, C004-INV-04; C004-IF-003 §6): working time, with the table of C004-TS-111, and the span sums.
import { test } from "node:test";
import assert from "node:assert/strict";
import { intersect, subtract, union } from "../../../src/usage/measures.ts";
import { approval, at, dispatch, entries, request, session, type TurnGiven } from "./facts.ts";

const EVENTS = [approval("00-ideation", at(10)), approval("10-spec", at(11))];
const seconds = (turns: TurnGiven[], o: { dispatches?: ReturnType<typeof dispatch>[]; more?: TurnGiven[]; events?: typeof EVENTS } = {}) =>
  entries({ mains: [session("s", turns), session("t", o.more ?? [])], dispatches: o.dispatches ?? [], events: o.events ?? EVENTS })[0]!.totals!.working_time;

test("C004-TS-111: working time leaves out the waiting for P-01 between the turns: 1620 seconds", () => {
  const turns: TurnGiven[] = [
    { time: at(10, 5), named: "002", requests: [request(at(10, 12), 1)], records: [at(10, 20)] },
    { time: at(10, 40), named: null, requests: [request(at(10, 45), 1)], records: [at(10, 50)] },
    { time: at(10, 58), named: null, requests: [request(at(10, 59), 1)], calls: [{ time: at(10, 59), verb: "gate approve" }] },
  ];
  assert.equal(seconds(turns), 1620, "the turn in which the gate event runs ends at the event's time");
});

test("a turn without a request in the window does not count", () => {
  assert.equal(seconds([{ time: at(10, 5), named: "002", records: [at(10, 9)] }]), 0);
});

test("the time while a question was open does not count, an unanswered one up to the end", () => {
  const turn = { time: at(10, 5), named: "002", requests: [request(at(10, 6), 1)], records: [at(10, 20)] };
  assert.equal(seconds([{ ...turn, questions: [{ start: at(10, 8), end: at(10, 18) }] }]), 5 * 60);
  assert.equal(seconds([{ ...turn, questions: [{ start: at(10, 8), end: null }] }]), 3 * 60);
});

test("a silence of more than 15 minutes between two records does not count; one of 15 minutes does", () => {
  const turn = (m: number, s = 0) => ({ time: at(10, 5), named: "002", requests: [request(at(10, 10), 1)], records: [at(10, 10 + m, s)] });
  assert.equal(seconds([turn(15)]), 20 * 60);
  assert.equal(seconds([turn(15, 1)]), 5 * 60);
});

test("a dispatch's records belong to its turn, also after the next prompt; overlapping turns count once", () => {
  const turns: TurnGiven[] = [
    { time: at(10, 5), named: "002", requests: [request(at(10, 6), 1)] },
    { time: at(10, 12), named: null, requests: [request(at(10, 13), 1)], records: [at(10, 16)] },
  ];
  const d = dispatch("s", at(10, 7), [request(at(10, 10), 1), request(at(10, 18), 1)]);
  assert.equal(seconds(turns, { dispatches: [d] }), 13 * 60, "10:05 to 10:18, not 13 and 4 minutes");
  assert.equal(seconds([turns[0]!], { more: [{ time: at(10, 5, 30), named: "002", requests: [request(at(10, 7), 1)] }] }), 2 * 60, "two sessions at once");
});

test("only the part of a turn in the window's active intervals counts", () => {
  const turn: TurnGiven = { time: at(9, 55), named: "002", command: "/architect:specify", requests: [request(at(10, 5), 1)], records: [at(10, 8), at(10, 20), at(10, 34), at(10, 48), at(11, 1), at(11, 9)] };
  // The turn starts before the window opens, so it names 002 in a window of its own: 00-ideation, open until 10:00.
  const e = entries({ mains: [session("s", [turn])], events: EVENTS, ideation: at(9) }, 1, true)[0]!;
  assert.deepEqual([e.totals!.requests, e.totals!.working_time], [1, 3600]);
});

test("union, subtract and intersect", () => {
  assert.deepEqual(union([[5, 6], [1, 3], [2, 4], [4, 5], [8, 8]]), [[1, 6]]);
  assert.deepEqual(subtract([[0, 10]], [[2, 3], [5, 20]]), [[0, 2], [3, 5]]);
  assert.deepEqual(subtract([[0, 10]], []), [[0, 10]]);
  assert.deepEqual(intersect([[0, 4], [6, 9]], [[3, 7]]), [[3, 4], [6, 7]]);
});
