import * as site from './site-qa.mjs';
import assert from 'node:assert/strict';
let customer, admin, newAccount;
const byAction = (page, action) => page.locator('form[data-account-action="' + action + '"]');
const customerLogin = async (p, email = site.guestEmail, password = site.password) => {
  const login = byAction(p, 'login');
  await login.locator('[name=email]').fill(email);
  await login.locator('[name=password]').fill(password);
  await login.locator('button').click();
  await p.locator('.account-profile').waitFor();
};
const newMail = 'nuovocliente@example.org';
const receiveMail = async (p, action, email) => {
  const f = byAction(p, action);
  await f.locator('[name=email]').fill(email);
  await f.locator('button').click();
  await p.getByText(/riceverai un’email/).waitFor();
  const msg = site.emails.at(-1);
  assert.equal(msg.to, email);
  return msg.text.match(/http:[^ \n]+/)[0];
};
await site.run({
  'Attivazione cliente con link di prova intercettato in locale': async () => {
    newAccount = await site.newPage(390);
    await site.open(newAccount, '/account');
    await newAccount.getByRole('link', { name: 'Crea un account' }).click();
    const link = await receiveMail(newAccount, 'register', newMail);
    await newAccount.goto(link);
    const form = byAction(newAccount, 'activate');
    await form.locator('[name=name]').fill('Nuovo cliente');
    await form.locator('[name=password]').fill(site.password);
    await form.locator('[name=confirmation]').fill('diversa-ma-valida');
    await form.locator('button').click();
    await newAccount.getByText('Le due password devono coincidere.').waitFor();
    await form.locator('[name=confirmation]').fill(site.password);
    await form.locator('button').click();
    await newAccount.getByText(/Account attivato/).waitFor();
    await customerLogin(newAccount, newMail);
    await newAccount.getByText(/Non hai ancora effettuato ordini/).waitFor();
    assert.equal(await newAccount.locator('.account-order').count(), 0);
    await byAction(newAccount, 'logout').locator('button').click();
    await byAction(newAccount, 'login').waitFor();
  },
  'Recupero password cliente e nuovo accesso': async () => {
    await newAccount.getByText('Password dimenticata?').click();
    const link = await receiveMail(newAccount, 'forgot', newMail);
    await newAccount.goto(link);
    const f = byAction(newAccount, 'reset');
    const changed = site.password + '-2';
    await f.locator('[name=password]').fill(changed);
    await f.locator('[name=confirmation]').fill(changed);
    await f.locator('button').click();
    await newAccount.getByText(/Password aggiornata/).waitFor();
    await customerLogin(newAccount, newMail, changed);
    assert.equal(await newAccount.locator('.account-email').innerText(), newMail);
  },
  'Accesso cliente, modifica profilo e dettaglio storico': async () => {
    customer = await site.newPage(390);
    await site.open(customer, '/account');
    await customerLogin(customer);
    await customer.locator('.account-order summary').click();
    assert.match(await customer.locator('.account-order-detail').innerText(), /TRACCIA123/);
    const f = byAction(customer, 'profile');
    await f.locator('[name=name]').fill('Cliente Aggiornato');
    await f.locator('button').click();
    await customer.getByText('Profilo salvato.').waitFor();
    await customer.reload({ waitUntil: 'networkidle' });
    assert.equal(await f.locator('[name=name]').inputValue(), 'Cliente Aggiornato');
  },
  'Cookie cliente e venditore separati, logout indipendente': async () => {
    await customer.locator('footer a[href="#/vendi"]').click();
    await site.signInSeller(customer);
    const cookieNames = (await customer.context().cookies()).map((c) => c.name);
    assert.ok(cookieNames.includes('__Host-davveroo-customer') && cookieNames.includes('__Host-davveroo-seller'));
    await customer.locator('[data-action=logout] button').click();
    await customer.locator('[data-action=login]').waitFor();
    await customer.locator('header a[href="#/account"]').click();
    await customer.locator('.account-order').waitFor();
    assert.equal(await customer.locator('.account-email').innerText(), site.guestEmail);
    await byAction(customer, 'logout').locator('button').click();
    await byAction(customer, 'login').waitFor();
    assert.ok(!(await customer.context().cookies()).some((c) => c.name.includes('customer')));
  },
  'Vista storico tramite link diretto e dimensioni icona su smartphone': async () => {
    const order = await site.newPage(375);
    await site.open(order, '/ordine?session=' + site.oldSession);
    assert.ok((await order.locator('.order-products').innerText()).includes('Ordine di prova'));
    assert.ok((await order.locator('.order-reference').innerText()).includes('TRACCIA123'));
    const rect = await order.locator('.order-back svg').boundingBox();
    assert.ok(rect.height < 40 && rect.width < 40, JSON.stringify(rect));
    assert.equal(await order.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    assert.deepEqual(
      await order.locator('.order-help svg').evaluate((el) => [el.clientWidth, el.clientHeight]),
      [19, 19],
    );
    assert.equal(
      await order.locator('.receipt-item small').evaluate((el) => getComputedStyle(el).display),
      'block',
    );
  },
  'Admin protetto, accesso e sezione pagamenti rimossa': async () => {
    admin = await site.newPage(1280);
    await admin.goto(site.url + '/admin');
    await admin.getByLabel('Email').fill('info@davveroo.it');
    await admin.getByLabel('Password').fill(site.adminPassword);
    await admin.getByText('Entra', { exact: true }).click();
    await admin.locator('#records tr').first().waitFor();
    assert.equal(await admin.locator('#records tr').count(), 5);
    assert.equal(await admin.locator('[href*=impostazioni]').count(), 0);
    assert.equal(await admin.evaluate(async () => (await fetch('/admin?dati=impostazioni')).status), 404);
  },
  'Admin crea annuncio con foto, prezzo e categoria': async () => {
    await admin.locator('#add').click();
    const form = admin.locator('#product-form');
    await form.locator('[name=sku]').fill('NUOVO');
    await form.locator('[name=name]').fill('Articolo amministratore');
    await form.locator('[name=stock]').fill('3');
    await form.locator('[name=categoryId]').selectOption(String(site.category.id));
    await form.locator('[name=price]').fill('2.25');
    await form.locator('[name=imageFile]').setInputFiles(site.photoFile);
    await form.locator('[name=active]').check();
    await form.locator('[type=submit]').click();
    await admin.getByText('Modifiche salvate.', { exact: true }).waitFor();
    const product = await site.prisma.storefrontProduct.findUniqueOrThrow({ where: { sku: 'NUOVO' } });
    assert.ok(product.imageUrl.startsWith('/api/storefront/images/'));
    assert.equal(product.price, 225);
    assert.equal(product.active, true);
  },
  'Admin filtri e nascondi annuncio di una attività preservando proprietario e contatto': async () => {
    const key = await site.loginCookie();
    const res = await site.post(
      '/api/seller?action=save',
      site.listing({ name: 'Annuncio esterno', imageData: site.rawImage }),
      key,
    );
    const current = (await res.json()).product;
    await admin.reload({ waitUntil: 'networkidle' });
    await admin.locator('#filter-products').fill('Annuncio esterno');
    const row = admin.locator('#records tr');
    assert.equal(await row.count(), 1);
    await row.locator('button').click();
    const f = admin.locator('#product-form');
    await f.locator('[name=active]').uncheck();
    await f.locator('[type=submit]').click();
    await admin.getByText('Modifiche salvate.', { exact: true }).waitFor();
    const after = await site.prisma.storefrontProduct.findUniqueOrThrow({ where: { id: current.id } });
    assert.equal(after.active, false);
    assert.equal(after.sellerBusinessId, site.first.id);
    assert.equal(after.contactEmail, site.contact);
    assert.equal(after.imageUrl, current.imageUrl);
    const dashboard = await (await site.get('/api/seller', key)).json();
    assert.equal(dashboard.products[0].active, false);
  },
  'Admin gestione delle disponibilità': async () => {
    await admin.locator('a[href*="sezione=magazzino"]').click();
    const stock = admin.locator('[aria-label="Disponibilità NUOVO"]');
    await stock.fill('0');
    await stock.locator('..').getByRole('button', { name: 'Salva' }).click();
    await admin.getByText('Modifiche salvate.', { exact: true }).waitFor();
    assert.equal((await site.prisma.storefrontProduct.findUnique({ where: { sku: 'NUOVO' } })).stock, 0);
  },
  'Admin aggiunta categoria visibile al venditore': async () => {
    await admin.locator('a[href*="sezione=categorie"]').click();
    await admin.locator('#add-category').click();
    await admin.locator('#category-form [name=name]').fill('Accessori');
    await admin.locator('#category-form [type=submit]').click();
    await admin.getByText('Modifiche salvate.', { exact: true }).waitFor();
    const dash = await (await site.get('/api/seller', await site.loginCookie())).json();
    assert.ok(dash.categories.some((c) => c.name === 'Accessori'));
  },
  'Admin storico ordini e logout': async () => {
    await admin.locator('a[href*="sezione=ordini"]').click();
    await admin.locator('#records tr').first().waitFor();
    assert.match(await admin.locator('#records').innerText(), /TRACCIA123/);
    await admin.getByRole('button', { name: 'Esci' }).click();
    await admin.getByText('Accesso al pannello').waitFor();
    assert.equal(await admin.evaluate(async () => (await fetch('/admin?dati=ordini')).status), 401);
  },
  'Nessuna eccezione durante le operazioni account e admin': async () => assert.deepEqual(site.clientErrors, []),
});
