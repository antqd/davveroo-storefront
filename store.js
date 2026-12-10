import { account, refreshAccount, renderAccount } from "./account.js";
import { catalogView, offers, shownPrice, variantLabel } from "./shop-filters.js";

const $ = selector => document.querySelector(selector);
const currency = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
const cash = cents => currency.format(cents / 100);
const esc = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

const glyphs={search:'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',bag:'<path d="M5 8h14l2 13H3zM9 10V6a3 3 0 0 1 6 0v4"/>',heart:'<path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',box:'<path d="m12 3 8 4v10l-8 4-8-4V7zM4 7l8 5 8-5M12 12v9"/>',head:'<path d="M4 15v-3a8 8 0 1 1 16 0v3M4 13h3v6H4zM17 13h3v6h-3z"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',shield:'<path d="M12 2 4 6v6c0 5 8 10 8 10s8-5 8-10V6zM8 12l3 3 5-6"/>'};
Object.assign(glyphs, {
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18m-13 5h3"/>',
  truck: '<path d="M3 5h12v12H3zm12 4h3l3 4v4h-6"/><path d="M3 17h3m3 0h8"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
});
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[k]||"")+'</svg>'}
document.querySelectorAll("[data-icon]").forEach(el=>el.insertAdjacentHTML("afterbegin",icon(el.dataset.icon)));
const main = $("#main");
const dialog = $("#cart");
const store = { products: [], categories: [], byId: new Map(), checkoutEnabled: false, shippingPrice: 0, shippingCountries: [], loading: true };
const cartKey = "davveroo-store-cart";
const favoriteKey = "davveroo-store-favorites";

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

const savedCart = read(cartKey, {});
const cartKeyPattern = /^[1-9]\d*(?::[1-9]\d*)?$/;
const cart = new Map(Object.entries(savedCart).filter(([id, quantity]) =>
  cartKeyPattern.test(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= 20));
const savedFavorites = read(favoriteKey, []);
const favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites.filter(Number.isInteger) : []);
let toastTimer;
let attempt = read("davveroo-store-checkout", null);
let checkoutBusy = false;
let orderStatus = null;
let checkoutMessage = "";
let filtersOpen = false;
let orderTimer;
const paidStatuses = new Set(["paid", "preparing", "shipped"]);
const regions = new Intl.DisplayNames(["it"], { type: "region" });
const dateFormat = new Intl.DateTimeFormat("it-IT", { dateStyle: "long", timeZone: "Europe/Rome" });

async function api(action = "", body) {
  const response = await fetch("/api/shop" + action, body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}

function toast(message) {
  const status = $("#toast");
  status.textContent = message;
  status.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { status.hidden = true; }, 2500);
}

function tile(product) {
  const image = product.imageUrl ? '<img src="' + esc(product.imageUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">'
    : '<span aria-hidden="true">' + icon("box") + '</span>';
  return '<div class="tile-art product-image">' + image + '</div>';
}

function productCard(product, matching) {
  const { id, name, category, brand } = product;
  const variants = matching ?? offers(product);
  const available = variants.some(variant => variant.stock > 0);
  const price = shownPrice(product, variants);
  const matchingChoice = matching?.length === 1 && matching[0].id ? "?variant=" + matching[0].id : "";
  const productUrl = "#/product/" + id + matchingChoice;
  const control = product.isDemo
    ? '<a class="btn outline" href="' + productUrl + '">Vedi scheda</a>'
    : product.usesVariants
    ? '<a class="btn outline" href="' + productUrl + '">Vedi varianti</a>'
    : '<button type="button" class="btn outline" data-add="' + id + '" ' + (available ? '' : 'disabled') + '>' +
      (available ? 'Aggiungi' : 'Esaurito') + '</button>';
  return '<article class="card"><a href="' + productUrl + '" aria-label="Dettagli: ' + esc(name) + '">' + tile(product) + '</a>' +
    (product.isDemo ? '<span class="demo-badge">Demo</span>' : '') +
    '<button type="button" class="icon favorite" data-favorite="' + id + '" aria-label="Preferiti: ' + esc(name) +
    '" aria-pressed="' + favorites.has(id) + '">' + icon("heart") + '</button><div class="card-body"><div class="eyebrow">' +
    esc([brand, category].filter(Boolean).join(" · ")) + '</div><a href="' + productUrl + '">' +
    esc(name) + '</a><div class="card-price"><span>' + (price.range ? 'Da ' : '') + cash(price.value) +
    '</span>' + control + '</div></div></article>';
}

function grid(products) {
  return '<div class="grid">' + products.map(entry => productCard(entry.product ?? entry, entry.offers)).join("") + '</div>';
}

function pageHead(title, description = '') {
  return '<div class="pagehead"><div class="wrap"><h1>' + esc(title) + '</h1>' +
    (description ? '<p>' + esc(description) + '</p>' : '') + '</div></div>';
}

function home() {
  const featured = [...store.products.filter(product => !product.isDemo), ...store.products.filter(product => product.isDemo)].slice(0, 4);
  return '<section class="hero"><div class="wrap"><img src="/hero.svg" width="820" height="570" alt=""><div class="hero-copy">' +
    '<h1>Tutto quello<br>che cerchi.<span>Davveroo.</span></h1><p>Dalla tecnologia per la tua scrivania agli accessori per la casa.</p>' +
    '<a class="btn light" href="#/shop">Sfoglia il catalogo <span>↗</span></a></div></div></section>' +
    '<section class="wrap section"><div class="section-head"><h2>Prodotti in evidenza</h2></div>' +
    (featured.length ? grid(featured) : '<p>Il catalogo è in aggiornamento.</p>') + '</section>';
}

function catalogUrl(params) {
  return '#/shop' + (params.size ? '?' + params : '');
}

function newCategoryUrl(params, id, legacy) {
  const next = new URLSearchParams(params);
  next.delete("cat");
  next.delete("category");
  if (id) next.set("cat", id);
  if (legacy) next.set("category", legacy);
  return catalogUrl(next);
}

function facetChoice(group, value, selected) {
  const checked = selected.get(group.key)?.has(value.value);
  return '<label class="facet-choice"><input type="checkbox" name="' + esc(group.key) + '" value="' +
    esc(value.value) + '" ' + (checked ? 'checked' : '') + '><span>' + esc(value.label) +
    '</span><small aria-label="' + value.count + ' prodotti">' + value.count + '</small></label>';
}

function activeFacets(params, view) {
  function chip(label, keys, value) {
    const next = new URLSearchParams(params);
    for (const key of keys) {
      if (value !== undefined) next.delete(key, value);
      else next.delete(key);
    }
    return '<a href="' + esc(catalogUrl(next)) + '" aria-label="Rimuovi filtro ' + esc(label) + '">' +
      esc(label) + ' ' + icon("close") + '</a>';
  }
  const labels = [];
  for (const [key, values] of view.selected) {
    const group = view.facets.find(item => item.key === key);
    for (const value of values) {
      const shown = group?.values.find(item => item.value === value)?.label ?? value;
      const label = (group?.name ?? key.slice(2)) + ': ' + shown;
      const original = params.getAll(key).find(entry => entry.trim().normalize('NFC').toLocaleLowerCase('it') === value) ?? value;
      labels.push(chip(label, [key], original));
    }
  }
  if (params.get("stock") === "1") labels.push(chip("Solo disponibili", ["stock"]));
  if (params.has("min") || params.has("max")) {
    const minimum = params.get("min");
    const maximum = params.get("max");
    const range = [minimum && "da " + minimum + " €", maximum && "fino a " + maximum + " €"].filter(Boolean).join(" ");
    labels.push(chip("Prezzo " + range, ["min", "max"]));
  }
  return labels.length ? '<div class="facet-active" aria-label="Filtri attivi">' + labels.join("") + '</div>' : '';
}

function shop(params) {
  const view = catalogView(store.products, store.categories, params);
  const { results, facets, selected, activeCategory, legacyCategory, query, tree } = view;
  const sort = params.get("sort") || "new";
  const currentTitle = activeCategory?.name || legacyCategory || 'Catalogo';
  const reset = new URLSearchParams(params);
  for (const key of [...reset.keys()]) if (key.startsWith('f:') || ['min', 'max', 'stock'].includes(key)) reset.delete(key);
  const applied = [...selected.values()].reduce((count, values) => count + values.size, 0) +
    ['min', 'max', 'stock'].filter(key => params.has(key)).length;
  const catLinks = [
    '<a href="' + esc(newCategoryUrl(params)) + '"' + (!activeCategory && !legacyCategory ? ' aria-current="page"' : '') + '>Tutte le categorie</a>',
    ...view.categories.map(category => '<a href="' + esc(newCategoryUrl(params, category.id)) + '" title="' +
      esc(tree.label(category.id)) + '"' + (category.id === activeCategory?.id ? ' aria-current="page"' : '') + '>' +
      ' '.repeat(Math.max(0, tree.path(category.id).length - 1)) + esc(category.name) + '</a>'),
    ...view.legacy.map(name => '<a href="' + esc(newCategoryUrl(params, null, name)) + '"' +
      (name === legacyCategory ? ' aria-current="page"' : '') + '>' + esc(name) + '</a>'),
  ].join("");
  const priceFields = '<fieldset class="facet-price"><legend>Prezzo</legend><div><label>Da (€)<input name="min" type="number" step="0.01" min="0" max="99999.99" value="' +
    esc(params.get("min") || "") + '"></label><label>A (€)<input name="max" type="number" step="0.01" min="0" max="99999.99" value="' +
    esc(params.get("max") || "") + '"></label></div><button class="btn outline" type="submit">Applica prezzo</button><small id="facet-price-error" role="status"></small></fieldset>';
  const checkbox = '<label class="facet-choice"><input type="checkbox" name="stock" value="1" ' +
    (params.get("stock") === "1" ? 'checked' : '') + '><span>Solo disponibili</span></label>';
  const groups = facets.map(group => '<fieldset class="facet-group"><legend>' + esc(group.name) + '</legend><div class="facet-options">' +
    group.values.map(value => facetChoice(group, value, selected)).join("") + '</div></fieldset>').join("");
  const refined = applied ? '<a class="facet-reset" href="' + esc(catalogUrl(reset)) + '">Azzera filtri</a>' : '';
  return pageHead(query ? 'Risultati per “' + query + '”' : currentTitle) +
    '<div class="wrap catalog catalog-faceted"><aside class="filters facet-panel" aria-label="Filtri"><button type="button" id="facet-toggle" class="btn outline" aria-expanded="' +
    filtersOpen + '" aria-controls="facet-body">Filtri' + (applied ? ' (' + applied + ')' : '') + '</button><div id="facet-body" data-open="' + filtersOpen +
    '"><div class="facet-heading"><h2>Filtri</h2>' + refined + '</div><nav class="facet-category" aria-label="Categorie">' + catLinks +
    '</nav><form id="catalog-filters">' + checkbox + priceFields + groups + '</form><button type="button" class="btn" id="show-filter-results">Mostra ' +
    results.length + (results.length === 1 ? ' prodotto' : ' prodotti') + '</button></div></aside><section id="catalog-results" aria-label="Risultati" tabindex="-1"><div class="toolbar">' +
    '<span>' + results.length + (results.length === 1 ? ' prodotto' : ' prodotti') + '</span><label>Ordina <select id="sort">' +
    [["new", "Novità"], ["asc", "Prezzo crescente"], ["desc", "Prezzo decrescente"]].map(([value, name]) =>
      '<option value="' + value + '" ' + (sort === value ? 'selected' : '') + '>' + name + '</option>').join("") +
    '</select></label></div>' + activeFacets(params, view) + (results.length ? grid(results) : '<div class="empty"><h2>Nessun prodotto trovato</h2>' +
    '<a class="btn outline" href="#/shop">Mostra tutto</a></div>') + '</section></div>';
}

function bindFilters(params) {
  const form = $("#catalog-filters");
  if (!form) return;
  const toggle = $("#facet-toggle");
  function showFilters(open) {
    filtersOpen = open;
    toggle.setAttribute("aria-expanded", String(open));
    $("#facet-body").dataset.open = String(open);
  }
  toggle.addEventListener("click", () => showFilters(!filtersOpen));
  $("#show-filter-results").addEventListener("click", () => {
    showFilters(false);
    $("#catalog-results").focus({ preventScroll: true });
    $("#catalog-results").scrollIntoView({ block: "start" });
  });

  function applyFilters(control) {
    const { min, max } = form.elements;
    if (min.value && max.value && min.valueAsNumber > max.valueAsNumber) {
      $("#facet-price-error").textContent = "Il prezzo minimo deve essere inferiore al massimo.";
      max.focus();
      return;
    }
    const next = new URLSearchParams(params);
    for (const key of [...next.keys()]) if (key.startsWith("f:") || ["stock", "min", "max"].includes(key)) next.delete(key);
    for (const [name, value] of new FormData(form)) if (value) next.append(name, value);
    history.pushState(null, "", catalogUrl(next));
    render();
    if (control?.type === "checkbox") {
      const checkboxes = $("#catalog-filters")?.querySelectorAll('input[type="checkbox"]') ?? [];
      [...checkboxes].find(input => input.name === control.name && input.value === control.value)?.focus();
    }
  }

  form.addEventListener("change", event => { if (event.target.type === "checkbox") applyFilters(event.target); });
  form.addEventListener("submit", event => { event.preventDefault(); applyFilters(); });
}

function detail(product, params) {
  const variants = offers(product);
  const requested = Number(params.get("variant"));
  const chosen = product.usesVariants ? variants.find(variant => variant.id === requested) :
    variants[0];
  const automatic = product.usesVariants && !requested && variants.length === 1 ? variants[0] : null;
  const selection = chosen ?? automatic;
  const basePrice = shownPrice(product);
  const displayed = selection ? cash(selection.price) : (basePrice.range ? 'Da ' : '') + cash(basePrice.value);
  const inStock = selection ? selection.stock > 0 : variants.some(variant => variant.stock > 0);
  const options = product.usesVariants ? '<label class="variant-choice">Variante<select id="choose-variant" aria-label="Variante">' +
    '<option value="">Seleziona un’opzione</option>' + variants.map(variant =>
      '<option value="' + variant.id + '"' + (selection?.id === variant.id ? ' selected' : '') + '>' +
      esc(variantLabel(variant)) + (variant.stock ? ' · ' + cash(variant.price) : ' · Esaurita') + '</option>').join("") + '</select></label>' : '';
  const category = product.categoryId ? '#/shop?cat=' + product.categoryId : '#/shop?category=' + encodeURIComponent(product.category);
  const details = [
    product.brand && ['Marchio', product.brand],
    product.audiences?.length && ['Pubblico', product.audiences.join(', ')],
    ...(product.attributes ?? []).map(item => [item.label, item.values.join(', ')]),
  ].filter(Boolean);
  const features = details.length ? '<dl class="product-specifications">' + details.map(([name, value]) =>
    '<div><dt>' + esc(name) + '</dt><dd>' + esc(value) + '</dd></div>').join("") + '</dl>' : '';
  const status = product.isDemo ? 'Prodotto dimostrativo. L’acquisto non è disponibile.' : inStock ? 'Disponibile' : 'Esaurito';
  const buy = product.isDemo ? '' : '<button class="btn" data-add="' + lineKey(product.id, selection?.id) +
    '" ' + (inStock && selection ? '' : 'disabled') + '>Aggiungi al carrello</button>';
  return '<div class="wrap product-detail">' + tile(product) + '<div><a class="text-link" href="' + esc(category) + '">← ' +
    esc(product.category) + '</a><h1>' + esc(product.name) + '</h1><p>' + esc(product.description) + '</p>' + features +
    '<strong class="price-lg">' + displayed + '</strong>' + options + '<p class="' +
    (product.isDemo ? 'demo-note' : 'muted') + '">' + status + '</p><div class="product-actions">' + buy +
    '<button class="btn outline" data-favorite="' + product.id + '" aria-pressed="' +
    favorites.has(product.id) + '">' + (favorites.has(product.id) ? 'Rimuovi dai preferiti' :
      'Salva nei preferiti') + '</button></div></div></div>';
}

function lineKey(id, variantId) {
  return variantId ? id + ':' + variantId : String(id);
}

function cartProduct(key) {
  const [id, variantId] = key.split(':').map(Number);
  const product = store.byId.get(id);
  if (!product || product.isDemo) return null;
  if (!product.usesVariants) return variantId ? null : product;
  const variant = offers(product).find(item => item.id === variantId);
  return variant ? { ...product, price: variant.price, stock: variant.stock, optionTitle: variantLabel(variant), variantId } : null;
}

function cartLines() {
  const lines = [];
  for (const [key, quantity] of cart) {
    const product = cartProduct(key);
    if (product) lines.push({ key, product, quantity });
  }
  return lines;
}

function updateCart() {
  const lines = cartLines();
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  $("#cart-count").textContent = count;
  $("#open-cart").setAttribute("aria-label", "Apri carrello, " + count + " articoli");
  $("#cart-content").innerHTML = lines.length ?
    '<div class="cart-list">' + lines.map(({ key, product, quantity }) => '<div class="cart-line">' + tile(product) +
      '<div><a href="#/product/' + product.id + '" data-dismiss>' + esc(product.name) + '</a>' + (product.optionTitle ? '<small class="cart-option">' + esc(product.optionTitle) + '</small>' : '') + '<div class="quantity">' +
      '<button data-quantity="-1" data-id="' + key + '" aria-label="Diminuisci quantità">−</button><span>' + quantity +
      '</span><button data-quantity="1" data-id="' + key + '" aria-label="Aumenta quantità" ' +
      (quantity >= Math.min(product.stock, 20) ? 'disabled' : '') + '>+</button></div></div><b>' +
      cash(product.price * quantity) + '</b></div>').join("") + '</div><div class="cart-foot"><div><strong>Subtotale</strong><strong>' +
    cash(subtotal(lines)) + '</strong></div><a href="#/checkout" data-dismiss class="btn">Vai al riepilogo</a></div>' :
    '<div class="cart-list"><h3>Il carrello è vuoto</h3></div><div class="cart-foot"><a href="#/shop" data-dismiss class="btn">Esplora il catalogo</a></div>';
}

function subtotal(lines) {
  return lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
}

function currentRoute() {
  const [path, query] = location.hash.slice(1).split("?");
  return { path, params: new URLSearchParams(query) };
}

function changeCart(key, delta) {
  const product = cartProduct(key);
  if (!product || checkoutBusy) return false;
  const before = cart.get(key) || 0;
  if (!before && delta > 0 && cart.size >= 30) return false;
  const after = delta < 0
    ? Math.max(0, before + delta)
    : Math.max(before, Math.min(20, product.stock, before + delta));
  if (before === after) return false;
  if (after) cart.set(key, after);
  else cart.delete(key);
  persist(cartKey, Object.fromEntries(cart));
  updateCart();
  if (currentRoute().path === "/checkout") render();
  return true;
}

function checkoutLink() {
  return '<a class="order-back" href="#/shop">' + icon("back") + 'Continua gli acquisti</a>';
}

function orderLayout(head, content) {
  return '<div class="order-page"><div class="wrap order-wrap">' + checkoutLink() + head + content + '</div></div>';
}

function orderAmounts(products, shipping, total, totalLabel) {
  return '<dl class="order-amounts"><div><dt>Subtotale prodotti</dt><dd>' + cash(products) +
    '</dd></div><div><dt>Spedizione standard</dt><dd>' + (shipping === null ? 'Da confermare' : shipping ? cash(shipping) : 'Gratuita') +
    '</dd></div><div class="order-total"><dt>' + totalLabel + '<small>IVA inclusa</small></dt><dd>' +
    cash(total) + '</dd></div></dl>';
}

function checkoutItem({ key, product, quantity }) {
  const { id, name, category, price, stock } = product;
  const label = esc(name);
  return '<li class="order-item"><a class="order-thumbnail" href="#/product/' + id + '" aria-label="Scheda di ' + label + '">' +
    tile(product) + '</a><div class="order-item-info"><p>' + esc(category) + '</p><a href="#/product/' + id + '">' +
    label + "</a>" + (product.optionTitle ? '<span>' + esc(product.optionTitle) + '</span>' : '') + '<span>' + cash(price) + ' / unità</span></div><div class="order-item-actions">' +
    '<div class="order-stepper" role="group" aria-label="Quantità di ' + label + '"><button type="button" data-id="' + key +
    '" data-quantity="-1" aria-label="Diminuisci quantità di ' + label + '" ' + (quantity <= 1 || checkoutBusy ? 'disabled' : '') +
    '>−</button><span aria-live="polite">' + quantity + '</span><button type="button" data-id="' + key +
    '" data-quantity="1" aria-label="Aumenta quantità di ' + label + '" ' + (quantity >= Math.min(stock, 20) || checkoutBusy ? 'disabled' : '') +
    '>+</button></div><button class="order-remove" type="button" data-remove="' + key + '" aria-label="Rimuovi ' + label + '" ' +
    (checkoutBusy ? 'disabled' : '') + '>' + icon("trash") + '<span>Rimuovi</span></button></div><strong class="order-line-total">' +
    cash(price * quantity) + '</strong></li>';
}

function orderHelp() {
  return '<aside class="order-help">' + icon("head") + '<div><strong>Hai bisogno di aiuto?</strong>' +
    '<a href="mailto:info@davveroo.it">Scrivici a info@davveroo.it</a></div></aside>';
}

function checkout() {
  const lines = cartLines();
  const head = '<h1 class="order-title">Riepilogo ordine</h1>';
  const message = '<p class="order-notice" id="checkout-message" role="status"' + (checkoutMessage ? '' : ' hidden') + '>' +
    esc(checkoutMessage) + '</p>';
  if (!lines.length) {
    return orderLayout(head, message + '<section class="order-state order-panel"><span class="order-state-icon">' +
      icon("bag") + '</span><h2>Il carrello è vuoto</h2><p>Aggiungi un prodotto per preparare il tuo ordine.</p>' +
      '<a class="btn" href="#/shop">Esplora il catalogo ' + icon("arrow") + '</a></section>');
  }
  const count = lines.reduce((sum, item) => sum + item.quantity, 0);
  const items = subtotal(lines);
  const shipping = store.checkoutEnabled ? store.shippingPrice : null;
  const destinations = Array.isArray(store.shippingCountries)
    ? store.shippingCountries.map(code => regions.of(code)).join(", ") : "";
  const payment = store.checkoutEnabled
    ? '<button id="pay" type="button" class="btn order-pay"' + (checkoutBusy ? ' disabled aria-busy="true"' : '') + '>' +
      (checkoutBusy ? 'Apertura pagamento…' : 'Prosegui al pagamento') + icon("arrow") + '</button>' +
      '<p class="order-payment-note">' + icon("shield") + 'Indirizzo e pagamento con carta su Stripe</p>'
    : '<p class="order-status-note">' + icon("clock") + 'Gli acquisti online saranno disponibili a breve.</p>';
  const signIn = !store.checkoutEnabled || !account.ready ? '' : account.customer
    ? '<p class="order-payment-note">' + icon("person") + '<span>Ordine associato al tuo <a href="#/account">account</a></span></p>'
    : '<p class="order-payment-note">' + icon("person") + '<span><a href="#/account?ritorno=checkout">Accedi</a> per ritrovare l’ordine nel tuo account.</span></p>';
  return orderLayout(head, message + '<div class="order-layout"><section class="order-panel order-products" aria-labelledby="items-title">' +
    '<div class="order-panel-heading"><h2 id="items-title">Prodotti nel carrello</h2><span>' +
    count + (count === 1 ? ' articolo' : ' articoli') + '</span></div><ul class="order-items">' + lines.map(checkoutItem).join("") +
    '</ul></section><div class="order-side"><section class="order-panel order-totals" aria-labelledby="totals-title">' +
    '<h2 id="totals-title">Totale ordine</h2>' + orderAmounts(items, shipping, items + (shipping ?? 0), shipping === null ? "Totale parziale" : "Totale") + payment +
    (destinations && store.checkoutEnabled ? '<p class="order-shipping-note">' + icon("truck") + '<span>Consegna in ' + esc(destinations) + '</span></p>' : '') +
    signIn + '</section>' + orderHelp() + '</div></div>');
}

async function startCheckout() {
  if (checkoutBusy) return;
  checkoutBusy = true;
  checkoutMessage = "";
  render();
  try {
    const lines = cartLines();
    const items = lines.map(({ product, quantity }) => ({ id: product.id, variantId: product.variantId, quantity }));
    const quote = { shippingPrice: store.shippingPrice, prices: lines.map(({ product }) => product.price) };
    const signature = JSON.stringify({ items, quote });
    if (!attempt || attempt.signature !== signature) {
      attempt = { id: crypto.randomUUID(), signature, items };
      persist("davveroo-store-checkout", attempt);
    }
    const result = await api("?action=checkout", { id: attempt.id, items, quote });
    const target = new URL(result.url);
    if (target.origin !== "https://checkout.stripe.com") throw new Error("Indirizzo di pagamento non valido.");
    location.assign(target.href);
    return;
  } catch (error) {
    checkoutMessage = error.message || "Pagamento non disponibile. Riprova.";
    if (error.status === 401) {
      account.customer = null;
      attempt = null;
      persist("davveroo-store-checkout", null);
    }
    if (error.status === 409) {
      attempt = null;
      persist("davveroo-store-checkout", null);
      await loadCatalog();
    }
  }
  checkoutBusy = false;
  render();
  $("#checkout-message")?.scrollIntoView({ block: "nearest" });
}

function clearPurchasedItems(reference) {
  if (!reference || attempt?.id !== reference) return;
  for (const { id, variantId, quantity } of attempt.items) {
    const key = lineKey(id, variantId);
    const remaining = (cart.get(key) || 0) - quantity;
    if (remaining > 0) cart.set(key, remaining);
    else cart.delete(key);
  }
  attempt = null;
  persist("davveroo-store-checkout", null);
  persist(cartKey, Object.fromEntries(cart));
  updateCart();
}

async function checkOrder(state) {
  if (state.loading) return;
  state.loading = true;
  state.error = false;
  render();
  try {
    const result = await api("?action=status&session=" + encodeURIComponent(state.session));
    state.order = result;
    if (paidStatuses.has(result.status)) clearPurchasedItems(result.reference);
    if (result.status === "pending" && state.retries < 4 && state === orderStatus) {
      state.retries++;
      orderTimer = setTimeout(() => {
        if (state === orderStatus && currentRoute().path === "/ordine") checkOrder(state);
      }, 3500);
    }
  } catch (error) { state.error = error.status === 404 ? "missing" : "unavailable"; }
  finally {
    state.loading = false;
    if (state === orderStatus && currentRoute().path === "/ordine") render();
  }
}

function confirmedOrder(order) {
  const statusText = {
    paid: ["Ordine confermato", "Il pagamento è stato ricevuto."],
    preparing: ["Ordine in preparazione", "Stiamo preparando gli articoli per la spedizione."],
    shipped: ["Ordine spedito", "Gli articoli hanno lasciato il magazzino."],
  }[order.status];
  const head = '<div class="order-confirm-head"><span class="order-state-icon is-confirmed">' + icon("check") +
    '</span><div><h1 class="order-title">' + statusText[0] + '</h1><p>' + statusText[1] + '</p></div></div>';
  if (!order.reference || !Array.isArray(order.items)) return orderLayout(head, orderHelp());
  const reference = '<dl class="order-reference"><div><dt>Numero ordine</dt><dd><code>' + esc(order.reference) +
    '</code></dd></div><div><dt>Data ordine</dt><dd>' + dateFormat.format(new Date(order.createdAt)) + '</dd></div>' +
    (order.tracking ? '<div><dt>Codice di tracciamento</dt><dd><code>' + esc(order.tracking) + '</code></dd></div>' : '') + '</dl>';
  const items = order.items.map(item => '<li class="receipt-item"><span>' + esc(item.name) +
    '<small>' + item.quantity + ' × ' + cash(item.price) + '</small></span><strong>' +
    cash(item.quantity * item.price) + '</strong></li>').join("");
  return orderLayout(head, '<div class="order-layout"><section class="order-panel order-products"><div class="order-panel-heading">' +
    '<h2>Dettagli ordine</h2></div>' + reference + '<ul class="order-items">' + items + '</ul></section><div class="order-side">' +
    '<section class="order-panel order-totals"><h2>Riepilogo pagamento</h2>' +
    orderAmounts(order.amount - order.shippingPrice, order.shippingPrice, order.amount, "Totale pagato") + '</section>' +
    orderHelp() + '</div></div>');
}

function orderPage(state) {
  if (paidStatuses.has(state.order?.status)) return confirmedOrder(state.order);
  let title = "Pagamento in verifica";
  let detail = "La pagina si aggiorna automaticamente mentre verifichiamo il tuo pagamento.";
  let action = '<button class="btn outline" type="button" id="refresh-order">Aggiorna stato</button>';
  if (!state.session || state.error === "missing") {
    title = "Ordine non trovato";
    detail = "Controlla di aver aperto il link di conferma corretto.";
    action = "";
  } else if (state.order?.status === "expired") {
    title = "Sessione di pagamento scaduta";
    detail = "Puoi riaprire il carrello e avviare un nuovo pagamento.";
    action = '<a class="btn" href="#/checkout">Torna al carrello ' + icon("arrow") + '</a>';
  } else if (state.error) {
    title = "Stato non disponibile";
    detail = "Riprova tra poco o contatta l’assistenza.";
  } else if (state.retries >= 4) {
    detail = "La conferma sta richiedendo più tempo. Puoi controllare di nuovo lo stato qui.";
  }
  if (state.loading) action = '<p class="order-loading" role="status">Verifica in corso…</p>';
  return orderLayout('<h1 class="order-title">' + title + '</h1>',
    '<div class="order-layout"><section class="order-panel order-state"><span class="order-state-icon">' + icon("clock") +
    '</span><p>' + detail + '</p>' + action + '</section>' + orderHelp() + '</div>');
}

function render() {
  const { path, params } = currentRoute();
  if (path === "/account" || path.startsWith("/account/")) {
    document.title = "Area clienti — Davveroo";
    renderAccount(main, path, params, render);
    return;
  }
  document.title = path === "/checkout" ? "Riepilogo ordine — Davveroo"
    : path === "/ordine" ? "Il tuo ordine — Davveroo" : "Davveroo — Il tuo nuovo negozio online";
  if (path === "/ordine") {
    const session = params.get("session");
    if (orderStatus?.session !== session) {
      clearTimeout(orderTimer);
      orderStatus = { session, retries: 0, loading: false };
      const state = orderStatus;
      if (session) queueMicrotask(() => { if (state === orderStatus) checkOrder(state); });
    }
    main.innerHTML = orderPage(orderStatus);
    $("#refresh-order")?.addEventListener("click", () => {
      clearTimeout(orderTimer);
      orderStatus.retries = 0;
      checkOrder(orderStatus);
    });
    return;
  }
  if (store.loading) { main.innerHTML = pageHead("Caricamento catalogo…"); return; }
  if (store.error) {
    main.innerHTML = pageHead("Negozio temporaneamente indisponibile") +
      '<div class="wrap section"><button class="btn" type="button" id="retry">Riprova</button></div>';
    $("#retry").onclick = loadCatalog;
    return;
  }
  if (!path || path === "/") main.innerHTML = home();
  else if (path === "/shop") main.innerHTML = shop(params);
  else if (path === "/checkout") main.innerHTML = checkout();
  else if (path === "/favorites") {
    const products = store.products.filter(product => favorites.has(product.id));
    main.innerHTML = pageHead("Preferiti") + '<div class="wrap section">' +
      (products.length ? grid(products) : '<p>Nessun preferito. <a href="#/shop">Sfoglia il catalogo</a></p>') + '</div>';
  } else {
    const product = path.startsWith("/product/") && store.byId.get(Number(path.slice(9)));
    main.innerHTML = product ? detail(product, params) : pageHead("Pagina non trovata");
  }
  $("#sort")?.addEventListener("change", event => {
    params.set("sort", event.target.value);
    location.hash = "/shop?" + params;
  });
  bindFilters(params);
  $("#choose-variant")?.addEventListener("change", event => {
    if (event.target.value) params.set("variant", event.target.value);
    else params.delete("variant");
    history.replaceState(null, "", "#" + path + (params.size ? "?" + params : ""));
    render();
    $("#choose-variant").focus();
  });
  $("#pay")?.addEventListener("click", startCheckout);
}

async function loadCatalog() {
  store.loading = true;
  store.error = false;
  render();
  try {
    const data = await api();
    Object.assign(store, data, { byId: new Map(data.products.map(product => [product.id, product])) });
    let revised = false;
    for (const [key, quantity] of cart) {
      const offer = cartProduct(key);
      const available = offer?.stock || 0;
      const held = offer && attempt?.items?.some(item => lineKey(item.id, item.variantId) === key && item.quantity === quantity);
      if (available >= quantity || held) continue;
      if (available) cart.set(key, available);
      else cart.delete(key);
      revised = true;
    }
    if (revised) {
      persist(cartKey, Object.fromEntries(cart));
      toast("Il carrello è stato aggiornato in base alla disponibilità.");
    }
  } catch { store.error = true; }
  finally {
    store.loading = false;
    updateCart();
    if (!currentRoute().path.startsWith("/account")) render();
  }
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-add],[data-quantity],[data-remove],[data-favorite],[data-dismiss]");
  if (!control) return;
  const { add, quantity, id, remove, favorite } = control.dataset;
  if (add) {
    const added = changeCart(add, 1);
    toast(added ? "Prodotto aggiunto al carrello" : "Il carrello ha raggiunto il limite per questo acquisto");
    if (!dialog.open) dialog.showModal();
  }
  if (quantity) {
    const scope = dialog.contains(control) ? dialog : main;
    changeCart(id, Number(quantity));
    const controls = [...scope.querySelectorAll('[data-id="' + id + '"][data-quantity]:not(:disabled)')];
    (controls.find(item => item.dataset.quantity === quantity) ?? controls[0] ?? scope.querySelector("a"))?.focus();
  }
  if (remove) {
    changeCart(remove, -(cart.get(remove) || 0));
    (main.querySelector(".order-remove") ?? main.querySelector(".order-back"))?.focus();
    toast("Prodotto rimosso dal carrello");
  }
  if (favorite) {
    const productId = Number(favorite);
    if (favorites.has(productId)) favorites.delete(productId);
    else favorites.add(productId);
    persist(favoriteKey, [...favorites]);
    render();
  }
  if (control.hasAttribute("data-dismiss")) dialog.close();
});

$("#search").addEventListener("submit", event => {
  event.preventDefault();
  const query = $("#query").value.trim();
  location.hash = query ? "/shop?" + new URLSearchParams({ q: query }) : "/shop";
});
$("#favorites").onclick = () => { location.hash = "/favorites"; };
$("#open-cart").onclick = () => { updateCart(); dialog.showModal(); };
$("#close-cart").onclick = () => dialog.close();
const menu = $("#mobile-nav");
$("#open-menu").onclick = () => {
  menu.hidden = !menu.hidden;
  $("#open-menu").setAttribute("aria-expanded", String(!menu.hidden));
};
window.addEventListener("hashchange", () => {
  menu.hidden = true;
  $("#open-menu").setAttribute("aria-expanded", "false");
  const { path } = currentRoute();
  if (path !== "/ordine") { clearTimeout(orderTimer); orderStatus = null; }
  render();
  if (path === "/checkout" || path === "/ordine" || path.startsWith("/account")) main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

window.addEventListener("pageshow", event => {
  if (event.persisted && currentRoute().path === "/checkout") {
    checkoutBusy = false;
    loadCatalog();
  }
});

async function initialize() {
  const [route, query] = location.hash.slice(1).split("?");
  const cancelled = new URLSearchParams(query).get("cancel");
  if (route === "/checkout" && cancelled && cancelled === attempt?.id) {
    try {
      const result = await api("?action=cancel", { id: cancelled });
      if (result.status === "expired") {
        attempt = null;
        persist("davveroo-store-checkout", null);
        checkoutMessage = "Pagamento annullato. I prodotti sono ancora nel carrello.";
      }
      history.replaceState(null, "", "#/checkout");
    } catch { checkoutMessage = "Impossibile aggiornare la sessione. Riprova tra poco o contatta l’assistenza."; }
  }
  updateCart();
  await loadCatalog();
}
refreshAccount().then(() => {
  const { path } = currentRoute();
  if (path.startsWith("/account") || path === "/checkout") render();
});
initialize();
