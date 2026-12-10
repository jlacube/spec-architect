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

export const OPEN_ROWS: readonly OpenRow[] = [];

/** The entry that keeps a row open, if any. */
export function openRow(ts: string, command: string): OpenRow | undefined {
  return OPEN_ROWS.find((r) => r.ts === ts && r.command === command);
}
