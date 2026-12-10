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
let previewUrl = '';
const imageFileTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
const uploadedPrefix = '/api/storefront/images/';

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

function setPreview(url, objectUrl = false) {
  const preview = document.querySelector('#image-preview');
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = objectUrl ? url : '';
  preview.hidden = !url;
  if (url) preview.src = url;
  else preview.removeAttribute('src');
}

function storedPreview(product) {
  const image = product?.imageUrl ?? '';
  if (image.startsWith(uploadedPrefix)) return '/admin?immagine=' + encodeURIComponent(image.slice(uploadedPrefix.length));
  return image.startsWith('https://') ? image : '';
}

function edit(product = null) {
  editing = product;
  productForm.reset();
  for (const name of ['sku', 'name', 'description', 'category', 'stock']) {
    productForm.elements[name].value = product?.[name] ?? '';
  }
  productForm.elements.imageUrl.value = product?.imageUrl?.startsWith('https://') ? product.imageUrl : '';
  productForm.elements.price.value = product ? (product.price / 100).toFixed(2) : '';
  productForm.elements.active.checked = product?.active ?? false;
  document.querySelector('#remove-image-control').hidden = !product?.imageUrl;
  setPreview(storedPreview(product));
  productForm.hidden = false;
  productForm.elements.sku.focus();
}

function checkFile(file) {
  if (file.size > 20 * 1024 * 1024) throw new Error('Scegli un’immagine di massimo 20 MB.');
  if (file.type && !imageFileTypes.has(file.type)) throw new Error('Scegli un’immagine JPEG, PNG o WebP.');
}

async function prepareImage(file) {
  checkFile(file);
  let bitmap;
  try { bitmap = await createImageBitmap(file); }
  catch { throw new Error('Impossibile leggere l’immagine. Scegli un altro file.'); }
  const canvas = document.createElement('canvas');
  try {
    let scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    for (const quality of [0.86, 0.72, 0.65, 0.60, 0.55]) {
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
      if (blob?.size && blob.size <= 650 * 1024) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        let binary = '';
        for (let offset = 0; offset < bytes.length; offset += 16384) {
          binary += String.fromCharCode(...bytes.subarray(offset, offset + 16384));
        }
        return btoa(binary);
      }
      scale *= 0.72;
    }
  } finally { bitmap.close(); }
  throw new Error('Impossibile ridimensionare l’immagine. Scegli un file più piccolo.');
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
  const { imageFile, imageUrl, removeImage } = productForm.elements;
  const removeControl = document.querySelector('#remove-image-control');
  const close = () => {
    productForm.hidden = true;
    editing = null;
    setPreview('');
    add.focus();
  };
  add.addEventListener('click', () => edit());
  document.querySelector('#cancel-edit').addEventListener('click', close);
  imageFile.addEventListener('change', () => {
    const file = imageFile.files[0];
    if (!file) {
      setPreview(imageUrl.value || storedPreview(editing));
      return;
    }
    try {
      checkFile(file);
      imageUrl.value = '';
      removeImage.checked = false;
      removeControl.hidden = false;
      setPreview(URL.createObjectURL(file), true);
    } catch (error) {
      imageFile.value = '';
      feedback.textContent = error.message;
    }
  });
  imageUrl.addEventListener('change', () => {
    if (imageUrl.value) {
      imageFile.value = '';
      removeImage.checked = false;
      removeControl.hidden = false;
      setPreview(imageUrl.validity.valid && imageUrl.value.startsWith('https://') ? imageUrl.value : '');
    } else {
      setPreview(imageFile.files.length || removeImage.checked ? '' : storedPreview(editing));
    }
  });
  removeImage.addEventListener('change', () => {
    if (removeImage.checked) {
      imageFile.value = '';
      imageUrl.value = '';
    }
    setPreview(removeImage.checked ? '' : storedPreview(editing));
  });
  productForm.addEventListener('submit', async event => {
    event.preventDefault();
    const control = event.submitter;
    if (control.disabled) return;
    const { imageFile: file, removeImage: remove, ...data } = Object.fromEntries(new FormData(productForm));
    const product = editing;
    const photoSelected = Boolean(file?.size);
    control.disabled = true;
    add.disabled = true;
    const cancel = document.querySelector('#cancel-edit');
    cancel.disabled = true;
    try {
      if (photoSelected) feedback.textContent = 'Preparazione immagine…';
      const imageData = photoSelected ? await prepareImage(file) : undefined;
      await save(control, {
        ...data,
        id: product?.id,
        version: product?.version,
        price: Math.round(Number(data.price) * 100),
        stock: Number(data.stock),
        active: productForm.elements.active.checked,
        keepImage: !remove && !data.imageUrl && !imageData && product?.imageUrl?.startsWith(uploadedPrefix),
        imageData,
      }, close);
    } catch (error) {
      feedback.textContent = error.message;
    } finally {
      control.disabled = false;
      add.disabled = false;
      cancel.disabled = false;
    }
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
