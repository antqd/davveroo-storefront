import { account, refreshAccount, renderAccount } from "./account.js";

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
const store = { products: [], byId: new Map(), checkoutEnabled: false, shippingPrice: 0, shippingCountries: [], loading: true };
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
const cart = new Map(Object.entries(savedCart).filter(([id, quantity]) => /^\d+$/.test(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= 20)
  .map(([id, quantity]) => [Number(id), quantity]));
const savedFavorites = read(favoriteKey, []);
const favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites.filter(Number.isInteger) : []);
let toastTimer;
let attempt = read("davveroo-store-checkout", null);
let checkoutBusy = false;
let orderStatus = null;
let checkoutMessage = "";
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

function productCard(product) {
  const { id, stock, name, category, price } = product;
  return '<article class="card"><a href="#/product/' + id + '" aria-label="Dettagli: ' + esc(name) + '">' + tile(product) + '</a>' +
    '<button type="button" class="icon favorite" data-favorite="' + id + '" aria-label="Preferiti: ' + esc(name) +
    '" aria-pressed="' + favorites.has(id) + '">' + icon("heart") + '</button><div class="card-body"><div class="eyebrow">' +
    esc(category) + '</div><a href="#/product/' + id + '">' + esc(name) + '</a><div class="card-price"><span>' + cash(price) +
    '</span><button type="button" class="btn outline" data-add="' + id + '" ' + (stock ? '' : 'disabled') + '>' +
    (stock ? 'Aggiungi' : 'Esaurito') + '</button></div></div></article>';
}

function grid(products) {
  return '<div class="grid">' + products.map(productCard).join("") + '</div>';
}

function pageHead(title, description = '') {
  return '<div class="pagehead"><div class="wrap"><h1>' + esc(title) + '</h1>' +
    (description ? '<p>' + esc(description) + '</p>' : '') + '</div></div>';
}

function home() {
  const featured = store.products.slice(0, 4);
  return '<section class="hero"><div class="wrap"><img src="/hero.svg" width="820" height="570" alt=""><div class="hero-copy">' +
    '<h1>Tutto quello<br>che cerchi.<span>Davveroo.</span></h1><p>Dalla tecnologia per la tua scrivania agli accessori per la casa.</p>' +
    '<a class="btn light" href="#/shop">Sfoglia il catalogo <span>↗</span></a></div></div></section>' +
    '<section class="wrap section"><div class="section-head"><h2>Prodotti in evidenza</h2></div>' +
    (featured.length ? grid(featured) : '<p>Il catalogo è in aggiornamento.</p>') + '</section>';
}

function shop(params) {
  const category = params.get("category") ?? "";
  const query = (params.get("q") || "").trim().slice(0, 100);
  const sort = params.get("sort") || "new";
  const normalize = value => value.toLocaleLowerCase("it").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const categories = [...new Set(store.products.map(product => product.category))].sort((a, b) => a.localeCompare(b, "it"));
  const products = store.products.filter(product => (!category || product.category === category) &&
    (!query || normalize([product.name, product.category, product.description, product.sku].join(" ")).includes(normalize(query))));
  if (sort === "asc") products.sort((a, b) => a.price - b.price);
  if (sort === "desc") products.sort((a, b) => b.price - a.price);
  const categoryLink = label => {
    const next = new URLSearchParams(params);
    if (label) next.set("category", label);
    else next.delete("category");
    return '#/shop' + (next.size ? '?' + next : '');
  };
  return pageHead(query ? 'Risultati per “' + query + '”' : category || 'Catalogo') +
    '<div class="wrap catalog"><aside class="filters" aria-label="Filtri"><h2>Categorie</h2>' +
    ["", ...categories].map(label => '<a href="' + esc(categoryLink(label)) + '" aria-current="' + (category === label) +
      '">' + esc(label || 'Tutte') + '</a>').join("") + '</aside><section aria-label="Risultati"><div class="toolbar"><span>' +
    products.length + (products.length === 1 ? ' prodotto' : ' prodotti') + '</span><label>Ordina <select id="sort">' +
    [["new", "Novità"], ["asc", "Prezzo crescente"], ["desc", "Prezzo decrescente"]].map(([value, name]) =>
      '<option value="' + value + '" ' + (sort === value ? 'selected' : '') + '>' + name + '</option>').join("") +
    '</select></label></div>' + (products.length ? grid(products) : '<div class="empty"><h2>Nessun prodotto trovato</h2>' +
    '<a class="btn outline" href="#/shop">Mostra tutto</a></div>') + '</section></div>';
}

function detail(product) {
  return '<div class="wrap product-detail">' + tile(product) + '<div><a class="text-link" href="#/shop?category=' +
    encodeURIComponent(product.category) + '">← ' + esc(product.category) + '</a><h1>' + esc(product.name) + '</h1><p>' +
    esc(product.description) + '</p><p class="muted">' + (product.stock ? 'Disponibile' : 'Esaurito') +
    '</p><strong class="price-lg">' + cash(product.price) + '</strong><div class="product-actions"><button class="btn" data-add="' +
    product.id + '" ' + (product.stock ? '' : 'disabled') + '>Aggiungi al carrello</button><button class="btn outline" data-favorite="' +
    product.id + '" aria-pressed="' + favorites.has(product.id) + '">' + (favorites.has(product.id) ? 'Rimuovi dai preferiti' :
      'Salva nei preferiti') + '</button></div></div></div>';
}

function cartLines() {
  return [...cart].filter(([id]) => store.byId.has(id)).map(([id, quantity]) => ({ product: store.byId.get(id), quantity }));
}

function updateCart() {
  const lines = cartLines();
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  $("#cart-count").textContent = count;
  $("#open-cart").setAttribute("aria-label", "Apri carrello, " + count + " articoli");
  $("#cart-content").innerHTML = lines.length ?
    '<div class="cart-list">' + lines.map(({ product, quantity }) => '<div class="cart-line">' + tile(product) +
      '<div><a href="#/product/' + product.id + '" data-dismiss>' + esc(product.name) + '</a><div class="quantity">' +
      '<button data-quantity="-1" data-id="' + product.id + '" aria-label="Diminuisci quantità">−</button><span>' + quantity +
      '</span><button data-quantity="1" data-id="' + product.id + '" aria-label="Aumenta quantità" ' +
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

function changeCart(id, delta) {
  const product = store.byId.get(id);
  if (!product || checkoutBusy) return false;
  const before = cart.get(id) || 0;
  if (!before && delta > 0 && cart.size >= 30) return false;
  const after = delta < 0
    ? Math.max(0, before + delta)
    : Math.max(before, Math.min(20, product.stock, before + delta));
  if (before === after) return false;
  if (after) cart.set(id, after);
  else cart.delete(id);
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

function checkoutItem({ product, quantity }) {
  const { id, name, category, price, stock } = product;
  const label = esc(name);
  return '<li class="order-item"><a class="order-thumbnail" href="#/product/' + id + '" aria-label="Scheda di ' + label + '">' +
    tile(product) + '</a><div class="order-item-info"><p>' + esc(category) + '</p><a href="#/product/' + id + '">' +
    label + '</a><span>' + cash(price) + ' / unità</span></div><div class="order-item-actions">' +
    '<div class="order-stepper" role="group" aria-label="Quantità di ' + label + '"><button type="button" data-id="' + id +
    '" data-quantity="-1" aria-label="Diminuisci quantità di ' + label + '" ' + (quantity <= 1 || checkoutBusy ? 'disabled' : '') +
    '>−</button><span aria-live="polite">' + quantity + '</span><button type="button" data-id="' + id +
    '" data-quantity="1" aria-label="Aumenta quantità di ' + label + '" ' + (quantity >= Math.min(stock, 20) || checkoutBusy ? 'disabled' : '') +
    '>+</button></div><button class="order-remove" type="button" data-remove="' + id + '" aria-label="Rimuovi ' + label + '" ' +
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
    const items = lines.map(({ product, quantity }) => ({ id: product.id, quantity }));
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
  for (const { id, quantity } of attempt.items) {
    const remaining = (cart.get(id) || 0) - quantity;
    if (remaining > 0) cart.set(id, remaining);
    else cart.delete(id);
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
    main.innerHTML = product ? detail(product) : pageHead("Pagina non trovata");
  }
  $("#sort")?.addEventListener("change", event => {
    params.set("sort", event.target.value);
    location.hash = "/shop?" + params;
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
    for (const [id, quantity] of cart) {
      const available = store.byId.get(id)?.stock || 0;
      const held = attempt?.items?.some(item => item.id === id && item.quantity === quantity);
      if (available >= quantity || held) continue;
      if (available) cart.set(id, available);
      else cart.delete(id);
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
    const added = changeCart(Number(add), 1);
    toast(added ? "Prodotto aggiunto al carrello" : "Il carrello ha raggiunto il limite per questo acquisto");
    if (!dialog.open) dialog.showModal();
  }
  if (quantity) {
    const scope = dialog.contains(control) ? dialog : main;
    changeCart(Number(id), Number(quantity));
    const controls = [...scope.querySelectorAll('[data-id="' + id + '"][data-quantity]:not(:disabled)')];
    (controls.find(item => item.dataset.quantity === quantity) ?? controls[0] ?? scope.querySelector("a"))?.focus();
  }
  if (remove) {
    changeCart(Number(remove), -(cart.get(Number(remove)) || 0));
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
