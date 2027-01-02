import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

import { readBody, reply, shopRequest } from './shop.mjs';

const COOKIE = '__Host-davveroo-admin';
const TTL = 4 * 60 * 60;
const ADMIN_EMAIL = 'info@davveroo.it';
const derivePassword = promisify(scrypt);
const scryptOptions = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const digest = value => createHash('sha256').update(value).digest();
const equal = (a,b) => timingSafeEqual(digest(a),digest(b));
const sign = (key, host, value) => createHmac('sha256',key).update('davveroo-admin:v2:' + host + ':' + value).digest('hex');
const cookie = (value,age) => COOKIE + '=' + value + '; Path=/; Max-Age=' + age + '; Secure; HttpOnly; SameSite=Strict';
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const nav = [['catalogo','Catalogo'],['categorie','Categorie'],['magazzino','Magazzino'],['ordini','Ordini precedenti']];

function render(title, content, script = false) {
  return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    esc(title) + ' • Davveroo</title><link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/gestione.css">' +
    (script ? '<script type="module" src="/gestione.js"></script>' : '') + '</head><body>' + content + '</body></html>';
}
function page(status,title,content,options={}) {
  return new Response(render(title,content,options.script),{status,headers:{
    'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin',
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: https:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    ...options.headers
  }});
}
function plain(status,message,extra={}) {
  return new Response(message,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow',...extra}});
}
function redirect(setCookie) {
  return plain(303,null,{Location:'/admin','Set-Cookie':setCookie});
}
function brand(){return '<a class="brand" href="/"><img src="/mark.svg" alt="" width="34" height="34"> <span>Davveroo<small>Gestione negozio</small></span></a>';}
function login(status=200,error='',email='') {
  return page(status,'Accesso riservato','<main class="auth"><section class="card authcard">' + brand() + '<p class="eyebrow">Area riservata</p><h1>Accesso al pannello</h1>' +
    (status===503 ? '<p>Il pannello è bloccato finché non viene configurato l’accesso.</p>' :
    '<form method="post" action="/admin"><input type="hidden" name="action" value="login">' +
    '<label>Email<input type="email" name="email" value="' + esc(email) + '" autocomplete="username" maxlength="254" required></label>' +
    '<label>Password<input type="password" name="password" autocomplete="current-password" maxlength="128" required></label>' +
    (error ? '<p role="alert" class="error">'+esc(error)+'</p>' : '') + '<button type="submit">Entra</button></form>') + '</section></main>');
}
const productForm = `<form id="product-form" hidden>
  <label>SKU<input name="sku" maxlength="64" required></label>
  <label>Nome<input name="name" maxlength="160" required></label>
  <label>Prezzo richiesto (€)<input name="price" type="number" step="0.01" min="0" max="99999.99" required></label>
  <label>Quantità disponibile<input name="stock" type="number" step="1" min="0" max="999999" required></label>
  <label>Categoria<select name="categoryId" aria-label="Categoria"></select></label>
  <label id="legacy-category" hidden>Categoria esistente<input name="category" maxlength="100"></label>
  <label>Marchio<input name="brand" maxlength="120"></label>
  <label>Pubblico o destinazione d’uso<input name="audiences" placeholder="Uomo, Donna, Unisex…" maxlength="800"></label>
  <div class="wide product-editor-group">
    <h2>Caratteristiche filtrabili</h2>
    <p>Ad esempio materiale, compatibilità, memoria o formato. Separa i valori con una virgola.</p>
    <div id="attribute-rows"></div>
    <button class="secondary" type="button" id="add-attribute">Aggiungi caratteristica</button>
  </div>
  <div class="wide product-editor-group">
    <label class="check"><input name="usesVariants" type="checkbox"> Gestisci taglie, colori o altre varianti</label>
    <fieldset id="variant-fields" hidden disabled>
      <legend>Varianti acquistabili</legend>
      <p>Ogni variante ha SKU e scorta propri. Lascia il prezzo vuoto per usare quello del prodotto.</p>
      <div id="variant-rows"></div>
      <button class="secondary" type="button" id="add-variant">Aggiungi variante</button>
    </fieldset>
  </div>
  <div class="wide product-photo">
    <label>Carica un’immagine<input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" aria-describedby="image-hint"></label>
    <small id="image-hint">JPEG, PNG o WebP fino a 20 MB. L’immagine viene ridimensionata al salvataggio.</small>
    <img id="image-preview" alt="Anteprima immagine prodotto" hidden>
    <label>Oppure usa un URL HTTPS<input name="imageUrl" type="url" maxlength="1024"></label>
    <label class="check" id="remove-image-control" hidden><input name="removeImage" type="checkbox"> Rimuovi l’immagine attuale</label>
  </div>
  <label class="wide">Descrizione<textarea name="description" rows="4" maxlength="4000"></textarea></label>
  <p id="demo-editor-note" class="wide admin-demo-note" hidden>Prodotto demo. Puoi modificare la scheda, le varianti e la visibilità.</p>
  <label class="check"><input name="active" type="checkbox"> Visibile nel negozio</label>
  <div class="actions"><button type="submit">Salva prodotto</button><button type="button" class="secondary" id="cancel-edit">Annulla</button></div>
</form>`;
const categoryForm = `<form id="category-form" hidden>
  <label>Nome categoria<input name="name" maxlength="100" required></label>
  <label>Categoria superiore<select name="parentId"></select></label>
  <div class="actions"><button type="submit">Salva categoria</button><button type="button" class="secondary" id="cancel-category">Annulla</button></div>
</form>`;

const productFilters = `<div class="admin-filters">
  <label>Cerca prodotto<input type="search" id="filter-products" placeholder="Nome, SKU, marchio o venditore"></label>
  <label>Categoria<select id="filter-category"><option value="">Tutte le categorie</option></select></label>
  <label>Visibilità<select id="filter-visibility"><option value="">Tutti</option><option value="live">Pubblicati</option><option value="draft">Bozze</option><option value="demo">Demo</option><option value="real">Annunci reali</option><option value="seller">Annunci dei venditori</option></select></label>
</div>`;

function dashboard(section) {
  const tabs=nav.map(([id,label])=>'<a href="/admin?sezione='+id+'"'+(id===section?' aria-current="page"':'')+'>'+label+'</a>').join('');
  const head='<header class="top">'+brand()+'<form method="post" action="/admin"><input type="hidden" name="action" value="logout"><button type="submit" class="secondary">Esci</button></form></header>';
  const labels={catalogo:'Catalogo prodotti',categorie:'Categorie e reparti',magazzino:'Magazzino',ordini:'Ordini precedenti'};
  const headers={catalogo:['SKU','Prodotto','Prezzo','Disponibili','Visibilità','Azioni'],categorie:['Categoria','Azioni'],magazzino:['SKU','Prodotto','Disponibilità'],ordini:['Ordine','Articoli e spedizione','Totale','Stato']};
  const table = headers[section] ? '<div class="table-wrap"><table aria-label="'+labels[section]+'"><thead><tr>'+headers[section].map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody id="records"></tbody></table></div>' : '';
  const form = {
    catalogo: '<button type="button" id="add" disabled>Aggiungi prodotto</button>' + productForm + productFilters,
    categorie: '<button type="button" id="add-category" disabled>Aggiungi categoria</button>' + categoryForm,
    magazzino: productFilters,
  }[section] || '';
  return page(200,labels[section],head+'<main class="layout"><nav aria-label="Sezioni gestione">'+tabs+'</nav><div class="content" data-section="'+section+'"><h1>'+labels[section]+'</h1><section class="card">'+form+'<p id="feedback" role="status">Caricamento…</p>'+table+'</section></div></main>',{script:true});
}

const resources = {
  catalogo: '/products', categorie: '/categories', magazzino: '/products', ordini: '/orders',
  marketplace: '/marketplace/orders',
};

async function adminData(request, url, authenticated) {
  if (!authenticated) return reply({ error: 'Sessione scaduta. Riapri il pannello per accedere.' }, 401);
  const section = url.searchParams.get('dati');
  if (!Object.hasOwn(resources, section)) return reply({ error: 'Sezione non valida.' }, 404);
  if (request.method === 'GET') {
    const query = new URLSearchParams();
    if (section === 'marketplace') {
      const page = url.searchParams.get('page') ?? '1';
      if (!/^[1-9]\d{0,4}$/.test(page)) return reply({ error: 'Pagina non valida.' }, 400);
      query.set('page', page);
      if (url.searchParams.get('disputed') === 'true') query.set('disputed', 'true');
    }
    return shopRequest('/admin' + resources[section] + (query.size ? '?' + query : ''), { privateAccess: true });
  }
  if (request.method !== 'POST') return reply({ error: 'Metodo non consentito.' }, 405);
  if (request.headers.get('origin') !== url.origin) return reply({ error: 'Richiesta non consentita.' }, 403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'Formato non valido.' }, 415);
  let input;
  try { input = JSON.parse(await readBody(request, section === 'catalogo' ? 1000000 : 18000)); }
  catch (error) { return reply({ error: 'Dati non validi.' }, error instanceof RangeError ? 413 : 400); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return reply({ error: 'Dati non validi.' }, 400);
  let path = resources[section];
  if (section === 'magazzino') path = '/stock';
  if (section === 'ordini') {
    if (!/^[0-9a-f-]{36}$/.test(input.id ?? '')) return reply({ error: 'Ordine non valido.' }, 400);
    path += '/' + input.id;
  }
  if (section === 'marketplace') {
    if (typeof input.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(input.id) ||
        !['refund', 'resolve'].includes(input.action)) return reply({ error: 'Azione ordine non valida.' }, 400);
    path += '/' + input.id + '/' + input.action;
  }
  return shopRequest('/admin' + path, { method: 'POST', body: input, privateAccess: true });
}

async function acceptsLogin(email, password, verifier) {
  if (!password || password.length > 128) return false;
  const [salt, expected] = verifier.split(':').map(value => Buffer.from(value, 'hex'));
  const actual = await derivePassword(password, salt, expected.length, scryptOptions);
  return timingSafeEqual(actual, expected) && equal(email.trim().toLowerCase(), ADMIN_EMAIL);
}

export async function handle(request, config = process.env, now = Math.floor(Date.now() / 1000)) {
  const url = new URL(request.url);
  const host = url.host;
  if (!['GET','HEAD','POST'].includes(request.method)) return plain(405,'Metodo non consentito',{Allow:'GET, HEAD, POST'});
  const verifier = config.DAVVEROO_ADMIN_PASSWORD_HASH;
  const sessionKey = config.DAVVEROO_ADMIN_SESSION_KEY;
  if (!/^[a-f0-9]{64}:[a-f0-9]{128}$/.test(verifier ?? '') || !/^[a-f0-9]{64}$/.test(sessionKey ?? '')) return login(503);
  const key = createHmac('sha256', Buffer.from(sessionKey, 'hex')).update(verifier).digest();
  const match=(request.headers.get('cookie')||'').split(';').map(c=>c.trim()).find(c=>c.startsWith(COOKIE+'='));
  const session=match?.slice(COOKIE.length+1) || '';
  const token=/^(\d{10})\.([0-9a-f]{32})\.([0-9a-f]{64})$/.exec(session);
  const authenticated=Boolean(token && +token[1]>now && +token[1]<=now+TTL && equal(token[3],sign(key,host,token[1]+'.'+token[2])));
  if (url.searchParams.has('immagine')) {
    if (!authenticated) return reply({ error: 'Accesso riservato.' }, 401);
    if (request.method !== 'GET') return plain(405, 'Metodo non consentito', { Allow: 'GET' });
    const key = url.searchParams.get('immagine');
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(key)) {
      return reply({ error: 'Immagine non trovata.' }, 404);
    }
    return shopRequest('/admin/images/' + key, { privateAccess: true, image: true });
  }
  if (url.searchParams.has('dati')) return adminData(request, url, authenticated);
  if (request.method==='POST') {
    if (request.headers.get('origin')!==url.origin) return plain(403,'Richiesta non consentita');
    const mime=(request.headers.get('content-type')||'').split(';')[0].trim();
    if (mime!=='application/x-www-form-urlencoded') return plain(415,'Formato non supportato');
    let form;
    try { form = new URLSearchParams(await readBody(request, 2048)); }
    catch (error) { return plain(error instanceof RangeError ? 413 : 400, 'Richiesta non valida'); }
    if (form.get('action')==='logout') return redirect(cookie('',0));
    if (form.get('action')!=='login') return plain(400,'Azione non valida');
    const email = form.get('email') || '';
    const password = form.get('password') || '';
    if (!await acceptsLogin(email.slice(0, 255), password, verifier)) {
      return login(401, 'Email o password non valide.', email.slice(0, 254));
    }
    const body=(now+TTL)+'.'+randomBytes(16).toString('hex');
    return redirect(cookie(body+'.'+sign(key,host,body),TTL));
  }
  if (!authenticated) return login();
  const requested=url.searchParams.get('sezione');
  return dashboard(nav.some(([id])=>id===requested) ? requested : 'catalogo');
}

export default { fetch: request=>handle(request) };
