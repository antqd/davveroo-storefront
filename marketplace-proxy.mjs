import { readBody, reply, shopRequest } from './api/shop.mjs';

const uuid = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const item = resource => new RegExp('^' + resource + '/' + uuid + '$');
const action = (resource, names) => new RegExp('^' + resource + '/' + uuid + '/(?:' + names + ')$');
const read = [item('threads'), item('orders'), /^(threads|orders|notifications)$/];
const write = [action('threads', 'messages|offers'), action('offers', 'decision'), /^notifications\/read$/];
const buyerWrite = [/^threads$/, action('orders', 'checkout|receive|dispute')];
const sellerWrite = [action('orders', 'ship')];

export async function marketplaceRequest(request, url, credentials) {
  const { session, bearer } = credentials;
  if (!session && !bearer) return reply({ error: 'Accedi per continuare.' }, 401);
  const isRead = request.method === 'GET';
  if (!isRead && request.method !== 'POST') return reply({ error: 'Metodo non consentito.' }, 405);
  const resource = url.searchParams.get('resource') ?? '';
  const operations = isRead ? read : [...write, ...(bearer ? sellerWrite : buyerWrite)];
  if (!operations.some(pattern => pattern.test(resource))) return reply({ error: 'Risorsa non trovata.' }, 404);

  const query = new URLSearchParams();
  for (const name of ['page', 'before', 'after']) {
    const value = url.searchParams.get(name);
    if (value !== null) {
      if (!/^\d{1,10}$/.test(value)) return reply({ error: 'Paginazione non valida.' }, 400);
      query.set(name, value);
    }
  }
  const path = (bearer ? '/seller' : '/account') + '/marketplace/' + resource + (query.size ? '?' + query : '');
  const options = { ...credentials, privateAccess: true };
  if (isRead) return shopRequest(path, options);
  if (request.headers.get('origin') !== url.origin) return reply({ error: 'Richiesta non consentita.' }, 403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return reply({ error: 'Formato non valido.' }, 415);
  }
  let body;
  try { body = JSON.parse(await readBody(request, 16384)); }
  catch (error) { return reply({ error: 'Dati non validi.' }, error instanceof RangeError ? 413 : 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply({ error: 'Dati non validi.' }, 400);
  return shopRequest(path, { ...options, method: 'POST', body });
}
