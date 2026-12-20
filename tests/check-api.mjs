import * as site from './site-qa.mjs';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
const { get, post, listing, prisma } = site;
let a, b, draft, current, key;
const catalog = async () => (await get('/api/shop')).json();
const save = (data, cookie = a) => post('/api/seller?action=save', data, cookie);
const login = (data) => post('/api/seller?action=login', data);
async function result(response, status = 200) {
  const data = await response.json();
  assert.equal(response.status, status, data.error);
  return data;
}
await site.run({
  'Catalogo storico, URL e disponibilità di base': async () => {
    const data = await catalog();
    assert.deepEqual(Object.keys(data).sort(), ['categories', 'products']);
    assert.equal(data.products.length, 4);
    assert.ok(data.products.every((p) => p.active && !('version' in p)));
    assert.equal(data.products.find((p) => p.id === site.variants.id).variants.length, 3);
  },
  'Checkout e annullamento disattivati senza variazioni di stock': async () => {
    for (const action of ['checkout', 'cancel'])
      assert.equal((await post('/api/shop?action=' + action, {})).status, 410);
    assert.equal((await post('/upstream/api/storefront/checkout', {})).status, 410);
    assert.equal(await prisma.storefrontOrder.count(), 1);
    assert.equal((await prisma.storefrontProduct.findUnique({ where: { id: site.legacy.id } })).stock, 3);
  },
  'Sola lettura di un ordine storico': async () => {
    const data = await result(await get('/api/shop?action=status&session=' + site.oldSession));
    assert.equal(data.tracking, 'TRACCIA123');
    assert.equal(data.status, 'shipped');
    assert.equal((await get('/api/shop?action=status&session=assente')).status, 404);
  },
  'Accesso anonimo, invio non autorizzato e credenziali errate': async () => {
    assert.equal((await get('/api/seller')).status, 401);
    assert.equal((await post('/api/seller?action=save', listing())).status, 401);
    await result(await login({ email: site.businessEmail, password: 'Password-Errata-di-Prova' }), 401);
    await result(await login({ email: site.guestEmail, password: site.password }), 401);
  },
  'Email comune a più attività, selezione tramite ID': async () => {
    await result(await login({ email: site.second.contact_email, password: site.password }), 401);
    await result(
      await login({
        email: site.second.contact_email,
        password: site.password,
        businessId: String(site.first.id),
      }),
      401,
    );
    b = await site.loginCookie(site.second);
    const data = await result(await get('/api/seller', b));
    assert.equal(data.business.name, site.second.name);
    assert.equal(data.products.length, 0);
  },
  'Login con email normalizzata, cookie protetto e dati del proprio negozio': async () => {
    const response = await login({
      email: '  ' + site.businessEmail.toUpperCase() + ' ',
      password: site.password,
    });
    const data = await result(response);
    assert.equal(data.business.name, site.first.name);
    assert.ok(!JSON.stringify(data).includes(site.password));
    assert.equal(data.token, undefined);
    assert.equal(data.products.length, 0);
    const cookie = response.headers.get('set-cookie');
    assert.match(cookie, /^__Host-davveroo-seller=/);
    assert.match(cookie, /Path=\/; Max-Age=\d+; Secure; HttpOnly; SameSite=Strict/);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    a = cookie.split(';')[0];
  },
  'Formato richiesta, provenienza, limite dimensioni e azioni non supportate': async () => {
    for (const [body, headers, status] of [
      ['{', {}, 400],
      [[], {}, 400],
      [{}, { origin: 'https://example.org' }, 403],
      [{}, { 'content-type': 'text/plain' }, 415],
      ['x'.repeat(1000001), {}, 413],
    ]) {
      await result(await post('/api/seller?action=save', body, a, headers), status);
    }
    await result(await get('/api/seller?action=save', a), 405);
    await result(await post('/api/seller?action=list', {}, a), 405);
  },
  'Campi vuoti, prezzi fuori intervallo, categoria inesistente e immagine illeggibile': async () => {
    for (const props of [
      { name: ' ' },
      { name: 'a'.repeat(161) },
      { description: ' ' },
      { description: 'd'.repeat(4001) },
      { price: -1 },
      { price: 10000000 },
      { price: 13.9 },
      { contactEmail: 'abc' },
      { imageData: 'QUJDRA==' },
      { draftId: 'prova' },
      { categoryId: 2000000000 },
    ])
      await result(await save(listing(props)), 400);
    assert.equal(await prisma.storefrontProduct.count({ where: { sellerBusinessId: site.first.id } }), 0);
  },
  'Bozza con foto caricata e dati pubblici separati dal login': async () => {
    const input = listing({
      active: false,
      imageData: site.rawImage,
      sellerBusinessId: site.second.id,
      sku: 'SOVRASCRITTO',
      isDemo: true,
    });
    draft = (await result(await save(input))).product;
    assert.equal(draft.sellerBusinessId, site.first.id);
    assert.equal(draft.seller.email, site.contact);
    assert.equal(draft.isDemo, false);
    assert.notEqual(draft.sku, 'SOVRASCRITTO');
    assert.equal(
      (await catalog()).products.some((p) => p.id === draft.id),
      false,
    );
    key = draft.imageUrl.split('/').pop();
    assert.equal((await get(draft.imageUrl)).status, 404);
    const image = await get('/api/seller?action=image&key=' + key, a);
    assert.equal(image.headers.get('cache-control'), 'private, no-store');
    assert.deepEqual(Buffer.from(await image.arrayBuffer()), site.photo);
  },
  'Isolamento bozze, foto ed editor tra due attività e catalogo amministratore': async () => {
    assert.equal((await result(await get('/api/seller', b))).products.length, 0);
    assert.equal((await get('/api/seller?action=image&key=' + key, b)).status, 404);
    assert.equal((await get('/api/seller?action=image&key=' + key)).status, 401);
    assert.equal((await get('/api/seller?action=image&key=inesistente', b)).status, 404);
    await result(await save(listing({ id: draft.id, version: draft.version }), b), 404);
    await result(await save(listing({ id: site.legacy.id, version: 0 })), 404);
    assert.equal((await get('/admin?dati=catalogo', a)).status, 401);
    assert.equal((await get('/api/account?action=profile', a)).status, 401);
  },
  'Pubblicazione con foto conservata, senza esposizione email di login o versione': async () => {
    current = (await result(await save(listing({ id: draft.id, version: draft.version })))).product;
    assert.equal(current.imageUrl, draft.imageUrl);
    const snapshot = await catalog();
    const publicListing = snapshot.products.find((p) => p.id === draft.id);
    assert.equal(publicListing.seller.email, site.contact);
    assert.equal(publicListing.seller.name, site.first.name);
    assert.ok(!JSON.stringify(snapshot).includes(site.businessEmail));
    for (const key of ['version', 'sellerBusinessId', 'contactEmail']) assert.equal(publicListing[key], undefined);
    assert.equal(publicListing.category, site.category.name);
    assert.equal((await get(draft.imageUrl)).status, 200);
  },
  'Stessa richiesta di creazione ripetuta 5 volte in parallelo': async () => {
    const data = listing({ name: 'Annuncio singolo', imageData: site.rawImage });
    const outputs = await Promise.all(Array.from({ length: 5 }, async () => result(await save(data))));
    assert.equal(new Set(outputs.map((x) => x.product.id)).size, 1);
    assert.equal(await prisma.storefrontProduct.count({ where: { name: data.name } }), 1);
  },
  'Modifica simultanea, una sola versione salvata': async () => {
    const data = listing({ id: current.id, version: current.version });
    const responses = await Promise.all(['Nuovo nome 1', 'Nuovo nome 2'].map((name) => save({ ...data, name })));
    assert.deepEqual(responses.map((r) => r.status).sort(), [200, 409]);
    const success = await result(responses.find((r) => r.ok));
    assert.equal(success.product.version, current.version + 1);
    current = success.product;
  },
  'Numero di versione obsoleto e modifica fallita conservano foto e prezzo': async () => {
    await result(
      await save(listing({ id: current.id, version: draft.version, removeImage: true, price: 0 })),
      409,
    );
    const existing = await prisma.storefrontProduct.findUniqueOrThrow({ where: { id: current.id } });
    assert.equal(existing.imageUrl, current.imageUrl);
    assert.equal(existing.price, current.price);
  },
  'Sostituzione immagine e disponibilità esaurita': async () => {
    const old = current.imageUrl;
    current = (
      await result(
        await save(
          listing({ id: current.id, version: current.version, available: false, imageData: site.rawImage }),
        ),
      )
    ).product;
    assert.notEqual(old, current.imageUrl);
    assert.equal((await get(old)).status, 404);
    assert.equal((await get(current.imageUrl)).status, 200);
    assert.equal(current.stock, 0);
  },
  'Rimozione foto, prezzo zero, categoria Altro e ritiro': async () => {
    const old = current.imageUrl;
    current = (
      await result(
        await save(
          listing({
            id: current.id,
            version: current.version,
            price: 0,
            removeImage: true,
            categoryId: null,
            active: false,
          }),
        ),
      )
    ).product;
    assert.equal(current.imageUrl, '');
    assert.equal(current.price, 0);
    assert.equal(current.category, 'Altro');
    assert.equal(current.active, false);
    assert.equal((await get(old)).status, 404);
    assert.ok(!(await catalog()).products.some((p) => p.id === current.id));
  },
  'Stesso identificativo di bozza tra attività distinte': async () => {
    const body = listing({ name: 'Prodotto comune', draftId: randomUUID() });
    const savedA = (await result(await save(body))).product;
    const savedB = (await result(await save(body, b))).product;
    assert.notEqual(savedA.id, savedB.id);
    assert.notEqual(savedA.seller.name, savedB.seller.name);
  },
  'Sessione invalidata dal cambio password DavverooPay': async () => {
    await prisma.business_password_credentials.update({
      where: { business_id: site.first.id },
      data: { version: { increment: 1 } },
    });
    const response = await get('/api/seller', a);
    assert.equal(response.status, 401);
    assert.match(response.headers.get('set-cookie'), /Max-Age=0/);
    await result(await save(listing()), 401);
    assert.equal((await get('/api/seller', b)).status, 200);
  },
  'Uscita e cancellazione del cookie': async () => {
    const response = await post('/api/seller?action=logout', {}, b);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('set-cookie'), /__Host-davveroo-seller=;.*Max-Age=0/);
  },
});
