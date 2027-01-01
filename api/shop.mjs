const origin = 'https://api.davveroo.it';
const customerCookieName = '__Host-davveroo-customer';

export function customerSession(request) {
  const match = (request.headers.get('cookie') || '').match(/(?:^|;\s*)__Host-davveroo-customer=([0-9a-f]{64})(?=;|$)/);
  return match?.[1] ?? '';
}

export function customerCookie(token, lifetime) {
  return customerCookieName + '=' + token + '; Path=/; Max-Age=' + lifetime + '; Secure; HttpOnly; SameSite=Lax';
}

export function shopRequest(path, options) {
  return backendRequest('/api/storefront' + path, options);
}

export function businessProfile(bearer) {
  return backendRequest('/api/portal/me', { bearer });
}

export async function sellerLogin({ email, password, businessId }) {
  const address = email.trim().toLowerCase();
  const invalid = () => reply({ error: 'Credenziali non valide.' }, 401);
  if (!address || !password.trim()) return invalid();

  // DavverooPay passwords have a minimum of 12 characters. Older access
  // codes can be shorter and use the business token endpoint.
  if (Array.from(password).length >= 12 && Buffer.byteLength(password) <= 72) {
    const login = await backendRequest('/api/business/password/login', {
      method: 'POST', body: { email: address, password, businessId },
    });
    if (login.status !== 401) return login;
  }

  return sellerCodeLogin({ email: address, token: password, businessId, legacy: true });
}

// The current seller form uses exactly the DavverooPay activity-code path.
// Do not try the password endpoint first for long activity tokens.
export async function sellerCodeLogin({ email, token, businessId, legacy = false }) {
  const address = email.trim().toLowerCase();
  const code = token.trim();
  const invalid = () => reply({ error: 'Credenziali non valide.' }, 401);
  if (!address || !code) return invalid();

  const login = await backendRequest('/api/business/token/login', {
    method: 'POST', body: legacy ? { token: code } : { token: code, email: address },
  });
  if (!login.ok) return login;
  const result = await login.json();
  // Never treat the caller-supplied/echoed session email as an identity check.
  if (!result?.ok || !Number.isSafeInteger(result.business_id) || result.business_id <= 0 ||
      (businessId && Number(businessId) !== result.business_id)) return invalid();
  const matches = [result.business_email, result.owner_email].some(value =>
    typeof value === 'string' && value.trim().toLowerCase() === address);
  if (!matches) return invalid();
  return reply({ token: result.token });
}

async function backendRequest(path, { method = 'GET', body, privateAccess = false, image = false, session = '', client = '', bearer = '' } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (privateAccess) {
    if (!process.env.DAVVEROO_SHOP_SERVICE_TOKEN) {
      return reply({ error: 'Il collegamento al negozio non è configurato.' }, 503);
    }
    headers['x-storefront-token'] = process.env.DAVVEROO_SHOP_SERVICE_TOKEN;
  }

  if (session) headers['x-storefront-session'] = session;
  if (client) headers['x-storefront-client'] = client;
  if (bearer) headers.Authorization = 'Bearer ' + bearer;

  try {
    const response = await fetch(origin + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    });
    if (image) {
      const contentType = response.headers.get('content-type');
      if (!response.ok || !/^image\/(webp|png|jpeg)$/.test(contentType ?? '')) {
        return reply({ error: 'Immagine non disponibile.' }, response.ok ? 502 : response.status);
      }
      return new Response(response.body, {
        headers: { 'Content-Type': contentType, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
      });
    }
    return reply(await response.json(), response.status);
  } catch {
    return reply({ error: 'Il servizio del negozio è temporaneamente indisponibile.' }, 502);
  }
}

export function reply(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
}

async function handle(request) {
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || 'catalog';
  if (action === 'checkout' || action === 'cancel') {
    return reply({ error: 'Concorda l’acquisto direttamente con il venditore.' }, 410);
  }
  if (request.method === 'GET' && action === 'status') {
    const id = url.searchParams.get('session') ?? '';
    if (!/^cs_(?:test|live)_[A-Za-z0-9]{10,240}$/.test(id)) return reply({ error: 'Ordine non trovato.' }, 404);
    return shopRequest('/checkout/' + id);
  }
  if (request.method === 'GET' && action === 'catalog') {
    const response = await shopRequest('/catalog');
    if (!response.ok) return response;
    const { products, categories } = await response.json();
    return reply({ products, categories });
  }
  return reply({ error: 'Richiesta non valida.' }, 405);
}

export async function readBody(request, limit) {
  if (Number(request.headers.get('content-length')) > limit) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new TypeError();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks).toString('utf8');
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      throw new RangeError();
    }
    chunks.push(value);
  }
}

export default { fetch: handle };
