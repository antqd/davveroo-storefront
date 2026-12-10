import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const COOKIE = '__Host-davveroo-admin';
const TTL = 4 * 60 * 60;
const digest = value => createHash('sha256').update(value).digest();
const equal = (a,b) => timingSafeEqual(digest(a),digest(b));
const sign = (key, host, value) => createHmac('sha256',key).update('davveroo-admin:v1:' + host + ':' + value).digest('hex');
const cookie = (value,age) => COOKIE + '=' + value + '; Path=/; Max-Age=' + age + '; Secure; HttpOnly; SameSite=Strict';
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const nav = [['catalogo','Catalogo'],['magazzino','Magazzino'],['ordini','Ordini']];

function render(title, content, script = false) {
  return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    esc(title) + ' • Davveroo</title><link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/gestione.css">' +
    (script ? '<script src="/gestione.js" defer></script>' : '') + '</head><body>' + content + '</body></html>';
}
function page(status,title,content,options={}) {
  return new Response(render(title,content,options.script),{status,headers:{
    'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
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
function login(status=200,error='') {
  return page(status,'Accesso riservato','<main class="auth"><section class="card authcard">' + brand() + '<p class="eyebrow">Area riservata</p><h1>Accesso al pannello</h1>' +
    (status===503 ? '<p>Il pannello è bloccato finché non viene configurato l’accesso.</p>' :
    '<p>Inserisci il codice amministratore.</p><form method="post" action="/admin"><input type="hidden" name="action" value="login"><label>Codice di accesso<input type="password" name="code" autocomplete="current-password" maxlength="64" required></label>' +
    (error ? '<p role="alert" class="error">'+esc(error)+'</p>' : '') + '<button type="submit">Entra</button></form>') + '</section></main>');
}
function dashboard(section) {
  const tabs=nav.map(([id,label])=>'<a href="/admin?sezione='+id+'"'+(id===section?' aria-current="page"':'')+'>'+label+'</a>').join('');
  const head='<header class="top">'+brand()+'<form method="post" action="/admin"><input type="hidden" name="action" value="logout"><button type="submit" class="secondary">Esci</button></form></header>';
  const labels={catalogo:'Catalogo prodotti',magazzino:'Magazzino',ordini:'Ordini'};
  const description={catalogo:'Prova ad aggiungere o modificare articoli.',magazzino:'Prova ad aggiornare le disponibilità.',ordini:'Prova a cambiare lo stato di un ordine.'};
  const form='<form id="product-form" hidden><label>SKU<input name="sku" maxlength="30" required></label><label>Nome<input name="name" maxlength="90" required></label><label>Prezzo (€)<input name="price" type="number" step="0.01" min="0" max="999999" required></label><label>Quantità<input name="qty" type="number" min="0" max="999999" required></label><div class="actions"><button type="submit">Salva prova</button><button type="button" class="secondary" id="cancel-edit">Annulla</button></div></form>';
  const headers={catalogo:['SKU','Prodotto','Prezzo','Quantità','Azioni'],magazzino:['SKU','Prodotto','Disponibilità'],ordini:['Ordine','Totale','Stato']};
  return page(200,labels[section],head+'<main class="layout"><nav aria-label="Sezioni gestione">'+tabs+'</nav><div class="content" data-section="'+section+'"><p class="eyebrow">Pannello privato · demo</p><h1>'+labels[section]+'</h1><p>'+description[section]+'</p><aside>Database non collegato. Le modifiche di prova restano in questa scheda e non aggiornano il negozio pubblico.</aside><section class="card">'+
    (section==='catalogo'?'<button type="button" id="add">Aggiungi prodotto</button>'+form:'')+
    '<p id="feedback" role="status"></p><div class="table-wrap"><table aria-label="'+labels[section]+'"><thead><tr>'+headers[section].map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody id="records"></tbody></table></div></section></div></main>',{script:true});
}

export async function handle(request,key=process.env.DAVVEROO_ADMIN_ACCESS_CODE,now=Math.floor(Date.now()/1000)){
  const url = new URL(request.url);
  const host = url.host;
  if (!['GET','HEAD','POST'].includes(request.method)) return plain(405,'Metodo non consentito',{Allow:'GET, HEAD, POST'});
  if (!/^[a-f0-9]{64}$/.test(key ?? '')) return login(503);
  const match=(request.headers.get('cookie')||'').split(';').map(c=>c.trim()).find(c=>c.startsWith(COOKIE+'='));
  const session=match?.slice(COOKIE.length+1) || '';
  const token=/^(\d{10})\.([0-9a-f]{32})\.([0-9a-f]{64})$/.exec(session);
  const authenticated=Boolean(token && +token[1]>now && +token[1]<=now+TTL && equal(token[3],sign(key,host,token[1]+'.'+token[2])));
  if (request.method==='POST') {
    if (request.headers.get('origin')!==url.origin) return plain(403,'Richiesta non consentita');
    const mime=(request.headers.get('content-type')||'').split(';')[0].trim();
    if (mime!=='application/x-www-form-urlencoded') return plain(415,'Formato non supportato');
    if (Number(request.headers.get('content-length'))>1024) return plain(413,'Richiesta troppo grande');
    const reader=request.body?.getReader();
    if (!reader) return plain(400,'Richiesta incompleta');
    const chunks=[]; let bytes=0;
    for (;;) {
      const {done,value}=await reader.read();
      if(done) break;
      bytes+=value.length;
      if(bytes>1024){await reader.cancel();return plain(413,'Richiesta troppo grande');}
      chunks.push(value);
    }
    const form=new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
    if (form.get('action')==='logout') return redirect(cookie('',0));
    if (form.get('action')!=='login') return plain(400,'Azione non valida');
    const code=form.get('code')||'';
    if (!/^[a-f0-9]{64}$/.test(code)||!equal(code,key)) return login(401,'Codice non valido.');
    const body=(now+TTL)+'.'+randomBytes(16).toString('hex');
    return redirect(cookie(body+'.'+sign(key,host,body),TTL));
  }
  if (!authenticated) return login();
  const requested=url.searchParams.get('sezione');
  return dashboard(nav.some(([id])=>id===requested) ? requested : 'catalogo');
}

export default { fetch: request=>handle(request) };
