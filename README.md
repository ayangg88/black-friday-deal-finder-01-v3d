# PriceLedger Max — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v3d/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v3d/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A dense, honest Black Friday 2026 deal finder: **56 deals checked on the morning of 28 November 2026** across 6 stores (Amazon, Best Buy, Target, Walmart, Costco, Newegg) and 8 categories.

- **24 verified new lows** — the lowest price any tracker has ever seen for that product
- **12 cross-store showdowns** — the same product priced at 2–3 stores, best price marked
- **Honest verdicts on every deal**: NEW LOW / STRONG / GOOD / WAIT / FAKE SALE — two items are marked WAIT and one FAKE SALE, because a cut that never happened is not a deal
- **$10,847.96 total savings** in the list; deepest cut −68% (Hisense 98" U8 TV)
- Search, category pills, store / min-discount / sort controls, and a new-lows-only filter — all working live
- Every deal shows product, store, sale price, usual price, discount, verdict, check time, and a link to the product at its store; click any row for the evidence

## How it works

A static site, no network requests: open `app/index.html` in a browser, or serve `app/` with any static server. `main.ts` hands the site in (it copies `app/` and `screenshots/` to the output and writes `dossier.json`).

- `app/index.html` — page shell: masthead stats, filters, ledger table, showdown and detail views
- `app/style.css` — all styling, including the phone card layout
- `app/deals.js` — the 56 checked deals with verdicts and evidence
- `app/compare.js` — the 12 cross-store price showdowns
- `app/score.js` — the 0–100 deal score and the money maths
- `app/app.js` — rendering, live filters, sorting, hash routes

## Method

Prices were read 28 Nov 2026, 08:15–10:40 WIB, from store pages and trackers that name the store. “Was” is the store’s list price, or its 30-day median where the list moved. A NEW LOW means no tracker has ever seen the product cheaper at any store.

Built for the [Black Friday deal finder bounty](https://make.fun/c/black-friday-deal-finder-01) on make.fun. Try make.fun yourself: https://make.fun/r/ye9vf8mj
