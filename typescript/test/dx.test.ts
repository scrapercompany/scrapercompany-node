import { describe, expect, it } from 'vitest';
import { FirecrawlApp } from '../src/compat/firecrawl.js';
import { GoogleSearch, getJson } from '../src/compat/serpapi.js';
import {
  APITimeoutError,
  type ChargeInfo,
  CreditLimitExceededError,
  toCsv,
  toJsonl,
  waitForJob,
} from '../src/index.js';
import { json, makeClient, scriptedFetch } from './helpers.js';

describe('credit guardrails', () => {
  it('invokes onCharge on billable calls and tracks creditsSpent', async () => {
    const events: ChargeInfo[] = [];
    const { fetch } = scriptedFetch(
      json({ ok: true }, 200, {
        'x-credits-charged': '5',
        'x-credits-remaining': '95',
        'x-request-id': 'r1',
      }),
      json({ ok: true }, 200, { 'x-credits-charged': '0', 'x-credits-remaining': '95' }),
      json({ ok: true }, 200, {
        'x-credits-charged': '3',
        'x-credits-remaining': '92',
        'x-request-id': 'r3',
      }),
    );
    const client = makeClient(fetch, {
      onCharge: (info) => {
        events.push(info);
      },
    });
    await client.googleHotels.calendar({ token: 'tok' });
    await client.markets.list();
    await client.webScraping.scrape({ url: 'https://example.com' });

    expect(client.creditsSpent).toBe(8);
    expect(events).toHaveLength(2);
    expect(events[0]).toMatchObject({
      creditsCharged: 5,
      creditsRemaining: 95,
      path: '/v1/calendar',
      totalCreditsCharged: 5,
    });
    expect(events[1]).toMatchObject({
      creditsCharged: 3,
      creditsRemaining: 92,
      path: '/v1/scrape',
      totalCreditsCharged: 8,
    });
  });

  it('enforces client maxCredits pre-flight once budget is exhausted', async () => {
    const { fetch, seen } = scriptedFetch(
      json({ ok: 1 }, 200, { 'x-credits-charged': '6', 'x-credits-remaining': '94' }),
      json({ ok: 2 }, 200, { 'x-credits-charged': '4', 'x-credits-remaining': '90' }),
      json({ ok: 3 }, 200, { 'x-credits-charged': '1', 'x-credits-remaining': '89' }),
    );
    const client = makeClient(fetch, { maxCredits: 10 });
    await client.request('POST', '/v1/scrape', { body: { url: 'https://a.test' } });
    await client.request('POST', '/v1/scrape', { body: { url: 'https://b.test' } });
    expect(client.creditsSpent).toBe(10);
    expect(seen).toHaveLength(2);

    await expect(
      client.request('POST', '/v1/scrape', { body: { url: 'https://c.test' } }),
    ).rejects.toBeInstanceOf(CreditLimitExceededError);
    expect(seen).toHaveLength(2);
  });

  it('enforces per-call maxCredits and attaches the response', async () => {
    const { fetch } = scriptedFetch(
      json({ ok: 'yes' }, 200, { 'x-credits-charged': '12', 'x-credits-remaining': '88' }),
    );
    const client = makeClient(fetch);
    try {
      await client.request('POST', '/v1/scrape', { body: { url: 'https://a.test' } }, { maxCredits: 5 });
      expect.unreachable('should have thrown CreditLimitExceededError');
    } catch (err) {
      expect(err).toBeInstanceOf(CreditLimitExceededError);
      const e = err as CreditLimitExceededError;
      expect(e.creditsCharged).toBe(12);
      expect(e.maxCredits).toBe(5);
      expect(e.response).toBeDefined();
    }
  });
});

describe('waitForJob', () => {
  it('polls until terminal state and invokes onPoll', async () => {
    const { fetch, seen } = scriptedFetch(
      json({ job_id: 'asyncjob_1', status: 'queued' }),
      json({ job_id: 'asyncjob_1', status: 'running' }),
      json({ job_id: 'asyncjob_1', status: 'succeeded', items: [{ ok: true }] }),
    );
    const client = makeClient(fetch);
    const statuses: string[] = [];
    const res = await client.waitForJob(
      { job_id: 'asyncjob_1', poll_url: '/v1/async/jobs/asyncjob_1' },
      {
        initialIntervalMs: 1,
        maxIntervalMs: 5,
        backoffFactor: 2,
        onPoll: (r) => {
          if (r.data.status) statuses.push(r.data.status);
        },
      },
    );
    expect(res.data.status).toBe('succeeded');
    expect(statuses).toEqual(['queued', 'running', 'succeeded']);
    expect(seen.map((s) => s.url.pathname)).toEqual([
      '/v1/async/jobs/asyncjob_1',
      '/v1/async/jobs/asyncjob_1',
      '/v1/async/jobs/asyncjob_1',
    ]);
  });

  it('auto-detects calendar job path for refreshjob_ IDs', async () => {
    const { fetch, seen } = scriptedFetch(json({ job_id: 'refreshjob_1', status: 'succeeded' }));
    const client = makeClient(fetch);
    const res = await waitForJob(client, 'refreshjob_1', { initialIntervalMs: 1 });
    expect(res.data.status).toBe('succeeded');
    expect(seen[0]?.url.pathname).toBe('/v1/jobs/refreshjob_1');
  });

  it('throws APITimeoutError when timeoutMs elapses', async () => {
    const { fetch } = scriptedFetch(json({ job_id: 'asyncjob_slow', status: 'running' }));
    const client = makeClient(fetch);
    await expect(
      client.waitForJob('asyncjob_slow', { initialIntervalMs: 5, timeoutMs: 15 }),
    ).rejects.toBeInstanceOf(APITimeoutError);
  });
});

describe('toCsv and toJsonl', () => {
  it('serializes heterogeneous rows with RFC 4180 escaping', () => {
    const rows = [
      { title: 'Hello, "World"', price: 12.5, tags: ['a', 'b'] },
      { title: 'Second', price: null, extra: true },
    ];
    const csv = toCsv(rows);
    const lines = csv.trimEnd().split('\n');
    expect(lines[0]).toBe('title,price,tags,extra');
    expect(lines[1]).toBe('"Hello, ""World""",12.5,"[""a"",""b""]",');
    expect(lines[2]).toBe('Second,,,true');
    expect(toCsv([])).toBe('');
    expect(toCsv(rows, { columns: ['title', 'price'] }).split('\n')[0]).toBe('title,price');

    const jsonl = toJsonl(rows);
    expect(
      jsonl
        .trimEnd()
        .split('\n')
        .map((l) => JSON.parse(l)),
    ).toEqual(rows);
    expect(toJsonl([])).toBe('');
  });
});

describe('compat shims', () => {
  it('SerpApi GoogleSearch & getJson route engines and translate params', async () => {
    const { fetch, seen } = scriptedFetch(
      json({ organic_results: [{ title: 'Example' }] }),
      json({ news_results: [{ title: 'Breaking' }] }),
    );
    const client = makeClient(fetch);
    const search = new GoogleSearch({ q: 'coffee', gl: 'us', start: 20, num: 10 }, { client });
    const data = await search.getJson();
    expect(data.organic_results).toEqual([{ title: 'Example' }]);
    expect(seen[0]?.url.pathname).toBe('/v1/google/search');
    expect(JSON.parse(seen[0]?.body ?? '{}')).toEqual({ q: 'coffee', gl: 'us', num: 10, page: 3 });

    let cbData: Record<string, unknown> | undefined;
    const news = await getJson(
      { engine: 'google_news', q: 'ai', topic_token: 'tech' },
      (d) => {
        cbData = d;
      },
      { client },
    );
    expect(news).toEqual(cbData);
    expect(seen[1]?.url.pathname).toBe('/v1/news');
    expect(JSON.parse(seen[1]?.body ?? '{}')).toEqual({ q: 'ai', topic: 'tech' });
  });

  it('FirecrawlApp scrapeUrl returns markdown and html from /v1/scrape', async () => {
    const seenBodies: Record<string, unknown>[] = [];
    const customFetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      seenBodies.push(body);
      const fmt = String(body.format);
      return json({
        url: body.url,
        final_url: body.url,
        status_code: 200,
        content_type: 'text/html',
        format: fmt,
        content: fmt === 'markdown' ? '# Hi' : '<h1>Hi</h1>',
        meta: { elapsed_s: 0.1 },
      });
    }) as typeof fetch;

    const app = new FirecrawlApp({ client: makeClient(customFetch) });
    const doc = await app.scrapeUrl('https://example.com', { formats: ['markdown', 'html'], waitFor: 500 });
    expect(doc.success).toBe(true);
    expect(doc.markdown).toBe('# Hi');
    expect(doc.html).toBe('<h1>Hi</h1>');
    expect(doc.metadata.statusCode).toBe(200);
    expect(seenBodies).toHaveLength(2);
    expect(seenBodies[0]).toMatchObject({
      url: 'https://example.com',
      format: 'markdown',
      wait_ms: 500,
      render: true,
    });
    expect(seenBodies[1]).toMatchObject({ url: 'https://example.com', format: 'html' });
  });
});
