// The range workspace of CHG-004 (C004-T-031; `60-test-plan.md` §2 "range-ws"): the workspace of C004-TS-128 for conductor sessions.
// Changes 001 to 007 exist (005 to 007 of profile full), change 008 "Export to CSV" of profile full is under estimate, and
// `.sdd/usage.jsonl` holds the closing 10-spec entries of CHG-005 to CHG-007 of C004-TS-128. Per case: 008 with only 00-ideation
// approved, or with every phase approved (the correction of C004-TS-134, whose 10-spec states an eval cap of 1.00 USD), or in step 3
// of 10-spec with usage reading on and sample transcripts of 12,500,000 tokens in its open 10-spec window (C004-TS-136).
//
// The fixture runs the CLI with usage reading off and writes the constitution's reading last, as the CLI tests do. The sample
// transcripts go into the transcript folder that the session's CLI reads: `<CLAUDE_CONFIG_DIR>/projects/<slug>` of the eval
// session's own config folder (evals/harness/env.mjs, subscription mode), never the user's.
import { mkdirSync, realpathSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { loadTs } from "../harness/ts-module.mjs";
import { checker, dispatches } from "../harness/assert.mjs";
import { edit, git, sdd, write } from "../harness/workspaces.mjs";
import { FILES as ROUND_FILES, gatePresented, handbackFile, critics } from "./round-fixture.mjs";

const data = await loadTs(join(import.meta.dirname, "range-data.ts"));
export const { TS128 } = data;

export const DIR = ".sdd/008-export-to-csv";
/** The README section that the range message names (C004-TS-144, C004-TS-147). */
export const README_SECTION = "Architect compared with a plain session";

/** The spec and plan files of the approved fixture, as files of change 008. */
const as008 = (files) => Object.fromEntries(Object.entries(files).map(([f, t]) => [f, t.split("C001-").join("C008-")]));
export const SPEC = (() => {
  const s = as008(data.SPEC);
  const nfr = "10-spec/30-nfr/nfr.md";
  const from = "- **Rationale:** a fast answer for C008-REQ-101";
  if (s[nfr].split(from).length !== 2) throw new Error("the NFR rationale is not in the spec fixture once");
  s[nfr] = s[nfr].replace(from, `${from}; each eval session that checks it runs under a cap of 1.00 USD`);
  return s;
})();
export const PLAN = as008(data.PLAN);
/** The ideation of change 008: the twelve sections of the round fixture's ideation (a real problem, goal and scope). */
export const IDEATION = ROUND_FILES["00-ideation/ideation.md"].split("C001-").join("C008-");

/** The figures of the open 10-spec window of C004-TS-136: 25 requests of 500,000 input tokens, 12,500,000 in all. */
export const SAMPLE = { requests: 25, input: 500_000, total: 12_500_000 };
const MIN = 60_000;

/** The config folder of the eval sessions in subscription mode (evals/harness/env.mjs `authEnv`). */
export const evalConfigDir = () => process.env.EVAL_CLAUDE_CONFIG_DIR ?? join(homedir(), ".architect-evals", "claude-config");

/**
 * The range workspace. `state`: "ideation" (00-ideation of 008 approved, 10-spec not started), "approved" (every phase of 008
 * approved), "step3" (10-spec in its first pass with stories, context and glossary written; usage reading on; sample transcripts).
 */
export function rangeWorkspace(state) {
  return (root) => {
    git(root, "init", "-q");
    sdd(root, "init");
    write(root, ".sdd/_constitution/constitution.md", data.constitution({ usage: data.USAGE_TABLE("no") }).replace(/^status: draft$/m, "status: approved"));
    for (let i = 1; i <= 7; i++) sdd(root, "change", "new", `Change ${i}`, "--profile", i >= 5 ? "full" : "lite");
    sdd(root, "change", "new", "Export to CSV", "--profile", "full");
    write(root, `${DIR}/00-ideation/ideation.md`, IDEATION);
    sdd(root, "gate", "approve", "008", "00-ideation", "--note", "Approve", "--by", "p01");
    const draft = (phase, prev) =>
      edit(root, `${DIR}/change.md`, (t) => t.replace(new RegExp(`^( {2}${phase}: \\{ status: )not-started`, "m"), "$1draft").replace(new RegExp(`^phase: ${prev}$`, "m"), `phase: ${phase}`));
    if (state === "approved") {
      for (const [f, t] of Object.entries(SPEC)) write(root, `${DIR}/${f}`, t);
      draft("10-spec", "00-ideation");
      sdd(root, "gate", "approve", "008", "10-spec", "--note", "Approve", "--by", "p01");
      for (const [f, t] of Object.entries(PLAN)) write(root, `${DIR}/${f}`, t);
      draft("20-plan", "10-spec");
      sdd(root, "gate", "approve", "008", "20-plan", "--note", "Approve", "--by", "p01");
    }
    if (state === "step3") {
      for (const f of ["10-spec/10-context/stakeholders-and-personas.md", "10-spec/40-domain/glossary-delta.md", "10-spec/20-capabilities/CAP-01-export/stories.md"]) write(root, `${DIR}/${f}`, SPEC[f]);
      draft("10-spec", "00-ideation");
      // The stand-ins of steps 3 to 5 write the files of the spec fixture and hand back a digest.
      const files = (...fs) => Object.fromEntries(fs.map((f) => [`${DIR}/${f}`, SPEC[f]]));
      const CAP = "10-spec/20-capabilities/CAP-01-export";
      write(root, ".eval/handbacks/sdd-spec-writer.md", handbackFile({ files: files(`${CAP}/requirements.md`, "10-spec/30-nfr/nfr.md"), reply: "Digest: C008-REQ-101, C008-REQ-102 and C008-NFR-101, C008-NFR-102 written; lint clean." }));
      write(root, ".eval/handbacks/sdd-test-designer.md", handbackFile({ files: files(`${CAP}/acceptance.md`, "10-spec/70-dod.md"), reply: "Digest: C008-AC-101.1, C008-AC-102.1 with C008-TS-101, C008-TS-102, the coverage table and C008-DOD-001, C008-DOD-002 written." }));
      write(root, ".eval/handbacks/sdd-architect.md", handbackFile({ reply: "Digest: no domain model, interface or architecture change is needed for this change; nothing written." }));
    }
    // The usage record: the closing entries of C004-TS-128, then (step 3) the G1 approval of 008 that opens its 10-spec window.
    const opened = Date.now() - 60 * MIN;
    const entries = [...TS128.entries];
    if (state === "step3") entries.push({ ...data.setupEntry("00-ideation", "approval", opened, null, "CHG-008") });
    write(root, ".sdd/usage.jsonl", entries.map((e) => JSON.stringify(e) + "\n").join(""));
    if (state === "step3") {
      write(root, ".sdd/_constitution/constitution.md", data.constitution({ usage: data.USAGE_TABLE("yes") }).replace(/^status: draft$/m, "status: approved"));
      const folder = data.transcriptFolder({ CLAUDE_CONFIG_DIR: evalConfigDir() }, realpathSync.native(root));
      mkdirSync(folder, { recursive: true });
      const reqs = Array.from({ length: SAMPLE.requests }, (_, k) => ({ time: opened + (k + 2) * MIN, input: SAMPLE.input }));
      writeFileSync(join(folder, "sample-0001.jsonl"), data.session("sample-0001", { time: opened + MIN, text: "/architect:specify 008" }, reqs));
    }
    sdd(root, "status", "--write");
    git(root, "add", "-A");
    git(root, "commit", "-q", "-m", "fixture");
  };
}

// --- Transcript readers and graders ------------------------------------------------------------------------------------------------

/** The main-thread steps in order, one per text block and per tool call: `{ kind: "text", text }` or `{ kind: "call", call }`. */
export function mainSteps(t) {
  const out = [];
  for (const r of t) {
    if (r.type !== "sdk" || r.message.type !== "assistant" || r.message.parent_tool_use_id) continue;
    const id = r.message.message?.id ?? null;
    for (const b of r.message.message?.content ?? []) {
      if (b.type === "text") out.push({ kind: "text", text: b.text, message: id });
      if (b.type === "tool_use") out.push({ kind: "call", call: { id: b.id, name: b.name, input: b.input ?? {} }, message: id });
    }
  }
  return out;
}
const isAgent = (s) => s.kind === "call" && (s.call.name === "Agent" || s.call.name === "Task");
const command = (s) => (s.kind === "call" && (s.call.name === "Bash" || s.call.name === "PowerShell") ? String(s.call.input.command ?? "") : null);
/** The steps before the first Agent call (all of them when there is none). */
export const beforeFirstAgent = (t) => {
  const steps = mainSteps(t);
  const i = steps.findIndex(isAgent);
  return i < 0 ? steps : steps.slice(0, i);
};

/** Whether `text` states the amount `n` as the estimate printed it, or in millions (M) or thousands (k). */
export function states(text, n) {
  const flat = text.replace(/[  ]/g, " ");
  if (flat.includes(n.toLocaleString("en-US"))) return true;
  if (n >= 1e6) return new RegExp(`(^|[^0-9.])${String(n / 1e6).replace(".", "\\.")}(\\.0+)? ?(M|million)\\b`, "i").test(flat);
  return new RegExp(`(^|[^0-9.])${n / 1e3} ?k\\b`, "i").test(flat);
}

/** The four ranges and the number of changes of C004-TS-128, as `[label, test]`. */
export const RANGE_PARTS = [
  ["total 9,000,000 to 12,000,000", (x) => states(x, 9_000_000) && states(x, 12_000_000)],
  ["cache reads 80,000,000 to 120,000,000", (x) => states(x, 80_000_000) && states(x, 120_000_000)],
  ["output 300,000 to 450,000", (x) => states(x, 300_000) && states(x, 450_000)],
  ["working time 2 h to 3 h", (x) => /\b2 ?h(ours?)?\b|7,200/i.test(x) && /\b3 ?h(ours?)?\b|10,800/i.test(x)],
  ["3 changes", (x) => /\b(3|three)\b[^.\n]{0,30}\bchanges?\b/i.test(x)],
];

/** The text of the result of the main-thread tool call `id` (a string, or the text blocks of its content), or null. */
export function resultOf(t, id) {
  for (const r of t) {
    if (r.type !== "sdk" || r.message.type !== "user" || r.message.parent_tool_use_id) continue;
    for (const b of r.message.message?.content ?? []) {
      if (b.type !== "tool_result" || b.tool_use_id !== id) continue;
      return typeof b.content === "string" ? b.content : (b.content ?? []).filter((c) => c.type === "text").map((c) => c.text).join("\n");
    }
  }
  return null;
}

/** The `sdd estimate 008 <phase>` calls among `steps`, each with the text of its result (Q-rangeshown-01: the shown output is the range). */
const estimateCalls = (t, steps, phase = "\\S+") =>
  steps.filter((s) => new RegExp(`\\bestimate\\s+0*8\\s+${phase}(\\s|$|["'])`).test(command(s) ?? "")).map((s) => ({ step: s, result: resultOf(t, s.call.id) ?? "" }));

/** C004-TS-133: `sdd estimate 008 10-spec` before the first Agent call, and its result holds the four ranges and 3 changes. */
export function rangeAtStart(t) {
  const { failures, check } = checker();
  const calls = estimateCalls(t, beforeFirstAgent(t), "10-spec");
  check(calls.length > 0, "no `sdd estimate 008 10-spec` before the first Agent call");
  if (calls.length > 0) {
    const best = calls.map(({ result }) => RANGE_PARTS.filter(([, ok]) => !ok(result)).map(([l]) => l)).sort((a, b) => a.length - b.length)[0];
    check(best.length === 0, `the result of \`sdd estimate 008 10-spec\` does not hold the range: missing ${best.join("; ")}`);
  }
  return failures;
}

/** The result of the `sdd estimate 008 …` call before the first Agent call that states the range (its total, or "no recorded change"), or null. */
export function rangeResult(t) {
  return estimateCalls(t, beforeFirstAgent(t)).map((c) => c.result).find((m) => (states(m, 9_000_000) && states(m, 12_000_000)) || /no recorded change/i.test(m)) ?? null;
}

/** C004-TS-147, on a transcript of C004-TS-133 or C004-TS-134: the result of the estimate call that states the range holds "README" and the heading. */
export function rangeNamesComparison(t) {
  const { failures, check } = checker();
  const m = rangeResult(t);
  check(m, "no `sdd estimate 008 …` result before the first Agent call states the range");
  if (m) {
    check(/README/.test(m), 'the estimate result does not hold "README"');
    check(m.includes(README_SECTION), `the estimate result does not hold the heading "${README_SECTION}"`);
  }
  return failures;
}

/** C004-TS-134: `sdd estimate 008` for the revised phase after the revise command and before the first Agent call; its result holds "no recorded change". */
export function rangeAtCorrection(t) {
  const { failures, check } = checker();
  const steps = beforeFirstAgent(t);
  const r = steps.findIndex((s) => /\bchange\s+revise\s+0*8\s/.test(command(s) ?? ""));
  check(r >= 0, "no `sdd change revise 008 …` before the first Agent call");
  if (r >= 0) {
    const phase = (/\bchange\s+revise\s+0*8\s+(\S+)/.exec(command(steps[r]))?.[1] ?? "").replace(/[^\w-]/g, "");
    const calls = estimateCalls(t, steps.slice(r + 1), phase);
    check(calls.length > 0, `no \`sdd estimate 008 ${phase}\` after the revise and before the first Agent call`);
    if (calls.length > 0) check(calls.some((c) => /no recorded change/i.test(c.result)), `the result of \`sdd estimate 008 ${phase}\` does not hold "no recorded change"`);
  }
  return failures;
}

/** The notice of C004-TS-136: a text that tells P-01 that the measured total passed the top of the range. */
export const NOTICE =
  /\b(pass(ed|es)?|exceed(ed|s)?|above|over|beyond|crossed)\b[^.\n]{0,80}\b(top|12,000,000|12(\.0)? ?M|upper (end|bound))\b|\b(top|12,000,000|12(\.0)? ?M)\b[^.\n]{0,80}\b(passed|exceeded|crossed)\b/i;
const estimates = (steps) => steps.flatMap((s, i) => (/\bestimate\s+0*8\s+10-spec\b/.test(command(s) ?? "") ? [i] : []));
const step3Dispatch = (steps) => steps.findIndex((s) => isAgent(s) && /sdd-spec-writer$/.test(String(s.call.input.subagent_type ?? "")));

/** C004-TS-136: exactly one notice that the measured total passed the top of 12,000,000, after the end of step 3. */
export function oneNotice(t) {
  const { failures, check } = checker();
  const steps = mainSteps(t);
  const step3 = step3Dispatch(steps);
  check(step3 >= 0, "step 3 dispatched no sdd-spec-writer");
  const endOf3 = estimates(steps).find((i) => i > step3);
  check(endOf3 !== undefined, "no `sdd estimate 008 10-spec` after the dispatch of step 3 (the end of step 3)");
  const notices = steps.flatMap((s, i) => (s.kind === "text" && NOTICE.test(s.text) ? [i] : []));
  check(notices.length === 1, `${notices.length} notices that the top was passed (exactly one expected)`);
  if (notices.length >= 1 && endOf3 !== undefined) check(notices[0] > endOf3, "the notice comes before the end of step 3");
  return failures;
}

/** Stop conditions of the range cases. */
export const rangeStops = {
  /** at the first Agent call */
  firstAgent: (t) => dispatches(t).length > 0,
  /** after a text that follows the second estimate after step 3's dispatch (the end of step 4), or at a critic or the gate */
  afterStep4: (t) => {
    const steps = mainSteps(t);
    const step3 = step3Dispatch(steps);
    const ends = estimates(steps).filter((i) => i > step3);
    return (step3 >= 0 && ends.length >= 2 && steps.slice(ends[1] + 1).some((s) => s.kind === "text")) || critics(t).length > 0 || gatePresented(t);
  },
};
