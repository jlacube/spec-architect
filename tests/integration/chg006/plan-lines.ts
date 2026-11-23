// Lite task sections written as whole lines for C006-TS-101 … 104 (C006-REQ-101): the Examples rows of the
// two scenario pairs, the rewrite of a task section of a lite `20-plan/plan.md`, change 002 of the lint
// fixture as a lite change, and the LINT-TASK-005 assertion.
import assert from "node:assert/strict";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { change002, lint, type LintFinding, type LintWs } from "../chg005/lint-fixture.ts";

/** A row: the form it shows and the whole lines of the section, in file order. */
export type Row = readonly [form: string, lines: readonly string[]];

/** Rows of C006-TS-101 and C006-TS-103: the section carries the marker. */
export const MARKED: readonly Row[] = [
  ["no wrapper", ["- **Archive task:** true"]],
  ["no wrapper, upper case", ["- **Archive task:** TRUE"]],
  ["one asterisk", ["- **Archive task:** *true*"]],
  ["two asterisks", ["- **Archive task:** **true**"]],
  ["three asterisks, nested", ["- **Archive task:** ***true***"]],
  ["one underscore", ["- **Archive task:** _true_"]],
  ["two underscores", ["- **Archive task:** __true__"]],
  ["three underscores, nested", ["- **Archive task:** ___true___"]],
  ["backticks", ["- **Archive task:** `true`"]],
  ["backticks around two asterisks, upper case (C005-TS-144)", ["- **Archive task:** `**TRUE**`"]],
  ["two asterisks around one underscore, mixed case", ["- **Archive task:** **_True_**"]],
  ["run of four asterisks", ["- **Archive task:** ****true****"]],
  ["run of two backticks", ["- **Archive task:** ``true``"]],
  ["spaces just inside backticks", ["- **Archive task:** ` true `"]],
  ["spaces just inside two asterisks", ["- **Archive task:** ** true **"]],
  ["space between backticks and two asterisks", ["- **Archive task:** ` **true** `"]],
  ["space between two asterisks and one underscore", ["- **Archive task:** ** _true_ **"]],
  ["asterisk bullet", ["* **Archive task:** true"]],
  ["indented bullet", ["  - **Archive task:** true"]],
  ["name in another letter case", ["- **archive TASK:** true"]],
  ["line after a level-4 subheading", ["#### Notes", "- **Archive task:** true"]],
];

/** Rows of C006-TS-102 and C006-TS-104: the section carries no marker. */
export const UNMARKED: readonly Row[] = [
  ["unpaired: two asterisks before, one after", ["- **Archive task:** **true*"]],
  ["different end characters", ["- **Archive task:** *true_"]],
  ["backtick before only", ["- **Archive task:** `true"]],
  ["stray asterisk inside the value", ["- **Archive task:** tr*ue"]],
  ["stray backtick inside the value", ["- **Archive task:** tr`ue"]],
  ["stray asterisk inside a paired wrapper", ["- **Archive task:** *tr*ue*"]],
  ["tilde, no wrapper character", ["- **Archive task:** ~~true~~"]],
  ["other value false", ["- **Archive task:** false"]],
  ["other value in a paired wrapper", ["- **Archive task:** **false**"]],
  ["other value yes", ["- **Archive task:** yes"]],
  ["other value truee", ["- **Archive task:** truee"]],
  ["empty value", ["- **Archive task:**"]],
  ["one character, no wrapper", ["- **Archive task:** *"]],
  ["a paired wrapper around nothing", ["- **Archive task:** **"]],
  ["first line false, a later line true", ["- **Archive task:** false", "- **Archive task:** true"]],
  ["the line only inside a fenced code block", ["```text", "- **Archive task:** true", "```"]],
  ["plus bullet", ["+ **Archive task:** true"]],
  ["two spaces after the dash", ["-  **Archive task:** true"]],
];

/**
 * Replaces the lines of the level-3 task section `id` of the lite plan in the change folder `dir` with exactly
 * `lines`: every line after the heading line, or after the Status line that follows it.
 */
export function rewriteSection(dir: string, id: string, lines: readonly string[], after: "heading" | "status"): void {
  const path = join(dir, "20-plan", "plan.md");
  const all = readFileSync(path, "utf8").split("\n");
  const head = all.findIndex((l) => l.startsWith(`### ${id} — `));
  assert.ok(head >= 0, `plan.md has no task section ${id}`);
  let end = all.findIndex((l, i) => i > head && /^#{1,3} /.test(l));
  if (end < 0) end = all.length;
  let from = head + 1;
  if (after === "status") {
    assert.match(all[from]!, /^- \*\*Status:\*\* /);
    from++;
  }
  writeFileSync(path, [...all.slice(0, from), ...lines, ...all.slice(end)].join("\n"));
}

/** Turns change 002 lite: C002-T-003 carries the marker, C002-T-005 is its heading line and exactly `lines`. */
export function makeLite(ws: LintWs, lines: readonly string[]): void {
  const cm = join(ws.dir, "change.md");
  writeFileSync(cm, readFileSync(cm, "utf8").split("profile: full").join("profile: lite"));
  rmSync(join(ws.dir, "20-plan", "50-tasks"), { recursive: true, force: true });
  const section = (seq: number, marked: string) =>
    `### C002-T-00${seq} — Task ${seq}\n- **Status:** todo\n${marked}- **Implements:** C002-REQ-101\n- **Estimate:** S\n\n`;
  writeFileSync(join(ws.dir, "20-plan", "plan.md"),
    "---\nid: C002-PLAN\nartifact: plan/lite\nchange: CHG-002\nphase: 20-plan\nstatus: draft\n---\n# Plan\n\n## Tasks\n\n" +
    section(3, "- **Archive task:** true\n") + section(4, "") + section(5, ""));
  rewriteSection(ws.dir, "C002-T-005", lines, "heading");
}

/** Exactly one error-severity LINT-TASK-005 finding, naming C002-T-003 and C002-T-005, and lint exit code 1. */
export function assertFinding(r: { code: number; findings: LintFinding[] }): void {
  const hits = r.findings.filter((f) => f.code === "LINT-TASK-005");
  assert.equal(hits.length, 1, JSON.stringify(hits));
  assert.equal(hits[0]!.severity, "error");
  assert.match(hits[0]!.message, /C002-T-003/);
  assert.match(hits[0]!.message, /C002-T-005/);
  assert.equal(r.code, 1);
}

/** No finding of code LINT-TASK-005. */
export function assertNoFinding(r: { findings: LintFinding[] }): void {
  assert.deepEqual(r.findings.filter((f) => f.code === "LINT-TASK-005"), []);
}

/** `sdd lint 002` on the lite change 002 with the row's lines, cleaned up in every case. */
export function lintRow(lines: readonly string[]): { code: number; findings: LintFinding[] } {
  const ws = change002();
  try {
    makeLite(ws, lines);
    return lint(ws.root, ["002"]);
  } finally {
    ws.cleanup();
  }
}
