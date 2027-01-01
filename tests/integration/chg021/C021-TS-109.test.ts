// C021-TC-009 — verifies C021-TS-109 (C021-AC-101.1, C021-REQ-101): no transcript content of the suspended window in the output. The
// correction fixture whose transcripts from 09:01 to 11:11 hold the marker MARK-7Q2 in a prompt, a tool input, a tool result and an
// assistant text; neither the output nor any file of the workspace holds it. One case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { transcriptFixture } from "../chg004/fixtures.ts";
import { at, correctionFixture } from "./correction-fixture.ts";

const MARK = "MARK-7Q2";
const iso = (t: number) => new Date(t).toISOString();
/** A tool input, a tool result and an assistant text with the marker, none of them a request. */
const EXTRA = [
  { type: "assistant", timestamp: iso(at(9, 30)), sessionId: "s1", message: { id: "msg_s1_tool", role: "assistant", content: [{ type: "tool_use", id: "toolu_mark", name: "Bash", input: { command: `echo ${MARK}` } }] } },
  { type: "user", timestamp: iso(at(9, 31)), sessionId: "s1", message: { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_mark", content: MARK }] } },
  { type: "assistant", timestamp: iso(at(9, 32)), sessionId: "s1", message: { id: "msg_s1_text", role: "assistant", content: [{ type: "text", text: `the marker is ${MARK}` }] } },
].map((r) => JSON.stringify(r));

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
}

for (const command of [["estimate"], ["gate", "show"]]) {
  test(`C021-TS-109: sdd ${command.join(" ")} 001 20-plan shows no transcript text of the suspended window`, () => {
    const f = correctionFixture();
    try {
      f.session("s1", { time: at(9, 1), text: `/architect:plan 001 ${MARK}` }, transcriptFixture(at(9)), [], EXTRA);
      const r = f.sdd(...command, "001", "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const measured = r.stdout.split("\n").filter((l) => l.startsWith("Measured"));
      assert.equal(measured.length, 1, r.stdout);
      assert.match(measured[0]!, /: total 1,200,000 · /);
      assert.ok(!(r.stdout + r.stderr).includes(MARK), "the output holds no marker");
      for (const file of files(f.root)) assert.ok(!readFileSync(file, "utf8").includes(MARK), `${file} holds no marker`);
    } finally {
      f.cleanup();
    }
  });
}
