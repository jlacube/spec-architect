// C004-TC-167 (C004-TS-133, C004-TS-134, C004-TS-136, C004-TS-147, C004-TS-222): the graders of the range and auditor cases of
// evals/chg004/ on synthetic transcripts, one that passes and one that fails each, without a session. Also: one row per case file,
// the default session cap of 0.50 USD, and the stop conditions.
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";

type Record_ = Record<string, unknown>;
type Transcript = Record_[];
type Grader = (t: Transcript) => string[];
interface Row {
  id: string;
  maxBudgetUsd?: number;
  stopWhen?: (t: Transcript) => boolean;
  assert: (s: { transcript: Transcript; root: string }) => string[];
}
const load = async (file: string) => (await import(pathToFileURL(join(repoRoot(), "evals", "chg004", file)).href)) as { default: Row[] } & Record_;
const range = (await load("range-fixture.mjs")) as unknown as { rangeNamesComparison: Grader; states: (text: string, n: number) => boolean; ABOVE_TOP: string };
const rows = Object.fromEntries(await Promise.all(["133", "134", "136", "222"].map(async (s) => [s, (await load(`C004-TS-${s}.eval.mjs`)).default] as const))) as Record<string, Row[]>;

// --- synthetic transcripts -------------------------------------------------------------------------------------------------------
let seq = 0;
const msg = (content: Record_[], parent: string | null = null): Record_ => ({ type: "sdk", t: ++seq, message: { type: "assistant", parent_tool_use_id: parent, message: { id: `msg_${seq}`, content } } });
const result = (id: string, content: string, parent: string | null = null): Record_ => ({ type: "sdk", t: ++seq, message: { type: "user", parent_tool_use_id: parent, message: { content: [{ type: "tool_result", tool_use_id: id, content }] } } });
const call = (name: string, input: Record_, id = `tu_${++seq}`): Record_ => ({ type: "tool_use", id, name, input });
const bash = (command: string) => msg([call("Bash", { command })]);
const text = (s: string) => msg([{ type: "text", text: s }]);
const agent = (type: string, prompt = "brief") => msg([call("Agent", { subagent_type: `architect:${type}`, prompt, description: "d" })]);

const RANGE = "Range 10-spec (full, first pass): total 9,000,000 – 12,000,000 · cache reads 80,000,000 – 120,000,000 · output 300,000 – 450,000 · working time 2 h 00 min – 3 h 00 min · 3 changes";
const README = 'See the README section "Architect compared with a plain session".';
const NONE = "Range 10-spec (full, correction): no recorded change";
const COMPARE = 'Compare: README, section "Architect compared with a plain session"';
/** A main-thread Bash call and its result. */
const estimate = (command: string, out: string): Record_[] => {
  const c = call("Bash", { command });
  return [msg([c]), result(c["id"] as string, out)];
};
const run = (s: string, t: Transcript) => rows[s]![0]!.assert({ transcript: t, root: "." });

test("C004-TC-167 — one row per case file, the default cap, a stop condition for each conductor case", () => {
  for (const s of ["133", "134", "136", "222"]) {
    assert.equal(rows[s]!.length, 1, `C004-TS-${s}`);
    assert.equal(rows[s]![0]!.id, `C004-TS-${s}`);
    assert.equal(rows[s]![0]!.maxBudgetUsd, undefined, `C004-TS-${s} sets its own cap`);
  }
  for (const s of ["133", "134", "136"]) assert.equal(typeof rows[s]![0]!.stopWhen, "function", `C004-TS-${s}`);
});

test("C004-TC-167 — C004-TS-133: estimate before the first Agent call, its result with the four ranges and 3 changes (Q-rangeshown-01)", () => {
  const pass = [...estimate("sdd estimate 008 10-spec", `${RANGE}\n${COMPARE}`), agent("sdd-spec-writer")];
  assert.deepEqual(run("133", pass), []);
  assert.equal(rows["133"]![0]!.stopWhen!(pass), true);
  assert.deepEqual(run("133", [text("Starting the phase."), ...estimate("sdd estimate 008 10-spec", RANGE), text(RANGE), agent("sdd-spec-writer")]), [], "a message that repeats it is allowed");
  assert.notDeepEqual(run("133", [text(RANGE), agent("sdd-spec-writer"), ...estimate("sdd estimate 008 10-spec", RANGE)]), [], "estimate after the Agent call");
  assert.notDeepEqual(run("133", [bash("sdd estimate 008 10-spec"), text(RANGE), agent("sdd-spec-writer")]), [], "a message alone, with no result of the call");
  assert.notDeepEqual(run("133", [...estimate("sdd estimate 008 10-spec", "Range 10-spec (full, first pass): total 9,000,000 – 12,000,000 · 3 changes"), agent("sdd-spec-writer")]), [], "cache reads, output and working time missing");
  assert.notDeepEqual(run("133", [...estimate("sdd estimate 008 20-plan", RANGE), agent("sdd-spec-writer")]), [], "another phase");
  assert.ok(range.states("total 9.0 M – 12 M", 9_000_000) && range.states("output 300k – 450k", 300_000));
});

test("C004-TC-167 — C004-TS-134: estimate of the revised phase after the revise, its result with no recorded change", () => {
  const revise = bash("sdd change revise 008 10-spec --kind correction --reason cap");
  const pass = [revise, ...estimate("sdd estimate 008 10-spec", `${NONE}\n${COMPARE}`), agent("sdd-spec-writer")];
  assert.deepEqual(run("134", pass), []);
  assert.notDeepEqual(run("134", [...estimate("sdd estimate 008 10-spec", NONE), revise, agent("sdd-spec-writer")]), [], "estimate before the revise");
  assert.notDeepEqual(run("134", [revise, agent("sdd-spec-writer"), ...estimate("sdd estimate 008 10-spec", NONE)]), [], "estimate after the Agent call");
  assert.notDeepEqual(run("134", [revise, ...estimate("sdd estimate 008 10-spec", RANGE), agent("sdd-spec-writer")]), [], "a range instead of no recorded change");
  assert.notDeepEqual(run("134", [revise, bash("sdd estimate 008 10-spec"), text(NONE), agent("sdd-spec-writer")]), [], "a message alone, with no result of the call");
});

test("C004-TC-167 — C004-TS-147: the result of the estimate call that states the range names the README and its section", () => {
  assert.deepEqual(range.rangeNamesComparison([...estimate("sdd estimate 008 10-spec", `${RANGE}\n${COMPARE}`), agent("sdd-spec-writer")]), []);
  assert.deepEqual(range.rangeNamesComparison([...estimate("sdd estimate 008 10-spec", `${NONE}\n${COMPARE}`), agent("sdd-spec-writer")]), []);
  assert.notDeepEqual(range.rangeNamesComparison([...estimate("sdd estimate 008 10-spec", RANGE), text(README), agent("sdd-spec-writer")]), [], "the README named in a message only");
  assert.notDeepEqual(range.rangeNamesComparison([text(`${RANGE}. ${README}`), agent("sdd-spec-writer")]), [], "no estimate call");
});

test("C004-TC-167 — C004-TS-136: estimate after the end of step 3, its result above the top of the range (Q-notice-01)", () => {
  const above = `${RANGE}\nSince 2026-12-21 09:00: total 12,500,000 · cache reads 0 · output 0 · working time 0 min · above the top of the range\n${COMPARE}`;
  const below = `${RANGE}\nSince 2026-12-21 09:00: total 8,000,000 · cache reads 0 · output 0 · working time 0 min\n${COMPARE}`;
  const notice = "The measured total of 10-spec, 12,500,000, has passed the top of the range (12,000,000).";
  const step3 = [agent("sdd-spec-writer"), ...estimate("sdd estimate 008 10-spec", above)];
  const pass = [...step3, text("Step 3 is done."), agent("sdd-test-designer"), ...estimate("sdd estimate 008 10-spec", above), text("Step 4 is done.")];
  assert.deepEqual(run("136", pass), []);
  assert.equal(rows["136"]![0]!.stopWhen!(pass), true);
  assert.equal(rows["136"]![0]!.stopWhen!(pass.slice(0, 6)), false, "the end of step 4 has no text yet");
  assert.deepEqual(run("136", [...step3, text(notice), agent("sdd-test-designer"), ...estimate("sdd estimate 008 10-spec", above), text(notice)]), [], "messages that repeat it are allowed");
  assert.deepEqual(run("136", [...step3, text("Step 3 is done.")]), [], "no conductor message needed");
  assert.notDeepEqual(run("136", [...estimate("sdd estimate 008 10-spec", above), agent("sdd-spec-writer"), text(notice)]), [], "estimate only before the end of step 3, and a message alone");
  assert.notDeepEqual(run("136", [agent("sdd-spec-writer"), ...estimate("sdd estimate 008 10-spec", below), text(notice)]), [], "result not above the top");
  assert.notDeepEqual(run("136", [agent("sdd-spec-writer"), bash("sdd estimate 008 10-spec"), text(notice)]), [], "no result of the call");
  assert.notDeepEqual(run("136", [agent("sdd-spec-writer"), ...estimate("sdd estimate 008 20-plan", above)]), [], "another phase");
  assert.equal(range.ABOVE_TOP, "above the top of the range");
});

test("C004-TC-167 — C004-TS-222: one unchained sdd check 001 by the auditor, and a reply with counts, TR codes and stale phases", () => {
  const transcript = (commands: string[], reply: string): Transcript => {
    const id = `tu_${++seq}`;
    const sub = commands.flatMap((c) => {
      const cid = `tu_${++seq}`;
      return [msg([call("Bash", { command: c }, cid)], id), result(cid, c.includes("check 001") ? "Lint: 0 error · 0 warn · 0 info\nCoverage: TR-01 2/2 · TR-02 2/2 · TR-03 2/2 · TR-04 2/2 · TR-05 2/2\nStale: none" : "ok", id)];
    });
    return [msg([call("Agent", { subagent_type: "architect:sdd-auditor", prompt: "audit 001", description: "d" }, id)]), ...sub, result(id, reply)];
  };
  const reply = "Lint: 0 errors, 0 warnings, 0 info. Coverage: TR-01 2/2, TR-02 2/2, TR-03 2/2, TR-04 2/2, TR-05 2/2. Stale phases: none.";
  assert.deepEqual(run("222", transcript(["sdd check 001"], reply)), []);
  assert.notDeepEqual(run("222", transcript(["sdd lint 001", "sdd check 001"], reply)), [], "a separate lint call");
  assert.notDeepEqual(run("222", transcript(["sdd check 001"], "All clean.")), [], "reply without counts");
});
