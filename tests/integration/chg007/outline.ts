// One test per Examples row, compared with the Examples of the spec (C007-ADR-004 item 2): a test file holds the rows of
// its scenario with what builds each of them, and one more test() compares their cells with those of `acceptance.md`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { splitCells } from "../../../src/model/blocks.ts";
import { specFile } from "../../helpers/spec-file.ts";

/** The acceptance file of the capability that a scenario belongs to, by the first digit of its number. */
const FILES: Record<string, string> = {
  "1": "10-spec/20-capabilities/CAP-01-planning/acceptance.md",
  "2": "10-spec/20-capabilities/CAP-02-quality/acceptance.md",
  "3": "10-spec/20-capabilities/CAP-03-workspace/acceptance.md",
};

export function acceptanceText(ts: string): string {
  const rel = FILES[/-TS-(\d)/.exec(ts)?.[1] ?? ""];
  if (rel === undefined) throw new Error(`no acceptance file for ${ts}`);
  return readFileSync(specFile("007", rel), "utf8");
}

/** The lines of scenario `ts` in an acceptance text: from its Scenario line to the end of its fence. */
export function scenarioLines(text: string, ts: string): string[] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const at = lines.findIndex((l) => /^\s*Scenario(?: Outline)?: /.test(l) && new RegExp(`\\b${ts}(?!\\d)`).test(l));
  if (at < 0) throw new Error(`scenario ${ts} not found`);
  const rest = lines.slice(at + 1);
  const end = rest.findIndex((l) => l.startsWith("```") || /^\s*Scenario(?: Outline)?: /.test(l));
  return [lines[at]!, ...rest.slice(0, end < 0 ? rest.length : end)];
}

/** The Examples of scenario `ts`: the header cells and the cells of each row. */
export function examplesOf(text: string, ts: string): { header: string[]; rows: string[][] } {
  const lines = scenarioLines(text, ts);
  const at = lines.findIndex((l) => l.trim() === "Examples:");
  if (at < 0) throw new Error(`${ts} has no Examples`);
  const cells = lines.slice(at + 1).filter((l) => l.trim().startsWith("|")).map(splitCells);
  return { header: cells[0] ?? [], rows: cells.slice(1) };
}

/** What differs between the rows of the spec and those of a test file, cell by cell and in order. */
export function differences(spec: readonly (readonly string[])[], own: readonly (readonly string[])[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < Math.max(spec.length, own.length); i++) {
    const a = spec[i];
    const b = own[i];
    if (a === undefined) out.push(`row ${i + 1} is not in the spec: ${b!.join(" | ")}`);
    else if (b === undefined) out.push(`row ${i + 1} of the spec is missing: ${a.join(" | ")}`);
    else
      for (let c = 0; c < Math.max(a.length, b.length); c++)
        if (a[c] !== b[c]) out.push(`row ${i + 1}, cell ${c + 1}: spec ${JSON.stringify(a[c])}, test ${JSON.stringify(b[c])}`);
  }
  return out;
}

/** Registers one test() per row and one that compares the rows with the Examples of the spec. */
export function outline<R extends { cells: readonly string[] }>(ts: string, rows: readonly R[], run: (row: R, n: number) => void | Promise<void>): void {
  test(`${ts} — its rows equal the Examples of the spec`, () => {
    assert.deepEqual(differences(examplesOf(acceptanceText(ts), ts).rows, rows.map((r) => r.cells)), []);
  });
  rows.forEach((row, i) => {
    test(`${ts} row ${i + 1} — ${row.cells.filter((c) => c !== "").join(" | ")}`, () => run(row, i + 1));
  });
}
