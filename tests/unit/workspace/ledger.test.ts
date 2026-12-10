// ID ledger (C001-T-016): widths, blocks, defined IDs, change selection, format, this repository.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { formatLedger, loadLedger, nextId } from "../../../src/workspace/ledger.ts";
import { repoRoot } from "../../helpers.ts";
import { changeFolder } from "../../helpers/spec-file.ts";
import { makeWorkspace, minimalChange, runBundled, runInProcess } from "../../integration/cli/helpers.ts";

const CHG001 = changeFolder("001");

test("this repository's ids.json loads and records C001-REQ-308 as tombstoned", () => {
  const l = loadLedger(CHG001);
  assert.equal(l.change, "CHG-001");
  assert.ok(l.tombstones.some((t) => t.id === "C001-REQ-308"));
  assert.equal(l.isTombstoned("C001-REQ-308"), true);
  assert.equal(l.isTombstoned("C001-REQ-307"), false);
});

test("next IDs use the widths of C001-IF-04 §1 and never collide with defined IDs", () => {
  const ws = makeWorkspace({
    ...minimalChange(),
    ".sdd/004-x/ids.json": JSON.stringify({ change: "CHG-004", allocated: {}, blocks: [], tombstones: [] }),
  });
  try {
    const dir = join(ws.root, ".sdd", "004-x");
    assert.equal(nextId(dir, "GOAL").id, "C004-GOAL-01");
    assert.equal(nextId(dir, "T").id, "C004-T-001");
    // C004-REQ-012 is defined in the fixture's requirements.md although the ledger has no REQ counter.
    assert.equal(nextId(dir, "REQ").id, "C004-REQ-013");
  } finally {
    ws.cleanup();
  }
});

test("allocation inside a capability block stays within the block and counts per block", () => {
  const ws = makeWorkspace({
    ...minimalChange(),
    ".sdd/004-x/ids.json": JSON.stringify({
      change: "CHG-004",
      allocated: {},
      blocks: [
        { type: "US|REQ|TS", from: 101, to: 102, capability: "C004-CAP-01" },
        { type: "US|REQ|TS", from: 201, to: 299, capability: "C004-CAP-02" },
      ],
      tombstones: [],
    }),
  });
  try {
    const dir = join(ws.root, ".sdd", "004-x");
    assert.equal(nextId(dir, "REQ", { block: "CAP-01" }).id, "C004-REQ-101");
    assert.equal(nextId(dir, "REQ", { block: "C004-CAP-01" }).id, "C004-REQ-102");
    assert.throws(() => nextId(dir, "REQ", { block: "CAP-01" }), /block C004-CAP-01 for REQ is full \(101–102\)/);
    assert.equal(nextId(dir, "REQ", { block: "CAP-02" }).id, "C004-REQ-201");
    assert.equal(nextId(dir, "US", { block: "CAP-02" }).id, "C004-US-201");
    assert.throws(() => nextId(dir, "REQ"), /REQ uses capability blocks; pass --block/);
    assert.throws(() => nextId(dir, "REQ", { block: "CAP-09" }), /no block for REQ in capability C004-CAP-09/);
    assert.equal(nextId(dir, "T", { block: "CAP-01" }).id, "C004-T-001", "types without blocks ignore --block");
    const saved = JSON.parse(readFileSync(join(dir, "ids.json"), "utf8")) as { blocks: { allocated?: Record<string, number> }[] };
    assert.deepEqual(saved.blocks[0]?.allocated, { REQ: 102 });
    assert.deepEqual(saved.blocks[1]?.allocated, { REQ: 201, US: 201 });
  } finally {
    ws.cleanup();
  }
});

test("AC IDs are not allocated: they derive from their requirement (C001-IF-03 §4)", () => {
  const ws = makeWorkspace(minimalChange());
  try {
    const r = runInProcess(["id", "next", "AC", "--change", "004"], { cwd: ws.root });
    assert.equal(r.code, 2);
    assert.match(r.stderr, /AC IDs derive from their requirement/);
  } finally {
    ws.cleanup();
  }
});

test("the change is taken from --change, the current change folder, or the only change", () => {
  const ws = makeWorkspace({ ...minimalChange(), ".sdd/005-y/change.md": "---\nid: CHG-005\n---\n" });
  try {
    assert.equal(runInProcess(["id", "next", "T"], { cwd: join(ws.root, ".sdd", "005-y") }).stdout, "C005-T-001\n");
    const ambiguous = runInProcess(["id", "next", "T"], { cwd: ws.root });
    assert.equal(ambiguous.code, 2);
    assert.match(ambiguous.stderr, /pass --change <NNN>/);
    assert.match(runInProcess(["id", "next", "T", "--change", "009"], { cwd: ws.root }).stderr, /^ERR-CLI-002: Change `009` not found/);
  } finally {
    ws.cleanup();
  }
});

test("a missing ids.json is created; tombstoning requires a full ID of an existing change", () => {
  const ws = makeWorkspace(minimalChange());
  try {
    assert.equal(runBundled(["id", "next", "RISK", "--change", "004"], { cwd: ws.root }).stdout, "C004-RISK-001\n");
    assert.match(runInProcess(["id", "tombstone", "REQ-007", "--reason", "x"], { cwd: ws.root }).stderr, /full ID/);
    assert.match(runInProcess(["id", "tombstone", "C009-REQ-007", "--reason", "x"], { cwd: ws.root }).stderr, /^ERR-CLI-002/);
  } finally {
    ws.cleanup();
  }
});

test("formatLedger writes one entry per line, like the hand-written ledger of CHG-001", () => {
  const raw = readFileSync(join(CHG001, "ids.json"), "utf8");
  assert.equal(formatLedger(JSON.parse(raw)), raw);
});

/** Change 004 of minimalChange() (C004-REQ-012 and C004-TS-012 defined) with the given ledger. */
function withLedger(doc: Record<string, unknown>, f: (dir: string, saved: () => Record<string, any>) => void): void {
  const ws = makeWorkspace({ ...minimalChange(), ".sdd/004-x/ids.json": JSON.stringify({ change: "CHG-004", allocated: {}, blocks: [], tombstones: [], ...doc }) });
  try {
    const dir = join(ws.root, ".sdd", "004-x");
    f(dir, () => JSON.parse(readFileSync(join(dir, "ids.json"), "utf8")));
  } finally {
    ws.cleanup();
  }
}

test("C004-TC-161: --block allocates inside the range of the capability number when the ledger lists no block", () => {
  // The state in which C004-TS-507 and C004-TS-508 were given to other capabilities: `blocks` is empty in every new change.
  withLedger({ allocated: { TS: 506, REQ: 104 } }, (dir, saved) => {
    assert.equal(nextId(dir, "TS", { block: "CAP-01" }).id, "C004-TS-101");
    assert.equal(nextId(dir, "TS", { block: "C004-CAP-01" }).id, "C004-TS-102");
    assert.equal(nextId(dir, "TS", { block: "2" }).id, "C004-TS-201");
    assert.equal(nextId(dir, "TS", { block: "CAP-01" }).id, "C004-TS-103", "each block has its own counter");
    assert.equal(nextId(dir, "US", { block: "CAP-01" }).id, "C004-US-101");
    assert.equal(nextId(dir, "TS", { block: "CAP-05" }).id, "C004-TS-507", "a number of the range that the type's counter holds is not given again");
    assert.equal(nextId(dir, "REQ", { block: "CAP-01" }).id, "C004-REQ-105");
    assert.equal(nextId(dir, "REQ", { block: "CAP-10" }).id, "C004-REQ-1001");
    assert.deepEqual(saved()["blocks"], [], "the derived block is not listed");
    assert.deepEqual(saved()["allocated"], { TS: 506, REQ: 104, "TS CAP-01": 103, "TS CAP-02": 201, "US CAP-01": 101, "TS CAP-05": 507, "REQ CAP-01": 105, "REQ CAP-10": 1001 });
    assert.equal(nextId(dir, "TS").id, "C004-TS-508", "without --block: above every number allocated, as before");
    assert.equal(nextId(dir, "T", { block: "CAP-05" }).id, "C004-T-001", "types without capability blocks ignore --block");
    assert.throws(() => nextId(dir, "REQ", { block: "CAP-00" }), /--block must name a capability such as CAP-01: CAP-00/);
  });
});

test("C004-TC-161: numbers defined in a file of the block are not given again", () => {
  const ws = makeWorkspace({ ...minimalChange(), ".sdd/004-x/ids.json": JSON.stringify({ change: "CHG-004", allocated: {}, blocks: [], tombstones: [{ id: "C004-REQ-304", reason: "r", date: "2026-12-01" }] }), ".sdd/004-x/10-spec/20-capabilities/CAP-03-c/requirements.md": "---\nid: C004-CAP-03\nartifact: spec/requirements\n---\n\n### C004-REQ-303 — Thing\n" });
  try {
    assert.equal(nextId(join(ws.root, ".sdd", "004-x"), "REQ", { block: "CAP-03" }).id, "C004-REQ-305");
  } finally {
    ws.cleanup();
  }
});

test("C004-TC-160: a batch gives the next free numbers in one write; tombstoned and defined numbers are skipped", () => {
  withLedger({ allocated: { REQ: 11 }, tombstones: [{ id: "C004-REQ-014", reason: "r", date: "2026-12-01" }] }, (dir, saved) => {
    assert.deepEqual(nextId(dir, "REQ", { count: 3 }).ids, ["C004-REQ-013", "C004-REQ-015", "C004-REQ-016"], "012 is defined, 014 tombstoned");
    assert.equal(saved()["allocated"].REQ, 16);
    assert.equal(nextId(dir, "REQ").id, "C004-REQ-017");
    assert.deepEqual(nextId(dir, "GOAL", { count: 2 }).ids, ["C004-GOAL-01", "C004-GOAL-02"]);
    assert.equal(nextId(dir, "T", { count: 100 }).ids.length, 100);
    for (const count of [0, 101, 1.5]) assert.throws(() => nextId(dir, "T", { count }), /--count must be an integer from 1 to 100/);
  });
});

test("C004-TC-160: a block without room for the whole batch refuses it and allocates none", () => {
  const listed = { blocks: [{ type: "US|REQ|TS", from: 101, to: 104, capability: "C004-CAP-01" }], tombstones: [{ id: "C004-REQ-103", reason: "r", date: "2026-12-01" }] };
  withLedger(listed, (dir, saved) => {
    const before = saved();
    assert.throws(() => nextId(dir, "REQ", { block: "CAP-01", count: 4 }), /block C004-CAP-01 for REQ has room for 3 of 4/);
    assert.deepEqual(saved(), before);
    assert.deepEqual(nextId(dir, "REQ", { block: "CAP-01", count: 3 }).ids, ["C004-REQ-101", "C004-REQ-102", "C004-REQ-104"]);
    assert.throws(() => nextId(dir, "REQ", { block: "CAP-01" }), /block C004-CAP-01 for REQ is full \(101–104\)/);
  });
  withLedger({ allocated: { "REQ CAP-05": 597 } }, (dir, saved) => {
    assert.throws(() => nextId(dir, "REQ", { block: "CAP-05", count: 3 }), /block C004-CAP-05 for REQ has room for 2 of 3/);
    assert.deepEqual(saved()["allocated"], { "REQ CAP-05": 597 });
    assert.deepEqual(nextId(dir, "REQ", { block: "CAP-05", count: 2 }).ids, ["C004-REQ-598", "C004-REQ-599"]);
  });
});
