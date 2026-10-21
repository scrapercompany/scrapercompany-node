import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ApiResponse } from '../src/index.js';
import { FIXTURES, json, makeClient, OPERATIONS, readJson, scriptedFetch } from './helpers.js';

const REMAINING = 4242;

function expectedQuery(params: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)]));
}

describe('every API operation, called through the SDK against a recorded response', () => {
  for (const op of OPERATIONS) {
    it(op.operation_id, async () => {
      const body = readJson(op.response_fixture);
      const { fetch, seen } = scriptedFetch(
        json(body, op.status, {
          'x-credits-charged': String(op.credits),
          'x-credits-remaining': String(REMAINING),
          'x-request-id': 'req_contract',
        }),
      );
      const client = makeClient(fetch);
      const resource = (
        client as unknown as Record<
          string,
          Record<string, (...a: unknown[]) => Promise<ApiResponse<unknown>>>
        >
      )[op.ts_resource];
      const method = resource?.[op.ts_method];
      expect(method, `${op.ts_resource}.${op.ts_method} exists`).toBeTypeOf('function');

      const args: unknown[] = [...op.call.path];
      if (op.http_method === 'POST' || Object.keys(op.call.params).length > 0) args.push(op.call.params);
      if (!method) throw new Error('method missing');
      const res = await method.apply(resource, args);

      expect(seen).toHaveLength(1);
      const req = seen[0];
      if (!req) throw new Error('no request was made');
      expect(req.method).toBe(op.http_method);
      expect(req.url.pathname).toBe(op.path);
      expect(req.headers.get('x-api-key')).toBe('sk_test_key');
      if (op.expect_body !== null) {
        expect(JSON.parse(req.body ?? 'null')).toEqual(op.expect_body);
        expect(req.headers.get('content-type')).toBe('application/json');
      } else {
        expect(req.body).toBeUndefined();
        expect(Object.fromEntries(req.url.searchParams)).toEqual(expectedQuery(op.expect_query ?? {}));
      }
      if (op.auto_idempotency) expect(req.headers.get('idempotency-key')).toBeTruthy();

      expect(res.data).toEqual(body);
      expect(res.status).toBe(op.status);
      expect(res.creditsCharged).toBe(op.credits);
      expect(res.creditsRemaining).toBe(REMAINING);
      expect(res.requestId).toBe('req_contract');
      expect(res.attempts).toBe(1);
    });
  }

  it('covers every operation in the spec', () => {
    const spec = JSON.parse(readFileSync(join(FIXTURES, '..', 'spec', 'openapi.json'), 'utf8'));
    const ids = new Set<string>();
    for (const item of Object.values<Record<string, { operationId?: string }>>(spec.paths)) {
      for (const [verb, o] of Object.entries(item)) {
        if (['get', 'post', 'put', 'patch', 'delete'].includes(verb) && o.operationId) ids.add(o.operationId);
      }
    }
    expect(new Set(OPERATIONS.map((o) => o.operation_id))).toEqual(ids);
  });
});
