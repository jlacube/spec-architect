// C004-T-005 (C004-REQ-111; C004-IF-003 §9, §4 item 3): the Gate log rows, the one `git log` call and the times of the
// gate events, with tables from the Given steps of C004-TS-126, C004-TS-127, C004-TS-153 and C004-TS-164.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createdAt, folderBirth, gateLogRows, type GitHistory, readGitHistory, type RunGit, timeRows } from "../../../src/usage/history.ts";
import type { MainSessionFacts, PromptFact, ShellCallFact } from "../../../src/usage/reader.ts";
import { eventsOfRows, windowsOf } from "../../../src/usage/windows.ts";

const at = (h: number, m = 0) => Date.UTC(2026, 11, 1, h, m);
const log = (...rows: [string, string][]) =>
  ["# Change", "", "## Gate log", "| Date | Gate | Decision | Words of approver | Waivers | Usage |", "|---|---|---|---|---|---|", ...rows.map(([g, d]) => `| 2026-12-01 | ${g} | ${d} | "Approve \\| G3 (plan)" | none | unavailable |`), "", "## Next", "| 2026-12-01 | G1 (ideation) | **Stop** |", ""].join("\n");
const git = (approvals: Record<string, number[]>, repository = true): GitHistory => ({ repository, approvals: new Map(Object.entries(approvals)), added: new Map() });
const session = (o: { shellCalls?: Partial<ShellCallFact>[]; prompts?: Partial<PromptFact>[] }): MainSessionFacts => ({
  session: "s",
  requests: [],
  questions: [],
  times: [],
  shellCalls: (o.shellCalls ?? []).map((c) => ({ time: 0, verb: "change revise", change: "005", phase: "10-spec", decision: null, ...c })),
  prompts: (o.prompts ?? []).map((p) => ({ time: 0, command: "/architect:revise", named: "005", several: false, phaseWord: "10-spec", ...p })),
});

const FIRST: [string, string][] = [["G1 (ideation)", "**Approved**"], ["G2 (spec)", "**Approved with waivers**"], ["G3 (plan)", "**Approved**"]];
const AGAIN: [string, string][] = [...FIRST, ["G2 (spec)", "**Revise**"], ["G2 (spec)", "**Approved**"]];
const COMMITS = { "005 G1": [at(9)], "005 G2": [at(11), at(15)], "005 G3": [at(13)] };

test("gateLogRows: the gate, event and revision kind of every row of the Gate log table, and of no other table", () => {
  const rows = gateLogRows(log(...FIRST, ["G2 (spec)", "**Revise** (correction)"], ["G2 (spec)", "**Revise** (revision)"], ["G3 (plan)", "**Revise**"], ["G2 (spec)", "**Revision opened** (`10-spec` → in-revision)"], ["G2 (spec)", "**Stop**"], ["G2 (spec)", "note"]));
  assert.deepEqual(rows.map((r) => [r.phase, r.event, r.opens]), [
    ["00-ideation", "approval", null],
    ["10-spec", "approval", null],
    ["20-plan", "approval", null],
    ["10-spec", "revise", "correction"],
    ["10-spec", "revise", "revision"],
    ["20-plan", "revise", "revision"],
    ["10-spec", "revise", "revision"],
    ["10-spec", "stop", null],
  ]);
  assert.deepEqual(gateLogRows("# No log\n"), []);
  assert.equal(gateLogRows(log(...FIRST).split("\n").join("\r\n")).length, 3, "CRLF");
});

test("C004-TS-126: the k-th approval row of a gate takes the k-th gate commit", () => {
  assert.deepEqual(timeRows("005", gateLogRows(log(...FIRST)), git(COMMITS), []), { times: [at(9), at(11), at(13)], failure: null });
});

test("C004-TS-127: a /architect:revise prompt times the Revise row, and its window holds the work up to the approval at 15:00", () => {
  const rows = gateLogRows(log(...AGAIN));
  for (const phaseWord of ["10-spec", "spec"]) {
    const t = timeRows("005", rows, git(COMMITS), [session({ prompts: [{ time: at(14), phaseWord }] })]);
    assert.deepEqual(t, { times: [at(9), at(11), at(13), at(14), at(15)], failure: null });
    assert.deepEqual(windowsOf(eventsOfRows(rows, t.times)!, null).filter((w) => w.phase === "10-spec").at(-1), { phase: "10-spec", kind: "revision", opened: at(14), closed: at(15) });
  }
});

test("C004-TS-153: a gate record call with --decision revise, or a change revise call, times the Revise row", () => {
  for (const call of [{ verb: "gate record", decision: "revise" }, { verb: "change revise", decision: null }]) {
    const t = timeRows("005", gateLogRows(log(...AGAIN)), git(COMMITS), [session({ shellCalls: [{ time: at(14), ...call }] })]);
    assert.deepEqual(t, { times: [at(9), at(11), at(13), at(14), at(15)], failure: null });
  }
});

test("C004-TS-164: a Revise row without a call or prompt gets no time, and the reason names the row", () => {
  const rows = gateLogRows(log(...AGAIN));
  const t = timeRows("005", rows, git(COMMITS), []);
  assert.deepEqual(t, { times: [at(9), at(11), at(13), null, at(15)], failure: "no time found for the Gate log row 2026-12-01 G2 (spec) Revise" });
  assert.equal(eventsOfRows(rows, t.times), null, "all or nothing");
});

const NOT_IT: [string, Parameters<typeof session>[0]][] = [
  ["of another change", { shellCalls: [{ time: at(14), change: "006" }], prompts: [{ time: at(14), named: "006" }] }],
  ["of another phase", { shellCalls: [{ time: at(14), phase: "20-plan" }], prompts: [{ time: at(14), phaseWord: "plan" }] }],
  ["without a phase", { prompts: [{ time: at(14), phaseWord: null }] }],
  ["that stops instead", { shellCalls: [{ time: at(14), verb: "gate record", decision: "stop" }] }],
  ["before the row above", { shellCalls: [{ time: at(12) }], prompts: [{ time: at(12) }] }],
  ["after the next approval", { shellCalls: [{ time: at(16) }], prompts: [{ time: at(16) }] }],
];
for (const [name, s] of NOT_IT)
  test(`a revise call or prompt ${name} does not time the row`, () => {
    const t = timeRows("005", gateLogRows(log(...AGAIN)), git(COMMITS), [session(s)]);
    assert.equal(t.times[3], null);
    assert.match(t.failure!, /G2 \(spec\) Revise$/);
  });

test("a call goes before a prompt; the first of several calls counts, over all sessions", () => {
  const t = timeRows("005", gateLogRows(log(...AGAIN)), git(COMMITS), [session({ prompts: [{ time: at(13, 50) }], shellCalls: [{ time: at(14, 20) }] }), session({ shellCalls: [{ time: at(14, 10) }] })]);
  assert.equal(t.times[3], at(14, 10));
});

test("two Revise rows in a row take two calls in order", () => {
  const rows = gateLogRows(log(...FIRST, ["G2 (spec)", "**Revise**"], ["G3 (plan)", "**Revise**"], ["G2 (spec)", "**Approved**"]));
  const t = timeRows("005", rows, git(COMMITS), [session({ shellCalls: [{ time: at(14) }, { time: at(14, 1), phase: "20-plan" }] })]);
  assert.deepEqual(t, { times: [at(9), at(11), at(13), at(14), at(14, 1), at(15)], failure: null });
});

test("a Stop row takes the first stop call after the row before it", () => {
  const rows = gateLogRows(log(...FIRST, ["G3 (plan)", "**Stop**"]));
  for (const c of [{ verb: "change stop", phase: null }, { verb: "gate record", decision: "stop", phase: "20-plan" }]) assert.equal(timeRows("005", rows, git(COMMITS), [session({ shellCalls: [{ time: at(16), ...c }] })]).times[3], at(16));
  assert.equal(timeRows("005", rows, git(COMMITS), []).failure, "no time found for the Gate log row 2026-12-01 G3 (plan) Stop");
});

test("an approval without a gate commit, a time out of order and a folder without a repository each give the reason", () => {
  const rows = gateLogRows(log(...FIRST));
  assert.equal(timeRows("005", rows, git({ ...COMMITS, "005 G2": [] }), []).failure, 'no gate commit "CHG-005: G2 (spec) approved by <name>" was found for its approvals');
  const late = timeRows("005", rows, git({ ...COMMITS, "005 G2": [at(8)] }), []);
  assert.deepEqual(late, { times: [at(9), null, at(13)], failure: "no time found for the Gate log row 2026-12-01 G2 (spec) Approved" });
  assert.equal(timeRows("005", rows, git({}, false), []).failure, "not a git repository");
});

/** A repository with a gate commit that adds no file, an archived change and a folder that no commit holds. */
function repository(): { root: string; run: (...a: string[]) => void; commit: (subject: string, h: number, extra?: string[]) => void; done: () => void } {
  const root = mkdtempSync(join(tmpdir(), "sdd-history-"));
  const run = (...a: string[]) => {
    const r = spawnSync("git", a, { cwd: root, encoding: "utf8" });
    if (r.status !== 0) throw new Error(`git ${a.join(" ")}: ${r.stderr}`);
  };
  run("init", "-q");
  run("config", "user.name", "p01");
  run("config", "user.email", "test@example.invalid");
  const commit = (subject: string, h: number) => {
    run("add", "-A");
    const iso = new Date(at(h)).toISOString();
    const r = spawnSync("git", ["commit", "-q", "-m", subject], { cwd: root, encoding: "utf8", env: { ...process.env, GIT_AUTHOR_DATE: iso, GIT_COMMITTER_DATE: iso } });
    if (r.status !== 0) throw new Error(r.stderr);
  };
  return { root, run, commit, done: () => rmSync(root, { recursive: true, force: true }) };
}

test("readGitHistory: gate commits and the first commit of each change.md from one git log call; archiving changes no creation", () => {
  const w = repository();
  try {
    const put = (path: string, text: string) => {
      mkdirSync(join(w.root, path, ".."), { recursive: true });
      writeFileSync(join(w.root, path), text);
    };
    put(".sdd/005-x/change.md", "a\n");
    put("src/a.ts", "1\n");
    w.commit("add the change", 8);
    put(".sdd/005-x/change.md", "b\n");
    w.commit("CHG-005: G1 (ideation) approved by p01", 9);
    put(".sdd/005-x/change.md", "c\n");
    put(".sdd/006-y/change.md", "a\n");
    w.commit("CHG-005: G2 (spec) approved by p01", 11);
    put(".sdd/005-x/change.md", "d\n");
    w.commit("CHG-005: T-001 done; CHG-005: G2 (spec) approved by p01", 12);
    mkdirSync(join(w.root, ".sdd", "_archive"));
    renameSync(join(w.root, ".sdd", "005-x"), join(w.root, ".sdd", "_archive", "005-x"));
    w.commit("archive CHG-005", 13);
    put(".sdd/_archive/005-x/change.md", "e\n");
    w.commit("CHG-005: G2 (spec) approved by p01", 15);
    put(".sdd/007-z/change.md", "not committed\n");

    let calls = 0;
    const h = readGitHistory(w.root, (root, args) => {
      calls++;
      const r = spawnSync("git", args, { cwd: root, encoding: "utf8" });
      return r.status === 0 ? r.stdout : null;
    });
    assert.equal(calls, 1);
    assert.equal(h.repository, true);
    assert.deepEqual([...h.approvals], [["005 G1", [at(9)]], ["005 G2", [at(11), at(15)]]]);
    assert.deepEqual([...h.added], [["005", at(8)], ["006", at(11)]]);
    assert.deepEqual(readGitHistory(w.root), h, "the same through the executable lookup");

    const birth = folderBirth(join(w.root, ".sdd", "007-z"));
    assert.ok(birth !== null && Math.abs(birth - Date.now()) < 600_000, "a folder that no commit holds is created at its birth time");
    assert.equal(createdAt(h.added.get("007"), birth), birth);
    assert.equal(folderBirth(join(w.root, "none")), null);
  } finally {
    w.done();
  }
});

test("readGitHistory: a workspace below the repository root", () => {
  const w = repository();
  try {
    mkdirSync(join(w.root, "sub", ".sdd", "005-x"), { recursive: true });
    writeFileSync(join(w.root, "sub", ".sdd", "005-x", "change.md"), "a\n");
    w.commit("CHG-005: G1 (ideation) approved by p01", 9);
    const h = readGitHistory(join(w.root, "sub"));
    assert.deepEqual([[...h.approvals], [...h.added]], [[["005 G1", [at(9)]]], [["005", at(9)]]]);
  } finally {
    w.done();
  }
});

test("readGitHistory: no repository, no commit or no git gives no time", () => {
  const failing: RunGit = () => null;
  assert.deepEqual(readGitHistory(".", failing), { repository: false, approvals: new Map(), added: new Map() });
});
