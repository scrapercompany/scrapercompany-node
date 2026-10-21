import { afterEach, describe, expect, it, vi } from 'vitest';
import { MissingAPIKeyError, ScraperCompany, VERSION } from '../src/index.js';
import { json, makeClient, scriptedFetch } from './helpers.js';

afterEach(() => {
  vi.unstubAllEnvs();
});

const ok = () => json({ ok: true });

describe('client', () => {
  it('sends the key and identifies itself', async () => {
    const { fetch, seen } = scriptedFetch(ok());
    await makeClient(fetch, { apiKey: 'sk_abc' }).markets.list();
    const req = seen[0];
    expect(req).toBeDefined();
    if (!req) return;
    expect(req.headers.get('x-api-key')).toBe('sk_abc');
    expect(req.headers.get('user-agent')).toContain(`scrapercompany-node/${VERSION}`);
    expect(req.headers.get('accept')).toBe('application/json');
    expect(req.url.href).toBe('https://api.scrapercompany.com/v1/markets');
  });

  it('reads the key and base URL from the environment', async () => {
    vi.stubEnv('SCRAPERCOMPANY_API_KEY', 'sk_env');
    vi.stubEnv('SCRAPERCOMPANY_BASE_URL', 'https://staging.example.test/');
    const { fetch, seen } = scriptedFetch(ok());
    await new ScraperCompany({ fetch }).markets.list();
    expect(seen[0]?.headers.get('x-api-key')).toBe('sk_env');
    expect(seen[0]?.url.href).toBe('https://staging.example.test/v1/markets');
  });

  it('explicit options beat the environment', () => {
    vi.stubEnv('SCRAPERCOMPANY_API_KEY', 'sk_env');
    const { fetch } = scriptedFetch(ok());
    expect(() => new ScraperCompany({ apiKey: 'sk_arg', fetch })).not.toThrow();
  });

  it('a missing key is a clear error', () => {
    vi.stubEnv('SCRAPERCOMPANY_API_KEY', '');
    expect(() => new ScraperCompany()).toThrow(MissingAPIKeyError);
    expect(() => new ScraperCompany()).toThrow(/SCRAPERCOMPANY_API_KEY/);
  });

  it('never reveals the key when inspected or serialised', () => {
    const { fetch } = scriptedFetch(ok());
    const client = makeClient(fetch, { apiKey: 'sk_super_secret' });
    expect(JSON.stringify(client)).not.toContain('sk_super_secret');
    expect(String(Object.values(client))).not.toContain('sk_super_secret');
  });

  it('sends default and per-call headers', async () => {
    const { fetch, seen } = scriptedFetch(ok());
    await makeClient(fetch, { defaultHeaders: { 'X-Team': 'revenue' } }).request(
      'GET',
      '/v1/markets',
      {},
      { headers: { 'X-Trace': 't1' } },
    );
    expect(seen[0]?.headers.get('x-team')).toBe('revenue');
    expect(seen[0]?.headers.get('x-trace')).toBe('t1');
  });

  it('omits undefined arguments from the body', async () => {
    const { fetch, seen } = scriptedFetch(ok());
    await makeClient(fetch).googleHotels.calendar({
      token: 'ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ',
      days: 30,
      market: undefined,
    });
    expect(JSON.parse(seen[0]?.body ?? '')).toEqual({
      token: 'ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ',
      days: 30,
    });
  });

  it('percent-encodes path parameters', async () => {
    const { fetch, seen } = scriptedFetch(ok());
    await makeClient(fetch).account.getRequest('req_a/b c');
    expect(seen[0]?.url.pathname).toBe('/v1/requests/req_a%2Fb%20c');
  });

  it('serialises query parameters, dropping unset ones', async () => {
    const { fetch, seen } = scriptedFetch(ok());
    await makeClient(fetch).account.listRequests({ limit: 5, status: undefined, path: '/v1/calendar' });
    expect(Object.fromEntries(seen[0]?.url.searchParams ?? [])).toEqual({ limit: '5', path: '/v1/calendar' });
  });

  it('raw request escape hatch', async () => {
    const { fetch } = scriptedFetch(
      json({ hello: 'world' }, 200, { 'x-credits-charged': '0', 'x-credits-remaining': '10' }),
    );
    const res = await makeClient(fetch).request<{ hello: string }>('POST', '/v1/new-endpoint', {
      body: { a: 1 },
    });
    expect(res.data.hello).toBe('world');
    expect([res.creditsCharged, res.creditsRemaining]).toEqual([0, 10]);
  });

  it('credit headers that are absent are null', async () => {
    const { fetch } = scriptedFetch(ok());
    const res = await makeClient(fetch).markets.list();
    expect(res.creditsCharged).toBeNull();
    expect(res.creditsRemaining).toBeNull();
  });

  it('withOptions returns a changed copy and leaves the original alone', async () => {
    const { fetch, seen } = scriptedFetch(ok());
    const client = makeClient(fetch);
    const child = client.withOptions({ maxRetries: 0, defaultHeaders: { 'X-A': '1' } });
    expect(child.maxRetries).toBe(0);
    expect(client.maxRetries).toBe(2);
    await child.markets.list();
    expect(seen[0]?.headers.get('x-a')).toBe('1');
    expect(seen[0]?.headers.get('x-api-key')).toBe('sk_test_key');
  });

  it('withOptions treats an explicit undefined as "unchanged", not "reset to default"', () => {
    const { fetch } = scriptedFetch(ok());
    const client = makeClient(fetch, { timeout: 5000, maxRetries: 7 });
    const child = client.withOptions({ timeout: undefined, maxRetries: undefined, apiKey: undefined });
    expect(child.timeout).toBe(5000);
    expect(child.maxRetries).toBe(7);
  });

  it('an empty SCRAPERCOMPANY_BASE_URL falls back to the default origin', async () => {
    vi.stubEnv('SCRAPERCOMPANY_BASE_URL', '');
    const { fetch, seen } = scriptedFetch(ok());
    await makeClient(fetch).markets.list();
    expect(seen[0]?.url.origin).toBe('https://api.scrapercompany.com');
  });
});
