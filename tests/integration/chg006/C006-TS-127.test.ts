// C006-TC-027 — verifies C006-TS-127 (C006-AC-110.1, C006-REQ-110): a template override that brings a new ID, loses an ID
// or takes a requirement text away is refused, and the change keeps its files.
import { test } from "node:test";
import assert from "node:assert/strict";
import { changeFiles, type Edit, frontmatterLine, idLine, overrideCopy, refusalUpgrade, titleLine, upgrade } from "./upgrade-fixture.ts";

const CONTEXT = "10-spec/10-context/problem-and-goals.md";
const CAP = "10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}";

/** `named`: standard error contains at least one of them. */
const ROWS: [form: string, path: string, edit: Edit, named: string[]][] = [
  ["reference in the title line", CONTEXT, titleLine("# House title for C001-REQ-909"), ["C001-REQ-909"]],
  ["reference in a frontmatter key", CONTEXT, frontmatterLine("house_ref: C001-REQ-909"), ["C001-REQ-909"]],
  ["short form of an ID of the change", CONTEXT, titleLine("# House title for REQ-909"), ["C001-REQ-909"]],
  ["ID of another change", CONTEXT, titleLine("# House title for C002-REQ-101"), ["C002-REQ-101"]],
  ["two new IDs: at least one is named", CONTEXT, titleLine("# House title for C001-REQ-908 and C001-REQ-909"), ["C001-REQ-908", "C001-REQ-909"]],
  ["ID that the change holds only inside backticks", CONTEXT, titleLine("# House title for C001-REQ-777"), ["C001-REQ-777"]],
  ["ID that the change holds only inside double quotes", CONTEXT, titleLine("# House title for C001-REQ-778"), ["C001-REQ-778"]],
  ["frontmatter id that defines an ID, in a plan file", "20-plan/10-strategy.md", idLine("id: C001-ADR-909"), ["C001-ADR-909"]],
  ["frontmatter id that defines a capability", `${CAP}/stories.md`, idLine("id: C001-CAP-09"), ["C001-CAP-09"]],
  ["ID that the change holds only in a fenced code block", CONTEXT, titleLine("# House title for C001-REQ-779"), ["C001-REQ-779"]],
  ["ID that the change holds only in a file with generated: true", CONTEXT, titleLine("# House title for C001-REQ-780"), ["C001-REQ-780"]],
  ["lost ID: the change holds it only in the text moved into that file", CONTEXT, frontmatterLine("generated: true"), ["C001-REQ-781"]],
  ["Statement and Pattern texts taken away, the ID still referenced elsewhere", `${CAP}/requirements.md`, frontmatterLine("generated: true"), ["C001-REQ-101"]],
];

for (const [form, path, edit, named] of ROWS) {
  test(`C006-TS-127 — ${form}: refused with ERR-CLI-016 naming ${named.join(" or ")}, files as before`, () => {
    const ws = refusalUpgrade();
    try {
      overrideCopy(ws, path, edit);
      const before = changeFiles(ws);

      const r = upgrade(ws);
      assert.equal(r.code, 3, r.stdout + r.stderr);
      assert.ok(r.stderr.startsWith("ERR-CLI-016"), r.stderr);
      assert.ok(named.some((id) => r.stderr.includes(id)), r.stderr);
      assert.deepEqual(changeFiles(ws), before);
    } finally {
      ws.cleanup();
    }
  });
}
