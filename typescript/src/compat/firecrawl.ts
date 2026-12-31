/**
 * Drop-in Firecrawl compatibility shim backed by ScraperCompany `POST /v1/scrape`.
 *
 * ```ts
 * // Before: import FirecrawlApp from '@mendable/firecrawl-js';
 * import { FirecrawlApp } from 'scrapercompany/compat/firecrawl';
 *
 * const app = new FirecrawlApp({ apiKey: 'sk_...' });
 * const doc = await app.scrapeUrl('https://example.com', { formats: ['markdown'] });
 * console.log(doc.markdown);
 * ```
 */

import { type ClientOptions, HttpCore, type Transport } from '../core.js';

export interface FirecrawlOptions extends Omit<ClientOptions, 'apiKey' | 'baseUrl'> {
  apiKey?: string;
  apiUrl?: string;
  baseUrl?: string;
  client?: Transport;
}

export interface ScrapeParams {
  formats?: Array<'markdown' | 'html' | 'rawHtml' | 'text' | 'screenshot' | 'screenshot@fullPage' | string>;
  waitFor?: number | string;
  headers?: Record<string, string>;
  timeout?: number;
  render?: boolean;
  premium?: boolean;
  country?: string;
  fullPage?: boolean;
  onlyMainContent?: boolean;
}

export interface FirecrawlScrapeResponse {
  success: true;
  markdown?: string;
  html?: string;
  text?: string;
  screenshot?: string;
  metadata: {
    sourceURL?: string;
    url?: string;
    statusCode?: number;
    contentType?: string;
    [key: string]: unknown;
  };
  raw: Record<string, unknown>;
}

function envKey(): string | undefined {
  if (typeof process === 'undefined') return undefined;
  return process.env?.SCRAPERCOMPANY_API_KEY || process.env?.FIRECRAWL_API_KEY;
}

function buildPayload(
  url: string,
  params: ScrapeParams,
  fmt: 'markdown' | 'html' | 'text',
  wantScreenshot: boolean,
  fullPage: boolean,
): Record<string, unknown> {
  const body: Record<string, unknown> = { url, format: fmt };
  if (wantScreenshot) {
    body.screenshot = true;
    if (fullPage) body.full_page = true;
  }
  if (params.render !== undefined) {
    body.render = params.render;
  } else if (wantScreenshot || params.waitFor !== undefined) {
    body.render = true;
  }
  if (params.premium !== undefined) body.premium = params.premium;
  if (params.country) body.country = params.country;
  if (typeof params.waitFor === 'number') {
    body.wait_ms = Math.round(params.waitFor);
  } else if (typeof params.waitFor === 'string' && params.waitFor) {
    body.wait_for = params.waitFor;
  }
  if (params.headers) body.headers = params.headers;
  if (typeof params.timeout === 'number' && params.timeout > 0) {
    body.timeout_s =
      params.timeout > 300 ? Math.max(1, Math.round(params.timeout / 1000)) : Math.round(params.timeout);
  }
  return body;
}

/** Drop-in replacement for `@mendable/firecrawl-js`'s `FirecrawlApp`. */
export class FirecrawlApp {
  readonly #client: Transport;

  constructor(options: FirecrawlOptions = {}) {
    const key = options.apiKey ?? envKey();
    const baseUrl = options.baseUrl ?? options.apiUrl;
    this.#client = options.client ?? new HttpCore({ ...options, apiKey: key, baseUrl });
  }

  /** Scrape a URL via `POST /v1/scrape` and return a Firecrawl-shaped response object. */
  async scrapeUrl(url: string, params: ScrapeParams = {}): Promise<FirecrawlScrapeResponse> {
    const fmts = (params.formats ?? ['markdown']).map((f) => f.toLowerCase());
    const wantScreenshot = fmts.some((f) => f.startsWith('screenshot'));
    const fullPage = fmts.includes('screenshot@fullpage') || Boolean(params.fullPage);
    const wantMd = fmts.includes('markdown');
    const wantHtml = fmts.includes('html') || fmts.includes('rawhtml');
    const wantText = fmts.includes('text');

    const primaryFmt: 'markdown' | 'html' | 'text' = wantMd
      ? 'markdown'
      : wantHtml
        ? 'html'
        : wantText
          ? 'text'
          : 'markdown';

    const primaryRes = await this.#client.request<Record<string, unknown>>('POST', '/v1/scrape', {
      body: buildPayload(url, params, primaryFmt, wantScreenshot, fullPage),
    });
    const primary = primaryRes.data ?? {};

    let secondaryHtml: Record<string, unknown> | undefined;
    if (wantMd && wantHtml) {
      const htmlRes = await this.#client.request<Record<string, unknown>>('POST', '/v1/scrape', {
        body: buildPayload(url, params, 'html', false, false),
      });
      secondaryHtml = htmlRes.data ?? undefined;
    }

    const meta =
      primary.meta && typeof primary.meta === 'object' ? (primary.meta as Record<string, unknown>) : {};
    const out: FirecrawlScrapeResponse = {
      success: true,
      metadata: {
        sourceURL: typeof primary.url === 'string' ? primary.url : url,
        url:
          typeof primary.final_url === 'string'
            ? primary.final_url
            : typeof primary.url === 'string'
              ? primary.url
              : url,
        statusCode: typeof primary.status_code === 'number' ? primary.status_code : undefined,
        contentType: typeof primary.content_type === 'string' ? primary.content_type : undefined,
        ...meta,
      },
      raw: primary,
    };

    const content = typeof primary.content === 'string' ? primary.content : undefined;
    if (primaryFmt === 'markdown') out.markdown = content;
    else if (primaryFmt === 'html') out.html = content;
    else if (primaryFmt === 'text') out.text = content;

    if (secondaryHtml && typeof secondaryHtml.content === 'string') {
      out.html = secondaryHtml.content;
    }
    if (typeof primary.screenshot === 'string') {
      out.screenshot = primary.screenshot;
    }
    return out;
  }

  /** Alias for `scrapeUrl` (Firecrawl v2 naming). */
  scrape(url: string, params: ScrapeParams = {}): Promise<FirecrawlScrapeResponse> {
    return this.scrapeUrl(url, params);
  }
}
