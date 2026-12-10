'use strict';

const view = document.querySelector('[data-section]');
const section = view.dataset.section;
const records = document.querySelector('#records');
const feedback = document.querySelector('#feedback');
const productForm = document.querySelector('#product-form');
const settingsForm = document.querySelector('#settings-form');
const formatPrice = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const statusLabels = {
  pending: 'In attesa di pagamento', paid: 'Pagato', preparing: 'In preparazione',
  shipped: 'Spedito', expired: 'Scaduto',
};

let editing = null;

async function request(body) {
  const response = await fetch('/admin?dati=' + section, body === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function cell(row, value) {
  const td = row.insertCell();
  if (value instanceof Node) td.append(value);
  else td.textContent = value;
  return td;
}

function button(label, action) {
  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'secondary';
  control.textContent = label;
  control.addEventListener('click', () => action(control));
  return control;
}

function price(cents) { return formatPrice.format(cents / 100); }

function edit(product = null) {
  editing = product;
  productForm.reset();
  for (const name of ['sku', 'name', 'description', 'category', 'imageUrl', 'stock']) {
    productForm.elements[name].value = product?.[name] ?? '';
  }
  productForm.elements.price.value = product ? (product.price / 100).toFixed(2) : '';
  productForm.elements.active.checked = product?.active ?? false;
  productForm.hidden = false;
  productForm.elements.sku.focus();
}

function showProduct(product) {
  const row = records.insertRow();
  cell(row, product.sku);
  cell(row, product.name);
  if (section === 'catalogo') {
    cell(row, price(product.price));
    cell(row, product.stock);
    cell(row, product.active ? 'Pubblicato' : 'Bozza');
    cell(row, button('Modifica', () => edit(product)));
    return;
  }
  const input = document.createElement('input');
  Object.assign(input, { type: 'number', min: 0, max: 999999, step: 1, required: true, value: product.stock });
  input.setAttribute('aria-label', 'Disponibilità ' + product.sku);
  const container = document.createElement('div');
  container.className = 'stock';
  container.append(input, button('Salva', control => {
    if (input.reportValidity()) save(control, { id: product.id, version: product.version, stock: input.valueAsNumber });
  }));
  cell(row, container);
}

function showOrder(order) {
  const row = records.insertRow();
  cell(row, order.id + ' · ' + new Date(order.createdAt).toLocaleString('it-IT'));
  const detail = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = order.items.map(item => item.quantity + ' × ' + item.name).join(', ');
  detail.append(summary);
  const { customer } = order;
  if (customer) {
    const address = customer.address ?? {};
    const shipping = document.createElement('p');
    shipping.textContent = [customer.name, customer.email, address.line1, address.line2, address.postal_code, address.city, address.state, address.country].filter(Boolean).join(' · ');
    detail.append(shipping);
  }
  cell(row, detail);
  cell(row, price(order.amount));
  const status = cell(row, statusLabels[order.status] ?? order.status);
  if (order.tracking) status.append(document.createElement('br'), 'Tracking ' + order.tracking);
  if (order.status === 'paid') {
    status.append(document.createElement('br'), button('Avvia preparazione', control => save(control, { id: order.id, status: 'preparing' })));
  }
  if (order.status === 'preparing') {
    const tracking = document.createElement('input');
    tracking.maxLength = 160;
    tracking.placeholder = 'Codice di tracking';
    tracking.setAttribute('aria-label', 'Codice di tracking per ' + order.id);
    status.append(tracking, button('Segna spedito', control => save(control, { id: order.id, status: 'shipped', tracking: tracking.value })));
  }
}

async function load() {
  const data = await request();
  if (settingsForm) {
    const fields = settingsForm.elements;
    fields.countries.value = data.countries.join(', ');
    fields.shippingPrice.value = (data.shippingPrice / 100).toFixed(2);
    fields.checkoutEnabled.checked = data.checkoutEnabled;
    fields.checkoutEnabled.disabled = !data.paymentsConfigured;
    settingsForm.hidden = false;
    return data.paymentsConfigured ? '' : 'Pagamenti Stripe in attesa di configurazione.';
  }
  records.replaceChildren();
  for (const record of data) (section === 'ordini' ? showOrder : showProduct)(record);
  return data.length ? '' : section === 'ordini' ? 'Nessun ordine ricevuto.' : 'Nessun prodotto inserito.';
}

async function save(control, body, after) {
  control.disabled = true;
  feedback.textContent = 'Salvataggio…';
  try {
    await request(body);
    after?.();
    await load();
    feedback.textContent = 'Modifiche salvate.';
  } catch (error) {
    feedback.textContent = error.message || 'Salvataggio non riuscito.';
  } finally {
    control.disabled = false;
  }
}

if (productForm) {
  const add = document.querySelector('#add');
  const close = () => { productForm.hidden = true; editing = null; add.focus(); };
  add.addEventListener('click', () => edit());
  document.querySelector('#cancel-edit').addEventListener('click', close);
  productForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(productForm));
    save(event.submitter, {
      ...data,
      id: editing?.id,
      version: editing?.version,
      price: Math.round(Number(data.price) * 100),
      stock: Number(data.stock),
      active: productForm.elements.active.checked,
    }, close);
  });
}

if (settingsForm) {
  settingsForm.addEventListener('submit', event => {
    event.preventDefault();
    const { countries, shippingPrice, checkoutEnabled } = settingsForm.elements;
    save(event.submitter, {
      countries: countries.value.split(',').map(country => country.trim().toUpperCase()).filter(Boolean),
      shippingPrice: Math.round(shippingPrice.valueAsNumber * 100),
      checkoutEnabled: checkoutEnabled.checked,
    });
  });
}

load().then(message => { feedback.textContent = message; }).catch(error => { feedback.textContent = error.message; });
