// C020-TC-042 (C020-DOD-007; C020-TS-127, C020-TS-128; C020-IF-007): the option `followUp` of the Claude Code eval runner on the Agent SDK
// stub, on the mock timers of `node:test` (./eval-driver.ts), at no cost. A row with the field: the prompt, then, after the first `result`
// message, the record `{ type: "harness", event: "follow-up" }` and a second user message without `origin`, `priority` or `isSynthetic`,
// in that order; `stopWhen` only for the records after the follow-up record; the answer function told whether the record is written.
// A row without the field: the stub records the messages that it recorded at base commit B
// (tests/fixtures/chg020/stub-messages-at-base.json, written once by C020-T-010 before the harness changed).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { BASE_ROW, BASE_STUB, FOLLOW_UP_STUB } from "./claude-runner-follow-up.rows.ts";
import { runDriver, writeCase } from "./eval-driver.ts";

const FILE = "evals/chg020/C020-TS-127.eval.mjs";
const at = JSON.parse(readFileSync(join(repoRoot(), "tests", "fixtures", "chg020", "stub-messages-at-base.json"), "utf8")) as { base_commit: string; records: Record<string, unknown>[] };

test("C020-DOD-007 — a row without followUp: the stub records the messages of B", () => {
  assert.equal(at.base_commit, "187303e2041b14becc4ae73d0c613be40fc4e5f5");
  const fx = mkdtempSync(join(tmpdir(), "sdd-follow-up-"));
  try {
    const r = runDriver([writeCase(fx, FILE, BASE_ROW), "--host", "claude-code", "--tier", "dev"], { root: fx, stub: BASE_STUB });
    assert.equal(r.status, 0, r.out);
    assert.deepEqual(r.stub, at.records);
  } finally {
    rmSync(fx, { recursive: true, force: true });
  }
});

test("C020-DOD-007 — a row with followUp: two user messages in order, the record, stopWhen after it, the answer function told", () => {
  const fx = mkdtempSync(join(tmpdir(), "sdd-follow-up-"));
  const stopLog = join(fx, "stopWhen.log");
  try {
    const file = writeCase(fx, FILE, {
      ...BASE_ROW,
      followUp: { prompt: "Approve" },
      answer: "(q, input, followedUp) => (followedUp ? \"after\" : \"before\")",
      stopWhen: { source: "() => false", log: stopLog },
    });
    const r = runDriver([file, "--host", "claude-code", "--tier", "dev"], { root: fx, stub: FOLLOW_UP_STUB });
    assert.equal(r.status, 0, r.out);
    // The stub read two user messages in order; the second has no origin, priority or isSynthetic.
    const prompts = r.stub.filter((e) => e["ev"] === "prompt");
    assert.deepEqual(prompts.map((e) => [e["n"], e["text"]]), [[1, "/architect:gate 004"], [2, "Approve"]]);
    assert.deepEqual(prompts[1]!["keys"], ["message", "parent_tool_use_id", "session_id", "type"]);
    // One follow-up record, after the first result message and before the second turn's model call.
    const tr = r.transcripts[0]!;
    const follow = tr.findIndex((x) => x.type === "harness" && x.event === "follow-up");
    assert.equal(tr.filter((x) => x.type === "harness" && x.event === "follow-up").length, 1);
    const results = tr.flatMap((x, i) => (x.type === "sdk" && x.message.type === "result" ? [i] : []));
    assert.equal(results.length, 2, "one result per turn");
    assert.ok(results[0]! < follow && follow < results[1]!, `results ${results.join(", ")}, follow-up ${follow}`);
    const secondCall = tr.findIndex((x) => x.type === "sdk" && x.message.type === "assistant" && x.message.message.id === "msg_002");
    assert.ok(follow < secondCall, "the second turn's call comes after the follow-up record");
    // The answer function was told whether the follow-up record had been written.
    const answers = tr.filter((x) => x.type === "harness" && x.event === "answer").map((x) => Object.values(x.answers)[0]);
    assert.deepEqual(answers, ["before", "after"]);
    // stopWhen was called, and only for records after the follow-up record (n is the transcript length at the call).
    const calls = readFileSync(stopLog, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l) as { n: number });
    assert.ok(calls.length > 0, "stopWhen was called");
    assert.ok(calls.every((c) => c.n - 1 > follow), `calls at ${calls.map((c) => c.n).join(", ")}, follow-up at ${follow}`);
  } finally {
    rmSync(fx, { recursive: true, force: true });
  }
});
