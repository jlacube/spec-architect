// C018-TC-033 (C018-TS-133, C018-AC-107.2, C018-REQ-107): the gate commit refused for the file "bare/HEAD" passes with the same command
// once the folder "bare" is moved out of the repository.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { g2, phaseStatus } from "./fixtures.ts";

test("C018-TS-133 — the same command passes once the entry is moved out", () => {
  const fx = g2();
  try {
    mkdirSync(join(fx.dir, "bare"));
    writeFileSync(join(fx.dir, "bare", "HEAD"), "ref: refs/heads/main\n");
    const args = ["gate", "approve", "001", "10-spec", "--note", "Approve", "--commit"];
    const refused = runBundled(args, { cwd: fx.root });
    assert.equal(refused.code, 2, refused.stdout + refused.stderr);
    assert.ok(refused.stderr.startsWith("ERR-CLI-018: "), refused.stderr);
    renameSync(join(fx.dir, "bare"), join(fx.outside, "bare"));
    const r = runBundled(args, { cwd: fx.root });
    assert.equal(r.code, 0, r.stdout + r.stderr);
    assert.equal(phaseStatus(fx.dir, "10-spec"), "approved");
  } finally {
    fx.cleanup();
  }
});
