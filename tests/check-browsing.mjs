import * as site from './site-qa.mjs';
import assert from 'node:assert/strict';
let page, current, seller;
const item = 'Monitor & audio "24" #1 + 2';
const waitTitle = async (title) =>
  page.locator('main').getByRole('heading', { name: title, exact: true }).waitFor();
const go = async (path) => page.goto(site.url + '/#' + path);
const selected = async () => await page.locator('#catalog-results .card-body > a').allTextContents();
const contacts = () => page.locator('.product-actions a[href^="mailto:"]');
await site.run({
  'Home desktop, vetrina e navigazione senza carrello': async () => {
    seller = await site.loginCookie();
    const res = await site.post(
      '/api/seller?action=save',
      site.listing({
        name: item,
        description: 'Casse e monitor in buone condizioni.\nCon cavo e caricatore.',
        imageData: site.rawImage,
      }),
      seller,
    );
    current = (await res.json()).product;
    page = await site.newPage(1366);
    await site.open(page);
    await page.locator('.card').first().waitFor();
    assert.equal(await page.locator('.card').count(), 4);
    assert.equal(await page.locator('#open-cart,[data-add],#cart,#pay').count(), 0);
    assert.equal(await page.locator('a[href="#/checkout"]').count(), 0);
    assert.ok(await page.locator('header .publish-link').isVisible());
    assert.match(await page.locator('main').innerText(), /Rossi/i);
  },
  'Ricerca attività con accenti e risultato senza bozze': async () => {
    await page.locator('#query').fill('attivita rossi');
    await page.locator('#query').press('Enter');
    await waitTitle('Risultati per “attivita rossi”');
    assert.deepEqual(await selected(), [item]);
  },
  'Contatto e offerta, indirizzo pubblico, caratteri speciali e testo': async () => {
    await page.locator('.card-price a').click();
    await waitTitle(item);
    const both = await contacts().evaluateAll((els) => els.map((el) => el.href));
    assert.equal(both.length, 2);
    const [email, offer] = both.map((link) => new URL(link));
    for (const link of [email, offer]) {
      assert.equal(link.protocol, 'mailto:');
      assert.equal(decodeURIComponent(link.pathname), site.contact);
      assert.ok(link.searchParams.get('subject').includes(item));
      assert.equal(link.hash, '');
    }
    assert.ok(offer.searchParams.get('body').includes('€'));
    assert.equal(email.searchParams.has('body'), false);
    assert.ok((await page.locator('.seller-contact').innerText()).includes('pagamento direttamente'));
    const image = page.locator('main img');
    await image.evaluate(img => img.decode());
    assert.equal(await image.evaluate(img => img.naturalWidth), 16);
  },
  'Preferiti persistenti, rimozione e stato vuoto': async () => {
    await page.locator('main [data-favorite]').click();
    await page.locator('#favorites').click();
    await waitTitle('Preferiti');
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('.card').count(), 1);
    assert.equal(await page.locator('.card [data-favorite]').getAttribute('aria-pressed'), 'true');
    await page.locator('.card [data-favorite]').click();
    assert.ok((await page.locator('main').innerText()).includes('Nessun preferito'));
  },
  'Schede esaurite e demo senza offerta né contatto': async () => {
    for (const product of [site.unavailable, site.demo]) {
      await go('/product/' + product.id);
      await waitTitle(product.name);
      assert.equal(await contacts().count(), 0);
      assert.ok(
        (await page.locator('main').innerText()).includes(
          product.isDemo ? 'Annuncio dimostrativo.' : 'Non disponibile',
        ),
      );
    }
  },
  'Contatto preesistente Davveroo e link di categoria storica': async () => {
    await go('/product/' + site.legacy.id);
    await waitTitle(site.legacy.name);
    assert.match(await contacts().first().getAttribute('href'), /^mailto:info@davveroo.it/);
    await page.locator('main .text-link').click();
    await waitTitle('Catalogo originale');
    const names = await selected();
    assert.ok(names.includes(site.legacy.name) && !names.includes(item));
  },
  'Categoria padre, sottocategorie e filtro sulla stessa variante': async () => {
    await go('/shop?cat=' + site.category.id);
    await waitTitle(site.category.name);
    assert.deepEqual(await selected(), [item, site.variants.name]);
    await page.locator('input[name="f:colore"][value="blu"]').check();
    assert.deepEqual(await selected(), [site.variants.name]);
    assert.equal(await page.locator('input[name="f:ram"][value="32 gb"]').count(), 0);
    assert.ok((await page.locator('.card-price').innerText()).includes('300,00'));
    await page.locator('.card-price a').click();
    await waitTitle(site.variants.name);
    assert.match(await page.locator('#choose-variant option:checked').innerText(), /Blu/);
    const offer = new URL(await contacts().last().getAttribute('href'));
    assert.match(offer.searchParams.get('subject'), /Blu/);
    assert.match(offer.searchParams.get('subject'), /16 GB/);
  },
  'Cambio variante, disattivata ed esaurita': async () => {
    assert.equal(await page.locator('#choose-variant').getByText(/Rosso/).count(), 0);
    const id = await page.locator('#choose-variant option').filter({ hasText: 'Nero' }).getAttribute('value');
    await page.locator('#choose-variant').selectOption(id);
    assert.equal(await contacts().count(), 0);
    assert.equal(new URLSearchParams(new URL(page.url()).hash.split('?')[1]).get('variant'), id);
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await contacts().count(), 0);
    const inStock = await page
      .locator('#choose-variant option')
      .filter({ hasText: 'Argento' })
      .getAttribute('value');
    await page.locator('#choose-variant').selectOption(inStock);
    assert.equal(await contacts().count(), 2);
    assert.ok((await page.locator('.price-lg').innerText()).includes('595,90'));
  },
  'Prezzo minimo e massimo, disponibilità e ordinamento': async () => {
    await go('/shop');
    await waitTitle('Annunci');
    assert.equal((await selected()).length, 5);
    assert.ok(!(await selected()).includes('Inedito in bozza'));
    await page.locator('input[name=stock]').check();
    assert.equal((await selected()).length, 3);
    await page.locator('#sort').selectOption('asc');
    await page.waitForURL(/sort=asc/);
    await page.waitForFunction(() =>
      document.querySelector('.card .card-body>a').textContent.startsWith('Monitor &'),
    );
    assert.deepEqual(await selected(), [item, site.legacy.name, site.variants.name]);
    await page.locator('#sort').selectOption('desc');
    await page.waitForFunction(() =>
      document.querySelector('.card .card-body>a').textContent.startsWith('PC portatile'),
    );
    assert.deepEqual(await selected(), [site.variants.name, site.legacy.name, item]);
    await page.locator('[name=min]').fill('100');
    await page.locator('[name=max]').fill('90');
    await page.locator('.facet-price button').click();
    assert.ok(await page.locator('#facet-price-error').innerText());
    await page.locator('[name=min]').fill('79.90');
    await page.locator('[name=max]').fill('79.90');
    await page.locator('.facet-price button').click();
    assert.deepEqual(await selected(), [item]);
    await page.locator('.facet-reset').click();
    await page.waitForFunction(() => document.querySelectorAll('.card').length === 5);
  },
  'Smartphone, filtri apribili e chiudibili': async () => {
    await page.setViewportSize({ width: 375, height: 844 });
    await page.locator('#facet-toggle').click();
    await page.locator('input[name=stock]').check();
    await page.locator('#show-filter-results').click();
    assert.ok(await page.locator('#facet-body').isHidden());
    assert.equal((await selected()).length, 3);
    await page.locator('[aria-label="Rimuovi filtro Solo disponibili"]').click();
    await page.waitForFunction(() => document.querySelectorAll('.card').length === 5);
  },
  'Scheda mobile, larghezza e pulsanti accessibili': async () => {
    await go('/product/' + current.id);
    await waitTitle(item);
    const widths = [320, 360, 375, 390, 430, 768, 1024, 1440];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 820 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, String(width));
      assert.equal(await page.locator('.product-actions .btn').count(), 3);
      assert.ok(
        await page
          .locator('.product-actions .btn')
          .evaluateAll((btns) => btns.every((b) => b.getBoundingClientRect().height >= 44)),
      );
    }
  },
  'Ricerche vuote e pagine mancanti': async () => {
    await go('/shop?q=inesistente');
    await waitTitle('Nessun annuncio trovato');
    await page.getByText('Mostra tutto', { exact: true }).click();
    await waitTitle('Annunci');
    await go('/product/999999');
    await waitTitle('Pagina non trovata');
    await go('/checkout?cancel=vecchia-sessione');
    await waitTitle('Annunci Davveroo');
    assert.equal(await page.locator('#pay,a[href*=stripe]').count(), 0);
    await go('/ordine?session=vecchiasessionesconosciuta');
    await waitTitle('Ordine non trovato');
  },
  'Recupero da errore catalogo con Riprova': async () => {
    const failed = await site.newPage();
    await failed.route('**/api/shop', (route) => route.fulfill({ status: 503, json: { error: 'test' } }), {
      times: 1,
    });
    await site.open(failed, '/shop');
    await failed.locator('#retry').click();
    await failed.locator('.card').first().waitFor();
    assert.equal(await failed.locator('.card').count(), 5);
  },
  'Risposta del catalogo ritardata durante la compilazione': async () => {
    const delayed = await site.newPage();
    let release;
    const pending = new Promise((resolve) => {
      release = resolve;
    });
    await delayed.route(
      '**/api/shop',
      async (route) => {
        const response = await route.fetch();
        await pending;
        await route.fulfill({ response });
      },
      { times: 1 },
    );
    await delayed.goto(site.url + '/#/vendi', { waitUntil: 'domcontentloaded' });
    await site.signInSeller(delayed);
    await site.fillListing(delayed);
    const ready = delayed.waitForResponse((resp) => resp.url().endsWith('/api/shop'));
    release();
    await ready;
    await delayed.waitForLoadState('networkidle');
    assert.equal(await delayed.locator('[name="name"]').inputValue(), 'Monitor 27 pollici');
    await delayed.close();
  },
  'Sito senza errori JavaScript': async () => assert.deepEqual(site.clientErrors, []),
});
