// Naming rule of C004-IF-003 §4 (C004-ADR-003, `naming.ts` row), pure. `namedByNumber()` (item 1): a prompt's text and
// the change numbers of the workspace to the one change it names by number. `namedChange()` (items 1 to 4): a prompt's
// facts and the state of the changes at its time to the change it names. The rule lives nowhere else.
import type { ChangeState } from "./history.ts";
import type { PromptFact } from "./reader.ts";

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

/** When a phase command without a number takes a change that is active at the prompt's time (§4 item 2, table). */
const TAKES: Record<string, (s: ChangeState) => boolean> = {
  "/architect:ideate": (s) => !s.approved["00-ideation"],
  "/architect:specify": (s) => s.approved["00-ideation"] && !s.approved["10-spec"],
  "/architect:plan": (s) => s.approved["10-spec"] && !s.approved["20-plan"],
  "/architect:revise": () => true,
};

/** True when `namedChange()` asks for the state of the changes at the prompt's time: a phase command without a number. */
export const takesByState = (p: PromptFact): boolean => p.named === null && !p.several && p.command !== null && p.command in TAKES;

/**
 * The change that a prompt names (§4 items 1, 2 and 4), or null: the one it names by number; else, when it names no change
 * at all and is a phase command, the single change that the command takes at the prompt's time. `stateOf` gives the state
 * of a change at a time (`stateAt()`); it is called for phase commands without a number only. `/architect:new` is no
 * phase command, and the result never depends on a later prompt.
 */
export function namedChange(p: PromptFact, changes: Iterable<string>, stateOf: (nnn: string, t: number) => ChangeState): string | null {
  if (p.named !== null) return p.named;
  const takes = p.several || p.command === null ? undefined : TAKES[p.command];
  if (!takes) return null;
  const taken = [...changes].filter((nnn) => {
    const s = stateOf(nnn, p.time);
    return s.active && takes(s);
  });
  return taken.length === 1 ? taken[0]! : null;
}
