import * as site from './site-qa.mjs';
import assert from 'node:assert/strict';
const { get, post, listing, prisma } = site;
const form = (p) => p.locator('form[data-action=save]');
const submit = (p) => form(p).locator('[type=submit]').click();
const field = (p, name) => form(p).locator('[name="' + name + '"]');
async function openForm(name) {
  const p = await site.newPage(390);
  await site.open(p, '/vendi');
  await site.signInSeller(p);
  await site.fillListing(p, name);
  return p;
}
async function setImage(p, mime, w, h) {
  return await field(p, 'image').evaluate(
    async (input, { mime, w, h }) => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'orange';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'navy';
      ctx.fillRect(w * 0.25, h * 0.25, w * 0.5, h * 0.5);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.9));
      const data = new DataTransfer();
      data.items.add(new File([blob], 'foto.' + mime.split('/')[1], { type: mime }));
      input.files = data.files;
      input.dispatchEvent(new Event('change'));
      return [blob.type, blob.size];
    },
    { mime, w, h },
  );
}
async function create(p) {
  const result = p.waitForResponse((r) => r.url().endsWith('/api/seller?action=save'));
  await submit(p);
  const response = await result;
  const data = await response.json();
  assert.equal(response.status(), 200, data.error);
  await p.waitForFunction(() => document.querySelector('[name=name]')?.value === '');
  return data.product;
}
const pause = () => {
  let resume;
  const wait = new Promise((resolve) => (resume = resolve));
  return { wait, resume };
};
await site.run({
  'Assenza di annunci in home e risultati': async () => {
    const page = await site.newPage(360);
    await page.route('**/api/shop', (route) => route.fulfill({ json: { products: [], categories: [] } }));
    await site.open(page);
    await page.getByText('Al momento non ci sono annunci.', { exact: true }).waitFor();
    await page.getByText('Esplora gli annunci', { exact: false }).first().click();
    await page.getByText('Nessun annuncio trovato', { exact: true }).waitFor();
    assert.equal(await page.locator('.card').count(), 0);
    await page.close();
  },
  'Risposte del catalogo in ordine inverso dopo una pubblicazione': async () => {
    const page = await site.newPage(375);
    const gate = pause(),
      sent = pause();
    await page.route(
      '**/api/shop',
      async (route) => {
        const response = await route.fetch();
        sent.resume();
        await gate.wait;
        await route.fulfill({ response });
      },
      { times: 1 },
    );
    await page.goto(site.url + '/#/vendi', { waitUntil: 'domcontentloaded' });
    await sent.wait;
    await site.signInSeller(page);
    await site.fillListing(page, 'Il catalogo più recente');
    const newer = page.waitForResponse((r) => r.url().endsWith('/api/shop'));
    await create(page);
    await newer;
    const first = page.waitForResponse((r) => r.url().endsWith('/api/shop'));
    gate.resume();
    await first;
    await page.waitForLoadState('networkidle');
    await page.locator('.order-back').click();
    await page.locator('#catalog-results').waitFor();
    assert.equal(await page.getByText('Il catalogo più recente', { exact: true }).count(), 1);
    await page.close();
  },
  'Caricamento JPEG orizzontale 3840 × 2160 e WebP verticale 1440 × 2560': async () => {
    const page = await openForm('Fotocamera');
    for (const [mime, w, h, maxW, maxH] of [
      ['image/jpeg', 3840, 2160, 1600, 900],
      ['image/webp', 1440, 2560, 900, 1600],
    ]) {
      await field(page, 'name').fill('Prodotto ' + mime);
      const [type, size] = await setImage(page, mime, w, h);
      assert.equal(type, mime);
      assert.ok(size > 20);
      const created = await create(page);
      const photo = await get(created.imageUrl);
      assert.equal(photo.headers.get('content-type'), 'image/webp');
      assert.ok((await photo.arrayBuffer()).byteLength <= 650 * 1024);
      await page.locator('[data-edit="' + created.id + '"]').click();
      await page.waitForFunction(() => document.querySelector('.listing-preview').naturalWidth > 0);
      assert.deepEqual(
        await page.locator('.listing-preview').evaluate((el) => [el.naturalWidth, el.naturalHeight]),
        [maxW, maxH],
      );
      await page.locator('#cancel-listing-edit').click();
      await site.fillListing(page, 'Altra immagine');
    }
    await page.close();
  },
  'Limite di 20 MB sul file selezionato, modulo invariato': async () => {
    const page = await openForm('Immagine grande');
    await field(page, 'image').evaluate((input) => {
      const data = new DataTransfer();
      data.items.add(new File([new Uint8Array(20 * 1024 * 1024 + 1)], 'max+1.jpg', { type: 'image/jpeg' }));
      input.files = data.files;
      input.dispatchEvent(new Event('change'));
    });
    let sent = 0;
    page.on('request', (req) => {
      if (req.url().endsWith('action=save')) sent++;
    });
    await submit(page);
    await form(page)
      .getByText(/massimo 20 MB/)
      .waitFor();
    assert.equal(await field(page, 'name').inputValue(), 'Immagine grande');
    assert.equal(sent, 0);
    await page.close();
  },
  'Conferma dopo risposta persa e successivo ritocco del prezzo': async () => {
    const page = await openForm('Risposta persa con nuovo prezzo');
    await page.route(
      '**/api/seller?action=save',
      async (route) => {
        const response = await route.fetch();
        assert.equal(response.status(), 200);
        await route.abort('failed');
      },
      { times: 1 },
    );
    await submit(page);
    await form(page).locator('.is-error').waitFor();
    await field(page, 'price').fill('118.70');
    await submit(page);
    await page.waitForFunction(
      () =>
        !document.querySelector('[name=name]')?.value ||
        document.querySelector('form[data-action=save] .is-error'),
    );
    const matches = await prisma.storefrontProduct.findMany({
      where: { name: 'Risposta persa con nuovo prezzo' },
    });
    assert.equal(matches.length, 1);
    if (matches[0].price !== 11870) {
      assert.equal(await field(page, 'price').inputValue(), '118.70', 'La correzione è scomparsa alla conferma');
      assert.ok(await form(page).locator('.is-error').isVisible());
      assert.match(await form(page).locator('.is-error').innerText(), /già salvato|già pubblicato|già registrato/);
      assert.equal(await form(page).locator('[type=submit]').innerText(), 'Salva annuncio');
      const saved = await create(page);
      assert.equal(saved.price, 11870);
      assert.equal(saved.id, matches[0].id);
      const published = (await (await get('/api/shop')).json()).products.filter(
        (item) => item.name === 'Risposta persa con nuovo prezzo',
      );
      assert.equal(published.length, 1);
      assert.equal(published[0].price, 11870);
    }
    await page.close();
  },
  'Campi del prodotto protetti mentre il salvataggio è in corso': async () => {
    const page = await openForm('Annuncio rallentato');
    const gate = pause(),
      sent = pause();
    await page.route(
      '**/api/seller?action=save',
      async (route) => {
        sent.resume();
        await gate.wait;
        await route.continue();
      },
      { times: 1 },
    );
    await submit(page);
    await sent.wait;
    const editable = await field(page, 'price').isEditable();
    const available = await field(page, 'available').isEnabled();
    gate.resume();
    await page.getByText('Annuncio pubblicato.', { exact: true }).waitFor();
    assert.equal(editable, false);
    assert.equal(available, false);
    assert.ok(await field(page, 'price').isEditable());
    assert.ok(await field(page, 'available').isEnabled());
    await page.close();
  },
  'Risposta del controllo sessione ritardata in fase di registrazione': async () => {
    const page = await site.newPage(375),
      gate = pause();
    await page.route(
      '**/api/account?action=session',
      async (route) => {
        const response = await route.fetch();
        await gate.wait;
        await route.fulfill({ response });
      },
      { times: 1 },
    );
    await page.goto(site.url + '/#/account/registrazione', { waitUntil: 'domcontentloaded' });
    await page.locator('[name=email]').fill('cliente@esempio.org');
    gate.resume();
    await page.waitForLoadState('networkidle');
    assert.equal(await page.locator('[name=email]').inputValue(), 'cliente@esempio.org');
    await page.close();
  },
  'Foto cambiata dopo una risposta persa, senza duplicati': async () => {
    const page = await openForm('Cambio foto dopo risposta persa');
    await setImage(page, 'image/jpeg', 512, 256);
    await page.route(
      '**/api/seller?action=save',
      async (route) => {
        const response = await route.fetch();
        assert.equal(response.status(), 200);
        await route.abort('failed');
      },
      { times: 1 },
    );
    await submit(page);
    await form(page).locator('.is-error').waitFor();
    const record = await prisma.storefrontProduct.findFirstOrThrow({
      where: { name: 'Cambio foto dopo risposta persa' },
    });
    await setImage(page, 'image/webp', 300, 400);
    await submit(page);
    await form(page)
      .getByText(/già salvato/)
      .waitFor();
    assert.equal(await field(page, 'image').evaluate((el) => el.files.length), 1);
    assert.equal(await field(page, 'removeImage').isChecked(), false);
    const saved = await create(page);
    assert.equal(saved.id, record.id);
    assert.notEqual(saved.imageUrl, record.imageUrl);
    assert.equal((await get(record.imageUrl)).status, 404);
    assert.equal(await prisma.storefrontProduct.count({ where: { name: record.name } }), 1);
    await page.locator('[data-edit="' + record.id + '"]').click();
    await page.waitForFunction(() => document.querySelector('.listing-preview').naturalWidth === 300);
    assert.equal(await page.locator('.listing-preview').evaluate((el) => el.naturalHeight), 400);
    await page.close();
  },
  'Foto rimossa dalla bozza dopo interruzione e successiva pubblicazione': async () => {
    const page = await openForm('Rimozione foto dopo interruzione');
    await setImage(page, 'image/jpeg', 200, 200);
    await field(page, 'active').uncheck();
    await page.route(
      '**/api/seller?action=save',
      async (route) => {
        const response = await route.fetch();
        assert.equal(response.status(), 200);
        await route.abort('failed');
      },
      { times: 1 },
    );
    await submit(page);
    await form(page).locator('.is-error').waitFor();
    const record = await prisma.storefrontProduct.findFirstOrThrow({
      where: { name: 'Rimozione foto dopo interruzione' },
    });
    assert.equal(record.active, false);
    assert.ok(record.imageUrl);
    await field(page, 'image').setInputFiles([]);
    await field(page, 'active').check();
    await submit(page);
    await form(page)
      .getByText(/già salvato/)
      .waitFor();
    assert.equal(await field(page, 'removeImage').isChecked(), true);
    assert.equal(await field(page, 'active').isChecked(), true);
    const saved = await create(page);
    assert.equal(saved.id, record.id);
    assert.equal(saved.imageUrl, '');
    const result = (await (await get('/api/shop')).json()).products.filter((p) => p.name === record.name);
    assert.equal(result.length, 1);
    assert.equal(result[0].imageUrl, '');
    await page.close();
  },
  'Ripetizione della creazione dopo una modifica da un altro dispositivo': async () => {
    const auth = await site.loginCookie();
    const body = listing({ name: 'Annuncio ritrasmesso dal telefono' });
    const save = async (input) => post('/api/seller?action=save', input, auth);
    const data = (await (await save(body)).json()).product;
    const updated = await save({ ...body, id: data.id, version: data.version, price: 2000 });
    assert.equal(updated.status, 200);
    const stale = await save(body);
    assert.equal(stale.status, 409);
    const current = await prisma.storefrontProduct.findUniqueOrThrow({ where: { id: data.id } });
    assert.equal(current.price, 2000);
    assert.equal(current.version, 1);
  },
  'Assenza di errori JavaScript durante i ritardi': async () => assert.deepEqual(site.clientErrors, []),
});
