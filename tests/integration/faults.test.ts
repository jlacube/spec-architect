// C001-NFR-301 — crash-safe state files, deterministic part: every atomic write of the state-writing
// commands is failed in turn (SDD_TEST_FAULT=atomic-write-fail-at=k, half the bytes written), and
// each state file must remain its previous or its new complete version, with no temporary files
// left. The commands are the four that C001-NFR-301 names (`status --write`, `task set`, `gate approve`,
// `archive`) plus `defect add`, `review-baseline` and `pack` (C004-T-013). With usage reading on, the append of
// `.sdd/usage.jsonl` is the one write whose failure does not fail a gate event (C004-T-015). The random-kill campaign of
// 1,000 runs is bench/faults.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { generateLarge, makeArchivable } from "../fixtures/gen-large.mjs";
import { constitution, USAGE_TABLE } from "./chg004/fixture.ts";
import { runBundled } from "./cli/helpers.ts";

const STATE = [
  ".sdd/registry.json",
  ".sdd/SDD.md",
  ".sdd/001-change-001/change.md",
  ".sdd/001-change-001/approvals.json",
  ".sdd/001-change-001/20-plan/50-tasks/T-001-work-1.md",
  // Written by `review-baseline` and `pack` (C004-IF-004 §1, §4).
  ".sdd/001-change-001/review-baseline.json",
  ".sdd/001-change-001/packs/.gitignore",
  ".sdd/001-change-001/packs/faults.md",
  // Written by `archive` (C001-REQ-914 … 920): the living specs, the glossary, the moved change folder.
  ".sdd/_living/CAP-area-1.md",
  ".sdd/_living/CAP-area-2.md",
  ".sdd/_living/CAP-area-3.md",
  ".sdd/_living/CAP-area-4.md",
  ".sdd/_constitution/glossary.md",
  ".sdd/_archive/001-change-001/change.md",
  ".sdd/_archive/001-change-001/20-plan/50-tasks/T-001-work-1.md",
];
const COMMANDS: { name: string; args: string[]; prepare?: (root: string) => void }[] = [
  { name: "status --write", args: ["status", "--write"], prepare: (root) => rmSync(join(root, ".sdd", "registry.json")) },
  { name: "task set", args: ["task", "set", "C001-T-001", "--status", "in-progress"] },
  { name: "gate approve", args: ["gate", "approve", "001", "20-plan", "--note", "ok", "--by", "test"] },
  { name: "defect add", args: ["defect", "add", "--ref", "C001-REQ-101", "--summary", "s", "--by", "test"] },
  { name: "review-baseline", args: ["review-baseline", "001", "10-spec"] },
  // The generated change has no approvals.json: the pack is taken against a review baseline recorded first.
  { name: "pack", args: ["pack", "001", "--phase", "10-spec", "--since", "review", "--name", "faults"], prepare: (root) => assert.equal(runBundled(["review-baseline", "001", "10-spec"], { cwd: root }).code, 0) },
  // G3 approved and every task done (C001-REQ-913), so archive merges and moves the change.
  { name: "archive", args: ["archive", "001"], prepare: (root) => makeArchivable(root) },
];

// The times a run writes (`generated_at`, a review baseline's `recorded_at`, a pack's `created`) differ from run to run, and
// so does the time of the review baseline that each copy records before `pack` (the pack's `baseline` line and heading).
const read = (root: string) =>
  STATE.map((rel) => (existsSync(join(root, rel)) ? readFileSync(join(root, rel), "utf8").replace(/"(generated_at|recorded_at)": "[^"]*"/g, "").replace(/^(created|baseline): .*$/gm, "").replace(/^# Input pack — .*$/m, "") : null));

function temps(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? temps(p) : /\.tmp-\d+-[0-9a-f]+$/.test(n) ? [p] : [];
  });
}

test("a failed write at any point of a state-writing command leaves each state file old or new", () => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-faults-")));
  try {
    const template = join(base, "template");
    generateLarge(template, 1);
    assert.equal(runBundled(["status", "--write"], { cwd: template }).code, 0);
    let injected = 0;
    for (const c of COMMANDS) {
      let mine = 0;
      const copy = (name: string) => {
        const dir = join(base, name);
        cpSync(template, dir, { recursive: true });
        c.prepare?.(dir);
        return dir;
      };
      const ref = copy(`${c.args[0]}-ref`);
      const before = read(ref);
      assert.equal(runBundled(c.args, { cwd: ref }).code, 0, c.name);
      const after = read(ref);
      const writes = after.filter((v, i) => v !== before[i]).length;
      assert.ok(writes > 0, `${c.name} writes state`);
      // archive writes the living specs, the glossary, the registry and the moved change folder.
      if (c.name === "archive") STATE.forEach((rel, i) => assert.ok(!/_living|_constitution|_archive|registry/.test(rel) || after[i] !== before[i], `archive did not write ${rel}`));
      for (let k = 1; k <= writes + 1; k++) {
        const dir = copy(`${c.args[0]}-${k}`);
        const r = runBundled(c.args, { cwd: dir, env: { SDD_TEST_FAULT: `atomic-write-fail-at=${k}` } });
        const now = read(dir);
        STATE.forEach((rel, i) => assert.ok(now[i] === before[i] || now[i] === after[i], `${c.name}, write ${k}: ${rel} is neither old nor new`));
        assert.deepEqual(temps(join(dir, ".sdd")), [], `${c.name}, write ${k}: temporary files left`);
        if (r.code === 3) {
          assert.match(r.stderr, /ERR-CLI-017/);
          injected++;
          mine++;
        }
      }
      assert.ok(mine > 0, `${c.name}: no write failed`);
    }
    assert.ok(injected >= COMMANDS.length, `faults injected: ${injected}`);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("with usage reading on, a failed append of the usage entry leaves the gate event standing (C004-T-015)", () => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-faults-")));
  try {
    const template = join(base, "template");
    generateLarge(template, 1);
    mkdirSync(join(template, ".sdd", "_constitution"), { recursive: true });
    writeFileSync(join(template, ".sdd", "_constitution", "constitution.md"), constitution({ usage: USAGE_TABLE("yes") }));
    assert.equal(runBundled(["status", "--write"], { cwd: template }).code, 0);
    // No transcript folder below this configuration folder: the entry has null figures (WARN-CLI-002), and is appended.
    const env = { CLAUDE_CONFIG_DIR: join(base, "config") };
    const args = ["gate", "approve", "001", "20-plan", "--note", "ok", "--by", "test"];
    const files = [...STATE, ".sdd/usage.jsonl"];
    const read = (root: string) => files.map((rel) => (existsSync(join(root, rel)) ? readFileSync(join(root, rel), "utf8").replace(/"generated_at": "[^"]*"/g, "").replace(/"time": ?"[^"]*"/g, "") : null));
    const copy = (name: string) => {
      const dir = join(base, name);
      cpSync(template, dir, { recursive: true });
      return dir;
    };
    const ref = copy("ref");
    const before = read(ref);
    const r0 = runBundled(args, { cwd: ref, env });
    assert.equal(r0.code, 0, r0.stdout + r0.stderr);
    const after = read(ref);
    const record = files.length - 1;
    assert.notEqual(after[record], null, "the approval appends its entry");
    const writes = after.filter((v, i) => v !== before[i]).length;
    let failedAppends = 0;
    for (let k = 1; k <= writes + 1; k++) {
      const dir = copy(`approve-${k}`);
      const r = runBundled(args, { cwd: dir, env: { ...env, SDD_TEST_FAULT: `atomic-write-fail-at=${k}` } });
      const now = read(dir);
      files.forEach((rel, i) => assert.ok(now[i] === before[i] || now[i] === after[i], `write ${k}: ${rel} is neither old nor new`));
      assert.deepEqual(temps(join(dir, ".sdd")), [], `write ${k}: temporary files left`);
      if (/^WARN-CLI-003: /m.test(r.stdout)) {
        failedAppends++;
        assert.equal(r.code, 0, `write ${k}: a failed append exits 0`);
        assert.equal(now[record], before[record], `write ${k}: the record is as before`);
        for (const rel of [".sdd/001-change-001/change.md", ".sdd/001-change-001/approvals.json"]) assert.equal(now[files.indexOf(rel)], after[files.indexOf(rel)], `write ${k}: ${rel} holds the approval`);
      }
    }
    assert.equal(failedAppends, 1, "exactly one injected fault hits the append");
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});
