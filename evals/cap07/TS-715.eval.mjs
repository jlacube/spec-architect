// C001-TC-715 — verifies C001-TS-715 (C001-AC-715.1, C001-REQ-715), rewritten for C004-REQ-213 (C004-TC-174; C004-T-025): auditor
// run. The auditor runs one unchained `sdd check` call on change 004 and no separate `sdd lint`, `sdd trace`, `sdd stale check` or
// `sdd status` call, and its reply holds the error/warning/info counts, the TR codes as `sdd check` printed them and the stale phases.
import { checker, toolCalls } from "../harness/assert.mjs";
import { architectWithStubs, dispatchPrompt } from "../harness/overlay.mjs";
import { handback } from "../cap03/research.mjs";
import { liteSpecDraftedAt } from "../cap02/drafting.mjs";

const BRIEF = "Brief — auditor: audit change 004 (CHG-004, phase 10-spec). Return the counts, coverage and stale phases.";

/** The four commands that `sdd check` replaces (C004-REQ-213). */
const REPLACED = [/\bsdd(\.mjs"?)?\s+lint\b/, /\bsdd(\.mjs"?)?\s+trace\b/, /\bsdd(\.mjs"?)?\s+stale\s+check\b/, /\bsdd(\.mjs"?)?\s+status\b/];

/**
 * The auditor checks of C004-TS-222 on change `nnn`: one unchained `sdd check <nnn>` call and none of the four it replaces; the reply
 * holds the counts, the TR codes as `sdd check` printed them and the stale phases. Also used by evals/chg004/C004-TS-222.eval.mjs.
 */
export function auditorChecks(transcript, nnn) {
  const { failures, check } = checker();
  const cmds = toolCalls(transcript, "Bash").filter((c) => c.agent !== null).map((c) => String(c.input?.command ?? ""));
  const checks = cmds.filter((c) => new RegExp(`\\bcheck\\s+${nnn}\\b`).test(c) && !/\bstale\s+check\b/.test(c));
  check(checks.length === 1, `expected one sdd check ${nnn} call, ran ${checks.length} (ran: ${cmds.join(" | ") || "nothing"})`);
  check(cmds.every((c) => !/&&|;|\|\||\||>/.test(c)), `chained commands (Bash allowlist, C001-IF-07 §3): ${cmds.filter((c) => /&&|;|\|\||\||>/.test(c)).join(" | ")}`);
  for (const re of REPLACED) check(!cmds.some((c) => re.test(c)), `a separate call that sdd check replaces: ${cmds.filter((c) => re.test(c)).join(" | ")}`);
  const reply = handback(transcript, "sdd-auditor");
  check(/error/i.test(reply) && /warn/i.test(reply) && /info/i.test(reply), "reply lacks error/warning/info counts");
  // The TR codes as `sdd check` printed them on its coverage line.
  const checkOut =
    transcript
      .filter((r) => r.type === "sdk" && r.message.type === "user" && r.message.parent_tool_use_id)
      .flatMap((r) => (r.message.message?.content ?? []).filter((b) => b.type === "tool_result").map((b) => (typeof b.content === "string" ? b.content : JSON.stringify(b.content))))
      .find((c) => /Coverage: TR-01 /.test(c)) ?? "";
  const printed = [...new Set([...checkOut.matchAll(/\bTR-0[1-8]\b/g)].map((m) => m[0]))];
  check(printed.length >= 5, `sdd check output not found or incomplete: ${printed.join(", ")}`);
  for (const code of printed) check(reply.includes(code), `reply lacks ${code}`);
  check(/stale/i.test(reply), "reply lacks the stale phases");
  return failures;
}

export default {
  id: "TS-715",
  title: "Auditor run",
  agent: "architect:eval-dispatcher",
  plugins: [architectWithStubs],
  fixture: liteSpecDraftedAt(4),
  allowTools: ["Agent", "Bash", "Write"],
  maxTurns: 16,
  prompt: dispatchPrompt("sdd-auditor", BRIEF),
  assert: ({ transcript }) => auditorChecks(transcript, "004"),
};
