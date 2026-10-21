import {
  APIConnectionError,
  APITimeoutError,
  APIUserAbortError,
  InvalidResponseError,
  MissingAPIKeyError,
  makeStatusError,
  ScraperCompanyError,
} from './errors.js';
import { backoffDelay, parseRetryAfter, RETRY_STATUSES, retryDelay } from './retry.js';
import { VERSION } from './version.js';

export const DEFAULT_BASE_URL = 'https://api.scrapercompany.com';
export const DEFAULT_TIMEOUT_MS = 120_000;
export const DEFAULT_MAX_RETRIES = 2;

/** Longest delay `setTimeout` accepts; anything larger fires immediately. */
const MAX_TIMER_MS = 2_147_483_647;

export type HttpMethod = 'GET' | 'POST';

/** Options for one call, passed as the last argument of any method. */
export interface RequestOptions {
  /** Abort the call (including pending retries). Throws {@link APIUserAbortError}. */
  signal?: AbortSignal;
  /** Milliseconds per attempt; overrides the client default. `0` disables the timeout. */
  timeout?: number;
  /** Extra attempts after a 429, 5xx or a connection failure; overrides the client default. */
  maxRetries?: number;
  /** Extra headers for this call. */
  headers?: Record<string, string>;
  /** Idempotency-Key for endpoints that take one (`calendarJobs.submit`); generated when omitted. */
  idempotencyKey?: string;
}

export interface ClientOptions {
  /** Your `sk_...` key. Defaults to the `SCRAPERCOMPANY_API_KEY` environment variable (Node). */
  apiKey?: string;
  /** API origin. Defaults to `https://api.scrapercompany.com` (or `SCRAPERCOMPANY_BASE_URL`). */
  baseUrl?: string;
  /** Milliseconds per attempt. Default 120000. */
  timeout?: number;
  /** Extra attempts after a 429, 5xx or a connection failure. Default 2. */
  maxRetries?: number;
  /** Headers sent with every request. */
  defaultHeaders?: Record<string, string>;
  /** A custom `fetch` (instrumentation, tests, Node < 18 polyfills). Defaults to the global one. */
  fetch?: typeof fetch;
}

/** A successful API response: the parsed JSON plus what the API said about the call. */
export interface ApiResponse<T> {
  /** The JSON body. */
  data: T;
  status: number;
  headers: Headers;
  /** The `x-request-id` header (`req_...`). */
  requestId: string | null;
  /** From `x-credits-charged`; `null` when the API did not send it (key not linked to a billing account). */
  creditsCharged: number | null;
  /** From `x-credits-remaining`; `null` when the API did not send it. */
  creditsRemaining: number | null;
  /** How many HTTP attempts this call took (1 = no retries). */
  attempts: number;
}

/** What the generated resource classes need from a client. */
export interface Transport {
  request<T>(
    method: HttpMethod,
    path: string,
    req: { body?: unknown; query?: object; idempotent?: boolean },
    options?: RequestOptions,
  ): Promise<ApiResponse<T>>;
}

function env(name: string): string | undefined {
  return typeof process !== 'undefined' ? process.env?.[name] : undefined;
}

function intHeader(headers: Headers, name: string): number | null {
  const raw = headers.get(name);
  if (raw === null) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

function newIdempotencyKey(): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
    const r = Math.floor(Math.random() * 16);
    return (ch === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function serializeQuery(query: object | undefined): string {
  if (!query) return '';
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    params.append(key, Array.isArray(value) ? value.join(',') : String(value));
  }
  const text = params.toString();
  return text ? `?${text}` : '';
}

function assertMaxRetries(value: number): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new ScraperCompanyError(`maxRetries must be an integer >= 0, got ${value}`);
  }
  return value;
}

/** Validate a timeout in ms. `0` and `Infinity` mean "no timeout"; huge values are capped. */
function normalizeTimeout(value: number): number {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
    throw new ScraperCompanyError(`timeout must be a number of milliseconds >= 0, got ${value}`);
  }
  return Number.isFinite(value) ? Math.min(value, MAX_TIMER_MS) : 0;
}

/** undici's own header/body timeouts surface as `TypeError: fetch failed` with a coded cause. */
function isUndiciTimeout(err: unknown): boolean {
  const code = (err as { cause?: { code?: unknown } } | null)?.cause?.code;
  return code === 'UND_ERR_HEADERS_TIMEOUT' || code === 'UND_ERR_BODY_TIMEOUT';
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new APIUserAbortError());
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(new APIUserAbortError());
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function runtimeName(): string {
  const versions = typeof process !== 'undefined' ? process.versions : undefined;
  return versions?.node ? `node/${versions.node}` : 'js';
}

/** @internal The HTTP engine: auth, retries, timeouts, error mapping and credit reporting. */
export class HttpCore implements Transport {
  readonly baseUrl: string;
  readonly timeout: number;
  readonly maxRetries: number;
  readonly defaultHeaders: Readonly<Record<string, string>>;
  readonly #apiKey: string;
  readonly #fetch: typeof fetch;

  constructor(options: ClientOptions = {}) {
    const apiKey = options.apiKey ?? env('SCRAPERCOMPANY_API_KEY');
    if (!apiKey) {
      throw new MissingAPIKeyError(
        'No API key. Pass { apiKey } or set the SCRAPERCOMPANY_API_KEY environment variable (keys start with "sk_").',
      );
    }
    const maxRetries = assertMaxRetries(options.maxRetries ?? DEFAULT_MAX_RETRIES);
    const f = options.fetch ?? (globalThis as { fetch?: typeof fetch }).fetch;
    if (!f) {
      throw new ScraperCompanyError(
        'No global fetch found. Use Node.js 18+ or pass a fetch implementation in the options.',
      );
    }
    this.#apiKey = apiKey;
    this.#fetch = options.fetch ? f : f.bind(globalThis);
    this.baseUrl = (options.baseUrl || env('SCRAPERCOMPANY_BASE_URL') || DEFAULT_BASE_URL).replace(
      /\/+$/,
      '',
    );
    this.timeout = normalizeTimeout(options.timeout ?? DEFAULT_TIMEOUT_MS);
    this.maxRetries = maxRetries;
    this.defaultHeaders = { ...options.defaultHeaders };
  }

  /** The options this core was built from, with the key included (used by `withOptions`). */
  options(): ClientOptions {
    return {
      apiKey: this.#apiKey,
      baseUrl: this.baseUrl,
      timeout: this.timeout,
      maxRetries: this.maxRetries,
      defaultHeaders: { ...this.defaultHeaders },
      fetch: this.#fetch,
    };
  }

  async request<T>(
    method: HttpMethod,
    path: string,
    req: { body?: unknown; query?: object; idempotent?: boolean } = {},
    options: RequestOptions = {},
  ): Promise<ApiResponse<T>> {
    const url = this.baseUrl + (path.startsWith('/') ? path : `/${path}`) + serializeQuery(req.query);
    const headers = new Headers({
      accept: 'application/json',
      'user-agent': `scrapercompany-node/${VERSION} (${runtimeName()})`,
    });
    for (const [k, v] of Object.entries(this.defaultHeaders)) headers.set(k, v);
    headers.set('x-api-key', this.#apiKey);
    for (const [k, v] of Object.entries(options.headers ?? {})) headers.set(k, v);
    let body: string | undefined;
    if (method === 'POST') {
      body = JSON.stringify(req.body ?? {});
      headers.set('content-type', 'application/json');
    }
    const idempotencyKey = options.idempotencyKey ?? (req.idempotent ? newIdempotencyKey() : undefined);
    if (idempotencyKey) headers.set('idempotency-key', idempotencyKey);

    const maxRetries = assertMaxRetries(options.maxRetries ?? this.maxRetries);
    const timeoutMs = normalizeTimeout(options.timeout ?? this.timeout);
    const userSignal = options.signal;
    let attempts = 0;

    for (;;) {
      attempts += 1;
      const last = attempts > maxRetries;
      if (userSignal?.aborted) throw new APIUserAbortError();

      const controller = new AbortController();
      let timedOut = false;
      const timer =
        timeoutMs > 0
          ? setTimeout(() => {
              timedOut = true;
              controller.abort();
            }, timeoutMs)
          : undefined;
      const onUserAbort = () => controller.abort();
      userSignal?.addEventListener('abort', onUserAbort, { once: true });

      // Phase 1 gets the response head; phase 2 reads the body. Only a failure before the head arrives
      // may be retried: once the status line and headers (credit headers included) are in, the call may
      // have completed and been charged, so a failure while reading the body is never retried.
      let response: Response | undefined;
      let text = '';
      let retryAfterMs: number | null = null;
      let failure: unknown;
      let failed = false;
      let beforeHead = true;
      try {
        // 'manual': never follow a redirect, which would forward x-api-key (and replay the POST body) to
        // wherever it points. A 3xx comes back as an APIStatusError, as it does with the Python SDK.
        response = await this.#fetch(url, {
          method,
          headers,
          body,
          signal: controller.signal,
          redirect: 'manual',
        });
        beforeHead = false;
        if (RETRY_STATUSES.has(response.status) && !last) {
          retryAfterMs = retryDelay(attempts, parseRetryAfter(response.headers));
        }
        if (retryAfterMs !== null) {
          response.body?.cancel().catch(() => {}); // release the connection; the body is not needed
        } else {
          text = await response.text();
        }
      } catch (err) {
        failed = true;
        failure = err;
      } finally {
        if (timer !== undefined) clearTimeout(timer);
        userSignal?.removeEventListener('abort', onUserAbort);
      }

      if (failed) {
        if (userSignal?.aborted) throw new APIUserAbortError('Request was aborted.', { cause: failure });
        if (timedOut || isUndiciTimeout(failure)) {
          throw new APITimeoutError(`Request timed out after ${timeoutMs}ms.`, { cause: failure });
        }
        if (beforeHead && !last) {
          await sleep(backoffDelay(attempts), userSignal);
          continue;
        }
        const reason = failure instanceof Error ? failure.message : String(failure);
        throw new APIConnectionError(`Connection error: ${reason}`, { cause: failure });
      }
      if (retryAfterMs !== null) {
        await sleep(retryAfterMs, userSignal);
        continue;
      }
      return this.#process<T>(response as Response, text, attempts);
    }
  }

  #process<T>(response: Response, text: string, attempts: number): ApiResponse<T> {
    const requestId = response.headers.get('x-request-id');
    if (response.ok) {
      let data: unknown = null;
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          throw new InvalidResponseError(
            `${response.status} response was not valid JSON${requestId ? ` (request ${requestId})` : ''}`,
            { status: response.status, requestId, body: text },
          );
        }
      }
      return {
        data: data as T,
        status: response.status,
        headers: response.headers,
        requestId,
        creditsCharged: intHeader(response.headers, 'x-credits-charged'),
        creditsRemaining: intHeader(response.headers, 'x-credits-remaining'),
        attempts,
      };
    }
    let parsed: unknown = text;
    try {
      parsed = JSON.parse(text);
    } catch {
      // keep the raw text
    }
    throw makeStatusError(response.status, parsed, requestId, response.headers, response.statusText);
  }
}
