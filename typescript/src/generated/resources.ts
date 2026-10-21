// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../core.js';
import type {
  JsonObject,
  AccountBillingLedgerParams,
  AccountListRequestsParams,
  AccountUsageParams,
  AgodaRequest,
  AgodaRoomsResponse,
  AgodaSearchRequest,
  AgodaSearchResponse,
  AirbnbAvailabilityCalendarRequest,
  AirbnbAvailabilityCalendarResponse,
  AirbnbCalendarRequest,
  AirbnbCalendarResponse,
  AirbnbSearchGetParams,
  AirbnbSearchRequest,
  AirbnbSearchResponse,
  AmazonReviewsRequest,
  AmazonSearchRequest,
  AppStoreAppRequest,
  AppStoreReviewsRequest,
  AppStoreSearchRequest,
  BillingLedger,
  BillingPlans,
  BillingSummary,
  BingSearchRequest,
  BookingCalendarResponse,
  BookingRequest,
  BookingReviewsRequest,
  BookingRoomsRequest,
  BookingRoomsResponse,
  BookingSearchRequest,
  BookingSearchResponse,
  CalendarJob,
  CalendarJobRequest,
  CalendarJobsGetParams,
  CalendarRequest,
  CalendarResponse,
  CareersDetectRequest,
  CareersJobsRequest,
  CompareRequest,
  CompareResponse,
  DomainSearchRequest,
  ExpediaRatesResponse,
  ExpediaRequest,
  ExpediaReviewsRequest,
  ExpediaSearchRequest,
  ExpediaSearchResponse,
  FlightsBookingRequest,
  FlightsBookingResponse,
  FlightsCalendarRequest,
  FlightsCalendarResponse,
  FlightsLocationSearchRequest,
  FlightsLocationSearchResponse,
  FlightsReturnRequest,
  FlightsReturnResponse,
  FlightsSearchRequest,
  FlightsSearchResponse,
  G2ReviewsRequest,
  GoogleAutocompleteRequest,
  GoogleHotelsPropertyRequest,
  GoogleHotelsResolveRequest,
  GoogleHotelsReviewsRequest,
  GoogleHotelsSearchRequest,
  GoogleHotelsSearchResponse,
  GoogleImagesRequest,
  GoogleJobsRequest,
  GoogleNewsRequest,
  GooglePlayAppRequest,
  GooglePlayReviewsRequest,
  GooglePlaySearchRequest,
  GoogleSearchRequest,
  GoogleShoppingRequest,
  GoogleVideosRequest,
  HostelworldRequest,
  HostelworldResponse,
  HotelsPriceResponse,
  HotelsRequest,
  HotelsReviewsRequest,
  HotelsRoomsRequest,
  HotelsRoomsResponse,
  HotelsSearchRequest,
  HotelsSearchResponse,
  IndeedJobsRequest,
  LinkedInJobRequest,
  LinkedInJobsRequest,
  MapsDetailRequest,
  MapsSearchRequest,
  MarketsResponse,
  OffersRequest,
  OffersResponse,
  OfficialEnginesResponse,
  OfficialRequest,
  OfficialResponse,
  OtaSourcesResponse,
  RequestHistoryResponse,
  RequestRecord,
  RightmoveSearchRequest,
  RoomMatrixRequest,
  RoomMatrixResponse,
  SearchRequest,
  SearchResponse,
  SerpCalendarRequest,
  SerpCalendarResponse,
  SerpGoogleHotelsRequest,
  SerpGoogleHotelsResponse,
  SerpPropertyRequest,
  SerpPropertyResponse,
  StayRequest,
  StayResponse,
  StoredRatesListParams,
  StoredRatesResponse,
  TrendsInterestRequest,
  TrendsRelatedRequest,
  TripadvisorDetailsRequest,
  TripadvisorPricesResponse,
  TripadvisorRequest,
  TripadvisorReviewsRequest,
  TripadvisorSearchRequest,
  TrustpilotReviewsRequest,
  UsageResponse,
  VrboCalendarRequest,
  VrboQuoteResponse,
  VrboRequest,
  VrboSearchRequest,
  VrboSearchResponse,
  WalmartReviewsRequest,
  WalmartSearchRequest,
  YouTubeChannelRequest,
  YouTubeCommentsRequest,
  YouTubeSearchRequest,
  YouTubeTranscriptRequest,
  YouTubeVideoRequest,
} from './types.js';


/** Google Hotels: https://scrapercompany.com/google-hotels-api */
export class GoogleHotels {
  constructor(private readonly client: Transport) {}

  /**
   * Find a property token by name.
   *
   * Resolve a hotel name to candidate property tokens.
   *
   * Verification is on by default: each candidate is checked with a calendar lookup (slower, but
   * no extra credits; a search costs 2 credits). That is the right default for onboarding: a wrong
   * token yields rates that are entirely plausible and belong to a different hotel. Turn it off
   * only when a human is going to confirm the choice anyway.
   *
   * Not a hot path — tokens are stable, so resolve once and store the result. Google rate-limits
   * search more aggressively than the calendar.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/search
   */
  findProperty(
    params: SearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<SearchResponse>> {
    return this.client.request<SearchResponse>('POST', '/v1/search', { body: params }, options);
  }

  /**
   * Price a forward horizon in one call.
   *
   * Forward horizon of nightly rates — the cheap bulk path.
   *
   * Credits: 8, plus 5 per night with `basis: mainstream` and 5 per `verify_sources` spot-check
   * (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/calendar
   */
  calendar(
    params: CalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<CalendarResponse>> {
    return this.client.request<CalendarResponse>('POST', '/v1/calendar', { body: params }, options);
  }

  /**
   * Price one explicit stay window.
   *
   * One explicit stay window. `rate` is the WHOLE-STAY figure — length of stay moves the nightly
   * price, so dividing it out would misrepresent it.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stay
   */
  stay(params: StayRequest, options?: RequestOptions): Promise<ApiResponse<StayResponse>> {
    return this.client.request<StayResponse>('POST', '/v1/stay', { body: params }, options);
  }

  /**
   * Per-OTA offers for one night.
   *
   * Per-OTA breakdown for one night. Heavier than /v1/calendar (~365 KB on the wire vs ~30 KB), so
   * use it for the dates that matter, not all of them.
   *
   * Credits: 10 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/offers
   */
  offers(params: OffersRequest, options?: RequestOptions): Promise<ApiResponse<OffersResponse>> {
    return this.client.request<OffersResponse>('POST', '/v1/offers', { body: params }, options);
  }

  /**
   * Room types by OTA, aligned on one signature.
   *
   * Room types by OTA, aligned onto a comparable signature.
   *
   * Each OTA names the same room its own way — on one property the official site and Expedia
   * shared **zero** names verbatim — so a pivot on the raw name shows every row filled by one
   * source. Rows here are keyed on a normalised signature and every cell keeps the source's own
   * wording.
   *
   * Room detail rides on Google's featured-offer blocks, which the thin variant of the page omits
   * entirely. A source with `rooms: 0` means this render carried none for it, NOT that the OTA has
   * no inventory.
   *
   * Google serves a room-less variant of the page about half the time (measured 2026-10-03, 18 of
   * 36 renders), which is why this used to come back empty so often. It now re-renders up to
   * `room_attempts` times (default 3) and keeps the first render with room detail;
   * `render.renders` is what that cost. A matrix still without rooms is `status: "no_room_detail"`
   * and is not billed.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/rooms
   */
  rooms(
    params: RoomMatrixRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<RoomMatrixResponse>> {
    return this.client.request<RoomMatrixResponse>('POST', '/v1/rooms', { body: params }, options);
  }

  /**
   * Search a destination for hotels and prices.
   *
   * One page (~20) of the properties Google Hotels lists for a destination.
   *
   * Each property carries its `property_token` (feed it to `/v1/calendar` or
   * `/v1/offers`), rating, class, amenities, images, coordinates, deal signal
   * and the lowest price for the stay, itemised into base, taxes, fees and
   * total with provenance. Vacation rentals add their seller rows. Page on with
   * `pagination.next_page_token`, resending the same body.
   *
   * One upstream call per page. Prices follow the market Google sees the request from; `warnings`
   * says when that market could not be verified.
   *
   * Credits: 4 per page of results; an empty page and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/hotels-destination-search
   */
  search(
    params: GoogleHotelsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<GoogleHotelsSearchResponse>> {
    return this.client.request<GoogleHotelsSearchResponse>('POST', '/v1/hotels/search', { body: params }, options);
  }

  /**
   * google_hotels destination search, drop-in.
   *
   * Drop-in for the standard SERP API `engine=google_hotels`.
   *
   * Same request names and response hierarchy (`search_parameters`,
   * `search_information`, `properties[]`, `brands[]`, `pagination`).
   * Extracted prices are exact floats rather than rounded integers, and each
   * property adds `prices[]` where Google attached seller rows. Filters this
   * source cannot honour are refused with 422 instead of being ignored.
   *
   * Credits: 4 per page of results; an empty page and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/serp-google-hotels
   */
  serpSearch(
    params: SerpGoogleHotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<SerpGoogleHotelsResponse>> {
    return this.client.request<SerpGoogleHotelsResponse>('POST', '/v1/serp/google_hotels', { body: params }, options);
  }

  /**
   * One property's details record: name, address, phone.
   *
   * The address-bearing render for one property token.
   *
   * The search card omits the mailing address; pinning the token answers
   * with the details widget, parsed like any property card: name, mailing
   * address, phone, rating, review count, class, times. Use it to confirm a
   * `/v1/hotels/search` result is the property you meant before targeting it
   * with rate or review calls. The stay dates it prices are transport for
   * this call and not its answer.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-property
   */
  propertyDetails(
    params: GoogleHotelsPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/hotels/property', { body: params }, options);
  }

  /**
   * Find properties by name and place, with addresses.
   *
   * Look up a hotel by name and place, identify it by address.
   *
   * Runs the destination search for `q` (name plus city, region or country;
   * `gl` biases the market), then fetches each of the top `limit`
   * candidates' details record to attach the mailing address and phone. The
   * answer lists the properties with their `property_token`, ready for
   * `/v1/calendar`, `/v1/offers` and `/v1/hotels/reviews`, so the lookup
   * happens once and the token is stored.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-resolve
   */
  resolve(
    params: GoogleHotelsResolveRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/hotels/resolve', { body: params }, options);
  }

  /**
   * Guest reviews, aggregated by provider.
   *
   * Google Hotels guest reviews for one property token.
   *
   * Google mixes its own reviews with Tripadvisor's, Priceline's and others'; each row names its
   * `provider` and keeps that provider's rating scale (5 for Google/Tripadvisor, 10 for Priceline)
   * rather than a silently renormalised one. Ten reviews per page; `pages` follows Google's
   * continuation token, and `next_page_token` continues past that.
   *
   * Credits: 2 per page fetched (`pages` 1-10; failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-hotels-reviews
   */
  reviews(
    params: GoogleHotelsReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/hotels/reviews', { body: params }, options);
  }

  /**
   * google_hotels_property, drop-in.
   *
   * Drop-in shape for the standard SERP API google_hotels_property.
   *
   * Repointing an existing integration is a base-URL change. `extracted_price` is populated where
   * SERP API may omit it, and prices are exact floats rather than rounded integers.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/serp-google-hotels-property
   */
  serpProperty(
    params: SerpPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<SerpPropertyResponse>> {
    return this.client.request<SerpPropertyResponse>('POST', '/v1/serp/google_hotels_property', { body: params }, options);
  }

  /**
   * Horizon sweep in the standard SERP API parameter style.
   *
   * No SERP API equivalent — a whole forward horizon in one call.
   *
   * Other SERP APIs bill one request per stay date; this returns ~330 nights in a single ~105 KB
   * response. `extracted_price_before_taxes` uses the standard SERP API base-plus-mandatory-fees
   * basis; `extracted_price_base` and `fees` preserve the itemised values.
   *
   * Credits: 8 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/serp-google-hotels-calendar
   */
  serpCalendar(
    params: SerpCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<SerpCalendarResponse>> {
    return this.client.request<SerpCalendarResponse>('POST', '/v1/serp/google_hotels_calendar', { body: params }, options);
  }
}

/** Google Flights: https://scrapercompany.com/google-flights-api */
export class GoogleFlights {
  constructor(private readonly client: Transport) {}

  /**
   * Google Flights search for itineraries.
   *
   * Every itinerary Google Flights offers, with per-segment detail.
   *
   * One shopping RPC (~0.3 s, ~185 KB for a typical one-way):
   * Google's best and other flights, flight numbers, operating carrier,
   * aircraft, legroom, amenities, layovers, emissions, bags included, price
   * insights and a Google Flights link per itinerary. Round trips and
   * multi-city return the first leg's options with a `departure_token` for
   * `/v1/serp/google_flights_return`; complete itineraries carry a
   * `booking_token` for `/v1/serp/google_flights_booking`.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights
   */
  search(
    params: FlightsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<FlightsSearchResponse>> {
    return this.client.request<FlightsSearchResponse>('POST', '/v1/serp/google_flights', { body: params }, options);
  }

  /**
   * Google Flights return or next-leg options.
   *
   * The return flights for a chosen outbound (or the next multi-city leg).
   *
   * SerpApi's `departure_token` flow: pass the `departure_token` of an itinerary from
   * `/v1/serp/google_flights`. Prices are for the whole trip, as Google shows them. Last-leg
   * options carry a `booking_token`.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights-return
   */
  returnFlights(
    params: FlightsReturnRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<FlightsReturnResponse>> {
    return this.client.request<FlightsReturnResponse>('POST', '/v1/serp/google_flights_return', { body: params }, options);
  }

  /**
   * Google Flights booking options for an itinerary.
   *
   * Who sells the itinerary and for how much (SerpApi `booking_options`).
   *
   * Airline direct and OTAs, each with price, fare name and rules, bag fees, the seller's
   * local-currency price and Google's click-through as both a POST form (`booking_request`) and a
   * GET link (`booking_url`). Google gathers seller prices while the request is open: expect 3-12
   * s.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights-booking
   */
  bookingOptions(
    params: FlightsBookingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<FlightsBookingResponse>> {
    return this.client.request<FlightsBookingResponse>('POST', '/v1/serp/google_flights_booking', { body: params }, options);
  }

  /**
   * Resolve a city or airport to IATA codes.
   *
   * Google Flights' own autocomplete: airports, cities (with their airports) and regions for a
   * name. A city's `id` (`/m/...`) is accepted as `departure`/`arrival` by
   * `/v1/serp/google_flights`. ~0.1 s; repeated queries are served from a 6-hour cache.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights-locations
   */
  locations(
    params: FlightsLocationSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<FlightsLocationSearchResponse>> {
    return this.client.request<FlightsLocationSearchResponse>('POST', '/v1/serp/google_flights_location_search', { body: params }, options);
  }

  /**
   * Google Flights date-grid pricing.
   *
   * Google Flights calendar/date-grid pricing.
   *
   * Similar to the standard SERP API google_flights_calendar. Returns cheapest prices across a
   * date range for flexible-date comparison.
   *
   * Credits: 6 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights-calendar
   */
  calendar(
    params: FlightsCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<FlightsCalendarResponse>> {
    return this.client.request<FlightsCalendarResponse>('POST', '/v1/serp/google_flights_calendar', { body: params }, options);
  }
}

/** Booking.com: https://scrapercompany.com/booking-com-api */
export class Booking {
  constructor(private readonly client: Transport) {}

  /**
   * Find a Booking.com slug by hotel name.
   *
   * Resolve a hotel name to Booking.com's country/slug identifier.
   *
   * Add `city` whenever possible. A slug is stable, so search once during onboarding and store
   * `recommended_match` for calendar and room calls. It is null when only weak or ambiguous
   * candidates were found; `matches` remains available for manual review.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-search
   */
  search(
    params: BookingSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<BookingSearchResponse>> {
    return this.client.request<BookingSearchResponse>('POST', '/v1/ota/booking/search', { body: params }, options);
  }

  /**
   * Price calendar — 61 dates per call.
   *
   * Booking.com forward horizon — 61 dates per call.
   *
   * `price` is the hotel's undiscounted base rate per night, before Booking
   * promotions and excluding taxes and charges, not the payable rate. It
   * equals the crossed-out price only on hotels running a Late Escape Deal
   * (OYO Red Hill Chennai, 2026-10-17: calendar 3,323 INR = crossed-out
   * 3,322.57 vs 1,196 INR payable + 93.81 taxes and charges); other deals
   * strike through a lower figure. For payable prices and parity use
   * `POST /v1/ota/booking/rooms`; use this for availability and trend.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-calendar
   */
  calendar(
    params: BookingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<BookingCalendarResponse>> {
    return this.client.request<BookingCalendarResponse>('POST', '/v1/ota/booking', { body: params }, options);
  }

  /**
   * Guest reviews from the property page's own query document.
   *
   * Booking.com guest reviews for one property slug.
   *
   * The bootstrap is the same WAF-cleared page fetch the calendar uses; it yields the CSRF token
   * plus the numeric ids the reviews query needs. Ratings are 0-10; each review keeps the guest,
   * their country, the room type, the stay dates, and the property's reply. `text` filters by
   * keyword server-side. That answer is billed like any other: only a reply with nothing in it is
   * free.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-reviews
   */
  reviews(
    params: BookingReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/booking/reviews', { body: params }, options);
  }

  /**
   * Room types and rate plans.
   *
   * Booking.com room types and rate plans for one stay window.
   *
   * Fills the gap left by `/v1/rooms`: Google's entity page frequently carries no room detail for
   * the Booking.com row, so this goes to Booking directly.
   *
   * Prices come from the property page's room grid, enriched with room size and occupancy when
   * Booking.com provides them.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-rooms
   */
  rooms(
    params: BookingRoomsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<BookingRoomsResponse>> {
    return this.client.request<BookingRoomsResponse>('POST', '/v1/ota/booking/rooms', { body: params }, options);
  }
}

/** Expedia: https://scrapercompany.com/expedia-api */
export class Expedia {
  constructor(private readonly client: Transport) {}

  /**
   * Find an Expedia property id by hotel name.
   *
   * Resolve a hotel name to Expedia's numeric property identifier.
   *
   * Uses Expedia's own typeahead (one small request). Add `city`
   * to disambiguate brands, then store `recommended_match.property_id` for
   * `POST /v1/ota/expedia`. It is null when only weak or ambiguous candidates
   * were found. Expedia ids match Hotels.com's for newer properties only.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/expedia-search
   */
  search(
    params: ExpediaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<ExpediaSearchResponse>> {
    return this.client.request<ExpediaSearchResponse>('POST', '/v1/ota/expedia/search', { body: params }, options);
  }

  /**
   * Rooms, rate plans and headline for one stay window.
   *
   * Expedia's own rooms and rate plans.
   *
   * One request per stay. Each offer has the upstream
   * stay `total` (Expedia labels it "Total with taxes and fees"), the upstream
   * `nightly` price before taxes, `taxes_and_fees` derived from the two (see
   * its provenance), cancellation terms read from the policy selector, and
   * the payment model. `available` is false with Expedia's own
   * `unavailable_reason` when the stay cannot be booked as asked - a minimum
   * stay, for instance. That answer is billed like any other: only a reply
   * with nothing in it is free.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/expedia-rates
   */
  rates(
    params: ExpediaRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<ExpediaRatesResponse>> {
    return this.client.request<ExpediaRatesResponse>('POST', '/v1/ota/expedia', { body: params }, options);
  }

  /**
   * Guest reviews for one property, newest first.
   *
   * Expedia guest reviews via the site's own registered reviews query.
   *
   * One request, no cookies, with the same retries as search and rates. Ratings are 0-10 parsed
   * from the upstream score label; the "Verified review" disclaimer and "Liked: …" themes ride in
   * `labels`, exactly as Expedia publishes them. Page by `start_index += size`.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/expedia-reviews
   */
  reviews(
    params: ExpediaReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/expedia/reviews', { body: params }, options);
  }
}

/** Hotels.com: https://scrapercompany.com/hotels-com-api */
export class HotelsCom {
  constructor(private readonly client: Transport) {}

  /**
   * Find a Hotels.com property id by hotel name.
   *
   * Resolve a hotel name to Hotels.com's numeric property identifier.
   *
   * This uses Hotels.com's lightweight typeahead response. Add `city` to disambiguate common
   * brands, then store `recommended_match.property_id` for headline-price and room calls. It is
   * null when only weak or ambiguous candidates were found.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-search
   */
  search(
    params: HotelsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<HotelsSearchResponse>> {
    return this.client.request<HotelsSearchResponse>('POST', '/v1/ota/hotels/search', { body: params }, options);
  }

  /**
   * Headline price for one stay window.
   *
   * Hotels.com headline price for one stay window.
   *
   * One small request.
   * `price_per_night` is the sticky bar's lead price, as it always was; on
   * the US and DE points-of-sale that is the stay total including taxes and
   * fees, so `price_per_night_is` says which it is and `total`/`nightly`
   * carry the labelled figures. An unbookable stay is `available: false`
   * with Hotels.com's own `unavailable_reason`, billed like any other
   * answer; only a reply with nothing in it is free.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-price
   */
  price(
    params: HotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<HotelsPriceResponse>> {
    return this.client.request<HotelsPriceResponse>('POST', '/v1/ota/hotels', { body: params }, options);
  }

  /**
   * Guest reviews for one property, newest first.
   *
   * Hotels.com guest reviews via the site's own registered reviews query.
   *
   * The same registered query Expedia answers, POSTed to the Hotels.com
   * host with the Hotels.com point-of-sale. One POST, no browser; page by
   * `start_index += size`.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-com-reviews
   */
  reviews(
    params: HotelsReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/hotels/reviews', { body: params }, options);
  }

  /**
   * Room types and rate plans.
   *
   * Hotels.com room types and rate plans for one stay window.
   *
   * One request: the same document as
   * `/v1/ota/hotels` with the room grid included. Each rate plan keeps its
   * `price` (the card's lead price; on the US and DE points-of-sale the stay
   * total including taxes and fees) and adds the labelled `total` and
   * `nightly`, a derived `taxes_and_fees`, the payment model and the
   * inventory source.
   *
   * ~100-200 KB against ~6 KB for the headline price, so use it on the dates that matter rather
   * than sweeping a horizon.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-rooms
   */
  rooms(
    params: HotelsRoomsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<HotelsRoomsResponse>> {
    return this.client.request<HotelsRoomsResponse>('POST', '/v1/ota/hotels/rooms', { body: params }, options);
  }
}

/** Agoda: https://scrapercompany.com/agoda-api */
export class Agoda {
  constructor(private readonly client: Transport) {}

  /**
   * Find an Agoda property id by hotel name.
   *
   * Resolve a hotel name to Agoda's numeric property identifier.
   *
   * This uses Agoda's lightweight guest-facing suggestion endpoint. Add `city` to disambiguate
   * common brands, then store `recommended_match.property_id` for room and rate-plan calls. It is
   * null when only weak or ambiguous candidates were found.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/agoda-search
   */
  search(
    params: AgodaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<AgodaSearchResponse>> {
    return this.client.request<AgodaSearchResponse>('POST', '/v1/ota/agoda/search', { body: params }, options);
  }

  /**
   * Rooms and rate plans for one night.
   *
   * Agoda: every room type and rate plan for one stay window.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/agoda-rooms
   */
  rooms(params: AgodaRequest, options?: RequestOptions): Promise<ApiResponse<AgodaRoomsResponse>> {
    return this.client.request<AgodaRoomsResponse>('POST', '/v1/ota/agoda', { body: params }, options);
  }
}

/** Tripadvisor: https://scrapercompany.com/tripadvisor-api */
export class Tripadvisor {
  constructor(private readonly client: Transport) {}

  /**
   * Find a Tripadvisor locationId by name.
   *
   * **Not available yet.** Tripadvisor name search is not implemented in the current release: this operation always returns `502` with `{"detail": "TripadvisorError"}` (not charged). Take the `locationId` from the hotel's Tripadvisor URL instead — the digits after `-d` in `/Hotel_Review-g{geoId}-d{locationId}-...` — and pass it to `POST /v1/ota/tripadvisor`. The 200 example below shows the planned response shape.
   *
   * Resolve a hotel, restaurant or attraction name to Tripadvisor's locationId.
   *
   * Uses Tripadvisor's own typeahead after a one-request session warmup -
   * without a browser, ~1-10 KB. `types` picks the kinds of place (hotels by
   * default; any of `hotel`, `restaurant`, `attraction`) and every match
   * carries its `type` and `geo_id`. Add `city` to rank same-name places
   * elsewhere lower, then store `recommended_match.location_id` for
   * `/v1/ota/tripadvisor/reviews` (any type) or `POST /v1/ota/tripadvisor`
   * (hotels). It is null when only weak or ambiguous candidates were found.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripadvisor-search
   */
  search(
    params: TripadvisorSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/tripadvisor/search', { body: params }, options);
  }

  /**
   * Metasearch prices for one stay window.
   *
   * Tripadvisor metasearch: aggregated offers from multiple providers.
   *
   * Returns prices from Booking, Hotels.com, Expedia, and other providers as aggregated by
   * Tripadvisor, for exactly the stay asked: the reply echoes the stay it priced and a different
   * one is refused (503), never returned. Each offer's lead `price` means what its `pricing_mode`
   * says - nightly or whole stay, before or after taxes, which Tripadvisor chooses per hotel - and
   * `total` is the all-in stay total. `property.price_per_night` is the cheapest offer's nightly
   * price before taxes.
   *
   * Name the hotel by `location_id`, any Tripadvisor hotel page `url`, or
   * `name` (+ `city`); `resolved` echoes the location used. A name with no
   * single confident match answers 404 with `candidates`, uncharged.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripadvisor-prices
   */
  prices(
    params: TripadvisorRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<TripadvisorPricesResponse>> {
    return this.client.request<TripadvisorPricesResponse>('POST', '/v1/ota/tripadvisor', { body: params }, options);
  }

  /**
   * Guest reviews, newest first as the site orders them.
   *
   * Tripadvisor reviews for one hotel, restaurant or attraction.
   *
   * Name it by `location_id`, any Tripadvisor page `url`, or `name` (+ `city`, narrowed by
   * `types`); `resolved` echoes the location used and its `type`. A name with no single confident
   * match answers 404 with `candidates`, uncharged.
   *
   * **Standard paging**: one persisted-query request through the session warmup
   * pricing uses. Ratings are 0-5; each review keeps the author, trip type,
   * stay or visit date, management reply and language. Page by `offset += limit`.
   * Tripadvisor's backend serves 20 reviews per upstream page, and each page
   * is 1 credit: up to 20 reviews cost 1, `limit=30` 2 (settled for the
   * pages fetched).
   *
   * **Bulk fetch**: set `max_reviews` to fetch multiple pages in parallel
   * (15 at a time by default). For a place with
   * ~1700 reviews, bulk completes in ~6-7 seconds vs. 30+ seconds serial.
   * 1 credit per upstream page that returned reviews (20 reviews each, so
   * 1700 reviews = 85 credits), at most 200 pages (4,000 reviews) per request.
   * A request that returns no reviews is not charged.
   *
   * **Incremental refresh**: set `since_date` (ISO date YYYY-MM-DD) to stop
   * fetching once older reviews are reached. For daily refresh, usually one
   * upstream page (20 reviews).
   *
   * Results are deduplicated by `review_id` and returned newest first (or Tripadvisor's "Detailed
   * reviews" order with `sort=detailed`). Warnings list any failed pages in bulk mode.
   *
   * **Filters** (applied upstream, so `total` counts the matches and every
   * mode pages through matching reviews only): `ratings`,
   * `traveler_types`, `keyword`, `language`.
   *
   * Each review also carries `reviewer` (id, username, profile URL,
   * contributions, helpful votes, verified, hometown), `photos`,
   * `sub_ratings`, `machine_translated` with `original_language`,
   * `submitted_at`, `tips`, `pinned` and `management_reply_role`.
   *
   * Credits: 1 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripadvisor-reviews
   */
  reviews(
    params?: TripadvisorReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/tripadvisor/reviews', { body: params }, options);
  }

  /**
   * Details of a hotel, restaurant or attraction.
   *
   * Tripadvisor details for one hotel, restaurant or attraction.
   *
   * Name it by `location_id`, any Tripadvisor page `url`, or `name` (+ `city`, narrowed by
   * `types`); `resolved` echoes the location used. A name with no single confident match answers
   * 404 with `candidates`, and an unknown id 404, both uncharged.
   *
   * Returns name, type, address (and its parts), coordinates, rating and review count, the
   * **rating breakdown** (count per star, from Tripadvisor's own rating filter), **sub-ratings**
   * (hotels: value, rooms, location, cleanliness, service, sleep quality; restaurants: food,
   * service, value, atmosphere; averaged over the newest 20 reviews that rated them, see
   * `sub_ratings_basis`), ranking, awards, hotel class, cuisines, category and subcategories,
   * tags, amenities, price level and range, phone, website, email, hours, fee, neighborhoods, the
   * geo hierarchy, the description and photos (the main photo plus recent review photos). Review
   * keywords and Tripadvisor's AI review summary are not exposed by the requests this uses, so
   * they are not returned.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripadvisor-details
   */
  details(
    params?: TripadvisorDetailsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/tripadvisor/details', { body: params }, options);
  }
}

/** Hostelworld: https://scrapercompany.com/apis */
export class Hostelworld {
  constructor(private readonly client: Transport) {}

  /**
   * Rooms and rate plans for one stay window.
   *
   * Hostelworld: every dorm bed and private room with rate plans.
   *
   * Currency is NOT selectable — Hostelworld returns the property's native currency (typically GBP
   * for UK hostels). Per-bed pricing for dorms, per-room pricing for privates.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hostelworld-rooms
   */
  rooms(
    params: HostelworldRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<HostelworldResponse>> {
    return this.client.request<HostelworldResponse>('POST', '/v1/ota/hostelworld', { body: params }, options);
  }
}

/** Airbnb: https://scrapercompany.com/airbnb-api */
export class Airbnb {
  constructor(private readonly client: Transport) {}

  /**
   * Airbnb search, SERP-compatible.
   *
   * Search Airbnb with the standard SERP API request names and response hierarchy.
   *
   * Each call runs one live Airbnb search. Use
   * `next_page_token` from the response for the next page. The same engine is
   * also available at the standard SERP API GET-style `/api/v1/search?engine=airbnb`.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/airbnb-search
   */
  search(
    params?: AirbnbSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<AirbnbSearchResponse>> {
    return this.client.request<AirbnbSearchResponse>('POST', '/v1/serp/airbnb', { body: params }, options);
  }

  /**
   * SERP API GET drop-in: airbnb, google_autocomplete, google_images, google_videos.
   *
   * Drop-in GET endpoint for existing SERP API integrations.
   *
   * Keep ``engine``, every existing query parameter and either the
   * ``api_key`` query credential or Bearer token; only replace the origin.
   * ``engine=airbnb`` takes the parameters listed here. ``engine=
   * google_autocomplete``, ``google_images`` and ``google_videos`` take
   * the standard SERP API parameter names for those engines (validated by the same
   * models as ``POST /v1/google/autocomplete``, ``/images``, ``/videos``)
   * and answer the same body; each costs what its POST route costs.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/airbnb-search-get
   */
  searchGet(
    params?: AirbnbSearchGetParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<AirbnbSearchResponse>> {
    return this.client.request<AirbnbSearchResponse>('GET', '/api/v1/search', { query: params }, options);
  }

  /**
   * Priced Airbnb nightly calendar.
   *
   * Day-by-day availability for 1-12 months with Airbnb's own quoted prices.
   *
   * One upstream call returns availability, min/max nights and check-in / check-out rules. With
   * `price_nights` = `sample` or `all`, each priced date is the check-in of a real quoted stay
   * (`stay_nights`, default the date's minimum stay) from the query the listing page's booking
   * sidebar runs: the nightly figure, taxes, discounts and total the guest would see.
   *
   * Credits: 12, plus 1 per night actually priced (at most 92, so at most 104 a call); refused,
   * failed and unsampled nights and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/airbnb-calendar
   */
  calendar(
    params: AirbnbCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<AirbnbCalendarResponse>> {
    return this.client.request<AirbnbCalendarResponse>('POST', '/v1/airbnb/calendar', { body: params }, options);
  }

  /**
   * Airbnb availability calendar, SERP-compatible, with prices.
   *
   * The standard SERP API `airbnb_property_availability_calendar`, field for field.
   *
   * `property_id`, `start_month`, `start_year`, `months` and `airbnb_domain`
   * keep the standard SERP API names and defaults, and every day keeps `date`,
   * `is_available`, `is_available_for_checkin`, `is_available_for_checkout`,
   * `is_bookable`, `min_nights` and `max_nights`. The standard shape has no prices;
   * set `price_nights` to add a `price` object to priced days (The standard SERP API Airbnb search price vocabulary). The default `none` costs 12 credits.
   *
   * Credits: 12 with the default `price_nights: none`; with `sample` or `all`, plus 1 per night
   * actually priced (at most 92). Failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/serp-airbnb-calendar
   */
  availabilityCalendar(
    params: AirbnbAvailabilityCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<AirbnbAvailabilityCalendarResponse>> {
    return this.client.request<AirbnbAvailabilityCalendarResponse>('POST', '/v1/serp/airbnb_property_availability_calendar', { body: params }, options);
  }
}

/** Vrbo: https://scrapercompany.com/vrbo-api */
export class Vrbo {
  constructor(private readonly client: Transport) {}

  /**
   * Vacation-rental listings with stay prices.
   *
   * Search Vrbo by destination and dates.
   *
   * Returns Vrbo's recommended listings with the numeric `property_id` that
   * `POST /v1/ota/vrbo` quotes, the listing id and URL, and Vrbo's own nightly
   * and stay prices. One request returns up to 50 listings.
   * Page past the first 50 with `offset` (`limit=50, offset=50` is page two).
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vrbo-search
   */
  search(
    params: VrboSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<VrboSearchResponse>> {
    return this.client.request<VrboSearchResponse>('POST', '/v1/ota/vrbo/search', { body: params }, options);
  }

  /**
   * Stay quote for one vacation rental.
   *
   * A Vrbo stay quote: nightly and total price, fees and payment model.
   *
   * The total is Vrbo's own figure and `fees_included` repeats its "All fees
   * included" label; cleaning and service fees and taxes are not itemised by
   * Vrbo for this request, so they are not invented here. A stay Vrbo
   * will not sell as asked (minimum stay, dates taken) returns
   * `available: false` with Vrbo's reason, billed like any other answer.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vrbo-quote
   */
  quote(params: VrboRequest, options?: RequestOptions): Promise<ApiResponse<VrboQuoteResponse>> {
    return this.client.request<VrboQuoteResponse>('POST', '/v1/ota/vrbo', { body: params }, options);
  }

  /**
   * Per-date availability and stay rules for one rental.
   *
   * Vrbo's own calendar for one listing: 12 months by default (up to 24).
   *
   * Each date says whether it is `available`, whether a stay may start
   * (`checkin_allowed`) or end (`checkout_allowed`) on it with Vrbo's reason
   * when not (`checkin_rule`: `not_available`, `min_prior_notification`,
   * `changeover_exclusion`, ...), and the minimum and maximum stay starting
   * that day. An unavailable date is only that: Vrbo does not say whether a
   * guest booked it or the owner blocked it.
   *
   * One request. `include_prices=true` uses the date
   * picker's data instead and adds its nightly figure per date, labelled
   * `indicative`: those prices are not quotes and do not match
   * `POST /v1/ota/vrbo` for the same stay.
   *
   * Answers are cached for 3 hours (`meta.cached`). 3 credits (5 with
   * `include_prices` or more than 12 months); a `listing_id` or `url` adds 24
   * the first time it is resolved. Failures are free.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vrbo-calendar
   */
  calendar(
    params?: VrboCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/ota/vrbo/calendar', { body: params }, options);
  }
}

/** Official hotel sites (direct rates): https://scrapercompany.com/hotel-direct-rates-api */
export class Official {
  constructor(private readonly client: Transport) {}

  /**
   * Supported booking engines and their cost.
   *
   * Which booking engines can be scraped, and what each costs.
   *
   * Published because the spread is large — 0.2 s and no browser for SiteMinder against ~7 s and a
   * browser per query for DerbySoft — and a caller batching a sweep should be able to plan around
   * it.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/official-engines
   */
  engines(options?: RequestOptions): Promise<ApiResponse<OfficialEnginesResponse>> {
    return this.client.request<OfficialEnginesResponse>('GET', '/v1/official/engines', {}, options);
  }

  /**
   * Rates from the hotel's own booking engine.
   *
   * Rates from the hotel's own booking engine.
   *
   * The hotel website is resolved to its booking page, then its booking engine is
   * detected automatically. The caller never chooses a vendor.
   * Every rate carries `access_type` and the loyalty fields
   * (`loyalty_program`, `points`, `cash_component`,
   * `member_discount_vs_public`); the response's `loyalty` object summarises
   * public vs member vs points for the property. Chain rates also carry the
   * brand's own `rate_code`, a normalised `rate_category` (`bar`, `rack`,
   * `advance_purchase`, `member`, `points`, `package`, `promo`,
   * `qualified`, `unknown`) with its `rate_category_source`, and
   * `refundable` / `meal_plan` where the brand states them; every other
   * engine is labelled from its rate names.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/official
   */
  rates(params: OfficialRequest, options?: RequestOptions): Promise<ApiResponse<OfficialResponse>> {
    return this.client.request<OfficialResponse>('POST', '/v1/official', { body: params }, options);
  }
}

/** Cross-source comparison: https://scrapercompany.com/use-cases/rate-parity-monitoring */
export class Ota {
  constructor(private readonly client: Transport) {}

  /**
   * What each source supports, and what it costs.
   *
   * What each OTA can actually answer.
   *
   * Published because the three are not interchangeable — one returns a whole horizon, the others
   * one date; only Agoda breaks out rooms — and a caller should pick on capability rather than by
   * trial and error.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ota-sources
   */
  sources(options?: RequestOptions): Promise<ApiResponse<OtaSourcesResponse>> {
    return this.client.request<OtaSourcesResponse>('GET', '/v1/ota/sources', {}, options);
  }

  /**
   * Rate parity across Booking, Hotels.com, Agoda and Expedia.
   *
   * Fan out across every source given an identifier.
   *
   * Fail-soft per source: this returns 200 with per-source status even when one OTA is blocked,
   * because losing three good answers to one bad one is worse than a partial result the caller can
   * see. `comparison.comparable` is false for a single priced source, mixed currencies or mixed
   * price bases; those minima and spreads are not calculated.
   *
   * Credits: 30 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ota-compare
   */
  compare(params: CompareRequest, options?: RequestOptions): Promise<ApiResponse<CompareResponse>> {
    return this.client.request<CompareResponse>('POST', '/v1/ota/compare', { body: params }, options);
  }
}

/** Calendar batch jobs: https://scrapercompany.com/use-cases/competitor-rate-shopping */
export class CalendarJobs {
  constructor(private readonly client: Transport) {}

  /**
   * Submit a durable calendar batch.
   *
   * Persist before returning 202; execution can survive API restarts.
   *
   * Credits: each succeeded item is priced like POST /v1/calendar, surcharges included (8 for a
   * default item); failed items are free
   *
   * @see https://scrapercompany.com/docs/reference/jobs-create
   */
  submit(params: CalendarJobRequest, options?: RequestOptions): Promise<ApiResponse<CalendarJob>> {
    return this.client.request<CalendarJob>('POST', '/v1/jobs', { body: params, idempotent: true }, options);
  }

  /**
   * Poll a calendar batch and its per-item status.
   *
   * Poll a batched calendar job and read each item's status.
   *
   * A submitted job (`POST /v1/jobs`) returns immediately with a job id; this is how you learn the
   * outcome. Each item reports its own status, so one failed property does not hide the ones that
   * succeeded. Results are omitted unless `include_results` is set. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/jobs-get
   */
  get(
    jobId: string,
    params?: CalendarJobsGetParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<CalendarJob>> {
    return this.client.request<CalendarJob>('GET', `/v1/jobs/${encodeURIComponent(jobId)}`, { query: params }, options);
  }
}

/** Google Search, News, Images and Videos: https://scrapercompany.com/google-search-api */
export class GoogleSearch {
  constructor(private readonly client: Transport) {}

  /**
   * Google News results or section headlines.
   *
   * One page (up to 100) of Google News results.
   *
   * This is Google's own published RSS wire — the same feed reader apps
   * consume — so it carries the feed's semantics: newest first, one page per
   * request, a `when:` freshness operator instead of a date range, and
   * `link` values that are Google's canonical redirects to the publisher.
   * `q` searches; `topic` reads a section feed; with neither the edition's
   * top stories answer.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/news
   */
  news(params?: GoogleNewsRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/news', { body: params }, options);
  }

  /**
   * Google organic results with PAA and AI overview.
   *
   * One rendered page of Google web results.
   *
   * Google serves a JavaScript shell to plain HTTP, so this renders the page
   * in a real browser — seconds per call, the honest cost of the flagship.
   * The answer carries the organic list, the People Also Ask questions (the
   * questions only: answers load on expansion and are not in the DOM), the
   * AI Overview text when Google generates one, and related searches.
   * `link` is Google's `/goto` redirect unless `resolve=true`, which follows
   * each one (one HTTP request per result). `location` (a canonical place
   * name such as `Austin,Texas,United States`) or a raw `uule` localizes the
   * results to a city; set `gl` to the place's country.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-search
   */
  search(params: GoogleSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google/search', { body: params }, options);
  }

  /**
   * Google search-box suggestions for a partial query.
   *
   * The suggestions Google's search box offers for `q`.
   *
   * One plain-HTTP call to Google's own suggest endpoint (~1 KB, typically
   * under 0.3 s) — no browser. Each suggestion carries its `value`; the
   * default `chrome` client adds Google's `type` (`QUERY`, `NAVIGATION`)
   * and `relevance` score, and `gws-wiz` adds entity `title`, `description`
   * and `thumbnail`. Same request and response names as the standard SERP API `google_autocomplete`; also served at
   * `GET /api/v1/search?engine=google_autocomplete`. An empty answer is not
   * charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-autocomplete
   */
  autocomplete(
    params: GoogleAutocompleteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google/autocomplete', { body: params }, options);
  }

  /**
   * Google Images results with original URLs and sizes.
   *
   * One page (up to 100) of Google Images results.
   *
   * Google serves a JavaScript shell to plain HTTP, so this renders the
   * images grid in a real browser — seconds per call. Each image carries
   * the page `title`, the `source` page (`name`, `link`), the `original`
   * image (`link`, `width`, `height`) and Google's `thumbnail`, plus the
   * refinement `suggestions` and `related_searches` Google showed.
   * The standard SERP API filter names (`size`, `color`, `image_type`, `time_period`,
   * `usage_rights`, `aspect_ratio`, `safe`) map to Google's own `tbs`
   * codes; `location`/`uule` localize. Also served at
   * `GET /api/v1/search?engine=google_images`.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-images
   */
  images(params: GoogleImagesRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google/images', { body: params }, options);
  }

  /**
   * Google Videos results with channel, length and date.
   *
   * One rendered page (~10) of Google Videos results.
   *
   * Google serves a JavaScript shell to plain HTTP, so this renders the
   * videos tab in a real browser — seconds per call. Each video carries
   * `title`, `link` (the YouTube URL directly; Google's `/goto` redirect
   * for other platforms unless `link="resolved"`), `displayed_link`,
   * `snippet`, `length`, `source`, `channel`, `date` (Google's text: "May
   * 12, 2026" or "4 days ago"), the base64 `thumbnail` and any
   * `key_moments`. The standard SERP API `duration`, `time_period`, `quality`,
   * `captioned` and `safe` filters apply; `location`/`uule` localize. Also
   * served at `GET /api/v1/search?engine=google_videos`.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-videos
   */
  videos(params: GoogleVideosRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google/videos', { body: params }, options);
  }
}

/** Bing: https://scrapercompany.com/serp-api */
export class Bing {
  constructor(private readonly client: Transport) {}

  /**
   * Bing organic web search over plain HTTP.
   *
   * One page of Bing organic results, up to 35 per request.
   *
   * Bing answers plain HTTP with no JS and no tokens. Each result keeps the title, the destination
   * URL (Bing's click tracker is decoded back to the destination; an undecodable tracker is
   * returned as-is rather than dropped), the display URL and the snippet. `related_searches`
   * carries Bing's own refinement suggestions when the page shows them.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bing-search
   */
  search(params: BingSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/bing/search', { body: params }, options);
  }
}

/** Google Maps: https://scrapercompany.com/google-maps-api */
export class GoogleMaps {
  constructor(private readonly client: Transport) {}

  /**
   * Places matching a Maps query.
   *
   * One page of Google Maps place cards.
   *
   * `q` is whatever the Maps search box takes — a business name, a
   * category in a place, a landmark. Each card carries name, address,
   * coordinates, rating, phone, website, category and the `place_token`
   * the detail call keys off. The review count is only on the detail
   * record.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/maps-search
   */
  search(params: MapsSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/maps/search', { body: params }, options);
  }

  /**
   * One place's detail record.
   *
   * One place's detail card: the search fields plus the review count.
   *
   * Token and name come from the same `POST /v1/maps/search` row — the token pin answers only when
   * the query names the same place.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/maps-detail
   */
  detail(params: MapsDetailRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/maps/detail', { body: params }, options);
  }
}

/** Google Trends: https://scrapercompany.com/google-trends-api */
export class GoogleTrends {
  constructor(private readonly client: Transport) {}

  /**
   * Interest over time for a keyword.
   *
   * Google Trends interest over time, one 0-100 timeline.
   *
   * Values are relative to the keyword's own peak in the window (100 =
   * busiest point) — not absolute volume, exactly as Google's charts state.
   * `time_range` uses Google's own grammar.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/trends-interest
   */
  interest(
    params: TrendsInterestRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/trends/interest', { body: params }, options);
  }

  /**
   * Related queries: top and rising.
   *
   * Google Trends related queries, split top and rising.
   *
   * Top values are 0-100 relative to the top query; rising values are growth percentages, and
   * above 5000% Google answers "Breakout", carried as `breakout: true` with a null value.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/trends-related
   */
  related(
    params: TrendsRelatedRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/trends/related', { body: params }, options);
  }
}

/** Google Shopping: https://scrapercompany.com/serp-api */
export class GoogleShopping {
  constructor(private readonly client: Transport) {}

  /**
   * Google Shopping products for a query.
   *
   * One rendered page of Google Shopping cards (~10 per page).
   *
   * Google serves a JavaScript shell to plain HTTP, so this renders the shopping SERP in a real
   * browser — seconds per call. Each card carries the title, price, merchant and condition chips
   * ("Pre-owned"), plus Google's `data-pid`. Google renders the same product more than once; the
   * answer dedupes by `data-pid`.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopping-search
   */
  search(
    params: GoogleShoppingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/shopping/search', { body: params }, options);
  }
}

/** Google Jobs: https://scrapercompany.com/serp-api */
export class GoogleJobs {
  constructor(private readonly client: Transport) {}

  /**
   * Google Jobs listings for a query.
   *
   * One rendered page of Google Jobs cards.
   *
   * Google serves a JavaScript shell to plain HTTP, so this renders the jobs panel in a real
   * browser — seconds per call. Each card carries the title, company, location, the upstream
   * publisher (`via`), the relative posting age (Google publishes no absolute dates here), the
   * employment type, and the apply links with their sources.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/jobs-search
   */
  search(params: GoogleJobsRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/jobs/search', { body: params }, options);
  }
}

/** LinkedIn Jobs: https://scrapercompany.com/linkedin-jobs-api */
export class Linkedin {
  constructor(private readonly client: Transport) {}

  /**
   * LinkedIn job search, one page of up to 10 cards.
   *
   * One page (up to 10) of LinkedIn job cards, without a browser.
   *
   * LinkedIn's signed-out search fragment
   * (`jobs-guest/jobs/api/seeMoreJobPostings/search`) over plain HTTP — no
   * browser, no login. Each card carries the job id, title, company (+ its
   * LinkedIn page and logo), location, the posting date from the card's own
   * `datetime` plus LinkedIn's relative age verbatim ("3 weeks ago"),
   * LinkedIn's badge verbatim in `insights` ("Actively Hiring", "Be an
   * early applicant"), and the canonical `/jobs/view/<id>/` link. Cards
   * dedupe by `job_id`.
   *
   * Paging: `page` maps to LinkedIn's `start` offset, 10 cards per page, 100 pages at most.
   * `next_page` is set when the page was full; a page past the last result is an empty list and is
   * not billed. LinkedIn answers loose matches rather than nothing (a nonsense keyword returned
   * unrelated postings), so an empty first page is rare.
   *
   * Salary is not on guest search cards — `POST /v1/linkedin/job` carries the poster's pay range
   * when there is one.
   *
   * Credits: 2 (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-jobs
   */
  jobs(params?: LinkedInJobsRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/linkedin/jobs', { body: params }, options);
  }

  /**
   * One LinkedIn posting's detail by id or link.
   *
   * One LinkedIn posting, without a browser, by `job_id` or a job link.
   *
   * LinkedIn's signed-out posting page (`jobs-guest/jobs/api/jobPosting/
   * <id>`) over plain HTTP. Carries the title, company (+ numeric
   * `company_id`, usable in `company_ids` on `POST /v1/linkedin/jobs`),
   * location, relative age and applicant count verbatim ("Over 200
   * applicants"), the criteria LinkedIn prints (seniority level, employment
   * type, industries — each mapped to a field and also listed verbatim in
   * `criteria`), the poster's pay range with LinkedIn's label for it, and
   * `easy_apply` (true = LinkedIn Easy Apply, false = apply on the
   * company's site, absent when no Apply control is shown).
   *
   * `description` is plain text (line breaks kept); `description_html` is
   * LinkedIn's markup reduced to p/br/strong/em/u/lists/headings with every
   * attribute dropped, safe to render. `closed` is true when LinkedIn shows
   * "No longer accepting applications". An unknown or deleted id is a 404
   * and is not billed. LinkedIn does not show signed-out visitors the
   * off-site apply URL, so none is returned.
   *
   * Credits: 2 (an unknown id and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-job
   */
  job(params?: LinkedInJobRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/linkedin/job', { body: params }, options);
  }
}

/** Indeed: https://scrapercompany.com/indeed-api */
export class Indeed {
  constructor(private readonly client: Transport) {}

  /**
   * Indeed job search over plain HTTP.
   *
   * One page (~45) of Indeed job records.
   *
   * Indeed answers plain HTTP with its own embedded job-cards model — no browser, no tokens. Each
   * record carries the jobkey, title, company, location, salary (verbatim text plus Indeed's
   * extracted min/max and period), the relative posting age, the creation date from Indeed's
   * epoch, the company's rating, and Indeed's own redirect link. Sponsored rows come labelled, not
   * dropped.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/indeed-jobs
   */
  jobs(params: IndeedJobsRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/indeed/jobs', { body: params }, options);
  }
}

/** Company careers boards: https://scrapercompany.com/apis */
export class Careers {
  constructor(private readonly client: Transport) {}

  /**
   * Every open job behind a company's careers page.
   *
   * A company's open jobs, normalized, from its own ATS.
   *
   * Pass the careers page or the job-board URL; the API finds the applicant-tracking system
   * (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio) and reads
   * that ATS's public job-board API — the same JSON its embeddable board uses, no browser. A board
   * URL is parsed without fetching anything; a careers page is read (plus at most two linked
   * careers pages) to find the board, and a page that names none falls back to the board named
   * after the company's domain on Greenhouse or Ashby, taken only when that ATS says the board
   * belongs to the same company (`meta.detected_by: domain`).
   *
   * One call is one board. Greenhouse, Lever, Ashby, Workable, Recruitee
   * and Personio answer the whole board in one upstream request;
   * SmartRecruiters is paged 100 at a time (at most 20 pages) and Workday
   * 20 at a time (at most 50 pages) until `limit` jobs match.
   * `include_description` on SmartRecruiters and Workday costs one detail
   * request per returned job, at most 100. `total` is the ATS's own count
   * before filters; `truncated` says more jobs matched than were returned
   * (or paging stopped at its bound). Each job carries `posted_at` /
   * `updated_at` only from the ATS field that means that,
   * `employment_type` verbatim, and `compensation` only
   * when the ATS publishes a range.
   *
   * No supported board found is a 422 that lists the supported ATSs; a board the ATS says does not
   * exist is a 404. An empty board is not charged.
   *
   * Credits: 2 (a board with no jobs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/careers-jobs
   */
  jobs(params: CareersJobsRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/careers/jobs', { body: params }, options);
  }

  /**
   * Which ATS and job board a careers page uses.
   *
   * The applicant-tracking system and board behind a URL, no jobs.
   *
   * A job-board URL is parsed without any request. Otherwise the careers
   * page is read (direct, every redirect DNS-validated) and scanned for
   * embedded or linked boards — links, iframes, the Greenhouse embed
   * script, URLs inside the page's JSON state, a Recruitee custom domain's
   * own subdomain — following at most two same-site careers links when
   * the first page has none. The board seen most often is `company`; other
   * boards the page also linked are `candidates`. A page that names no
   * board (or refuses this client) falls back to the board named after the
   * company's domain on Greenhouse or Ashby, taken only when that ATS says
   * it belongs to the same company (`detected_by: domain`, with
   * `meta.board_probes`). Nothing found is a 422 listing the supported ATSs.
   *
   * Credits: 1 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/careers-detect
   */
  detect(params: CareersDetectRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/careers/detect', { body: params }, options);
  }
}

/** Amazon: https://scrapercompany.com/amazon-api */
export class Amazon {
  constructor(private readonly client: Transport) {}

  /**
   * Amazon product search over plain HTTP.
   *
   * One page (~48) of Amazon search results.
   *
   * Over plain HTTP. Prices follow the local point-of-sale — a Canadian exit answers CAD — so
   * `price_text` keeps the display string verbatim and `currency` carries the best-effort guess
   * from its symbol. Sponsored rows come labelled in `sponsored` rather than dropped.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amazon-search
   */
  search(params: AmazonSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/amazon/search', { body: params }, options);
  }

  /**
   * A product's histogram and featured reviews.
   *
   * A product's ratings histogram and featured reviews.
   *
   * The `/product-reviews` list requires sign-in (measured: redirected to sign-in over plain HTTP
   * and in a fresh browser), so the answer is the product page's own reviews widget, rendered in a
   * real browser: the 5→1 histogram, the global ratings count, and the featured reviews (title,
   * rating, date, author, body, "Verified Purchase", helpful votes).
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amazon-reviews
   */
  reviews(
    params: AmazonReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/amazon/reviews', { body: params }, options);
  }
}

/** Walmart: https://scrapercompany.com/walmart-api */
export class Walmart {
  constructor(private readonly client: Transport) {}

  /**
   * Walmart product search over plain HTTP.
   *
   * One page (~40) of Walmart search results.
   *
   * Walmart's own `__NEXT_DATA__` store over plain HTTP — no browser. Each item carries name,
   * brand, price with currency, rating, review count, and the item id the reviews call keys off.
   * Sponsored items come labelled in `sponsored` rather than dropped.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/walmart-search
   */
  search(params: WalmartSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/walmart/search', { body: params }, options);
  }

  /**
   * One page of Walmart reviews with the summary.
   *
   * One page (10) of Walmart reviews for an item.
   *
   * Plain HTTP — no browser, no tokens. The answer carries the review list (rating, title, text,
   * date normalized from Walmart's M/D/YYYY, the "Verified Purchase" badge) plus the summary:
   * average, total, per-star counts and percentages, recommended percentage, and Walmart's own
   * `next_page` url.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/walmart-reviews
   */
  reviews(
    params: WalmartReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/walmart/reviews', { body: params }, options);
  }
}

/** Google Play: https://scrapercompany.com/google-play-api */
export class GooglePlay {
  constructor(private readonly client: Transport) {}

  /**
   * One app's Google Play listing, without a browser.
   *
   * One app's Play Store listing from the details page's own data blocks.
   *
   * Plain HTTP (~1.2 MB page, no browser, no login). The answer carries title, developer (name,
   * Play's developer id, email, website), rating with ratings and review counts and the 1-5 star
   * histogram, installs (Play's text, the minimum and Play's unrounded count), price, ads and
   * in-app purchases, content rating, genre, release and update dates (Play's text verbatim plus
   * ISO UTC from its epoch), version and minimum Android when the listing states them,
   * description, what's new, icon, header, screenshots, video and the data-safety highlights. `gl`
   * sets the storefront (currency, country histogram), `hl` the language. An unknown package is a
   * 404 and is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-play-app
   */
  app(params: GooglePlayAppRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google_play/app', { body: params }, options);
  }

  /**
   * One page of an app's Google Play reviews.
   *
   * One page of reviews from Play's own reviews RPC (`UsvDTd`).
   *
   * Plain HTTP, no browser. `sort` is Play's order (`most_relevant`,
   * `newest`, `rating`), `rating` keeps one star level, `count` sets the
   * page size (up to 200). Each review: id, author name and avatar, stars,
   * text, date (ISO UTC from Play's epoch), thumbs-up count, the app
   * version it was written against, and the developer's reply with its
   * date. Pass `next_page_token` back as `page_token` (same app_id, sort
   * and rating) for the next page; it is absent on the last page. One page
   * is one charge; an empty page is free; an unknown package is a 404.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-play-reviews
   */
  reviews(
    params: GooglePlayReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google_play/reviews', { body: params }, options);
  }

  /**
   * Google Play app search, without a browser.
   *
   * One Play Store search page: up to ~30 apps in Play's order.
   *
   * Plain HTTP, no browser. Each app: `app_id` (the package for
   * `/v1/google_play/app` and `/reviews`), title, developer, rating,
   * price, genre, installs text, description, icon and link. A
   * navigational query ("spotify") puts Play's featured card first,
   * flagged `featured`. Play serves no second page (its own next-page
   * token is empty). An empty answer is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-play-search
   */
  search(
    params: GooglePlaySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/google_play/search', { body: params }, options);
  }
}

/** Apple App Store: https://scrapercompany.com/app-store-api */
export class AppStore {
  constructor(private readonly client: Transport) {}

  /**
   * One app's App Store record with rating histogram.
   *
   * One app's record from Apple's public iTunes lookup API.
   *
   * By numeric `app_id` or by `bundle_id`, in one storefront (`country`). The answer carries name,
   * developer and seller, price with currency, the all-time and current-version rating and counts,
   * version, release notes, release and update dates (Apple's ISO), size in bytes, minimum iOS,
   * genres, content rating and advisories, description, icon, screenshots and languages. The 1-5
   * star `histogram` comes from one extra ~0.5 KB call to the App Store web client's catalog; if
   * that call fails the record still answers and `meta.histogram_error` says why. An app missing
   * from the storefront is a 404 and is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-app
   */
  app(params?: AppStoreAppRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/app_store/app', { body: params }, options);
  }

  /**
   * One page of an app's App Store reviews.
   *
   * One page (up to 20, Apple's cap) of written App Store reviews.
   *
   * From the App Store web client's own catalog reviews endpoint — no
   * browser, no token. `sort`: `most_helpful` (the App Store page's order),
   * `most_recent`, `most_favorable`, `most_critical`. Each review: id,
   * title, text, stars, author, date (Apple's ISO), whether it was edited,
   * and the developer's response with its date. Page with `offset` =
   * the previous answer's `next_offset` (absent on the last page). Ratings
   * without text are not reviews and never appear here. An empty page is
   * free; an unknown app is a 404.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-reviews
   */
  reviews(
    params: AppStoreReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/app_store/reviews', { body: params }, options);
  }

  /**
   * App Store app search via the iTunes Search API.
   *
   * Apps matching `q` in one storefront, from Apple's iTunes Search API.
   *
   * One call, up to `limit` apps (Apple caps it at 200 and may answer a
   * few fewer). Each app: `app_id` (for `/v1/app_store/app` and
   * `/reviews`), bundle id, title, developer, rating and count, price,
   * primary genre, version, last update, icon and App Store URL. No
   * paging: the API has no offset. An empty answer is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-search
   */
  search(
    params: AppStoreSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/app_store/search', { body: params }, options);
  }
}

/** YouTube: https://scrapercompany.com/youtube-api */
export class Youtube {
  constructor(private readonly client: Transport) {}

  /**
   * YouTube search: videos, Shorts, channels, playlists.
   *
   * One page (~20 rows) of YouTube search results, split by kind.
   *
   * YouTube's own InnerTube `search` call, without a browser (~0.5-1.2 MB, ~0.6 s).
   * `videos` carry the id, title, channel (id, handle, verified badge),
   * exact `views` when YouTube prints them exactly (`views_text` always,
   * verbatim), the relative `published_time` verbatim, `length` and
   * `length_seconds`, the description snippet and YouTube's badges ("4K",
   * "CC", "LIVE", "New") verbatim; live rows carry `watching`. `shorts`,
   * `channels` and `playlists` (incl. courses) come in their own arrays.
   * Anything else on the page — ads, shelves, promos — is counted in
   * `skipped_items` by renderer name, never mixed in. Filters are encoded
   * as YouTube's own `sp`; `next_page_token` pages on (send it with `q`
   * only). An empty page is not charged.
   *
   * Credits: 2 (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-search
   */
  search(params: YouTubeSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/youtube/search', { body: params }, options);
  }

  /**
   * One YouTube video's metadata, counts and chapters.
   *
   * One video's metadata from two InnerTube calls (`player`, ~12 KB, then
   * `next`, ~450 KB).
   *
   * Exact `views` and `length_seconds` come from the player's
   * `videoDetails`; `likes` (exact) from its microformat, falling back to
   * the like button's accessibility text; `published_date`/`upload_date`
   * are YouTube's ISO timestamps; `date_text` and `relative_date_text` the
   * watch page's own wording. The full description, keywords, category,
   * hashtags, live flags (`is_live`, `live_broadcast`), `is_family_safe`,
   * thumbnails and chapters (`source` says whether the creator or YouTube
   * made them) complete it. Accepts an id or any video URL. A removed,
   * private or never-existing video is a 404; an age-gated video answers
   * its metadata with `age_restricted: true`.
   *
   * Credits: 2 (an empty answer, an unknown or private video, and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-video
   */
  video(params: YouTubeVideoRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/youtube/video', { body: params }, options);
  }

  /**
   * A YouTube video's transcript as timed segments.
   *
   * One caption track as `segments` (`start_s`, `duration_s`, `text`)
   * plus the joined `text`, and `available_languages` (code, name, `kind`
   * `manual` or `asr` for auto-generated, `translatable`).
   *
   * The track list comes from InnerTube `player` with YouTube's iOS client
   * (ANDROID as fallback) — the web client's tracks are token-gated — and
   * the track itself from YouTube's `timedtext` JSON. `lang` picks the
   * track (creator captions over auto-generated; omit for English, else
   * YouTube's default). Entities are decoded, line breaks become spaces,
   * empty cues are dropped. A video without captions, or without a track in
   * `lang`, is a 404 (not charged); an age-gated video is a 404 that says
   * so. Machine translation (`tlang`) is not offered: YouTube answered it
   * with HTTP 429 on every measured attempt.
   *
   * Credits: 2 (an empty answer, an unknown or private video, and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-transcript
   */
  transcript(
    params: YouTubeTranscriptRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/youtube/transcript', { body: params }, options);
  }

  /**
   * One page of a YouTube video's comments or replies.
   *
   * One page (~20 threads) of comments from InnerTube `next`
   * continuations: the watch page (for the comments token), then the
   * comments page — a third call for `sort=newest`; one call with a
   * `page_token`.
   *
   * Each comment carries its id, text, the relative `published_time`
   * verbatim (with "(edited)"), the author (name, channel id, handle,
   * avatar, verified), `likes` and `reply_count` as exact integers when
   * YouTube prints them exactly ("14K" stays in `likes_text` only),
   * `is_pinned` with YouTube's `pinned_text`, `is_hearted` (creator heart)
   * and `author_is_creator`. `replies_page_token` reads a thread's replies
   * through this same route. `total_comments_text` is the header's count.
   * Comments turned off answer `comments_disabled: true` with YouTube's
   * message and no comments (not charged).
   *
   * Credits: 2 (an empty answer, an unknown or private video, and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-comments
   */
  comments(
    params?: YouTubeCommentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/youtube/comments', { body: params }, options);
  }

  /**
   * A YouTube channel's metadata and latest videos.
   *
   * A channel's header and metadata plus its Videos tab, newest first, one ~30-video page per
   * call.
   *
   * `@handle` and channel URLs resolve through InnerTube
   * `navigation/resolve_url` (~1 KB); a `UC…` id goes straight to `browse`
   * (~440 KB). `channel` carries the title, handle, `subscribers_text` and
   * `video_count_text` verbatim ("27.9M subscribers", "5.8K videos"), the
   * full description, keywords, RSS URL, avatar, banner and the header's
   * first link (`more_links_text` says how many more YouTube folds away).
   * `videos` rows carry views and the relative age verbatim as YouTube
   * prints them on the grid ("47K views", "16 hours ago"); a channel with
   * no Videos tab answers its metadata with no videos. With `page_token`
   * the answer is the next page of `videos` only (an empty page is not
   * charged). An unknown handle or id is a 404.
   *
   * Credits: 2 (an empty answer, an unknown channel and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-channel
   */
  channel(
    params?: YouTubeChannelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/youtube/channel', { body: params }, options);
  }
}

/** Trustpilot: https://scrapercompany.com/apis */
export class Trustpilot {
  constructor(private readonly client: Transport) {}

  /**
   * Trustpilot reviews for a company domain.
   *
   * One page (20) of Trustpilot reviews, browser-rendered.
   *
   * The review page is behind an AWS WAF interstitial to plain HTTP, so
   * this renders it in a real browser and reads the page's own
   * `__NEXT_DATA__`: business name, TrustScore, total reviews, and each
   * review's rating (1-5), title, body, author and date.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/trustpilot-reviews
   */
  reviews(
    params: TrustpilotReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/trustpilot/reviews', { body: params }, options);
  }
}

/** G2: https://scrapercompany.com/apis */
export class G2 {
  constructor(private readonly client: Transport) {}

  /**
   * G2 reviews for a product.
   *
   * One page of G2 reviews, browser-rendered.
   *
   * G2 serves DataDome to some networks; a blocked page is a 502 naming the block, never an empty
   * result. A served page is parsed from its Product JSON-LD and embedded reviews.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/g2-reviews
   */
  reviews(params: G2ReviewsRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/g2/reviews', { body: params }, options);
  }
}

/** Rightmove: https://scrapercompany.com/apis */
export class Rightmove {
  constructor(private readonly client: Transport) {}

  /**
   * Rightmove sale listings, without a browser.
   *
   * One page (24) of Rightmove sale listings, without a browser.
   *
   * `location` resolves through Rightmove's own typeahead, or pass a
   * ready `location_identifier`. Each listing carries the asking price
   * with its display text, address, bedrooms, type and coordinates.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/rightmove-search
   */
  search(
    params?: RightmoveSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/rightmove/search', { body: params }, options);
  }
}

/** Domain.com.au: https://scrapercompany.com/apis */
export class DomainAu {
  constructor(private readonly client: Transport) {}

  /**
   * Domain.com.au listings (browser-rendered).
   *
   * One page of Domain listings, browser-rendered.
   *
   * Akamai refuses plain HTTP, so the search page is rendered in a real browser and read from its
   * `__NEXT_DATA__`. Prices stay as Domain's display text — ranges and slogans are never parsed
   * into a number.
   *
   * Credits: 3 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/domain-search
   */
  search(params: DomainSearchRequest, options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('POST', '/v1/domain/search', { body: params }, options);
  }
}

/** Markets: https://scrapercompany.com/docs/reference/markets */
export class Markets {
  constructor(private readonly client: Transport) {}

  /**
   * List configured markets.
   *
   * The markets this deployment is configured for.
   *
   * Each entry carries the currency its rates are quoted in and whether that market's published
   * rates include tax, so a caller can pick a market without hard-coding either fact. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/markets
   */
  list(options?: RequestOptions): Promise<ApiResponse<MarketsResponse>> {
    return this.client.request<MarketsResponse>('GET', '/v1/markets', {}, options);
  }
}

/** Usage, request history and billing: https://scrapercompany.com/docs/reference/usage */
export class Account {
  constructor(private readonly client: Transport) {}

  /**
   * Read this API key's usage.
   *
   * Request counts, errors, bytes, and latency for the calling key only.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/usage
   */
  usage(
    params?: AccountUsageParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<UsageResponse>> {
    return this.client.request<UsageResponse>('GET', '/v1/usage', { query: params }, options);
  }

  /**
   * List this API key's request history.
   *
   * Newest-first metadata with keyset pagination and optional filters.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/requests
   */
  listRequests(
    params?: AccountListRequestsParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<RequestHistoryResponse>> {
    return this.client.request<RequestHistoryResponse>('GET', '/v1/requests', { query: params }, options);
  }

  /**
   * Read one request-history record.
   *
   * Return 404 for missing records and records owned by another key.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/request-detail
   */
  getRequest(requestId: string, options?: RequestOptions): Promise<ApiResponse<RequestRecord>> {
    return this.client.request<RequestRecord>('GET', `/v1/requests/${encodeURIComponent(requestId)}`, {}, options);
  }

  /**
   * Plan, credit balance and period.
   *
   * Plan, credit balance and when the current period ends.
   *
   * The first call a new integration should make: it reports whether the key is metered at all,
   * what it has left and what renews when. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/billing
   */
  billing(options?: RequestOptions): Promise<ApiResponse<BillingSummary>> {
    return this.client.request<BillingSummary>('GET', '/v1/billing', {}, options);
  }

  /**
   * Credit movements, newest first.
   *
   * Credit movements newest first, one page at a time.
   *
   * Each row names the route and the amount, so a bill can be reconciled
   * against the calls that caused it. Paginate with `before` using the
   * `next_before` value from the previous page. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/billing-ledger
   */
  billingLedger(
    params?: AccountBillingLedgerParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<BillingLedger>> {
    return this.client.request<BillingLedger>('GET', '/v1/billing/ledger', { query: params }, options);
  }

  /**
   * Plans and per-endpoint credit costs.
   *
   * Every plan, plus the credit cost of every endpoint.
   *
   * This is the authoritative price list — the same table that meters requests — so a caller can
   * cost a workload before spending anything on it. `GET /v1` carries the same per-endpoint costs.
   * Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/billing-plans
   */
  billingPlans(options?: RequestOptions): Promise<ApiResponse<BillingPlans>> {
    return this.client.request<BillingPlans>('GET', '/v1/billing/plans', {}, options);
  }
}

/** Stored rates: https://scrapercompany.com/docs/reference/stored-rates */
export class StoredRates {
  constructor(private readonly client: Transport) {}

  /**
   * Read current stored rates without scraping.
   *
   * Stored-rate lookup with explicit freshness metadata.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stored-rates
   */
  list(
    params: StoredRatesListParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<StoredRatesResponse>> {
    return this.client.request<StoredRatesResponse>('GET', '/v1/rates/stored', { query: params }, options);
  }

  /**
   * Inspect stored-rates service status.
   *
   * Operational status and record counts for the stored-rates service.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/storage-status
   */
  status(options?: RequestOptions): Promise<ApiResponse<JsonObject>> {
    return this.client.request<JsonObject>('GET', '/v1/storage/status', {}, options);
  }
}

/** All resources, attached to the client as properties. */
export class Resources {
  readonly googleHotels: GoogleHotels;
  readonly googleFlights: GoogleFlights;
  readonly booking: Booking;
  readonly expedia: Expedia;
  readonly hotelsCom: HotelsCom;
  readonly agoda: Agoda;
  readonly tripadvisor: Tripadvisor;
  readonly hostelworld: Hostelworld;
  readonly airbnb: Airbnb;
  readonly vrbo: Vrbo;
  readonly official: Official;
  readonly ota: Ota;
  readonly calendarJobs: CalendarJobs;
  readonly googleSearch: GoogleSearch;
  readonly bing: Bing;
  readonly googleMaps: GoogleMaps;
  readonly googleTrends: GoogleTrends;
  readonly googleShopping: GoogleShopping;
  readonly googleJobs: GoogleJobs;
  readonly linkedin: Linkedin;
  readonly indeed: Indeed;
  readonly careers: Careers;
  readonly amazon: Amazon;
  readonly walmart: Walmart;
  readonly googlePlay: GooglePlay;
  readonly appStore: AppStore;
  readonly youtube: Youtube;
  readonly trustpilot: Trustpilot;
  readonly g2: G2;
  readonly rightmove: Rightmove;
  readonly domainAu: DomainAu;
  readonly markets: Markets;
  readonly account: Account;
  readonly storedRates: StoredRates;

  constructor(client: Transport) {
    this.googleHotels = new GoogleHotels(client);
    this.googleFlights = new GoogleFlights(client);
    this.booking = new Booking(client);
    this.expedia = new Expedia(client);
    this.hotelsCom = new HotelsCom(client);
    this.agoda = new Agoda(client);
    this.tripadvisor = new Tripadvisor(client);
    this.hostelworld = new Hostelworld(client);
    this.airbnb = new Airbnb(client);
    this.vrbo = new Vrbo(client);
    this.official = new Official(client);
    this.ota = new Ota(client);
    this.calendarJobs = new CalendarJobs(client);
    this.googleSearch = new GoogleSearch(client);
    this.bing = new Bing(client);
    this.googleMaps = new GoogleMaps(client);
    this.googleTrends = new GoogleTrends(client);
    this.googleShopping = new GoogleShopping(client);
    this.googleJobs = new GoogleJobs(client);
    this.linkedin = new Linkedin(client);
    this.indeed = new Indeed(client);
    this.careers = new Careers(client);
    this.amazon = new Amazon(client);
    this.walmart = new Walmart(client);
    this.googlePlay = new GooglePlay(client);
    this.appStore = new AppStore(client);
    this.youtube = new Youtube(client);
    this.trustpilot = new Trustpilot(client);
    this.g2 = new G2(client);
    this.rightmove = new Rightmove(client);
    this.domainAu = new DomainAu(client);
    this.markets = new Markets(client);
    this.account = new Account(client);
    this.storedRates = new StoredRates(client);
  }
}
