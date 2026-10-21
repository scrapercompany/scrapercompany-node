# scrapercompany: TypeScript client for the ScraperCompany hotel and travel data API

`scrapercompany` is the official TypeScript and JavaScript client for the [ScraperCompany API](https://scrapercompany.com). One API key returns live hotel rates from [Google Hotels](https://scrapercompany.com/google-hotels-api), [Booking.com](https://scrapercompany.com/booking-com-api), [Expedia](https://scrapercompany.com/expedia-api), [Hotels.com](https://scrapercompany.com/hotels-com-api), [Agoda](https://scrapercompany.com/agoda-api), [Tripadvisor](https://scrapercompany.com/tripadvisor-api), [Airbnb](https://scrapercompany.com/airbnb-api) and [Vrbo](https://scrapercompany.com/vrbo-api), [Google Flights](https://scrapercompany.com/google-flights-api) itineraries, [guest reviews](https://scrapercompany.com/hotel-reviews-api) and hotels' own [direct booking-engine rates](https://scrapercompany.com/hotel-direct-rates-api), as JSON. The same key also reaches Google Search, Maps and Trends, jobs, e-commerce, YouTube and app-store data.

- **Promise-based and fully typed**: request parameters and responses are TypeScript types generated from the [OpenAPI spec](https://scrapercompany.com/openapi.json), with the API's documentation in the editor tooltips.
- **Zero runtime dependencies**: built on the standard `fetch`. ESM and CommonJS builds.
- **Credits on every response**: `creditsCharged` and `creditsRemaining`.
- **Typed errors** per HTTP status, with the API's `detail` and the `x-request-id` to quote to support.
- **Automatic retries** with exponential backoff on 429, 5xx (500, 502, 503, 504) and connection failures. Failed API calls (4xx and 5xx) are free, so retrying one costs no credits.
- `AbortSignal` support, per-call timeouts and retry overrides.

## Install

```bash
npm install scrapercompany
```

Node.js 18 or newer (anything with a standard `fetch` works; pass `fetch` explicitly otherwise). Create an API key as described in the [authentication docs](https://scrapercompany.com/docs/authentication) (sign up at [scrapercompany.com](https://scrapercompany.com)) and export it:

```bash
export SCRAPERCOMPANY_API_KEY="sk_your_key"
```

## Quickstart

<!-- example:quickstart -->
```ts
import { ScraperCompany } from 'scrapercompany';

const client = new ScraperCompany(); // reads SCRAPERCOMPANY_API_KEY

const match = await client.googleHotels.findProperty({ name: 'Hilton Chicago', city: 'Chicago' });
const token = match.data.matches[0].token;

const calendar = await client.googleHotels.calendar({ token, days: 90 });
for (const night of calendar.data.rates.slice(0, 3)) {
  console.log(night.stay_date, night.rate, night.currency);
}
console.log(`charged ${calendar.creditsCharged}, ${calendar.creditsRemaining} credits left`);
```

`findProperty` turns a hotel name into a Google property token; `calendar` prices up to 330 nights in one call (credit costs per method are in the tables below and on the [pricing page](https://scrapercompany.com/pricing)). Every method resolves to an `ApiResponse`: `data` is the parsed JSON, next to `creditsCharged`, `creditsRemaining`, `requestId`, `status`, `headers` and `attempts`. Request and response field names are exactly the API's (snake_case), so the [API reference](https://scrapercompany.com/docs/reference) applies one-to-one.

## More examples

**Rates from one OTA, then every room and rate plan** ([Booking.com API](https://scrapercompany.com/booking-com-api))

```ts
const found = await client.booking.search({ name: 'Moxy Boston Downtown', city: 'Boston' });
const rooms = await client.booking.rooms({ pagename: 'moxy-boston-downtown', check_in: '2027-02-06', nights: 1, country: 'us' });
```

**Google Flights** ([Google Flights API](https://scrapercompany.com/google-flights-api))

```ts
const flights = await client.googleFlights.search({
  departure: 'JFK',
  arrival: 'LAX',
  departure_date: '2027-01-05',
  return_date: '2027-01-10',
});
console.log(flights.data.cheapest_price, flights.data.itinerary_count);
```

**Guest reviews** ([Hotel Reviews API](https://scrapercompany.com/hotel-reviews-api)): one method per source, same shape.

```ts
const reviews = await client.googleHotels.reviews({ property_token: token, pages: 1 });
```

**Price many hotels at once** with a batch job (up to 50 properties; poll with `calendarJobs.get` or pass a `callback_url`). The SDK generates the required `Idempotency-Key` for you and reuses it across retries.

```ts
const job = await client.calendarJobs.submit({ items: [{ token, days: 90 }] });
```

## Methods

Every endpoint of the [API reference](https://scrapercompany.com/docs/reference) is a method, grouped by source: `client.<source>.<method>(params, options?)`. The Page column links to the scrapercompany.com page for that API; each method's TSDoc links to its reference page.

<!-- BEGIN:methods -->
<!-- AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand. -->

Credits are per successful call; failed calls (4xx/5xx) and empty result pages are free. `+` means the cost grows with options (see the reference page).

#### Hotels, rentals and flights

| Method | Endpoint | Credits | Page |
|---|---|---|---|
| `client.googleHotels.findProperty()` | `POST /v1/search` | 2 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.calendar()` | `POST /v1/calendar` | 8+ | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.stay()` | `POST /v1/stay` | 5 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.offers()` | `POST /v1/offers` | 10 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.rooms()` | `POST /v1/rooms` | 5 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.search()` | `POST /v1/hotels/search` | 4 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.serpSearch()` | `POST /v1/serp/google_hotels` | 4 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.propertyDetails()` | `POST /v1/hotels/property` | 5 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.resolve()` | `POST /v1/hotels/resolve` | 12 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.reviews()` | `POST /v1/hotels/reviews` | 2+ | [/hotel-reviews-api](https://scrapercompany.com/hotel-reviews-api) |
| `client.googleHotels.serpProperty()` | `POST /v1/serp/google_hotels_property` | 5 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleHotels.serpCalendar()` | `POST /v1/serp/google_hotels_calendar` | 8 | [/google-hotels-api](https://scrapercompany.com/google-hotels-api) |
| `client.googleFlights.search()` | `POST /v1/serp/google_flights` | 4 | [/google-flights-api](https://scrapercompany.com/google-flights-api) |
| `client.googleFlights.returnFlights()` | `POST /v1/serp/google_flights_return` | 4 | [/google-flights-api](https://scrapercompany.com/google-flights-api) |
| `client.googleFlights.bookingOptions()` | `POST /v1/serp/google_flights_booking` | 5 | [/google-flights-api](https://scrapercompany.com/google-flights-api) |
| `client.googleFlights.locations()` | `POST /v1/serp/google_flights_location_search` | 2 | [/google-flights-api](https://scrapercompany.com/google-flights-api) |
| `client.googleFlights.calendar()` | `POST /v1/serp/google_flights_calendar` | 6 | [/google-flights-api](https://scrapercompany.com/google-flights-api) |
| `client.booking.search()` | `POST /v1/ota/booking/search` | 4 | [/booking-com-api](https://scrapercompany.com/booking-com-api) |
| `client.booking.calendar()` | `POST /v1/ota/booking` | 12 | [/booking-com-api](https://scrapercompany.com/booking-com-api) |
| `client.booking.reviews()` | `POST /v1/ota/booking/reviews` | 2 | [/hotel-reviews-api](https://scrapercompany.com/hotel-reviews-api) |
| `client.booking.rooms()` | `POST /v1/ota/booking/rooms` | 12 | [/booking-com-api](https://scrapercompany.com/booking-com-api) |
| `client.expedia.search()` | `POST /v1/ota/expedia/search` | 2 | [/expedia-api](https://scrapercompany.com/expedia-api) |
| `client.expedia.rates()` | `POST /v1/ota/expedia` | 12 | [/expedia-api](https://scrapercompany.com/expedia-api) |
| `client.expedia.reviews()` | `POST /v1/ota/expedia/reviews` | 2 | [/hotel-reviews-api](https://scrapercompany.com/hotel-reviews-api) |
| `client.hotelsCom.search()` | `POST /v1/ota/hotels/search` | 2 | [/hotels-com-api](https://scrapercompany.com/hotels-com-api) |
| `client.hotelsCom.price()` | `POST /v1/ota/hotels` | 12 | [/hotels-com-api](https://scrapercompany.com/hotels-com-api) |
| `client.hotelsCom.reviews()` | `POST /v1/ota/hotels/reviews` | 2 | [/hotel-reviews-api](https://scrapercompany.com/hotel-reviews-api) |
| `client.hotelsCom.rooms()` | `POST /v1/ota/hotels/rooms` | 12 | [/hotels-com-api](https://scrapercompany.com/hotels-com-api) |
| `client.agoda.search()` | `POST /v1/ota/agoda/search` | 2 | [/agoda-api](https://scrapercompany.com/agoda-api) |
| `client.agoda.rooms()` | `POST /v1/ota/agoda` | 12 | [/agoda-api](https://scrapercompany.com/agoda-api) |
| `client.tripadvisor.search()` | `POST /v1/ota/tripadvisor/search` | 2 | [/tripadvisor-api](https://scrapercompany.com/tripadvisor-api) |
| `client.tripadvisor.prices()` | `POST /v1/ota/tripadvisor` | 12 | [/tripadvisor-api](https://scrapercompany.com/tripadvisor-api) |
| `client.tripadvisor.reviews()` | `POST /v1/ota/tripadvisor/reviews` | 1 | [/hotel-reviews-api](https://scrapercompany.com/hotel-reviews-api) |
| `client.tripadvisor.details()` | `POST /v1/ota/tripadvisor/details` | 2 | [/tripadvisor-api](https://scrapercompany.com/tripadvisor-api) |
| `client.hostelworld.rooms()` | `POST /v1/ota/hostelworld` | 12 | [/apis](https://scrapercompany.com/apis) |
| `client.airbnb.search()` | `POST /v1/serp/airbnb` | 12 | [/airbnb-api](https://scrapercompany.com/airbnb-api) |
| `client.airbnb.searchGet()` | `GET /api/v1/search` | 12 | [/airbnb-api](https://scrapercompany.com/airbnb-api) |
| `client.airbnb.calendar()` | `POST /v1/airbnb/calendar` | 12+ | [/airbnb-api](https://scrapercompany.com/airbnb-api) |
| `client.airbnb.availabilityCalendar()` | `POST /v1/serp/airbnb_property_availability_calendar` | 12+ | [/airbnb-api](https://scrapercompany.com/airbnb-api) |
| `client.vrbo.search()` | `POST /v1/ota/vrbo/search` | 2 | [/vrbo-api](https://scrapercompany.com/vrbo-api) |
| `client.vrbo.quote()` | `POST /v1/ota/vrbo` | 12 | [/vrbo-api](https://scrapercompany.com/vrbo-api) |
| `client.vrbo.calendar()` | `POST /v1/ota/vrbo/calendar` | 3 | [/vrbo-api](https://scrapercompany.com/vrbo-api) |
| `client.official.engines()` | `GET /v1/official/engines` | free | [/hotel-direct-rates-api](https://scrapercompany.com/hotel-direct-rates-api) |
| `client.official.rates()` | `POST /v1/official` | 4 | [/hotel-direct-rates-api](https://scrapercompany.com/hotel-direct-rates-api) |
| `client.ota.sources()` | `GET /v1/ota/sources` | free | [/use-cases/rate-parity-monitoring](https://scrapercompany.com/use-cases/rate-parity-monitoring) |
| `client.ota.compare()` | `POST /v1/ota/compare` | 30 | [/use-cases/rate-parity-monitoring](https://scrapercompany.com/use-cases/rate-parity-monitoring) |
| `client.calendarJobs.submit()` | `POST /v1/jobs` | 8+ | [/use-cases/competitor-rate-shopping](https://scrapercompany.com/use-cases/competitor-rate-shopping) |
| `client.calendarJobs.get()` | `GET /v1/jobs/{job_id}` | free | [/use-cases/competitor-rate-shopping](https://scrapercompany.com/use-cases/competitor-rate-shopping) |

#### Search, maps and trends

| Method | Endpoint | Credits | Page |
|---|---|---|---|
| `client.googleSearch.news()` | `POST /v1/news` | 2 | [/google-search-api](https://scrapercompany.com/google-search-api) |
| `client.googleSearch.search()` | `POST /v1/google/search` | 4 | [/google-search-api](https://scrapercompany.com/google-search-api) |
| `client.googleSearch.autocomplete()` | `POST /v1/google/autocomplete` | 2 | [/google-search-api](https://scrapercompany.com/google-search-api) |
| `client.googleSearch.images()` | `POST /v1/google/images` | 3 | [/google-search-api](https://scrapercompany.com/google-search-api) |
| `client.googleSearch.videos()` | `POST /v1/google/videos` | 3 | [/google-search-api](https://scrapercompany.com/google-search-api) |
| `client.bing.search()` | `POST /v1/bing/search` | 2 | [/serp-api](https://scrapercompany.com/serp-api) |
| `client.googleMaps.search()` | `POST /v1/maps/search` | 3 | [/google-maps-api](https://scrapercompany.com/google-maps-api) |
| `client.googleMaps.detail()` | `POST /v1/maps/detail` | 3 | [/google-maps-api](https://scrapercompany.com/google-maps-api) |
| `client.googleTrends.interest()` | `POST /v1/trends/interest` | 2 | [/google-trends-api](https://scrapercompany.com/google-trends-api) |
| `client.googleTrends.related()` | `POST /v1/trends/related` | 2 | [/google-trends-api](https://scrapercompany.com/google-trends-api) |
| `client.googleShopping.search()` | `POST /v1/shopping/search` | 3 | [/serp-api](https://scrapercompany.com/serp-api) |

#### Jobs

| Method | Endpoint | Credits | Page |
|---|---|---|---|
| `client.googleJobs.search()` | `POST /v1/jobs/search` | 3 | [/serp-api](https://scrapercompany.com/serp-api) |
| `client.linkedin.jobs()` | `POST /v1/linkedin/jobs` | 2 | [/linkedin-jobs-api](https://scrapercompany.com/linkedin-jobs-api) |
| `client.linkedin.job()` | `POST /v1/linkedin/job` | 2 | [/linkedin-jobs-api](https://scrapercompany.com/linkedin-jobs-api) |
| `client.indeed.jobs()` | `POST /v1/indeed/jobs` | 2 | [/indeed-api](https://scrapercompany.com/indeed-api) |
| `client.careers.jobs()` | `POST /v1/careers/jobs` | 2 | [/apis](https://scrapercompany.com/apis) |
| `client.careers.detect()` | `POST /v1/careers/detect` | 1 | [/apis](https://scrapercompany.com/apis) |

#### Retail, apps and video

| Method | Endpoint | Credits | Page |
|---|---|---|---|
| `client.amazon.search()` | `POST /v1/amazon/search` | 2 | [/amazon-api](https://scrapercompany.com/amazon-api) |
| `client.amazon.reviews()` | `POST /v1/amazon/reviews` | 2 | [/amazon-api](https://scrapercompany.com/amazon-api) |
| `client.walmart.search()` | `POST /v1/walmart/search` | 2 | [/walmart-api](https://scrapercompany.com/walmart-api) |
| `client.walmart.reviews()` | `POST /v1/walmart/reviews` | 2 | [/walmart-api](https://scrapercompany.com/walmart-api) |
| `client.googlePlay.app()` | `POST /v1/google_play/app` | 2 | [/google-play-api](https://scrapercompany.com/google-play-api) |
| `client.googlePlay.reviews()` | `POST /v1/google_play/reviews` | 2 | [/google-play-api](https://scrapercompany.com/google-play-api) |
| `client.googlePlay.search()` | `POST /v1/google_play/search` | 2 | [/google-play-api](https://scrapercompany.com/google-play-api) |
| `client.appStore.app()` | `POST /v1/app_store/app` | 2 | [/app-store-api](https://scrapercompany.com/app-store-api) |
| `client.appStore.reviews()` | `POST /v1/app_store/reviews` | 2 | [/app-store-api](https://scrapercompany.com/app-store-api) |
| `client.appStore.search()` | `POST /v1/app_store/search` | 2 | [/app-store-api](https://scrapercompany.com/app-store-api) |
| `client.youtube.search()` | `POST /v1/youtube/search` | 2 | [/youtube-api](https://scrapercompany.com/youtube-api) |
| `client.youtube.video()` | `POST /v1/youtube/video` | 2 | [/youtube-api](https://scrapercompany.com/youtube-api) |
| `client.youtube.transcript()` | `POST /v1/youtube/transcript` | 2 | [/youtube-api](https://scrapercompany.com/youtube-api) |
| `client.youtube.comments()` | `POST /v1/youtube/comments` | 2 | [/youtube-api](https://scrapercompany.com/youtube-api) |
| `client.youtube.channel()` | `POST /v1/youtube/channel` | 2 | [/youtube-api](https://scrapercompany.com/youtube-api) |
| `client.trustpilot.reviews()` | `POST /v1/trustpilot/reviews` | 2 | [/apis](https://scrapercompany.com/apis) |
| `client.g2.reviews()` | `POST /v1/g2/reviews` | 2 | [/apis](https://scrapercompany.com/apis) |
| `client.rightmove.search()` | `POST /v1/rightmove/search` | 2 | [/apis](https://scrapercompany.com/apis) |
| `client.domainAu.search()` | `POST /v1/domain/search` | 3 | [/apis](https://scrapercompany.com/apis) |

#### Account and reference data

| Method | Endpoint | Credits | Page |
|---|---|---|---|
| `client.markets.list()` | `GET /v1/markets` | free | [/docs/reference/markets](https://scrapercompany.com/docs/reference/markets) |
| `client.account.usage()` | `GET /v1/usage` | free | [/docs/reference/usage](https://scrapercompany.com/docs/reference/usage) |
| `client.account.listRequests()` | `GET /v1/requests` | free | [/docs/reference/usage](https://scrapercompany.com/docs/reference/usage) |
| `client.account.getRequest()` | `GET /v1/requests/{request_id}` | free | [/docs/reference/usage](https://scrapercompany.com/docs/reference/usage) |
| `client.account.billing()` | `GET /v1/billing` | free | [/docs/reference/usage](https://scrapercompany.com/docs/reference/usage) |
| `client.account.billingLedger()` | `GET /v1/billing/ledger` | free | [/docs/reference/usage](https://scrapercompany.com/docs/reference/usage) |
| `client.account.billingPlans()` | `GET /v1/billing/plans` | free | [/docs/reference/usage](https://scrapercompany.com/docs/reference/usage) |
| `client.storedRates.list()` | `GET /v1/rates/stored` | free | [/docs/reference/stored-rates](https://scrapercompany.com/docs/reference/stored-rates) |
| `client.storedRates.status()` | `GET /v1/storage/status` | free | [/docs/reference/stored-rates](https://scrapercompany.com/docs/reference/stored-rates) |
<!-- END:methods -->

For an endpoint the SDK does not wrap yet, use the escape hatch, which keeps auth, retries, errors and credit reporting: `client.request('POST', '/v1/some/endpoint', { body: { ... } })`.

## Errors

```ts
import { RateLimitError, ValidationError, APIStatusError, APIConnectionError } from 'scrapercompany';

try {
  await client.googleHotels.calendar({ token, days: 500 });
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(err.errors); // [{ loc: ['body', 'days'], msg: '...', type: '...' }]
  } else if (err instanceof RateLimitError) {
    console.log(err.requestId); // 429, after retries were exhausted
  } else if (err instanceof APIStatusError) {
    console.log(err.status, err.detail, err.requestId); // any other HTTP error
  } else if (err instanceof APIConnectionError) {
    // no response at all (APITimeoutError extends it)
  }
}
```

| Class | When |
|---|---|
| `BadRequestError` | 400: well-formed but unusable parameters |
| `AuthenticationError` | 401: missing or invalid key |
| `InsufficientCreditsError` | 402: not enough credits (only once credit enforcement is on) |
| `NotFoundError` | 404: unknown property, stay window, job or request |
| `ConflictError` | 409: `Idempotency-Key` reused with a different body |
| `ValidationError` | 422: validation failed; see `.errors` |
| `RateLimitError` | 429: rate or concurrency limit |
| `UpstreamError` | 502: the source failed or blocked the request |
| `ServiceUnavailableError` | 503: a dependency is temporarily unavailable |
| `InternalServerError` | any other 5xx |
| `APIConnectionError` / `APITimeoutError` / `APIUserAbortError` | no HTTP response / timed out / you aborted |

All extend `ScraperCompanyError`. Failed calls (4xx and 5xx) cost 0 credits.

## Retries, timeouts and configuration

```ts
const client = new ScraperCompany({
  apiKey: 'sk_...',     // default: process.env.SCRAPERCOMPANY_API_KEY
  timeout: 60_000,      // milliseconds per attempt, default 120000
  maxRetries: 4,        // default 2; 0 turns retries off
  // fetch: myFetch,    // bring your own fetch (instrumentation, tests)
});

// Per-call overrides, as the last argument of any method:
const controller = new AbortController();
await client.googleHotels.calendar({ token }, { signal: controller.signal, timeout: 10_000, maxRetries: 0 });
```

- **Retried**: 429, 500, 502, 503, 504 and connection failures, with exponential backoff (0.5 s doubling to a 30 s cap, with jitter). A `Retry-After` header is honoured if one is present.
- **Not retried**: other 4xx (fix the request); read timeouts; and any failure after the response started (for example a body cut off mid-download), because the call may have completed and been charged on the server. A `Retry-After` longer than 60 s also stops retrying and raises the error. Redirects are never followed.
- `attempts` on the response tells you how many tries a call took.
- Environment (Node): `SCRAPERCOMPANY_API_KEY`, and `SCRAPERCOMPANY_BASE_URL` to point at another origin. On runtimes without `process.env`, pass `apiKey` explicitly.
- `client.withOptions({ maxRetries: 0 })` returns a changed copy of the client.

## Types

Every request and response type is exported, so you can name them:

```ts
import type { CalendarResponse, CalendarRequest } from 'scrapercompany';

const cheapest = (cal: CalendarResponse) => Math.min(...cal.rates.map((r) => r.rate));
```

Responses are the API's JSON, typed but not validated at runtime: new API fields never break your code. Enum-valued request parameters (`market`, `currency`, ...) autocomplete the documented values but accept any string, so a newly supported market works before the SDK is upgraded. A few endpoints' response shapes are not described by the spec and are typed as `JsonObject`.

## Good to know

- ScraperCompany is an independent company. It is not affiliated with Google, Booking.com, Expedia, Hotels.com, Agoda, Tripadvisor, Airbnb, Vrbo or the other sites it collects public data from, and its APIs are not their official APIs.
- See the [status page](https://status.scrapercompany.com) and the [changelog](https://scrapercompany.com/docs/resources/changelog) for current behaviour and limits.
- Keep your key on the server. This client is meant for back-end code, not browsers.
- This package is generated from the [OpenAPI spec](https://scrapercompany.com/openapi.json) and covers all of it. If you spot a mismatch with the live API, [tell support](https://scrapercompany.com/contact).

## Links

[Website](https://scrapercompany.com) · [Docs](https://scrapercompany.com/docs) · [API reference](https://scrapercompany.com/docs/reference) · [Pricing and credits](https://scrapercompany.com/pricing) · [OpenAPI spec](https://scrapercompany.com/openapi.json) · [Status](https://status.scrapercompany.com) · [Support](https://scrapercompany.com/contact) · [Python client](https://pypi.org/project/scrapercompany/)

MIT licensed.
