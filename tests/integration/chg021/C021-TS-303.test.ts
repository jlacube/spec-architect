// C021-TC-042 — verifies C021-TS-303 (C021-AC-301.1, C021-REQ-301): the three phases are still accepted by `pack` and
// `changes`, and `changes` without `--phase` runs as before. Contained fixture (test plan §2.1).
import { test } from "node:test";
import assert from "node:assert/strict";
import { containedFixture } from "./contained-fixture.ts";

const ROWS: readonly string[][] = [
  ["pack", "004", "--phase", "00-ideation", "--since", "HEAD"],
  ["pack", "004", "--phase", "10-spec", "--since", "HEAD"],
  ["pack", "004", "--phase", "20-plan", "--since", "HEAD"],
  ["changes", "004", "--phase", "00-ideation", "--since", "HEAD"],
  ["changes", "004", "--phase", "10-spec", "--since", "HEAD"],
  ["changes", "004", "--phase", "20-plan", "--since", "HEAD"],
  ["changes", "004", "--since", "HEAD"],
];

for (const args of ROWS) {
  test(`C021-TS-303: sdd ${args.join(" ")} exits 0 without ERR-CLI-003`, () => {
    const f = containedFixture();
    try {
      const phase = args.includes("--phase") ? [args[args.indexOf("--phase") + 1]!] : [];
      const r = f.sdd(args, { values: [...phase, "HEAD"] });
      assert.equal(r.code, 0, `exit ${r.code}\n${r.stdout}${r.stderr}`);
      assert.ok(!`${r.stdout}${r.stderr}`.includes("ERR-CLI-003"), `${r.stdout}${r.stderr}`);
    } finally {
      f.cleanup();
    }
  });
}
