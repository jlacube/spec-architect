// Open rows of the shell guard scenarios (CHG-013, `20-plan/plan.md`, "From a defect … to the built rule"): Examples
// rows that the guard does not decide as the spec says yet, each with the defect that is to decide it, or
// with the requirement of a later change that lifts it. `shell-forms.test.ts` and `shell-reasons.test.ts`
// pass over a listed row and print it. A row that the spec does not hold (yet, or any more) may be listed.
export interface OpenRow {
  /** Scenario ID, such as C013-TS-109. */
  ts: string;
  /** The command as it stands in the Examples, with the names of the spec for characters that do not show. */
  command: string;
  /** The defect ID of CHG-013 or the requirement of a later change. */
  decides: string;
}

// C018-TS-138 rows of the places of C018-REQ-104 (`--cwd` and the path words of ripwire and ast-grep), whose corpus cases
// C018-T-011 adds (C018-TC-038; it empties this list, C018-TC-070).
const C018_REQ_104 = [
  "sdd lint 001 --cwd {repo}/src",
  "sdd lint 001 --cwd ../other-repo",
  "ripwire ./src --hotspots",
  "ripwire {repo}/src --hotspots",
  "ast-grep run --pattern 'f($A)' --lang ts ../other-repo/src",
  "ast-grep run --pattern 'f($A)' --lang ts {repo}/src",
];

export const OPEN_ROWS: readonly OpenRow[] = C018_REQ_104.map((command) => ({ ts: "C018-TS-138", command, decides: "C018-REQ-104" }));

/** The entry that keeps a row open, if any. */
export function openRow(ts: string, command: string): OpenRow | undefined {
  return OPEN_ROWS.find((r) => r.ts === ts && r.command === command);
}
