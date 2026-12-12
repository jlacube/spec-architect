// The usage entry of a gate event beyond its scenarios (C004-T-015): the `SDD_DEBUG` event `usage.read` of a gate event
// that read transcripts (C004-ADR-002 item 5), and none while usage reading is off.
import { test } from "node:test";
import assert from "node:assert/strict";
import { runBundled } from "../cli/helpers.ts";
import { gateWorkspace } from "./fixtures.ts";

for (const reading of ["yes", "no"]) {
  test(`gate approve with usage reading ${reading}: ${reading === "yes" ? "one" : "no"} usage.read event`, () => {
    const ws = gateWorkspace({ usage: reading });
    try {
      const r = runBundled(["gate", "approve", "001", "10-spec", "--note", "ok", "--by", "p01"], { cwd: ws.root, env: { CLAUDE_CONFIG_DIR: ws.config, SDD_DEBUG: "1" } });
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const events = r.stderr.split("\n").filter((l) => /\] usage\.read /.test(l));
      if (reading === "yes") {
        assert.equal(events.length, 1, r.stderr);
        assert.match(events[0]!, /files=1 lines=14 unreadable_files=0 unreadable_lines=0 ms=\d+$/);
      } else assert.deepEqual(events, []);
    } finally {
      ws.cleanup();
    }
  });
}
