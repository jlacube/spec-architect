CASE 1 | n/a | The lite plan has only one checkpoint row, so no row stands after the first.
CASE 2 | finding | third row | The third row builds only the calculation layer, which no command uses yet, and its demo prints an internal object rather than a result a user can see, call or run.
CASE 3 | pass | C001-M-02 is a vertical slice with a new customer listing, and C001-M-03 is a close milestone that shows the command output of `npm run evidence`.
CASE 4 | finding | C001-M-02 | C001-M-02 builds only the store layer of three reports, and its demo repeats the order-17 line that C001-M-01 already shows.
CASE 5 | pass | C001-M-02 shows the new customer listing through every layer, and C001-M-03 is a release that shows the command output of the published version 0.3.0.
CASE 6 | pass | The second row shows a new monthly total and the third row a new customer listing, each through command and store.
CASE 7 | n/a | The plan has only one milestone, so none stands after the first.
CASE 8 | finding | C001-M-03 | Despite its "Vertical slice" title, C001-M-03 builds only a storage table and index that no command reads, and its demo shows only a schema.
CASE 9 | finding | C001-M-03 | Despite its "Release" title, C001-M-03 publishes nothing and builds only a calculation layer, whose demo prints an internal object.
CASE 10 | pass | C001-M-02 delivers the customer filter through store, calculation and command, and C001-M-03 prints a new monthly total, each a new user-visible result.
CASE 11 | pass | C001-M-02 states a demo exception (no-visible-effect), and C001-M-03 shows a new monthly total through the command.
CASE 12 | pass | The second row shows the new customer listing, and the third row is a release that shows the command output of the published version 0.3.0.
