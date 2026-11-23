// C006-TC-028 — verifies C006-TS-128 (C006-AC-110.1, C006-REQ-110): a template override that changes no ID and no
// requirement text is accepted.
import { test } from "node:test";
import assert from "node:assert/strict";
import { appended, changeFiles, contextLines, type Edit, editLite, frontmatterLine, idLine, liteUpgrade, overrideCopy, titleLine, upgrade, written } from "./upgrade-fixture.ts";

const CONTEXT = "10-spec/10-context/problem-and-goals.md";
const MOVED = "CSV export context for C001-REQ-101.";

/** `holds`: lines of the written file; none means that it holds no "C001-REQ-909". */
const ROWS: [form: string, edit: Edit, holds: string[]][] = [
  ["ID that the change defines, in the title", titleLine("# House title for C001-REQ-101"), ["# House title for C001-REQ-101"]],
  ["ID that the change defines, in a key", frontmatterLine("house_ref: C001-REQ-101"), ["house_ref: C001-REQ-101"]],
  ["ID that the change only references", titleLine("# House title for C001-CAP-01"), ["# House title for C001-CAP-01"]],
  ["new ID inside backticks", titleLine("# House title for `C001-REQ-909`"), ["# House title for `C001-REQ-909`"]],
  ["new ID inside double quotes", titleLine('# House title for "C001-REQ-909"'), ['# House title for "C001-REQ-909"']],
  ["new ID inside double quotes, in a key", frontmatterLine('house_ref: "C001-REQ-909"'), ['house_ref: "C001-REQ-909"']],
  ["new ID in the body, which is not written", appended("House body text for C001-REQ-909."), []],
  ["new ID in a frontmatter id that defines nothing", idLine("id: C001-REQ-909"), ["id: C001-REQ-909"]],
  ["new capability ID in the frontmatter id of a file other than stories.md", idLine("id: C001-CAP-09"), ["id: C001-CAP-09"]],
  ["moved text taken out of the reading, its only ID held elsewhere too", frontmatterLine("generated: true"), ["generated: true", MOVED]],
];

for (const [form, edit, holds] of ROWS) {
  test(`C006-TS-128 — ${form}: accepted`, () => {
    const ws = liteUpgrade();
    try {
      const scaffold = [...changeFiles(ws).values()].join("\n");
      assert.ok(/^### C001-REQ-101 /m.test(scaffold) && scaffold.includes("C001-CAP-01"));
      assert.ok(!scaffold.includes("C001-REQ-909") && !scaffold.includes("C001-CAP-09"));
      editLite(ws, "10-spec/spec.md", [contextLines(MOVED)]);
      overrideCopy(ws, CONTEXT, edit);

      const r = upgrade(ws);
      assert.equal(r.code, 0, r.stderr);
      const w = written(ws, CONTEXT);
      for (const line of holds) assert.ok(w.lines.includes(line), w.text);
      if (holds.length === 0) assert.ok(!w.text.includes("C001-REQ-909"), w.text);
    } finally {
      ws.cleanup();
    }
  });
}
