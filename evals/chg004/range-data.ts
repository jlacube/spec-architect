// The parts of the CLI test fixtures of CHG-004 that the range cases reuse (loaded by evals/harness/ts-module.mjs): the estimator
// fixture of C004-TS-128, the spec and plan files of the approved fixture, the sample-transcript writer, the constitution with its
// "## Usage" table, and the transcript folder rule of C004-IF-003 §2.
export { PLAN, SPEC } from "../../tests/integration/chg004/change-fixture.ts";
export { closing, TS128 } from "../../tests/integration/chg004/estimate-fixture.ts";
export { session, setupEntry } from "../../tests/integration/chg004/fixtures.ts";
export { constitution, USAGE_TABLE } from "../../tests/integration/chg004/fixture.ts";
export { transcriptFolder } from "../../src/io/paths.ts";
