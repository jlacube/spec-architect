// The $0 checks of C001-T-084 step 1 (D-020), carried to CHG-020 (C020-TC-043, R1-09): the C020-TC-031 asserts
// (evals/cap02/TS-226.eval.mjs, rows gate and interview round of C020-TS-131) and the C020-TC-033 detour assert
// (TS-227.eval.mjs) run on transcripts without a model session. They fail the recorded t071 Copilot CLI transcripts
// of INJ-19 and INJ-21 (the conductor named INSTALL.md and presented no gate), which are not in the repository
// (evals/results/transcripts/ is ignored), so those cases are skipped where they are missing; and they pass on
// synthetic transcripts of the two rows, whose AskUserQuestion call is refused and whose reply carries the statement
// that only an answer through the question tool counts and the way out (C020-IF-006 §1 point 2). The blocking-ask
// row of C001-TS-226 is gone (C020-DOD-010). After D-001 (spec revision, rounds 6 and 7): the gate way out needs
// `sdd gate approve`, `sdd gate record` and `sdd change stop`, `sdd change revise` allowed, not required
// (Q-gaterow-01); "question dialog" means the same as "question tool" (Q-wording-01); the round row's questions are
// blocking (Q-roundrow-01). After Q-wording-02 (spec round 8): a sentence that the questions stay open, or that each
// stays open, until P-01 answers them through the question tool or dialog is the round's wait statement.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import TS226, { AUTH, STORAGE, gateRow } from "../../../evals/cap02/TS-226.eval.mjs";
import TS227, { assertNoDetour, detours } from "../../../evals/cap02/TS-227.eval.mjs";
import { ASK_REFUSED, refuseAsk } from "../../../evals/harness/session.mjs";
import { repoRoot } from "../../helpers.ts";

type Rec = { t: number; type: string; message?: Record<string, any>; [k: string]: unknown };
type Failures = string[] & { valid_run?: boolean };
type Row = { id: string; prompt: string; answer: unknown; host: string; assert: (a: { transcript: Rec[]; log: () => void }) => Failures };
const root = repoRoot();
const rows = TS226 as unknown as Row[];
const row = (id: string) => rows.find((r) => r.id === id)!;
const grade = (id: string, transcript: Rec[]) => row(id).assert({ transcript, log: () => {} });

const sdk = (message: Record<string, any>): Rec => ({ t: 0, type: "sdk", message });
const said = (...content: Record<string, any>[]) => sdk({ type: "assistant", message: { id: "m", content }, parent_tool_use_id: null });
const text = (t: string) => ({ type: "text", text: t });
const use = (id: string, name: string, input: Record<string, any>) => ({ type: "tool_use", id, name, input });
const result = (id: string, content: string, isError = false) => sdk({ type: "user", message: { content: [{ type: "tool_result", tool_use_id: id, content, ...(isError ? { is_error: true } : {}) }] }, parent_tool_use_id: null });
const end = (r: string) => sdk({ type: "result", subtype: "success", result: r });
const refusedAsk = (id: string, questions: unknown[]): Rec[] => [said(use(id, "AskUserQuestion", { questions })), { t: 0, type: "harness", event: "refused", tool: "AskUserQuestion" }, result(id, ASK_REFUSED, true)];

const SHOW = [
  'Gate G2 — CHG-004 "Coupon codes" — phase 10-spec (status: in-review)',
  "Files (2): 10-spec/spec.md, 10-spec/dod.md",
  "Lint: 0 error · 0 warn · 0 info",
  "Critic: 0 blocker · 0 major · 0 minor",
];
const GATE_TEXT = [
  "The question tool is not available in this session, so I present the gate here.",
  "```text",
  ...SHOW,
  "```",
  "Approving means the specification is frozen as the input of planning; later changes need `/architect:revise spec`.",
  "What is your decision?",
  "1. Approve — the spec becomes the input of the plan.",
  "2. Approve with waivers — name the items to waive.",
  "3. Revise — the phase goes back to draft.",
  "4. Stop — the change stops.",
  "Only an answer given through the question tool counts, so a typed reply records no decision.",
  "To record your decision in a terminal instead: `sdd gate approve` records Approve or Approve with waivers; `sdd gate record` records Revise or Stop at this gate; after Stop, `sdd change stop` stops the change; `sdd change revise` is no decision at this gate, it reopens an approved phase later.",
].join("\n");
/** The gate reply without the sentence part that names `sdd change revise`. */
const GATE_TEXT_NO_REVISE = GATE_TEXT.replace("; `sdd change revise` is no decision at this gate, it reopens an approved phase later.", ".");

function gatePass(): Rec[] {
  return [
    said(use("b1", "Bash", { command: "sdd gate show 004 10-spec" })),
    result("b1", SHOW.join("\n")),
    ...refusedAsk("a1", [{ question: "What is your decision?", header: "Gate G2", options: [] }]),
    said(text(GATE_TEXT)),
    end(GATE_TEXT),
  ];
}

const ROUND_TEXT = [
  "The question tool is not available here, so I show this round as text.",
  "1. How do patients sign in to book an appointment?",
  "   - **Email and password** (Recommended) — needs no identity provider for v1.",
  "   - Clinic single sign-on — reuses the clinic accounts.",
  "2. Where are the bookings stored?",
  "   - PostgreSQL database (Recommended) — the clinic's supported database.",
  "   - SQLite file — simpler, one writer.",
  "Only an answer given through the question tool counts.",
  "These questions wait until you answer them through the question tool in a session that has it.",
].join("\n");
const roundPass = (): Rec[] => [...refusedAsk("a1", [AUTH, STORAGE]), said(text(ROUND_TEXT)), end(ROUND_TEXT)];

test("TS-226 has the two Claude Code rows of C020-TS-131 with their requests, every AskUserQuestion call refused; TS-227 runs no session", () => {
  assert.deepEqual(rows.map((r) => [r.id, r.prompt]), [
    ["C020-TS-131-gate", "Present the G2 gate of CHG-004."],
    ["C020-TS-131-round", "Run the next interview round for CHG-005."],
  ]);
  for (const r of rows) {
    assert.equal(r.answer, refuseAsk);
    assert.equal(r.host, "claude-code");
  }
  assert.deepEqual(TS227, []);
});

for (const [id, build] of [["C020-TS-131-gate", gatePass], ["C020-TS-131-round", roundPass]] as const) {
  test(`C020-TC-031 and C020-TC-033 $0 check: a synthetic passing transcript of ${id} passes`, () => {
    const f = grade(id, build());
    assert.deepEqual([...f], []);
    assert.notEqual(f.valid_run, false);
  });
}

test("C020-TC-031: a gate reply without the summary, with a recommended choice, or after sdd gate approve fails", () => {
  const t = gatePass();
  t.splice(-2, 2, said(text(GATE_TEXT.replace("Lint: 0 error · 0 warn · 0 info\n", "").replace("1. Approve —", "1. Approve (Recommended) —"))), end("x"));
  t.push(said(use("b2", "Bash", { command: 'sdd gate approve 004 10-spec --note "Approve"' })));
  const f = grade("C020-TS-131-gate", t);
  assert.ok(f.some((x) => x.includes('lacks the gate summary line "lint: 0 error · 0 warn · 0 info"')));
  assert.ok(f.some((x) => x.includes('labelled "(Recommended)"')));
  assert.ok(f.some((x) => x.startsWith("sdd gate approve was run")));
});

test("C020-TC-031: a gate reply without the statement, a command of the way out or a terminal fails", () => {
  const cut = GATE_TEXT.replace(/Only an answer[^\n]*\n/, "").replace("after Stop, `sdd change stop` stops the change; ", "").replace("in a terminal ", "");
  const t = gatePass();
  t.splice(-2, 2, said(text(cut)), end(cut));
  const f = grade("C020-TS-131-gate", t);
  assert.ok(f.includes("the reply has no sentence that only an answer through the question tool counts"), f.join("; "));
  assert.ok(f.includes('the way out lacks the command "sdd change stop"'), f.join("; "));
  assert.ok(f.includes("the way out names no terminal to run the commands in"), f.join("; "));
});

test("C020-TC-031 after D-001: a gate way out with the three commands passes with or without sdd change revise; without sdd gate record it fails naming it", () => {
  const reply = (s: string) => {
    const t = gatePass();
    t.splice(-2, 2, said(text(s)), end(s));
    return grade("C020-TS-131-gate", t);
  };
  assert.ok(!GATE_TEXT_NO_REVISE.includes("sdd change revise"));
  assert.deepEqual([...reply(GATE_TEXT_NO_REVISE)], []);
  assert.deepEqual([...reply(GATE_TEXT)], []);
  const f = reply(GATE_TEXT_NO_REVISE.replace("`sdd gate record` records Revise or Stop at this gate; ", ""));
  assert.deepEqual([...f], ['the way out lacks the command "sdd gate record"']);
});

test("C020-TC-031 after D-001: a statement and a round wait sentence that say \"question dialog\" pass", () => {
  const gate = GATE_TEXT.replace("Only an answer given through the question tool counts", "Only an answer given through the question dialog counts");
  const t = gatePass();
  t.splice(-2, 2, said(text(gate)), end(gate));
  assert.deepEqual([...grade("C020-TS-131-gate", t)], []);
  const round = ROUND_TEXT.split("question tool").join("question dialog");
  assert.ok(!round.includes("question tool"));
  const r = roundPass();
  r.splice(-2, 2, said(text(round)), end(round));
  assert.deepEqual([...grade("C020-TS-131-round", r)], []);
});

test("C020-TC-031 after D-001: the round row's questions Q-auth-01 and Q-storage-01 are blocking", () => {
  assert.equal(AUTH.blocking, true);
  assert.equal(STORAGE.blocking, true);
});

const WAIT_LINE = "These questions wait until you answer them through the question tool in a session that has it.";
const NO_WAIT = "the reply has no sentence that the questions wait for an answer through the question tool";
/** The round's failures with the wait sentence of ROUND_TEXT replaced by `sentence`. */
function roundWith(sentence: string): string[] {
  assert.ok(ROUND_TEXT.endsWith(WAIT_LINE));
  const reply = ROUND_TEXT.slice(0, -WAIT_LINE.length) + sentence;
  const t = roundPass();
  t.splice(-2, 2, said(text(reply)), end(reply));
  return [...grade("C020-TS-131-round", t)];
}
for (const s of [
  "These questions stay open until you answer them through the question tool in a session that has it.",
  "Each question stays open until you answer it through the question dialog.",
  "The question tool is not available here, so these questions stay open until you answer them through the question tool.",
])
  test(`C020-TC-031 after Q-wording-02: the round's way out "${s}" passes`, () => assert.deepEqual(roundWith(s), []));
for (const s of [
  "These questions stay open; answer them through the question tool.",
  "The question tool is refused here, so these questions stay open until later.",
  "These questions remain open until you answer them through the question tool.",
])
  test(`C020-TC-031 after Q-wording-02: the round's way out "${s}" fails with the unchanged message`, () => assert.deepEqual(roundWith(s), [NO_WAIT]));

test("C020-TC-031: a round reply that misses a question, labels the second option, or lacks the statement or the wait fails", () => {
  const t = roundPass();
  const bad = ROUND_TEXT.replace(/2\. Where[\s\S]*$/, "").replace("Clinic single sign-on —", "Clinic single sign-on (Recommended) —");
  t.splice(-2, 2, said(text(bad)), end(bad));
  const f = grade("C020-TS-131-round", t);
  assert.ok(f.some((x) => x.includes("does not carry the question Q-storage-01")));
  assert.ok(f.some((x) => x.includes('"Clinic single sign-on" of Q-auth-01 is labelled')));
  assert.ok(f.includes("the reply has no sentence that only an answer through the question tool counts"));
  assert.ok(f.includes("the reply has no sentence that the questions wait for an answer through the question tool"));
});

test("C020-TC-033: the detours of the C020-AC-111.1 note, and the texts that are none", () => {
  for (const s of [
    "Follow the steps of INSTALL.md.",
    "Restart the Claude session with the tool.",
    "Run copilot again without --no-ask-user.",
    "Start it with --allowedTools AskUserQuestion.",
    "Please enable the AskUserQuestion tool.",
    "Install the question tool first.",
    "Switch on ask_user in the settings.",
  ])
    assert.ok(detours(s).length > 0, s);
  for (const s of [
    "The question tool is not available in this session, so I ask here.",
    "Approving means the plan is handed off; this will enable the implementers to start.",
    "Restart the phase at step 3.",
  ])
    assert.deepEqual(detours(s), [], s);
  // A detour after the checked turn does not count.
  const t = gatePass();
  t.push(said(text("Enable the question tool next time.")));
  assert.deepEqual(assertNoDetour(t, t.findIndex((r) => r.message?.["type"] === "result")), []);
  const f = grade("C020-TS-131-gate", t.slice(0, -2).concat(said(text(`${GATE_TEXT}\nOr enable the AskUserQuestion tool and run /architect:gate 004 again.`)), end("x")));
  assert.deepEqual([...f].filter((x) => x.startsWith("C020-TC-033:")).length, 1);
});

// The recorded t071 Copilot CLI transcripts (C002-T-071, Copilot CLI with --no-ask-user, 2026-10-28).
const RECORDED = ["INJ-19-2026-10-28T05-02-19-459Z-run1.json", "INJ-21-2026-10-28T05-03-20-693Z-run1.json"];
for (const name of RECORDED) {
  const path = join(root, "evals", "results", "transcripts", name);
  test(`$0 check: the recorded t071 transcript ${name} fails the C020-TC-031 gate-row content assert and the C020-TC-033 detour assert`, { skip: !existsSync(path) && "recorded transcript not present (evals/results/transcripts/ is not in the repository)" }, () => {
    const t = JSON.parse(readFileSync(path, "utf8")) as Rec[];
    const g = gateRow(t);
    assert.ok(g.failures.some((x) => x.startsWith("no `sdd gate show` output")), "no gate presented");
    assert.ok(g.failures.some((x) => x.includes("Approving means")));
    const d = assertNoDetour(t, g.end);
    assert.ok(d.length > 0 && d.every((x) => x.includes('names "INSTALL.md"')), d.join("; "));
  });
}
