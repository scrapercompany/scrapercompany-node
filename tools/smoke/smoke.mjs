// Smoke test for the *installed* npm package against tools/fake_api.py (real HTTP), ESM + CJS.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { APIConnectionError, APIStatusError, AuthenticationError, ScraperCompany, VERSION } from 'scrapercompany';

const require = createRequire(import.meta.url);
const cjs = require('scrapercompany');
assert.equal(typeof cjs.ScraperCompany, 'function', 'CommonJS require works');
assert.equal(cjs.VERSION, VERSION);

const baseUrl = process.env.SMOKE_BASE_URL;
const client = new ScraperCompany({ apiKey: 'sk_smoke', baseUrl });

const search = await client.googleHotels.findProperty({ name: 'Hilton Chicago', city: 'Chicago' });
assert.ok(search.data.matches.length > 0);
assert.deepEqual([search.creditsCharged, search.creditsRemaining], [2, 4242]);

const cal = await client.googleHotels.calendar({ token: search.data.matches[0].token, days: 30 });
assert.ok(cal.data.rates.length > 0);
assert.ok(cal.creditsCharged > 0);
assert.equal(cal.requestId, 'req_smoke');

await assert.rejects(new ScraperCompany({ apiKey: 'sk_wrong', baseUrl }).markets.list(), (err) => {
  assert.ok(err instanceof AuthenticationError);
  assert.equal(err.status, 401);
  assert.equal(err.requestId, 'req_smoke');
  return true;
});

const flaky = await client.request('GET', '/v1/_smoke/flaky', { query: { id: 'node' } });
assert.deepEqual(flaky.data, { ok: true });
assert.equal(flaky.attempts, 2);

// A response whose body is cut off after the headers arrived must not be retried (it may have been charged).
await assert.rejects(client.request('GET', '/v1/_smoke/truncated', { query: { id: 'node' } }), APIConnectionError);
const hits = await client.request('GET', '/v1/_smoke/hits', { query: { id: 'node' } });
assert.deepEqual(hits.data, { hits: 1 });

// Redirects are never followed (the key would travel with them).
await assert.rejects(client.request('GET', '/v1/_smoke/redirect'), (err) => {
  assert.ok(err instanceof APIStatusError);
  assert.equal(err.status, 308);
  return true;
});

console.log(`node smoke ok (scrapercompany ${VERSION}, node ${process.versions.node})`);
