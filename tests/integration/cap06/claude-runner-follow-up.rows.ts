// The case rows and stub configurations of the runner test of C020-DOD-007 (claude-runner-follow-up.test.ts, C020-TC-042): a row without
// `followUp`, whose stub records are those of base commit B (tests/fixtures/chg020/stub-messages-at-base.json), and a row with it.

/** The stub of the row without the field: two model calls, an AskUserQuestion request in the first, a success result after the second. */
export const BASE_STUB = { usdPerCall: 0.01, selfEnd: { afterCall: 2, result: { subtype: "success" } }, ask: { atCall: 1 } };

/** The row without `followUp`. */
export const BASE_ROW = { id: "C020-TS-127", prompt: "/architect:gate 004" };

/**
 * The stub of the row with `followUp`: the first turn ends after call 1 with a success result; the second turn, after the follow-up
 * message, makes one more call and ends with a success result. An AskUserQuestion request in each turn.
 */
export const FOLLOW_UP_STUB = { usdPerCall: 0.01, selfEnd: { afterCall: 1, result: { subtype: "success" } }, ask: [{ atCall: 1 }, { atCall: 2 }] };
