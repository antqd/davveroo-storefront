import * as site from './site-qa.mjs';
import assert from 'node:assert/strict';
async function skip(p) {
  const before = p.url();
  await p.locator('.skip').focus();
  await p.keyboard.press('Enter');
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  assert.equal(p.url(), before);
  assert.equal(await p.evaluate(() => document.activeElement?.id), 'main');
}
await site.run({
  'Primo tasto Tab e passaggio al contenuto nella scheda annuncio': async () => {
    const page = await site.newPage(1280);
    await site.open(page, '/product/' + site.legacy.id);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.skip:focus').count(), 1);
    await skip(page);
    assert.equal(await page.locator('main h1').innerText(), site.legacy.name);
    await page.close();
  },
  'Salta al contenuto conserva il modulo del venditore su smartphone': async () => {
    const page = await site.newPage(360);
    await site.open(page, '/vendi');
    await site.signInSeller(page);
    await site.fillListing(page, 'Test input conservato');
    await skip(page);
    assert.equal(await page.locator('[name=name]').inputValue(), 'Test input conservato');
    await page.close();
  },
  'Accesso DavverooPay e pubblicazione solo con tasti Tab, Invio e spazio': async () => {
    const page = await site.newPage(390);
    await site.open(page, '/vendi');
    const key = (k) => page.keyboard.press(k);
    await page.locator('[name=email]').focus();
    await page.keyboard.type(site.businessEmail);
    await key('Tab');
    await page.keyboard.type(site.activityCode());
    await key('Enter');
    const form = page.locator('form[data-action=save]');
    await form.waitFor();
    await form.locator('[name=name]').focus();
    await page.keyboard.type('Annuncio da tastiera');
    await key('Tab');
    await page.keyboard.type('Informazioni complete');
    await key('Tab');
    await key('ArrowDown');
    await key('Tab');
    await page.keyboard.type('125');
    await key('Tab');
    await page.keyboard.type(site.contact);
    await key('Tab');
    await key('Tab');
    await key('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.name), 'active');
    await key('Space');
    await key('Tab');
    await key('Enter');
    await page.getByText('Bozza salvata.', { exact: true }).waitFor();
    assert.equal(
      (await site.prisma.storefrontProduct.findFirstOrThrow({ where: { name: 'Annuncio da tastiera' } })).active,
      false,
    );
    await page.locator('[data-edit]').first().focus();
    await key('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.name), 'name');
    await form.locator('[name=active]').focus();
    await key('Space');
    await key('Tab');
    await key('Enter');
    await page.getByText('Annuncio pubblicato.', { exact: true }).waitFor();
    const publicListing = (await (await site.get('/api/shop')).json()).products.find(
      (p) => p.name === 'Annuncio da tastiera',
    );
    assert.equal(publicListing.price, 12500);
    await page.close();
  },
  'Menu mobile richiudibile col tasto Esc e focus ripristinato': async () => {
    const page = await site.newPage(360);
    await site.open(page, '/shop');
    await page.locator('#open-menu').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.closest('nav')?.id), 'mobile-nav');
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('#mobile-nav').isHidden());
    assert.equal(await page.locator('#open-menu').getAttribute('aria-expanded'), 'false');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'open-menu');
    await page.close();
  },
  'Stessa destinazione dal menu mobile senza chiudere il modulo compilato': async () => {
    const page = await site.newPage(390);
    await site.open(page, '/vendi');
    await site.signInSeller(page);
    await site.fillListing(page, 'Annuncio nel menu');
    await page.locator('#open-menu').click();
    await page.locator('#mobile-nav [href="#/vendi"]').click();
    assert.ok(await page.locator('#mobile-nav').isHidden());
    assert.equal(await page.locator('#open-menu').getAttribute('aria-expanded'), 'false');
    assert.equal(await page.locator('[name=name]').inputValue(), 'Annuncio nel menu');
    await page.close();
  },
  'Preferito e rimozione con tasto spazio e focus restaurato': async () => {
    const page = await site.newPage(1024);
    await site.open(page, '/product/' + site.legacy.id);
    const button = page.locator('[data-favorite]');
    await button.focus();
    for (const state of ['true', 'false']) {
      await page.keyboard.press('Space');
      assert.equal(await button.getAttribute('aria-pressed'), state);
      assert.equal(await button.evaluate((el) => el === document.activeElement), true);
    }
    await page.close();
  },
  'Ricerca, filtri e ritorno alla selezione con tastiera': async () => {
    const page = await site.newPage(1280);
    await site.open(page);
    await page.locator('#query').focus();
    await page.keyboard.type('PC portatile');
    await page.keyboard.press('Enter');
    await page.locator('#catalog-results').waitFor();
    const input = page.locator('[name="f:colore"][value="blu"]');
    await input.focus();
    await page.keyboard.press('Space');
    assert.equal(await input.isChecked(), true);
    assert.equal(await input.evaluate((el) => el === document.activeElement), true);
    await page.goBack();
    await page.waitForFunction(() => !document.querySelector('[name="f:colore"][value="blu"]')?.checked);
    assert.equal(await input.isChecked(), false);
    await page.close();
  },
  'Assenza di errori JavaScript durante l’uso della tastiera': async () => assert.deepEqual(site.clientErrors, []),
});
