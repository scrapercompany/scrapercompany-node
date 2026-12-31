// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** DraftKings: https://scrapercompany.com/apis */
export class Draftkings {
  constructor(private readonly client: Transport) {}

  /**
   * List active DraftKings DFS slates (draft groups) by sport.
   *
   * List live DraftKings DFS slates with draft group IDs, game counts, start times and contest
   * counts.
   *
   * Credits: 2 per call of up to 100 slates (no slates and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/draftkings-slates
   */
  slates(
    params?: T.DraftKingsSlatesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/draftkings/slates', { body: params ?? {} }, options);
  }

  /**
   * List live DraftKings DFS contests ranked by prize pool.
   *
   * List DraftKings DFS contests with prize pool, entry fee, fill percentage and guaranteed
   * status.
   *
   * Credits: 2 per call of up to 200 contests (no contests and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/draftkings-contests
   */
  contests(
    params?: T.DraftKingsContestsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/draftkings/contests', { body: params ?? {} }, options);
  }

  /**
   * Fetch player salary pool for a DraftKings DFS slate.
   *
   * Fetch deduplicated DraftKings DFS player salaries, positions, teams, injury status, FPPG and
   * matchups.
   *
   * Credits: 2 per call of up to 500 players (an unknown slate and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/draftkings-salaries
   */
  salaries(
    params: T.DraftKingsSalariesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/draftkings/salaries', { body: params }, options);
  }
}

/** ESPN Sports: https://scrapercompany.com/apis */
export class Espn {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch live or scheduled scores and match results from ESPN (ATP/WTA Tennis, NBA, NFL, EPL, UCL
   * & more).
   *
   * Fetch ESPN scoreboard events, competitors, scores, linescores, and betting odds for any
   * supported league.
   *
   * Credits: 2 per scoreboard request (empty scoreboards and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/espn-scoreboard
   */
  scoreboard(
    params: T.EspnScoreboardRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.EspnScoreboardResponse>> {
    return this.client.request<T.EspnScoreboardResponse>('POST', '/v1/espn/scoreboard', { body: params }, options);
  }

  /**
   * Fetch league standings tables from ESPN (NBA, NFL, MLB, NHL, EPL, La Liga, MLS & more).
   *
   * Fetch conference/division standings, records, points, and differentials from ESPN.
   *
   * Credits: 2 per standings request (empty standings and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/espn-standings
   */
  standings(
    params: T.EspnStandingsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.EspnStandingsResponse>> {
    return this.client.request<T.EspnStandingsResponse>('POST', '/v1/espn/standings', { body: params }, options);
  }

  /**
   * Fetch latest sports news headlines and articles from ESPN for any league.
   *
   * Fetch latest ESPN news headlines, summaries, publish timestamps, and URLs for a league.
   *
   * Credits: 2 per news page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/espn-news
   */
  news(
    params: T.EspnNewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.EspnNewsResponse>> {
    return this.client.request<T.EspnNewsResponse>('POST', '/v1/espn/news', { body: params }, options);
  }
}

/** Events: https://scrapercompany.com/apis */
export class Events {
  constructor(private readonly client: Transport) {}

  /**
   * Events from one provider, with a plain city.
   *
   * One page of events from a single provider, in a shared schema.
   *
   * Pass `source` (eventbrite, luma, residentadvisor, tradeshows, songkick, runsignup, sports,
   * eventim, bandsintown, livenation, dice, allevents, university or 10times) plus a plain `city`
   * where the source is city-based. Common dates, category, limit and page are translated into
   * that provider's native input; `source_params` carries fields the source requires (league,
   * area_id, metro_area, institution_id, site, state, industry, event_type, month). The
   * per-provider routes stay available unchanged. There is no multi-source fan-out.
   *
   * Credits: 2, or 1 for sports and Live Nation (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/events-search
   */
  search(
    params: T.EventsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/search', { body: params }, options);
  }

  /**
   * Eventbrite events by city.
   *
   * One page (~20) of Eventbrite events from a city landing page.
   *
   * Each event carries name, dates, venue location with geo coordinates,
   * the browse category it was listed under (`category`, e.g.
   * `food-and-drink`), whether it is in person or online
   * (`attendance_mode`), and the organizer. `price` is null here: the
   * city pages carry no ticket prices. /v1/events/eventbrite/event
   * returns them.
   *
   * Note: Results are relevance-ordered samples from the city, not a complete chronological
   * listing.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/eventbrite-search
   */
  eventbriteSearch(
    params: T.EventbriteSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/eventbrite/search', { body: params }, options);
  }

  /**
   * Eventbrite event detail.
   *
   * Eventbrite event detail page with full description and pricing.
   *
   * Returns complete event data including description, organizer info, structured pricing, and
   * venue details.
   *
   * Credits: 2 (a missing event and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/eventbrite-event
   */
  eventbriteEvent(
    params: T.EventbriteEventRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/eventbrite/event', { body: params }, options);
  }

  /**
   * Luma events by location.
   *
   * Luma events by city or coordinates.
   *
   * Returns tech meetups and community events with dates, location, hosts, and guest/interested
   * counts. Luma events are primarily tech-focused.
   *
   * Provide either city or both latitude/longitude.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/luma-search
   */
  lumaSearch(
    params?: T.LumaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/luma/search', { body: params ?? {} }, options);
  }

  /**
   * Resident Advisor club nights and festivals.
   *
   * Resident Advisor events: club nights, festivals, and electronic music.
   *
   * Returns events with lineups, interested counts, venue info, and genres. The interested count
   * serves as an attendance/popularity signal.
   *
   * area_id is RA's internal area code. Common area IDs: 8=New York, 13=London, 23=Los Angeles,
   * 34=Berlin. Events from date_from (default today) onwards.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/residentadvisor-search
   */
  residentadvisorSearch(
    params: T.ResidentAdvisorSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/residentadvisor/search', { body: params }, options);
  }

  /**
   * Upcoming trade fairs by country (EventsEye).
   *
   * Upcoming trade fairs, expos and conferences in one country.
   *
   * From EventsEye's country listings: name, description, start/end date, city, venue and
   * EventsEye URL. Fairs that already ended are skipped. An unknown country is a free 404.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tradeshows-search
   */
  tradeshowsSearch(
    params: T.TradeShowsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/tradeshows/search', { body: params }, options);
  }

  /**
   * Songkick concerts and festivals.
   *
   * Upcoming Songkick concerts and festivals for one metro area or venue.
   *
   * metro_area is Songkick's id-slug from the metro URL, e.g. 27396-canada-toronto
   * (songkick.com/metro-areas/27396-canada-toronto). An unknown id is a free 404. To search by
   * plain city name use /v1/events/search with source songkick.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/songkick-search
   */
  songkickSearch(
    params?: T.SongkickSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/songkick/search', { body: params ?? {} }, options);
  }

  /**
   * RunSignup race calendar.
   *
   * Upcoming runs, marathons and triathlons from RunSignup.
   *
   * By US state (optionally city) or ZIP code and radius; races from start_date (default today).
   * Each race has name, next date, city, state, event types and RunSignup URL.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/races-search
   */
  racesSearch(
    params?: T.RacesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/races/search', { body: params ?? {} }, options);
  }

  /**
   * Sports schedule for one league-day.
   *
   * One league-day of games from ESPN's public scoreboard (facts only).
   *
   * Teams, start time (UTC), venue name/city/country, indoor flag, status and attendance on
   * completed games. MLB adds stadium capacity and coordinates from MLB statsapi. 1 credit; a day
   * with no games is free.
   *
   * Credits: 1 per league-day (an empty schedule and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sports-schedule
   */
  sportsSchedule(
    params: T.SportsScheduleRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/sports/schedule', { body: params }, options);
  }

  /**
   * Eventim events in one city (DE/AT/CH/NL).
   *
   * Up to 50 Eventim product groups (tours, series, events) in one city.
   *
   * Name, link, first/last date, categories, venue name/city/postcode, status (Available/SoldOut)
   * and rating count. 2 credits; no results is free.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/eventim-search
   */
  eventimSearch(
    params: T.EventimSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/eventim/search', { body: params }, options);
  }

  /**
   * Bandsintown concerts by city.
   *
   * Upcoming concerts on a Bandsintown city page with public RSVP totals.
   *
   * Only the aggregate RSVP count per concert; never who RSVP'd. 2 credits; no results is free.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bandsintown-search
   */
  bandsintownSearch(
    params: T.BandsintownSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/bandsintown/search', { body: params }, options);
  }

  /**
   * Live Nation events (AU/NZ/UK).
   *
   * One page (20) of Live Nation AU/NZ/UK concerts and festivals.
   *
   * Venue, IANA timezone, genres, lineup and ticket status. US Live Nation events are Ticketmaster
   * inventory. 1 credit; no results is free.
   *
   * Credits: 1 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/livenation-search
   */
  livenationSearch(
    params: T.LiveNationSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/livenation/search', { body: params }, options);
  }

  /**
   * Dice events by city.
   *
   * The first page (up to 30) of Dice club nights, gigs and festivals.
   *
   * Start/end time, venue, lowest price and on-sale / sold-out status. 2 credits; an empty page is
   * free.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dice-search
   */
  diceSearch(
    params: T.DiceSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/dice/search', { body: params }, options);
  }

  /**
   * AllEvents events by city.
   *
   * Community events, festivals and fairs on an AllEvents.in city page.
   *
   * Venue, address and coordinates per event. 2 credits; an empty page is free.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/allevents-search
   */
  alleventsSearch(
    params: T.AllEventsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/allevents/search', { body: params }, options);
  }

  /**
   * University academic calendar key dates.
   *
   * Move-in, classes, breaks, finals and commencement for one school-year.
   *
   * Registry: UT Austin and Ohio State. 2 credits per school-year.
   *
   * Credits: 2 per school-year (an empty calendar and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/university-calendar
   */
  universityCalendar(
    params: T.UniversityCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/university/calendar', { body: params }, options);
  }

  /**
   * 10times trade shows and conferences by city or country.
   *
   * One 10times listing page of trade shows, conferences and expos.
   *
   * Pass a city slug (nashville-us) or a country slug (usa). Optional industry, event_type
   * (tradeshows or conferences) and month filters. The public list may be capped (the page can say
   * "Sign in to view more"); this route never signs in. 15 credits; an empty public list is free.
   * A refusal or a changed page is 503; unknown slugs are 422.
   *
   * Credits: 15 per listing page (an empty list and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tentimes-search
   */
  tentimesSearch(
    params?: T.TenTimesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/10times/search', { body: params ?? {} }, options);
  }

  /**
   * 10times event detail.
   *
   * One 10times event page: name, dates, venue, organizer and counts.
   *
   * Accepts a full https://10times.com/{slug} URL or a slug such as spiel. Roster suffixes are
   * stripped. A page that does not finish loading in time is 503. 15 credits; failures are free.
   *
   * Credits: 15 per event (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tentimes-event
   */
  tentimesEvent(
    params: T.TenTimesEventRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/events/10times/event', { body: params }, options);
  }

  /**
   * SeatGeek events with live price stats.
   *
   * One page of SeatGeek events.
   *
   * Each event carries local/UTC dates, venue and performers, plus the live secondary-market price
   * stats: lowest, median, average, highest, listing and ticket counts.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/seatgeek-search
   */
  seatgeekSearch(
    params: T.SeatGeekSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/seatgeek/search', { body: params }, options);
  }

  /**
   * Ticketmaster events by keyword.
   *
   * One Ticketmaster search page (20 events).
   *
   * Each event carries local and UTC dates, venue, artists, category, its status flags and
   * canonical URL. Ticket prices are not in the search payload.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ticketmaster-search
   */
  ticketmasterSearch(
    params?: T.TicketmasterSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ticketmaster/search', { body: params ?? {} }, options);
  }

  /**
   * StubHub events by keyword.
   *
   * One page (20) of StubHub events.
   *
   * Each event carries local date/time, venue, URL and whether it has active listings. The search
   * payload does not carry prices; see the event page. Can take several seconds.
   *
   * Credits: 5 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stubhub-search
   */
  stubhubSearch(
    params?: T.StubHubSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/stubhub/search', { body: params ?? {} }, options);
  }
}

/** Facebook Events: https://scrapercompany.com/apis */
export class FacebookEvents {
  constructor(private readonly client: Transport) {}

  /**
   * Public events from one Facebook events listing page.
   *
   * One page of public events from a Facebook events listing URL.
   *
   * An explore (city/place) page such as
   * `facebook.com/events/explore/wichita-kansas/105674782800210/`, or a
   * Page's public events page: the cards on that page.
   * An empty page is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-events-list
   */
  list(
    params: T.FacebookEventsListRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/events', { body: params }, options);
  }

  /**
   * One public Facebook event's detail by id or link.
   *
   * One public event in full, by `event_id` or its Facebook link.
   *
   * The listing row plus the about payload: end time and the event timezone abbreviation as
   * Facebook prints it, the full description, the canceled flag, the ticket URL when the organizer
   * gave one, and the hosts ("Event by …": name, id, profile link). The event's own exact
   * going/interested counts are not in the signed-out payload, so the counts here are parsed from
   * Facebook's own rounded sentence (carried verbatim in `social_context`). A deleted or private
   * event is a 404 and is not billed.
   *
   * Credits: 2 (a missing event and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-event
   */
  event(
    params?: T.FacebookEventRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/event', { body: params ?? {} }, options);
  }
}

/** Meetup: https://scrapercompany.com/apis */
export class Meetup {
  constructor(private readonly client: Transport) {}

  /**
   * Search public Meetup events by keyword, location, and format.
   *
   * Search public Meetup community events with dates, RSVP counts, fees, host groups, and venues.
   *
   * Credits: 2 per call of up to 50 events (no events and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/meetup-search
   */
  search(
    params: T.MeetupSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/meetup/search', { body: params }, options);
  }
}

/** Odds Comparison: https://scrapercompany.com/apis */
export class Odds {
  constructor(private readonly client: Transport) {}

  /**
   * Compare odds for a game or a question across sites.
   *
   * Game mode (``sport`` + ``teams``): the moneyline on Polymarket, Kalshi, Pinnacle and FanDuel
   * side by side, with the best price and the no-vig consensus for each team. Question mode
   * (``query``): the matching markets on Polymarket, Kalshi, PredictIt and Smarkets, and each
   * outcome's price on every site that lists the same question.
   *
   * Credits: 5 per call, one game or one question across up to four sites (nothing matched and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/odds-compare
   */
  compare(
    params?: T.OddsCompareRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/odds/compare', { body: params ?? {} }, options);
  }
}

/** Transfermarkt: https://scrapercompany.com/apis */
export class Transfermarkt {
  constructor(private readonly client: Transport) {}

  /**
   * Search football players and market valuations on Transfermarkt.
   *
   * Search football players on Transfermarkt by name, returning clubs, ages, positions, and market
   * values.
   *
   * Credits: 2 per search (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/transfermarkt-search
   */
  search(
    params: T.TransfermarktSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.TransfermarktSearchResponse>> {
    return this.client.request<T.TransfermarktSearchResponse>('POST', '/v1/transfermarkt/search', { body: params }, options);
  }

  /**
   * Fetch a football player's full profile and market value on Transfermarkt.
   *
   * Fetch player bio, club, contract expiry, agent, nationality, and market valuation from
   * Transfermarkt.
   *
   * Credits: 2 per player profile (unknown players and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/transfermarkt-player
   */
  player(
    params: T.TransfermarktPlayerRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.TransfermarktPlayerResponse>> {
    return this.client.request<T.TransfermarktPlayerResponse>('POST', '/v1/transfermarkt/player', { body: params }, options);
  }
}
