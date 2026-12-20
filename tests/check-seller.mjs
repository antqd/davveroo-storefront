import * as site from './site-qa.mjs';
import assert from 'node:assert/strict';
let page, current, photo;
const form = () => page.locator('form[data-action="save"]');
const field = (name) => form().locator('[name="' + name + '"]');
const save = async () => {
  const ready = page.waitForResponse((resp) => resp.url().endsWith('/api/seller?action=save'));
  await form().locator('[type=submit]').click();
  const response = await ready;
  const result = await response.json();
  assert.equal(response.status(), 200, result.error);
  await page.waitForFunction(() => document.querySelector('[name="name"]')?.value === '');
  current = result.product;
};
const edit = async () => {
  await page.locator('[data-edit="' + current.id + '"]').click();
  assert.equal(await field('name').inputValue(), current.name);
};
const attach = async (file) => field('image').setInputFiles(file);
const live = async (id) => (await (await site.get('/api/shop')).json()).products.find((p) => p.id === id);
const newPage = async (width) => {
  page = await site.newPage(width);
  await site.open(page, '/vendi');
  await site.signInSeller(page);
};
await site.run({
  'Accesso da smartphone con errore corretto e sessione persistente': async () => {
    page = await site.newPage(390);
    await site.open(page, '/vendi');
    const login = page.locator('[data-action="login"]');
    await login.locator('[name=email]').fill(site.first.contact_email);
    await login.locator('[name=password]').fill('Pass-errata-di-prova');
    await login.locator('button').click();
    await page.locator('.account-feedback.is-error').waitFor();
    assert.ok((await page.locator('.account-feedback').innerText()).includes('Verifica email'));
    await site.signInSeller(page);
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('.account-email').innerText(), site.first.name);
    assert.ok(!(await page.evaluate(() => document.cookie)).includes('davveroo-seller'));
    assert.equal(
      await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)].length),
      0,
    );
  },
  'Convalida dei campi obbligatori, prezzo e contatto': async () => {
    await form().locator('[type=submit]').click();
    assert.equal(await form().evaluate((f) => f.checkValidity()), false);
    await site.fillListing(page, 'Monitor di prova');
    for (const price of ['-1', '1.999', '100000']) {
      await field('price').fill(price);
      assert.equal(await form().evaluate((f) => f.checkValidity()), false);
    }
    await field('price').fill('215.50');
    await field('contactEmail').fill('nessuna');
    assert.equal(await form().evaluate((f) => f.checkValidity()), false);
    await field('contactEmail').fill(site.contact);
    assert.equal(await form().evaluate((f) => f.checkValidity()), true);
  },
  'Foto errata, dati conservati e nuovo invio': async () => {
    for (const input of [
      { name: 'documento.txt', mimeType: 'text/plain', buffer: Buffer.from('abc') },
      { name: 'immagine.png', mimeType: 'image/png', buffer: Buffer.from('test illeggibile') },
    ]) {
      await attach(input);
      await form().locator('[type=submit]').click();
      await form().locator('.is-error').waitFor();
      assert.equal(await field('name').inputValue(), 'Monitor di prova');
      assert.ok(await form().locator('[type=submit]').isEnabled());
      assert.equal(await site.prisma.storefrontProduct.count({ where: { sellerBusinessId: site.first.id } }), 0);
    }
  },
  'Salvataggio bozza con PNG e conversione WebP': async () => {
    await attach(site.photoFile);
    await field('active').uncheck();
    await save();
    assert.equal(current.active, false);
    assert.equal(await live(current.id), undefined);
    assert.equal(current.price, 21550);
    assert.match(current.imageUrl, /^\/api\/storefront\/images\//);
    photo = current.imageUrl;
    await edit();
    await page.waitForFunction(() => document.querySelector('.listing-preview').naturalWidth === 16);
    const type = await page.evaluate(async () =>
      (await fetch(document.querySelector('.listing-preview').src)).headers.get('content-type'),
    );
    assert.equal(type, 'image/webp');
    assert.ok(
      await field('name').evaluate(
        (el) => el.getBoundingClientRect().top >= document.querySelector('header').getBoundingClientRect().bottom,
      ),
    );
  },
  'Pubblicazione da bozza con foto e testo corretti': async () => {
    await field('active').check();
    await field('description').fill('Consegna solo in zona.');
    await save();
    assert.equal(current.imageUrl, photo);
    assert.equal((await live(current.id)).description, 'Consegna solo in zona.');
    await page.locator('.seller-list a').click();
    await page
      .locator('main h1')
      .getByText('Monitor di prova', { exact: true })
      .or(page.getByRole('heading', { name: 'Monitor di prova', exact: true }))
      .waitFor();
    assert.equal(await page.locator('.product-actions a').count(), 2);
    await page.locator('footer a[href="#/vendi"]').click();
    await page.locator('[data-edit]').first().waitFor();
  },
  'Sostituzione e rimozione foto in successione': async () => {
    await edit();
    await attach(site.photoFile);
    await field('removeImage').check();
    await save();
    assert.equal(current.imageUrl, '');
    assert.equal((await site.get(photo)).status, 404);
  },
  'Nuova foto dopo richiesta di rimozione': async () => {
    await edit();
    await attach(site.photoFile);
    await save();
    photo = current.imageUrl;
    await edit();
    await field('removeImage').check();
    await attach(site.photoFile);
    assert.equal(await field('removeImage').isChecked(), false);
    await save();
    assert.ok(current.imageUrl && current.imageUrl !== photo);
  },
  'Disponibilità e ritiro con resa immediata in catalogo': async () => {
    await edit();
    await field('available').uncheck();
    await save();
    assert.equal((await live(current.id)).stock, 0);
    await page.locator('.seller-list a').click();
    await page.getByText('Non disponibile', { exact: true }).waitFor();
    assert.equal(await page.locator('.product-actions a').count(), 0);
    await page.locator('footer a[href="#/vendi"]').click();
    await edit();
    await field('active').uncheck();
    await save();
    assert.equal(await live(current.id), undefined);
    await page.locator('.order-back').click();
    await page.locator('#catalog-results').waitFor();
    assert.equal(await page.getByText(current.name, { exact: true }).count(), 0);
  },
  'Stesso annuncio inviato due volte dalla schermata': async () => {
    await page.locator('footer a[href="#/vendi"]').click();
    await site.fillListing(page, 'Tastiera una sola volta');
    await form().evaluate((el) => {
      el.requestSubmit();
      el.requestSubmit();
    });
    await page.getByText('Annuncio pubblicato.', { exact: true }).waitFor();
    assert.equal(await site.prisma.storefrontProduct.count({ where: { name: 'Tastiera una sola volta' } }), 1);
    await page.setViewportSize({ width: 1366, height: 850 });
  },
  'Due schede, modifica obsoleta respinta con conferma al venditore': async () => {
    const oldTab = await page.context().newPage();
    oldTab.setDefaultTimeout(4500);
    await site.open(oldTab, '/vendi');
    await oldTab.locator('[data-edit="' + current.id + '"]').click();
    await edit();
    await field('name').fill('Versione corrente');
    await save();
    await oldTab.locator('[name=name]').fill('Vecchia versione');
    await oldTab.locator('[data-action="save"] [type=submit]').click();
    await oldTab.getByText(/Ricarica la pagina/).waitFor();
    assert.equal(
      (await site.prisma.storefrontProduct.findUnique({ where: { id: current.id } })).name,
      'Versione corrente',
    );
    await oldTab.close();
  },
  'Aggiornamento dopo risposta persa durante la pubblicazione': async () => {
    await site.fillListing(page, 'Pubblicazione con risposta persa');
    await page.route(
      '**/api/seller?action=save',
      async (route) => {
        const response = await route.fetch();
        assert.equal(response.status(), 200);
        await route.abort('failed');
      },
      { times: 1 },
    );
    await form().locator('[type=submit]').click();
    await form().locator('.is-error').waitFor();
    await save();
    assert.equal(
      await site.prisma.storefrontProduct.count({ where: { name: 'Pubblicazione con risposta persa' } }),
      1,
    );
  },
  'Tentativo di pubblicazione a sessione scaduta': async () => {
    await site.fillListing(page, 'Scaduto');
    await site.prisma.business_password_credentials.update({
      where: { business_id: site.first.id },
      data: { version: { increment: 1 } },
    });
    await form().locator('[type=submit]').click();
    await page.locator('[data-action="login"]').waitFor();
    assert.match(await page.locator('[data-seller-feedback]').innerText(), /Sessione scaduta/);
    assert.equal(await site.prisma.storefrontProduct.count({ where: { name: 'Scaduto' } }), 0);
    await site.signInSeller(page);
  },
  'Uscita da una scheda e accesso con altro negozio': async () => {
    const separate = await page.context().newPage();
    separate.setDefaultTimeout(4500);
    await site.open(separate, '/vendi');
    await site.fillListing(page, 'Negozio sbagliato');
    await separate.locator('form[data-action=logout] button').click();
    await separate.locator('form[data-action=login]').waitFor();
    await site.signInSeller(separate, site.second, true);
    await separate.close();
    if ((await form().count()) && (await field('name').inputValue()) === 'Negozio sbagliato') {
      await form().locator('[type=submit]').click();
      await page.waitForFunction(
        () => !document.querySelector('[name=name]')?.value || document.querySelector('.is-error'),
      );
    }
    assert.equal(await site.prisma.storefrontProduct.count({ where: { name: 'Negozio sbagliato' } }), 0);
    await page.getByText(/attività collegata è cambiata/).waitFor();
  },
  'Logout reale e ricarica con utente anonimo': async () => {
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('.account-email').innerText(), site.second.name);
    await page.locator('form[data-action=logout] button').click();
    await page.locator('form[data-action=login]').waitFor();
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('form[data-action=login]').count(), 1);
    assert.equal((await page.context().cookies()).filter((v) => v.name.includes('seller')).length, 0);
  },
  'Recupero da errore temporaneo del pannello': async () => {
    await page.route(
      '**/api/seller?action=list',
      (route) => route.fulfill({ status: 503, json: { error: 'Risposta temporanea' } }),
      { times: 1 },
    );
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('#retry-seller').click();
    await page.locator('form[data-action=login]').waitFor();
  },
  'Nessuna eccezione nel browser del venditore': async () => assert.deepEqual(site.clientErrors, []),
});
