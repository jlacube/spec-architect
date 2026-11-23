// Archive-task marker (C005-IF-002): the task that runs `sdd archive` for its own change. Full form:
// frontmatter key `archive_task` with the YAML boolean `true` (C006-REQ-102). Lite form: the field
// `- **Archive task:** true` of a task section, its value read by C006-REQ-101. Any other value counts as no
// marker. Read by LINT-TASK-005 and the archive preconditions.

/** Frontmatter key of the full form. */
export const ARCHIVE_TASK_KEY = "archive_task";
/** Field name of the lite form. */
export const ARCHIVE_TASK_FIELD = "Archive task";

/** True when a task file's frontmatter carries the marker. */
export function fullMarked(frontmatter: Readonly<Record<string, unknown>> | null | undefined): boolean {
  return frontmatter?.[ARCHIVE_TASK_KEY] === true;
}

/**
 * True when the value of a lite task's `Archive task` field is the marker (C006-REQ-101): `true` in any letter
 * case, once the value is trimmed and its wrappers are removed from the outside in, with a trim after each
 * removal. A wrapper is the first and the last character of a value of two or more characters when both are
 * the same one of `*`, `_` and the backtick.
 */
export function liteMarked(value: string | null | undefined): boolean {
  if (typeof value !== "string") return false;
  let v = value.trim();
  while (v.length >= 2 && "*_`".includes(v[0]!) && v[0] === v[v.length - 1]) v = v.slice(1, -1).trim();
  return v.toLowerCase() === "true";
}
