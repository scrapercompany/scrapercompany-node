import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ClientOptions } from '../src/index.js';
import { ScraperCompany } from '../src/index.js';

export const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'fixtures');

export interface ManifestOp {
  operation_id: string;
  ts_resource: string;
  ts_method: string;
  http_method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  status: number;
  credits: number;
  call: { path: string[]; params: Record<string, unknown> };
  expect_body: Record<string, unknown> | null;
  expect_query: Record<string, unknown> | null;
  auto_idempotency: boolean;
  response_fixture: string;
}

export function readJson<T = unknown>(rel: string): T {
  return JSON.parse(readFileSync(join(FIXTURES, rel), 'utf8')) as T;
}

export const OPERATIONS = readJson<{ operations: ManifestOp[] }>('manifest.json').operations;
export const ERRORS = readJson<{ responses: Record<string, { body: { detail: unknown } }> }>(
  'errors.json',
).responses;

export interface Seen {
  url: URL;
  method: string;
  headers: Headers;
  body: string | undefined;
  redirect: RequestRedirect | undefined;
}

export type Script = Array<Response | Error | (() => Response | Promise<Response>)>;

/** A fetch stub that plays back a script (the last item repeats) and records every request. */
export function scriptedFetch(...script: Script): { fetch: typeof fetch; seen: Seen[] } {
  const seen: Seen[] = [];
  const queue = [...script];
  const impl = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    seen.push({
      url: new URL(String(input)),
      method: init?.method ?? 'GET',
      headers: new Headers(init?.headers),
      body: typeof init?.body === 'string' ? init.body : undefined,
      redirect: init?.redirect,
    });
    const item = queue.length > 1 ? queue.shift() : queue[0];
    if (item instanceof Error) throw item;
    if (typeof item === 'function') return item();
    // Responses are single-use; hand out a clone so a repeating last item works.
    return (item as Response).clone();
  };
  return { fetch: impl as typeof fetch, seen };
}

export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

export function makeClient(fetchImpl: typeof fetch, options: ClientOptions = {}): ScraperCompany {
  return new ScraperCompany({ apiKey: 'sk_test_key', fetch: fetchImpl, ...options });
}
