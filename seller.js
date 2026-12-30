import { fillCategories } from './catalog-admin.js';
import { prepareImage } from './listing-image.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const currency = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const imagePrefix = '/api/storefront/images/';

async function request(action, body) {
  const response = await fetch('/api/seller?action=' + action, body === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}

function loginView() {
  return `<section class="account-panel account-auth">
    <h1>Vendi su Davveroo</h1>
    <p>Accedi con le credenziali della tua attività DavverooPay per pubblicare annunci.</p>
    <form method="post" class="seller-form" data-action="login">
      <label>Email dell’attività<input name="email" type="email" autocomplete="username" maxlength="254" required></label>
      <label>Password o token DavverooPay<input name="password" type="password" autocomplete="current-password" maxlength="256" required></label>
      <label>ID attività (se la stessa email è usata da più attività)<input name="businessId" inputmode="numeric" pattern="[1-9][0-9]{0,9}"></label>
      <button class="btn" type="submit">Accedi</button>
    </form>
    <p class="account-feedback" data-seller-feedback role="status"></p>
    <a class="account-text-link" href="https://www.davveroopay.it/portal/login">Recupera la password su DavverooPay</a>
  </section>`;
}

function sellerHeader(business) {
  return `<div class="account-profile-head"><div><h1>I tuoi annunci</h1><p class="account-email">${escape(business.name)}</p></div>
    <form method="post" data-action="logout"><button type="submit" class="btn outline">Esci</button></form></div>
    <p class="account-feedback" data-seller-feedback role="status"></p>`;
}

function listingsView({ business, products, listingsUnavailable }) {
  if (listingsUnavailable) {
    return sellerHeader(business) + `<section class="account-panel">
      <h2>Accesso effettuato con DavverooPay</h2>
      <p role="status">La gestione degli annunci è temporaneamente indisponibile. Riprova tra poco.</p>
      <button class="btn" type="button" id="retry-seller">Riprova</button>
    </section>`;
  }
  const rows = products.map(product => `<li><div><strong>${escape(product.name)}</strong>
    <p>${currency.format(product.price / 100)} · ${product.active ? 'Pubblicato' : 'Bozza'}${product.stock ? '' : ' · Non disponibile'}</p></div>
    <div class="product-actions">
      ${product.active ? '<a class="btn outline" href="#/product/' + product.id + '">Vedi annuncio</a>' : ''}
      <button class="btn outline" type="button" data-edit="${product.id}">Modifica</button>
    </div></li>`).join('');
  return sellerHeader(business) + `<div class="account-grid">
      <section class="account-panel" id="listing-editor">
        <h2 id="listing-title">Nuovo annuncio</h2>
        <form method="post" class="seller-form" data-action="save">
          <label>Titolo<input name="name" maxlength="160" required></label>
          <label>Descrizione<textarea name="description" rows="5" maxlength="4000" required></textarea></label>
          <label>Categoria<select name="categoryId"></select></label>
          <label>Prezzo richiesto (€)<input name="price" type="number" min="0" max="99999.99" step="0.01" required></label>
          <label>Email pubblica per i contatti<input name="contactEmail" type="email" maxlength="254" required></label>
          <label>Foto<input name="image" type="file" accept="image/jpeg,image/png,image/webp"></label>
          <img class="listing-preview" alt="Foto attuale dell’annuncio" hidden>
          <label class="seller-check" id="remove-listing-image" hidden><input name="removeImage" type="checkbox"> Rimuovi la foto attuale</label>
          <label class="seller-check"><input name="available" type="checkbox" checked> Disponibile</label>
          <label class="seller-check"><input name="active" type="checkbox" checked> Visibile negli annunci</label>
          <div class="product-actions"><button class="btn" type="submit">Pubblica annuncio</button>
          <button class="btn outline" id="cancel-listing-edit" type="button" hidden>Nuovo annuncio</button></div>
          <p class="account-feedback" data-seller-feedback role="status"></p>
        </form>
      </section>
      <section class="account-panel"><h2>Annunci dell’attività</h2>
        ${rows ? '<ul class="seller-list">' + rows + '</ul>' : '<p>La tua attività non ha ancora annunci.</p>'}
      </section>
    </div>`;
}

function feedback(scope, message, error = false) {
  const output = scope.querySelector('[data-seller-feedback]');
  output.textContent = message;
  output.classList.toggle('is-error', error);
}

function bindEditor(main, dashboard, show, reloadCatalog) {
  const form = main.querySelector('[data-action="save"]');
  const fields = form.elements;
  const cancel = form.querySelector('#cancel-listing-edit');
  const preview = form.querySelector('.listing-preview');
  const submit = form.querySelector('[type="submit"]');
  const logout = main.querySelector('[data-action="logout"] button');
  let editing;
  let draftId;

  function updateImage() {
    preview.hidden = !editing?.imageUrl || fields.removeImage.checked || Boolean(fields.image.files.length);
  }

  fields.image.addEventListener('change', () => {
    if (fields.image.files.length) fields.removeImage.checked = false;
    updateImage();
  });
  fields.removeImage.addEventListener('change', () => {
    if (fields.removeImage.checked) fields.image.value = '';
    updateImage();
  });

  function edit(product, keepChanges = false) {
    editing = product;
    draftId = null;
    const image = product?.imageUrl ?? '';
    if (keepChanges) {
      fields.removeImage.checked = Boolean(image && !fields.image.files.length);
    } else {
      form.reset();
      for (const field of ['name', 'description', 'contactEmail']) fields[field].value = product?.[field] ?? '';
      fillCategories(fields.categoryId, dashboard.categories, product?.categoryId, 'Altro');
      fields.price.value = product ? (product.price / 100).toFixed(2) : '';
      fields.active.checked = product?.active ?? true;
      fields.available.checked = product ? product.stock > 0 : true;
    }
    updateImage();
    if (image.startsWith(imagePrefix)) preview.src = '/api/seller?action=image&key=' + encodeURIComponent(image.slice(imagePrefix.length));
    else if (image.startsWith('https://')) preview.src = image;
    else preview.removeAttribute('src');
    form.querySelector('#remove-listing-image').hidden = !image;
    main.querySelector('#listing-title').textContent = product ? 'Modifica annuncio' : 'Nuovo annuncio';
    submit.textContent = product || !fields.active.checked ? 'Salva annuncio' : 'Pubblica annuncio';
    cancel.hidden = !product;
    feedback(form, '');
  }

  edit();
  fields.active.addEventListener('change', () => {
    submit.textContent = editing || !fields.active.checked ? 'Salva annuncio' : 'Pubblica annuncio';
  });
  function openEditor(product) {
    edit(product);
    fields.name.focus({ preventScroll: true });
    main.querySelector('#listing-editor').scrollIntoView({ block: 'start' });
  }

  cancel.addEventListener('click', () => openEditor());
  for (const button of main.querySelectorAll('[data-edit]')) {
    button.addEventListener('click', () => {
      if (submit.disabled) return;
      openEditor(dashboard.products.find(product => product.id === Number(button.dataset.edit)));
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const product = editing;
    const photo = fields.image.files[0];
    const input = {
      expectedBusinessId: dashboard.business.id,
      name: fields.name.value,
      description: fields.description.value,
      contactEmail: fields.contactEmail.value,
      categoryId: fields.categoryId.value ? Number(fields.categoryId.value) : null,
      price: Math.round(fields.price.valueAsNumber * 100),
      available: fields.available.checked,
      active: fields.active.checked,
      removeImage: fields.removeImage.checked,
      ...(product ? { id: product.id, version: product.version } : { draftId: draftId ??= crypto.randomUUID() }),
    };
    for (const control of fields) control.disabled = true;
    logout.disabled = true;
    feedback(form, 'Salvataggio…');
    try {
      if (photo) input.imageData = await prepareImage(photo);
      const result = await request('save', input);
      dashboard.products = [result.product, ...dashboard.products.filter(item => item.id !== result.product.id)]
        .sort((a, b) => b.id - a.id);
      if (result.pendingChanges) {
        edit(result.product, true);
        feedback(form, 'Annuncio già salvato con dati diversi. Controlla le modifiche e premi “Salva annuncio” per applicarle.', true);
        reloadCatalog();
        return;
      }
      show(dashboard, result.product.active ? 'Annuncio pubblicato.' : 'Bozza salvata.');
      reloadCatalog();
    } catch (error) {
      if (error.status === 401) {
        show(null, 'Sessione scaduta. Accedi di nuovo.');
      } else {
        feedback(form, error.message || 'Salvataggio non riuscito. Riprova.', true);
      }
    } finally {
      for (const control of fields) control.disabled = false;
      logout.disabled = false;
    }
  });
}

export async function renderSeller(main, reloadCatalog) {
  main.innerHTML = `<div class="account-area"><div class="wrap account-wrap">
    <a class="order-back" href="#/shop">← Torna agli annunci</a>
    <div id="seller-content"><p role="status">Caricamento area venditori…</p></div>
  </div></div>`;
  const content = main.querySelector('#seller-content');

  function show(dashboard, notice) {
    if (!content.isConnected) return;
    window.dispatchEvent(new CustomEvent("roo-seller", { detail: dashboard?.business ? { id: dashboard.business.id, name: dashboard.business.name } : null }));
    content.innerHTML = dashboard ? listingsView(dashboard) : loginView();
    if (notice) {
      feedback(content, notice);
      window.scrollTo(0, 0);
    }
    if (dashboard?.listingsUnavailable) {
      content.querySelector('#retry-seller').addEventListener('click', () => renderSeller(main, reloadCatalog));
    } else if (dashboard) bindEditor(content, dashboard, show, reloadCatalog);
    const auth = content.querySelector('[data-action="login"], [data-action="logout"]');
    auth.addEventListener('submit', async event => {
      event.preventDefault();
      const button = auth.querySelector('button');
      if (button.disabled) return;
      button.disabled = true;
      const save = content.querySelector('[data-action="save"] [type="submit"]');
      if (save) save.disabled = true;
      feedback(content, 'Attendi…');
      try {
        const result = await request(auth.dataset.action, Object.fromEntries(new FormData(auth)));
        show(dashboard ? null : result);
      } catch (error) {
        feedback(content, error.message || 'Operazione non riuscita. Riprova.', true);
      } finally {
        button.disabled = false;
        if (save) save.disabled = false;
      }
    });
  }

  try {
    show(await request('list'));
  } catch (error) {
    if (error.status === 401) return show(null);
    content.innerHTML = '<section class="account-panel"><p role="status">' +
      escape(error.message || 'Impossibile caricare l’area venditori.') +
      '</p><button class="btn" type="button" id="retry-seller">Riprova</button></section>';
    content.querySelector('#retry-seller').addEventListener('click', () => renderSeller(main, reloadCatalog));
  }
}
