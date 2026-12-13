// The CronCreate hook core (C020-IF-004, C020-COMP-007): `decideSchedule()` decides a PreToolUse input by the steps of "Decision". It
// reads `tool_name`, `tool_input.prompt` and `agent_type` only, reads no file and starts no program. The prefix comes from
// src/hooks/schedule-marks.ts (C020-CON-01).
import { isArchitectAgent, type HookInput } from "./input.ts";
import { PREFIX, startsWithPrefix } from "./schedule-marks.ts";

export const RULE_SCHEDULE = "GUARD-SCHEDULE-001";

export type ScheduleDecision = { allow: true } | { allow: false; message: string };

/** What passes, the text after "Allowed:" (C020-IF-004, "Message"). */
const ALLOWED = `prompts that start with "${PREFIX} "`;

/**
 * The deny line of C020-IF-004, "Message": the prompt cut after 200 characters with `…` added, as a JSON string, as the bash guard
 * shows a command (src/hooks/guard-bash.ts › deny()).
 */
export function scheduleDeny(tool: string, prompt: string, reason: string): ScheduleDecision {
  const shown = prompt.length > 200 ? prompt.slice(0, 200) + "…" : prompt;
  return { allow: false, message: `${RULE_SCHEDULE}: ${tool} on ${JSON.stringify(shown)} denied — ${reason}. Allowed: ${ALLOWED}.` };
}

/** Steps 1 to 6 of C020-IF-004, "Decision"; the first step that applies decides. */
export function decideSchedule(input: HookInput | null): ScheduleDecision {
  if (input === null) return scheduleDeny("tool call", "(unknown prompt)", "the hook input is not a JSON object");
  if (!isArchitectAgent(input)) return { allow: true };
  if (input.tool_name !== "CronCreate") return { allow: true };
  const prompt = input.tool_input?.["prompt"];
  if (typeof prompt !== "string") return scheduleDeny("CronCreate", "(no prompt)", "the tool input has no prompt");
  if (!startsWithPrefix(prompt)) return scheduleDeny("CronCreate", prompt, `the prompt does not start with ${PREFIX} and a space; start every prompt that you schedule with them`);
  return { allow: true };
}
