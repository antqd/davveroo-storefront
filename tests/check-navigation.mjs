import assert from 'node:assert/strict';
import * as site from './site-qa.mjs';
let page;
await site.run({
  'Ingresso diretto venditore': async () => {
    page = await site.newPage(390);
    await site.open(page, '/vendi');
    await page.locator('[data-action="login"]').waitFor();
    assert.equal(await page.locator('[data-action="login"]').count(), 1);
  },
  'Ingresso diretto vecchio ordine': async () => {
    const order = await site.newPage();
    await site.open(order, '/ordine?session=' + site.oldSession);
    assert.ok((await order.locator('main').innerText()).includes('TRACCIA123'));
  },
  'Menu su smartphone e login': async () => {
    await site.open(page);
    await page.locator('#open-menu').click();
    await page.locator('#mobile-nav a[href="#/vendi"]').click();
    await site.signInSeller(page);
    assert.equal(await page.locator('.account-email').innerText(), site.first.name);
  },
  'Layout area pubblicazione da 320px a 1440px': async () => {
    const problems = [];
    for (const width of [
      320, 360, 374, 390, 430, 480, 600, 680, 681, 710, 740, 741, 768, 820, 860, 861, 895, 960, 980, 981, 1024,
      1280, 1440,
    ]) {
      await page.setViewportSize({ width, height: 820 });
      const result = await page.evaluate(() => {
        const container = document.querySelector('#listing-editor').getBoundingClientRect();
        const form = document.querySelector('.seller-form').getBoundingClientRect();
        const hidden = Math.round(
          Math.max(
            0,
            document.documentElement.scrollWidth - innerWidth,
            form.right - container.right,
            document.querySelector('.seller-form').scrollWidth - form.width,
          ),
        );
        const header = document.querySelector('.header-inner');
        return [hidden, Math.max(0, header.scrollWidth - header.clientWidth)];
      });
      if (result.some(Number)) problems.push([width, ...result]);
    }
    assert.equal(problems.length, 0, JSON.stringify(problems));
  },
  'Sessione aggiornata rientrando nella pagina': async () => {
    await site.open(page, '/shop');
    await page.context().clearCookies();
    await site.open(page, '/vendi');
    await page.locator('[data-action="login"]').waitFor();
    assert.equal(await page.locator('[data-action="login"]').count(), 1);
  },
  'Ricarica area venditore': async () => {
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('[data-action="login"]').waitFor();
    assert.equal(await page.locator('[data-action="login"]').count(), 1);
  },
  'Simbolo di rimozione filtro': async () => {
    await site.open(page, '/shop?stock=1');
    assert.equal(await page.locator('.facet-active svg path').count(), 1);
  },
  'Lunghezza massima del testo su smartphone': async () => {
    const inserted = await site.post(
      '/api/seller?action=save',
      site.listing({ name: 'U'.repeat(160), description: 'A'.repeat(4000) }),
      await site.loginCookie(),
    );
    const { product } = await inserted.json();
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(site.url + '/#/product/' + product.id);
    await page.reload({ waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.equal(overflow, 0, 'overflow di ' + overflow + 'px');
  },
  'Preferiti e riapertura di un prodotto con descrizione lunga': async () => {
    await page.locator('main [data-favorite]').click();
    await page.locator('#favorites').click();
    await page.locator('.card').waitFor();
    assert.equal(await page.locator('.card-body').evaluate((el) => el.scrollWidth - el.clientWidth), 0);
  },
  'Nessun errore JavaScript': async () => assert.deepEqual(site.clientErrors, []),
});
