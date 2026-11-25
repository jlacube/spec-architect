CASE 1 | finding | C001-M-03 | The demo shows only the published version 0.3.0, but it names C001-DOD-003, which is about `npm run evidence` finding 8 DoD items, and the demo neither shows nor proves that.
CASE 2 | pass | Each demo shows a new result; the archive demo of the archive milestone proves the defined global item DOD-G-06, and the earlier demos show the scenarios they name.
CASE 3 | pass | Each demo shows a new result and names only defined IDs it shows or proves; the release demo shows the published 0.3.0 that proves C001-DOD-002.
CASE 4 | finding | C001-M-03 | Its demo repeats the customer listing of C001-M-02 in other words, and it does not show C001-TS-103, the monthly total it names.
CASE 5 | finding | C001-M-03 | Its demo names DOD-G-99, which is not defined because the constitution ends at DOD-G-06.
CASE 6 | pass | The test report of C001-M-03 names cases that exist only with C001-T-005 and C001-T-006 and covers C001-TS-103; the other demos show their scenarios.
CASE 7 | finding | C001-M-02 | This is not a release or close milestone, yet its Scenarios hold only C001-DOD-001 and no scenario of the change.
CASE 8 | finding | C001-M-02 | Its demo prints the orders of a customer but names C001-TS-103, the monthly total, which it does not show.
CASE 9 | finding | C001-M-02 | Its demo names only DOD-G-02 (all checks pass on the published commit), which it does not prove, and it names no scenario of the change.
CASE 10 | pass | Each demo shows a new CLI result and names the defined scenario that it shows.
CASE 11 | finding | C001-M-03 | `orders --version` printing the unchanged 0.2.0 is a token demo, and it does not prove C001-DOD-002, which is about publishing 0.3.0.
CASE 12 | pass | The release demo shows 0.3.0 published with all checks passing, which proves both C001-DOD-002 and DOD-G-02; the earlier demos show their scenarios.
CASE 13 | pass | The close demo `npm run evidence` printing 8 of 8 DoD items proven proves C001-DOD-003; the earlier demos show their scenarios.
CASE 14 | finding | C001-M-02 | `orders --version` printing the earlier 0.2.0 is a token demo that the covered tasks do not change, and it does not show C001-TS-102.
CASE 15 | finding | C001-M-02 | Its demo names C001-DOD-002 (0.3.0 published on npm), which the customer listing neither shows nor proves.
CASE 16 | finding | second row | Its demo prints only the `orders --help` text, which the covered tasks do not change and which the first row already shows, so it is a token demo that does not show C001-TS-102.
CASE 17 | pass | The release demo runs the published 0.3.0 and shows its version line and the order 17 line, a new result that shows C001-TS-101 and proves C001-DOD-002.
CASE 18 | pass | The single demo shows the order 17 line, which is the scenario C001-TS-101 that it names.
CASE 19 | finding | C001-M-03 | Its demo repeats the customer listing of C001-M-02 and does not show C001-TS-103, which it names.
CASE 20 | pass | The close demo `npm run measure` showing 3 of 3 NFRs within threshold proves the defined global item DOD-G-05; the earlier demos show their scenarios.
CASE 21 | pass | Each demo shows a new result; the C001-M-02 demo shows both C001-TS-102 and C001-DOD-001, which it names.
CASE 22 | finding | second row | This row is not a release or close row, yet its Scenarios hold only C001-DOD-001 and no scenario of the change.
CASE 23 | finding | C001-M-02 | `npm test` with all tests passing is a token demo that would give the same result without the covered tasks, and it does not show C001-TS-102.
CASE 24 | pass | The release demo shows the published 0.3.0 version line, which its covered tasks change, together with the order 17 line of C001-TS-101, so it is a new, defined result.
CASE 25 | pass | Each demo is a request with a new shown response that shows the defined scenario it names.
