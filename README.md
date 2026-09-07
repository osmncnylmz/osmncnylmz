<h1 align="center">Osman Can YILMAZ</h1>

<p align="center">
  <b>Full-stack software engineer</b>
  <br>
  Flutter &nbsp;·&nbsp; React &amp; TypeScript &nbsp;·&nbsp; Node.js &nbsp;·&nbsp; PostgreSQL
  <br>
  <sub>Antalya, Türkiye &nbsp;·&nbsp; UTC+3</sub>
</p>

I build products end to end — the mobile app, the web client, the service behind them, and the schema underneath — and I keep going into the part of the stack most people route around: the database. On the client that means Flutter and React with the interaction details taken seriously; underneath it means PostgreSQL that enforces its own rules with constraints and triggers, and query plans read closely enough that a speed-up is a measured number.

Links go straight to the code.

## Featured work

### [explain-lens](https://github.com/osmncnylmz/explain-lens) — read a Postgres query plan without squinting

Paste `EXPLAIN (ANALYZE, FORMAT JSON)` output and get an interactive plan tree back: a self-time heatmap pointing at the node actually burning the milliseconds, which is rarely the one with the biggest total, plus a rules engine that names what it recognises — bad row estimates, nested-loop blow-ups, sorts that spill to disk. It runs entirely in the browser, so nothing you paste leaves the tab.

**[→ Try it: osmncnylmz.github.io/explain-lens](https://osmncnylmz.github.io/explain-lens/)**

<sub>React · TypeScript · client-side only</sub>

### [pg-ledger](https://github.com/osmncnylmz/pg-ledger) — a double-entry ledger where PostgreSQL enforces the accounting

The accounting rules live in the schema. `post_entry()` performs no validation of its own — it writes rows and lets the database refuse them:

```mermaid
flowchart TD
  P["post_entry()"] --> O{"period still open?"}
  O -- no --> X["rejected"]
  O -- yes --> L{"every account a leaf?"}
  L -- no --> X
  L -- yes --> B{"debits = credits<br/>at COMMIT?"}
  B -- no --> X
  B -- yes --> C["committed"]
```

The balance check is a constraint trigger declared `deferrable initially deferred`, so it fires once at commit and a half-written entry is never wrong, only unfinished. Immutability triggers keep the journal append-only, row-level security separates tenants (forced, so the table owner cannot read past it either), posting is idempotent on a per-tenant key, and the financial statements are recursive CTEs over the account tree.

Every invariant has a test whose job is to attack it and fail to get through.

<sub>PostgreSQL · PL/pgSQL · constraint triggers · row-level security · recursive CTEs</sub>

### [pg-query-lab](https://github.com/osmncnylmz/pg-query-lab) — slow queries, measured instead of guessed at

Slow-query scenarios, each with the naive version, the rewritten version, and the `EXPLAIN ANALYZE` output of both, so the difference is a number. The lab runs on PGlite — PostgreSQL compiled to WebAssembly — and reproduces with a Node install and nothing else: no container, no server, no seed script that only works on one laptop.

<sub>PostgreSQL · PGlite · Node.js · EXPLAIN ANALYZE</sub>

### [hartflix-case-study](https://github.com/osmncnylmz/hartflix-case-study) — routing that follows auth state, and a feed that pages itself

A Flutter movie browser. The `auth` and `movies` features are split into data / domain / presentation; the rest of the app stays presentation-only, because layering it further would buy nothing.

- **Routing follows auth state.** `go_router`'s `refreshListenable` is fed the auth Cubit's stream, so one redirect rule gates splash, login, register and home instead of scattered navigation calls.
- **Optimistic favourites.** The visible state is server state, plus a local pending-add set, minus a local pending-remove set — a tap answers immediately and still reconciles honestly when the request lands.
- **Defensive deserialization.** `freezed` and `json_serializable` for the auth models, and a `StringOrIntConverter` for a catalogue API that returns ids as strings on one endpoint and integers on another.

The feed asks for its next page two cards from the end, and tokens reach `dio` through a single interceptor reading `flutter_secure_storage`. The tests cover the parts that break quietly: envelope unwrapping, the id converter, and the pagination state machine.

<sub>Flutter · Dart · flutter_bloc · go_router · get_it + injectable · dio · freezed</sub>

## Also worth a look

**[pocket-ledger](https://github.com/osmncnylmz/pocket-ledger)** — An offline-first expense tracker with no backend at all. drift/SQLite is the source of truth, amounts are stored as integer minor units so nothing quietly rounds, and whole-database JSON export and import keeps the data from being trapped on one device.

<sub>Flutter · drift/SQLite · Riverpod</sub>

**[hana-author-dashboard](https://github.com/osmncnylmz/hana-author-dashboard)** — A list-and-detail dashboard over the JSONPlaceholder demo API: search across name and company, a detail route that fetches the author and their posts in parallel, and favourites in a memoised context behind a versioned `localStorage` key. The Vitest suite covers that context, down to what happens when the stored value is not valid JSON.

<sub>React · TypeScript · Vite · Tailwind CSS · React Router · axios</sub>

## How I work

- **Invariants belong where nothing can skip them.** A rule in a service layer is a rule the next caller forgets about; a rule in the schema is one no caller can get past.
- **A performance claim needs a measurement beside it.** `pg-query-lab` ships the `EXPLAIN ANALYZE` output for both versions of every scenario and runs on PGlite, so anyone can re-measure it in a minute.
- **A test should attack the thing it guards.** The interesting ones try an unbalanced posting, a write into a closed period, or a read across a tenant boundary, and assert that the refusal comes back.

## Contact

The best way to reach me is [LinkedIn](https://www.linkedin.com/in/osman-can-y%C4%B1lmaz-986452204/).
