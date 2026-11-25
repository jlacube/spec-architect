// C007-TC-025 — verifies C007-TS-135 (C007-AC-117.1, C007-REQ-117): the Try it line in the plan templates.
import assert from "node:assert/strict";
import { parseBlocks } from "../../../src/model/blocks.ts";
import { outline } from "./outline.ts";
import { contractFences, pluginText, section } from "./text-rule.ts";

const ROWS: { cells: string[] }[] = [
  { cells: ["full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md", "the last line of \"## Intent\"", "the headings Intent, Targets, Preconditions, Step outline, Verification and Done when, in this order"] },
  { cells: ["lite/20-plan/plan.md", "the task field after \"Done when\"", "the task fields Status, Depends on, Implements, Satisfies AC, Verified by, Estimate, Targets, Verification and Done when, in this order"] },
];

const FIELDS = ["Status", "Depends on", "Implements", "Satisfies AC", "Verified by", "Estimate", "Targets", "Verification", "Done when"];

outline("C007-TS-135", ROWS, ({ cells }) => {
  const text = pluginText(`templates/${cells[0]}`);
  const lines = text.split("\n");
  const hits = lines.flatMap((l, i) => (l.startsWith("- **Try it:**") ? [i] : []));
  assert.equal(hits.length, 1, `${hits.length} lines`);
  const line = lines[hits[0]!]!;
  assert.match(line, /^- \*\*Try it:\*\* <!--(?:(?!-->).)*\boptional\b(?:(?!-->).)*-->$/);
  assert.equal(line, contractFences("§10")[2]);
  if (cells[0]!.startsWith("full/")) {
    assert.equal(section(text, "Intent").trimEnd().split("\n").at(-1), line);
    const headings = parseBlocks(lines, 1).headings.filter((h) => h.level === 2).map((h) => h.text.replace(/ \(.*\)$/, ""));
    assert.deepEqual(headings, ["Intent", "Targets", "Preconditions", "Step outline", "Verification", "Done when"]);
    return;
  }
  const task = section(text, "{{P}}-T-001").split("\n");
  const fields = task.flatMap((l) => /^- \*\*([^*]+):\*\*/.exec(l)?.[1] ?? []);
  assert.deepEqual(fields, [...FIELDS, "Try it"]);
});
