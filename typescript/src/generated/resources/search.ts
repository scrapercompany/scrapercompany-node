// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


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
  news(params?: T.GoogleNewsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/news', { body: params ?? {} }, options);
  }

  /**
   * Google organic results with PAA and AI overview.
   *
   * One page of Google web results.
   *
   * This call can take several seconds. The answer carries the organic
   * list, the People Also Ask questions (the
   * questions only: answers load on expansion and are not in the DOM), the
   * AI Overview text when Google generates one, and related searches.
   * `link` is Google's `/goto` redirect unless `resolve=true`, which follows
   * each one (one HTTP request per result). `location` (a canonical place
   * name such as `Austin,Texas,United States`) or a raw `uule` localizes the
   * results to a city; `gl` sets the country the results are for.
   *
   * Credits: 7 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-search
   */
  search(
    params: T.GoogleSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/search', { body: params }, options);
  }

  /**
   * Google search-box suggestions for a partial query.
   *
   * The suggestions Google's search box offers for `q`.
   *
   * Each suggestion carries its `value`; the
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
    params: T.GoogleAutocompleteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/autocomplete', { body: params }, options);
  }

  /**
   * Google Images results with original URLs and sizes.
   *
   * One page (up to 100) of Google Images results.
   *
   * This call can take several seconds. Each image carries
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
  images(
    params: T.GoogleImagesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/images', { body: params }, options);
  }

  /**
   * Google Videos results with channel, length and date.
   *
   * One page (~10) of Google Videos results.
   *
   * This call can take several seconds. Each video carries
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
  videos(
    params: T.GoogleVideosRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/videos', { body: params }, options);
  }

  /**
   * Google Patents search results.
   *
   * One page of Google Patents records with facet counts.
   *
   * Title, snippet, priority/filing/grant/publication dates, inventor, assignee and publication
   * number per record, plus assignee/inventor/CPC facet counts. `page` is 0-based. Usually answers
   * in a second or two.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-patents
   */
  patents(
    params: T.GooglePatentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/patents', { body: params }, options);
  }

  /**
   * Google Finance quote for a ticker.
   *
   * Current price and key stats for one security or pair.
   *
   * `q` is `TICKER:EXCHANGE` (`TSLA:NASDAQ`, `RY:TSE`, `.INX:INDEXSP`) or
   * a crypto/currency pair (`BTC-USD`, `EUR-USD`). The price comes with
   * its ISO currency code, the price as printed, and for listed securities
   * the day's change and previous close; key stats (open/high/low, market
   * cap, P/E, 52-week range, EPS, beta) as Google Finance prints them.
   * An unknown symbol is a 404 and is not billed. This call can take
   * several seconds.
   *
   * Credits: 3 per quote (an unknown symbol and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-finance
   */
  finance(
    params: T.GoogleFinanceRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/finance', { body: params }, options);
  }

  /**
   * Google Shorts results for a query.
   *
   * One page of short-form videos for a query.
   *
   * Title, YouTube Shorts link, video id, thumbnail and view count as printed. Pass
   * `next_page_token` back as `page_token` for the next page; a later page can repeat a few Shorts
   * from an earlier one.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-shorts
   */
  shorts(
    params: T.GoogleShortsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/shorts', { body: params }, options);
  }

  /**
   * Check a target domain's organic ranking position on Google.
   *
   * Check where a target domain ranks organically in Google search results for a query.
   *
   * Credits: 7 per rank-check page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-rank
   */
  rank(
    params: T.GoogleRankRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.GoogleRankResponse>> {
    return this.client.request<T.GoogleRankResponse>('POST', '/v1/google/rank', { body: params }, options);
  }
}

/** Bing: https://scrapercompany.com/serp-api */
export class Bing {
  constructor(private readonly client: Transport) {}

  /**
   * Bing organic web search.
   *
   * One page of Bing organic results, up to 35 per request.
   *
   * Each result keeps the title, the destination URL (Bing's click tracker is decoded back to the
   * destination; an undecodable tracker is returned as-is rather than dropped), the display URL
   * and the snippet. `related_searches` carries Bing's own refinement suggestions when the page
   * shows them.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bing-search
   */
  search(
    params: T.BingSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bing/search', { body: params }, options);
  }

  /**
   * Bing News stories for a query.
   *
   * One page of Bing News stories, up to 50 per request.
   *
   * Each story has the title, the publisher's link, the source, Bing's date
   * text ("3 hours ago", or a date for older stories), the snippet and a
   * thumbnail. `freshness` keeps the past hour, day, week or month;
   * `sort=date` puts the newest first; `first` pages on. An empty page is
   * not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bing-news
   */
  news(params: T.BingNewsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bing/news', { body: params }, options);
  }

  /**
   * Bing Images results with original URLs and sizes.
   *
   * One page of Bing Images results, up to 35 per request.
   *
   * Each image has the title, the `original` image URL with its width and
   * height, Bing's thumbnail, and the page it was found on (`source_url`,
   * `source` domain). `first` pages on (36 is the second page of 35);
   * consecutive pages can share a few images. An empty page is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bing-images
   */
  images(
    params: T.BingImagesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bing/images', { body: params }, options);
  }

  /**
   * Bing Videos results with length, views and channel.
   *
   * One page of Bing Videos results.
   *
   * Each video has the title, the link on its platform, the duration, the view count and upload
   * date as Bing shows them, the platform (YouTube, Vimeo, ...), the channel and a thumbnail. A
   * video Bing lists twice on the page is returned once. The first page holds about 30 videos and
   * later pages about 24; `first` pages on. An empty page is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bing-videos
   */
  videos(
    params: T.BingVideosRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bing/videos', { body: params }, options);
  }

  /**
   * Bing Shopping offers with price and seller.
   *
   * Bing Shopping offers for a product search (one page, about 36).
   *
   * Each offer has Bing's offer id, the title, the price as shown and as a number, the was-price
   * when the offer is discounted, the seller, the rating and review count when Bing shows them, an
   * image and the Bing product page. Shopping answers in fewer markets than web search; a market
   * or query with no offers is an empty answer and is not billed.
   *
   * Credits: 2 (no offers and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bing-shopping
   */
  shopping(
    params: T.BingShoppingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bing/shopping', { body: params }, options);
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
  search(
    params: T.MapsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/maps/search', { body: params }, options);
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
  detail(
    params: T.MapsDetailRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/maps/detail', { body: params }, options);
  }

  /**
   * Business leads with MX-checked emails.
   *
   * Google Maps businesses with harvested, MX-checked emails.
   *
   * One Maps search per search term in `location`; each business's
   * own website (home plus contact/about pages) is harvested for emails and social profile links. Each
   * lead carries the Maps row (name, category, phone, website,
   * rating, address, coordinates, place id) plus `email`, its
   * `email_source` page, `all_emails` with per-address status, and
   * the social links found on the site.
   *
   * `email_status` is an MX check only: `valid` = the domain has MX
   * records and the address is not a generic role inbox;
   * `risky-role` = MX records but a role inbox (`info@`, `contact@`,
   * …); `invalid` = the domain answered and has no MX records. A
   * lookup that failed or timed out is `unverified`, the same as
   * `verify_emails` off. It never claims the mailbox itself exists.
   * `only_with_email` (default) returns only businesses with an
   * email; the counts (`searched`, `with_website`, `with_email`)
   * always describe the whole search. A business whose site fails
   * or publishes no email is data, not an error; an empty lead list
   * is not billed.
   * The whole call stops at its time budget; a harvest cut short is
   * `meta.partial` and is not billed. A Maps block or a spent budget
   * with nothing to return is 503 with `Retry-After`.
   *
   * Credits: 6 (a partial or empty result and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/maps-leads
   */
  leads(params: T.MapsLeadsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/maps/leads', { body: params }, options);
  }

  /**
   * Fetch Google Maps place reviews and 1-5 star rating histogram.
   *
   * Fetch Google Maps place reviews, 1-5 star distribution, reviewer badges, owner replies, and
   * photos.
   *
   * Credits: 3 per place (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/maps-reviews
   */
  reviews(
    params?: T.MapsReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.MapsReviewsResponse>> {
    return this.client.request<T.MapsReviewsResponse>('POST', '/v1/maps/reviews', { body: params ?? {} }, options);
  }

  /**
   * Fetch high-resolution Google Maps place and review photos.
   *
   * Fetch high-resolution place, Street View, and user-contributed photos for a Google Maps place.
   *
   * Credits: 3 per place (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/maps-photos
   */
  photos(
    params?: T.MapsPhotosRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.MapsPhotosResponse>> {
    return this.client.request<T.MapsPhotosResponse>('POST', '/v1/maps/photos', { body: params ?? {} }, options);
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
    params: T.TrendsInterestRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/trends/interest', { body: params }, options);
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
    params: T.TrendsRelatedRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/trends/related', { body: params }, options);
  }

  /**
   * Searches trending now in a country or region.
   *
   * The searches trending now on Google, newest first (about 10).
   *
   * Each trend has the search, Google's approximate search volume as shown ("1000+") and as a
   * number, when it started, a picture with its source, and the news stories Google links to it.
   * `geo` is a country (`US`) or a subdivision (`US-CA`); an unknown one is a 422. An empty answer
   * is not billed.
   *
   * Credits: 2 (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/trends-trending
   */
  trending(
    params?: T.TrendsTrendingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/trends/trending', { body: params ?? {} }, options);
  }
}

/** Google Shopping: https://scrapercompany.com/serp-api */
export class GoogleShopping {
  constructor(private readonly client: Transport) {}

  /**
   * Google Shopping products for a query.
   *
   * One page of Google Shopping cards (~10 per page).
   *
   * This call can take several seconds. Each card carries the title, price, merchant and condition
   * chips ("Pre-owned"), plus Google's `data-pid`. Google lists the same product more than once;
   * the answer dedupes by `data-pid`.
   *
   * Credits: 5 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopping-search
   */
  search(
    params: T.GoogleShoppingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/shopping/search', { body: params }, options);
  }
}

/** DuckDuckGo: https://scrapercompany.com/apis */
export class Duckduckgo {
  constructor(private readonly client: Transport) {}

  /**
   * DuckDuckGo web results for a query.
   *
   * One page of DuckDuckGo web results: 10 on page 1, about 15 on later pages.
   *
   * Each result has its position, title, destination `link`, the address
   * DuckDuckGo displays and the snippet. Ads are left out. `region` is
   * DuckDuckGo's region code (`us-en`, `de-de`, `wt-wt` for none), with
   * `safe_search` and a `time` filter (past day, week, month or year).
   * `search_information.has_more` says whether another page follows. An empty
   * page is not billed; a failed call is 503 with
   * `Retry-After` and is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/duckduckgo-search
   */
  search(
    params: T.DuckDuckGoSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/duckduckgo/search', { body: params }, options);
  }

  /**
   * DuckDuckGo news stories for a query.
   *
   * One page (about 30) of DuckDuckGo news stories.
   *
   * Each story has its title, `link`, publisher (`source`), snippet, publication `date` (UTC) and
   * DuckDuckGo's relative date, and an image when there is one. Filter by `region`, `safe_search`
   * and `time` (past day, week or month). An empty page is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/duckduckgo-news
   */
  news(
    params: T.DuckDuckGoNewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/duckduckgo/news', { body: params }, options);
  }

  /**
   * DuckDuckGo image results for a query.
   *
   * One page (about 100) of DuckDuckGo image results.
   *
   * Each image has its title, full-size `image` URL with width and height, a
   * thumbnail, and the page it appears on (`link`). DuckDuckGo's own filters
   * apply: `size`, `color`, `type`, `layout`, `license` and `time`, with
   * `region` and `safe_search`. An empty page is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/duckduckgo-images
   */
  images(
    params: T.DuckDuckGoImagesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/duckduckgo/images', { body: params }, options);
  }
}

/** Google Ads Transparency: https://scrapercompany.com/apis */
export class GoogleAds {
  constructor(private readonly client: Transport) {}

  /**
   * Google Ads Transparency: look up advertisers and domains.
   *
   * Look up advertisers and website domains in Google Ads Transparency Center.
   *
   * Returns matching advertisers (`advertiser_id` `AR...`, name, country, approximate creative
   * count range, verification flag and Transparency Center link) and matching website domains.
   * Feed an `advertiser_id` or domain into `/v1/google/ads/search` to list their creatives. Empty
   * matches are not billed.
   *
   * Credits: 1 (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-ads-advertisers
   */
  advertisers(
    params: T.GoogleAdsAdvertisersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/ads/advertisers', { body: params }, options);
  }

  /**
   * Google Ads Transparency: list creatives by advertiser, domain or URL.
   *
   * Up to 200 ad creatives from Google Ads Transparency Center in one call.
   *
   * Target an advertiser by `advertiser_id` (`AR...`), a website `domain`,
   * or a pasted `adstransparency.google.com` link. Filter by `region` (ISO
   * country code), `platform` (`play`, `maps`, `search`, `shopping`,
   * `youtube`), `format` (`text`, `image`, `video`) and `start_date` /
   * `end_date`. Each creative carries its `creative_id` (`CR...`),
   * advertiser, format, preview image or render script URL, first/last
   * shown dates and Transparency Center link. Continue paging with
   * `next_cursor`.
   *
   * Billed by pages read (2 credits for the first 40 creatives, 1 per further page of 40); an
   * empty answer is free.
   *
   * Credits: 2 for the first 40 ads, 1 more per further 40 (no ads and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-ads-search
   */
  search(
    params?: T.GoogleAdsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/ads/search', { body: params ?? {} }, options);
  }

  /**
   * Google Ads Transparency: one creative's full details and EU stats.
   *
   * Full transparency record for one Google ad creative.
   *
   * Pass `advertiser_id` + `creative_id` (from `/v1/google/ads/search`) or a Transparency Center
   * creative `url`. Returns all rendering variations, format, payer/advertiser name, category,
   * targeting criteria (demographics, geography, contextual, topic of interest, advertiser list),
   * synthetic-media flag, per-region impressions and shown dates, and EU/EEA per-platform
   * impression breakdowns where published. An unknown creative id returns 404 and is not billed.
   *
   * Credits: 2 (an unknown ad and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-ads-creative
   */
  creative(
    params?: T.GoogleAdsCreativeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google/ads/creative', { body: params ?? {} }, options);
  }
}

/** Keyword Research: https://scrapercompany.com/apis */
export class Keywords {
  constructor(private readonly client: Transport) {}

  /**
   * Multi-engine keyword autocomplete suggestions (Google, YouTube, Amazon, Bing, DDG).
   *
   * Fetch keyword autocomplete suggestions across Google, YouTube, Amazon, Bing, and DuckDuckGo
   * with optional A-Z expansion.
   *
   * Credits: 2 per call of up to 300 keywords, with or without `expand` (an empty answer and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/keywords-suggest
   */
  suggest(
    params: T.KeywordsSuggestRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/keywords/suggest', { body: params }, options);
  }

  /**
   * Question, comparison, and commercial-intent keyword ideas.
   *
   * Generate informational, commercial, comparison, and transactional keyword ideas from Google
   * Autocomplete modifiers.
   *
   * Credits: 2 per seed keyword (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/keywords-questions
   */
  questions(
    params: T.KeywordsQuestionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/keywords/questions', { body: params }, options);
  }

  /**
   * Global Tranco Top-1M domain rank history & authority score.
   *
   * Look up a domain's global Tranco Top-1M rank history (30-day trend) and log-scale authority
   * score.
   *
   * Credits: 2 per domain (an unranked domain and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/seo-domain-rank
   */
  seoDomainRank(
    params: T.SeoDomainRankRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/seo/domain_rank', { body: params }, options);
  }
}

/** LinkedIn Ad Library: https://scrapercompany.com/apis */
export class LinkedinAds {
  constructor(private readonly client: Transport) {}

  /**
   * Search public LinkedIn Ad Library ads by keyword, advertiser, or country.
   *
   * Search public LinkedIn Ad Library creatives by keyword, advertiser name, and 2-letter ISO
   * country.
   *
   * Credits: 2 per call of up to 50 ads (no ads and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-ads-search
   */
  search(
    params?: T.LinkedInAdsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/linkedin/ads/search', { body: params ?? {} }, options);
  }

  /**
   * Read full LinkedIn Ad Library creative and advertiser details by ad ID.
   *
   * Fetch complete LinkedIn Ad Library record: advertiser, paid-for-by, ad format, full copy,
   * impressions, and creative URLs.
   *
   * Credits: 2 (an unknown ad and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-ads-detail
   */
  detail(
    params: T.LinkedInAdsDetailRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/linkedin/ads/detail', { body: params }, options);
  }
}

/** Meta Ad Library: https://scrapercompany.com/apis */
export class MetaAds {
  constructor(private readonly client: Transport) {}

  /**
   * Meta Ad Library: ads by keyword, advertiser or pasted URL.
   *
   * Up to 300 ads from Meta's public Ad Library in one call.
   *
   * Give a pasted Ad Library `url` (any filters Meta accepts are kept), a single-ad link, a
   * Facebook page link, a keyword `query` or an advertiser `page_id`. Each ad carries its
   * `ad_archive_id` and Library link, the advertiser (page id, name, profile, likes, categories),
   * run dates and active flag, the platforms it ran on, the creative (title, body, caption, link,
   * call to action, images, videos, carousel cards, display format), collation (ads sharing one
   * creative) and, where Meta publishes them, spend, impressions and reach. Meta's raw `snapshot`
   * is kept alongside.
   *
   * `total_count` is the Ad Library's own match count. Results are read
   * in Meta's order, 30 on the first page and 10 per further page;
   * `next_cursor` continues exactly where this answer stopped.
   * `details: true` adds each ad's "See ad details" panel (advertiser
   * card, payer and beneficiary, EU reach with age/gender/country
   * breakdowns).
   *
   * Billed by pages read (2 credits for the first, 1 per further page) plus 1 per ad enriched with
   * details; an empty answer is free.
   *
   * Credits: 2 for the first page of up to 30 ads, 1 per further page of 10, and 1 per ad with
   * `details` (no ads and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-ads-search
   */
  search(
    params?: T.FacebookAdsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/ads/search', { body: params ?? {} }, options);
  }

  /**
   * One Meta Ad Library ad with its 'See ad details' panel.
   *
   * One ad by `ad_archive_id` or Ad Library ad link, with its details.
   *
   * The search row (advertiser, creative, run dates, platforms) plus the "See ad details" panel:
   * the advertiser card (likes, Instagram username and followers, verification, category, about
   * text), payer and beneficiary, financial-services disclosures, and the EU, UK and Brazil
   * transparency blocks (EU reach, age and gender audience, per-country age/gender reach
   * breakdown, location audience) for ads that have them. `country` picks which country's
   * transparency Meta answers. An id with no public ad is a 404 and is not billed.
   *
   * Credits: 3 per ad (an unknown ad and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-ad
   */
  ad(params?: T.FacebookAdRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/ads/ad', { body: params ?? {} }, options);
  }

  /**
   * A Facebook page link to its Ad Library page id.
   *
   * The page id the Ad Library files a Facebook page's ads under.
   *
   * Reads the page (`facebook.com/<name>` or `profile.php?id=…`) and returns its Ad Library page
   * id, the page name, and the Ad Library link for all of its ads. For pages run from a profile,
   * the id in the link is the profile's and differs from this one. This is how to name an
   * advertiser by its Facebook page. A link with no Facebook page is a 404.
   *
   * Credits: 2 per page link (a link with no Facebook page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-ads-page
   */
  page(
    params: T.FacebookAdsPageRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/ads/page', { body: params }, options);
  }
}

/** Naver Search: https://scrapercompany.com/apis */
export class Naver {
  constructor(private readonly client: Transport) {}

  /**
   * Search Naver organic web results (South Korea #1 search engine).
   *
   * Search Naver organic web results with titles, URLs, domains, snippets, and sitelinks.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/naver-search
   */
  search(
    params: T.NaverSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.NaverSearchResponse>> {
    return this.client.request<T.NaverSearchResponse>('POST', '/v1/naver/search', { body: params }, options);
  }

  /**
   * Search Naver News articles by keyword and sort order.
   *
   * Search Naver News articles with publisher, Naver News link, snippet, and thumbnail.
   *
   * Credits: 2 per news page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/naver-news
   */
  news(
    params: T.NaverNewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.NaverNewsResponse>> {
    return this.client.request<T.NaverNewsResponse>('POST', '/v1/naver/news', { body: params }, options);
  }

  /**
   * Search Naver Blog posts by keyword.
   *
   * Search Naver Blog posts with title, URL, author, snippet, and thumbnail.
   *
   * Credits: 2 per blog page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/naver-blog
   */
  blog(
    params: T.NaverBlogRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.NaverBlogResponse>> {
    return this.client.request<T.NaverBlogResponse>('POST', '/v1/naver/blog', { body: params }, options);
  }
}

/** Similarweb: https://scrapercompany.com/apis */
export class Similarweb {
  constructor(private readonly client: Transport) {}

  /**
   * A website's traffic, engagement, ranks and similar sites (Similarweb).
   *
   * What Similarweb shows signed out for one domain, as JSON.
   *
   * Global, country and category rank with their 3-month history and the
   * neighbouring sites; last month's visits, their change, bounce rate,
   * pages per visit and average visit duration (seconds); visits per month
   * for the last 3 months (the last month as published, earlier months
   * worked back from Similarweb's month-over-month changes, marked
   * `derived`); the top 3 marketing channels (signed out, only the first
   * carries a share) and the least used one; top 5 countries with share
   * and share change; age and gender split; organic/paid search split,
   * keyword count and top keywords with CPC; referring, outgoing and
   * display-ad sites (Similarweb hides the top few signed out:
   * `hidden_top` counts them) with category splits; social networks;
   * technology categories; audience interests; 10 similar sites with an
   * affinity score; and the company block when Similarweb has one.
   *
   * These are Similarweb's estimates for the month in `snapshot_month`. An unknown domain, or one
   * Similarweb has no estimate for, is a 404 and is not billed. Usually a few seconds; an
   * occasional call takes up to a minute.
   *
   * Credits: 10 per domain (a domain without an estimate and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/similarweb-website
   */
  website(
    params: T.SimilarwebWebsiteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/similarweb/website', { body: params }, options);
  }
}

/** Yahoo: https://scrapercompany.com/apis */
export class Yahoo {
  constructor(private readonly client: Transport) {}

  /**
   * Yahoo organic web results for a query.
   *
   * One page of Yahoo organic results, 7 a page.
   *
   * Each result has its position, title, destination `link`, the displayed
   * address, the site name, the snippet and the date Yahoo shows for it.
   * Ads are left out. `related_searches` carries Yahoo's own suggestions.
   * `region` picks the Yahoo country site (`uk`, `de`, `fr` …); `time` keeps
   * pages from the past day, week or month. A query with no results answers an empty list
   * and is not billed; a failed call is 503 with
   * `Retry-After` and is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/yahoo-search
   */
  search(
    params: T.YahooSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/yahoo/search', { body: params }, options);
  }
}
