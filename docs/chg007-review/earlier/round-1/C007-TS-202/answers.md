CASE 1 | pass | The first milestone states a demo exception with the reason foundation, which P8 accepts in place of an end-to-end path.
CASE 2 | finding | C001-M-01 | The first milestone builds all six reports, although its first result needs only C001-T-001, which runs on its own, so it covers far more work than that result needs.
CASE 3 | pass | The first milestone runs from the command `orders report` to printed lines, with a fixed list of two orders as a stand-in for the order store, which is the thinnest end-to-end path.
CASE 4 | finding | first row | The first and only checkpoint row covers all six independent reports, although the first printed report needs only C001-T-001, so it covers far more work than its first result needs.
CASE 5 | pass | The first milestone reads one stored order and prints it through `orders report --order 17`, the thinnest path from entry point to a visible result.
CASE 6 | finding | C001-M-01 | The first milestone builds only the data layer (tables, with no command yet), and its demo lists tables instead of showing a result of the change.
CASE 7 | finding | C001-M-01 | The first milestone only writes design documents and its demo opens a document, whatever its goal claims.
CASE 8 | finding | 10-strategy.md | The full plan has no milestone at all.
CASE 9 | finding | first row | The first row builds one layer, the parser of every report, and demos it with a tool instead of an end-to-end path to a user-visible result.
CASE 10 | pass | The first row reads one stored order and prints it through `orders report --order 17`, the thinnest end-to-end path of the change.
