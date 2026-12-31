// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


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
   * this more aggressively than the calendar.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/search
   */
  findProperty(
    params: T.SearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.SearchResponse>> {
    return this.client.request<T.SearchResponse>('POST', '/v1/search', { body: params }, options);
  }

  /**
   * Price a forward horizon in one call.
   *
   * Forward horizon of nightly rates — the cheap bulk path.
   *
   * Credits: 8, plus 3 per night with `basis: mainstream` and 3 per `verify_sources` spot-check
   * (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/calendar
   */
  calendar(
    params: T.CalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CalendarResponse>> {
    return this.client.request<T.CalendarResponse>('POST', '/v1/calendar', { body: params }, options);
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
  stay(params: T.StayRequest, options?: RequestOptions): Promise<ApiResponse<T.StayResponse>> {
    return this.client.request<T.StayResponse>('POST', '/v1/stay', { body: params }, options);
  }

  /**
   * Per-OTA offers for one night.
   *
   * Per-OTA breakdown for one night.
   *
   * Costs 10 credits, or 14 when `require_rooms` is set (up to three extra page fetches). A failed
   * call is free. Much heavier than /v1/calendar, so use it for the dates that matter, not all of
   * them.
   *
   * Each offer's `link` is the booking site's own page for that rate, when Google's listing
   * carries one. `fees` is usually null: when Google shows both the before-tax and the total
   * price, the whole difference is reported as `tax`. `partner_tax` and `partner_fees` are the
   * booking site's own figures, on its own (room-only) basis.
   *
   * Credits: 10 (14 with require_rooms; failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/offers
   */
  offers(
    params: T.OffersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.OffersResponse>> {
    return this.client.request<T.OffersResponse>('POST', '/v1/offers', { body: params }, options);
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
   * entirely. A source with `rooms: 0` means this page carried none for it, NOT that the OTA has
   * no inventory.
   *
   * Google serves a room-less variant of the page about half the time (measured 2026-10-03, 18 of
   * 36 pages), which is why this used to come back empty so often. It now fetches again up to
   * `room_attempts` times (default 3) and keeps the first page with room detail; `render.renders`
   * is what that cost. A matrix still without rooms is `status: "no_room_detail"` and is not
   * billed. Zero partner offers (sold out or "Contact this property") is `status: "no_offers"`,
   * also unbilled — distinct from a thin room-less render that still listed sellers.
   *
   * Prices are per room. `rooms` is echoed on `search_parameters` and does not multiply the
   * totals. `nights` is the priced stay, including when the caller sent `check_out` instead of
   * `nights`.
   *
   * Each cell's `price` is the pre-tax stay. It equals `total` when Google does not split tax out
   * of a tax-inclusive display. `total` is the full stay including taxes. Both are rounded to the
   * cent. `search_parameters.market` is the market the caller sent, or null when it was omitted —
   * the same value as `property.requested_market`. Currency still chooses the fetch market when
   * `market` is omitted; that choice is not reported as a request.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/rooms
   */
  rooms(
    params: T.RoomMatrixRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.RoomMatrixResponse>> {
    return this.client.request<T.RoomMatrixResponse>('POST', '/v1/rooms', { body: params }, options);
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
   * Prices reflect the point of sale the request was served from;
   * `meta` and `warnings` say which market that was.
   *
   * Credits: 4 per page of results; an empty page and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/hotels-destination-search
   */
  search(
    params: T.GoogleHotelsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.GoogleHotelsSearchResponse>> {
    return this.client.request<T.GoogleHotelsSearchResponse>('POST', '/v1/hotels/search', { body: params }, options);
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
    params: T.SerpGoogleHotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.SerpGoogleHotelsResponse>> {
    return this.client.request<T.SerpGoogleHotelsResponse>('POST', '/v1/serp/google_hotels', { body: params }, options);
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
    params: T.GoogleHotelsPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/hotels/property', { body: params }, options);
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
    params: T.GoogleHotelsResolveRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/hotels/resolve', { body: params }, options);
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
    params: T.GoogleHotelsReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/hotels/reviews', { body: params }, options);
  }

  /**
   * google_hotels_property, drop-in.
   *
   * Drop-in shape for the standard SERP API google_hotels_property.
   *
   * Repointing an existing integration is a base-URL change. `extracted_price` is populated where
   * SERP API may omit it, and prices are exact floats rather than rounded integers.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/serp-google-hotels-property
   */
  serpProperty(
    params: T.SerpPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.SerpPropertyResponse>> {
    return this.client.request<T.SerpPropertyResponse>('POST', '/v1/serp/google_hotels_property', { body: params }, options);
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
    params: T.SerpCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.SerpCalendarResponse>> {
    return this.client.request<T.SerpCalendarResponse>('POST', '/v1/serp/google_hotels_calendar', { body: params }, options);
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
    params: T.FlightsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightsSearchResponse>> {
    return this.client.request<T.FlightsSearchResponse>('POST', '/v1/serp/google_flights', { body: params }, options);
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
    params: T.FlightsReturnRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightsReturnResponse>> {
    return this.client.request<T.FlightsReturnResponse>('POST', '/v1/serp/google_flights_return', { body: params }, options);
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
    params: T.FlightsBookingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightsBookingResponse>> {
    return this.client.request<T.FlightsBookingResponse>('POST', '/v1/serp/google_flights_booking', { body: params }, options);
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
    params: T.FlightsLocationSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightsLocationSearchResponse>> {
    return this.client.request<T.FlightsLocationSearchResponse>('POST', '/v1/serp/google_flights_location_search', { body: params }, options);
  }

  /**
   * Google Flights date-grid pricing.
   *
   * Google Flights calendar/date-grid pricing.
   *
   * Similar to the standard SERP API google_flights_calendar. Returns cheapest prices across a
   * date range for flexible-date comparison. An answer with no priced date is free.
   *
   * Credits: 6 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights-calendar
   */
  calendar(
    params: T.FlightsCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightsCalendarResponse>> {
    return this.client.request<T.FlightsCalendarResponse>('POST', '/v1/serp/google_flights_calendar', { body: params }, options);
  }

  /**
   * Google Flights Explore destination discovery ('Fly Anywhere').
   *
   * Cheapest flight destinations from an origin airport or city ("Fly Anywhere").
   *
   * Returns destinations with city, destination airport, origin airport, cheapest round-trip
   * dates, price, airline, stops, flight duration, coordinates, thumbnail, currency, and a Google
   * Flights link. Optionally scope to a `destination_region` (e.g. `Europe`, `Asia`, `Italy`) or
   * filter by `max_price`, `stops`, and `max_duration`. Empty answers are not billed.
   *
   * Credits: 4 (no destinations and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-flights-explore
   */
  explore(
    params: T.FlightsExploreRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/serp/google_flights_explore', { body: params }, options);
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
   * candidates were found; `matches` remains available for manual review. A deployment without
   * Booking support answers HTTP 501, like the rate endpoints. An answer with no candidate in
   * `matches` is free.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-search
   */
  search(
    params: T.BookingSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.BookingSearchResponse>> {
    return this.client.request<T.BookingSearchResponse>('POST', '/v1/ota/booking/search', { body: params }, options);
  }

  /**
   * Search a destination for properties and prices.
   *
   * The properties Booking.com lists for a place and a stay.
   *
   * Each property carries its `hotel_id`, the `pagename` and `country` that
   * `POST /v1/ota/booking` and `/v1/ota/booking/rooms` price, the stay
   * price (total, per night, before-discount, and taxes where Booking
   * states them), review score and count, stars, property type, address,
   * coordinates, distance, photo, the matched room and Booking's policy
   * flags. Filters and sort orders are Booking's own. Page on with
   * `pagination.next_offset`, resending the same body.
   *
   * Billed per started 25 properties returned; an empty answer is free.
   *
   * Credits: 4 per started 25 properties returned (an empty answer, a place Booking.com cannot
   * find and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-hotels
   */
  hotels(
    params: T.BookingHotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/booking/hotels', { body: params }, options);
  }

  /**
   * Price calendar — 61 dates per call.
   *
   * Booking.com forward horizon — 61 dates per call.
   *
   * `price` is Booking.com's displayed average nightly price for the
   * requested occupancy, as Booking shows it to a visitor from
   * `country_market` (default: the hotel's own country). It follows that
   * market's price display. With `country_market: "FR"` (and other
   * tax-inclusive European displays) it includes VAT and the local city
   * tax for every adult in the party; with `country_market: "US"` city tax
   * is left out, and at some properties VAT is too. Prices are rounded to
   * whole currency units and carry no tax breakdown.
   *
   * By default (`price_mode: "after_promotions"`), every available night is
   * re-priced from Booking's own search listing for the hotel, so `price` is
   * the lowest payable price after promotions (matching the cheapest rate
   * `POST /v1/ota/booking/rooms` returns for that night), with the calendar's
   * pre-promotion figure in `standard_price`, the crossed-out price in
   * `original_price`, and `on_promotion`, `discount_percent` and
   * `deal_badges`. Some discounts show no crossed-out price; they are flagged
   * by `on_promotion` with `original_price` null. Up to 62 days per call,
   * 12 base credits plus 1 credit per night priced from the listing.
   *
   * Pass `price_mode: "standard"` for Booking's pre-promotion calendar price
   * (12 credits flat, up to 365 days). For full room-level after-promotion
   * prices across up to 31 check-in dates in one call, use
   * `POST /v1/ota/booking/rooms/calendar` (or `POST /v1/ota/booking/rooms`
   * for a single stay).
   *
   * For 2+ adults, a night Booking recommends as two rooms is checked against the hotel's room
   * grid when `single_room: true`: if a single room seats all adults, that single room's
   * after-promotion price is returned (`price_source: "rooms"`); only nights with genuinely no
   * single room that fits come back as `no_single_room` with `multi_room_price`.
   *
   * 12 credits base (plus surcharges) when at least one night is priced or flagged
   * `no_single_room`; free when the calendar is empty or every day is unpriced. A partial calendar
   * (some priced nights) is charged for the nights priced. Sold-out rooms on `POST
   * /v1/ota/booking/rooms` stay charged.
   *
   * Credits: 12, plus 1 per night priced after promotions (the default `price_mode`, up to 62 days
   * a call; 30 nights cost about 42). `price_mode: "standard"` is a flat 12 for up to 365 days. An
   * empty calendar and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/booking-calendar
   */
  calendar(
    params: T.BookingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.BookingCalendarResponse>> {
    return this.client.request<T.BookingCalendarResponse>('POST', '/v1/ota/booking', { body: params }, options);
  }

  /**
   * Guest reviews for one property.
   *
   * Booking.com guest reviews for one property slug.
   *
   * Ratings are 0-10; each review keeps the guest, their country, the room type, the stay dates,
   * and the property's reply. `text` filters by keyword server-side. That answer is billed like
   * any other: only a reply with nothing in it is free.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-reviews
   */
  reviews(
    params: T.BookingReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/booking/reviews', { body: params }, options);
  }

  /**
   * Room types and rate plans.
   *
   * Booking.com room types and rate plans for one stay window.
   *
   * Fills the gap left by `/v1/rooms`: Google's entity page frequently carries no room detail for
   * the Booking.com row, so this goes to Booking directly.
   *
   * Prices come from the property page's room grid (`device: "desktop"`, 12 credits) or mobile
   * room cards (`device: "mobile"`, 18 credits), enriched with room size and occupancy when
   * Booking.com provides them.
   *
   * Each rate plan carries `tax_included` / `taxes_and_fees` from the page
   * JSON (amount wins even when the excludes list is empty), `partner_offer`
   * for third-party rows, `mobile_rate` when Booking.com explicitly labels a
   * mobile-only discount, and a structured `discounts` breakdown. Partner
   * `room_id` is set only when the row reliably ties to a parent room;
   * otherwise it is null.
   *
   * Credits: 12 for `device: "desktop"` (default), 18 for `device: "mobile"` (failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/booking-rooms
   */
  rooms(
    params: T.BookingRoomsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.BookingRoomsResponse>> {
    return this.client.request<T.BookingRoomsResponse>('POST', '/v1/ota/booking/rooms', { body: params }, options);
  }

  /**
   * Room-level after-promotion prices across a date range.
   *
   * Room types and after-promotion rate plans across up to 31 check-in dates.
   *
   * One call prices the whole range for the `country_market` you ask for. With `nights` 1 and more than
   * 3 dates, a quick calendar check skips the dates that are sold out, which are not billed. Each date
   * returns every room type and rate plan with `price` (after promotions), `original_price`,
   * `on_promotion` and `discount_percent`. `tax_included` says whether `price` includes taxes
   * and fees, and `free_cancellation` and `non_refundable` give the cancellation terms. `start_date` is
   * accepted as an alias of `start`.
   *
   * 12 credits for the first date fetched plus 5 for each further date fetched (sold-out dates
   * skipped by the check are not billed, and a sweep with nothing in it is free).
   *
   * Credits: 12 for the first fetched night plus 5 for each further night fetched (up to 31 dates,
   * so at most 162; 7 dates cost up to 42). Dates the sold-out check skips are not billed. An
   * empty sweep and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/booking-rooms-calendar
   */
  roomsCalendar(
    params: T.BookingRoomsCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.BookingRoomsCalendarResponse>> {
    return this.client.request<T.BookingRoomsCalendarResponse>('POST', '/v1/ota/booking/rooms/calendar', { body: params }, options);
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
   * Add `city` to disambiguate brands, then store
   * `recommended_match.property_id` for
   * `POST /v1/ota/expedia`. It is null when only weak or ambiguous candidates
   * were found. Expedia ids match Hotels.com's for newer properties only.
   * An answer with no candidate in `matches` is free.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/expedia-search
   */
  search(
    params: T.ExpediaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.ExpediaSearchResponse>> {
    return this.client.request<T.ExpediaSearchResponse>('POST', '/v1/ota/expedia/search', { body: params }, options);
  }

  /**
   * Rooms, rate plans and headline for one stay window.
   *
   * Expedia's own rooms and rate plans.
   *
   * Each offer has the upstream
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
    params: T.ExpediaRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.ExpediaRatesResponse>> {
    return this.client.request<T.ExpediaRatesResponse>('POST', '/v1/ota/expedia', { body: params }, options);
  }

  /**
   * Guest reviews for one property, newest first.
   *
   * Expedia guest reviews for one property.
   *
   * Ratings are 0-10 parsed from the upstream score label; the "Verified review" disclaimer and
   * "Liked: …" themes ride in `labels`, exactly as Expedia publishes them. Page by `start_index +=
   * size`.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/expedia-reviews
   */
  reviews(
    params: T.ExpediaReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/expedia/reviews', { body: params }, options);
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
   * Add `city` to disambiguate common brands, then store `recommended_match.property_id` for
   * headline-price and room calls. It is null when only weak or ambiguous candidates were found.
   * An answer with no candidate in `matches` is free.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-search
   */
  search(
    params: T.HotelsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HotelsSearchResponse>> {
    return this.client.request<T.HotelsSearchResponse>('POST', '/v1/ota/hotels/search', { body: params }, options);
  }

  /**
   * Headline price for one stay window.
   *
   * Hotels.com headline price for one stay window.
   *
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
    params: T.HotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HotelsPriceResponse>> {
    return this.client.request<T.HotelsPriceResponse>('POST', '/v1/ota/hotels', { body: params }, options);
  }

  /**
   * Guest reviews for one property, newest first.
   *
   * Hotels.com guest reviews for one property.
   *
   * The same reviews Expedia answers, with the Hotels.com point-of-sale. Page by `start_index +=
   * size`.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-com-reviews
   */
  reviews(
    params: T.HotelsReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/hotels/reviews', { body: params }, options);
  }

  /**
   * Room types and rate plans.
   *
   * Hotels.com room types and rate plans for one stay window.
   *
   * The same answer as `/v1/ota/hotels` with the room grid included. Each
   * rate plan keeps its
   * `price` (the card's lead price; on the US and DE points-of-sale the stay
   * total including taxes and fees) and adds the labelled `total` and
   * `nightly`, a derived `taxes_and_fees`, the payment model and the
   * inventory source.
   *
   * Heavier than the headline price, so use it on the dates that matter rather than sweeping a
   * horizon.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hotels-rooms
   */
  rooms(
    params: T.HotelsRoomsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HotelsRoomsResponse>> {
    return this.client.request<T.HotelsRoomsResponse>('POST', '/v1/ota/hotels/rooms', { body: params }, options);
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
   * No partner credentials are needed. Add `city` to disambiguate common brands, then store
   * `recommended_match.property_id` for room and rate-plan calls. It is null when only weak or
   * ambiguous candidates were found. An answer with no candidate in `matches` is free.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/agoda-search
   */
  search(
    params: T.AgodaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.AgodaSearchResponse>> {
    return this.client.request<T.AgodaSearchResponse>('POST', '/v1/ota/agoda/search', { body: params }, options);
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
  rooms(
    params: T.AgodaRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.AgodaRoomsResponse>> {
    return this.client.request<T.AgodaRoomsResponse>('POST', '/v1/ota/agoda', { body: params }, options);
  }

  /**
   * Guest reviews: Agoda's own and Booking.com-sourced.
   *
   * Agoda guest reviews for one property id, newest first by default.
   *
   * Agoda shows Booking.com's reviews next to its own; each row says which in `provider`. Agoda
   * pages per provider (a page of 10 holds up to 10 of each); `providers` filters after the fetch.
   * Ratings 0-10; the property's reply and its date ride on the row. `total` (page 1 only) is
   * Agoda's combined count across providers.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/agoda-reviews
   */
  reviews(
    params: T.AgodaReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/agoda/reviews', { body: params }, options);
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
   * `types` picks the kinds of place (hotels by
   * default; any of `hotel`, `restaurant`, `attraction`) and every match
   * carries its `type` and `geo_id`. Add `city` to rank same-name places
   * elsewhere lower, then store `recommended_match.location_id` for
   * `/v1/ota/tripadvisor/reviews` (any type) or `POST /v1/ota/tripadvisor`
   * (hotels). It is null when only weak or ambiguous candidates were found.
   * An answer with no candidate in `matches` is free.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripadvisor-search
   */
  search(
    params: T.TripadvisorSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/tripadvisor/search', { body: params }, options);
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
    params: T.TripadvisorRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.TripadvisorPricesResponse>> {
    return this.client.request<T.TripadvisorPricesResponse>('POST', '/v1/ota/tripadvisor', { body: params }, options);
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
   * **Standard paging**: one upstream page per request. Ratings are 0-5; each review keeps the author, trip type,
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
    params?: T.TripadvisorReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/tripadvisor/reviews', { body: params ?? {} }, options);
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
   * Returns name, type, link, street address, coordinates, review count, the **rating breakdown**
   * (count per star, from Tripadvisor's own rating filter) and the rating it averages to
   * (`rating_basis`), **sub-ratings** (hotels: value, rooms, location, cleanliness, service, sleep
   * quality; restaurants: food, service, value, atmosphere; averaged over the newest 20 reviews
   * that rated them, see `sub_ratings_basis`) and photos (the main photo plus recent review
   * photos).
   *
   * Phone, website, email, hours, ranking, awards, price, cuisines, category, amenities,
   * description and timezone are empty: Tripadvisor no longer serves them, and `warnings` says so.
   * A place with no reviews answers 404.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripadvisor-details
   */
  details(
    params?: T.TripadvisorDetailsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/tripadvisor/details', { body: params ?? {} }, options);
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
    params: T.HostelworldRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HostelworldResponse>> {
    return this.client.request<T.HostelworldResponse>('POST', '/v1/ota/hostelworld', { body: params }, options);
  }

  /**
   * Hostel guest reviews with sub-ratings and property replies.
   *
   * Hostelworld guest reviews for one property id or URL, newest first by default. Ratings are on
   * Hostelworld's 0-10 scale, with category sub-ratings (value, safety, location, staff,
   * atmosphere, cleanliness, facilities) and the property's `management_reply` when present.
   *
   * Credits: 2 per page of reviews (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hostelworld-reviews
   */
  reviews(
    params: T.HostelworldReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/hostelworld/reviews', { body: params }, options);
  }
}

/** Airbnb: https://scrapercompany.com/airbnb-api */
export class Airbnb {
  constructor(private readonly client: Transport) {}

  /**
   * Listing reviews with the host's replies.
   *
   * Airbnb listing reviews.
   *
   * Ratings 1-5; the host's reply is
   * `management_reply`, dated to the month (`YYYY-MM`) because that is all
   * Airbnb publishes. Page with `next_page_token` (the next `offset`).
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/airbnb-reviews
   */
  reviews(
    params: T.AirbnbReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/airbnb/reviews', { body: params }, options);
  }

  /**
   * Airbnb search, SERP-compatible.
   *
   * Search Airbnb with the standard SERP API request names and response hierarchy.
   *
   * Use `next_page_token` from the response for the next page. The same engine is also available
   * at the standard SERP API GET-style `/api/v1/search?engine=airbnb`.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/airbnb-search
   */
  search(
    params?: T.AirbnbSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.AirbnbSearchResponse>> {
    return this.client.request<T.AirbnbSearchResponse>('POST', '/v1/serp/airbnb', { body: params ?? {} }, options);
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
    params?: T.AirbnbSearchGetParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.AirbnbSearchResponse>> {
    return this.client.request<T.AirbnbSearchResponse>('GET', '/api/v1/search', { query: params }, options);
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
    params: T.AirbnbCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.AirbnbCalendarResponse>> {
    return this.client.request<T.AirbnbCalendarResponse>('POST', '/v1/airbnb/calendar', { body: params }, options);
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
    params: T.AirbnbAvailabilityCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.AirbnbAvailabilityCalendarResponse>> {
    return this.client.request<T.AirbnbAvailabilityCalendarResponse>('POST', '/v1/serp/airbnb_property_availability_calendar', { body: params }, options);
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
   * and stay prices. Page past the first 50 with `offset` (`limit=50,
   * offset=50` is page two).
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vrbo-search
   */
  search(
    params: T.VrboSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.VrboSearchResponse>> {
    return this.client.request<T.VrboSearchResponse>('POST', '/v1/ota/vrbo/search', { body: params }, options);
  }

  /**
   * Stay quote for one vacation rental.
   *
   * A Vrbo stay quote: nightly and total price, fees and payment model.
   *
   * The total is Vrbo's own figure and `fees_included` repeats its "All fees
   * included" label; Vrbo does not itemise cleaning and service fees and
   * taxes there, so they are not invented here. A stay Vrbo
   * will not sell as asked (minimum stay, dates taken) returns
   * `available: false` with Vrbo's reason, billed like any other answer.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vrbo-quote
   */
  quote(
    params: T.VrboRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.VrboQuoteResponse>> {
    return this.client.request<T.VrboQuoteResponse>('POST', '/v1/ota/vrbo', { body: params }, options);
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
   * `include_prices=true` adds the date picker's nightly figure per date,
   * labelled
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
    params?: T.VrboCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/vrbo/calendar', { body: params ?? {} }, options);
  }

  /**
   * Guest reviews with the owner's replies.
   *
   * Vrbo guest reviews. Ratings 0-10; each owner reply is dated. Page by
   * `start_index += size`.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vrbo-reviews
   */
  reviews(
    params?: T.VrboReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/vrbo/reviews', { body: params ?? {} }, options);
  }
}

/** Official hotel sites (direct rates): https://scrapercompany.com/hotel-direct-rates-api */
export class Official {
  constructor(private readonly client: Transport) {}

  /**
   * Rates from the hotel's own booking engine.
   *
   * Rates from the hotel's own booking engine.
   *
   * The hotel website is resolved to its booking page, then the booking
   * engine is detected automatically: over 50 are supported, with more added
   * regularly. The caller never chooses a vendor.
   * ``property_id`` is the rental or property key when ``property_ref`` ends
   * in one: the part after the last slash. Other engines leave it null.
   * ``property_ref`` itself is unchanged.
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
   * Credits: 4, or 19 for the few hotel sites that need more work to read; `x-credits-charged`
   * shows what a call cost. Failed requests are free.
   *
   * @see https://scrapercompany.com/docs/reference/official
   */
  rates(
    params: T.OfficialRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.OfficialResponse>> {
    return this.client.request<T.OfficialResponse>('POST', '/v1/official', { body: params }, options);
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
  sources(options?: RequestOptions): Promise<ApiResponse<T.OtaSourcesResponse>> {
    return this.client.request<T.OtaSourcesResponse>('GET', '/v1/ota/sources', {}, options);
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
  compare(
    params: T.CompareRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CompareResponse>> {
    return this.client.request<T.CompareResponse>('POST', '/v1/ota/compare', { body: params }, options);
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
  submit(
    params: T.CalendarJobRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CalendarJob>> {
    return this.client.request<T.CalendarJob>('POST', '/v1/jobs', { body: params, idempotent: true }, options);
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
    params?: T.CalendarJobsGetParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CalendarJob>> {
    return this.client.request<T.CalendarJob>('GET', `/v1/jobs/${encodeURIComponent(jobId)}`, { query: params }, options);
  }
}

/** Amadeus compatibility: https://scrapercompany.com/apis */
export class Amadeus {
  constructor(private readonly client: Transport) {}

  /**
   * Amadeus-compatible Flight Offers Search (v2/shopping/flight-offers).
   *
   * Drop-in replacement for retired Amadeus Self-Service Flight Offers Search (`GET
   * /v2/shopping/flight-offers`).
   *
   * Accepts Amadeus parameter names (`originLocationCode`, `destinationLocationCode`,
   * `departureDate`, `returnDate`, `adults`, `children`, `infants`, `travelClass`,
   * `nonStop`, `includedAirlineCodes`, `excludedAirlineCodes`, `maxPrice`,
   * `currencyCode`, `max`) and returns Amadeus-shaped `flight-offer` JSON with
   * `itineraries[].segments[]`, ISO-8601 durations, string prices, and
   * `dictionaries.carriers`.
   *
   * Credits: 2 per search (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amadeus-flight-offers
   */
  flightOffers(
    params: T.AmadeusFlightOffersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/amadeus/flight_offers', { body: params }, options);
  }

  /**
   * Amadeus-compatible Flight Cheapest Date Search (v1/shopping/flight-dates).
   *
   * Drop-in replacement for retired Amadeus Self-Service Flight Cheapest Date Search (`GET
   * /v1/shopping/flight-dates`).
   *
   * Scans departure dates around `departureDate` and returns Amadeus-shaped
   * `flight-date` objects sorted cheapest-first.
   *
   * Credits: 2 per search (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amadeus-cheapest-dates
   */
  cheapestDates(
    params: T.AmadeusCheapestDatesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/amadeus/cheapest_dates', { body: params }, options);
  }

  /**
   * Amadeus-compatible Flight Price Analysis (v1/analytics/itinerary-price-metrics).
   *
   * Drop-in replacement for retired Amadeus Self-Service Flight Price Analysis (`GET
   * /v1/analytics/itinerary-price-metrics`).
   *
   * Returns MINIMUM, FIRST, MEDIUM, THIRD, and MAXIMUM price quartiles from live itineraries plus
   * Google Flights price insights (`low`/`typical`/`high`).
   *
   * Credits: 2 per search (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amadeus-price-metrics
   */
  priceMetrics(
    params: T.AmadeusPriceMetricsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/amadeus/price_metrics', { body: params }, options);
  }
}

/** Attractions: https://scrapercompany.com/apis */
export class Attractions {
  constructor(private readonly client: Transport) {}

  /**
   * Ticket price and status for every visit date at a park.
   *
   * A theme park's day tickets for every visit date in a range.
   *
   * Name the park by `park` id (from GET /v1/attractions/parks) or by its website `url`. Each date
   * has a `status` (`open`, `closed`, `sold_out`, or `unavailable` when the park's shop lists
   * nothing for it), the headline `price` (the cheapest adult or one-price day ticket; free
   * tickets never count), `availability` where the park shows it, and every ticket with `price`,
   * `price_before_tax`, `tax` and `list_price` (the gate or undiscounted price).
   * `summary.cheapest_dates` lists the lowest priced open dates. Prices are in the park's own
   * currency.
   *
   * With `include_capacity`, each date also carries `capacity`: the park's
   * daily capacity (`total`), tickets sold (`sold`), `remaining` and
   * `percent_available`, each only where the park's shop states it (null
   * otherwise, and the whole object null for parks that show none).
   *
   * Credits: 4 per started 31 days, plus 2 per started 31 days with include_capacity (a calendar
   * with no priced date, an unknown park and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/attractions-calendar
   */
  calendar(
    params?: T.AttractionCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/attractions/calendar', { body: params ?? {} }, options);
  }

  /**
   * The theme parks the calendar covers.
   *
   * Every park /v1/attractions/calendar serves: its `id` (pass it as
   * `park`), name, operator, country, time zone, currency and website.
   * Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/attraction-parks
   */
  attractionParks(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/attractions/parks', {}, options);
  }
}

/** Aviation: https://scrapercompany.com/apis */
export class Aviation {
  constructor(private readonly client: Transport) {}

  /**
   * FAA aircraft registration by N-number.
   *
   * Current FAA registration: owner, make/model, serial, engine, airworthiness and certificate
   * dates.
   *
   * Read live. Only when the FAA registry blocks us or cannot be reached is
   * the record answered from the FAA's daily releasable database, marked
   * `data_source`, `data_as_of`, `partial` and `unavailable_fields`.
   *
   * Credits: 2 (a number with no current registration and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/aircraft-registration
   */
  registration(
    params: T.AircraftRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/aircraft/registration', { body: params }, options);
  }

  /**
   * FAA recent aircraft document-index receipts.
   *
   * FAA document-index receipts for one N-number, last 180 days.
   *
   * Each row carries collateral, document type, party (when the public page publishes it) and
   * receipt date. This is not a title opinion and not a complete chain: the FAA publishes only the
   * last 180 days here.
   *
   * Credits: 2 (an empty window and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/aircraft-documents
   */
  documents(
    params: T.AircraftRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/aircraft/documents', { body: params }, options);
  }

  /**
   * FAA registration plus recent document-index receipts.
   *
   * Current registration and last-180-day FAA document receipts in one call. The registration is
   * complete; the document window is not a full title chain.
   *
   * Credits: 4 (a number with no current registration and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/aircraft-records
   */
  records(params: T.AircraftRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/aircraft/records', { body: params }, options);
  }

  /**
   * Search the FAA aircraft registry.
   *
   * Search every US-registered aircraft (or the deregistered, reserved, dealer, document-index,
   * aircraft-model or engine-model tables) by N-number, owner name, manufacturer, model, state,
   * city, ZIP, year, type, seats, horsepower, status and dates. Up to 100 records a page, with the
   * total. 2 credits a page; a page with no records is free.
   *
   * From the FAA's daily releasable database: as fresh as the FAA's last working-day file
   * (``data_as_of``). Owners the FAA withholds are blank. For one aircraft's live record use
   * ``/v1/aircraft/registration``.
   *
   * Credits: 2 a page (a page with no records and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/aircraft-search
   */
  search(
    params?: T.AircraftSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/aircraft/search', { body: params ?? {} }, options);
  }
}

/** Car rental: https://scrapercompany.com/apis */
export class CarRental {
  constructor(private readonly client: Transport) {}

  /**
   * DiscoverCars: every supplier's offer for one rental.
   *
   * Car-rental offers from every supplier DiscoverCars sells at a place.
   *
   * One pick-up place (`location` text such as `LAX`, or `place_id`) and a
   * rental window. Each offer has the supplier, car, ACRISS code, class, the
   * rental `total` as DiscoverCars lists it in `currency`, free cancellation,
   * payment type, mileage, fuel policy, deposit and the supplier's rating;
   * `cheapest_by_class` gives the lowest total per car class. Offers come
   * cheapest first; `limit` caps how many are returned.
   *
   * Credits: 10 per search (no offers, an unknown place and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/discovercars-cars
   */
  discovercarsCars(
    params: T.DiscoverCarsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cars/discovercars', { body: params }, options);
  }

  /**
   * Sixt: every offer at one branch for one rental.
   *
   * Car-rental offers from Sixt's own fleet at one branch.
   *
   * One branch (`location` text such as `LAX`, or `branch_id` like
   * `BRANCH:40352`) and a rental window. Each offer has the car, ACRISS
   * code, class, the rental `total` (gross, as sixt.com shows it) with
   * `total_net` and `total_tax`, the gross price per day, seats, bags and
   * mileage. A pick-up too soon or outside what the branch sells is a 422; an
   * unknown branch a 404.
   *
   * Credits: 4 per search (no offers, an unknown branch and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sixt-cars
   */
  sixtCars(params: T.SixtRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cars/sixt', { body: params }, options);
  }

  /**
   * DiscoverCars: find place ids by name.
   *
   * Places DiscoverCars rents from for a text: airports, cities,
   * stations and downtown offices, best match first, with the `place_id`
   * `POST /v1/cars/discovercars` takes. A city also has an "all locations"
   * place. No match is an empty list and is not charged.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/discovercars-locations
   */
  discovercarsLocations(
    params: T.CarLocationsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cars/discovercars/locations', { body: params }, options);
  }

  /**
   * Sixt: find branch ids by name.
   *
   * Sixt branches for a text, best match first, with the `branch_id`
   * `POST /v1/cars/sixt` takes, the branch type (airport, train_station,
   * downtown), address and coordinates. A city lists all its branches
   * (`total` counts them). No branch is an empty list and is not charged.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sixt-locations
   */
  sixtLocations(
    params: T.CarLocationsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cars/sixt/locations', { body: params }, options);
  }
}

/** Cruises: https://scrapercompany.com/apis */
export class Cruisemapper {
  constructor(private readonly client: Transport) {}

  /**
   * Cruise search by region, port, ship, line, length and month.
   *
   * One page (15) of scheduled cruises, earliest departure first.
   *
   * Each cruise carries its id, departure date, ship, cruise line, nights, departure and arrival
   * port, round-trip flag and lowest listed price per person in USD. Filter by destination region,
   * cruise theme, departure port, port of call, ship, line, length, month and maximum price;
   * ports, ships and lines can be given by name, CruiseMapper URL or id. With include_itinerary
   * each cruise also gets its day-by-day ports with arrival and departure times and the route
   * distance. An empty page is not charged.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cruisemapper-cruises
   */
  cruises(
    params?: T.CruiseSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cruisemapper/cruises', { body: params ?? {} }, options);
  }

  /**
   * One cruise ship: specs, live position and cruises.
   *
   * One cruise ship by name, CruiseMapper URL or id.
   *
   * Returns IMO and MMSI, cruise line, photo, specifications (year built, flag, builder, class,
   * tonnage, length, beam, speed, passengers, crew, decks, cabins, sister ships, owner, operator),
   * the latest reported position with speed, course and destination, the current itinerary and
   * every listed cruise with date, length, departure port and lowest price. An unknown ship is a
   * 404 and is not charged.
   *
   * Credits: 3 (an unknown ship and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cruisemapper-ship
   */
  ship(params: T.CruiseShipRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cruisemapper/ship', { body: params }, options);
  }

  /**
   * Live positions of tracked cruise ships.
   *
   * Latest reported position of every tracked cruise ship (about 1,100 world-wide), optionally for
   * one cruise line and/or inside a lat/lon box.
   *
   * Each ship carries name, IMO, MMSI, flag, cruise line and operating brand, latitude and
   * longitude, speed in knots, course, heading, reported destination and report time (UTC). Course
   * and heading are null when the ship does not report them. An empty result is not charged.
   *
   * Credits: 2 per started 10 ships (a ship with no position and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cruisemapper-positions
   */
  positions(
    params?: T.CruisePositionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cruisemapper/positions', { body: params ?? {} }, options);
  }

  /**
   * A cruise port's ship calls for one month.
   *
   * One cruise port's schedule for a month (default: this month).
   *
   * Returns the port's name, country, region and local time, and every ship call with date, ship,
   * cruise line and local arrival and departure time. A time the port has not published is null.
   * The months with a published schedule are listed in available_months. An empty month is not
   * charged.
   *
   * Credits: 2 (an unknown port and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cruisemapper-port
   */
  port(params: T.CruisePortRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cruisemapper/port', { body: params }, options);
  }
}

/** FlightStats: https://scrapercompany.com/apis */
export class Flightstats {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch airport arrivals or departures flight board from FlightStats.
   *
   * Fetch live and scheduled airport arrivals or departures from FlightStats by airport code or
   * URL.
   *
   * Credits: 2 per airport board (empty boards, unknown airports and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/flightstats-airport
   */
  airport(
    params?: T.FlightStatsAirportRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightStatsAirportResponse>> {
    return this.client.request<T.FlightStatsAirportResponse>('POST', '/v1/flightstats/airport', { body: params ?? {} }, options);
  }

  /**
   * Fetch flights between two airports from FlightStats.
   *
   * Fetch scheduled and live flights on an origin-to-destination route from FlightStats.
   *
   * Credits: 2 per route schedule (empty routes, unknown airports and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/flightstats-route
   */
  route(
    params?: T.FlightStatsRouteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightStatsRouteResponse>> {
    return this.client.request<T.FlightStatsRouteResponse>('POST', '/v1/flightstats/route', { body: params ?? {} }, options);
  }

  /**
   * Fetch live flight status, gates, terminals, delays, and aircraft from FlightStats.
   *
   * Fetch live FlightStats status for an individual flight by flight code, carrier+number, or URL.
   *
   * Credits: 2 per flight lookup (unknown flights and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/flightstats-flight
   */
  flight(
    params?: T.FlightStatsFlightRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FlightStatsFlightResponse>> {
    return this.client.request<T.FlightStatsFlightResponse>('POST', '/v1/flightstats/flight', { body: params ?? {} }, options);
  }
}

/** FlixBus: https://scrapercompany.com/apis */
export class Flixbus {
  constructor(private readonly client: Transport) {}

  /**
   * Search FlixBus and FlixTrain cities and retrieve city UUIDs.
   *
   * Autocomplete FlixBus / FlixTrain cities with UUIDs, country codes, coordinates, and train
   * station flags.
   *
   * Credits: 2 per call of up to 30 cities (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/flixbus-cities
   */
  cities(
    params: T.FlixBusCitiesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/flixbus/cities', { body: params }, options);
  }

  /**
   * Search live FlixBus and FlixTrain departures and ticket prices.
   *
   * Search live FlixBus / FlixTrain trips between two city names or UUIDs with prices, durations,
   * stations, and seats left.
   *
   * Credits: 2 per call of up to 100 trips (no trips, an unknown city and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/flixbus-trips
   */
  trips(
    params: T.FlixBusTripsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/flixbus/trips', { body: params }, options);
  }
}

/** GetYourGuide: https://scrapercompany.com/apis */
export class Getyourguide {
  constructor(private readonly client: Transport) {}

  /**
   * GetYourGuide tours and activities in a place, 24 a page.
   *
   * One page (up to 24) of GetYourGuide tours and activities in a place.
   *
   * Give `query` (a city, area or landmark such as "Barcelona" or "Eiffel
   * Tower"; the answer's `location` says which place it matched), or a
   * GetYourGuide place `location` link or id. Activities come in
   * GetYourGuide's own order. Each row has the `activity_id` (feed it to
   * `/v1/getyourguide/activity` or `/v1/getyourguide/reviews`), title,
   * summary, link, rating and review count, the "from" price with the
   * original price and discount in your `currency`, category, image,
   * duration or validity, free-cancellation, skip-the-line and other flags,
   * how often it was booked yesterday, and availability.
   *
   * A place with no more activities (a page past the last) is an empty page and is not billed; a
   * query that matches no place is a 404 and is not billed. A refusal or a spent time budget is
   * 503 with `Retry-After` and is not billed.
   *
   * Credits: 2 per page of up to 24 activities (an empty page, an unmatched place and failed
   * requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/getyourguide-activities
   */
  activities(
    params?: T.GetYourGuideActivitiesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/getyourguide/activities', { body: params ?? {} }, options);
  }

  /**
   * One GetYourGuide activity in full.
   *
   * One GetYourGuide tour or activity in full, by `activity_id` or link.
   *
   * Title, rating and review count, the "from" price in your `currency`, the activity provider
   * (operator), short and full description, highlights, what is and is not included, duration,
   * cancellation policy, guide languages, the key details GetYourGuide lists, itinerary stops, the
   * place (breadcrumbs, country, city), audience notes (not suitable for, what to bring, not
   * allowed, know before you go) and images. An unknown activity is a 404 and is not billed. A
   * refusal or a spent time budget is 503 with `Retry-After` and is not billed.
   *
   * Credits: 10 per activity (an unknown activity and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/getyourguide-activity
   */
  activity(
    params?: T.GetYourGuideActivityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/getyourguide/activity', { body: params ?? {} }, options);
  }

  /**
   * The newest reviews of a GetYourGuide activity.
   *
   * Up to 50 of an activity's newest reviews, by `activity_id` or link.
   *
   * Each review has its rating, text, title, author first name and country, language, date,
   * traveler type and photo links; the answer also carries the activity's total review count,
   * average rating and per-category ratings (guide, value for money, ...). Page with `offset`;
   * GetYourGuide serves the latest ~350 reviews. An empty page is not billed; an unknown activity
   * is a 404 and is not billed.
   *
   * Credits: 2 per page of up to 50 reviews (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/getyourguide-reviews
   */
  reviews(
    params?: T.GetYourGuideReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/getyourguide/reviews', { body: params ?? {} }, options);
  }
}

/** Ikyu: https://scrapercompany.com/apis */
export class Ikyu {
  constructor(private readonly client: Transport) {}

  /**
   * Rooms and plans for one stay.
   *
   * Ikyu (一休.com): every room and plan for one stay.
   *
   *     JPY only. `total_tax_included` is the stay for every guest in the one
   *     room, with consumption tax included and the booking's own points used at
   *     once, as the site shows it; `total_without_points` is the same stay
   *     without them and `list_total` the plan before the site's own discount.
   *     `price` is the nightly average. Local accommodation and bathing taxes are
   *     paid at the hotel and never included. A full hotel answers
   *     `availability: sold_out`; dates not on sale are a 422. One room per
   *     quote.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ikyu-rooms
   */
  rooms(params: T.IkyuRequest, options?: RequestOptions): Promise<ApiResponse<T.IkyuResponse>> {
    return this.client.request<T.IkyuResponse>('POST', '/v1/ota/ikyu', { body: params }, options);
  }

  /**
   * Find an Ikyu hotel number by name.
   *
   * Ikyu hotel numbers for a hotel name in Japanese or English, from Ikyu's own search box, with
   * the `hotel_no` `POST /v1/ota/ikyu` takes. English names come back in English. No candidate is
   * free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ikyu-search
   */
  search(
    params: T.HotelNameLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/ikyu/search', { body: params }, options);
  }
}

/** Jalan: https://scrapercompany.com/apis */
export class Jalan {
  constructor(private readonly client: Transport) {}

  /**
   * Plans and rooms for one stay.
   *
   * Jalan (じゃらんnet): every plan and room for one stay.
   *
   * JPY only. `total_tax_included` is the stay for every adult in the one room, with consumption
   * tax and service charge included; `price` is its nightly average and `price_per_adult` the
   * cheapest night per adult. Local accommodation and bathing taxes are paid at the hotel and
   * never included. A sale keeps the struck-through total in `regular_total`.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/jalan-rooms
   */
  rooms(params: T.JalanRequest, options?: RequestOptions): Promise<ApiResponse<T.JalanResponse>> {
    return this.client.request<T.JalanResponse>('POST', '/v1/ota/jalan', { body: params }, options);
  }

  /**
   * Find a Jalan hotel number by name.
   *
   * Jalan hotel numbers for a hotel name, from Jalan's own search box, with the `hotel_no` `POST
   * /v1/ota/jalan` takes. Jalan names hotels in Japanese, so an English name with no match is
   * looked up on Yahoo! Travel for its Japanese name and searched again (`translated` says so). No
   * candidate is free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/jalan-search
   */
  search(
    params: T.HotelNameLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/jalan/search', { body: params }, options);
  }
}

/** Klook: https://scrapercompany.com/apis */
export class Klook {
  constructor(private readonly client: Transport) {}

  /**
   * Klook tours and activities by keyword or city.
   *
   * One page of Klook tours, attractions, and activities.
   *
   * Give `query` (e.g. "shibuya", "tokyo", "universal studios"), `city` (city
   * name such as "Tokyo", a Klook city link, or numeric id), `city_id`, or a
   * combination of `city`/`city_id` and `query`. Each activity carries its
   * `activity_id`, title, description, canonical link, rating, review count,
   * booking count, from-price and original price in your `currency`, tags,
   * promo badges, sold-out flag, and images.
   *
   * Empty pages, unmatched cities (404), and 503 refusals are not billed.
   *
   * Credits: 2 per page (an empty page, an unmatched city and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/klook-activities
   */
  activities(
    params?: T.KlookActivitiesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/klook/activities', { body: params ?? {} }, options);
  }

  /**
   * Resolve a city or destination name to Klook city IDs.
   *
   * Resolve a city or destination name to Klook `city_id` values.
   *
   * Feed `city_id` to `POST /v1/klook/activities`. Empty matches are not billed.
   *
   * Credits: 1 (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/klook-locations
   */
  locations(
    params: T.KlookLocationsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/klook/locations', { body: params }, options);
  }
}

/** lastminute.com: https://scrapercompany.com/apis */
export class Lastminute {
  constructor(private readonly client: Transport) {}

  /**
   * Headline price for one stay.
   *
   * lastminute.com: one hotel's headline price for one stay.
   *
   * The stay for one room as lastminute.com's deal card shows it ("Total
   * price for 2 nights"), in GBP, with the crossed-out price, free
   * cancellation, pay later and breakfast or room only. There is no room
   * list, and no tax is itemised. A hotel lastminute.com marks sold out
   * answers `availability: sold_out`; dates about a year out and past dates
   * are a 422; a hotel id with no page, or not listed for the stay, is a
   * 404.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/lastminute-price
   */
  price(
    params: T.LastminuteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.LastminuteResponse>> {
    return this.client.request<T.LastminuteResponse>('POST', '/v1/ota/lastminute', { body: params }, options);
  }

  /**
   * Find a lastminute.com hotel id by name.
   *
   * lastminute.com hotel ids for a hotel name, from the site's own search
   * box: each match has the `hotel_id` and `destination` code
   * `POST /v1/ota/lastminute` takes. A city name also fills `destinations`
   * (London is `TOR-5370`). No candidate is free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/lastminute-search
   */
  search(
    params: T.HotelNameLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/lastminute/search', { body: params }, options);
  }
}

/** Maritime: https://scrapercompany.com/apis */
export class Maritime {
  constructor(private readonly client: Transport) {}

  /**
   * Live vessels near a point (MarineTraffic).
   *
   * One call returns the vessels in the single map tile that contains the point. `zoom` is an
   * integer from 1 to 20 (default 12); a lower zoom covers more sea. There is no page token:
   * `total` is how many vessels this tile returned. `speed_knots` is speed in knots. Each position
   * is the latest one reported for that vessel in the tile. The response does not promise that
   * every vessel in the area is listed, or that a position is newer than any particular age.
   * `elapsed_s` is included with the position.
   *
   * A tile with no vessels is HTTP 200 and is not charged. A block, an upstream failure, or a tile
   * whose rows cannot be read is HTTP 503 with `Retry-After` and is not charged.
   *
   * Live AIS vessel positions in the MarineTraffic tile holding a point.
   *
   * Each vessel carries its latest reported position, speed (knots), course, heading, destination,
   * flag and dimensions. One tile answers per call; lower zooms cover more sea. An empty tile is
   * not charged.
   *
   * Credits: 2 when the tile contains vessels (an empty tile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/maritime-vessels
   */
  vessels(
    params: T.MaritimeVesselsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/maritime/vessels', { body: params }, options);
  }
}

/** OpenTable: https://scrapercompany.com/apis */
export class Opentable {
  constructor(private readonly client: Transport) {}

  /**
   * OpenTable restaurant search.
   *
   * Search OpenTable restaurants by keyword/location (up to 50 per page).
   *
   * Returns restaurant name, id, cuisine, neighborhood, price band, rating, review count, recent
   * reservations, address, coordinates, phone, top review, awards, photo, and profile URL. Empty
   * pages and 503 refusals are not billed.
   *
   * Credits: 5 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/opentable-search
   */
  search(
    params: T.OpenTableSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/opentable/search', { body: params }, options);
  }

  /**
   * One OpenTable restaurant profile with menus and reviews.
   *
   * Full OpenTable restaurant profile by `slug` or profile `url`.
   *
   * Includes description, cuisine, neighborhood, price band, ratings, hours, dress code, parking,
   * transit, chef, payment options, full menus, diner reviews, coordinates, and photos. Unknown
   * restaurants return 404 and are not billed.
   *
   * Credits: 5 (an unknown restaurant and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/opentable-restaurant
   */
  restaurant(
    params?: T.OpenTableRestaurantRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/opentable/restaurant', { body: params ?? {} }, options);
  }
}

/** Rakuten Travel: https://scrapercompany.com/apis */
export class Rakuten {
  constructor(private readonly client: Transport) {}

  /**
   * Room types and plans for one stay.
   *
   * Rakuten Travel (楽天トラベル): every room type and plan for one stay.
   *
   * JPY only. `price` is the room's nightly average and `total_tax_included` the whole stay for
   * one room with consumption tax included; local accommodation and bathing taxes are paid at the
   * hotel and never included. `member_price` is set when a plan has a member price. A full hotel
   * answers `availability: sold_out`; one room per quote.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/rakuten-rooms
   */
  rooms(
    params: T.RakutenRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.RakutenResponse>> {
    return this.client.request<T.RakutenResponse>('POST', '/v1/ota/rakuten', { body: params }, options);
  }

  /**
   * Find a Rakuten Travel hotel number by name.
   *
   * Rakuten Travel hotel numbers for a hotel name, from Rakuten's own keyword search, with the
   * `hotel_no` `POST /v1/ota/rakuten` takes. Rakuten lists hotels under Japanese names only, so an
   * English name with no match is looked up on Yahoo! Travel for its Japanese name and searched
   * again (`translated` says so). No candidate is free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/rakuten-search
   */
  search(
    params: T.HotelNameLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/rakuten/search', { body: params }, options);
  }
}

/** Ryanair: https://scrapercompany.com/apis */
export class Ryanair {
  constructor(private readonly client: Transport) {}

  /**
   * Search lowest Ryanair one-way fares from an origin airport.
   *
   * Search Ryanair's lowest one-way flight prices across a date window.
   *
   * Credits: 2 per call of up to 100 fares (no fares and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ryanair-oneway
   */
  oneway(
    params: T.RyanairOnewayRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ryanair/oneway', { body: params }, options);
  }

  /**
   * Search lowest Ryanair round-trip fares across outbound and return windows.
   *
   * Search Ryanair's lowest round-trip flight deals with outbound and inbound leg details.
   *
   * Credits: 2 per call of up to 100 fares (no fares and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ryanair-roundtrip
   */
  roundtrip(
    params: T.RyanairRoundtripRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ryanair/roundtrip', { body: params }, options);
  }
}

/** Skyscanner: https://scrapercompany.com/apis */
export class Skyscanner {
  constructor(private readonly client: Transport) {}

  /**
   * Skyscanner indicative fares for a route.
   *
   * Cheapest indicative fares by IATA code, for a month, a day or the next twelve months.
   *
   * Prices are Skyscanner's recent cheapest fares, not a live search: no airlines, times or
   * segments. A month or day returns the cheapest connecting and non-stop fares it has, each with
   * its date. With no date, the twelve-month table is return fares; each row's `trip_type` says
   * which. A route with no fare returns an empty list and is not billed.
   *
   * Credits: 2 per route (no fares and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/skyscanner-prices
   */
  prices(
    params: T.SkyscannerPricesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/skyscanner/prices', { body: params }, options);
  }
}

/** Tiqets: https://scrapercompany.com/apis */
export class Tiqets {
  constructor(private readonly client: Transport) {}

  /**
   * Search Tiqets tours, museum tickets, and attractions.
   *
   * Search Tiqets tours, museum tickets, and attractions by keyword/city or listing URL with
   * pricing, rating, and review count.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiqets-search
   */
  search(
    params?: T.TiqetsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiqets/search', { body: params ?? {} }, options);
  }

  /**
   * Fetch full Tiqets activity/venue details and featured reviews.
   *
   * Fetch full details, pricing, rating, images, and featured reviews for a single Tiqets activity
   * or venue URL.
   *
   * Credits: 2 per activity (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiqets-activity
   */
  activity(
    params: T.TiqetsActivityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiqets/activity', { body: params }, options);
  }
}

/** Trip.com: https://scrapercompany.com/apis */
export class Tripcom {
  constructor(private readonly client: Transport) {}

  /**
   * Stay rate and itemized tax/fee breakdown for one Trip.com hotel.
   *
   * Live Trip.com stay rate, room summary, and itemized price breakdown (room subtotal, online
   * taxes & fees, prepay total, and due-at-hotel mandatory/resort fees) for one hotel.
   *
   * Supply `hotel_id` (from `POST /v1/ota/tripcom/search`) or a Trip.com hotel
   * `url`. Passing `city_id` avoids a separate city lookup. Unavailable dates
   * return `available: false` (unbilled when no rate is returned).
   *
   * Credits: 12 (an unavailable stay and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripcom-rates
   */
  rates(
    params: T.TripcomRatesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/tripcom', { body: params }, options);
  }

  /**
   * Trip.com city hotel listings with live prices and breakdowns.
   *
   * Search Trip.com hotels in a city for stay dates with live nightly and tax-inclusive total
   * prices, room types, guest ratings, coordinates, and itemized price breakdowns. Empty answers
   * are not billed.
   *
   * Credits: 4 (no hotels and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripcom-hotels
   */
  hotels(
    params: T.TripcomHotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/tripcom/hotels', { body: params }, options);
  }

  /**
   * Guest reviews with the hotel's replies.
   *
   * Trip.com guest reviews, newest first by default. Ratings 0-10; rows written on Ctrip carry
   * `provider: "ctrip"`. The hotel's reply and its date ride on the row. Trip.com folds repeat
   * stays by the same guest, so paging covers fewer rows than `total` (a warning says how many).
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tripcom-reviews
   */
  reviews(
    params: T.TripcomReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/tripcom/reviews', { body: params }, options);
  }
}

/** Trivago: https://scrapercompany.com/apis */
export class Trivago {
  constructor(private readonly client: Transport) {}

  /**
   * Every partner's deal for one stay.
   *
   * Trivago metasearch: each partner's deals for one hotel and stay.
   *
   * Partners include Booking.com, Expedia, Agoda, Trip.com, Priceline and the
   * hotel's own site. Each offer's `total` is the stay for every room with
   * taxes and fees as the partner reported them to Trivago; `price` is the
   * stay as Trivago shows it in the `market` (before taxes in the US, all-in
   * in Europe). Amounts are whole units. `property` carries the cheapest
   * `total`. A finished search with no deal is `availability: sold_out`;
   * one still running after the wait (`complete: false`) keeps the deals
   * that came.
   *
   * Name the hotel by `hotel_id`, a Trivago hotel `url`, or `name` (+
   * `city`), looked up in Trivago's suggestions: `resolved` says which hotel
   * was used.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/trivago-deals
   */
  deals(
    params: T.TrivagoRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.TrivagoResponse>> {
    return this.client.request<T.TrivagoResponse>('POST', '/v1/ota/trivago', { body: params }, options);
  }
}

/** Viator: https://scrapercompany.com/apis */
export class Viator {
  constructor(private readonly client: Transport) {}

  /**
   * Viator tours and activities by query or destination, 24 a page.
   *
   * One page (up to 24) of Viator tours and activities.
   *
   * Give `query` (free text such as "Colosseum", "Paris food tour" or
   * "Grand Canyon") or `location` (a Viator destination link such as
   * ``https://www.viator.com/Paris/d479-ttd`` or destination id such as
   * ``479`` or ``d479``). Each row carries `product_code` (feed it to
   * `/v1/viator/activity` or `/v1/viator/reviews`), title, description, link,
   * rating and review count, from-price and original/discount amount in your
   * `currency`, destination, duration, free-cancellation and likely-to-sell-out
   * flags, badges, languages, and image.
   *
   * An empty page is not billed; an unknown destination is a 404 and is not billed. A refusal or a
   * spent time budget is 503 with `Retry-After` and is not billed.
   *
   * Credits: 2 per page (an empty page, an unknown destination and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/viator-activities
   */
  activities(
    params?: T.ViatorActivitiesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/viator/activities', { body: params ?? {} }, options);
  }

  /**
   * One Viator tour or activity in full.
   *
   * One Viator tour or activity in full, by `product_code` or tour link.
   *
   * Title, Tripadvisor location id, rating and review count, from-price and sale/sell-out flags in
   * your `currency`, duration, free-cancellation and private-tour flags, offered languages, full
   * overview, inclusions, exclusions, additional info, cancellation policy, itinerary stops (with
   * durations, admission status, and coordinates), departure and return locations, tour options,
   * FAQs, breadcrumbs, AI review summary, and images. An unknown tour is a 404 and is not billed.
   *
   * Credits: 2 (an unknown tour and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/viator-activity
   */
  activity(
    params?: T.ViatorActivityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/viator/activity', { body: params ?? {} }, options);
  }

  /**
   * Reviews and AI summary of a Viator tour.
   *
   * Up to 30 reviews and the AI review summary of a Viator tour.
   *
   * Give `product_code` or a Viator tour `url`. Each review carries its
   * rating, title, text, author username, published date, travel date,
   * helpful votes, party type, provider (`viator` or `tripadvisor`),
   * operator response, and photos; the answer also carries the tour's
   * combined `total_reviews`, `viator_review_count`, average `rating`, and
   * `ai_review_summary`. An empty review list is not billed; an unknown tour
   * is a 404 and is not billed.
   *
   * Credits: 2 (no reviews, an unknown tour and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/viator-reviews
   */
  reviews(
    params?: T.ViatorReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/viator/reviews', { body: params ?? {} }, options);
  }
}

/** Yahoo! Travel: https://scrapercompany.com/apis */
export class YahooTravel {
  constructor(private readonly client: Transport) {}

  /**
   * Rooms and plans for one stay.
   *
   * Yahoo! Travel (Yahoo!トラベル, on the Ikyu platform): every room and plan for one stay.
   *
   *     JPY only. `total_tax_included` is the stay for every guest in the one
   *     room, with consumption tax included and the booking's own points used at
   *     once, as the site shows it; `total_without_points` is the same stay
   *     without them and `list_total` the plan before the site's own discount.
   *     `price` is the nightly average. Local accommodation and bathing taxes are
   *     paid at the hotel and never included. A full hotel answers
   *     `availability: sold_out`; dates not on sale are a 422. One room per
   *     quote.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/yahoo-travel-rooms
   */
  rooms(
    params: T.YahooTravelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.YahooTravelResponse>> {
    return this.client.request<T.YahooTravelResponse>('POST', '/v1/ota/yahoo_travel', { body: params }, options);
  }

  /**
   * Find a Yahoo! Travel hotel number by name.
   *
   * Yahoo! Travel hotel numbers for a hotel name in Japanese or English, with the `hotel_no` `POST
   * /v1/ota/yahoo_travel` takes. Yahoo! Travel sells some hotels Ikyu does not (numbers starting
   * 009). An English search gives English names with `name_ja` beside them. No candidate is free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/yahoo-travel-search
   */
  search(
    params: T.HotelNameLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/yahoo_travel/search', { body: params }, options);
  }
}

/** Yanolja: https://scrapercompany.com/apis */
export class Yanolja {
  constructor(private readonly client: Transport) {}

  /**
   * Rooms and rate plans for one stay.
   *
   * NOL (Yanolja): every room type and rate plan at one Korean stay.
   *
   * KRW only. `total` is the stay for one room as it goes into the cart,
   * before coupons and points; `list_total` is before NOL's own discount and
   * `price` the nightly average. Plans that cannot be booked (sold out, too
   * many guests for the room) come back with `bookable: false`, NOL's reason
   * and no price. A stay NOL marks sold out answers `availability:
   * sold_out`; dates it does not sell, stays longer than the property allows
   * and parties no room takes are a 422.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/yanolja-rooms
   */
  rooms(
    params: T.YanoljaRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.YanoljaResponse>> {
    return this.client.request<T.YanoljaResponse>('POST', '/v1/ota/yanolja', { body: params }, options);
  }

  /**
   * Find a NOL (Yanolja) stay id by name.
   *
   * NOL stay ids for a property name in Korea, from NOL's own search box, with the `stay_id` `POST
   * /v1/ota/yanolja` takes as `stay`. Names are Korean; an English name matches when NOL keeps it
   * (often in brackets) or its romanisation is close. No candidate is free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/yanolja-search
   */
  search(
    params: T.HotelNameLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ota/yanolja/search', { body: params }, options);
  }
}

/** ZenHotels: https://scrapercompany.com/apis */
export class Zenhotels {
  constructor(private readonly client: Transport) {}

  /**
   * Rooms and rates for one stay.
   *
   * ZenHotels: every room and rate at one hotel for one stay.
   *
   * Each rate's `total` is the stay for every room with the taxes the rate shows (VAT, often city
   * and occupancy taxes). Taxes paid at the hotel (a resort fee, a city tax) are in
   * `taxes_at_hotel`, sometimes in the hotel's own currency; `total_with_hotel_taxes` adds them
   * when they are in the stay's currency, else it is null. A hotel with no room for the stay is
   * `availability: sold_out`; dates ZenHotels does not sell yet (about a year out), past dates and
   * stays over 30 nights are a 422.
   *
   * Name the hotel by its ZenHotels `url`, its slug (`hotel`), or `name` (+
   * `city`), looked up in the site's search box: `resolved` says which hotel
   * was used.
   *
   * Credits: 12 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/zenhotels-rooms
   */
  rooms(
    params: T.ZenHotelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.ZenHotelsResponse>> {
    return this.client.request<T.ZenHotelsResponse>('POST', '/v1/ota/zenhotels', { body: params }, options);
  }
}
