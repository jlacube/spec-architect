// C007-TC-015 — verifies C007-TS-125 (C007-AC-113.1, C007-REQ-113): the rule for the carrier task in the planning skill.
import assert from "node:assert/strict";
import { outline } from "./outline.ts";
import { blocks, body, contractFences, literal, pluginText, states } from "./text-rule.ts";

/** An item text of C007-IF-01 §5 without its list marker, the slot filled with the place in words. */
const slot = (item: string): string => {
  const text = item.replace(/^- (?:\[ \] )?/, "").split("docs/demos/004-csv-export/C004-T-002/").join("docs/demos/<NNN>-<slug>/<T-ID>/");
  assert.ok(text.includes("`docs/demos/<NNN>-<slug>/<T-ID>/`"), text);
  return text;
};

const ROWS: { cells: string[]; build: { words?: string[]; literal?: string } }[] = [
  { cells: ["the literal item text of C007-IF-01 §5.1 with \"docs/demos/<NNN>-<slug>/<T-ID>/\" as the value of its slot"], build: { literal: slot(contractFences("§5.1")[0]!) } },
  { cells: ["\"demo-run step\", \"last list item of Verification\""], build: { words: ["demo-run step", "last list item of Verification"] } },
  { cells: ["the literal item text of C007-IF-01 §5.2 with \"docs/demos/<NNN>-<slug>/<T-ID>/\" as the value of its slot"], build: { literal: slot(contractFences("§5.2")[0]!) } },
  { cells: ["\"carrier task\", \"one demo-run step and one demo-run entry\", \"another task holds neither\""], build: { words: ["carrier task", "one demo-run step and one demo-run entry", "another task holds neither"] } },
  { cells: ["\"two or more rows\", the literal \"each row whose After names this task\""], build: { words: ["two or more rows"], literal: "each row whose After names this task" } },
  { cells: ["\"foundation\", \"carried in the same way\""], build: { words: ["foundation", "carried in the same way"] } },
  { cells: ["\"lite\", \"demo-run step\", \"demo-run entry\", \"indented under their field\""], build: { words: ["lite", "demo-run step", "demo-run entry", "indented under their field"] } },
];

outline("C007-TS-125", ROWS, ({ build }) => {
  const text = body(pluginText("skills/planning/SKILL.md"));
  const plain = (s: string): string => s.replace(/[`*]/g, "");
  if (build.literal !== undefined && build.words !== undefined)
    assert.ok(blocks(text).some((b) => plain(b).includes(plain(build.literal!)) && build.words!.every((w) => plain(b).toLowerCase().includes(w.toLowerCase()))), JSON.stringify(build));
  else if (build.literal !== undefined) assert.ok(literal(text, build.literal), build.literal);
  else assert.ok(states(text, build.words!), build.words!.join(" · "));
});
