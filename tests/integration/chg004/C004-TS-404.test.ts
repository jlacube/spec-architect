// C004-TC for C004-TS-404 (C004-AC-401.1, C004-REQ-401): an invalid count is refused and allocates nothing, each Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { idWorkspace } from "./change-fixture.ts";

for (const args of [["--count", "0"], ["--count", "-2"], ["--count=-2"], ["--count", "abc"], ["--count", "101"], ["--count", ""]]) {
  test(`C004-TS-404 — invalid count refused: ${args.join(" ")}`, () => {
    const ws = idWorkspace();
    try {
      const before = ws.ledger();
      const r = ws.next(...args);
      assert.equal(r.code, 2);
      assert.match(r.stderr, /^ERR-CLI-003: .*--count.*\n$/, "one line");
      assert.ok(r.stderr.includes(args.at(-1)!.replace("--count=", "")), "it names the value");
      assert.equal(r.stdout, "");
      assert.equal(ws.ledger(), before);
    } finally {
      ws.cleanup();
    }
  });
}
