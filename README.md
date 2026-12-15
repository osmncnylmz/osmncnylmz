<h1 align="center">Osman Can YILMAZ</h1>

<p align="center">
  <b>Full-stack software engineer</b>
  <br>
  Flutter &nbsp;·&nbsp; React &amp; TypeScript &nbsp;·&nbsp; Node.js &nbsp;·&nbsp; PostgreSQL
  <br>
  <sub>Türkiye &nbsp;·&nbsp; UTC+3</sub>
</p>

I work across the stack: Flutter for mobile, React and TypeScript for the web, Node.js and PostgreSQL on the server. Three of the projects below focus on PostgreSQL: a browser tool for reading query plans, a ledger whose accounting rules are enforced by the schema, and a set of measured query rewrites.

## Projects

### [explain-lens](https://github.com/osmncnylmz/explain-lens)

Paste the output of `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` and get an interactive plan tree. PostgreSQL reports each node's time per loop and including its children, so explain-lens multiplies by the loop count, subtracts the children and colours each node by its self time. Nine diagnostic rules flag problems such as bad row estimates, nested loops that re-run an unindexed inner side, and sorts that spill to disk. It runs entirely in the browser, and a pasted plan never leaves the page.

**Live demo: [osmncnylmz.github.io/explain-lens](https://osmncnylmz.github.io/explain-lens/)**

<a href="https://osmncnylmz.github.io/explain-lens/"><img src="images/explain-lens.png" alt="explain-lens showing a nested-loop plan: the plan tree coloured by self time, with its findings" width="800"></a>

<sub>React · TypeScript · Vite · Tailwind CSS · Vitest</sub>

### [pg-ledger](https://github.com/osmncnylmz/pg-ledger)

A double-entry ledger where PostgreSQL enforces the accounting rules. `post_entry()` checks its input and inserts the rows; constraints and triggers reject anything that breaks a rule. The period and leaf-account checks run with each `INSERT`. The balance check needs the whole entry, so it is a constraint trigger deferred to `COMMIT`:

```mermaid
flowchart LR
  subgraph stmt["per INSERT, immediate"]
    O{"period open?"} --> L{"account is a leaf?"}
  end
  subgraph tx["at COMMIT, deferred"]
    B{"debits = credits?"}
  end
  P["post_entry()"] --> O
  L --> B --> C["committed"]
  O -->|no| X["rollback"]
  L -->|no| X
  B -->|no| X
```

Triggers keep the journal append-only, row-level security keeps tenants apart (forced, so it applies to the table owner too), posting is idempotent on a per-tenant key, and the balance sheet and income statement are built on recursive CTEs over the account tree. Each of these rules has a test that tries to break it with raw SQL. A Fastify API in TypeScript sits on top and maps the database's refusals to HTTP status codes.

<sub>PostgreSQL · PL/pgSQL · row-level security · TypeScript · Node.js · Fastify</sub>

### [pocket-ledger](https://github.com/osmncnylmz/pocket-ledger)

An offline-first expense tracker in Flutter with no backend: all data stays in a drift/SQLite database on the device. Amounts are stored as integer minor units, the schema has `CHECK` constraints on the ledger tables, and the v1 to v2 migration is tested against a database built from the v1 schema. It has accounts in several currencies, transfers, category budgets, a dashboard you can step through month by month, and JSON backup and restore.

<sub>Flutter · Dart · drift/SQLite · Riverpod</sub>

### [pg-query-lab](https://github.com/osmncnylmz/pg-query-lab)

Thirteen slow PostgreSQL queries, each with the index or rewrite that fixes it. The test suite checks that both versions return the same rows and that each plan uses the expected nodes, and a benchmark times them. It runs on PGlite (PostgreSQL compiled to WebAssembly), so `npm install` is the only setup, and a deterministic seed script generates the data: about 940,000 rows at the default scale. Measured on one machine, the speedups range from 5.9x to 688x.

<sub>PostgreSQL · PGlite · Node.js · TypeScript</sub>

## Case studies

### [hartflix-case-study](https://github.com/osmncnylmz/hartflix-case-study)

A Flutter client built from a case-study brief (inside the app it uses the brief's product name, SINFLIX). It signs in against the brief's REST API, stores the token with flutter_secure_storage, and shows a swipeable movie feed with favourites and a profile screen with photo upload. A `go_router` redirect, refreshed from the auth Cubit's stream, decides which of splash, login, register and home can be reached. A favourite changes on screen at once and is rolled back if the request fails. Tests cover JSON parsing (including a user id the API returns as a string on some endpoints and a number on others), state classes and shared widgets.

<sub>Flutter · Dart · flutter_bloc · go_router · get_it + injectable · dio · freezed</sub>

### [hana-author-dashboard](https://github.com/osmncnylmz/hana-author-dashboard)

A React and TypeScript case study over the public JSONPlaceholder API. Search filters authors by name or company, the detail page loads the author and their posts in parallel, and favourites live in a React context that saves them to `localStorage` under a versioned key. 23 Vitest tests cover that context, the post form, the author card and both pages, including a failed request and a stored value that is not valid JSON.

**Live demo: [osmncnylmz.github.io/hana-author-dashboard](https://osmncnylmz.github.io/hana-author-dashboard/)**

<sub>React · TypeScript · Vite · Tailwind CSS · React Router · axios · Vitest</sub>

## Contact

[LinkedIn](https://www.linkedin.com/in/osmncnylmz)
