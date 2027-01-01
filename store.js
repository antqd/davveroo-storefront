import { refreshAccount, renderAccount } from "./account.js";
import { renderSeller } from "./seller.js";
import { catalogView, offers, shownPrice, variantLabel, listingSeller } from "./shop-filters.js";
import { bindMarketplaceDialogs, contactDialog, purchasePreview } from "./marketplace-flow.js";

const $ = selector => document.querySelector(selector);
const currency = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
const cash = cents => currency.format(cents / 100);
const esc = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

const glyphs = {
  search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  heart: '<path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  box: '<path d="m12 3 8 4v10l-8 4-8-4V7zM4 7l8 5 8-5M12 12v9"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  head: '<path d="M4 15v-3a8 8 0 1 1 16 0v3M4 13h3v6H4zM17 13h3v6h-3z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[k]||"")+'</svg>'}
document.querySelectorAll("[data-icon]").forEach(el=>el.insertAdjacentHTML("afterbegin",icon(el.dataset.icon)));
const main = $("#main");
const store = { products: [], categories: [], byId: new Map(), loading: true };
const favoriteKey = "davveroo-store-favorites";

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

const savedFavorites = read(favoriteKey, []);
const favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites.filter(Number.isInteger) : []);
let filtersOpen = false;
let orderStatus;
let orderTimer;
const paidStatuses = new Set(["paid", "preparing", "shipped"]);
const dateFormat = new Intl.DateTimeFormat("it-IT", { dateStyle: "long", timeZone: "Europe/Rome" });

function tile(product) {
  const image = product.imageUrl ? '<img src="' + esc(product.imageUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">'
    : '<span aria-hidden="true">' + icon("box") + '</span>';
  return '<div class="tile-art product-image">' + image + '</div>';
}

function productCard(product, matching) {
  const { id, name, category, brand } = product;
  const variants = matching ?? offers(product);
  const price = shownPrice(product, variants);
  const matchingChoice = matching?.length === 1 && matching[0].id ? "?variant=" + matching[0].id : "";
  const productUrl = "#/product/" + id + matchingChoice;
  const control = '<a class="btn outline" href="' + productUrl + '">Vedi annuncio</a>';
  return '<article class="card"><a href="' + productUrl + '" aria-label="Dettagli: ' + esc(name) + '">' + tile(product) + '</a>' +
    (product.isDemo ? '<span class="demo-badge">Demo</span>' : '') +
    '<button type="button" class="icon favorite" data-favorite="' + id + '" aria-label="Preferiti: ' + esc(name) +
    '" aria-pressed="' + favorites.has(id) + '">' + icon("heart") + '</button><div class="card-body"><div class="eyebrow">' +
    esc([brand, category, product.seller?.name].filter(Boolean).join(" · ")) + '</div><a href="' + productUrl + '">' +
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
    '<a class="btn light" href="#/shop">Esplora gli annunci <span>↗</span></a></div></div></section>' +
    '<section class="wrap section"><div class="section-head"><h2>Annunci in evidenza</h2></div>' +
    (featured.length && store.products.every(product => product.isDemo) ? '<p class="demo-note">Catalogo dimostrativo: gli annunci reali non sono ancora disponibili.</p>' : '') +
    (featured.length ? grid(featured) : '<p>Al momento non ci sono annunci.</p>') + '</section>';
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
  const currentTitle = activeCategory?.name || legacyCategory || 'Annunci';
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
    results.length + (results.length === 1 ? ' annuncio' : ' annunci') + '</button></div></aside><section id="catalog-results" aria-label="Risultati" tabindex="-1"><div class="toolbar">' +
    '<span>' + results.length + (results.length === 1 ? ' annuncio' : ' annunci') + '</span><label>Ordina <select id="sort">' +
    [["new", "Novità"], ["asc", "Prezzo crescente"], ["desc", "Prezzo decrescente"]].map(([value, name]) =>
      '<option value="' + value + '" ' + (sort === value ? 'selected' : '') + '>' + name + '</option>').join("") +
    '</select></label></div>' + activeFacets(params, view) +
    (store.products.length && store.products.every(product => product.isDemo) ? '<p class="demo-note">Catalogo dimostrativo: gli annunci reali non sono ancora disponibili.</p>' : '') +
    (results.length ? grid(results) : '<div class="empty"><h2>Nessun annuncio trovato</h2>' +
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
  const status = product.isDemo ? 'Annuncio dimostrativo.' : inStock ? 'Disponibile' : 'Non disponibile';
  const seller = listingSeller(product);
  const subject = product.name + (selection?.id ? ' · ' + variantLabel(selection) : '');
  const email = 'mailto:' + encodeURIComponent(seller?.email ?? '').replace(/%40/g, '@') + '?subject=';
  const availableContact = !product.isDemo && inStock && seller?.email;
  const contact = availableContact
    ? '<a class="btn" data-contact-kind="message" aria-haspopup="dialog" href="' + esc(email + encodeURIComponent('Annuncio Davveroo: ' + subject)) +
      '">Contatta il venditore</a><a class="btn outline" data-contact-kind="offer" aria-haspopup="dialog" href="' +
      esc(email + encodeURIComponent('Offerta per ' + subject) +
        '&body=' + encodeURIComponent('Ciao, ti propongo € ')) + '">Fai un’offerta</a>' : '';
  const sellerDetails = product.isDemo ? '<div class="flow-seller"><span class="flow-avatar" aria-hidden="true">D</span><div><strong>Annuncio dimostrativo</strong><small>Nessun venditore reale collegato</small></div></div>' : seller
    ? '<div class="flow-seller seller-contact"><span class="flow-avatar" aria-hidden="true">' + esc(seller.name.slice(0, 1).toUpperCase()) + '</span><div><strong>' + esc(seller.name) + '</strong>' +
      '<small>' + (availableContact ? 'Concorda prezzo, consegna e pagamento direttamente con il venditore.' : 'Annuncio non disponibile al momento.') + '</small></div></div>'
    : '<p class="muted" role="status">Contatto del venditore non ancora disponibile. Riprova più tardi.</p>';
  const purchase = '<section class="flow-purchase" aria-label="Acquisto e spedizione"><div class="flow-purchase-title"><h2>Acquisto e spedizione</h2><span class="flow-label">Non attivo</span></div>' +
    '<p>Per ora gli acquisti si concordano direttamente con il venditore. Pagamento integrato e tracciamento per i nuovi annunci non sono ancora disponibili.</p>' +
    '<button class="btn flow-full flow-buy-disabled" type="button" disabled>Acquista online</button>' +
    '<button class="btn outline flow-full" type="button" data-purchase-preview aria-haspopup="dialog">Vedi il percorso acquisto</button>' +
    '<a class="text-link flow-order-link" href="#/account">I miei ordini e tracciamento</a></section>';
  const favorite = '<button class="btn outline" data-favorite="' + product.id + '" aria-pressed="' +
    favorites.has(product.id) + '">' + (favorites.has(product.id) ? 'Rimuovi dai preferiti' :
      'Salva nei preferiti') + '</button>';
  const report = product.isDemo ? '' : '<p><a class="text-link" href="mailto:info@davveroo.it?subject=' +
    esc(encodeURIComponent('Segnalazione annuncio Davveroo #' + product.id)) + '">Segnala questo annuncio</a></p>';
  return '<article class="wrap product-detail marketplace-detail"><div class="listing-heading"><a class="text-link" href="' + esc(category) + '">← ' +
    esc(product.category) + '</a><div class="listing-title"><h1>' + esc(product.name) + '</h1><span class="listing-id">Annuncio #' + product.id + '</span></div></div>' +
    '<div class="listing-media">' + tile(product) + '</div>' +
    '<aside class="listing-sidebar"><div class="listing-action-card"><p class="eyebrow">Prezzo richiesto</p><strong class="price-lg">' + displayed + '</strong>' +
    options + '<p class="' + (product.isDemo ? 'demo-note' : 'listing-status') + '">' + status + '</p>' + sellerDetails +
    '<div class="product-actions">' + contact + favorite + '</div>' +
    (product.isDemo ? '<p class="flow-muted">Contatto e offerta disponibili soltanto per annunci reali.</p>' : '') + purchase + '</div></aside>' +
    '<div class="listing-copy"><section class="listing-description"><h2>Descrizione</h2><p>' + esc(product.description || 'Nessuna descrizione inserita.') + '</p></section>' +
    (features ? '<section class="listing-description"><h2>Caratteristiche</h2>' + features + '</section>' : '') +
    '<section class="listing-description"><h2>Consegna e ritiro</h2><p>Modalità e eventuali costi da concordare con il venditore. Non sono ancora previsti corrieri integrati.</p></section>' +
    report + '</div>' + (availableContact ? contactDialog(product, subject, displayed) : '') + purchasePreview(product, displayed) + '</article>';
}

function connectProductDialogs(product, params) {
  const variants = offers(product);
  const requested = Number(params.get("variant"));
  const selection = product.usesVariants ? variants.find(variant => variant.id === requested) ??
    (!requested && variants.length === 1 ? variants[0] : null) : variants[0];
  const basePrice = shownPrice(product);
  const displayed = selection ? cash(selection.price) : (basePrice.range ? 'Da ' : '') + cash(basePrice.value);
  const subject = product.name + (selection?.id ? ' · ' + variantLabel(selection) : '');
  bindMarketplaceDialogs(main, product, subject, displayed);
}

function currentRoute() {
  const [path, query] = location.hash.slice(1).split("?");
  return { path, params: new URLSearchParams(query) };
}

function orderBack() {
  return '<a class="order-back" href="#/shop">' + icon("back") + 'Torna agli annunci</a>';
}

function orderLayout(head, content) {
  return '<div class="order-page"><div class="wrap order-wrap">' + orderBack() + head + content + '</div></div>';
}

function orderAmounts(products, shipping, total, totalLabel) {
  return '<dl class="order-amounts"><div><dt>Subtotale prodotti</dt><dd>' + cash(products) +
    '</dd></div><div><dt>Spedizione standard</dt><dd>' + (shipping === null ? 'Da confermare' : shipping ? cash(shipping) : 'Gratuita') +
    '</dd></div><div class="order-total"><dt>' + totalLabel + '<small>IVA inclusa</small></dt><dd>' +
    cash(total) + '</dd></div></dl>';
}

function orderHelp() {
  return '<aside class="order-help">' + icon("head") + '<div><strong>Hai bisogno di aiuto?</strong>' +
    '<a href="mailto:info@davveroo.it">Scrivici a info@davveroo.it</a></div></aside>';
}

async function checkOrder(state) {
  if (state.loading) return;
  state.loading = true;
  state.error = false;
  render();
  try {
    const response = await fetch("/api/shop?action=status&session=" + encodeURIComponent(state.session));
    if (!response.ok) throw Object.assign(new Error(), { status: response.status });
    const result = await response.json();
    state.order = result;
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
    detail = "Puoi contattare direttamente un venditore dagli annunci.";
    action = '<a class="btn" href="#/shop">Esplora gli annunci ' + icon("arrow") + '</a>';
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
  if (path === "/vendi") {
    document.title = "Area venditori — Davveroo";
    renderSeller(main, loadCatalog);
    return;
  }
  document.title = "Davveroo — Annunci e offerte";
  if (path === "/ordine") {
    document.title = "Il tuo ordine — Davveroo";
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
  if (path === "/checkout") {
    main.innerHTML = pageHead("Annunci Davveroo", "Puoi concordare l’acquisto direttamente con il venditore.") +
      '<div class="wrap section"><a class="btn" href="#/shop">Esplora gli annunci</a> ' +
      '<a class="btn outline" href="#/account">Consulta gli ordini precedenti</a></div>';
    return;
  }
  if (store.loading) { main.innerHTML = pageHead("Caricamento catalogo…"); return; }
  if (store.error) {
    main.innerHTML = pageHead("Annunci temporaneamente indisponibili") +
      '<div class="wrap section"><button class="btn" type="button" id="retry">Riprova</button></div>';
    $("#retry").onclick = () => {
      loadCatalog();
      render();
    };
    return;
  }
  if (!path || path === "/") main.innerHTML = home();
  else if (path === "/shop") main.innerHTML = shop(params);
  else if (path === "/favorites") {
    const products = store.products.filter(product => favorites.has(product.id));
    main.innerHTML = pageHead("Preferiti") + '<div class="wrap section">' +
      (products.length ? grid(products) : '<p>Nessun preferito. <a href="#/shop">Esplora gli annunci</a></p>') + '</div>';
  } else {
    const product = path.startsWith("/product/") && store.byId.get(Number(path.slice(9)));
    main.innerHTML = product ? detail(product, params) : pageHead("Pagina non trovata");
    if (product) connectProductDialogs(product, params);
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
}

let catalogRevision = 0;
async function loadCatalog() {
  const revision = ++catalogRevision;
  store.loading = true;
  store.error = false;
  try {
    const response = await fetch("/api/shop");
    if (!response.ok) throw new Error();
    const { products, categories } = await response.json();
    if (revision !== catalogRevision) return;
    Object.assign(store, { products, categories, byId: new Map(products.map(product => [product.id, product])) });
  } catch {
    if (revision !== catalogRevision) return;
    store.error = true;
  }
  store.loading = false;
  const { path } = currentRoute();
  if (!path.startsWith("/account") && path !== "/vendi" && path !== "/ordine") render();
}

document.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (!favorite) return;
  const productId = Number(favorite.dataset.favorite);
  if (favorites.has(productId)) favorites.delete(productId);
  else favorites.add(productId);
  persist(favoriteKey, [...favorites]);
  render();
  main.querySelector('[data-favorite="' + productId + '"]')?.focus();
});

$("#search").addEventListener("submit", event => {
  event.preventDefault();
  const query = $("#query").value.trim();
  location.hash = query ? "/shop?" + new URLSearchParams({ q: query }) : "/shop";
});
$("#favorites").onclick = () => { location.hash = "/favorites"; };
const menu = $("#mobile-nav");
const menuButton = $("#open-menu");
function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
}

function skipToContent(event) {
  event.preventDefault();
  setMenu(false);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

$(".skip").addEventListener("click", skipToContent);
menuButton.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", event => {
  if (event.target.closest("a")?.hash === location.hash) skipToContent(event);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
window.addEventListener("hashchange", () => {
  setMenu(false);
  const { path } = currentRoute();
  render();
  if (path !== "/ordine") { clearTimeout(orderTimer); orderStatus = undefined; }
  if (path.startsWith("/account") || path === "/vendi" || path === "/ordine") main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

window.addEventListener("pageshow", event => {
  if (event.persisted && currentRoute().path === "/vendi") render();
});

render();
refreshAccount().then(() => {
  if (currentRoute().path === "/account") render();
});
loadCatalog();
