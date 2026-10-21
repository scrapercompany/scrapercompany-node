import { describe, expect, it } from 'vitest';
import {
  APIStatusError,
  AuthenticationError,
  BadRequestError,
  ConflictError,
  InsufficientCreditsError,
  InternalServerError,
  InvalidResponseError,
  NotFoundError,
  RateLimitError,
  ScraperCompanyError,
  ServiceUnavailableError,
  UpstreamError,
  ValidationError,
} from '../src/index.js';
import { ERRORS, json, makeClient, scriptedFetch } from './helpers.js';

const CASES: Array<[number, typeof APIStatusError, string]> = [
  [400, BadRequestError, 'BadRequest'],
  [401, AuthenticationError, 'Unauthorized'],
  [402, InsufficientCreditsError, 'InsufficientCredits'],
  [404, NotFoundError, 'NotFound'],
  [409, ConflictError, 'Conflict'],
  [422, ValidationError, 'ValidationError'],
  [429, RateLimitError, 'RateLimited'],
  [502, UpstreamError, 'UpstreamError'],
  [503, ServiceUnavailableError, 'ServiceUnavailable'],
];

describe('status -> typed error', () => {
  for (const [status, Cls, fixture] of CASES) {
    it(`${status} -> ${Cls.name}`, async () => {
      const body = ERRORS[fixture]?.body;
      const { fetch } = scriptedFetch(json(body, status, { 'x-request-id': 'req_abc' }));
      const client = makeClient(fetch, { maxRetries: 0 });
      const err = await client.markets.list().catch((e: unknown) => e);
      expect(err).toBeInstanceOf(Cls);
      expect(err).toBeInstanceOf(APIStatusError);
      expect(err).toBeInstanceOf(ScraperCompanyError);
      const e = err as APIStatusError;
      expect(e.status).toBe(status);
      expect(e.body).toEqual(body);
      expect(e.detail).toEqual(body?.detail);
      expect(e.requestId).toBe('req_abc');
      expect(e.message).toContain('req_abc');
      expect(e.message).toContain(String(status));
      expect(e.name).toBe(Cls.name);
    });
  }

  it('exposes the validation problem list', async () => {
    const body = ERRORS.ValidationError?.body;
    const { fetch } = scriptedFetch(json(body, 422));
    const err = (await makeClient(fetch, { maxRetries: 0 })
      .googleHotels.calendar({ token: 'x' })
      .catch((e: unknown) => e)) as ValidationError;
    expect(err.errors).toEqual(body?.detail);
    expect(err.message).toContain('body.token: Field required');
  });

  it('a string detail on 422 has no problem list', async () => {
    const { fetch } = scriptedFetch(json({ detail: 'unsupported engine' }, 422));
    const err = (await makeClient(fetch, { maxRetries: 0 })
      .markets.list()
      .catch((e: unknown) => e)) as ValidationError;
    expect(err.errors).toEqual([]);
    expect(err.message).toContain('unsupported engine');
  });

  it('maps unlisted statuses', async () => {
    const a = scriptedFetch(new Response('boom', { status: 500 }));
    const e500 = (await makeClient(a.fetch, { maxRetries: 0 })
      .markets.list()
      .catch((e: unknown) => e)) as APIStatusError;
    expect(e500).toBeInstanceOf(InternalServerError);
    expect(e500.body).toBe('boom');

    const b = scriptedFetch(json({ detail: 'teapot' }, 418));
    const e418 = (await makeClient(b.fetch, { maxRetries: 0 })
      .markets.list()
      .catch((e: unknown) => e)) as APIStatusError;
    expect(e418.constructor).toBe(APIStatusError);
  });

  it('a 2xx body that is not JSON is an error', async () => {
    const { fetch } = scriptedFetch(new Response('<html>gateway page</html>', { status: 200 }));
    const err = await makeClient(fetch, { maxRetries: 0 })
      .markets.list()
      .catch((e: unknown) => e);
    expect(err).toBeInstanceOf(InvalidResponseError);
    expect((err as InvalidResponseError).body).toContain('gateway page');
  });
});
