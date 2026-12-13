// C002-ADR-002: each in-repository copy of a JSON Schema contract equals its spec contract (canonical
// JSON: key order and white space ignored). The contracts are read through the spec-file locator, so
// the test keeps working after `sdd archive` moves them. The list starts empty; C002-T-016
// (`src/mcp/tools.schema.json`), C002-T-024 (`plugins/architect/targets/mapping-table.schema.json`)
// and C002-T-040 (`docs/releases/release-record.schema.json`) each add their pair.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { specFile } from "../../helpers/spec-file.ts";

interface Pair {
  /** Copy, relative to the repository root (`/` separated). */
  copy: string;
  /** Change number and path of the contract relative to the change folder. */
  change: string;
  contract: string;
  /** A later change whose spec holds a fenced `json patch` block (RFC 6902) that applies to the contract first (C020-IF-002). */
  patchedBy?: string;
}

const PAIRS: Pair[] = [
  { copy: "src/mcp/tools.schema.json", change: "002", contract: "10-spec/50-interfaces/sdd-mcp-tools.schema.json" },
  { copy: "docs/releases/release-record.schema.json", change: "002", contract: "10-spec/50-interfaces/release-record.schema.json" },
  // C020-REQ-102 (C020-TC-008): the copy equals the CHG-002 contract after the patch of C020-IF-002.
  { copy: "plugins/architect/targets/mapping-table.schema.json", change: "002", contract: "10-spec/50-interfaces/mapping-table.schema.json", patchedBy: "020" },
];

/** The one fenced block with the info string `json patch` of a change's `10-spec/spec.md`. */
function patchOf(change: string): { op: string; path: string; value: unknown }[] {
  const spec = readFileSync(specFile(change, "10-spec/spec.md"), "utf8").replace(/\r\n/g, "\n");
  const blocks = [...spec.matchAll(/^```json patch\n([\s\S]*?)\n```$/gm)];
  assert.equal(blocks.length, 1, `CHG-${change} holds one json patch block`);
  return JSON.parse(blocks[0]![1]!) as { op: string; path: string; value: unknown }[];
}

/** Applies the `test` and `replace` operations of an RFC 6902 patch; any other operation, or a failed `test`, throws. */
function applyPatch(doc: unknown, patch: { op: string; path: string; value: unknown }[]): unknown {
  const out = JSON.parse(JSON.stringify(doc)) as unknown;
  for (const o of patch) {
    const keys = o.path.split("/").slice(1).map((k) => k.replace(/~1/g, "/").replace(/~0/g, "~"));
    const last = keys.pop()!;
    let at = out as Record<string, unknown>;
    for (const k of keys) at = at[k] as Record<string, unknown>;
    if (!(last in at)) throw new Error(`${o.op} ${o.path}: no such member`);
    if (o.op === "test") {
      if (JSON.stringify(at[last]) !== JSON.stringify(o.value)) throw new Error(`test ${o.path}: the contract differs from the text the patch was written against`);
    } else if (o.op === "replace") at[last] = o.value;
    else throw new Error(`operation ${o.op} is not supported here`);
  }
  return out;
}

test("the patch helper applies test and replace and refuses a failed test", () => {
  assert.deepEqual(applyPatch({ a: { b: 1 } }, [{ op: "test", path: "/a/b", value: 1 }, { op: "replace", path: "/a/b", value: 2 }]), { a: { b: 2 } });
  assert.throws(() => applyPatch({ a: 1 }, [{ op: "test", path: "/a", value: 2 }]));
  assert.throws(() => applyPatch({ a: 1 }, [{ op: "add", path: "/b", value: 2 }]));
});

/** JSON text with object keys sorted at every level and no white space. */
function canonicalJson(text: string): string {
  const sort = (v: unknown): unknown =>
    Array.isArray(v) ? v.map(sort) : v !== null && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort((v as Record<string, unknown>)[k])])) : v;
  return JSON.stringify(sort(JSON.parse(text)));
}

test("canonical JSON ignores key order and white space, not values or array order", () => {
  assert.equal(canonicalJson('{ "b": 1, "a": { "y": [1, 2], "x": null } }'), canonicalJson('{"a":{"x":null,"y":[1,2]},"b":1}'));
  assert.notEqual(canonicalJson('{"a":[1,2]}'), canonicalJson('{"a":[2,1]}'));
  assert.notEqual(canonicalJson('{"a":"1"}'), canonicalJson('{"a":1}'));
});

test("each schema copy is listed once", () => {
  assert.equal(new Set(PAIRS.map((p) => p.copy)).size, PAIRS.length);
});

for (const p of PAIRS) {
  test(`${p.copy} equals the contract ${p.contract} of CHG-${p.change}${p.patchedBy ? ` with the patch of CHG-${p.patchedBy}` : ""}`, () => {
    const copy = readFileSync(join(repoRoot(), ...p.copy.split("/")), "utf8");
    let contract = readFileSync(specFile(p.change, p.contract), "utf8");
    if (p.patchedBy) contract = JSON.stringify(applyPatch(JSON.parse(contract), patchOf(p.patchedBy)));
    assert.equal(canonicalJson(copy), canonicalJson(contract));
  });
}
