"use strict";

const $ = selector => document.querySelector(selector);
const currency = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
const cash = cents => currency.format(cents / 100);
const esc = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

const glyphs={search:'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',bag:'<path d="M5 8h14l2 13H3zM9 10V6a3 3 0 0 1 6 0v4"/>',heart:'<path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',box:'<path d="m12 3 8 4v10l-8 4-8-4V7zM4 7l8 5 8-5M12 12v9"/>',head:'<path d="M4 15v-3a8 8 0 1 1 16 0v3M4 13h3v6H4zM17 13h3v6h-3z"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',shield:'<path d="M12 2 4 6v6c0 5 8 10 8 10s8-5 8-10V6zM8 12l3 3 5-6"/>'};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[k]||"")+'</svg>'}
document.querySelectorAll("[data-icon]").forEach(el=>el.insertAdjacentHTML("afterbegin",icon(el.dataset.icon)));
const main = $("#main");
const dialog = $("#cart");
const store = { products: [], byId: new Map(), checkoutEnabled: false, shippingPrice: 0, loading: true };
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
let cancelMessage = "";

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

function changeCart(id, delta) {
  const product = store.byId.get(id);
  if (!product) return false;
  const before = cart.get(id) || 0;
  const after = Math.max(0, Math.min(20, product.stock, before + delta));
  if (before === after) return false;
  if (after) cart.set(id, after);
  else cart.delete(id);
  persist(cartKey, Object.fromEntries(cart));
  updateCart();
  if (location.hash === "#/checkout") render();
  return true;
}

function checkout() {
  const lines = cartLines();
  if (!lines.length) return '<div class="wrap checkout"><h1>Il carrello è vuoto</h1><a href="#/shop">Torna al catalogo</a></div>';
  return '<div class="wrap checkout"><a class="text-link" href="#/shop">← Torna al catalogo</a><h1>Riepilogo ordine</h1>' +
    '<div class="summary"><ul>' + lines.map(({ product, quantity }) =>
      '<li>' + quantity + ' × ' + esc(product.name) + ' · ' + cash(product.price * quantity) + '</li>').join("") +
    '</ul><p>Spedizione: ' + cash(store.shippingPrice) + '</p><strong>Totale IVA inclusa: ' +
    cash(subtotal(lines) + store.shippingPrice) + '</strong></div>' +
    (store.checkoutEnabled ? '<button id="pay" class="btn" type="button">Prosegui al pagamento</button>' :
      '<p>Gli acquisti online saranno disponibili a breve.</p>') + '<p id="checkout-message" role="status">' + esc(cancelMessage) + '</p></div>';
}

async function startCheckout(control) {
  if (checkoutBusy) return;
  checkoutBusy = true;
  control.disabled = true;
  try {
    const items = cartLines().map(({ product, quantity }) => ({ id: product.id, quantity }));
    const signature = JSON.stringify(items);
    if (!attempt || attempt.signature !== signature) {
      attempt = { id: crypto.randomUUID(), signature, items };
      persist("davveroo-store-checkout", attempt);
    }
    const result = await api("?action=checkout", { id: attempt.id, items });
    const target = new URL(result.url);
    if (target.origin !== "https://checkout.stripe.com") throw new Error("Indirizzo di pagamento non valido.");
    location.assign(target.href);
  } catch (error) {
    if (error.status === 409) {
      attempt = null;
      persist("davveroo-store-checkout", null);
      await loadCatalog();
    }
    const message = $("#checkout-message");
    if (message) message.textContent = error.message || "Pagamento non disponibile. Riprova.";
  } finally {
    checkoutBusy = false;
    control.disabled = false;
  }
}

async function checkOrder(session) {
  const status = await api("?action=status&session=" + encodeURIComponent(session));
  if (["paid", "preparing", "shipped"].includes(status.status)) {
    if (attempt?.items) {
      for (const { id, quantity } of attempt.items) {
        const remaining = (cart.get(id) || 0) - quantity;
        if (remaining > 0) cart.set(id, remaining);
        else cart.delete(id);
      }
    }
    attempt = null;
    persist("davveroo-store-checkout", null);
    persist(cartKey, Object.fromEntries(cart));
    updateCart();
    return "Pagamento confermato. Grazie per il tuo ordine.";
  }
  if (status.status === "expired") return "La sessione di pagamento è scaduta.";
  return "Pagamento in verifica. Ricarica questa pagina tra qualche secondo.";
}

function render() {
  const [path, query] = location.hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  if (path === "/ordine") {
    const session = params.get("session");
    if (orderStatus?.session !== session) {
      orderStatus = { session, message: "Verifica dell’ordine in corso…" };
      const current = orderStatus;
      checkOrder(session).then(message => { current.message = message; render(); })
        .catch(() => { current.message = "Impossibile verificare l’ordine. Riprova o contatta l’assistenza."; render(); });
    }
    main.innerHTML = pageHead("Il tuo ordine", orderStatus.message);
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
  $("#pay")?.addEventListener("click", event => startCheckout(event.currentTarget));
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
  finally { store.loading = false; updateCart(); render(); }
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-add],[data-quantity],[data-favorite],[data-dismiss]");
  if (!control) return;
  const { add, quantity, id, favorite } = control.dataset;
  if (add) {
    toast(changeCart(Number(add), 1) ? "Prodotto aggiunto al carrello" : "Quantità massima disponibile raggiunta");
    if (!dialog.open) dialog.showModal();
  }
  if (quantity) {
    changeCart(Number(id), Number(quantity));
    document.querySelector('[data-id="' + id + '"][data-quantity="' + quantity + '"]:not(:disabled)')?.focus();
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
  render();
  window.scrollTo(0, 0);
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
        cancelMessage = "Pagamento annullato. Puoi riprovare.";
      }
      history.replaceState(null, "", "#/checkout");
    } catch { cancelMessage = "Riprova tra poco o contatta l’assistenza."; }
  }
  updateCart();
  await loadCatalog();
}
initialize();
