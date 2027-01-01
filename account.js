import { orderProgress } from "./marketplace-flow.js";
const currency = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const date = new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium', timeZone: 'Europe/Rome' });
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const cash = cents => currency.format(cents / 100);
const paidStatuses = { paid: 'Pagato', preparing: 'In preparazione', shipped: 'Spedito' };

export const account = { customer: null, ready: false };
let profile;
let notice = '';

async function request(action, body, page) {
  const params = new URLSearchParams({ action });
  if (page) params.set('page', page);
  const response = await fetch('/api/account?' + params, body === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}

export async function refreshAccount() {
  try {
    const data = await request('session');
    account.customer = data.customer;
  } catch {
    account.customer = null;
  } finally { account.ready = true; }
}

const emailField = '<label>Email<input type="email" name="email" autocomplete="username" maxlength="254" required></label>';
const passwordField = (newPassword = false) => '<label>Password<input type="password" name="password" autocomplete="' +
  (newPassword ? 'new-password" minlength="12' : 'current-password') +
  '" maxlength="128" required></label>';
const confirmField = '<label>Conferma password<input type="password" name="confirmation" autocomplete="new-password" minlength="12" maxlength="128" required></label>';
const nameField = value => '<label>Nome<input name="name" autocomplete="name" maxlength="120" value="' + escape(value ?? '') + '" required></label>';

function authView(path, params) {
  const token = params.get('token') || '';
  if (path === '/account/attiva' || path === '/account/reimposta') {
    const activate = path === '/account/attiva';
    if (!/^[0-9a-f]{64}$/.test(token)) {
      return '<h1>Link non valido</h1><p>Richiedi un nuovo link per continuare.</p><a class="btn" href="#/account/' +
        (activate ? 'registrazione' : 'recupero') + '">Richiedi un nuovo link</a>';
    }
    const label = activate ? 'Crea il tuo account' : 'Reimposta la password';
    return '<h1>' + label + '</h1><p>Scegli una password da 12 a 128 caratteri.</p>' +
      '<form method="post" data-account-action="' + (activate ? 'activate' : 'reset') + '">' +
      (activate ? nameField() : '') + passwordField(true) + confirmField +
      '<button class="btn" type="submit">' + (activate ? 'Attiva account' : 'Salva password') + '</button></form>';
  }
  if (path === '/account/registrazione' || path === '/account/recupero') {
    const register = path === '/account/registrazione';
    return '<h1>' + (register ? 'Crea un account' : 'Recupera la password') + '</h1><p>' +
      (register ? 'Verifica il tuo indirizzo email per creare l’account.' : 'Inserisci l’indirizzo email del tuo account.') + '</p>' +
      '<form method="post" data-account-action="' + (register ? 'register' : 'forgot') + '">' + emailField +
      '<button class="btn" type="submit">Invia link</button></form><a class="account-text-link" href="#/account">Torna all’accesso</a>';
  }
  return '<h1>Accedi al tuo account</h1><p>Gestisci il profilo e consulta gli ordini precedenti.</p>' +
    '<form method="post" data-account-action="login">' + emailField + passwordField() +
    '<button class="btn" type="submit">Accedi</button></form><div class="account-links">' +
    '<a class="account-text-link" href="#/account/recupero">Password dimenticata?</a>' +
    '<a class="account-text-link" href="#/account/registrazione">Crea un account</a></div>' +
    '<a class="account-text-link" href="#/vendi">Hai un’attività? Accedi con DavverooPay</a>';
}

function orderCard(order) {
  const tracking = order.tracking
    ? '<div class="order-tracking-box"><strong>Codice di tracciamento</strong><code>' + escape(order.tracking) +
      '</code><small>Codice registrato nell’ordine storico. Non indica automaticamente l’avvenuta consegna.</small></div>'
    : '<div class="order-tracking-box"><strong>Tracciamento</strong><small>Non è presente un codice di spedizione per questo ordine.</small></div>';
  const items = order.items.map(item => '<li><span>' + item.quantity + ' × ' + escape(item.name) +
    '</span><strong>' + cash(item.price * item.quantity) + '</strong></li>').join('');
  const steps = orderProgress(order.status).map(step =>
    '<li data-step-state="' + step.state + '"' + (step.state === 'current' ? ' aria-current="step"' : '') +
    '><span class="order-step-dot" aria-hidden="true">' + (step.state === 'complete' ? '✓' : step.state === 'current' ? '●' : '○') +
    '</span><span>' + step.label + '</span></li>').join('');
  return '<details class="account-order"><summary><span><strong>' + cash(order.amount) + '</strong><small>' +
    date.format(new Date(order.createdAt)) + '</small></span><span class="account-order-status">' +
    (paidStatuses[order.status] ?? 'Stato non disponibile') + '</span></summary><div class="account-order-detail"><p>Numero ordine: <code>' +
    escape(order.reference) + '</code></p><ol class="order-timeline" aria-label="Stato ordine">' + steps + '</ol>' +
    '<ul>' + items + '</ul><p>Spedizione: ' + cash(order.shippingPrice) + '</p>' + tracking + '</div></details>';
}

function profileView(page, state) {
  const { customer } = account;
  const previous = page > 1 ? '<a href="#/account?page=' + (page - 1) + '">Pagina precedente</a>' : '';
  const next = state.data?.more ? '<a href="#/account?page=' + (page + 1) + '">Pagina successiva</a>' : '';
  let orders = '<p role="status">Caricamento ordini…</p>';
  if (state.error) {
    orders = '<p>Impossibile caricare gli ordini.</p><button class="btn outline" type="button" data-account-retry>Riprova</button>';
  } else if (state.data) {
    orders = state.data.orders.length ? state.data.orders.map(orderCard).join('') :
      '<p>' + (page === 1 ? 'Non hai ancora effettuato ordini con questo account.' : 'Non ci sono altri ordini.') + '</p>';
  }
  return '<div class="account-profile"><div class="account-profile-head"><h1>Il mio account</h1>' +
    '<form method="post" data-account-action="logout"><button type="submit" class="btn outline">Esci</button></form></div>' +
    '<p class="account-feedback" data-account-feedback role="status"></p><div class="account-grid">' +
    '<section class="account-panel"><h2>Profilo</h2><p class="account-email">' + escape(customer.email) + '</p>' +
    '<form method="post" data-account-action="profile">' + nameField(customer.name) + '<button class="btn" type="submit">Salva profilo</button></form></section>' +
    '<section class="account-panel"><h2>I miei acquisti</h2><p class="muted">Ordini precedenti e stato di spedizione registrato.</p>' + orders +
    '<div class="account-pages">' + previous + next + '</div></section></div></div>';
}

async function ensureProfile(page, render) {
  if (profile?.page === page) return;
  const state = { page };
  profile = state;
  try {
    state.data = await request('profile', undefined, page);
  } catch (error) {
    if (profile !== state) return;
    if (error.status === 401) account.customer = null;
    else state.error = true;
  }
  if (profile === state && location.hash.split('?')[0] === '#/account') render();
}

function feedback(main, message, error = false) {
  const element = main.querySelector('[data-account-feedback]');
  if (!element) return;
  element.textContent = message;
  element.classList.toggle('is-error', error);
}

async function submit(event, main, params, render) {
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector('button[type="submit"]');
  if (button.disabled) return;
  const action = form.dataset.accountAction;
  const { confirmation, ...data } = Object.fromEntries(new FormData(form));
  if (confirmation !== undefined && data.password !== confirmation) {
    feedback(main, 'Le due password devono coincidere.', true);
    return;
  }
  if (action === 'activate' || action === 'reset') data.token = params.get('token');
  button.disabled = true;
  feedback(main, 'Attendi…');
  try {
    const result = await request(action, data);
    if (action === 'login') {
      profile = undefined;
      await refreshAccount();
      if (!account.customer) throw new Error('Impossibile accedere. Riprova.');
      if (location.hash.split('?')[0] !== '#/account') location.hash = '/account';
      else render();
    } else if (action === 'logout') {
      profile = undefined;
      account.customer = null;
      render();
    } else if (action === 'profile') {
      account.customer = result;
      feedback(main, 'Profilo salvato.');
    } else if (action === 'activate' || action === 'reset') {
      notice = action === 'activate' ? 'Account attivato. Ora puoi accedere.' : 'Password aggiornata. Accedi con la nuova password.';
      profile = undefined;
      account.customer = null;
      location.replace('#/account');
    } else {
      feedback(main, 'Se l’indirizzo può essere usato, riceverai un’email con il link. Controlla anche la cartella spam.');
      form.reset();
    }
  } catch (error) {
    feedback(main, error.message || 'Operazione non riuscita. Riprova.', true);
  } finally { button.disabled = false; }
}

export function renderAccount(main, path, params, render) {
  const rawPage = Number(params.get('page'));
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? Math.min(rawPage, 100000) : 1;
  let content = '<section class="account-panel account-auth"><p role="status">Caricamento account…</p></section>';
  if (account.ready && account.customer && path === '/account') {
    if (profile?.page !== page) ensureProfile(page, render);
    content = profileView(page, profile ?? {});
  } else if (account.ready || path !== '/account') {
    content = '<section class="account-panel account-auth">' + authView(path, params) +
      '<p class="account-feedback" data-account-feedback role="status"></p></section>';
  }
  main.innerHTML = '<div class="account-area"><div class="wrap account-wrap"><a class="order-back" href="#/shop">← Torna agli annunci</a>' + content + '</div></div>';
  if (notice && path === '/account') {
    feedback(main, notice);
    notice = '';
  }
  for (const form of main.querySelectorAll('[data-account-action]')) {
    form.addEventListener('submit', event => submit(event, main, params, render));
  }
  main.querySelector('[data-account-retry]')?.addEventListener('click', () => {
    profile = undefined;
    render();
  });
}
