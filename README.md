# ScraperCompany Node.js / TypeScript library

[![CI](https://github.com/scrapercompany/scrapercompany-node/actions/workflows/ci.yml/badge.svg)](https://github.com/scrapercompany/scrapercompany-node/actions/workflows/ci.yml)

The official TypeScript/JavaScript client for the [ScraperCompany API](https://scrapercompany.com): live hotel rates from Google Hotels, Booking.com, Expedia, Hotels.com, Agoda, Tripadvisor, Airbnb and Vrbo, Google Flights itineraries, guest reviews and hotels' own direct booking-engine rates, plus Google Search, Maps and Trends, jobs, retail, app-store, YouTube, review-site and real-estate data, as JSON.

Promise-based, zero runtime dependencies (uses the global `fetch`), ESM and CommonJS, typed end to end, covering all **598 operations across 222 modular resources** in the [OpenAPI spec](https://scrapercompany.com/openapi.json). Every response reports the credits it used, errors are typed per HTTP status, and 429/5xx responses are retried with exponential backoff. Includes credit guardrails (`onCharge`, `maxCredits`), async job polling (`waitForJob`), zero-dep `toCsv`/`toJsonl` helpers, and 1-line drop-in compatibility shims for **SerpApi** (`scrapercompany/compat/serpapi`) and **Firecrawl** (`scrapercompany/compat/firecrawl`).

## Install

```bash
npm install scrapercompany
```

> The package is not on npm yet. Until then, build it from this repository: `cd typescript && npm ci && npm pack`, then `npm install ./scrapercompany-*.tgz` in your project.

Node.js 18 or newer. Create an API key at [scrapercompany.com](https://scrapercompany.com) and export it:

```bash
export SCRAPERCOMPANY_API_KEY="sk_your_key"
```

## Quickstart

```ts
import { ScraperCompany } from 'scrapercompany';

const client = new ScraperCompany(); // reads SCRAPERCOMPANY_API_KEY; talks to https://api.scrapercompany.com

const match = await client.googleHotels.findProperty({ name: 'Hilton Chicago', city: 'Chicago' });
const calendar = await client.googleHotels.calendar({ token: match.data.matches[0].token, days: 90 });
console.log(calendar.data.rates[0].rate, calendar.creditsCharged, calendar.creditsRemaining);

// Any public URL as clean Markdown:
const page = await client.webScraping.scrape({ url: 'https://example.com', format: 'markdown' });

// Drop-in Firecrawl / SerpApi shims:
// import { FirecrawlApp } from 'scrapercompany/compat/firecrawl';
// import { getJson } from 'scrapercompany/compat/serpapi';
```

Full usage, every method with its credit cost, errors and retries: [typescript/README.md](typescript/README.md). API docs: [scrapercompany.com/docs](https://scrapercompany.com/docs).

## Repository layout

The SDK surface is **generated** from [`spec/openapi.json`](spec/openapi.json) (a snapshot of the live spec) by [`tools/generate.py`](tools/generate.py); only the transport, retries, errors and client are hand-written. Method names live in [`tools/sdk_config.py`](tools/sdk_config.py).

```
typescript/  the npm package (src, test)
spec/        snapshot of https://scrapercompany.com/openapi.json
tools/       generator (Python, stdlib only), naming config, spec fetch, link check, fake API and smoke test
fixtures/    contract-test fixtures built from the spec's own examples (generated)
docs/        DEVELOPING.md, SPEC_GAPS.md (generated)
```

See [docs/DEVELOPING.md](docs/DEVELOPING.md) to regenerate and test, and [RELEASING.md](RELEASING.md) for releases.

ScraperCompany is an independent company. It is not affiliated with Google, Booking.com, Expedia, Hotels.com, Agoda, Tripadvisor, Airbnb, Vrbo or the other sites it collects public data from, and its APIs are not their official APIs.

## License

[MIT](LICENSE)
