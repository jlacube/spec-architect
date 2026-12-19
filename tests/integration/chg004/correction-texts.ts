// The correction path of C004-T-026 (C004-COMP-011; C004-REQ-301 to C004-REQ-309, C004-REQ-311): the pinned sentences, and the places
// that the text tests read in each package — "/architect:revise" and gate-protocol above its wiring section; "the correction path" is
// section 7 of gate-protocol, its numbered steps are the steps the conductor runs.
import { aboveWiring, conductorTexts, type Package } from "./conductor-texts.ts";

/** C004-REQ-301 (C004-TS-301): the path, for an order for an approved phase or at a gate. */
export const CORRECTION_PATH =
  "A change ordered for an approved phase or at a gate that meets the correction criteria of the glossary is handled by the correction path: one author, no critic and one gate for every affected phase.";
/** C004-REQ-302 (C004-TS-302): when a change ordered as a correction takes the full revision path. */
export const FULL_PATH =
  "A change ordered as a correction is handled by the full revision path when it adds an ID, removes an ID, adds or changes a behaviour, sets a value that P-01 did not give, or fails the correction check of `sdd gate show` after the author's work.";
/** C004-REQ-302 (C004-TS-333): the switch, and the critic after it. */
export const SWITCH =
  "A correction that fails the correction criteria is switched by `sdd change revise <NNN> <phase> --kind revision`, which ends the correction; the full revision path then dispatches `sdd-critic` for its re-review.";
/** C004-REQ-304 (C004-TS-307). */
export const EARLIEST = "A correction runs `sdd change revise <NNN> <phase> --kind correction` on the earliest phase of the change in which the old value stands.";
/** C004-REQ-305 (C004-TS-308). */
export const ONE_AUTHOR = "One author replaces the old value in every artifact of the change that states it";
export const RECORDS_KEPT = "Questions logs and critic reports keep the old value.";
export const CONDUCTOR_AUTHOR = "The conductor is that author when only ideation artifacts state the old value.";
/** C004-REQ-306 (C004-TS-309). */
export const NO_CRITIC = "The critic is not dispatched while a correction is open.";
/** C004-REQ-307 (C004-TS-310). */
export const REMAINING = "P-01 is shown every place of the change where the old value still stands, or told that none is left";
export const KEPT_LISTED = "questions logs and critic reports are listed as kept";
export const CHECK_FIRST = "The conductor runs `sdd check <NNN>` before it presents the gate of the correction.";
/** C004-REQ-308 (C004-TS-311). */
export const ONE_GATE =
  "The gate of a correction is one gate that shows the old value and the new value of the correction and, for every phase in revision or stale, the modified IDs that `sdd changes` lists since that phase's last approval.";
export const OPEN_GATE = "The phase whose gate was open when P-01 ordered the correction is shown at that same gate.";
/** C004-REQ-309 (C004-TS-312). */
export const APPROVE_ORDER =
  "After P-01 approves the gate of a correction, the conductor runs `sdd gate approve` for every phase in revision or stale, and for the phase whose gate was open when P-01 ordered the correction, in phase order, with P-01's answer as `--note`.";
export const NONE_BEFORE = "No phase is approved before P-01's answer.";
/** C004-REQ-311 (C004-TS-321). */
export const IMPACT =
  "The gate of a revision or a correction presents, for every phase it re-approves, the IDs added, modified and removed since that phase's last approval, each with its linked IDs, as `sdd changes` lists them.";

/** The two places of "/architect:revise and gate-protocol": the revise command and gate-protocol above its wiring section. */
export function places(pkg: Package): { revise: string; gate: string; both: string; path: string } {
  const t = conductorTexts(pkg);
  const gate = aboveWiring(t["gate-protocol"]);
  const at = gate.indexOf("## 7. Correction path");
  const next = at < 0 ? -1 : gate.slice(at + 1).search(/^## /m);
  const path = at < 0 ? "" : gate.slice(at, next < 0 ? gate.length : at + 1 + next);
  return { revise: t["cmd:revise"], gate, both: `${t["cmd:revise"]}\n${gate}`, path };
}

/** The numbered steps of a section (lines `1. …` with their continuation lines), as one text each. */
export function numberedSteps(section: string): string[] {
  const out: string[] = [];
  for (const l of section.split("\n")) {
    if (/^\d+\. /.test(l)) out.push(l);
    else if (out.length > 0 && /^ {2,}\S/.test(l)) out[out.length - 1] += `\n${l}`;
    else if (out.length > 0 && l.trim() !== "" && !/^ /.test(l)) out.push("");
  }
  return out.filter(Boolean);
}

/** Quotes and backquotes dropped, so that a cell of an Examples table compares with the text. */
export const plain = (s: string): string => s.replace(/[`"]/g, "");
