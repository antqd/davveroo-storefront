import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import * as site from './site-qa.mjs';

const shortCode = randomBytes(3).toString('hex');
const longCode = 'negozio-' + randomBytes(24).toString('base64url');
const owner = 'titolare@example.org';
const login = (email, password, businessId) => site.post('/api/seller?action=login', { email, password, businessId });
const issue = (business, value) => site.prisma.business_api_tokens.create({
  data: {
    business_id: business.id, label: 'Prova DavverooPay',
    token: createHash('sha256').update(value).digest('hex'),
  },
});
let active;

await site.run({
  'Accesso con codice breve DavverooPay e indirizzo normalizzato': async () => {
    active = await issue(site.first, shortCode);
    const response = await login('  ' + site.businessEmail.toUpperCase() + ' ', shortCode);
    assert.equal(response.status, 200);
    const dashboard = await response.json();
    assert.equal(dashboard.business.id, site.first.id);
    assert.equal(dashboard.token, undefined);
    assert.ok(!JSON.stringify(dashboard).includes(shortCode));
    assert.match(response.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
  },
  'Token valido con email o ID di un’altra attività': async () => {
    for (const [email, id] of [[site.second.contact_email, undefined], [site.businessEmail, String(site.second.id)]]) {
      const response = await login(email, shortCode, id);
      assert.equal(response.status, 401);
      assert.equal(response.headers.get('set-cookie'), null);
    }
  },
  'Token lungo e ID corretto con email condivisa': async () => {
    await issue(site.second, longCode);
    const response = await login(site.second.contact_email, longCode, String(site.second.id));
    assert.equal(response.status, 200);
    assert.equal((await response.json()).business.id, site.second.id);
  },
  'Accesso con email del titolare registrato': async () => {
    const user = await site.prisma.users.create({ data: { name: 'Titolare', email: owner } });
    await site.prisma.businesses.update({ where: { id: site.first.id }, data: { owner_user_id: user.id } });
    const response = await login(owner, shortCode);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).business.id, site.first.id);
  },
  'Accesso dall’area clienti, bozza privata e nuova apertura della pagina': async () => {
    const page = await site.newPage(390);
    await site.open(page, '/account');
    await page.getByRole('link', { name: /Accedi con DavverooPay/ }).click();
    await page.getByLabel('Email dell’attività').fill(site.businessEmail);
    await page.getByLabel('Password o token DavverooPay').fill(shortCode);
    await page.getByRole('button', { name: 'Accedi', exact: true }).click();
    await site.fillListing(page, 'Bozza con accesso DavverooPay');
    await page.locator('[name=active]').uncheck();
    await page.locator('[data-action=save] [type=submit]').click();
    await page.getByText('Bozza salvata.', { exact: true }).waitFor();
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('.seller-list > li').count(), 1);
    assert.equal(await page.locator('.account-email').innerText(), site.first.name);
    const products = (await (await site.get('/api/shop')).json()).products;
    assert.ok(!products.some(p => p.name === 'Bozza con accesso DavverooPay'));
    await page.locator('[data-action=logout] button').click();
    await page.locator('[data-action=login]').waitFor();
    assert.deepEqual(site.clientErrors, []);
    await page.close();
  },
  'Revoca del token e accesso successivo con password': async () => {
    await site.prisma.business_api_tokens.update({ where: { id: active.id }, data: { revoked_at: new Date() } });
    assert.equal((await login(site.businessEmail, shortCode)).status, 401);
    assert.equal((await login(site.businessEmail, site.password)).status, 200);
  },
  'Il limite dei tentativi e gli errori del servizio fermano la richiesta': async () => {
    const local = globalThis.fetch;
    try {
      for (const status of [429, 503]) {
        const requested = [];
        globalThis.fetch = async url => {
          requested.push(new URL(url).pathname);
          return Response.json({ error: 'temporaneo' }, { status });
        };
        const response = await login(site.businessEmail, site.password);
        assert.equal(response.status, status === 429 ? 429 : 502);
        assert.deepEqual(requested, ['/api/business/password/login']);
        assert.equal(response.headers.get('set-cookie'), null);
      }
    } finally { globalThis.fetch = local; }
  },
  'Un indirizzo restituito solo come email di sessione non consente l’accesso': async () => {
    const local = globalThis.fetch;
    try {
      const calls = [];
      globalThis.fetch = async (url, options) => {
        calls.push([new URL(url).pathname, Object.keys(JSON.parse(options.body))]);
        return Response.json({ ok: true, token: 'a.b.c', email: site.businessEmail, business_id: site.first.id });
      };
      const response = await login(site.businessEmail, shortCode);
      assert.equal(response.status, 401);
      assert.equal(response.headers.get('set-cookie'), null);
      assert.deepEqual(calls, [['/api/business/token/login', ['token']]]);
    } finally { globalThis.fetch = local; }
  },
  'Profilo verificato con annunci non disponibili, senza esporre contatti o bozze': async () => {
    const local = globalThis.fetch;
    try {
      globalThis.fetch = (url, opts) => new URL(url).pathname === '/api/storefront/seller'
        ? Response.json({ error: 'Accesso riservato.' }, { status: 401 })
        : local(url, opts);
      const session = await site.loginCookie();
      const result = await site.get('/api/seller', session);
      assert.equal(result.status, 200);
      assert.deepEqual(await result.json(), {
        business: { id: site.first.id, name: site.first.name },
        listingsUnavailable: true,
      });
      assert.equal((await site.post('/api/seller?action=save', site.listing(), session)).status, 401);
      await site.prisma.business_password_credentials.update({
        where: { business_id: site.first.id }, data: { version: { increment: 1 } },
      });
      assert.equal((await site.get('/api/seller', session)).status, 401);
    } finally { globalThis.fetch = local; }
  },
  'Pannello non disponibile e recupero dopo il ripristino degli annunci': async () => {
    const local = globalThis.fetch;
    const page = await site.newPage(390);
    try {
      globalThis.fetch = (url, opts) => new URL(url).pathname === '/api/storefront/seller'
        ? Response.json({ error: 'Servizio non disponibile.' }, { status: 503 })
        : local(url, opts);
      await site.open(page, '/vendi');
      await page.getByLabel('Email dell’attività').fill(site.businessEmail);
      await page.getByLabel('Password o token DavverooPay').fill(site.password);
      await page.locator('[data-action=login] button').click();
      await page.getByText('Accesso effettuato con DavverooPay').waitFor();
      await page.reload({ waitUntil: 'networkidle' });
      assert.equal(await page.locator('.account-email').innerText(), site.first.name);
      assert.equal(await page.locator('[data-action=save]').count(), 0);
      globalThis.fetch = local;
      await page.locator('#retry-seller').click();
      await page.locator('[data-action=save]').waitFor();
      assert.equal(await page.locator('.seller-list > li').count(), 1);
      assert.deepEqual(site.clientErrors, []);
    } finally {
      globalThis.fetch = local;
      await page.close();
    }
  },
});
