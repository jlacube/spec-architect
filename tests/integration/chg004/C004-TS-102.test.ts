// C004-TC for C004-TS-102 (C004-AC-102.1, C004-REQ-102): while the constitution does not set usage reading to `yes`,
// the CLI opens no file below the transcript folder and writes no usage record. Each Examples row is a case; the
// file-access log of tests/integration/chg004/access-log.mjs records every path the CLI touches.
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { below, constitution, recordExists, runLogged, usageWorkspace, USAGE_TABLE } from "./fixture.ts";

const ROWS: { setting: string; text: string; command: string[] }[] = [
  { setting: 'has no section "## Usage"', text: constitution({ usage: null }), command: ["gate", "approve", "002", "10-spec", "--note", "Approve", "--by", "p01"] },
  { setting: 'gives "Read session usage" the value "no"', text: constitution({ usage: USAGE_TABLE("no") }), command: ["gate", "approve", "002", "10-spec", "--note", "Approve", "--by", "p01"] },
  { setting: 'gives "Read session usage" an empty value', text: constitution({ usage: USAGE_TABLE("") }), command: ["usage", "002"] },
  { setting: 'gives "Read session usage" the value "no"', text: constitution({ usage: USAGE_TABLE("no") }), command: ["gate", "show", "002", "10-spec"] },
];

for (const row of ROWS) {
  test(`C004-TS-102 — constitution ${row.setting}: sdd ${row.command.join(" ")} opens no transcript`, () => {
    const ws = usageWorkspace({ constitution: row.text });
    try {
      const r = runLogged(ws, row.command);
      assert.equal(r.code, 0, r.stdout + r.stderr);
      // The log works: the CLI's own reads of the workspace are in it.
      assert.ok(below(r.accessed, join(ws.root, ".sdd")).length > 0, "the access log records the workspace reads");
      assert.deepEqual(below(r.accessed, ws.transcripts), [], "no file below the transcript folder opened");
      assert.deepEqual(below(r.accessed, ws.config), [], "nothing below CLAUDE_CONFIG_DIR touched");
      assert.equal(recordExists(ws), false, ".sdd/usage.jsonl does not exist");
    } finally {
      ws.cleanup();
    }
  });
}
