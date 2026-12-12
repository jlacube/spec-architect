// C004-TC for C004-TS-113 (C004-AC-106.1, C004-NFR-201): no text of a transcript reaches a file or the output. Every
// prompt, tool input, tool result, assistant text and subagent description of the sample transcripts holds the marker; the
// test searches every file that the run creates or changes, and the output of the run.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gateWorkspace, MIN } from "./fixtures.ts";

const MARK = "ZQX-MARK-7731";

/** Records of a main session `s2` and of its one dispatch, each text field holding the marker. */
function markedTranscripts(folder: string, opened: number): void {
  const t = (m: number) => new Date(opened + m * MIN).toISOString();
  const usage = { input_tokens: 400, cache_creation_input_tokens: 0, cache_read_input_tokens: 100, output_tokens: 50 };
  const main = [
    { type: "user", timestamp: t(2), sessionId: "s2", message: { role: "user", content: `/architect:specify 001 ${MARK}` } },
    { type: "assistant", timestamp: t(3), sessionId: "s2", message: { id: "msg_s2_1", role: "assistant", content: [{ type: "text", text: `assistant ${MARK}` }], usage } },
    { type: "assistant", timestamp: t(4), sessionId: "s2", message: { id: "msg_s2_2", role: "assistant", content: [{ type: "tool_use", id: "toolu_1", name: "Bash", input: { command: `echo ${MARK}`, description: MARK } }], usage } },
    { type: "user", timestamp: t(5), sessionId: "s2", message: { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_1", content: `result ${MARK}` }] } },
    { type: "assistant", timestamp: t(6), sessionId: "s2", message: { id: "msg_s2_3", role: "assistant", content: [{ type: "tool_use", id: "toolu_2", name: "Task", input: { subagent_type: "architect:sdd-critic", description: `review ${MARK}`, prompt: `prompt ${MARK}` } }], usage } },
    { type: "user", timestamp: t(9), sessionId: "s2", message: { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_2", content: [{ type: "text", text: `report ${MARK}` }] }] } },
  ];
  writeFileSync(join(folder, "s2.jsonl"), main.map((r) => JSON.stringify(r) + "\n").join(""));
  const sub = join(folder, "s2", "subagents");
  mkdirSync(sub, { recursive: true });
  const agent = [
    { type: "user", timestamp: t(7), sessionId: "s2", isSidechain: true, message: { role: "user", content: `prompt ${MARK}` } },
    { type: "assistant", timestamp: t(8), sessionId: "s2", isSidechain: true, message: { id: "msg_a_1", role: "assistant", content: [{ type: "text", text: `finding ${MARK}` }], usage } },
  ];
  writeFileSync(join(sub, "agent-a1.jsonl"), agent.map((r) => JSON.stringify(r) + "\n").join(""));
  writeFileSync(join(sub, "agent-a1.meta.json"), JSON.stringify({ agentType: "architect:sdd-critic", description: `review ${MARK}` }));
}

/** Every file below `root` with its bytes. */
function files(root: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const rel of readdirSync(root, { recursive: true }) as string[]) {
    const p = join(root, rel);
    if (statSync(p).isFile()) out.set(rel, readFileSync(p, "latin1"));
  }
  return out;
}

/** A string value of an entry: an ID, a kind or event word, a date or time; anything else is transcript text. */
const PLAIN = /^(CHG-\d{3}|\d{2}-[a-z]+|approval|revise|stop|first pass|correction|revision|claude-code|\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?[+-]\d{2}:\d{2})$/;
function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => [k, ...strings(x)]);
  return [];
}

const COMMANDS = [
  ["gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01"],
  ["usage", "001"],
  ["gate", "show", "001", "10-spec"],
];

for (const command of COMMANDS) {
  test(`C004-TS-113 — no text of a transcript reaches a file: sdd ${command.slice(0, 2).join(" ")}`, () => {
    const ws = gateWorkspace({ more: markedTranscripts });
    try {
      const before = files(ws.root);
      const entries = ws.entries().length;
      const r = ws.sdd(...command);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const after = files(ws.root);
      const written = [...after].filter(([rel, bytes]) => before.get(rel) !== bytes);
      if (command[0] === "gate" && command[1] === "approve") assert.ok(written.length >= 3, "the approval writes approvals.json, change.md and the record");
      for (const [rel, bytes] of written) assert.ok(!bytes.includes(MARK), `${rel} holds the marker`);
      assert.ok(!(r.stdout + r.stderr).includes(MARK), "the output holds the marker");
      // Keys and role names are lower-case words; every other string is an ID, a kind, an event, a date or a time.
      for (const e of ws.entries().slice(entries)) for (const s of strings(e)) assert.ok(PLAIN.test(s) || /^[a-z][a-z_-]*$/.test(s), `entry string ${s}`);
    } finally {
      ws.cleanup();
    }
  });
}
