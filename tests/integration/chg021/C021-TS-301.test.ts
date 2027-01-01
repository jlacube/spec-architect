// C021-TC-040 — verifies C021-TS-301 (C021-AC-301.1, C021-REQ-301): every command with a phase refuses an unknown one with
// ERR-CLI-003, whose message names "30-build", exit code 2, and writes no file. Contained fixture (test plan §2.1).
import { test } from "node:test";
import assert from "node:assert/strict";
import { containedFixture, diff } from "./contained-fixture.ts";

/** The Examples rows; `detail` is the text of C021-IF-001, "Phase values", for an option or an argument. */
const OPTION = "--phase must be one of 00-ideation, 10-spec, 20-plan: 30-build";
const ARGUMENT = "<phase> must be one of 00-ideation, 10-spec, 20-plan: 30-build";
const ROWS: readonly { args: string[]; detail: string }[] = [
  { args: ["pack", "004", "--phase", "30-build", "--since", "HEAD"], detail: OPTION },
  { args: ["pack", "004", "--phase", "30-build", "--since", "approval"], detail: OPTION },
  { args: ["changes", "004", "--phase", "30-build", "--since", "HEAD"], detail: OPTION },
  { args: ["changes", "004", "--phase", "30-build", "--since", "review"], detail: OPTION },
  { args: ["lint", "004", "--phase", "30-build"], detail: OPTION },
  { args: ["gate", "show", "004", "30-build"], detail: ARGUMENT },
  { args: ["gate", "approve", "004", "30-build", "--note", "n"], detail: ARGUMENT },
  { args: ["gate", "record", "004", "30-build", "--decision", "revise", "--note", "n"], detail: ARGUMENT },
  { args: ["change", "revise", "004", "30-build", "--reason", "r"], detail: ARGUMENT },
  { args: ["review-baseline", "004", "30-build"], detail: ARGUMENT },
  { args: ["estimate", "004", "30-build"], detail: ARGUMENT },
  { args: ["hash", "004", "30-build"], detail: ARGUMENT },
];

for (const { args, detail } of ROWS) {
  test(`C021-TS-301: sdd ${args.join(" ")} fails with ERR-CLI-003 naming 30-build, exit 2, no file written`, () => {
    const f = containedFixture();
    try {
      const before = f.snapshot();
      const r = f.sdd(args, { values: ["30-build", ...(args.includes("--since") ? [args[args.indexOf("--since") + 1]!] : [])] });
      assert.equal(r.code, 2, `exit ${r.code}\n${r.stdout}${r.stderr}`);
      assert.match(r.stderr, /^ERR-CLI-003: /, r.stderr);
      assert.ok(r.stderr.includes(detail), `the message holds "${detail}": ${r.stderr}`);
      assert.equal(r.stdout, "");
      assert.deepEqual(diff(before, f.snapshot()), { added: [], removed: [], changed: [] }, "no file is written");
    } finally {
      f.cleanup();
    }
  });
}
