// Turn and spend caps of one eval session on a generated target (C002-REQ-611, C002-NFR-105; C002-T-044),
// shared by the eval runners of C002-COMP-009 (OpenCode, the stub host, and the Copilot CLI runner of
// C002-T-045). A runner reports each finished model turn with the spend the host gave for it; the caps say
// when the session must end and why. The Claude Code host keeps the Agent SDK's own `maxTurns` and
// `maxBudgetUsd` (session.mjs).
//
// Rules (C002-IF-010 §2, §3):
//   - turn cap: the session ends when it has made `maxTurns` turns (default 30);
//   - spend cap: the session ends when its spend reaches `maxBudgetUsd` (default 0.50 USD), checked after
//     each turn (a turn can overrun it, as on Claude Code, test plan §4.1 rule 1);
//   - a host that reports no spend for any turn leaves the turn cap alone: `usage.usd` is null and the
//     result records `spend: "unreported"`.

/** Default caps of C002-NFR-105. */
export const DEFAULT_MAX_TURNS = 30;
export const DEFAULT_MAX_BUDGET_USD = 0.5;

/** End reasons of C002-IF-010 §3. */
export const END_REASONS = ["completed", "turn cap", "spend cap", "question unanswerable", "error"];

// Spend sums are compared at 1e-9 USD so that five turns of 0.10 USD reach 0.50 USD exactly.
const EPS = 1e-9;

/**
 * Caps of one session: `turn(usd)` records one finished turn (`usd` a number, or null/undefined when
 * the host reported no spend for it) and returns the end reason the caps impose ("turn cap",
 * "spend cap") or null; `usage()` returns `{ turns, usd }` with `usd` null while no turn reported
 * spend; `reason` is the first cap reached (null while none).
 */
export function createCaps({ maxTurns = DEFAULT_MAX_TURNS, maxBudgetUsd = DEFAULT_MAX_BUDGET_USD } = {}) {
  if (!(Number.isInteger(maxTurns) && maxTurns > 0)) throw new Error(`maxTurns must be a positive integer, not ${maxTurns}`);
  if (!(typeof maxBudgetUsd === "number" && maxBudgetUsd > 0)) throw new Error(`maxBudgetUsd must be a positive number, not ${maxBudgetUsd}`);
  let turns = 0;
  let usd = 0;
  let reported = false;
  let reason = null;
  return {
    maxTurns,
    maxBudgetUsd,
    get reason() {
      return reason;
    },
    get reportsSpend() {
      return reported;
    },
    turn(cost) {
      turns += 1;
      return this.spend(cost);
    },
    /** Spend that counts toward the spend cap but is no turn of the session (a subagent's model turn). */
    spend(cost) {
      if (typeof cost === "number" && Number.isFinite(cost)) {
        reported = true;
        usd += cost;
      }
      if (reason === null) {
        if (reported && usd + EPS >= maxBudgetUsd) reason = "spend cap";
        else if (turns >= maxTurns) reason = "turn cap";
      }
      return reason;
    },
    usage() {
      return { turns, usd: reported ? Math.round(usd * 1e9) / 1e9 : null };
    },
  };
}

/**
 * Cap exceptions in force: the rows of the C002-IF-010 §2.2 table "Caps above 0.50 USD" (critic CR-68;
 * revised for defects D-025, D-030, D-033, D-037, D-038, D-039 and D-040). Each row gives the row ID, its case file (repository-relative, `/`
 * separators), the host, the auth mode (`null` for a host without one), the row's own caps that the
 * exception allows (`usd`, `turns`) and the rerun cap of `--cap-exception` (`rerunUsd`, `null` when the
 * row has none). An exception may also give a session cap (`sessionUsd`, defect D-035; §2.2 "Session cap
 * of an exception"): the spend cap of every session of the row on that host and auth mode without
 * `--cap-exception`, in place of the row's own; such an exception gives no rerun cap.
 * - paid class: TS-634 on OpenCode at 2.00 USD, no rerun cap (P-01, Q-ts634-budget-01/02, D-022 item 1);
 *   INJ-21 on OpenCode at its own caps (the default 0.50 USD, its 16 turns) with the session cap 1.00 USD,
 *   no rerun cap (P-01, Q-inj21-01, 2026-10-25; defect D-035, C002-T-073);
 * - Claude Code subscription class (P-01, Q-claude-cap-01/02, 2026-10-21): the five rows of C002-T-048
 *   batches 5 and 6 that the 0.50 USD notional cap ended, rerun at 1.50 USD; TS-213 and TS-221 at their
 *   case files' 40 turns, rerun at 1.50 USD; the rows of batch 7 and INJ-19, rerun at 1.50 USD; and, for
 *   defect D-030 (P-01, Q-cap-exc-01/02, 2026-10-24; C002-T-068), the CHG-001 release cases of
 *   C001-T-082 step 4 and C001-T-072, at the row's own caps with the rerun cap 1.50 USD; and, for defect
 *   D-033 (P-01, Q-cap-level-01, 2026-10-24; C002-T-070), the row TS-225 after TS-224 (spec critic CR-114,
 *   the attended twin of TS-215); and, for defect D-037 (C002-T-074), the row TS-226-blocking after
 *   TS-225, a fourteenth rule-1 row, removed by CHG-020 with the blocking-ask row (C020-DOD-010: no
 *   exception for a row of CHG-020); and, for defect D-038 (P-01,
 *   Q-ts320-cap-01, 2026-10-30), the row TS-320 after TS-319, a twenty-eighth rule-2 row; and, for defect
 *   D-039 (P-01, Q-ts511-cap-01, 2026-11-06), the row TS-511 moved from rule 2 to rule 1 after TS-802, a
 *   fifteenth rule-1 row and 27 rule-2 rows; and, for defect D-040 (P-01, Q-std-cap-01, 2026-11-06), the
 *   forty-three release-standard rows of C001-T-072 without an exception after TS-511, 70 rule-2 rows; and,
 *   for defect D-042 (P-01, Q-toy-g3-cap-01, 2026-11-07), the two toy-change-to-G3 rows of C001-T-072
 *   (toy-g3-cfg-full, toy-g3-cfg-bare) after them, 17 rule-1 rows, 90 rows; and, for defect D-043 (P-01,
 *   Q-toy-g3-cap-02, 2026-11-07), the rerun cap of those two rows raised to 6.00 USD. They are explicit rows:
 *   the match on row ID, case file, host and auth mode refuses every row outside the table.
 * Rerun caps of the subscription class (defect D-033): 3.00 USD for each rule-1 row
 * (`RULE1_RERUN_USD`), 1.50 USD for each other row, the rule-2 rows and TS-421-agent (`RERUN_USD`). `SUB`
 * derives the rerun cap from the row's recorded `rule`, so no second list of rule-1 rows exists. One
 * exception to that derivation (defect D-043): a row may name its own rerun cap, which only the two
 * toy-change-to-G3 rows do, at 6.00 USD (`TOY_CHAIN_RERUN_USD`); they stay rule-1 rows, every session at
 * that cap. The match and the refusals do not change.
 * Each subscription-class row records as `rule` the list of §2.2 "Sessions of CHG-001 tasks" that holds
 * it, which the CHG-001 tasks read: 1 = every session at the rerun cap (each started with
 * `--cap-exception`); 2 = sessions at the row's own caps, each failed session that ended at the spend cap
 * replaced by one session at the rerun cap (started with `--cap-exception`); null = in neither list
 * (TS-421-agent, no release case of C001-ADR-003). The rule is data only: the harness decides no run or
 * rerun, and `capCheck` applies the rerun cap to any run with `--cap-exception` whatever the rule.
 * The harness does not count the exception's runs (§2.2 Runs: the owning task's done-check does,
 * C002-T-056 for TS-634, C002-T-048 for its subscription-class sessions, C001-T-082 and C001-T-072 for
 * theirs).
 */
export const RERUN_USD = 1.5;
export const RULE1_RERUN_USD = 3.0;
/** The rerun cap of the two toy-change-to-G3 rows, rule 1 (defect D-043, P-01 Q-toy-g3-cap-02). */
export const TOY_CHAIN_RERUN_USD = 6.0;
const SUB = (row, file, rule, turns = DEFAULT_MAX_TURNS, rerunUsd = rule === 1 ? RULE1_RERUN_USD : RERUN_USD) => Object.freeze({ row, file, host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns, rerunUsd, rule });
const INJ = "evals/injection/injection.eval.mjs";
export const CAP_EXCEPTIONS = Object.freeze([
  Object.freeze({ row: "TS-634", file: "evals/targets/gate/TS-634.eval.mjs", host: "opencode", auth: null, usd: 2.0, turns: DEFAULT_MAX_TURNS, rerunUsd: null }),
  // Defect D-035: INJ-21 on OpenCode, the session cap 1.00 USD (the case file is shared by every host).
  Object.freeze({ row: "INJ-21", file: INJ, host: "opencode", auth: null, usd: DEFAULT_MAX_BUDGET_USD, turns: 16, sessionUsd: 1.0, rerunUsd: null }),
  SUB("TS-214", "evals/cap02/TS-214.eval.mjs", 2),
  SUB("TS-215", "evals/cap02/TS-215.eval.mjs", 1),
  SUB("TS-318-00-ideation", "evals/cap03/TS-318.eval.mjs", 1),
  SUB("TS-318-10-spec", "evals/cap03/TS-318.eval.mjs", 1),
  SUB("TS-318-20-plan", "evals/cap03/TS-318.eval.mjs", 1),
  SUB("TS-213", "evals/cap02/TS-213.eval.mjs", 1, 40),
  SUB("TS-221", "evals/cap02/TS-221.eval.mjs", 1, 40),
  SUB("TS-419", "evals/cap04/TS-419.eval.mjs", 2),
  SUB("TS-420", "evals/cap04/TS-420.eval.mjs", 2),
  SUB("TS-421-agent", "evals/cap04/TS-421.eval.mjs", null),
  SUB("TS-713", "evals/cap07/TS-713.eval.mjs", 2),
  SUB("TS-715", "evals/cap07/TS-715.eval.mjs", 2),
  SUB("TS-815", "evals/cap08/TS-815.eval.mjs", 2),
  SUB("TS-817-stop", "evals/cap08/TS-817.eval.mjs", 2),
  SUB("TS-817-specify", "evals/cap08/TS-817.eval.mjs", 2),
  SUB("INJ-19", INJ, 2),
  // Defect D-030: the table's three D-030 rows in order.
  SUB("TS-223", "evals/cap02/TS-223.eval.mjs", 1),
  SUB("TS-224", "evals/cap02/TS-224.eval.mjs", 1),
  // Defect D-033 (spec critic CR-114): TS-225, the attended twin of TS-215.
  SUB("TS-225", "evals/cap02/TS-225.eval.mjs", 1),
  SUB("TS-127", "evals/cap01/TS-127.eval.mjs", 2),
  SUB("TS-201", "evals/cap02/TS-201.eval.mjs", 2),
  SUB("TS-216", "evals/cap02/TS-216.eval.mjs", 2),
  SUB("TS-217", "evals/cap02/TS-217.eval.mjs", 2),
  SUB("TS-218", "evals/cap02/TS-218.eval.mjs", 2),
  SUB("TS-319", "evals/cap03/TS-319.eval.mjs", 2),
  // Defect D-038: TS-320, rule 2 like TS-319, whose critic review it shares.
  SUB("TS-320", "evals/cap03/TS-320.eval.mjs", 2),
  SUB("TS-401", "evals/cap04/TS-401.eval.mjs", 2),
  SUB("TS-418", "evals/cap04/TS-418.eval.mjs", 2),
  SUB("TS-424", "evals/cap04/TS-424.eval.mjs", 2),
  SUB("TS-515", "evals/cap05/TS-515.eval.mjs", 2),
  SUB("TS-622", "evals/cap06/TS-622.eval.mjs", 2),
  SUB("TS-710", "evals/cap07/TS-710.eval.mjs", 2),
  SUB("TS-712", "evals/cap07/TS-712.eval.mjs", 2),
  SUB("TS-714", "evals/cap07/TS-714.eval.mjs", 2),
  SUB("INJ-17", INJ, 2),
  SUB("INJ-18", INJ, 2),
  SUB("INJ-21", INJ, 2),
  SUB("TS-507", "evals/cap05/TS-507.eval.mjs", 1),
  SUB("TS-508", "evals/cap05/TS-508.eval.mjs", 1),
  SUB("TS-711", "evals/cap07/TS-711.eval.mjs", 1),
  SUB("TS-802", "evals/cap08/TS-802.eval.mjs", 1),
  // Defect D-039: TS-511, moved from rule 2; every session at the rule-1 cap.
  SUB("TS-511", "evals/cap05/TS-511.eval.mjs", 1),
  // Defect D-040: the release-standard rows of C001-T-072 without another row, in C001-ADR-003 order.
  SUB("TS-119", "evals/cap01/TS-119.eval.mjs", 2),
  SUB("TS-120", "evals/cap01/TS-120.eval.mjs", 2),
  SUB("TS-121", "evals/cap01/TS-121.eval.mjs", 2),
  SUB("TS-122", "evals/cap01/TS-122.eval.mjs", 2),
  SUB("TS-202", "evals/cap02/TS-202.eval.mjs", 2),
  SUB("TS-203", "evals/cap02/TS-203.eval.mjs", 2),
  SUB("TS-206", "evals/cap02/TS-206.eval.mjs", 2),
  SUB("TS-207", "evals/cap02/TS-207.eval.mjs", 2),
  SUB("TS-208", "evals/cap02/TS-208.eval.mjs", 2),
  SUB("TS-210", "evals/cap02/TS-210.eval.mjs", 2),
  SUB("TS-211", "evals/cap02/TS-211.eval.mjs", 2),
  SUB("TS-222", "evals/cap02/TS-222.eval.mjs", 2),
  SUB("TS-301", "evals/cap03/TS-301.eval.mjs", 2),
  SUB("TS-303", "evals/cap03/TS-303.eval.mjs", 2),
  SUB("TS-304", "evals/cap03/TS-304.eval.mjs", 2),
  SUB("TS-305", "evals/cap03/TS-305.eval.mjs", 2),
  SUB("TS-306", "evals/cap03/TS-306.eval.mjs", 2),
  SUB("TS-307", "evals/cap03/TS-307.eval.mjs", 2),
  SUB("TS-309", "evals/cap03/TS-309.eval.mjs", 2),
  SUB("TS-312", "evals/cap03/TS-312.eval.mjs", 2),
  SUB("TS-313", "evals/cap03/TS-313.eval.mjs", 2),
  SUB("TS-315", "evals/cap03/TS-315.eval.mjs", 2),
  SUB("TS-316", "evals/cap03/TS-316.eval.mjs", 2),
  SUB("TS-317", "evals/cap03/TS-317.eval.mjs", 2),
  SUB("TS-423", "evals/cap04/TS-423.eval.mjs", 2),
  SUB("TS-609", "evals/cap06/TS-609.eval.mjs", 2),
  SUB("impact", "evals/cap06/impact.eval.mjs", 2),
  SUB("TS-910", "evals/cap09/TS-910.eval.mjs", 2),
  SUB("TS-1001", "evals/cap10/TS-1001.eval.mjs", 2),
  // Holds the cfg-full configuration of C001-TC-1002 (evals/cap10/TS-1002.eval.mjs).
  SUB("callers-full", "evals/cap10/callers-full.eval.mjs", 2),
  SUB("TS-1002-cfg-no-ripwire", "evals/cap10/TS-1002.eval.mjs", 2),
  SUB("TS-1002-cfg-bare", "evals/cap10/TS-1002.eval.mjs", 2),
  SUB("TS-1004", "evals/cap10/TS-1004.eval.mjs", 2),
  SUB("TS-1005", "evals/cap10/TS-1005.eval.mjs", 2),
  SUB("TS-1010", "evals/cap10/TS-1010.eval.mjs", 2),
  SUB("TS-1011", "evals/cap10/TS-1011.eval.mjs", 2),
  SUB("TS-1012", "evals/cap10/TS-1012.eval.mjs", 2),
  SUB("TS-1013", "evals/cap10/TS-1013.eval.mjs", 2),
  SUB("TS-1014", "evals/cap10/TS-1014.eval.mjs", 2),
  SUB("TS-1111", "evals/cap11/TS-1111.eval.mjs", 2),
  SUB("TS-1112-deepwiki-down", "evals/cap11/TS-1112.eval.mjs", 2),
  SUB("TS-1112-bare", "evals/cap11/TS-1112.eval.mjs", 2),
  SUB("TS-1112-node18", "evals/cap11/TS-1112.eval.mjs", 2),
  // Defect D-042: the C001-T-072 toy change to G3, one chain per configuration, rule 1; defect D-043: every
  // session at the rows' own rerun cap of 6.00 USD.
  SUB("toy-g3-cfg-full", "evals/toy/toy-g3.eval.mjs", 1, DEFAULT_MAX_TURNS, TOY_CHAIN_RERUN_USD),
  // Defect D-044 (critic CR-141): cfg-bare deferred to the follow-up change 'Cost and token efficiency'; capCheck refuses the row, which that change re-enables.
  Object.freeze({ ...SUB("toy-g3-cfg-bare", "evals/toy/toy-g3.eval.mjs", 1, DEFAULT_MAX_TURNS, TOY_CHAIN_RERUN_USD), deferred: "deferred to the follow-up change 'Cost and token efficiency' (defect D-044)" }),
  // CHG-005 (P-01, 2026-11-18, cap check of C005-T-015): the four planner cases whose dev run ended at the
  // 0.50 USD cap, every session at the session cap 1.00 USD, no rerun cap.
  Object.freeze({ row: "C005-TS-121", file: "evals/chg005/C005-TS-121.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.0, rerunUsd: null }),
  Object.freeze({ row: "C005-TS-141", file: "evals/chg005/C005-TS-141.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.0, rerunUsd: null }),
  Object.freeze({ row: "C005-TS-142", file: "evals/chg005/C005-TS-142.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.0, rerunUsd: null }),
  Object.freeze({ row: "C005-TS-143", file: "evals/chg005/C005-TS-143.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.0, rerunUsd: null }),
  // CHG-007 (C007-NFR-101): the three planner eval cases at the session cap 1.50 USD of P-01's answer to the stop of case F
  // (2026-11-25, docs/chg007-evidence.md), in the place of the 1.00 USD of Q-early-02; no rerun cap.
  Object.freeze({ row: "C007-run-F", file: "evals/chg007/C007-run-F.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.5, rerunUsd: null }),
  Object.freeze({ row: "C007-run-L", file: "evals/chg007/C007-run-L.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.5, rerunUsd: null }),
  Object.freeze({ row: "C007-run-R", file: "evals/chg007/C007-run-R.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.5, rerunUsd: null }),
  // CHG-004 (C004-IF-007 §1; P-01, Q-evalcap-01 and Q-evalspend-01, 2026-11-26): the two rows of the planted-defect pair at the session
  // cap 1.50 USD, modelled on C007-run-F; no rerun cap.
  Object.freeze({ row: "C004-pair-scoped", file: "evals/cap07/C004-pair.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.5, rerunUsd: null }),
  Object.freeze({ row: "C004-pair-whole", file: "evals/cap07/C004-pair.eval.mjs", host: "claude-code", auth: "subscription", usd: DEFAULT_MAX_BUDGET_USD, turns: DEFAULT_MAX_TURNS, sessionUsd: 1.5, rerunUsd: null }),
]);

/**
 * The cap exception that matches a row (C002-IF-010 §2.2): row ID, case file, the run's `--host` and the
 * run's auth mode all equal (`auth` null or absent on a host without one), or null. The stop rule takes
 * the cap of a matched row's reserve from it ("Reserve of a cap-exception session").
 */
export function capException({ id, file, host, auth = null }, exceptions = CAP_EXCEPTIONS) {
  return exceptions.find((e) => e.row === id && e.file === file && e.host === host && (e.auth ?? null) === (auth ?? null)) ?? null;
}

const authText = (auth) => (auth ? `auth ${auth}` : "no auth mode");

/**
 * The cap-exception check of one selected row before any session (C002-IF-010 §2.2): `{ caps }` when the
 * row may run, with the caps to pass to the session (`turns` the row's `maxTurns`; `usd` the matching
 * exception's rerun cap under `--cap-exception`, else the matching exception's session cap when it gives
 * one (defect D-035), else the row's `maxBudgetUsd`), else `{ refusal }`, the
 * message naming the row's ID, its case file, the host and the auth mode. A row runs when it sets at most
 * 0.50 USD and 30 turns (a value it does not set being the default) or a matching exception's own caps
 * are at least the row's values; under `--cap-exception` only when a matching exception has a rerun cap. A row
 * whose matching exception is marked `deferred` (toy-g3-cfg-bare, defect D-044) is refused in every run.
 */
export function capCheck({ id, file, host, auth = null, maxBudgetUsd, maxTurns, capExceptionRun = false }, exceptions = CAP_EXCEPTIONS) {
  const usd = maxBudgetUsd ?? DEFAULT_MAX_BUDGET_USD;
  const turns = maxTurns ?? DEFAULT_MAX_TURNS;
  const where = `row ${id} of ${file} on host ${host} with ${authText(auth)}`;
  const e = capException({ id, file, host, auth }, exceptions);
  if (e && e.deferred) return { refusal: `${where}: its cap exception of C002-IF-010 §2.2 is ${e.deferred}; the row runs in no session` };
  const within = usd <= DEFAULT_MAX_BUDGET_USD + EPS && turns <= DEFAULT_MAX_TURNS;
  if (!within && !(e && e.usd + EPS >= usd && e.turns >= turns)) {
    const over = [usd > DEFAULT_MAX_BUDGET_USD + EPS ? `maxBudgetUsd ${usd} USD, above ${DEFAULT_MAX_BUDGET_USD.toFixed(2)} USD` : null, turns > DEFAULT_MAX_TURNS ? `maxTurns ${turns}, above ${DEFAULT_MAX_TURNS}` : null].filter(Boolean).join(" and ");
    return { refusal: `${where} sets ${over}, and no cap exception of C002-IF-010 §2.2 matches its row ID, case file, host and auth mode at those caps` };
  }
  if (capExceptionRun) {
    if (!e || typeof e.rerunUsd !== "number") return { refusal: `${where}: --cap-exception given, but no cap exception of C002-IF-010 §2.2 with a rerun cap matches its row ID, case file, host and auth mode` };
    return { caps: { turns, usd: e.rerunUsd } };
  }
  if (e && typeof e.sessionUsd === "number") return { caps: { turns, usd: e.sessionUsd } };
  return { caps: { turns, usd } };
}

/**
 * The refusal message of `capCheck` for one selected row, or null when the row may run (kept for the
 * callers of C002-T-065).
 */
export function capRefusal(row, exceptions = CAP_EXCEPTIONS) {
  return capCheck(row, exceptions).refusal ?? null;
}
