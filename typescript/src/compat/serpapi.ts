/**
 * Drop-in SerpApi compatibility shim backed by ScraperCompany SERP endpoints.
 *
 * ```ts
 * // Before: import { getJson } from 'serpapi';
 * import { getJson, GoogleSearch } from 'scrapercompany/compat/serpapi';
 *
 * const results = await getJson({ q: 'coffee shops austin', gl: 'us', api_key: 'sk_...' });
 * ```
 */

import { type ClientOptions, HttpCore, type Transport } from '../core.js';

export const ENGINE_ROUTES: Readonly<Record<string, string>> = {
  google: '/v1/google/search',
  google_search: '/v1/google/search',
  google_news: '/v1/news',
  google_images: '/v1/google/images',
  google_videos: '/v1/google/videos',
  google_autocomplete: '/v1/google/autocomplete',
  google_shopping: '/v1/shopping/search',
  google_maps: '/v1/maps/search',
  google_jobs: '/v1/jobs/search',
  google_hotels: '/v1/serp/google_hotels',
  google_hotels_property: '/v1/serp/google_hotels_property',
  google_flights: '/v1/serp/google_flights',
  google_trends: '/v1/trends/interest',
  google_finance: '/v1/google/finance',
  google_patents: '/v1/google/patents',
  google_shorts: '/v1/google/shorts',
  bing: '/v1/bing/search',
  bing_news: '/v1/bing/news',
  bing_images: '/v1/bing/images',
  bing_videos: '/v1/bing/videos',
  bing_shopping: '/v1/bing/shopping',
  duckduckgo: '/v1/duckduckgo/search',
  yahoo: '/v1/yahoo/search',
  naver: '/v1/naver/search',
  youtube: '/v1/youtube/search',
  amazon: '/v1/amazon/search',
  walmart: '/v1/walmart/search',
  ebay: '/v1/retail/ebay/search',
  apple_app_store: '/v1/app_store/search',
  google_play: '/v1/google_play/search',
  airbnb: '/v1/serp/airbnb',
};

export interface SerpApiParams {
  engine?: string;
  api_key?: string;
  q?: string;
  gl?: string;
  hl?: string;
  location?: string;
  num?: number;
  start?: number;
  [key: string]: unknown;
}

export interface SerpApiCompatOptions extends Omit<ClientOptions, 'apiKey'> {
  apiKey?: string;
  client?: Transport;
}

const STRIPPED_KEYS = new Set(['api_key', 'engine', 'output', 'no_cache', 'async']);

function translateParams(engine: string, raw: SerpApiParams): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (STRIPPED_KEYS.has(k) || v === undefined || v === null) continue;
    payload[k] = v;
  }
  if (engine === 'google' || engine === 'google_search') {
    if ('start' in payload && !('page' in payload)) {
      const num = Math.max(1, Number(payload.num) || 10);
      const start = Number(payload.start);
      delete payload.start;
      if (Number.isFinite(start)) payload.page = Math.max(1, Math.floor(start / num) + 1);
    }
  } else if (engine === 'google_images') {
    if ('ijn' in payload && !('page' in payload)) {
      const ijn = Number(payload.ijn);
      delete payload.ijn;
      if (Number.isFinite(ijn)) payload.page = ijn + 1;
    }
  } else if (engine === 'google_news') {
    if ('topic_token' in payload && !('topic' in payload)) {
      payload.topic = payload.topic_token;
      delete payload.topic_token;
    }
  } else if (engine === 'youtube') {
    if ('search_query' in payload && !('q' in payload)) {
      payload.q = payload.search_query;
      delete payload.search_query;
    }
  } else if (engine === 'amazon' || engine === 'walmart') {
    if ('k' in payload && !('q' in payload)) {
      payload.q = payload.k;
      delete payload.k;
    }
    if ('query' in payload && !('q' in payload)) {
      payload.q = payload.query;
      delete payload.query;
    }
  }
  return payload;
}

function envKey(): string | undefined {
  if (typeof process === 'undefined') return undefined;
  return process.env?.SCRAPERCOMPANY_API_KEY || process.env?.SERPAPI_API_KEY;
}

/** Drop-in replacement for `serpapi`'s `GoogleSearch` class. */
export class GoogleSearch {
  readonly #client: Transport;
  readonly #defaultParams: SerpApiParams;

  constructor(apiKeyOrParams?: string | SerpApiParams, options: SerpApiCompatOptions = {}) {
    if (typeof apiKeyOrParams === 'string') {
      this.#defaultParams = {};
      this.#client =
        options.client ?? new HttpCore({ ...options, apiKey: apiKeyOrParams || options.apiKey || envKey() });
    } else {
      const params = apiKeyOrParams ?? {};
      this.#defaultParams = { ...params };
      const key =
        options.apiKey ?? (typeof params.api_key === 'string' ? params.api_key : undefined) ?? envKey();
      this.#client = options.client ?? new HttpCore({ ...options, apiKey: key });
    }
  }

  /** Execute the search; supports both Promise return and SerpApi's optional callback style. */
  async getJson<T = Record<string, unknown>>(
    paramsOrCallback?: SerpApiParams | ((data: T) => void),
    callback?: (data: T) => void,
  ): Promise<T> {
    let params: SerpApiParams;
    let cb: ((data: T) => void) | undefined;
    if (typeof paramsOrCallback === 'function') {
      params = this.#defaultParams;
      cb = paramsOrCallback;
    } else {
      params = { ...this.#defaultParams, ...(paramsOrCallback ?? {}) };
      cb = callback;
    }

    const engine = String(params.engine ?? 'google')
      .trim()
      .toLowerCase();
    const path = ENGINE_ROUTES[engine];
    if (!path) {
      throw new Error(
        `Unsupported SerpApi engine "${engine}". Supported engines: ${Object.keys(ENGINE_ROUTES).sort().join(', ')}`,
      );
    }
    const payload = translateParams(engine, params);
    const res = await this.#client.request<T>('POST', path, { body: payload });
    cb?.(res.data);
    return res.data;
  }
}

/** Drop-in replacement for `serpapi`'s `getJson(params, callback?)` function. */
export async function getJson<T = Record<string, unknown>>(
  params: SerpApiParams,
  callbackOrOptions?: ((data: T) => void) | SerpApiCompatOptions,
  options?: SerpApiCompatOptions,
): Promise<T> {
  const cb = typeof callbackOrOptions === 'function' ? callbackOrOptions : undefined;
  const opts = typeof callbackOrOptions === 'object' ? callbackOrOptions : (options ?? {});
  const search = new GoogleSearch(params, opts);
  return search.getJson<T>(undefined, cb);
}
