// C004-T-005 (C004-REQ-109; C004-IF-003 §5.1, §5.2, §7): the windows of a change and the active one at a time, with tables
// from the Given steps of C004-TS-120, C004-TS-121, C004-TS-122 and C004-TS-160.
import { test } from "node:test";
import assert from "node:assert/strict";
import { activeIntervals, eventsOfEntries, eventsOfRows, type GateEvent, isOpenAt, windowsAt, windowsOf } from "../../../src/usage/windows.ts";
import type { UsageEntry } from "../../../src/usage/record.ts";

/** Minutes of a day as epoch milliseconds: at(13, 40) is 13:40. */
const at = (h: number, m = 0) => Date.UTC(2026, 11, 1, h, m);
const approval = (phase: GateEvent["phase"], time: number): GateEvent => ({ phase, event: "approval", time, opens: null });
const revise = (phase: GateEvent["phase"], time: number, opens: "correction" | "revision" = "revision"): GateEvent => ({ phase, event: "revise", time, opens });

test("C004-TS-120: the approval of 10-spec opens the 20-plan window; a request counts in the window of its time", () => {
  const w = windowsOf([approval("00-ideation", at(9)), approval("10-spec", at(11)), approval("20-plan", at(12))], at(8));
  assert.deepEqual(w, [
    { phase: "00-ideation", kind: "first pass", opened: at(8), closed: at(9) },
    { phase: "10-spec", kind: "first pass", opened: at(9), closed: at(11) },
    { phase: "20-plan", kind: "first pass", opened: at(11), closed: at(12) },
  ]);
  assert.equal(windowsAt(w, at(10, 30)).active?.phase, "10-spec");
  assert.equal(windowsAt(w, at(11, 30)).active?.phase, "20-plan");
});

test("C004-TS-121: the window of 10-spec holds a dispatch whose first record is at 10:55, the next window its later requests' times", () => {
  const w = windowsOf([approval("00-ideation", at(9)), approval("10-spec", at(11))], null);
  assert.equal(windowsAt(w, at(10, 55)).active?.phase, "10-spec");
  assert.equal(windowsAt(w, at(11, 5)).active?.phase, "20-plan");
});

for (const kind of ["correction", "revision"] as const)
  test(`C004-TS-122: a Revise of kind ${kind} opens a window of that kind; the first pass keeps its own`, () => {
    const w = windowsOf([approval("10-spec", at(11)), approval("20-plan", at(12)), revise("10-spec", at(13), kind), approval("10-spec", at(13, 40))], null);
    assert.deepEqual(w, [
      { phase: "10-spec", kind, opened: at(13), closed: at(13, 40) },
      { phase: "20-plan", kind: "first pass", opened: at(11), closed: at(12) },
    ]);
    assert.deepEqual(windowsAt(w, at(13, 20)).active, w[0]);
  });

test("C004-TS-160: a correction ordered at G3 suspends the plan window, which is active again from the re-approval", () => {
  const w = windowsOf([approval("10-spec", at(11)), revise("10-spec", at(13), "correction"), approval("10-spec", at(13, 40)), approval("20-plan", at(14))], null);
  const plan = { phase: "20-plan", kind: "first pass", opened: at(11), closed: at(14) } as const;
  const correction = { phase: "10-spec", kind: "correction", opened: at(13), closed: at(13, 40) } as const;
  assert.deepEqual(w, [correction, plan]);
  assert.deepEqual(windowsAt(w, at(12, 30)), { active: plan, suspended: [] });
  assert.deepEqual(windowsAt(w, at(13, 20)), { active: correction, suspended: [plan] });
  assert.deepEqual(windowsAt(w, at(13, 50)), { active: plan, suspended: [] }, "the re-approval opens no second 20-plan window");
  assert.deepEqual(activeIntervals(plan, w, at(15)), [[at(11), at(13)], [at(13, 40), at(14)]]);
  assert.deepEqual(activeIntervals(correction, w, at(15)), [[at(13), at(13, 40)]]);
});

test("a window's interval is (opened, closed]: at the closing time the old window still holds, after it the next", () => {
  const w = windowsOf([approval("10-spec", at(11)), revise("20-plan", at(12)), approval("20-plan", at(13))], null);
  assert.equal(isOpenAt(w[0]!, at(11)), false);
  assert.equal(windowsAt(w, at(12)).active?.kind, "first pass");
  assert.equal(windowsAt(w, at(12) + 1).active?.kind, "revision");
  assert.equal(windowsAt(w, at(13)).active?.kind, "revision");
  assert.equal(windowsAt(w, at(13) + 1).active, null);
});

test("a Revise of a phase whose window is open closes it and opens one of its own kind at the same time", () => {
  const w = windowsOf([approval("10-spec", at(11)), revise("10-spec", at(13), "correction"), revise("10-spec", at(13, 10), "revision"), approval("10-spec", at(13, 40))], null);
  assert.deepEqual(w.filter((x) => x.phase === "10-spec"), [
    { phase: "10-spec", kind: "correction", opened: at(13), closed: at(13, 10) },
    { phase: "10-spec", kind: "revision", opened: at(13, 10), closed: at(13, 40) },
  ]);
});

test("a re-approval with no open window closes none and opens none; a second approval of the preceding phase opens none", () => {
  const w = windowsOf([approval("10-spec", at(11)), approval("20-plan", at(12)), revise("10-spec", at(13)), approval("10-spec", at(14)), approval("20-plan", at(14, 5))], null);
  assert.equal(w.length, 2);
  assert.equal(windowsAt(w, at(14, 3)).active, null);
});

test("a Stop closes the window of its phase and leaves a suspended later one open", () => {
  const w = windowsOf([approval("10-spec", at(11)), revise("10-spec", at(13)), { phase: "10-spec", event: "stop", time: at(14), opens: null }], null);
  assert.deepEqual(w, [
    { phase: "10-spec", kind: "revision", opened: at(13), closed: at(14) },
    { phase: "20-plan", kind: "first pass", opened: at(11), closed: null },
  ]);
  assert.deepEqual(activeIntervals(w[1]!, w, at(15)), [[at(11), at(13)], [at(14), at(15)]]);
});

test("00-ideation: open from the ideate prompt; no prompt, no window; a prompt after the first approval opens none", () => {
  assert.deepEqual(windowsOf([], at(9, 30)), [{ phase: "00-ideation", kind: "first pass", opened: at(9, 30), closed: null }]);
  assert.deepEqual(windowsOf([], null), []);
  const late = windowsOf([approval("00-ideation", at(11))], at(12));
  assert.deepEqual(late, [{ phase: "10-spec", kind: "first pass", opened: at(11), closed: null }]);
  assert.equal(windowsAt(late, at(13)).active?.phase, "10-spec", "nothing suspends it");
});

test("two earlier windows are both taken out of the active intervals", () => {
  const w = windowsOf([approval("00-ideation", at(8)), approval("10-spec", at(9)), revise("00-ideation", at(10)), approval("00-ideation", at(11)), revise("10-spec", at(10, 30)), approval("10-spec", at(12))], null);
  const plan = w.find((x) => x.phase === "20-plan")!;
  assert.deepEqual(activeIntervals(plan, w, at(13)), [[at(9), at(10)], [at(12), at(13)]]);
  assert.equal(windowsAt(w, at(10, 45)).suspended.length, 2);
});

test("events from record entries keep their time and kind; from Gate log rows all or nothing", () => {
  const entry = { phase: "10-spec", event: "revise", time: "2026-12-01T14:00:00+01:00", opens: "correction" } as UsageEntry;
  assert.deepEqual(eventsOfEntries([entry]), [revise("10-spec", at(13), "correction")]);
  const rows = [
    { date: "2026-12-01", gate: "G1 (ideation)", phase: "00-ideation", event: "approval", opens: null },
    { date: "2026-12-01", gate: "G1 (ideation)", phase: "00-ideation", event: "revise", opens: "revision" },
  ] as const;
  assert.deepEqual(eventsOfRows(rows, [at(9), at(10)]), [approval("00-ideation", at(9)), revise("00-ideation", at(10))]);
  assert.equal(eventsOfRows(rows, [at(9), null]), null);
});
