// C004-T-005 (C004-REQ-107; C004-IF-003 §4 item 3): the state of a change at a time. The table holds rows 1 to 3 of
// C004-TS-166 as the state of changes 001 to 004 at 09:30, then one case per further rule.
import { test } from "node:test";
import assert from "node:assert/strict";
import { type ChangeHistory, createdAt, type GateRow, stateAt } from "../../../src/usage/history.ts";

/** Local time, like the Date cells. */
const at = (h: number, m = 0, day = 1) => new Date(2026, 11, day, h, m).getTime();
const GATE = { "00-ideation": "G1 (ideation)", "10-spec": "G2 (spec)", "20-plan": "G3 (plan)" } as const;
const row = (phase: GateRow["phase"], event: GateRow["event"], date = "2026-12-01"): GateRow => ({ date, gate: GATE[phase], phase, event, opens: event === "revise" ? "revision" : null });
const change = (o: Partial<ChangeHistory> = {}): ChangeHistory => ({ rows: [], times: [], created: null, archived: false, ...o });

const C002 = change({ rows: [row("00-ideation", "approval")], times: [at(9)], created: at(8, 30) });
// Change 003 is in no commit yet: its folder's birth time alone gives its creation.
const C003 = change({ created: createdAt(undefined, at(9, 22)) });
const C001 = change({ created: at(8) });
const C004 = change({ created: at(10) });
const T = at(9, 30);
/** The changes that `/architect:ideate` typed without a number can take at `T` (§4 item 2). */
const takenByIdeate = (changes: Record<string, ChangeHistory>) =>
  Object.keys(changes).filter((n) => {
    const s = stateAt(changes[n]!, T);
    return s.active && !s.approved["00-ideation"];
  });

test("C004-TS-166 row 1: at 09:30 change 003 is active with its ideation not approved, change 002 has it approved", () => {
  assert.deepEqual(stateAt(C003, T), { active: true, approved: { "00-ideation": false, "10-spec": false, "20-plan": false } });
  assert.deepEqual(stateAt(C002, T), { active: true, approved: { "00-ideation": true, "10-spec": false, "20-plan": false } });
  assert.deepEqual(takenByIdeate({ "002": C002, "003": C003 }), ["003"]);
});

test("C004-TS-166 row 2: change 001, created at 08:00, qualifies too, so two changes do", () => {
  assert.deepEqual(takenByIdeate({ "001": C001, "002": C002, "003": C003 }), ["001", "003"]);
});

test("C004-TS-166 row 3: change 004, created at 10:00, is not active at 09:30; without its creation time it would be", () => {
  assert.deepEqual(takenByIdeate({ "002": C002, "003": C003, "004": C004 }), ["003"]);
  assert.deepEqual(takenByIdeate({ "002": C002, "003": C003, "004": { ...C004, created: null } }), ["003", "004"]);
});

test("creation: the earlier of the commit and the folder time; neither counts as created before every t", () => {
  assert.equal(createdAt(at(11), at(9)), at(9));
  assert.equal(createdAt(at(9), at(11)), at(9));
  assert.equal(createdAt(at(9), null), at(9));
  assert.equal(createdAt(undefined, null), null);
  assert.equal(stateAt(change(), 0).active, true);
  assert.equal(stateAt(change({ created: T }), T).active, true, "created at t");
});

test("an archived change is active up to its last Gate log row and not after it", () => {
  const c = change({ rows: [row("00-ideation", "approval"), row("10-spec", "approval")], times: [at(8), at(10)], archived: true });
  assert.equal(stateAt(c, at(9)).active, true);
  assert.equal(stateAt(c, at(10)).active, false);
  assert.equal(stateAt(change({ archived: true }), T).active, false, "no row at all");
});

test("a Stop at or before t ends the change; a later one does not", () => {
  const c = change({ rows: [row("00-ideation", "stop")], times: [at(9)] });
  assert.deepEqual([stateAt(c, at(8, 59)).active, stateAt(c, at(9)).active, stateAt(c, at(9, 1)).active], [true, false, false]);
});

test("a Revise takes back the approvals of its phase and of every later one; a later approval gives them again", () => {
  const c = change({
    rows: [row("00-ideation", "approval"), row("10-spec", "approval"), row("20-plan", "approval"), row("10-spec", "revise"), row("10-spec", "approval")],
    times: [at(8), at(9), at(10), at(11), at(12)],
  });
  assert.deepEqual(stateAt(c, at(10, 30)).approved, { "00-ideation": true, "10-spec": true, "20-plan": true });
  assert.deepEqual(stateAt(c, at(11, 30)).approved, { "00-ideation": true, "10-spec": false, "20-plan": false });
  assert.deepEqual(stateAt(c, at(12, 30)).approved, { "00-ideation": true, "10-spec": true, "20-plan": false });
});

test("rows of earlier and later days are placed by their Date alone", () => {
  const c = change({ rows: [row("00-ideation", "approval", "2026-11-30"), row("10-spec", "approval", "2026-12-02")], times: [null, null] });
  assert.deepEqual(stateAt(c, at(0)).approved, { "00-ideation": true, "10-spec": false, "20-plan": false });
  assert.deepEqual(stateAt(c, at(23, 59)).approved, { "00-ideation": true, "10-spec": false, "20-plan": false });
});

test("a row of the day without a time lies at the next timed row, at most at the end of its day", () => {
  const rows = [row("00-ideation", "approval"), row("00-ideation", "revise"), row("00-ideation", "approval")];
  const c = change({ rows, times: [at(8), null, at(12)] });
  assert.equal(stateAt(c, at(11, 59)).approved["00-ideation"], true, "the Revise is not placed before 12:00");
  const open = change({ rows: rows.slice(0, 2), times: [at(8), null] });
  assert.equal(stateAt(open, at(23, 59)).approved["00-ideation"], true);
  const next = change({ rows: [...rows.slice(0, 2), row("00-ideation", "approval", "2026-12-03")], times: [at(8), null, at(9, 0, 3)] });
  assert.equal(stateAt(next, at(23, 59)).approved["00-ideation"], true);
  assert.equal(stateAt(next, at(0, 0, 2)).approved["00-ideation"], false, "the next day it lies in the past");
});
