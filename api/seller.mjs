import { readBody, reply, sellerLogin, shopRequest } from './shop.mjs';

const cookieName = '__Host-davveroo-seller';
const jwtPattern = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
const imageKey = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const shopSeller = (path, bearer, options) => shopRequest('/seller' + path, {
  privateAccess: true, bearer, ...options,
});

function cookie(value, age) {
  return cookieName + '=' + value + '; Path=/; Max-Age=' + age + '; Secure; HttpOnly; SameSite=Strict';
}

function bearerFrom(request) {
  const part = request.headers.get('cookie')?.split(';').map(value => value.trim())
    .find(value => value.startsWith(cookieName + '='));
  const token = part?.slice(cookieName.length + 1) ?? '';
  return token.length <= 2048 && jwtPattern.test(token) ? token : '';
}

function sellerResponse(response) {
  if (response.status !== 401 && response.status !== 403) return response;
  const result = reply({ error: 'Accedi con le credenziali della tua attività.' }, 401);
  result.headers.set('Set-Cookie', cookie('', 0));
  return result;
}

export async function handle(request) {
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || 'list';
  const bearer = bearerFrom(request);
  if (request.method === 'GET') {
    if (action !== 'list' && action !== 'image') return reply({ error: 'Azione non valida.' }, 405);
    if (!bearer) return reply({ error: 'Accedi per continuare.' }, 401);
    if (action === 'list') return sellerResponse(await shopSeller('', bearer));
    const key = url.searchParams.get('key') ?? '';
    if (!imageKey.test(key)) return reply({ error: 'Immagine non trovata.' }, 404);
    return sellerResponse(await shopSeller('/images/' + key, bearer, { image: true }));
  }
  if (request.method !== 'POST' || !['login', 'logout', 'save'].includes(action)) {
    return reply({ error: 'Azione non valida.' }, 405);
  }
  if (request.headers.get('origin') !== url.origin) return reply({ error: 'Richiesta non consentita.' }, 403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return reply({ error: 'Formato non valido.' }, 415);
  }
  if (action === 'logout') {
    const response = reply({ ok: true });
    response.headers.set('Set-Cookie', cookie('', 0));
    return response;
  }
  if (action === 'save' && !bearer) return reply({ error: 'Accedi per continuare.' }, 401);
  let input;
  try { input = JSON.parse(await readBody(request, action === 'save' ? 1000000 : 4096)); }
  catch (error) { return reply({ error: 'Dati non validi.' }, error instanceof RangeError ? 413 : 400); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return reply({ error: 'Dati non validi.' }, 400);
  if (action === 'save') return sellerResponse(await shopSeller('', bearer, { method: 'POST', body: input }));

  const { email, password, businessId } = input;
  if (typeof email !== 'string' || typeof password !== 'string' ||
      (businessId && (typeof businessId !== 'string' || !/^[1-9]\d{0,9}$/.test(businessId)))) {
    return reply({ error: 'Controlla email, password e ID attività.' }, 400);
  }
  const login = await sellerLogin({ email, password, businessId });
  if (login.status === 401) return reply({ error: 'Verifica email, password e ID attività se richiesto.' }, 401);
  if (login.status === 429) return reply({ error: 'Troppi tentativi. Riprova tra poco.' }, 429);
  if (!login.ok) return reply({ error: 'Accesso DavverooPay temporaneamente indisponibile.' }, 502);
  const { token } = await login.json();
  if (typeof token !== 'string' || token.length > 2048 || !jwtPattern.test(token)) {
    return reply({ error: 'Impossibile avviare la sessione.' }, 502);
  }
  const dashboard = await shopSeller('', token);
  if (!dashboard.ok) return sellerResponse(dashboard);
  dashboard.headers.set('Set-Cookie', cookie(token, 4 * 60 * 60));
  return dashboard;
}

export default { fetch: handle };
