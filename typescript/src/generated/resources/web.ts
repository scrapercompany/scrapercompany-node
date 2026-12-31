// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Web Scraping: https://scrapercompany.com/apis */
export class WebScraping {
  constructor(private readonly client: Transport) {}

  /**
   * Any public web page as HTML, markdown or text.
   *
   * Fetch one public URL and return its content with the upstream status.
   *
   * By default the page comes back as served; `render=true` runs the page's
   * JavaScript and returns the DOM after
   * `domcontentloaded`, an optional `wait_for` CSS selector and `wait_ms`,
   * with images, media and fonts blocked unless `block_resources=false`, and
   * an optional PNG `screenshot`. `format` picks `html`, `markdown` or `text`;
   * markdown and text drop scripts, styles, navigation, footers and iframes
   * and make every link absolute.
   *
   * A request that does not return the page is retried automatically; `premium=true` uses the
   * premium network from the first attempt; `country` keeps the request in that country;
   * `session_id` keeps the same IP address across requests.
   *
   * The answer is a 200 carrying the upstream `status_code`; only a 2xx with non-empty `content`
   * is charged (1 credit, 5 with render, 10 with premium, 75 with both). A target that refuses
   * every attempt is a 503, an HTTP 402 (pay-per-crawl) is returned as is and never retried
   * elsewhere, and private, loopback and cloud-metadata addresses — the URL, a redirect or
   * anything a rendered page loads — are refused (422). A `timeout_s` that runs out, or a
   * `wait_for` that never appears, is a 503 that says to retry or allow more time. All of those
   * are free.
   *
   * Credits: 1 for a plain fetch, 5 with `render`, 10 with `premium`, 75 with both. Only a 2xx
   * page with content is charged: a block, an error page, an empty page and failed requests are
   * free
   *
   * @see https://scrapercompany.com/docs/reference/scrape
   */
  scrape(params: T.ScrapeRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/scrape', { body: params }, options);
  }
}

/** Screenshots: https://scrapercompany.com/apis */
export class Screenshots {
  constructor(private readonly client: Transport) {}

  /**
   * Screenshot any public web page (query parameters).
   *
   * Capture one public URL as it looks to a visitor and return the image.
   *
   * The page runs its JavaScript and loads its images, styles and fonts, then is
   * waited on until
   * `wait_until` (`load` by default) and any `wait_for` selector or `wait_ms`,
   * then captured: the viewport (`width` x `height`, 1440 x 900 by default, at
   * `scale` 1-3), the whole page (`full_page`), or one element (`selector`).
   * `format` is `png`, `jpeg` (or `jpg`) or `webp`, with `quality` for the last
   * two. GET takes the same fields as query parameters (`fullPage` is read as
   * `full_page`) and the key as `api_key`.
   *
   * The default answer is the image itself, with the site's own status in
   * `X-Upstream-Status`; `response_type=json` returns it base64-encoded with
   * that status and metadata. A refused request is retried automatically;
   * `premium=true` uses the premium network from the first attempt, `country`
   * loads the page from that country, and `session_id` keeps one IP address.
   *
   * 1 credit for most pages; 5 for a site that refuses standard requests (the
   * capture moves to the fallback network) and with `country`; 75 with
   * `premium`. 5 (75) is held while the capture runs, so that
   * much must be available; `x-credits-charged` says what was charged. Only a 2xx
   * page that produced an image is charged: a non-2xx page is still returned,
   * free. A site that
   * refuses every attempt, a `timeout_s` that runs out, or a `wait_for` or
   * `selector` that never appears is a free 503; private and internal
   * addresses are refused (422).
   *
   * Credits: 1 for most pages, 5 for a site that refuses standard requests or with `country`, 75
   * with `premium` (5 or 75 held while it runs); a non-2xx page and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/screenshot-get
   */
  get(
    params: T.ScreenshotsGetParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/screenshot', { query: params }, options);
  }

  /**
   * Screenshot any public web page.
   *
   * Capture one public URL as it looks to a visitor and return the image.
   *
   * The page runs its JavaScript and loads its images, styles and fonts, then is
   * waited on until
   * `wait_until` (`load` by default) and any `wait_for` selector or `wait_ms`,
   * then captured: the viewport (`width` x `height`, 1440 x 900 by default, at
   * `scale` 1-3), the whole page (`full_page`), or one element (`selector`).
   * `format` is `png`, `jpeg` (or `jpg`) or `webp`, with `quality` for the last
   * two. GET takes the same fields as query parameters (`fullPage` is read as
   * `full_page`) and the key as `api_key`.
   *
   * The default answer is the image itself, with the site's own status in
   * `X-Upstream-Status`; `response_type=json` returns it base64-encoded with
   * that status and metadata. A refused request is retried automatically;
   * `premium=true` uses the premium network from the first attempt, `country`
   * loads the page from that country, and `session_id` keeps one IP address.
   *
   * 1 credit for most pages; 5 for a site that refuses standard requests (the
   * capture moves to the fallback network) and with `country`; 75 with
   * `premium`. 5 (75) is held while the capture runs, so that
   * much must be available; `x-credits-charged` says what was charged. Only a 2xx
   * page that produced an image is charged: a non-2xx page is still returned,
   * free. A site that
   * refuses every attempt, a `timeout_s` that runs out, or a `wait_for` or
   * `selector` that never appears is a free 503; private and internal
   * addresses are refused (422).
   *
   * Credits: 1 for most pages, 5 for a site that refuses standard requests or with `country`, 75
   * with `premium` (5 or 75 held while it runs); a non-2xx page and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/screenshot
   */
  capture(
    params: T.ScreenshotRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/screenshot', { body: params }, options);
  }
}
