import { isIP } from 'node:net';
import { customerCookie, customerSession, readBody, reply, shopRequest } from './shop.mjs';
import { marketplaceRequest } from '../marketplace-proxy.mjs';

const actions = new Set(['register', 'activate', 'login', 'forgot', 'reset', 'logout', 'profile']);

function clientIp(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim();
  return ip && isIP(ip) ? ip : '';
}

async function handle(request) {
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || 'session';
  const session = customerSession(request);
  if (action === 'marketplace') return marketplaceRequest(request, url, { session });

  if (request.method === 'GET') {
    if (action === 'session') {
      if (!session) return reply({ customer: null });
      const response = await shopRequest('/account/session', { privateAccess: true, session });
      if (response.ok && !(await response.clone().json()).customer) {
        response.headers.set('Set-Cookie', customerCookie('', 0));
      }
      return response;
    }
    if (action === 'profile') {
      if (!session) return reply({ error: 'Accedi per continuare.' }, 401);
      const page = url.searchParams.get('page') ?? '1';
      if (!/^[1-9]\d{0,5}$/.test(page)) return reply({ error: 'Pagina non valida.' }, 400);
      const response = await shopRequest('/account/profile?page=' + page, { privateAccess: true, session });
      if (response.status === 401) response.headers.set('Set-Cookie', customerCookie('', 0));
      return response;
    }
  }

  if (request.method !== 'POST' || !actions.has(action)) return reply({ error: 'Richiesta non valida.' }, 405);
  if (request.headers.get('origin') !== url.origin) return reply({ error: 'Richiesta non consentita.' }, 403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return reply({ error: 'Formato non valido.' }, 415);
  }

  let body;
  try { body = JSON.parse(await readBody(request, 4096)); }
  catch (error) { return reply({ error: 'Dati non validi.' }, error instanceof RangeError ? 413 : 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply({ error: 'Dati non validi.' }, 400);

  const response = await shopRequest('/account/' + action, {
    method: 'POST', body, privateAccess: true, session, client: clientIp(request),
  });
  if (!response.ok) return response;
  if (action === 'login') {
    const { token, maxAge } = await response.json();
    if (!/^[0-9a-f]{64}$/.test(token ?? '') || !Number.isSafeInteger(maxAge) || maxAge < 1 || maxAge > 1209600) {
      return reply({ error: 'Impossibile avviare la sessione.' }, 502);
    }
    const result = reply({ ok: true });
    result.headers.set('Set-Cookie', customerCookie(token, maxAge));
    return result;
  }
  if (action === 'logout') response.headers.set('Set-Cookie', customerCookie('', 0));
  return response;
}

export default { fetch: handle };
