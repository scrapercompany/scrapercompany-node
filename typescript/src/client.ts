import {
  type ApiResponse,
  type ClientOptions,
  HttpCore,
  type HttpMethod,
  type RequestOptions,
  type Transport,
} from './core.js';
import { Resources } from './generated/resources.js';

/**
 * Client for the ScraperCompany API.
 *
 * ```ts
 * import { ScraperCompany } from 'scrapercompany';
 *
 * const client = new ScraperCompany(); // reads SCRAPERCOMPANY_API_KEY
 * const { data, creditsCharged, creditsRemaining } = await client.googleHotels.calendar({
 *   token: 'ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ',
 *   days: 30,
 * });
 * ```
 */
export class ScraperCompany extends Resources implements Transport {
  readonly baseUrl: string;
  readonly timeout: number;
  readonly maxRetries: number;
  readonly #core: HttpCore;

  constructor(options: ClientOptions = {}) {
    const core = new HttpCore(options);
    super(core);
    this.#core = core;
    this.baseUrl = core.baseUrl;
    this.timeout = core.timeout;
    this.maxRetries = core.maxRetries;
  }

  /**
   * Send a request with auth, retries and error mapping. The generated methods call this; use it
   * directly for an endpoint the SDK does not wrap yet:
   *
   * ```ts
   * await client.request('POST', '/v1/calendar', { body: { token, days: 30 } });
   * ```
   */
  request<T = unknown>(
    method: HttpMethod,
    path: string,
    req: { body?: unknown; query?: object; idempotent?: boolean } = {},
    options?: RequestOptions,
  ): Promise<ApiResponse<T>> {
    return this.#core.request<T>(method, path, req, options);
  }

  /** A copy of this client with some options changed. */
  withOptions(overrides: ClientOptions): ScraperCompany {
    const base = this.#core.options();
    // An explicit `undefined` means "unchanged", not "reset to the default".
    const defined = Object.fromEntries(Object.entries(overrides).filter(([, v]) => v !== undefined));
    return new ScraperCompany({
      ...base,
      ...defined,
      defaultHeaders: { ...base.defaultHeaders, ...overrides.defaultHeaders },
    });
  }
}
