import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createHash, randomBytes, randomUUID, scryptSync } from 'node:crypto';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const workspace = fileURLToPath(new URL('../', import.meta.url));
const root = process.cwd();
assert.match(root, /^\/tmp\/davveroo-qa-[a-zA-Z0-9]+$/);
const socket = path.join(root, 'mysql.sock');
const database = process.env.TEST_DATABASE;
assert.match(database, /^qa_[a-z]+$/);
assert.equal(process.env.DATABASE_URL, 'mysql://root@localhost/' + database + '?socket=' + socket);
const require = createRequire(path.join(root, 'package.json'));
const { chromium } = createRequire(import.meta.url)('playwright');
const express = require('express');
const bcrypt = require('bcryptjs');
export const prisma = require('./src/lib/prisma');
export const emails = [];
require('./src/lib/mailer').sendMail = async (message) => {
  emails.push(message);
};
const service = require('./src/modules/storefront/service');
const { requireBusinessAuth } = require('./src/lib/auth');
const storefront = require('./src/modules/storefront').router;
const passwordRoutes = require('./src/routes/businessPasswordRoutes');
const tokenRoutes = require('./src/routes/businessTokenRoutes');
export const adminPassword = randomUUID();
const salt = randomBytes(32);
process.env.DAVVEROO_ADMIN_PASSWORD_HASH =
  salt.toString('hex') +
  ':' +
  scryptSync(adminPassword, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }).toString('hex');
process.env.DAVVEROO_ADMIN_SESSION_KEY = randomBytes(32).toString('hex');
export const password = 'Fixture-only-Password-34972';
const activityCodes = new Map();
export const activityCode = (activity = first) => activityCodes.get(activity.id);
export const guestEmail = 'cliente-fixture@example.org';
export const businessEmail = 'attivita-rossi@example.org';
export const contact = 'offerte+rossi@example.org';
export const oldSession = 'cs_test_STORICO00000000001';
export const nativeFetch = globalThis.fetch;
export const photo = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAFklEQVR4nGMQcTtBEmIY1TCqYfhqAAB5BSIQQPhwHwAAAABJRU5ErkJggg==',
  'base64',
);
export const photoFile = { name: 'listing.png', mimeType: 'image/png', buffer: photo };
export const rawImage = photo.toString('base64');
export let url, first, second, sibling, legacy, variants, demo, category, subcategory, buyer, unavailable;
export let browser;
export const clientErrors = [];
let server;
export async function setup() {
  const identity = await prisma.$queryRawUnsafe('SELECT DATABASE() AS db, @@socket AS path');
  assert.equal(identity[0].db, database);
  assert.equal(identity[0].path, socket);
  const business = async (name, email) => {
    const store = await prisma.businesses.create({ data: { name, contact_email: email } });
    await prisma.business_password_credentials.create({
      data: { business_id: store.id, password_email: email, password_hash: await bcrypt.hash(password, 4) },
    });
    const code = 'fixture-' + randomBytes(24).toString('base64url');
    activityCodes.set(store.id, code);
    await prisma.business_api_tokens.create({
      data: { business_id: store.id, label: 'Storefront fixture', token: createHash('sha256').update(code).digest('hex') },
    });
    return store;
  };
  first = await business('Attività Rossi & Figli', businessEmail);
  second = await business('Attività Bianchi', 'bianchi@example.org');
  sibling = await business('Altro negozio Bianchi', 'bianchi@example.org');
  category = await prisma.storefrontCategory.create({ data: { name: 'Informatica', slug: 'informatica' } });
  subcategory = await prisma.storefrontCategory.create({
    data: { name: 'Computer', slug: 'pc', parentId: category.id },
  });
  const product = {
    stock: 3,
    price: 23990,
    description: 'Prodotto storico',
    active: true,
    category: 'Catalogo originale',
    brand: 'Centro',
  };
  legacy = await service.saveProduct({ ...product, name: 'Monitor 24 pollici', sku: 'STORICO' });
  variants = await service.saveProduct({
    ...product,
    name: 'PC portatile',
    sku: 'PC1',
    categoryId: subcategory.id,
    usesVariants: true,
    variants: [
      {
        sku: 'PC-BLU',
        price: 30000,
        stock: 1,
        options: [
          { label: 'Colore', value: 'Blu' },
          { label: 'RAM', value: '16 GB' },
        ],
      },
      {
        sku: 'PC-ARGENTO',
        price: 59590,
        stock: 3,
        options: [
          { label: 'Colore', value: 'Argento' },
          { label: 'RAM', value: '32 GB' },
        ],
      },
      {
        sku: 'PC-NERO',
        price: 13000,
        stock: 0,
        options: [
          { label: 'Colore', value: 'Nero' },
          { label: 'RAM', value: '8 GB' },
        ],
      },
      {
        sku: 'PC-ROSSO',
        price: 11000,
        stock: 3,
        active: false,
        options: [
          { label: 'Colore', value: 'Rosso' },
          { label: 'RAM', value: '8 GB' },
        ],
      },
    ],
  });
  unavailable = await service.saveProduct({ ...product, name: 'Telefono esaurito', sku: 'ZERO', stock: 0 });
  demo = await service.saveProduct({ ...product, name: 'Telefono dimostrativo', sku: 'DEMO' }, { demo: true });
  await service.saveProduct({ ...product, name: 'Inedito in bozza', sku: 'BOZZA', active: false });
  const oldSalt = randomBytes(32);
  buyer = await prisma.storefrontAccount.create({
    data: {
      name: 'Cliente Demo',
      email: guestEmail,
      passwordHash:
        oldSalt.toString('hex') +
        ':' +
        scryptSync(password, oldSalt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }).toString('hex'),
    },
  });
  await prisma.storefrontOrder.create({
    data: {
      id: randomUUID(),
      accountId: buyer.id,
      sessionId: oldSession,
      status: 'shipped',
      amount: 25000,
      shippingPrice: 1010,
      items: [{ name: 'Ordine di prova', price: 23990, quantity: 1 }],
      countries: ['IT'],
      tracking: 'TRACCIA123',
    },
  });
  const app = express();
  app.use('/upstream', express.json({ limit: '1mb' }));
  app.use('/upstream/api', passwordRoutes);
  app.use('/upstream/api', tokenRoutes);
  app.get('/upstream/api/portal/me', requireBusinessAuth, async (req, res) => {
    const business = await prisma.businesses.findUnique({ where: { id: req.businessId } });
    if (!business) return res.sendStatus(404);
    res.json({ ok: true, business, email: business.contact_email });
  });
  app.use('/upstream' + storefront.mount, storefront.router);
  app.use('/api/storefront/images', (req, res) => res.redirect('/upstream/api/storefront/images' + req.url));
  for (const handler of ['shop', 'account', 'seller', 'admin']) {
    const { default: api } = await import(workspace + 'api/' + handler + '.mjs');
    app.all(handler === 'admin' ? ['/admin', '/api/admin'] : '/api/' + handler, async (req, res, next) => {
      try {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = req.method === 'POST' ? Buffer.concat(chunks) : undefined;
        const response = await api.fetch(
          new Request(url + req.originalUrl, { method: req.method, headers: req.headers, body }),
        );
        res.status(response.status).set(Object.fromEntries(response.headers));
        res.send(Buffer.from(await response.arrayBuffer()));
      } catch (error) {
        next(error);
      }
    });
  }
  app.use(['/tests', '/backend'], (req, res) => res.sendStatus(404));
  app.use(express.static(workspace, { dotfiles: 'ignore' }));
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  url = 'http://127.0.0.1:' + server.address().port;
  process.env.STOREFRONT_ORIGIN = url;
  globalThis.fetch = (address, options) => {
    assert.match(String(address), /^https:\/\/api\.davveroo\.it\/api\//);
    return nativeFetch(url + '/upstream' + new URL(address).pathname + new URL(address).search, options);
  };
}
export async function newPage(width = 1280) {
  browser ??= await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
  const context = await browser.newContext({ viewport: { width, height: 860 }, locale: 'it-IT' });
  const page = await context.newPage();
  await page.context().route('**/*', (route) => {
    const destination = new URL(route.request().url());
    if (destination.origin === url) return route.continue();
    return route.abort();
  });
  page.on('pageerror', (error) => {
    console.log('Browser error', error.message);
    clientErrors.push(error.message);
  });
  page.setDefaultTimeout(4500);
  return page;
}
export async function open(page, path = '/') {
  await page.goto(url + '/#' + path);
  await page.waitForLoadState('networkidle');
}
export async function signInSeller(page, activity = first) {
  const form = page.locator('form[data-action="login"]');
  await form.locator('[name="email"]').fill(activity.contact_email);
  await form.locator('[name="token"]').fill(activityCode(activity));
  await form.locator('button').click();
  await page.locator('form[data-action="save"]').waitFor();
}
export async function fillListing(page, name = 'Monitor 27 pollici') {
  const form = page.locator('form[data-action="save"]');
  await form.locator('[name="name"]').fill(name);
  await form.locator('[name="description"]').fill('Buone condizioni. Cavo incluso.');
  await form.locator('[name="price"]').fill('215.50');
  await form.locator('[name="contactEmail"]').fill(contact);
  await form.locator('[name="categoryId"]').selectOption(String(category.id));
}
export function listing(props = {}) {
  return {
    draftId: randomUUID(),
    price: 7990,
    categoryId: category.id,
    active: true,
    available: true,
    name: 'Oggetto di prova',
    description: 'Annuncio di prova',
    contactEmail: contact,
    ...props,
  };
}
export function get(path, cookie = '') {
  return nativeFetch(url + path, { headers: { cookie } });
}
export function post(path, data, cookie = '', headers = {}) {
  return nativeFetch(url + path, {
    method: 'POST',
    headers: { origin: url, 'content-type': 'application/json', cookie, ...headers },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  });
}
export async function loginCookie(activity = first) {
  const login = await post('/api/seller?action=login', {
    email: activity.contact_email,
    password,
    businessId: String(activity.id),
  });
  assert.equal(login.status, 200);
  return login.headers.get('set-cookie').split(';')[0];
}
export async function cleanup() {
  await browser?.close();
  server?.closeAllConnections();
  server?.close();
  await prisma.$disconnect();
  globalThis.fetch = nativeFetch;
}
export async function run(tests) {
  let total = 0;
  let passed = 0;
  try {
    await setup();
    for (const [name, test] of Object.entries(tests)) {
      total++;
      try {
        await test();
        console.log('PASS', name);
        passed++;
      } catch (error) {
        console.log(
          'FAIL',
          name,
          error.message.slice(0, 600),
          error.stack.split('\n').find((line) => line.includes('.mjs:')),
        );
        process.exitCode = 1;
      }
    }
    console.log('Checked', total, 'Passed', passed, 'Failed', total - passed);
  } finally {
    await cleanup();
  }
}
