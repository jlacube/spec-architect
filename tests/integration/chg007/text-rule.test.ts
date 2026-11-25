// C007-TC-108 — supporting tests of the comparison helper (C007-ADR-003 item 6).
import { test } from "node:test";
import assert from "node:assert/strict";
import { blocks, body, contractFences, itemsWith, literal, quoted, rubricItems, section, states, templateTable } from "./text-rule.ts";

const TEXT = [
  "---", "name: x", "description: the one demo", "---",
  "# Title with words",
  "",
  "First paragraph, line one",
  "and line two.",
  "",
  "- item one",
  "  goes on",
  "  - nested item",
  "- **item** `two`",
  "1. numbered",
  "",
  "| A | B |",
  "|---|---|",
  "| cell one | cell two |",
  "",
  "```text",
  "fenced one",
  "# no heading",
  "```",
  "<!-- a comment",
  "over two lines --> after it",
  "## Steps",
  "text of steps",
  "### Step 4 — Tasks",
  "Text of step four",
  "## Rest",
].join("\n");

test("C007-TC-108 — one block per list item, paragraph, table row, fenced line and comment; a heading is none", () => {
  assert.deepEqual(blocks(body(TEXT)), [
    "First paragraph, line one and line two.", "- item one goes on", "- nested item", "- **item** `two`", "1. numbered", "| A | B |", "|---|---|", "| cell one | cell two |",
    "fenced one", "# no heading", "<!-- a comment over two lines -->", "after it", "text of steps", "Text of step four",
  ]);
  assert.deepEqual(blocks("- **Try it:** <!-- optional: x -->\n- next"), ["<!-- optional: x -->", "- **Try it:**", "- next"]);
});

test("C007-TC-108 — the body leaves the frontmatter out; a text without one is its own body", () => {
  assert.ok(!body(TEXT).includes("description"));
  assert.equal(body("# A\ntext"), "# A\ntext");
});

test("C007-TC-108 — a section ends at the next heading of its level or a higher one; two such headings are an error", () => {
  assert.equal(section(TEXT, "Steps"), "## Steps\ntext of steps\n### Step 4 — Tasks\nText of step four");
  assert.equal(section(TEXT, "Step 4"), "### Step 4 — Tasks\nText of step four");
  assert.throws(() => section(TEXT, "Step"), /2 headings/);
  assert.throws(() => section(TEXT, "Absent"), /0 headings/);
});

test("C007-TC-108 — states: every string in one block, in any order and letter case, wrappers dropped", () => {
  assert.ok(states(TEXT, ["LINE TWO", "first paragraph"]));
  assert.ok(states(TEXT, ["item two"]));
  assert.ok(states(TEXT, ["`item` **two**"]));
  assert.ok(!states(body(TEXT), ["first paragraph", "item one"]), "words of two blocks");
  assert.ok(!states(body(TEXT), ["item one", "nested"]), "an item without its nested items");
  assert.ok(!states(body(TEXT), ["words"]), "a heading is no block");
});

test("C007-TC-108 — literal: one block, letter case kept", () => {
  assert.ok(literal(TEXT, "item two"));
  assert.ok(!literal(TEXT, "Item two"));
  assert.ok(literal(TEXT, "cell one | cell two"));
  assert.ok(!literal(TEXT, "line two. - item"));
});

const RUBRIC = ["## Rubric — plan", "", "P1 every one has a task · P2 each task has", "targets ·", "P3 a graph.", "", "- P4 Does the `first` milestone show", "  **a path**? P-01 and XP5 are no items.", "- P10 The last one", "", "and its tail."].join("\n");

test("C007-TC-109 — the items of a rubric, text after the last number, words over two lines", () => {
  const items = rubricItems(RUBRIC);
  assert.deepEqual(items.map((i) => i.split(" ")[0]), ["P1", "P2", "P3", "P4", "P10"]);
  assert.equal(items[1], "P2 each task has targets ·");
  assert.ok(items[4]!.endsWith("and its tail."));
});

test("C007-TC-109 — exactly one item: none, one and two", () => {
  const items = rubricItems(RUBRIC);
  assert.equal(itemsWith(items, ["first milestone", "A PATH"]).length, 1);
  assert.equal(itemsWith(items, ["first milestone", "its tail"]).length, 0);
  assert.equal(itemsWith(items, ["task"]).length, 2);
});

test("C007-TC-108 — the quoted strings of a sentence, and the literal texts of C007-IF-01", () => {
  assert.deepEqual(quoted('"before" and "covered tasks"'), ["before", "covered tasks"]);
  assert.ok(contractFences("§5.1")[0]!.startsWith("- Demo run: perform the Steps"));
  assert.deepEqual([templateTable("full").separator, templateTable("lite").separator], ["|---|---|---|---|---|---|---|", "|---|---|---|---|---|---|"]);
  for (const w of ["full", "lite"] as const) assert.ok(templateTable(w).comment.endsWith("-->") && templateTable(w).header.startsWith("| After |"));
});
