import { fillCategories, productEditor } from './catalog-admin.js';
import { catalogSearchKey, categoryTree } from './catalog-tree.js';

const view = document.querySelector('[data-section]');
const section = view.dataset.section;
const records = document.querySelector('#records');
const feedback = document.querySelector('#feedback');
const productForm = document.querySelector('#product-form');
const settingsForm = document.querySelector('#settings-form');
const categoryForm = document.querySelector('#category-form');
const detailsEditor = productForm ? productEditor(productForm) : null;
const filterSearch = document.querySelector('#filter-products');
const filterCategory = document.querySelector('#filter-category');
const filterVisibility = document.querySelector('#filter-visibility');
let categories = [];
let products = [];
let categoryEditing = null;
const formatPrice = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const statusLabels = {
  pending: 'In attesa di pagamento', paid: 'Pagato', preparing: 'In preparazione',
  shipped: 'Spedito', expired: 'Scaduto',
};

let editing = null;
let previewUrl = '';
const imageFileTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
const uploadedPrefix = '/api/storefront/images/';

async function request(body, resource = section) {
  const response = await fetch('/admin?dati=' + resource, body === undefined ? {} : {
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
  for (const name of ['sku', 'name', 'description', 'stock']) {
    productForm.elements[name].value = product?.[name] ?? '';
  }
  productForm.elements.imageUrl.value = product?.imageUrl?.startsWith('https://') ? product.imageUrl : '';
  productForm.elements.price.value = product ? (product.price / 100).toFixed(2) : '';
  productForm.elements.active.checked = product?.active ?? false;
  productForm.querySelector("#demo-editor-note").hidden = !product?.isDemo;
  detailsEditor.load(product, categories);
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

function productLabel(product) {
  const label = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = product.name;
  const meta = document.createElement('small');
  meta.className = 'product-table-meta';
  meta.textContent = [product.brand, categoryTree(categories).label(product.categoryId) || product.category].filter(Boolean).join(' · ');
  label.append(name, meta);
  return label;
}

function showStock(product, variant) {
  const row = records.insertRow();
  cell(row, variant?.sku ?? product.sku);
  const title = productLabel(product);
  if (variant) {
    const choices = document.createElement('small');
    choices.className = 'product-table-meta';
    choices.textContent = variant.options.map(({ label, value }) => label + ': ' + value).join(' · ');
    title.append(choices);
  }
  cell(row, title);
  const input = document.createElement('input');
  Object.assign(input, { type: 'number', min: 0, max: 999999, step: 1, required: true, value: variant?.stock ?? product.stock });
  input.setAttribute('aria-label', 'Disponibilità ' + (variant?.sku ?? product.sku));
  const container = document.createElement('div');
  container.className = 'stock';
  container.append(input, button('Salva', control => {
    if (input.reportValidity()) save(control, { id: product.id, variantId: variant?.id, version: product.version, stock: input.valueAsNumber });
  }));
  cell(row, container);
}

function showProduct(product) {
  const variants = product.usesVariants ? product.variants.filter(variant => variant.active) : [];
  if (section === 'magazzino') {
    if (product.usesVariants) variants.forEach(variant => showStock(product, variant));
    else showStock(product);
    return;
  }
  const row = records.insertRow();
  cell(row, product.sku);
  cell(row, productLabel(product));
  const prices = variants.map(variant => variant.price ?? product.price);
  const minimum = prices.length ? Math.min(...prices) : product.price;
  cell(row, prices.some(value => value !== minimum) ? 'Da ' + price(minimum) : price(minimum));
  cell(row, product.usesVariants ? variants.reduce((sum, variant) => sum + variant.stock, 0) : product.stock);
  cell(row, [product.active ? 'Pubblicato' : 'Bozza', product.isDemo ? 'Demo' : ''].filter(Boolean).join(' · '));
  cell(row, button('Modifica', () => edit(product)));
}

function renderProducts() {
  records.replaceChildren();
  const search = catalogSearchKey(filterSearch.value.trim());
  const category = Number(filterCategory.value);
  const visibility = filterVisibility.value;
  const tree = categoryTree(categories);
  const filtered = products.filter(product => {
    if (category) {
      const legacy = !product.categoryId && categories.filter(item => catalogSearchKey(item.name) === catalogSearchKey(product.category));
      const id = product.categoryId || (legacy?.length === 1 ? legacy[0].id : null);
      if (!tree.contains(id, category)) return false;
    }
    if (visibility === 'demo' && !product.isDemo) return false;
    if (visibility === 'live' && !product.active) return false;
    if (visibility === 'draft' && product.active) return false;
    const text = [product.sku, product.name, product.brand, product.category, ...product.variants.map(item => item.sku)].join(' ');
    return !search || catalogSearchKey(text).includes(search);
  });
  for (const product of filtered) showProduct(product);
  return records.rows.length ? '' : products.length ? 'Nessun prodotto corrisponde ai filtri.' : 'Nessun prodotto inserito.';
}

function editCategory(category = null) {
  categoryEditing = category;
  categoryForm.reset();
  categoryForm.elements.name.value = category?.name ?? '';
  fillCategories(categoryForm.elements.parentId, categories, category?.parentId, 'Reparto principale', category?.id);
  categoryForm.hidden = false;
  categoryForm.elements.name.focus();
}

function showCategories() {
  const tree = categoryTree(categories);
  records.replaceChildren();
  for (const category of tree.ordered) {
    const row = records.insertRow();
    cell(row, tree.label(category.id));
    cell(row, button('Modifica', () => editCategory(category)));
  }
  return categories.length ? '' : 'Nessuna categoria inserita.';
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
  if (filterSearch) {
    [products, categories] = await Promise.all([request(), request(undefined, 'categorie')]);
    fillCategories(filterCategory, categories, filterCategory.value, 'Tutte le categorie');
    const add = document.querySelector('#add');
    if (add) add.disabled = false;
    return renderProducts();
  }
  const data = await request();
  if (categoryForm) {
    categories = data;
    document.querySelector('#add-category').disabled = false;
    return showCategories();
  }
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
  for (const record of data) showOrder(record);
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
        ...detailsEditor.values(),
        id: product?.id,
        version: product?.version,
        price: Math.round(Number(data.price) * 100),
        stock: Number(data.stock ?? product?.stock ?? 0),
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

if (filterSearch) {
  for (const filter of [filterSearch, filterCategory, filterVisibility]) {
    filter.addEventListener('input', () => { feedback.textContent = renderProducts(); });
  }
}

if (categoryForm) {
  const add = document.querySelector('#add-category');
  const close = () => { categoryForm.hidden = true; categoryEditing = null; add.focus(); };
  add.onclick = () => editCategory();
  document.querySelector('#cancel-category').onclick = close;
  categoryForm.addEventListener('submit', event => {
    event.preventDefault();
    save(event.submitter, {
      id: categoryEditing?.id,
      name: categoryForm.elements.name.value,
      parentId: Number(categoryForm.elements.parentId.value) || null,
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
