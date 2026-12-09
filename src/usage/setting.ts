// Usage reading setting (C004-IF-003 §1, C004-REQ-101, C004-REQ-102): the row `Read session usage` of the first
// `## Usage` section of the constitution. Every command that may read transcripts calls `usageReadingOn()` first;
// while it returns false nothing below runs and no transcript path is resolved (C004-CON-08).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const SETTING_ROW = "Read session usage";

/** The constitution text with HTML comments and fenced blocks blanked (line count kept). */
function visibleText(text: string): string {
  const blank = (s: string) => s.replace(/[^\n]/g, "");
  const noComments = text.replace(/<!--[\s\S]*?(?:-->|$)/g, blank);
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of noComments.split("\n")) {
    const m = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fence !== null) {
      if (m && m[1]![0] === fence[0] && m[1]!.length >= fence.length) fence = null;
      out.push("");
    } else if (m) {
      fence = m[1]!;
      out.push("");
    } else out.push(line);
  }
  return out.join("\n");
}

const cells = (row: string): string[] =>
  row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.replace(/`/g, "").trim());

/** The value of the `Read session usage` row of the first `## Usage` section, or null when there is none. */
export function usageSettingValue(constitution: string): string | null {
  const lines = visibleText(constitution.replace(/\r\n?/g, "\n")).split("\n");
  const start = lines.findIndex((l) => /^##\s+Usage/.test(l) && !/^###/.test(l));
  if (start < 0) return null;
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i]!;
    if (/^#{1,2}\s/.test(line)) break;
    if (!line.trim().startsWith("|")) continue;
    const c = cells(line);
    if (c[0] === SETTING_ROW) return c[1] ?? "";
  }
  return null;
}

/** True when the workspace's constitution sets usage reading to `yes`; false in every other case (C004-IF-003 §1). */
export function usageReadingOn(root: string): boolean {
  const file = join(root, ".sdd", "_constitution", "constitution.md");
  if (!existsSync(file)) return false;
  let text: string;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    return false;
  }
  return (usageSettingValue(text) ?? "").trim().toLowerCase() === "yes";
}
