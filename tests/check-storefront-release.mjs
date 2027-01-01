import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../api/seller.mjs';
import { listingSeller } from '../shop-filters.js';

const origin = 'https://storefront.example.test';
const code = 'fixture-code-very-long-1234567';
const email = 'owner@example.test';
const mockJWT = 'a.b.c';
const identity = { ok: true, token: mockJWT, business_id: 7, business_email: email };
const dashboard = { business: { id: 7, name: 'Test Store' }, products: [], categories: [] };
const post = (body) => handle(new Request(origin + '/api/seller?action=login', {
  method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body),
}));
const stub = async (respond, callback) => {
  const prior = globalThis.fetch;
  const priorServiceToken = process.env.DAVVEROO_SHOP_SERVICE_TOKEN;
  const calls = [];
  process.env.DAVVEROO_SHOP_SERVICE_TOKEN = 'fixture-only';
  globalThis.fetch = async (address, options) => {
    const path = new URL(address).pathname;
    const body = options.body ? JSON.parse(options.body) : undefined;
    calls.push({ path, body });
    return respond(path, options);
  };
  try { await callback(calls); }
  finally {
    globalThis.fetch = prior;
    if (priorServiceToken === undefined) delete process.env.DAVVEROO_SHOP_SERVICE_TOKEN;
    else process.env.DAVVEROO_SHOP_SERVICE_TOKEN = priorServiceToken;
  }
};
const answer = (value, status = 200) => Response.json(value, { status });

test('long activity code uses the token endpoint directly, normalized email, protected session', async () => {
  await stub((path) => path === '/api/business/token/login' ? answer(identity) : answer(dashboard), async (calls) => {
    const result = await post({ email: '  OWNER@EXAMPLE.TEST ', token: ' ' + code + ' ' });
    assert.equal(result.status, 200);
    assert.deepEqual(calls, [
      { path: '/api/business/token/login', body: { token: code, email } },
      { path: '/api/storefront/seller', body: undefined },
    ]);
    assert.deepEqual(await result.json(), dashboard);
    assert.match(result.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
  });
});
test('echo-only, mismatched and malformed identities never create a seller session', async () => {
  for (const payload of [
    { ...identity, business_email: undefined, email },
    { ...identity, business_email: 'other@example.test', email },
    { ...identity, business_id: 0 },
  ]) await stub(() => answer(payload), async (calls) => {
    const result = await post({ email, token: code });
    assert.equal(result.status, 401);
    assert.equal(result.headers.get('set-cookie'), null);
    assert.equal(calls.length, 1);
  });
});
test('rejected code or rate limit never falls back to password', async () => {
  for (const status of [401, 429, 503]) await stub(() => answer({}, status), async (calls) => {
    const result = await post({ email, token: code });
    assert.equal(result.status, status === 503 ? 502 : status);
    assert.equal(result.headers.get('set-cookie'), null);
    assert.deepEqual(calls.map(c => c.path), ['/api/business/token/login']);
  });
});
test('mixed or invalid request is rejected without upstream calls', async () => {
  await stub(() => { throw Error('unexpected upstream call'); }, async (calls) => {
    for (const body of [
      { email, token: 42 }, { email, token: code, password: 'legacy' }, { email, token: code, businessId: '7' },
    ]) assert.equal((await post(body)).status, 400);
    assert.equal((await post({ email, token: ' ' })).status, 401);
    assert.equal(calls.length, 0);
  });
});
test('old open tab still uses its existing request shape', async () => {
  await stub((path) => path === '/api/business/password/login' ? answer({ token: mockJWT }) : answer(dashboard), async (calls) => {
    assert.equal((await post({ email, password: 'fixture-password-123' })).status, 200);
    assert.deepEqual(calls.map(c => c.path), ['/api/business/password/login', '/api/storefront/seller']);
  });
});
test('seller contact is unavailable for missing fields, demos and ambiguous addresses', () => {
  assert.equal(listingSeller({}), null);
  assert.equal(listingSeller({ isDemo: true, seller: null }), null);
  assert.equal(listingSeller({ seller: { name: 'Store', email: 'a@b.test,c@d.test' } }), null);
  assert.equal(listingSeller({ seller: { name: 'Store', email: '' } }), null);
  assert.deepEqual(listingSeller({ seller: null }), { name: 'Davveroo', email: 'info@davveroo.it' });
  assert.deepEqual(listingSeller({ seller: { name: 'Store', email: 'offerta+1@example.test' } }), { name: 'Store', email: 'offerta+1@example.test' });
});
