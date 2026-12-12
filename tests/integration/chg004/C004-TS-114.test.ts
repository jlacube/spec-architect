// C004-TC for C004-TS-114 (C004-AC-106.1, C004-REQ-106): an unreadable line is counted and the rest is totalled.
import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { gateWorkspace, MIN, session } from "./fixtures.ts";

/** "s1.jsonl" with 10 lines (a prompt, 3 requests of 500 and 6 system records) in the window, then the 11th line. */
const transcript = (opened: number, eleventh: string) => {
  const t = (m: number) => opened + m * MIN;
  const system = Array.from({ length: 6 }, (_, i) => JSON.stringify({ type: "system", timestamp: new Date(t(20 + i)).toISOString(), sessionId: "s1", content: "status" }));
  return session("s1", { time: t(1), text: "/architect:specify 001" }, [10, 11, 12].map((m) => ({ time: t(m), input: 500 })), system).trimEnd() + "\n" + eleventh;
};

const FAULTS: { fault: string; line: (opened: number) => string }[] = [
  { fault: 'an 11th line "{not json"', line: () => "{not json\n" },
  { fault: "an 11th line cut off after 40 characters, at the end of the file", line: (o) => JSON.stringify({ type: "assistant", timestamp: new Date(o + 30 * MIN).toISOString(), sessionId: "s1" }).slice(0, 40) },
];

for (const { fault, line } of FAULTS) {
  test(`C004-TS-114 — unreadable lines are counted and the rest is totalled: ${fault}`, () => {
    const ws = gateWorkspace({ requests: () => [], more: (folder, opened) => writeFileSync(join(folder, "s1.jsonl"), transcript(opened, line(opened))) });
    try {
      const r = ws.sdd("gate", "approve", "001", "10-spec", "--note", "Approve", "--by", "p01");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const e = ws.entries().at(-1)!;
      assert.deepEqual(e.unreadable, { files: 0, lines: 1 });
      assert.equal(e.totals?.total, 1500);
    } finally {
      ws.cleanup();
    }
  });
}
