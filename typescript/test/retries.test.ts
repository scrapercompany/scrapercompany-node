import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  APIConnectionError,
  APIStatusError,
  APITimeoutError,
  APIUserAbortError,
  RateLimitError,
  ServiceUnavailableError,
  ValidationError,
} from '../src/index.js';
import { backoffDelay, MAX_DELAY_MS, parseRetryAfter, retryDelay } from '../src/retry.js';
import { json, makeClient, scriptedFetch } from './helpers.js';

const ok = () => json({ ok: true });
const netErr = () => new TypeError('fetch failed');

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

/** Run a call to completion under fake timers, collecting the delays it asked for. */
async function settle<T>(promise: Promise<T>): Promise<PromiseSettledResult<T>> {
  const outcome = promise.then(
    (value) => ({ status: 'fulfilled', value }) as const,
    (reason) => ({ status: 'rejected', reason }) as const,
  );
  await vi.runAllTimersAsync();
  return outcome;
}

describe('retries', () => {
  it('retries 429 then succeeds', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'rate limit 60/min exceeded' }, 429), ok());
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('fulfilled');
    if (result.status === 'fulfilled') expect(result.value.attempts).toBe(2);
    expect(seen).toHaveLength(2);
  });

  it('retries 502 and 503 up to maxRetries', async () => {
    const { fetch, seen } = scriptedFetch(
      json({ detail: 'blocked' }, 502),
      json({ detail: 'down' }, 503),
      ok(),
    );
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('fulfilled');
    if (result.status === 'fulfilled') expect(result.value.attempts).toBe(3);
    expect(seen).toHaveLength(3);
  });

  for (const status of [500, 504]) {
    it(`retries ${status} (a gateway in front of the API can return it)`, async () => {
      const { fetch, seen } = scriptedFetch(json({ detail: 'oops' }, status), ok());
      const result = await settle(makeClient(fetch).markets.list());
      expect(result.status).toBe('fulfilled');
      expect(seen).toHaveLength(2);
    });
  }

  it('gives up after maxRetries and throws the last error', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'down' }, 503));
    const result = await settle(makeClient(fetch, { maxRetries: 2 }).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(ServiceUnavailableError);
    expect(seen).toHaveLength(3);
  });

  it('maxRetries 0 means one attempt', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'slow' }, 429));
    const result = await settle(makeClient(fetch, { maxRetries: 0 }).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(RateLimitError);
    expect(seen).toHaveLength(1);
  });

  for (const status of [400, 401, 402, 404, 409, 422]) {
    it(`does not retry ${status}`, async () => {
      const { fetch, seen } = scriptedFetch(json({ detail: 'nope' }, status));
      const result = await settle(makeClient(fetch).markets.list());
      expect(result.status).toBe('rejected');
      expect(seen).toHaveLength(1);
    });
  }

  it('honours Retry-After', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'slow' }, 429, { 'retry-after': '3' }), ok());
    const promise = makeClient(fetch, { timeout: 0 }).markets.list();
    await vi.advanceTimersByTimeAsync(2999);
    expect(seen).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    expect((await promise).attempts).toBe(2);
    expect(seen).toHaveLength(2);
  });

  it('retries network failures', async () => {
    const { fetch, seen } = scriptedFetch(netErr(), ok());
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('fulfilled');
    expect(seen).toHaveLength(2);
  });

  it('raises APIConnectionError once retries are exhausted', async () => {
    const { fetch, seen } = scriptedFetch(netErr());
    const result = await settle(makeClient(fetch, { maxRetries: 1 }).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') {
      expect(result.reason).toBeInstanceOf(APIConnectionError);
      expect(result.reason).not.toBeInstanceOf(APITimeoutError);
    }
    expect(seen).toHaveLength(2);
  });

  it('does not retry a timeout: the call may have completed server-side', async () => {
    const hang = () => new Promise<Response>(() => {});
    const { fetch, seen } = scriptedFetch(hang);
    const fetchWithAbort = ((input: RequestInfo | URL, init?: RequestInit) => {
      const p = fetch(input, init);
      return new Promise<Response>((_, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
        p.catch(() => {});
      });
    }) as typeof globalThis.fetch;
    const result = await settle(makeClient(fetchWithAbort, { timeout: 50 }).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(APITimeoutError);
    expect(seen).toHaveLength(1);
  });

  it('abort signal cancels the call', async () => {
    const controller = new AbortController();
    const { fetch } = scriptedFetch(json({ detail: 'down' }, 503));
    const p = makeClient(fetch).markets.list({ signal: controller.signal });
    controller.abort();
    const result = await settle(p);
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(APIUserAbortError);
  });

  it('reuses the idempotency key across retries', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'down' }, 503), json({ id: 'job_1' }, 202));
    const result = await settle(
      makeClient(fetch).calendarJobs.submit({ items: [{ token: 'ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ' }] }),
    );
    expect(result.status).toBe('fulfilled');
    const keys = new Set(seen.map((s) => s.headers.get('idempotency-key')));
    expect(seen).toHaveLength(2);
    expect(keys.size).toBe(1);
    expect([...keys][0]).toBeTruthy();
  });

  it('a caller-supplied idempotency key wins', async () => {
    const { fetch, seen } = scriptedFetch(json({ id: 'job_1' }, 202));
    await makeClient(fetch).calendarJobs.submit(
      { items: [{ token: 'ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ' }] },
      { idempotencyKey: 'mine-1' },
    );
    expect(seen[0]?.headers.get('idempotency-key')).toBe('mine-1');
  });

  it('per-call maxRetries overrides the client default', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'slow' }, 429), ok());
    const result = await settle(makeClient(fetch).markets.list({ maxRetries: 0 }));
    expect(result.status).toBe('rejected');
    expect(seen).toHaveLength(1);
  });

  it('a validation error is never retried', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'bad' }, 422));
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(ValidationError);
    expect(seen).toHaveLength(1);
  });
});

describe('what is and is not retried', () => {
  it('gives up (does not hammer the server) when Retry-After is very long', async () => {
    const { fetch, seen } = scriptedFetch(json({ detail: 'slow' }, 429, { 'retry-after': '3600' }), ok());
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(RateLimitError);
    expect(seen).toHaveLength(1);
  });

  it('does not retry a failure while reading the body: the response (and credit charge) already arrived', async () => {
    const broken = () =>
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode('{"partial'));
            controller.error(new TypeError('terminated'));
          },
        }),
        { status: 200, headers: { 'x-credits-charged': '5' } },
      );
    const { fetch, seen } = scriptedFetch(broken, ok());
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(APIConnectionError);
    expect(seen).toHaveLength(1);
  });

  it("treats undici's own header/body timeouts as timeouts, not retryable connection errors", async () => {
    const err = Object.assign(new TypeError('fetch failed'), { cause: { code: 'UND_ERR_HEADERS_TIMEOUT' } });
    const { fetch, seen } = scriptedFetch(err, ok());
    const result = await settle(makeClient(fetch).markets.list());
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.reason).toBeInstanceOf(APITimeoutError);
    expect(seen).toHaveLength(1);
  });

  it('never follows redirects (the key would travel with them) and reports a 3xx as an error', async () => {
    const { fetch, seen } = scriptedFetch(
      new Response(null, { status: 308, headers: { location: 'https://evil.test/' } }),
    );
    const result = await settle(makeClient(fetch).markets.list());
    expect(seen[0]?.redirect).toBe('manual');
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') {
      expect(result.reason).toBeInstanceOf(APIStatusError);
      expect((result.reason as APIStatusError).status).toBe(308);
    }
    expect(seen).toHaveLength(1);
  });
});

describe('option validation', () => {
  it('rejects a per-call maxRetries that would never stop retrying', async () => {
    const { fetch } = scriptedFetch(ok());
    const client = makeClient(fetch);
    await expect(client.markets.list({ maxRetries: Number.NaN })).rejects.toThrow(/maxRetries/);
    await expect(client.markets.list({ maxRetries: -1 })).rejects.toThrow(/maxRetries/);
    await expect(client.markets.list({ maxRetries: 1.5 })).rejects.toThrow(/maxRetries/);
  });

  it('rejects an invalid timeout and treats Infinity as no timeout', async () => {
    const { fetch } = scriptedFetch(ok());
    const client = makeClient(fetch);
    await expect(client.markets.list({ timeout: Number.NaN })).rejects.toThrow(/timeout/);
    await expect(client.markets.list({ timeout: -5 })).rejects.toThrow(/timeout/);
    expect((await client.markets.list({ timeout: Number.POSITIVE_INFINITY })).status).toBe(200);
    expect((await client.markets.list({ timeout: 2 ** 40 })).status).toBe(200); // capped, not fired immediately
    expect(() => makeClient(fetch, { timeout: Number.NaN })).toThrow(/timeout/);
    expect(makeClient(fetch, { timeout: Number.POSITIVE_INFINITY }).timeout).toBe(0);
  });
});

describe('backoff', () => {
  it('grows and is capped', () => {
    const delays = Array.from({ length: 12 }, (_, i) => backoffDelay(i + 1));
    expect(Math.max(...delays)).toBeLessThanOrEqual(MAX_DELAY_MS);
    expect(delays[0]).toBeLessThanOrEqual(500);
    expect(Math.max(...Array.from({ length: 20 }, () => backoffDelay(10)))).toBeGreaterThan(20_000);
  });

  it('parses Retry-After', () => {
    expect(parseRetryAfter(new Headers({ 'retry-after': '7' }))).toBe(7000);
    expect(parseRetryAfter(new Headers())).toBeNull();
    expect(parseRetryAfter(new Headers({ 'retry-after': 'soon' }))).toBeNull();
    expect(parseRetryAfter(new Headers({ 'retry-after': 'Infinity' }))).toBeNull();
    expect(retryDelay(1, 3000)).toBe(3000);
    expect(retryDelay(1, 1_000_000)).toBeNull(); // the server asked for longer than we will wait
  });
});
