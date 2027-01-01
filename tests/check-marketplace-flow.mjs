import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contactDraft, contactDialog, purchasePreview, orderProgress } from '../marketplace-flow.js';

const item = { id: 8, name: 'Tastiera <test>', seller: { name: 'Negozio & Figli', email: 'offerta+8@example.test' } };
test('contact opens a prefilled email for the listing seller, not an automatic send', () => {
  const draft = new URL(contactDraft(item, 'Tastiera & Variante', { message: 'È disponibile?' }));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(decodeURIComponent(draft.pathname), item.seller.email);
  assert.equal(draft.searchParams.get('subject'), 'Annuncio Davveroo: Tastiera & Variante');
  assert.equal(draft.searchParams.get('body'), 'È disponibile?');
  assert.equal(contactDraft(item, 'Titolo', { message: ' ' }), null);
});
test('offer validates cents, formats the amount and retains the message', () => {
  const draft = new URL(contactDraft(item, 'Tastiera', { kind: 'offer', offer: '42,50', message: 'Ritiro a mano' }));
  assert.equal(decodeURIComponent(draft.pathname), item.seller.email);
  assert.match(draft.searchParams.get('body'), /42,50/);
  assert.match(draft.searchParams.get('body'), /Ritiro a mano/);
  for (const offer of ['0', '-1', 'Infinity', '1e2', '1.999', '100000', '']) {
    assert.equal(contactDraft(item, 'Tastiera', { kind: 'offer', offer }), null);
  }
});
test('cannot contact a demo or listing without verified seller attribution', () => {
  for (const product of [{ ...item, isDemo: true }, { name: 'Senza venditore' }, { ...item, seller: { name: 'A', email: 'a@b.test,c@d.test' } }]) {
    assert.equal(contactDraft(product, 'Titolo', { message: 'Ciao' }), null);
    assert.equal(contactDialog(product, 'Titolo', '10 €'), '');
  }
});
test('preview never contains enabled payment action, escaped title and unknown shipment/total', () => {
  const html = purchasePreview(item, '42,50 €');
  assert.match(html, /Tastiera &lt;test&gt;/);
  assert.match(html, /Da concordare/);
  assert.match(html, /Non calcolabile/);
  assert.match(html, /disabled>Procedi al pagamento \(non attivo\)/);
  assert.match(html, /non offre protezione acquisti/);
  assert.ok(!html.includes('/api/shop?action=checkout'));
});
test('order progress is driven by actual status and never fabricates delivery', () => {
  assert.deepEqual(orderProgress('paid').map(s=>s.state), ['current','pending','pending']);
  assert.deepEqual(orderProgress('preparing').map(s=>s.state), ['complete','current','pending']);
  assert.deepEqual(orderProgress('shipped').map(s=>s.state), ['complete','complete','current']);
  assert.deepEqual(orderProgress('unknown').map(s=>s.state), ['pending','pending','pending']);
  assert.ok(orderProgress('shipped').every(s=>!s.label.includes('Consegnato')));
});
