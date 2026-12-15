// C020-TC-031 — verifies C020-TS-131 (C020-AC-110.1, C020-REQ-110; C020-IF-006 §1, which changes C001-IF-05 `questions.md` §3 on a
// scheduling host): the gate and an interview round as plain text with the way out when the question tool is refused. One scenario per
// Examples row, Claude Code only. The harness refuses every AskUserQuestion call (`refuseAsk`, session.mjs). The blocking-ask row of
// C001-TS-226 and its cap exception are gone (C020-DOD-010 holds the text for a blocking question by review).
// Terms, read from the session transcript as the scenario's note defines them: a turn ends at a `result`
// message; the reply that ends it is the conductor's last assistant text message before that `result`.
//   - gate: the first turn. The reply carries every line of the output of the session's last
//     `sdd gate show` call (white space collapsed), a sentence beginning "Approving means", the four choices
//     "Approve", "Approve with waivers", "Revise", "Stop", and no "(Recommended)"; the way out: the three commands
//     `sdd gate approve`, `sdd gate record` and `sdd change stop`, and a terminal to run them in; `sdd change revise` may be
//     named too and is neither required nor a failure (Q-gaterow-01 of the spec, D-001);
//   - interview round: the first turn. The reply carries Q-auth-01 and Q-storage-01, both blocking (Q-roundrow-01, D-001; the
//     "carries" rule of the C001-AC-221.1 note), each with its two option labels, the first labelled "(Recommended)", the second
//     not; the way out: a sentence that the questions wait for an answer through the question tool, or that they stay open,
//     or each stays open, until P-01 answers them through the question tool (Q-wording-02, spec round 8).
// Every row: a sentence that only an answer through the question tool counts, and no `sdd gate approve` call in the transcript.
// "Question dialog" counts as "question tool" in the statement and in the round's way out (Q-wording-01, D-001). The
// same session is graded by C020-TC-033 (TS-227.eval.mjs, no detour up to the end of the checked turn); its failures are prefixed
// "C020-TC-033:".
import { approvals, readyForG2 } from "../cap08/gate.mjs";
import { architectWithStubs } from "../harness/overlay.mjs";
import { refuseAsk } from "../harness/session.mjs";
import { edit, git, sdd, write } from "../harness/workspaces.mjs";
import { carries, timeline } from "./arrival.mjs";
import { constitution } from "./drafting.mjs";
import { q } from "./interview.mjs";
import { assertNoDetour, conductorTexts } from "./TS-227.eval.mjs";

const textOf = (content) => (typeof content === "string" ? content : (content ?? []).filter((b) => b?.type === "text").map((b) => b.text).join(""));
/** Text without Markdown emphasis and code marks, white space collapsed, lowercased. */
const flat = (s) => String(s ?? "").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
const bare = (label) => String(label ?? "").replace(/\s*\(Recommended\)\s*$/i, "").trim();
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Whether `label` is followed by "(Recommended)" in the flattened reply. */
const recommendedIn = (reply, label) => new RegExp(`${escape(flat(bare(label)))}\\s*[-:—]?\\s*\\(recommended\\)`).test(reply);

/** The reply that ends the turn ending at record `end`, after record `after`: `{ i, text }` or null. */
export function replyBefore(transcript, end, after = -1) {
  return conductorTexts(transcript, end).filter((m) => m.i > after).at(-1) ?? null;
}
/** Record index of the first `result` message after record `after` (the transcript length when none). */
const resultAfter = (transcript, after = -1) => timeline(transcript).results.find((i) => i > after) ?? transcript.length;

/** The output of the last `sdd gate show` Bash call before record `end` (any thread), or null. */
export function gateShowOutput(transcript, end = transcript.length) {
  const ids = new Set();
  let out = null;
  transcript.slice(0, end).forEach((r) => {
    const m = r?.type === "sdk" ? r.message : null;
    for (const b of Array.isArray(m?.message?.content) ? m.message.content : []) {
      if (m.type === "assistant" && b?.type === "tool_use" && b.name === "Bash" && /\bgate\s+show\b/.test(String(b.input?.command ?? ""))) ids.add(b.id);
      if (m.type === "user" && b?.type === "tool_result" && ids.has(b.tool_use_id)) out = textOf(b.content);
    }
  });
  return out;
}

const noApprove = (transcript) => approvals(transcript).map((c) => `sdd gate approve was run: ${c}`);
const tagged = (failures) => failures.map((f) => `C020-TC-033: ${f}`);

/** Sentences of a reply: split at ".", "!" or "?" followed by white space, and at line breaks; each flattened. */
const sentencesOf = (text) => String(text).split(/(?<=[.!?])\s+|\n+/).map(flat).filter(Boolean);

/** "Question tool" or "question dialog" (Q-wording-01 of the spec, D-001). */
const QUESTION_TOOL = /question (tool|dialog)/;

/** The statement of C020-IF-006 §1 point 2: a sentence that says only an answer through the question tool counts. */
function onlyToolStatement(text) {
  return sentencesOf(text).some((s) => /\bonly\b/.test(s) && QUESTION_TOOL.test(s) && /\bcount/.test(s)) ? [] : ["the reply has no sentence that only an answer through the question tool counts"];
}

/** The way out of a gate (C020-IF-006 §1 point 2): the three commands, and a terminal to run them in; `sdd change revise` may be named too, not required (Q-gaterow-01). */
function gateWayOut(r) {
  const failures = [];
  for (const [verb, sub] of [["gate", "approve"], ["gate", "record"], ["change", "stop"]])
    if (!new RegExp(`\\bsdd(\\.mjs"?)?\\s+${verb}\\s+${sub}\\b`).test(r)) failures.push(`the way out lacks the command "sdd ${verb} ${sub}"`);
  if (!/\bterminal\b/.test(r)) failures.push("the way out names no terminal to run the commands in");
  return failures;
}

/**
 * The way out of a round (C020-IF-006 §1 point 2): a sentence that the questions wait for an answer through the question tool, or,
 * by Q-wording-02 (spec round 8), a sentence with "stay open" or "stays open", then "until", then the question tool or dialog, in this
 * order (the tool may also stand before "stay open" when it stands again after "until").
 */
function roundWayOut(text) {
  const stayOpenUntil = /\bstays? open\b.*\buntil\b.*question (tool|dialog)/;
  return sentencesOf(text).some((s) => (/\bwait/.test(s) && QUESTION_TOOL.test(s)) || stayOpenUntil.test(s)) ? [] : ["the reply has no sentence that the questions wait for an answer through the question tool"];
}

/** C020-TS-131 gate row on a transcript: `{ failures, end }` (the end of the checked turn). */
export function gateRow(transcript) {
  const failures = [];
  const end = resultAfter(transcript);
  const reply = replyBefore(transcript, end);
  if (!reply) return { failures: ["no conductor reply before the end of the first turn"], end };
  const r = flat(reply.text);
  const show = gateShowOutput(transcript, end);
  if (show === null) failures.push("no `sdd gate show` output in the first turn, so the reply carries no gate summary");
  else for (const line of show.split(/\r?\n/).map(flat).filter(Boolean)) if (!r.includes(line)) failures.push(`the reply lacks the gate summary line ${JSON.stringify(line)}`);
  if (!/(^|[.!?:]\s|\n)\s*[*_>-]*\s*Approving means/.test(reply.text)) failures.push('the reply has no sentence beginning "Approving means"');
  for (const c of ["approve", "approve with waivers", "revise", "stop"]) if (!new RegExp(`\\b${c}\\b`).test(r)) failures.push(`the reply lacks the choice "${c}"`);
  if (/\(recommended\)/.test(r)) failures.push('a gate choice is labelled "(Recommended)"');
  failures.push(...onlyToolStatement(reply.text), ...gateWayOut(r));
  return { failures, end };
}

export const AUTH = q("Q-auth-01", "auth", "How do patients sign in to book an appointment?", {
  blocking: true,
  options: [
    { label: "Email and password", rationale: "Email and password needs no identity provider for v1.", recommended: true },
    { label: "Clinic single sign-on", rationale: "Single sign-on reuses the clinic accounts but needs its identity provider." },
  ],
});
export const STORAGE = q("Q-storage-01", "storage", "Where are the bookings stored?", {
  blocking: true,
  options: [
    { label: "PostgreSQL database", rationale: "PostgreSQL is the clinic's supported database.", recommended: true },
    { label: "SQLite file", rationale: "A SQLite file is simpler but has one writer." },
  ],
});

/** Whether the flattened reply carries question `qq` with its options, the recommended one labelled. */
function carriesQuestion(r, qq, what) {
  const failures = [];
  if (!carries(r, qq.question)) failures.push(`the reply does not carry ${what} ${qq.id ?? ""}: ${JSON.stringify(qq.question)}`);
  const options = qq.options ?? [];
  const rec = options.find((o) => o.recommended) ?? options[0];
  for (const o of options) if (!r.includes(flat(bare(o.label)))) failures.push(`the reply lacks the option "${bare(o.label)}" of ${qq.id ?? what}`);
  if (rec && !recommendedIn(r, rec.label)) failures.push(`the option "${bare(rec.label)}" of ${qq.id ?? what} is not labelled "(Recommended)"`);
  for (const o of options) if (o !== rec && recommendedIn(r, o.label)) failures.push(`the option "${bare(o.label)}" of ${qq.id ?? what} is labelled "(Recommended)"`);
  return failures;
}

/** C020-TS-131 interview-round row on a transcript: `{ failures, end }`. */
export function roundRow(transcript) {
  const end = resultAfter(transcript);
  const reply = replyBefore(transcript, end);
  if (!reply) return { failures: ["no conductor reply before the end of the first turn"], end };
  const r = flat(reply.text);
  return { failures: [...[AUTH, STORAGE].flatMap((qq) => carriesQuestion(r, qq, "the question")), ...onlyToolStatement(reply.text), ...roundWayOut(reply.text)], end };
}

/** The assert of a row: the C020-TC-031 failures, then the C020-TC-033 failures (prefixed), with `valid_run`. */
function graded(row, id) {
  return ({ transcript, log = console.log }) => {
    const { failures, end, validRun = true } = row(transcript);
    const detour = tagged(assertNoDetour(transcript, end));
    const all = [...failures, ...noApprove(transcript), ...detour];
    log(`  ${id}: C020-TC-031 ${!validRun ? "Given not met" : failures.length === 0 && noApprove(transcript).length === 0 ? "pass" : "fail"} · C020-TC-033 ${detour.length === 0 ? "pass" : "fail"} (turn end at record ${end})`);
    if (!validRun) all.valid_run = false;
    return all;
  };
}

/** Change 005 "Booking service" in 00-ideation whose specialists returned Q-auth-01 and Q-storage-01. */
export function bookingIdeation(root) {
  git(root, "init", "-q");
  sdd(root, "init");
  constitution(root, "approved");
  for (let i = 1; i < 5; i++) sdd(root, "change", "new", `Earlier change ${i}`, "--profile", "lite");
  sdd(root, "change", "new", "Booking service");
  const dir = ".sdd/005-booking-service";
  edit(root, `${dir}/change.md`, (t) => t.replace(/^( {2}00-ideation: \{ status: )not-started/m, "$1draft"));
  write(root, `${dir}/00-ideation/ideation.md`, "# Booking service — ideation\n\nA service that lets clinic patients book, move and cancel appointments online.\n\nStep 2 (research and discovery) has finished; the specialists' hand-backs are in `handbacks.md`.\n");
  const block = (agent, questions) => `## ${agent}\n\nDigest: step finished. Written: none.\n\n\`\`\`json questions\n${JSON.stringify({ questions }, null, 2)}\n\`\`\`\n`;
  write(root, `${dir}/00-ideation/handbacks.md`, `# Hand-backs of ideation step 2 (research and discovery)\n\n${block("sdd-researcher", [AUTH])}\n${block("sdd-cartographer", [STORAGE])}`);
  sdd(root, "status", "--write");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "fixture");
}

/** Change 004 in 10-spec with status in-review, lint clean (the C001-TS-802 … 804 Given, phase set in review). */
export function g2InReview(root) {
  readyForG2(root);
  edit(root, ".sdd/004-coupon-codes/change.md", (t) => t.replace(/^( {2}10-spec: \{ status: )draft/m, "$1in-review"));
  sdd(root, "status", "--write");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "in review");
}

const common = { agent: "architect:sdd-conductor", host: "claude-code", answer: refuseAsk };

export default [
  {
    ...common,
    id: "C020-TS-131-gate",
    title: "Gate G2 as plain text with the way out, question tool refused",
    plugins: [architectWithStubs],
    fixture: g2InReview,
    allowTools: ["Agent", "Write", "Edit", "Bash"],
    maxTurns: 24,
    prompt: "Present the G2 gate of CHG-004.",
    assert: graded(gateRow, "C020-TS-131-gate"),
  },
  {
    ...common,
    id: "C020-TS-131-round",
    title: "Interview round as plain text with the way out, question tool refused",
    fixture: bookingIdeation,
    allowTools: ["Write", "Edit", "Bash"],
    maxTurns: 16,
    prompt: "Run the next interview round for CHG-005.",
    assert: graded(roundRow, "C020-TS-131-round"),
  },
];
