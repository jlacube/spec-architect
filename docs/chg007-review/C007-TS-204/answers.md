CASE 1 | n/a | The lite plan has only one checkpoint row, so no row stands after the first.
CASE 2 | finding | third row | The third row builds only the calculation layer, which no command uses yet, and its demo prints an internal object instead of a result a user can see, call or run.
CASE 3 | pass | C001-M-02 is a vertical slice that prints a customer's orders, and C001-M-03 is a close milestone that shows the output of `npm run evidence`.
CASE 4 | finding | C001-M-02 | C001-M-02 builds only the store layer of three reports, and its demo repeats the order line that C001-M-01 already shows, so it gives no new result.
CASE 5 | pass | C001-M-02 is a vertical slice with a new customer result, and C001-M-03 is a release milestone that shows the published version as command output.
CASE 6 | pass | The second and third rows are each a vertical slice through store and command, and each prints a new result: the monthly total, then a customer's orders.
CASE 7 | n/a | The plan has a single milestone, so no milestone stands after the first.
CASE 8 | finding | C001-M-03 | Despite its "Vertical slice" title, C001-M-03 builds only a storage table and index that no command reads, and its demo shows a schema rather than a result for the user.
CASE 9 | finding | C001-M-03 | Despite its "Release" title, C001-M-03 publishes nothing and builds only a calculation layer, and its demo prints an internal object.
CASE 10 | pass | C001-M-02 runs the customer filter through store, calculation and command, and C001-M-03 prints the monthly total, each a new result for the user.
CASE 11 | pass | C001-M-02 states a demo exception, and C001-M-03 is a vertical slice that prints the new monthly total.
CASE 12 | pass | The second row is a vertical slice with a new customer result, and the third row is a release that shows the published version as command output.
