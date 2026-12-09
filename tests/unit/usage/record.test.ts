// C004-T-003 (C004-IF-002, C004-IF-003 §7, C004-INV-02): the usage record — skipped lines counted, the atomic append
// leaves every earlier byte as it was and puts the new lines last.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appendEntries, entryLine, isUsageEntry, readRecord, type UsageEntry } from "../../../src/usage/record.ts";

const figures = { total: 120, input: 100, cache_creation: 20, cache_reads: 500, output: 0, working_time: 60, sdd_calls: 0, requests: 1 };
const mainFigures = { total: 120, input: 100, cache_creation: 20, cache_reads: 500, output: 0, sdd_calls: 0, requests: 1 };
const entry = (o: Partial<UsageEntry> = {}): UsageEntry => ({
  schema: 1,
  change: "CHG-002",
  phase: "10-spec",
  event: "approval",
  time: "2026-11-20T11:00:00+01:00",
  kind: "first pass",
  opens: null,
  baseline: false,
  host: "claude-code",
  window_opened: "2026-11-20T10:00:00+01:00",
  totals: figures,
  by_role: { main: mainFigures },
  unassigned: null,
  unreadable: { files: 0, lines: 0 },
  ...o,
});

function workspace() {
  const root = mkdtempSync(join(tmpdir(), "sdd-record-"));
  mkdirSync(join(root, ".sdd"));
  return { root, file: join(root, ".sdd", "usage.jsonl"), done: () => rmSync(root, { recursive: true, force: true }) };
}

test("isUsageEntry follows C004-IF-002", () => {
  assert.equal(isUsageEntry(entry()), true);
  assert.equal(isUsageEntry(entry({ event: "revise", opens: "correction" })), true);
  assert.equal(isUsageEntry({ ...entry(), extra: 1 }), false, "additional property");
  assert.equal(isUsageEntry(entry({ change: "CHG-2" })), false);
  assert.equal(isUsageEntry(entry({ event: "revise", opens: null })), false, "a revise names what it opens");
  assert.equal(isUsageEntry(entry({ opens: "revision" })), false, "an approval opens nothing");
  assert.equal(isUsageEntry(entry({ time: "2026-11-20 11:00" })), false);
  assert.equal(isUsageEntry(entry({ window_opened: null })), false, "no window: kind and totals null");
  assert.equal(isUsageEntry(entry({ window_opened: null, kind: null, totals: null, by_role: null })), true);
  assert.equal(isUsageEntry(entry({ totals: null })), false, "by_role null with totals null");
  assert.equal(isUsageEntry(entry({ by_role: { main: { ...mainFigures, sdd_calls: 1 } } })), false, "main has sdd_calls 0");
  assert.equal(isUsageEntry(entry({ by_role: { "sdd-critic": { ...mainFigures, sdd_calls: 3 } } })), true);
  assert.equal(isUsageEntry(entry({ by_role: { "my-agent": mainFigures } as never })), false, "a role outside the fixed list");
  assert.equal(isUsageEntry(entry({ totals: { ...figures, input: -1 } })), false);
  assert.equal(isUsageEntry(entry({ unreadable: { files: 0 } as never })), false);
});

test("readRecord skips and counts lines that do not parse or match; empty lines and CRLF are tolerated", () => {
  const w = workspace();
  try {
    assert.deepEqual(readRecord(w.root), { entries: [], skipped: 0 }, "no file");
    writeFileSync(w.file, [entryLine(entry()), "{not json", "", JSON.stringify({ schema: 2 }), "[1]", entryLine(entry({ change: "CHG-003" })) + "\r", ""].join("\n"));
    const r = readRecord(w.root);
    assert.equal(r.skipped, 3);
    assert.deepEqual(r.entries.map((e) => e.change), ["CHG-002", "CHG-003"]);
  } finally {
    w.done();
  }
});

test("appendEntries creates the file, keeps earlier bytes and adds the new lines last", () => {
  const w = workspace();
  try {
    appendEntries(w.root, [entry()]);
    assert.equal(readFileSync(w.file, "utf8"), entryLine(entry()) + "\n");
    // Earlier content byte for byte, including a line that does not parse and one without a final LF.
    const before = Buffer.from("x-not-json\r\n" + entryLine(entry({ change: "CHG-003" })), "utf8");
    writeFileSync(w.file, before);
    appendEntries(w.root, [entry({ change: "CHG-004" }), entry({ change: "CHG-005" })]);
    const after = readFileSync(w.file);
    assert.deepEqual(after.subarray(0, before.length), before);
    assert.equal(after.subarray(before.length).toString("utf8"), "\n" + entryLine(entry({ change: "CHG-004" })) + "\n" + entryLine(entry({ change: "CHG-005" })) + "\n");
    appendEntries(w.root, []);
    assert.deepEqual(readFileSync(w.file), after, "an empty append writes nothing");
    assert.deepEqual(readdirSync(join(w.root, ".sdd")), ["usage.jsonl"], "no temporary file left");
  } finally {
    w.done();
  }
});

test("entryLine writes the keys in schema order", () => {
  const shuffled = Object.fromEntries(Object.entries(entry()).reverse()) as unknown as UsageEntry;
  assert.equal(entryLine(shuffled), entryLine(entry()));
  assert.ok(entryLine(entry()).startsWith('{"schema":1,"change":"CHG-002","phase":"10-spec","event":"approval"'));
});
