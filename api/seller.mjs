import { businessProfile, readBody, reply, sellerCodeLogin, sellerLogin, shopRequest } from './shop.mjs';
import { marketplaceRequest } from '../marketplace-proxy.mjs';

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

async function dashboardFor(bearer) {
  const dashboard = await shopSeller('', bearer);
  if (![401, 404, 500, 502, 503].includes(dashboard.status)) return dashboard;

  // A verified DavverooPay session can identify the business even when the
  // listings service is offline. This grants no access to listings or photos.
  const profile = await businessProfile(bearer);
  if (!profile.ok) return dashboard;
  const data = await profile.json();
  const business = data?.business;
  if (!data?.ok || !Number.isSafeInteger(business?.id) || business.id <= 0 ||
      typeof business.name !== 'string') return dashboard;
  console.warn('[storefront seller] listings unavailable', {
    upstreamStatus: dashboard.status,
    serviceTokenConfigured: Boolean(process.env.DAVVEROO_SHOP_SERVICE_TOKEN),
  });
  return reply({ business: { id: business.id, name: business.name }, listingsUnavailable: true });
}

export async function handle(request) {
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || 'list';
  const bearer = bearerFrom(request);
  if (action === 'marketplace') return marketplaceRequest(request, url, { bearer });
  if (request.method === 'GET') {
    if (action !== 'list' && action !== 'image') return reply({ error: 'Azione non valida.' }, 405);
    if (!bearer) return reply({ error: 'Accedi per continuare.' }, 401);
    if (action === 'list') return sellerResponse(await dashboardFor(bearer));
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

  const { email, password, token: activityCode, businessId } = input;
  const usesCode = Object.hasOwn(input, 'token');
  const credential = usesCode ? activityCode : password;
  if (typeof email !== 'string' || email.length > 254 || typeof credential !== 'string' || credential.length > 256 ||
      (usesCode && (password !== undefined || businessId !== undefined)) ||
      (businessId != null && businessId !== '' && (typeof businessId !== 'string' || !/^[1-9]\d{0,9}$/.test(businessId)))) {
    return reply({ error: 'Controlla le credenziali dell’attività.' }, 400);
  }
  // Existing open tabs can still use the old request shape during the rollout.
  const login = usesCode
    ? await sellerCodeLogin({ email, token: activityCode })
    : await sellerLogin({ email, password, businessId });
  if (login.status === 401) return reply({ error: usesCode ? 'Verifica email e codice attività.' : 'Verifica email, password o token e ID attività se richiesto.' }, 401);
  if (login.status === 429) return reply({ error: 'Troppi tentativi. Riprova tra poco.' }, 429);
  if (!login.ok) return reply({ error: 'Accesso DavverooPay temporaneamente indisponibile.' }, 502);
  const token = (await login.json())?.token;
  if (typeof token !== 'string' || token.length > 2048 || !jwtPattern.test(token)) {
    return reply({ error: 'Impossibile avviare la sessione.' }, 502);
  }
  const dashboard = await dashboardFor(token);
  if (dashboard.status === 401 || dashboard.status === 403) {
    return reply({ error: 'Accesso DavverooPay riuscito. L’area venditori è temporaneamente indisponibile.' }, 503);
  }
  if (!dashboard.ok) return dashboard;
  dashboard.headers.set('Set-Cookie', cookie(token, 4 * 60 * 60));
  return dashboard;
}

export default { fetch: handle };
