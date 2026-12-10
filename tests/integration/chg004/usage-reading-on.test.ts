// C004-T-008 (C004-REQ-111, C004-REQ-102; C004-IF-001 row `usage`, C004-IF-003 §2, §7 and §9): what `sdd usage` with
// reading on prints beside the baseline entries — the open window, the unassigned figures, the warning of a missing
// transcript folder — the files that it reads, and a failed append.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { at, type BaselineGiven, type BaselineWorkspace, baselineWorkspace, brief, REVISED, ROWS, transcript, TURNS, type Turn } from "./baseline-fixture.ts";

const REVISE_CALL: Turn = { time: at(13, 59), prompt: "revise 005", calls: [[at(14), "sdd change revise 005 10-spec --reason r"]], requests: [[at(14, 30), 900]] };
const CLOSED: BaselineGiven = { rows: REVISED, turns: [...TURNS, REVISE_CALL] };

function withWorkspace(given: BaselineGiven, f: (ws: BaselineWorkspace) => void): void {
  const ws = baselineWorkspace(given);
  try {
    f(ws);
  } finally {
    ws.cleanup();
  }
}

/** Adds a main session whose file was last modified at `modified`. */
function addSession(ws: BaselineWorkspace, name: string, turns: Turn[], modified: number): void {
  const file = join(ws.transcripts, `${name}.jsonl`);
  writeFileSync(file, transcript(turns, name));
  utimesSync(file, modified / 1000, modified / 1000);
}

/** The number of transcript files read, from the one `usage.read` event. */
function filesRead(ws: BaselineWorkspace): number {
  const r = runBundled(["usage", "005"], { cwd: ws.root, env: { CLAUDE_CONFIG_DIR: ws.config, SDD_DEBUG: "1" } });
  assert.equal(r.code, 0, r.stdout + r.stderr);
  const events = r.stderr.split("\n").filter((l) => l.includes("] usage.read "));
  assert.equal(events.length, 1, r.stderr);
  return Number(/ files=(\d+) /.exec(events[0]!)![1]);
}

test("the open window of a revision and the unassigned figures since the last entry, in both output forms", () => {
  withWorkspace({ rows: REVISED.slice(0, 4), turns: [...TURNS, REVISE_CALL] }, (ws) => {
    // The request at 13:30 belongs to the Revise entry, not to the figures since it.
    addSession(ws, "other", [{ time: at(13, 25), prompt: "hello", requests: [[at(13, 30), 7]] }, { time: at(14, 35), prompt: "hello", requests: [[at(14, 40), 50]] }], at(14, 40));
    const r = ws.usage();
    assert.match(r.stdout, /\nopen window 10-spec \(revision\) since 2026-12-01 14:00: total 900 · .* requests 1\nunassigned since 2026-12-01 14:00: total 50 · .*working time 5 min · .*\nunreadable: 0 files · 0 lines\nappended: 4 baseline entries\n$/, r.stdout + r.stderr);
    assert.equal(ws.entries()[3]!.unassigned?.total, 7);
    const doc = JSON.parse(ws.usage("--json").stdout);
    assert.deepEqual(Object.keys(doc), ["change", "reading", "appended", "entries", "open_window", "unassigned"]);
    assert.deepEqual([doc.change, doc.reading, doc.appended, doc.entries.length], ["CHG-005", true, 0, 4]);
    assert.deepEqual([doc.open_window.phase, doc.open_window.kind, Date.parse(doc.open_window.since), doc.open_window.totals.total], ["10-spec", "revision", at(14), 900]);
    assert.deepEqual([Date.parse(doc.unassigned.since), doc.unassigned.totals.total], [at(14), 50]);
  });
});

test("a change in ideation has no entry to compute: no warning, its open window measured", () => {
  withWorkspace({ rows: [], turns: TURNS.slice(0, 1) }, (ws) => {
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /^Usage CHG-005 — usage reading on\nopen window 00-ideation \(first pass\) since 2026-12-01 08:20: total 300 · .*\nunreadable: 0 files · 0 lines\n$/);
    assert.equal(ws.record(), null);
  });
});

test("phase commands without a number name the change that they take (C004-IF-003 §4 item 2)", () => {
  withWorkspace({ turns: TURNS.map((t, i) => (i === 0 ? t : { ...t, prompt: t.prompt.replace(" 005", "") })) }, (ws) => {
    assert.equal(ws.usage().code, 0);
    assert.deepEqual(ws.entries().map((e) => e.totals?.total), [300, 500, 700]);
  });
});

test("a missing transcript folder: WARN-CLI-002, no entry; with --json the warning goes to standard error", () => {
  withWorkspace({}, (ws) => {
    rmSync(ws.transcripts, { recursive: true });
    const warning = `WARN-CLI-002: \`no session transcripts at ${ws.transcripts}; usage not measured\`. Fix: `;
    const r = ws.usage();
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.ok(r.stdout.startsWith(warning), r.stdout);
    assert.doesNotMatch(r.stdout, /^(appended|unreadable):/m);
    const j = ws.usage("--json");
    assert.ok(j.stderr.startsWith(warning), j.stderr);
    assert.deepEqual(JSON.parse(j.stdout), { change: "CHG-005", reading: true, appended: 0, entries: [], open_window: null, unassigned: null });
    assert.equal(ws.record(), null);
  });
});

test("a missing transcript folder leaves the open window that the record gives unmeasured", () => {
  withWorkspace({ rows: ROWS.slice(0, 2) }, (ws) => {
    assert.equal(ws.usage().code, 0);
    rmSync(ws.transcripts, { recursive: true });
    assert.match(ws.usage().stdout, /\nopen window 20-plan \(first pass\) since 2026-12-01 11:00: not measured\nunassigned since 2026-12-01 11:00: not measured\n$/);
  });
});

test("a gate event without an entry opens its window at its §9 time", () => {
  withWorkspace({ rows: ROWS.slice(0, 2) }, (ws) => {
    assert.equal(ws.usage().code, 0);
    const file = join(ws.root, ".sdd", "usage.jsonl");
    const first = readFileSync(file, "utf8").split("\n")[0]! + "\n";
    writeFileSync(file, first);
    const r = ws.usage();
    assert.match(r.stdout, /\nopen window 20-plan \(first pass\) since 2026-12-01 11:00: total 700 · /, r.stdout);
    assert.equal(readFileSync(file, "utf8"), first, "a change with an entry gets no baseline entry");
  });
});

test("C004-IF-003 §2: every main session is read once for the baseline, afterwards those modified since the last entry", () => {
  withWorkspace(CLOSED, (ws) => {
    addSession(ws, "early", [{ time: at(7), prompt: "hello" }], at(7));
    assert.equal(filesRead(ws), 2, "the baseline run");
    assert.equal(ws.entries().length, 5);
    utimesSync(join(ws.transcripts, "sess.jsonl"), at(14, 30) / 1000, at(14, 30) / 1000);
    assert.equal(filesRead(ws), 0, "nothing was modified since 15:00");
    addSession(ws, "late", [{ time: at(15, 10), prompt: "go on with 005" }], at(15, 20));
    assert.equal(filesRead(ws), 1);
  });
});

test("C004-IF-003 §4 item 3: a phase command without a number on the day of a Revise row needs the main sessions of that day", () => {
  withWorkspace(CLOSED, (ws) => {
    addSession(ws, "day-before", [{ time: at(0) - 3600_000, prompt: "hello" }], at(0) - 3600_000);
    assert.equal(ws.usage().code, 0);
    utimesSync(join(ws.transcripts, "sess.jsonl"), at(14, 30) / 1000, at(14, 30) / 1000);
    addSession(ws, "late", [{ time: at(14, 5), prompt: "/architect:specify" }], at(15, 20));
    assert.equal(filesRead(ws), 2, "the late session and the one that times the Revise");
  });
});

test("a failed append leaves the record byte for byte as before (exit 3)", () => {
  withWorkspace({}, (ws) => {
    const file = join(ws.root, ".sdd", "usage.jsonl");
    writeFileSync(file, "a line that is no entry\n");
    const r = runBundled(["usage", "005"], { cwd: ws.root, env: { CLAUDE_CONFIG_DIR: ws.config, SDD_TEST_FAULT: "atomic-write-after-bytes=10" } });
    assert.equal(r.code, 3, r.stdout + r.stderr);
    assert.match(r.stderr, /ERR-CLI-017/);
    assert.equal(readFileSync(file, "utf8"), "a line that is no entry\n");
    assert.deepEqual(ws.usage().code, 0);
    assert.match(readFileSync(file, "utf8"), /^a line that is no entry\n\{/, "a later run appends after the earlier bytes");
    assert.deepEqual(readFileSync(file, "utf8").split("\n").slice(1, 4).map((l) => brief(JSON.parse(l))[4]), [300, 500, 700]);
  });
});
