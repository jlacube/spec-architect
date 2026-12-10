// C004-T-007 (C004-REQ-105, C004-REQ-109, C004-REQ-110; C004-IF-003 §7, C004-IF-002): the entry of a gate event, with
// tables from the Given steps of C004-TS-109, C004-TS-110, C004-TS-112, C004-TS-120, C004-TS-121, C004-TS-123 to
// C004-TS-125, C004-TS-150 and C004-TS-160. Every entry is validated against the schema of C004-IF-002 (`checked()`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readTranscripts } from "../../../src/usage/reader.ts";
import { buildEntry, intervalOf, isoTime } from "../../../src/usage/entry.ts";
import { windowsOf } from "../../../src/usage/windows.ts";
import { approval, at, checked, dispatch, entries, request, revise, session } from "./facts.ts";

const SPEC = [approval("00-ideation", at(10)), approval("10-spec", at(11))];

test("C004-TS-109: the closing entry sums the tokens of its window by type", () => {
  const [e] = entries({
    mains: [session("s", [{ time: at(10, 5), named: "002", requests: [request(at(10, 6), [100, 20, 500, 30]), request(at(10, 30), [200, 0, 1000, 50])] }])],
    dispatches: [dispatch("s", at(10, 10), [request(at(10, 10), [1000, 300, 4000, 200])])],
    events: SPEC,
  });
  assert.deepEqual({ ...e!.totals, working_time: 0 }, { total: 1900, input: 1300, cache_creation: 320, cache_reads: 5500, output: 280, working_time: 0, sdd_calls: 0, requests: 3 });
  assert.deepEqual([e!.change, e!.phase, e!.event, e!.kind, e!.opens, e!.baseline, e!.time, e!.window_opened], ["CHG-002", "10-spec", "approval", "first pass", null, false, isoTime(at(11)), isoTime(at(10))]);
});

test("C004-TS-110: a request recorded twice counts once, from the transcript file to the entry", () => {
  const dir = mkdtempSync(join(tmpdir(), "sdd-entry-"));
  try {
    const record = (output_tokens: number) => JSON.stringify({ type: "assistant", timestamp: new Date(at(10, 6)).toISOString(), message: { id: "msg_1", content: [], usage: { input_tokens: 100, cache_creation_input_tokens: 20, cache_read_input_tokens: 500, output_tokens } } });
    writeFileSync(join(dir, "s.jsonl"), [JSON.stringify({ type: "user", timestamp: new Date(at(10, 5)).toISOString(), message: { content: "/architect:specify 002" } }), record(30), record(30), ""].join("\n"));
    const [e] = entries({ mains: readTranscripts(dir, { since: null, numbers: new Set(["002"]) }).mains, events: SPEC });
    assert.deepEqual([e!.totals!.total, e!.totals!.cache_reads, e!.totals!.requests], [150, 500, 1]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("C004-TS-112: only the sdd calls of dispatches count", () => {
  const [e] = entries({
    mains: [session("s", [{ time: at(10, 5), named: "002", requests: [request(at(10, 6), 1)], calls: [{ time: at(10, 7), verb: "gate record", decision: "stop" }] }])],
    dispatches: [dispatch("s", at(10, 10), [request(at(10, 11), 1), request(at(10, 12), 1)], { sddCalls: 2 })],
    events: SPEC,
  });
  assert.equal(e!.totals!.sdd_calls, 2);
});

test("C004-TS-120: a request counts in the window of its time", () => {
  const [e] = entries({
    mains: [session("s", [{ time: at(10, 29), named: "002", requests: [request(at(10, 30), 500)] }, { time: at(11, 29), named: "002", requests: [request(at(11, 30), 700)] }])],
    events: [...SPEC, approval("20-plan", at(12))],
  });
  assert.deepEqual([e!.phase, e!.totals!.total], ["20-plan", 700]);
});

test("C004-TS-121: every request of a dispatch takes the time of its first record; no other entry counts them", () => {
  const list = entries(
    {
      mains: [session("s", [{ time: at(10, 50), named: "002" }])],
      dispatches: [dispatch("s", at(10, 55), [request(at(10, 55), 1000), request(at(11, 5), 1000), request(at(11, 20), 1000)])],
      events: [approval("00-ideation", at(9)), approval("10-spec", at(11)), approval("20-plan", at(12))],
    },
    0,
    true,
  );
  assert.deepEqual(list.map((e) => [e.phase, e.totals?.total ?? null, e.unassigned!.total]), [["00-ideation", null, 0], ["10-spec", 3000, 0], ["20-plan", 0, 0]]);
});

test("C004-TS-123: a request after the last approval is unassigned, in exactly one entry", () => {
  const list = entries(
    {
      mains: [session("s", [{ time: at(12, 20), named: "002", requests: [request(at(12, 20), 400)] }, { time: at(13, 30), named: "002", requests: [request(at(13, 30), 600)] }])],
      events: [approval("10-spec", at(11)), approval("20-plan", at(12)), revise("10-spec", at(13)), approval("10-spec", at(14))],
    },
    1,
  );
  assert.deepEqual(list.map((e) => [e.event, e.kind, e.totals?.total ?? null, e.unassigned!.total]), [["approval", "first pass", 0, 0], ["revise", null, null, 400], ["approval", "revision", 600, 0]]);
});

test("C004-TS-124: the request of a turn that names no change is unassigned", () => {
  const [e] = entries({
    mains: [session("s", [{ time: at(9, 5), named: null, requests: [request(at(9, 5), 50)] }, { time: at(9, 10), named: "002", requests: [request(at(9, 10), 1000)] }])],
    events: [approval("00-ideation", at(9)), approval("10-spec", at(10))],
  });
  assert.deepEqual([e!.totals!.total, e!.unassigned!.total, e!.unassigned!.requests], [1000, 50, 1]);
});

test("C004-TS-125: over the entries of a change every request is counted exactly once", () => {
  const turn = (time: number, total: number, named: string | null = "002") => ({ time, named, requests: [request(time, total)] });
  const list = entries(
    {
      // 9 requests of 5000 in all; 600 of them outside every window: 250 and 150 in a session that names no change, and
      // 200 before that session's first prompt.
      mains: [
        session("s", [turn(at(8, 10), 500), turn(at(8, 40), 700), turn(at(9, 20), 900), turn(at(9, 50), 600), turn(at(10, 30), 800), turn(at(11, 50), 900)]),
        session("t", [turn(at(8, 30), 250, null), turn(at(10, 45), 150, null)]),
        { ...session("u", []), requests: [request(at(9, 30), 200)], times: [at(9, 30)] },
      ],
      events: [approval("00-ideation", at(9)), approval("10-spec", at(10)), approval("20-plan", at(12))],
      ideation: at(8),
    },
    0,
  );
  const sum = (f: (e: (typeof list)[number]) => number) => list.reduce((n, e) => n + f(e), 0);
  assert.equal(list.length, 3);
  assert.equal(sum((e) => e.unassigned!.total), 600);
  assert.equal(sum((e) => e.totals!.total + e.unassigned!.total), 5000);
  assert.equal(sum((e) => e.totals!.requests + e.unassigned!.requests), 9);
});

test("C004-TS-150: the closing entry splits its figures by role", () => {
  const [e] = entries({
    mains: [session("s", [{ time: at(10, 5), named: "002", requests: [request(at(10, 6), 400)] }])],
    dispatches: [dispatch("s", at(10, 9), [request(at(10, 10), 1000), request(at(10, 20), 500)], { role: "sdd-spec-writer", sddCalls: 1 }), dispatch("s", at(10, 14), [request(at(10, 15), 300)])],
    events: SPEC,
  });
  assert.deepEqual([e!.totals!.total, e!.totals!.requests], [2200, 4]);
  const f = (total: number, requests: number, sdd_calls = 0) => ({ total, input: total, cache_creation: 0, cache_reads: 0, output: 0, sdd_calls, requests });
  assert.deepEqual(e!.by_role, { main: f(400, 1), "sdd-spec-writer": f(1500, 2, 1), other: f(300, 1) });
  assert.deepEqual(Object.keys(e!.by_role!), ["main", "sdd-spec-writer", "other"]);
});

test("C004-TS-160: a correction ordered at G3 takes its own work; the plan window keeps the rest", () => {
  const turn = (time: number, total: number) => ({ time, named: "002", requests: [request(time, total)] });
  const list = entries(
    {
      mains: [session("s", [turn(at(12, 30), 500), turn(at(13, 20), 900), turn(at(13, 50), 300)])],
      events: [approval("10-spec", at(11)), revise("10-spec", at(13), "correction"), approval("10-spec", at(13, 40)), approval("20-plan", at(14))],
    },
    2,
  );
  assert.deepEqual(list.map((e) => [e.phase, e.kind, e.totals!.total]), [["10-spec", "correction", 900], ["20-plan", "first pass", 800]]);
});

test("the events of the table of §7 that close no window, and those that close one and open another", () => {
  const again = entries({ mains: [], events: [approval("10-spec", at(11)), approval("20-plan", at(12)), revise("10-spec", at(13)), approval("10-spec", at(14)), approval("20-plan", at(14, 5))] })[0]!;
  assert.deepEqual([again.kind, again.window_opened, again.totals, again.by_role], [null, null, null, null], "a stale phase re-approved");
  const switched = entries({ mains: [], events: [approval("10-spec", at(11)), revise("10-spec", at(13), "correction"), revise("10-spec", at(13, 10), "revision")] })[0]!;
  assert.deepEqual([switched.kind, switched.opens, switched.window_opened, switched.totals!.total], ["correction", "revision", isoTime(at(13)), 0]);
  const first = entries({ mains: [], events: [approval("00-ideation", at(10)), revise("10-spec", at(11), "correction")] })[0]!;
  assert.deepEqual([first.kind, first.opens, first.window_opened], ["first pass", "correction", isoTime(at(10))], "a Revise at a first-pass gate");
  const stop = entries({ mains: [], events: [approval("00-ideation", at(10)), { phase: "10-spec", event: "stop", time: at(11), opens: null }] })[0]!;
  assert.deepEqual([stop.kind, stop.opens, stop.totals!.requests, stop.by_role], ["first pass", null, 0, {}], "zeros when the window holds no request");
});

test("no transcript folder: the window is named and no figure is given", () => {
  const e = checked(buildEntry({ change: "002", event: SPEC[1]!, baseline: false, windows: windowsOf(SPEC, null), assignment: null, earlier: [], unreadable: { files: 0, lines: 0 } }));
  assert.deepEqual([e.kind, e.totals, e.by_role, e.unassigned], ["first pass", null, null, null]);
});

test("the interval of an entry: live entries over the whole record, baseline entries per change", () => {
  const e = (change: string, baseline: boolean, h: number, opened: number | null = null) => ({ ...entries({ mains: [], events: SPEC })[0]!, change, baseline, time: isoTime(at(h)), window_opened: opened === null ? null : isoTime(at(opened)) });
  assert.deepEqual(intervalOf(e("CHG-002", false, 12, 10), []), [at(10), at(12)], "the first: from its window's opening");
  assert.deepEqual(intervalOf(e("CHG-002", false, 12), []), [at(12), at(12)], "without a window: empty");
  assert.deepEqual(intervalOf(e("CHG-002", false, 12, 8), [e("CHG-003", false, 11), e("CHG-002", true, 9)]), [at(11), at(12)]);
  assert.deepEqual(intervalOf(e("CHG-002", true, 12, 8), [e("CHG-002", true, 9), e("CHG-003", true, 10), e("CHG-002", false, 11)]), [at(9), at(12)]);
});

test("an unassigned request of an interval that an earlier line covers is not counted again", () => {
  const mains = [session("s", [{ time: at(10, 30), named: null, requests: [request(at(10, 30), 70)] }])];
  const live = entries({ mains, events: SPEC })[0]!;
  assert.equal(live.unassigned!.total, 70);
  const later = entries({ mains, events: SPEC, record: [{ ...live, change: "CHG-003" }] }, 1, true)[0]!;
  assert.equal(later.unassigned!.total, 0);
  assert.equal(later.unassigned!.working_time, 0);
});

test("isoTime: the local offset, milliseconds only when there are any, and no loss", () => {
  for (const t of [at(10), at(10) + 7, Date.UTC(2026, 6, 1)]) {
    assert.equal(Date.parse(isoTime(t)), t);
    assert.match(isoTime(t), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?[+-]\d{2}:\d{2}$/);
  }
  assert.equal(isoTime(at(10)).includes("."), false);
});
