// C004-T-004 (C004-ADR-002, C004-IF-003 §2 and §3, C004-REQ-106, C004-NFR-201): the transcript reader on the sample
// transcripts of tests/fixtures/transcripts/ — the facts, lines cut at every buffer size and the file cut at every byte,
// CRLF lines, unreadable lines and files, the period filter, and no marker string in any returned fact.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { forEachLine, promptFact, readTrace, readTranscripts, roleOf, sddWords, shellFact } from "../../../src/usage/reader.ts";
import { namedByNumber } from "../../../src/usage/naming.ts";
import { repoRoot } from "../../helpers.ts";

const FIXTURE = join(repoRoot(), "tests", "fixtures", "transcripts");
const MARK = "ZQX-MARK-7731";
const NUMBERS = new Set(["002", "003"]);
const at = (m: number) => Date.parse(`2026-12-01T10:${String(m).padStart(2, "0")}:00.000Z`);

function copy() {
  const dir = mkdtempSync(join(tmpdir(), "sdd-transcripts-"));
  cpSync(FIXTURE, dir, { recursive: true });
  return { dir, done: () => rmSync(dir, { recursive: true, force: true }) };
}

test("the facts of the sample main session and its dispatch", () => {
  const f = readTranscripts(FIXTURE, { since: null, numbers: NUMBERS });
  assert.deepEqual(f.unreadable, { files: 0, lines: 0 });
  assert.equal(f.files, 2);
  assert.equal(f.mains.length, 1);
  const m = f.mains[0]!;
  assert.equal(m.session, "sess-a");
  assert.deepEqual(m.requests, [
    { time: at(5), input: 100, cacheCreation: 20, cacheReads: 500, output: 30 },
    { time: at(7), input: 400, cacheCreation: 0, cacheReads: 0, output: 0 },
    { time: at(11), input: 1, cacheCreation: 2, cacheReads: 3, output: 4 },
    { time: at(21), input: 10, cacheCreation: 0, cacheReads: 0, output: 5 },
  ]);
  assert.deepEqual(m.prompts, [
    { time: at(0), command: "/architect:specify", named: "002", several: false, phaseWord: null },
    { time: at(20), command: null, named: "003", several: false, phaseWord: null },
    { time: at(30), command: "/architect:revise", named: "002", several: false, phaseWord: "spec" },
  ]);
  assert.deepEqual(m.shellCalls, [
    { time: at(5), verb: "change revise", change: "002", phase: "10-spec", decision: null },
    { time: at(21), verb: "gate record", change: "002", phase: "10-spec", decision: "stop" },
  ]);
  assert.deepEqual(m.questions, [{ start: at(7), end: at(9) }]);
  assert.equal(m.times[0], at(0));
  assert.equal(m.times.at(-1), at(31));
  assert.equal(f.dispatches.length, 1);
  const d = f.dispatches[0]!;
  assert.deepEqual(
    { session: d.session, first: d.first, role: d.role, sddCalls: d.sddCalls, requests: d.requests.length },
    { session: "sess-a", first: at(12), role: "sdd-critic", sddCalls: 2, requests: 2 },
  );
  assert.deepEqual(d.requests[0], { time: at(13), input: 50, cacheCreation: 5, cacheReads: 1000, output: 7 });
});

test("no returned fact holds a marker string or other transcript text (C004-TS-113, reader part)", () => {
  const f = readTranscripts(FIXTURE, { since: null, numbers: NUMBERS });
  const text = JSON.stringify(f);
  assert.equal(text.includes(MARK), false);
  assert.equal(/ZQX|thinking|brief|answer|summary|hook output/.test(text), false);
  // Every string value is an enum, an ID-like word or a change number.
  const strings: string[] = [];
  JSON.stringify(f, (_k, v) => (typeof v === "string" && strings.push(v), v));
  for (const s of strings) assert.match(s, /^(sess-a|\/architect:[a-z]+|\d{3}|[a-z]+ [a-z]+|00-ideation|10-spec|20-plan|spec|stop|revise|sdd-[a-z-]+|other)$/, s);
});

test("forEachLine gives the same lines at every buffer size, CRLF stripped, empty lines skipped, multi-byte characters whole", () => {
  // Written here, not committed: git stores the repository's text files with LF only.
  const dir = mkdtempSync(join(tmpdir(), "sdd-transcripts-"));
  try {
    const file = join(dir, "lines.jsonl");
    const lines = ['{"a":"é — 漢字 🙂"}', '{"b":"' + "x".repeat(70) + '"}', '{"c":"two\\r"}', '{"d":4}'];
    writeFileSync(file, `${lines[0]}\r\n\r\n${lines[1]}\n\n${lines[2]}\r\n${lines[3]}`);
    const size = readFileSync(file).length;
    for (let b = 1; b <= size + 1; b++) {
      const got: string[] = [];
      forEachLine(file, (l) => got.push(l), b);
      assert.deepEqual(got, lines, `buffer ${b}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a transcript with CRLF line ends gives the same facts as with LF", () => {
  const w = copy();
  try {
    const lf = readTranscripts(w.dir, { since: null, numbers: NUMBERS });
    for (const p of [join(w.dir, "sess-a.jsonl"), join(w.dir, "sess-a", "subagents", "agent-a1.jsonl")]) writeFileSync(p, readFileSync(p, "utf8").split("\n").join("\r\n"));
    assert.deepEqual(readTranscripts(w.dir, { since: null, numbers: NUMBERS }), lf);
  } finally {
    w.done();
  }
});

test("a file cut at any byte gives the facts of its complete lines; a cut-off last line counts only when it does not parse", () => {
  const bytes = readFileSync(join(FIXTURE, "sess-a.jsonl"));
  const w = copy();
  try {
    rmSync(join(w.dir, "sess-a"), { recursive: true, force: true });
    const file = join(w.dir, "sess-a.jsonl");
    for (let cut = 0; cut <= bytes.length; cut++) {
      const head = bytes.subarray(0, cut);
      writeFileSync(file, head);
      const last = head.lastIndexOf(0x0a);
      const complete = head.subarray(0, last + 1);
      const rest = head.subarray(last + 1).toString("utf8");
      let parses = false;
      try {
        parses = typeof JSON.parse(rest) === "object";
      } catch {
        parses = false;
      }
      const f = readTranscripts(w.dir, { since: null, numbers: NUMBERS });
      writeFileSync(file, Buffer.concat([complete, parses ? Buffer.from(rest + "\n") : Buffer.alloc(0)]));
      const g = readTranscripts(w.dir, { since: null, numbers: NUMBERS });
      assert.deepEqual(f.mains, g.mains, `cut ${cut}`);
      assert.equal(f.unreadable.lines, rest.trim() !== "" && !parses ? 1 : 0, `cut ${cut}`);
    }
  } finally {
    w.done();
  }
});

test("an invalid line is counted and the rest totalled; a folder named *.jsonl counts one unreadable file", () => {
  const w = copy();
  try {
    const file = join(w.dir, "sess-a.jsonl");
    writeFileSync(file, readFileSync(file, "utf8") + "{not json\n[1,2]\n\n");
    mkdirSync(join(w.dir, "s2.jsonl"));
    const f = readTranscripts(w.dir, { since: null, numbers: NUMBERS });
    assert.deepEqual(f.unreadable, { files: 1, lines: 2 });
    assert.equal(f.mains.length, 1);
    assert.equal(f.mains[0]!.requests.length, 4);
    assert.equal(f.dispatches.length, 1);
  } finally {
    w.done();
  }
});

// The tables of C004-TS-114 to C004-TS-116 on the reader; their CLI test files come with C004-T-015.
const LINES_OF_S1 = (() => {
  const u = (m: number) => JSON.stringify({ type: "user", timestamp: new Date(at(m)).toISOString(), message: { role: "user", content: "go on" } });
  const a = (m: number) => JSON.stringify({ type: "assistant", timestamp: new Date(at(m)).toISOString(), message: { id: `msg_${m}`, role: "assistant", content: [], usage: { input_tokens: 400, cache_creation_input_tokens: 50, cache_read_input_tokens: 9, output_tokens: 50 } } });
  return [u(1), a(2), u(3), u(4), a(5), u(6), u(7), a(8), u(9), u(10)];
})();
for (const c of [
  { name: 'C004-TS-114: an 11th line "{not json"', tail: "{not json\n", folder: false, unreadable: { files: 0, lines: 1 } },
  { name: "C004-TS-114: an 11th line cut off after 40 characters, at the end of the file", tail: LINES_OF_S1[1]!.slice(0, 40), folder: false, unreadable: { files: 0, lines: 1 } },
  { name: 'C004-TS-115: a folder named "s2.jsonl"', tail: "", folder: true, unreadable: { files: 1, lines: 0 } },
  { name: "C004-TS-116: every line a valid record", tail: "", folder: false, unreadable: { files: 0, lines: 0 } },
])
  test(`${c.name} — the reader counts it and still totals 1500`, () => {
    const dir = mkdtempSync(join(tmpdir(), "sdd-transcripts-"));
    try {
      writeFileSync(join(dir, "s1.jsonl"), LINES_OF_S1.join("\n") + "\n" + c.tail);
      if (c.folder) mkdirSync(join(dir, "s2.jsonl"));
      const f = readTranscripts(dir, { since: null, numbers: NUMBERS });
      assert.deepEqual(f.unreadable, c.unreadable);
      const total = f.mains.flatMap((m) => m.requests).reduce((n, q) => n + q.input + q.cacheCreation + q.output, 0);
      assert.equal(total, 1500);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

test("the period filter skips files modified before it; every main session on request; a second pass reads main sessions only", () => {
  const w = copy();
  try {
    const old = new Date("2026-11-01T00:00:00Z");
    utimesSync(join(w.dir, "sess-a.jsonl"), old, old);
    const since = Date.parse("2026-11-15T00:00:00Z");
    let f = readTranscripts(w.dir, { since, numbers: NUMBERS });
    assert.deepEqual([f.mains.length, f.dispatches.length, f.files], [0, 1, 1], "the old main session is skipped, its recent dispatch read");
    f = readTranscripts(w.dir, { since, allMainSessions: true, numbers: NUMBERS });
    assert.equal(f.mains.length, 1);
    f = readTranscripts(w.dir, { since: old.getTime(), mainSessionsOnly: true, numbers: NUMBERS });
    assert.deepEqual([f.mains.length, f.dispatches.length, f.files], [1, 0, 1], "the second pass reads no dispatch again");
    f = readTranscripts(w.dir, { since: old.getTime(), mainSessionsOnly: true, skip: new Set(["sess-a"]), numbers: NUMBERS });
    assert.deepEqual([f.mains.length, f.dispatches.length, f.files], [0, 0, 0], "a main session already read is not read again");
    utimesSync(join(w.dir, "sess-a", "subagents", "agent-a1.jsonl"), old, old);
    f = readTranscripts(w.dir, { since, numbers: NUMBERS });
    assert.deepEqual([f.mains.length, f.dispatches.length, f.files], [0, 0, 0]);
  } finally {
    w.done();
  }
});

test("sdd shell calls: `sdd` or `node …sdd.mjs` as the first words, quotes removed", () => {
  assert.deepEqual(sddWords("sdd change revise 002 10-spec --reason x"), ["change", "revise", "002", "10-spec", "--reason", "x"]);
  assert.deepEqual(sddWords('"node" "plugins/architect/scripts/sdd.mjs" usage 002'), ["usage", "002"]);
  assert.equal(sddWords("npx sdd lint"), null);
  assert.equal(sddWords("node other.mjs"), null);
  assert.equal(sddWords("cd x && sdd lint"), null);
  assert.deepEqual(shellFact(["gate", "record", "002", "20-plan", "--decision", "revise", "--note", "n"], 1), { time: 1, verb: "gate record", change: "002", phase: "20-plan", decision: "revise" });
  assert.deepEqual(shellFact(["change", "stop", "002", "--reason", "r"], 2), { time: 2, verb: "change stop", change: "002", phase: null, decision: null });
});

test("sdd shell calls: a number or phase inside an option's value is not the call's change or phase", () => {
  const f = (c: string) => shellFact(sddWords(c)!, 1);
  assert.deepEqual(f('sdd change revise --reason "as 003 did in 20-plan" 002 10-spec'), { time: 1, verb: "change revise", change: "002", phase: "10-spec", decision: null });
  assert.deepEqual(f("sdd gate record 002 10-spec --note 'like 003 20-plan' --decision=revise"), { time: 1, verb: "gate record", change: "002", phase: "10-spec", decision: "revise" });
  assert.deepEqual(f('sdd --cwd 003 change stop 002 --reason "unfinished'), { time: 1, verb: "change stop", change: "002", phase: null, decision: null });
});

test("sdd shell calls of a main session that no rule uses leave no fact, so no word of them is kept", () => {
  assert.equal(shellFact(["lint", "002"], 1), null);
  assert.equal(shellFact([MARK, MARK, "002"], 1), null);
  assert.equal(shellFact([], 1), null);
});

test("prompts: tool results, meta, compaction summaries and tagged local output are no prompts", () => {
  const u = (content: unknown, extra: Record<string, unknown> = {}) => ({ type: "user", message: { content }, ...extra });
  assert.equal(promptFact(u([{ type: "tool_result", tool_use_id: "x", content: "002" }]), 1, NUMBERS), null);
  assert.equal(promptFact(u("002", { isMeta: true }), 1, NUMBERS), null);
  assert.equal(promptFact(u("002", { isCompactSummary: true }), 1, NUMBERS), null);
  assert.equal(promptFact(u("<local-command-stdout>002</local-command-stdout>"), 1, NUMBERS), null);
  assert.deepEqual(promptFact(u([{ type: "text", text: "/architect:ideate" }]), 1, NUMBERS), { time: 1, command: "/architect:ideate", named: null, several: false, phaseWord: null });
  assert.deepEqual(promptFact(u("<command-name>/architect:revise</command-name><command-args>003 20-plan</command-args>"), 1, NUMBERS), { time: 1, command: "/architect:revise", named: "003", several: false, phaseWord: "20-plan" });
});

test("prompts: agent notifications, hand-backs and interrupts are not typed by P-01, with or without isMeta", () => {
  const u = (content: unknown, extra: Record<string, unknown> = {}) => ({ type: "user", message: { content }, ...extra });
  for (const extra of [{ origin: { kind: "task-notification" } }, { origin: { kind: "task_notification" } }, { origin: { kind: "peer" } }, { turnOrigin: "task-notification" }, { turnOrigin: { kind: "peer" } }])
    assert.equal(promptFact(u("CHG-002", extra), 1, NUMBERS), null, JSON.stringify(extra));
  assert.equal(promptFact(u("<task-notification>CHG-002</task-notification>"), 1, NUMBERS), null);
  assert.equal(promptFact(u([{ type: "text", text: "[Request interrupted by user for tool use]" }]), 1, NUMBERS), null);
  assert.notEqual(promptFact(u("CHG-002", { origin: { kind: "human" } }), 1, NUMBERS), null);
});

test("prompts: text that the host adds in tags names no change", () => {
  const u = (content: unknown) => ({ type: "user", message: { content } });
  const reminder = "<system-reminder>\nopened .sdd/003-x, CHG-003\n</system-reminder>";
  assert.equal(promptFact(u([{ type: "text", text: reminder }]), 1, NUMBERS), null);
  assert.deepEqual(promptFact(u([{ type: "text", text: reminder }, { type: "text", text: "go on with 002" }]), 1, NUMBERS), { time: 1, command: null, named: "002", several: false, phaseWord: null });
  assert.equal(promptFact(u("<ide_opened_file>003</ide_opened_file>/architect:ideate"), 1, NUMBERS)!.command, "/architect:ideate");
});

test("prompts: a prompt that names two changes is told from one that names none (C004-IF-003 §4 items 1 and 2)", () => {
  const p = (t: string) => promptFact({ type: "user", message: { content: t } }, 1, NUMBERS)!;
  assert.deepEqual([p("/architect:plan").named, p("/architect:plan").several], [null, false]);
  assert.deepEqual([p("/architect:plan 002 003").named, p("/architect:plan 002 003").several], [null, true]);
  assert.deepEqual([p("/architect:plan 009").named, p("/architect:plan 009").several], [null, false], "009 is no change of the workspace");
});

test("prompts: only the commands that a rule uses are kept as a command word", () => {
  const c = (t: string) => promptFact({ type: "user", message: { content: t } }, 1, NUMBERS)!.command;
  for (const w of ["new", "ideate", "specify", "plan", "revise"]) assert.equal(c(`/architect:${w} x`), `/architect:${w}`);
  assert.equal(c(`/${MARK} 002`), null);
  assert.equal(c("/home/someone/file"), null);
});

test("readTrace sums the passes of one command for its usage.read event", () => {
  const f = { mains: [], dispatches: [], files: 2, lines: 18, unreadable: { files: 1, lines: 3 } };
  assert.deepEqual(readTrace([f, { ...f, files: 1, lines: 2 }], 12.4), { files: 3, lines: 20, unreadable_files: 2, unreadable_lines: 6, ms: 12 });
});

test("namedByNumber: CHG-NNN, a full ID or a free three-digit word of a workspace change; two changes name none", () => {
  const n = (t: string) => namedByNumber(t, NUMBERS);
  assert.equal(n("continue CHG-003"), "003");
  assert.equal(n("continue chg-003"), "003");
  assert.equal(n("look at C003-REQ-101 again"), "003");
  assert.equal(n("/architect:ideate 003"), "003");
  assert.equal(n("compare 002 with 003"), null);
  assert.equal(n("go on"), null);
  assert.equal(n("version 1.002 or 002a or x-002"), null);
  assert.equal(n("change 009"), null, "not a change of the workspace");
  assert.equal(n("CHG-002 and C002-TS-101"), "002");
});

test("roleOf: the nine specialists with or without the architect: prefix, everything else other", () => {
  assert.equal(roleOf("architect:sdd-critic"), "sdd-critic");
  assert.equal(roleOf("sdd-planner"), "sdd-planner");
  assert.equal(roleOf("general-purpose"), "other");
  assert.equal(roleOf("main"), "other");
  assert.equal(roleOf(undefined), "other");
});
