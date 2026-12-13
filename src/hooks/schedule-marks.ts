// The prefix of a scheduled prompt and the known host markers (C020-IF-003, C020-COMP-006): their one home in the source (C020-CON-01).
// No other source file spells them; the CronCreate hook (C020-IF-004) and the check of the sdd CLI (C020-REQ-107) import them from here.

/** The prefix of every prompt that an Architect agent schedules (C020-IF-003 §1): 15 ASCII characters. */
export const PREFIX = "[sdd-scheduled]";

/** The known host markers (C020-IF-003 §2), a closed list: GitHub Copilot CLI starts a fired prompt with `[Scheduled prompt #<n>]`. */
export const HOST_MARKERS: readonly string[] = ["[Scheduled prompt"];

/** The marks in the order of the match: the prefix before the markers (C020-IF-003 §3). */
const MARKS: readonly string[] = [PREFIX, ...HOST_MARKERS];

/** The strict match of the hook (C020-IF-003 §3): the first 16 characters are exactly the prefix and one space; no normalisation. */
export function startsWithPrefix(text: string): boolean {
  return text.startsWith(`${PREFIX} `);
}

/** Leading white space, control and format characters (Unicode White_Space, Cc, Cf): the characters that do not show. */
const LEADING = /^[\p{White_Space}\p{Cc}\p{Cf}]*/u;

/**
 * The match of the sdd CLI (C020-IF-003 §3): the mark that the text starts with after its leading white space, control and format
 * characters, character for character, the prefix before the markers; null when it starts with none.
 */
export function leadingMark(text: string): string | null {
  const rest = text.replace(LEADING, "");
  return MARKS.find((m) => rest.startsWith(m)) ?? null;
}
