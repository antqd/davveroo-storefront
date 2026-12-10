const root = 'https://api.davveroo.it/api/storefront';
const customerCookieName = '__Host-davveroo-customer';

export function customerSession(request) {
  const match = (request.headers.get('cookie') || '').match(/(?:^|;\s*)__Host-davveroo-customer=([0-9a-f]{64})(?=;|$)/);
  return match?.[1] ?? '';
}

export function customerCookie(token, lifetime) {
  return customerCookieName + '=' + token + '; Path=/; Max-Age=' + lifetime + '; Secure; HttpOnly; SameSite=Lax';
}

export async function shopRequest(path, { method = 'GET', body, privateAccess = false, image = false, session = '', client = '' } = {}) {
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

  try {
    const response = await fetch(root + path, {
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
  if (request.method === 'GET' && action === 'catalog') return shopRequest('/catalog');
  if (request.method === 'GET' && action === 'status') {
    const id = url.searchParams.get('session') ?? '';
    if (!/^cs_(?:test|live)_[A-Za-z0-9]{10,240}$/.test(id)) return reply({ error: 'Ordine non trovato.' }, 404);
    return shopRequest('/checkout/' + id);
  }
  if (request.method === 'POST' && ['checkout', 'cancel'].includes(action)) {
    if (request.headers.get('origin') !== url.origin) return reply({ error: 'Richiesta non consentita.' }, 403);
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'Formato non valido.' }, 415);
    try {
      const path = action === 'checkout' ? '/checkout' : '/checkout/cancel';
      const session = customerSession(request);
      const response = await shopRequest(path, {
        method: 'POST',
        body: JSON.parse(await readBody(request, 4096)),
        session,
        privateAccess: Boolean(session),
      });
      if (session && response.status === 401) response.headers.set('Set-Cookie', customerCookie('', 0));
      return response;
    } catch (error) {
      return reply({ error: 'Carrello non valido.' }, error instanceof RangeError ? 413 : 400);
    }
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
