// C004-T-011 (C004-REQ-210, C004-IF-001 row `check`): the `--json` document, the `check.step` events in their order, an
// internal error that stops the run at its step, and an archived change.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { approvedFixture, type ChangeFixture, FOLDER, REQUIREMENTS, specFixture } from "./change-fixture.ts";

function withFixture(make: () => ChangeFixture, run: (f: ChangeFixture) => void): void {
  const f = make();
  try {
    run(f);
  } finally {
    f.cleanup();
  }
}

test("--json: one document with the counts, the error findings, the coverage and the stale phases", () => {
  withFixture(approvedFixture, (f) => {
    f.edit(REQUIREMENTS, "- **Acceptance:** C001-AC-102.1\n", "");
    const r = f.sdd("check", "001", "--json");
    assert.equal(r.code, 1, r.stdout + r.stderr);
    const doc = JSON.parse(r.stdout);
    assert.deepEqual(Object.keys(doc), ["lint", "coverage", "stale"]);
    assert.deepEqual(Object.keys(doc.lint), ["error", "warn", "info", "errors"]);
    assert.ok(doc.lint.error >= 1);
    assert.equal(doc.lint.errors.length, doc.lint.error);
    assert.ok(doc.lint.errors.every((e: { severity: string; code: string }) => e.severity === "error" && /^(LINT|TR)-/.test(e.code)));
    assert.deepEqual(doc.coverage.find((c: { rule: string }) => c.rule === "TR-02"), { rule: "TR-02", covered: 1, total: 2 });
    assert.deepEqual(doc.stale, [{ phase: "10-spec", reason: "hash changed" }, { phase: "20-plan", reason: "earlier phase stale" }]);
  });
});

test("SDD_DEBUG: one check.step event per step, in the order lint, trace, stale, status", () => {
  withFixture(specFixture, (f) => {
    const r = runBundled(["check", "001"], { cwd: f.root, env: { SDD_DEBUG: "1" } });
    assert.deepEqual([...r.stderr.matchAll(/check\.step step=(\w+) /g)].map((m) => m[1]), ["lint", "trace", "stale", "status"]);
  });
});

test("an internal error stops the run at its step, which ERR-CLI-016 names", () => {
  withFixture(specFixture, (f) => {
    const registry = join(f.root, ".sdd", "registry.json");
    const before = readFileSync(registry, "utf8");
    writeFileSync(join(f.dir, "ids.json"), "not json");
    const r = f.sdd("check", "001");
    assert.equal(r.code, 3, r.stdout + r.stderr);
    assert.match(r.stderr, /^ERR-CLI-016: .*(lint|trace) step: /);
    assert.equal(r.stdout, "");
    assert.equal(readFileSync(registry, "utf8"), before, "no later step runs");
  });
});

test("an archived change is refused, since check writes", () => {
  withFixture(approvedFixture, (f) => {
    mkdirSync(join(f.root, ".sdd", "_archive"));
    renameSync(f.dir, join(f.root, ".sdd", "_archive", FOLDER));
    const r = f.sdd("check", "001");
    assert.equal(r.code, 2);
    assert.match(r.stderr, /^ERR-CLI-014/);
  });
});
