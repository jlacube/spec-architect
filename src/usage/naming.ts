// Naming rule of C004-IF-003 §4 (C004-ADR-003, `naming.ts` row). `namedByNumber()` (item 1) is pure: a prompt's text
// and the change numbers of the workspace to the one change it names by number, null when none or two or more.
// `namedChange()` (items 2 to 4) is added with the state of a change at a time (C004-T-005, C004-T-006).

/**
 * Every change that `text` names by number (C004-IF-003 §4 item 1): `CHG-NNN` (any letter case), a full ID
 * `C<NNN>-<TYPE>-…`, or a word of exactly three digits not joined to a letter, digit, `-` or `.`, each counting only when
 * NNN is the number of a change of the workspace (`numbers`, from `.sdd/` and `.sdd/_archive/`).
 */
export function numbersIn(text: string, numbers: ReadonlySet<string>): string[] {
  const found = new Set<string>();
  for (const m of text.matchAll(/CHG-(\d{3})(?!\d)/gi)) found.add(m[1]!);
  for (const m of text.matchAll(/(?<![A-Za-z0-9])C(\d{3})-[A-Z]+-/g)) found.add(m[1]!);
  for (const m of text.matchAll(/(?<![A-Za-z0-9.-])(\d{3})(?![A-Za-z0-9.-])/g)) found.add(m[1]!);
  return [...found].filter((n) => numbers.has(n));
}

/** The one change that `text` names by number; null when it names none, or two or more (§4 item 1). */
export function namedByNumber(text: string, numbers: ReadonlySet<string>): string | null {
  const named = numbersIn(text, numbers);
  return named.length === 1 ? named[0]! : null;
}
