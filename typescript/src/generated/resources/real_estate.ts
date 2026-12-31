// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Zillow: https://scrapercompany.com/apis */
export class Zillow {
  constructor(private readonly client: Transport) {}

  /**
   * Zillow for-sale homes by location.
   *
   * One Zillow search page (~40 listings).
   *
   * Each listing carries price, address, beds/baths, size, status, coordinates, photo and the
   * detail URL. Pass a location name or a Zillow search URL.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/zillow-search
   */
  search(
    params?: T.ZillowSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/zillow/search', { body: params ?? {} }, options);
  }

  /**
   * One Zillow property's facts, description and photos.
   *
   * One Zillow listing: price, status, facts, description, HOA and photos. Can take several
   * seconds.
   *
   * Credits: 2 (a listing with no price or address, a removed listing and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/zillow-property
   */
  property(
    params: T.ZillowPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/zillow/property', { body: params }, options);
  }
}

/** Redfin: https://scrapercompany.com/apis */
export class Redfin {
  constructor(private readonly client: Transport) {}

  /**
   * Redfin for-sale homes by city, ZIP or neighborhood.
   *
   * One page of active Redfin listings (up to 350).
   *
   * Pass a city, zipcode or neighborhood page. Each listing carries price, address, beds/baths,
   * size, year built, property type, coordinates, status, MLS id and the Redfin detail URL.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/redfin-search
   */
  search(
    params: T.RedfinSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/redfin/search', { body: params }, options);
  }

  /**
   * One Redfin property's facts, remarks and photos.
   *
   * One Redfin listing: price, status, facts, MLS id, description, agents and photos. Can take
   * several seconds.
   *
   * Credits: 5 (a listing with no price or address, a removed listing and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/redfin-property
   */
  property(
    params: T.RedfinPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/redfin/property', { body: params }, options);
  }
}

/** Realtor.com: https://scrapercompany.com/apis */
export class Realtor {
  constructor(private readonly client: Transport) {}

  /**
   * Realtor.com (US) listings by city, ZIP or URL.
   *
   * Search Realtor.com (US) homes for sale, for rent, or recently sold.
   *
   * Supports city/state, ZIP code, or a realtor.com search URL, with price, beds, baths, sqft,
   * property-type, sort, and offset pagination filters.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/realtor-search
   */
  search(
    params?: T.RealtorSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/realtor/search', { body: params ?? {} }, options);
  }

  /**
   * One Realtor.com (US) property's full record.
   *
   * One Realtor.com (US) property by property_id or listing URL.
   *
   * Returns pricing, HOA fee, address, coordinates, description, categorized details, photos,
   * advertisers, tax history, property history, and nearby schools. An unknown property is a free
   * 404.
   *
   * Credits: 2 (an unknown property and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/realtor-property
   */
  property(
    params?: T.RealtorPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/realtor/property', { body: params ?? {} }, options);
  }
}

/** Crexi: https://scrapercompany.com/apis */
export class Crexi {
  constructor(private readonly client: Transport) {}

  /**
   * Crexi commercial real-estate search (for sale or for lease).
   *
   * Search Crexi commercial listings (for sale or for lease).
   *
   * Supports filtering by location (city, state, ZIP, or bounding box), property types (Retail,
   * Office, Industrial, Multifamily, Land, Hospitality, etc.), price/rate, cap rate, square
   * footage, sort order and pagination. Empty results are free.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/crexi-search
   */
  search(
    params?: T.CrexiSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/crexi/search', { body: params ?? {} }, options);
  }

  /**
   * One Crexi commercial property's facts, highlights, brokers and photos.
   *
   * Fetch one Crexi commercial listing by URL or property_id.
   *
   * Returns asking price or lease rate, cap rate, NOI, square footage, lot size, property
   * types/subtypes, investment highlights, marketing description, brokers, broker of record,
   * spaces (for lease) and gallery photos.
   *
   * Credits: 2 (an unknown property and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/crexi-property
   */
  property(
    params?: T.CrexiPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/crexi/property', { body: params ?? {} }, options);
  }
}

/** StreetEasy: https://scrapercompany.com/apis */
export class Streeteasy {
  constructor(private readonly client: Transport) {}

  /**
   * StreetEasy NYC rentals or sales in one area.
   *
   * `mode` is `rent` or `sale` (default `rent`). `area` is an area slug such as `brooklyn` or `park-slope`, or a StreetEasy search link, and is New York City only (default `brooklyn`). `status` is `open` or `closed` (default `open`). `sort` is a StreetEasy sort name such as `price_desc`. `page` is 1 to 100 (default 1); StreetEasy caps search at 100 pages. One upstream page is about 14 rentals or about 38 sales.
   *
   * `max_results` (1 to 200) collects that many listings from page 1 onward in one call. It reserves 2 credits for each page it may have to fetch and charges only the pages it fetches. Set `page` to 1, or leave it unset, when `max_results` is set: any other page is HTTP 422. A walk that runs out of time, or is blocked after the first page, returns the rows so far with `truncated: true` and bills `pages_fetched`.
   *
   * An empty page is HTTP 200 and is not charged. A page past the last one is HTTP 404 and is not
   * charged. A block before any page is fetched is HTTP 503 with `Retry-After` and is not charged.
   *
   * One page of StreetEasy listings in a New York City area.
   *
   * Each listing carries rent (or price) and net-effective rent, beds,
   * baths, size, full address with coordinates, status, availability,
   * photos and the listing link to pass to /v1/streeteasy/listing.
   * `living_area_sqft` is null when StreetEasy does not state the size.
   * `no_fee` is always null here: the search page does not say whether a
   * rental charges a broker fee.
   * StreetEasy caps search at 100 pages (about 1,400 rentals or 3,800 sales); page through
   * with `page`, narrow with `area`, `status` or `sort`, or set
   * `max_results` to collect from page 1 (do not also set `page`).
   * An empty page is not charged. A page past the last one is a 404
   * and is not charged. A block before any page is a 503 and is not
   * charged. A `max_results` walk that runs out of time, or is blocked
   * after the first page, returns the rows it has (`truncated`) and
   * is charged only for the pages fetched.
   *
   * Credits: 2 per page fetched (an empty page and a page past the last one are free). A block
   * before any page is fetched is free. A mid-walk block returns the rows so far with `truncated:
   * true` and bills `pages_fetched`. max_results reserves 2 per page it may fetch and charges only
   * the pages fetched
   *
   * @see https://scrapercompany.com/docs/reference/streeteasy-search
   */
  search(
    params?: T.StreetEasySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/streeteasy/search', { body: params ?? {} }, options);
  }

  /**
   * One StreetEasy building's full record.
   *
   * `url` is one building link, `/building/<slug>` (for example `/building/solace`), as on a listing's `building`. An unknown building is HTTP 404 and is not charged. A block is HTTP 503 with `Retry-After` and is not charged.
   *
   * Everything StreetEasy publishes about one building.
   *
   * Address and area, year built, floors and unit count, description, amenities, policies
   * (including pets), rental and sale availability by bedroom count, and nearby schools. An
   * unknown building is a 404 and is not charged.
   *
   * Credits: 2 (an unknown building and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/streeteasy-building
   */
  building(
    params: T.StreetEasyBuildingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/streeteasy/building', { body: params }, options);
  }

  /**
   * One StreetEasy agent's published profile.
   *
   * `url` is an agent profile link (`/profile/<id>`) or the bare profile id. The anonymous profile has no email, phone or licence number, and this response does not add them. An unknown profile is HTTP 404 and is not charged. A block is HTTP 503 with `Retry-After` and is not charged.
   *
   * What an agent's StreetEasy profile publishes anonymously.
   *
   * Name, licence display type, brokerage, bio and verified past sales/rental counts. Email, phone
   * and licence number are not on the anonymous profile page (they sit behind its contact form),
   * so they are not returned. An unknown profile is a 404 and is not charged.
   *
   * Credits: 2 (an unknown profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/streeteasy-agent
   */
  agent(
    params: T.StreetEasyAgentRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/streeteasy/agent', { body: params }, options);
  }

  /**
   * One StreetEasy listing's full record.
   *
   * `url` is one listing link. A unit listing is `/building/<slug>/<unit>` (for example `/building/solace/ph16`). A house or townhouse is `/building/<slug>/sale/<id>` or `/building/<slug>/rental/<id>`. Pass the `url` from a search row. An unknown listing is HTTP 404 and is not charged. A block is HTTP 503 with `Retry-After` and is not charged.
   *
   * Everything StreetEasy publishes about one listing.
   *
   * Price (with net-effective rent, or taxes, common charges and the estimated monthly payment for
   * a sale), the full description, rooms, amenities and features, photos, status and price
   * history, days on market, the building and the listing office as published. An unknown listing
   * is a 404 and is not charged.
   *
   * Credits: 2 (an unknown listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/streeteasy-listing
   */
  listing(
    params: T.StreetEasyListingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/streeteasy/listing', { body: params }, options);
  }
}

/** Apartments.com: https://scrapercompany.com/apis */
export class Apartments {
  constructor(private readonly client: Transport) {}

  /**
   * Apartments.com US rental search.
   *
   * Search Apartments.com rental properties in a US city/state.
   *
   * Returns up to 40 properties per page with listing id, name, address, rent range, bedrooms,
   * specials, amenities, phone, image, and URL. Empty pages, unmatched locations (404), and 503
   * refusals are not billed.
   *
   * Credits: 5 per page (an empty page, an unknown location and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/apartments-search
   */
  search(
    params: T.ApartmentsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/apartments/search', { body: params }, options);
  }

  /**
   * One Apartments.com property with floor plans and units.
   *
   * Full details and floor plans for one Apartments.com property by `url`.
   *
   * Includes name, description, phone, address, coordinates, rent min/max,
   * rent specials flag, every floor plan/unit (`beds`, `baths`, `rent_min`,
   * `rent_max`, `sqft_min`, `sqft_max`, `available_date`), and photos.
   * Unknown properties return 404 and are not billed.
   *
   * Credits: 5 (an unknown property and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/apartments-property
   */
  property(
    params: T.ApartmentsPropertyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/apartments/property', { body: params }, options);
  }
}

/** Domain: https://scrapercompany.com/apis */
export class Domain {
  constructor(private readonly client: Transport) {}

  /**
   * Find Domain location slugs by place name.
   *
   * Domain.com.au suburbs, areas and regions for a place name, from the site's own search box,
   * with the `slug` `POST /v1/domain/search` takes as `location`. A trailing state or postcode
   * narrows the match (`Surry Hills NSW`); a bare postcode lists its suburbs. No match is free.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/domain-locations
   */
  locations(
    params: T.DomainLocationsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/domain/locations', { body: params }, options);
  }

  /**
   * Domain.com.au listings.
   *
   * One page of Domain listings.
   *
   * `location` is a Domain slug or a place name (`Bondi Beach`), which is
   * resolved with `POST /v1/domain/locations` first. This call can take
   * several seconds. Prices stay as Domain's
   * display text — ranges and slogans are never parsed into a number.
   *
   * Credits: 3 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/domain-search
   */
  search(
    params: T.DomainSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/domain/search', { body: params }, options);
  }
}

/** Fotocasa Spain: https://scrapercompany.com/apis */
export class Fotocasa {
  constructor(private readonly client: Transport) {}

  /**
   * Search 500,000+ Spanish homes for sale & rent on Fotocasa with agency phones, prices and sqm.
   *
   * Search Spanish real estate listings on Fotocasa by city/province, buy/rent, price, and rooms.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/fotocasa-search
   */
  search(
    params?: T.FotocasaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FotocasaSearchResponse>> {
    return this.client.request<T.FotocasaSearchResponse>('POST', '/v1/fotocasa/search', { body: params ?? {} }, options);
  }
}

/** OnTheMarket: https://scrapercompany.com/apis */
export class Onthemarket {
  constructor(private readonly client: Transport) {}

  /**
   * OnTheMarket sale or rent listings.
   *
   * One page (up to 30) of OnTheMarket listings, for sale or to rent.
   *
   * `location` is turned into OnTheMarket's place slug (`St Albans` ->
   * `st-albans`), or pass `place`. Prices are OnTheMarket's display text;
   * `price` is its number when the text is one amount (with `price_period`
   * for rents). An unknown place is a 404.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/onthemarket-search
   */
  search(
    params?: T.OnTheMarketSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/onthemarket/search', { body: params ?? {} }, options);
  }
}

/** Otodom Poland Property: https://scrapercompany.com/apis */
export class Otodom {
  constructor(private readonly client: Transport) {}

  /**
   * Search Polish real estate listings for sale or rent on Otodom.pl.
   *
   * Search apartments, houses, land, and commercial properties in Poland on Otodom.pl.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/otodom-search
   */
  search(
    params?: T.OtodomSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.OtodomSearchResponse>> {
    return this.client.request<T.OtodomSearchResponse>('POST', '/v1/otodom/search', { body: params ?? {} }, options);
  }
}

/** Properati: https://scrapercompany.com/apis */
export class Properati {
  constructor(private readonly client: Transport) {}

  /**
   * Search Properati LATAM real estate listings.
   *
   * Search Properati properties for sale or rent across Argentina, Colombia, Ecuador, and Peru.
   *
   * Credits: 2 per page of up to 30 listings (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/properati-search
   */
  search(
    params?: T.ProperatiSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/properati/search', { body: params ?? {} }, options);
  }

  /**
   * Read full details for one Properati property listing.
   *
   * Fetch full property details, description, price, features, agency, and photos from a Properati
   * listing URL.
   *
   * Credits: 2 (an unknown or removed listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/properati-listing
   */
  listing(
    params: T.ProperatiListingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/properati/listing', { body: params }, options);
  }
}

/** Rightmove: https://scrapercompany.com/apis */
export class Rightmove {
  constructor(private readonly client: Transport) {}

  /**
   * Rightmove sale listings.
   *
   * One page (24) of Rightmove sale listings.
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
    params?: T.RightmoveSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/rightmove/search', { body: params ?? {} }, options);
  }
}

/** US Real Estate Agents: https://scrapercompany.com/apis */
export class UsRealEstateAgents {
  constructor(private readonly client: Transport) {}

  /**
   * Search US licensed real estate agents and brokers across NY, CO, CA, CT, TX, DE, and PA.
   *
   * Search official US state real estate licensing registries by state, name, city, brokerage, or
   * license number.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-real-estate-agents-search
   */
  search(
    params: T.UsRealEstateAgentsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.UsRealEstateAgentsSearchResponse>> {
    return this.client.request<T.UsRealEstateAgentsSearchResponse>('POST', '/v1/us_real_estate_agents/search', { body: params }, options);
  }
}

/** Zoopla: https://scrapercompany.com/apis */
export class Zoopla {
  constructor(private readonly client: Transport) {}

  /**
   * Zoopla sale or rent listings.
   *
   * One page (25) of Zoopla listings, for sale or to rent.
   *
   * `location` resolves through Zoopla's own search box, or pass the `area`
   * slug from a Zoopla URL. Each listing carries the price as a number and
   * as Zoopla's text, address, bedrooms, bathrooms, type, floor area when
   * known, coordinates, agent and listing date; `total_results` is the
   * count for the whole search.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/zoopla-search
   */
  search(
    params?: T.ZooplaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/zoopla/search', { body: params ?? {} }, options);
  }
}
