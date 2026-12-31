import {
  type ApiResponse,
  type ClientOptions,
  HttpCore,
  type HttpMethod,
  type RequestOptions,
  type Transport,
} from './core.js';
import { Resources } from './generated/resources.js';
import { type JobInput, type JobLike, type WaitForJobOptions, waitForJob } from './jobs.js';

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
  readonly maxCredits: number | undefined;
  readonly #core: HttpCore;

  constructor(options: ClientOptions = {}) {
    const core = new HttpCore(options);
    super(core);
    this.#core = core;
    this.baseUrl = core.baseUrl;
    this.timeout = core.timeout;
    this.maxRetries = core.maxRetries;
    this.maxCredits = core.maxCredits;
  }

  /** Cumulative credits charged across calls made by this client instance. */
  get creditsSpent(): number {
    return this.#core.creditsSpent;
  }

  /**
   * Send a request with auth, retries, credit guardrails and error mapping.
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

  /** Poll an async or calendar job with exponential backoff until terminal status. */
  waitForJob<T extends JobLike = JobLike>(
    job: JobInput,
    options?: WaitForJobOptions<T>,
  ): Promise<ApiResponse<T>> {
    return waitForJob<T>(this.#core, job, options);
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
