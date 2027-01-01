import { listingSeller } from './shop-filters.js';

const money = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const cash = cents => money.format(cents / 100);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

// Compose only a draft in the buyer's email app. No message is sent or
// stored by Davveroo, and the destination is derived from the listing.
export function contactDraft(product, subject, { kind = 'message', message = '', offer = '' } = {}) {
  const seller = listingSeller(product);
  if (!seller || !['message', 'offer'].includes(kind)) return null;
  const title = String(subject).replace(/[\r\n]/g, ' ').trim().slice(0, 240);
  const note = String(message).trim().slice(0, 1200);
  let body = note;
  if (kind === 'offer') {
    const raw = String(offer).trim().replace(',', '.');
    if (!/^\d{1,5}(\.\d{1,2})?$/.test(raw)) return null;
    const cents = Math.round(Number(raw) * 100);
    if (!Number.isSafeInteger(cents) || cents < 1 || cents > 9999999) return null;
    body = 'Ciao, ti propongo ' + cash(cents) + ' per ' + title + '.' + (note ? '\n\n' + note : '');
  } else if (!note) return null;
  const topic = (kind === 'offer' ? 'Offerta per ' : 'Annuncio Davveroo: ') + title;
  return 'mailto:' + encodeURIComponent(seller.email).replace(/%40/g, '@') +
    '?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
}

export function purchasePreview(product, displayed) {
  return `<dialog class="flow-dialog" id="purchase-preview" aria-labelledby="purchase-preview-title">
    <div class="flow-dialog-head"><div><p class="eyebrow">Percorso acquisto</p><h2 id="purchase-preview-title">Riepilogo acquisto</h2></div>
      <button type="button" class="flow-close" data-close-dialog aria-label="Chiudi riepilogo">×</button></div>
    <div class="flow-order-summary"><strong>${esc(product.name)}</strong><dl><div><dt>Prezzo annuncio</dt><dd>${esc(displayed)}</dd></div>
      <div><dt>Spedizione</dt><dd>Da concordare</dd></div><div class="flow-total"><dt>Totale</dt><dd>Non calcolabile</dd></div></dl></div>
    <ol class="flow-preview-steps"><li><strong>1 · Accordo</strong><span>Disponibilità, prezzo e consegna</span></li>
      <li><strong>2 · Pagamento integrato</strong><span>Non ancora attivo</span></li>
      <li><strong>3 · Spedizione e tracciamento</strong><span>Non ancora integrati per i nuovi annunci</span></li></ol>
    <p class="flow-notice">Questa è un’anteprima informativa. Davveroo non incassa denaro, non calcola la spedizione e non offre protezione acquisti per questo annuncio.</p>
    <button class="btn flow-full" type="button" disabled>Procedi al pagamento (non attivo)</button>
    <a class="text-link flow-order-link" href="#/account">Consulta gli ordini precedenti</a></dialog>`;
}

export function contactDialog(product, subject, displayed) {
  const seller = listingSeller(product);
  if (!seller) return '';
  return `<dialog class="flow-dialog" id="contact-dialog" aria-labelledby="contact-title">
    <div class="flow-dialog-head"><div><p class="eyebrow">Contatto venditore</p><h2 id="contact-title">Scrivi al venditore</h2></div><button type="button" class="flow-close" data-close-dialog aria-label="Chiudi messaggio">×</button></div>
    <div class="flow-contact-intro"><strong>${esc(seller.name)}</strong><span>${esc(product.name)} · ${esc(displayed)}</span></div>
    <div class="flow-channel"><strong>Conversazione via email</strong><p>La chat interna non è ancora attiva. Il messaggio verrà aperto nella tua app email, non inviato automaticamente da Davveroo.</p></div>
    <form id="contact-form" class="flow-contact-form"><label id="offer-field" hidden>La tua proposta (€)<input name="offer" type="number" min="0.01" max="99999.99" step="0.01" inputmode="decimal" disabled></label>
      <label id="message-label">Messaggio<textarea name="message" rows="4" maxlength="1200" placeholder="Ciao, è ancora disponibile?"></textarea></label>
      <p class="flow-notice">Non condividere password, codici di accesso o dati della carta. Il pagamento non è gestito da Davveroo.</p>
      <a class="btn flow-full" id="open-contact-email" aria-disabled="true">Apri app email</a>
      <p class="muted" id="contact-help" role="status">Compila i campi per preparare il messaggio.</p>
    </form></dialog>`;
}

export function bindMarketplaceDialogs(root, product, subject, displayed) {
  const contact = root.querySelector('#contact-dialog');
  const preview = root.querySelector('#purchase-preview');
  function open(dialog, trigger) {
    if (!dialog || typeof dialog.showModal !== 'function') return false;
    dialog.showModal();
    dialog.addEventListener('close', () => { if (trigger?.isConnected) trigger.focus(); }, { once: true });
    return true;
  }
  root.querySelector('[data-purchase-preview]')?.addEventListener('click', event => open(preview, event.currentTarget));
  for (const dialog of [contact, preview]) {
    dialog?.querySelector('[data-close-dialog]')?.addEventListener('click', () => dialog.close());
    dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
  if (!contact) return;
  const form = contact.querySelector('#contact-form');
  const offer = form.elements.offer;
  const note = form.elements.message;
  const link = contact.querySelector('#open-contact-email');
  const help = contact.querySelector('#contact-help');
  let kind = 'message';
  function refresh() {
    const destination = contactDraft(product, subject, { kind, message: note.value, offer: offer.value });
    if (destination) {
      link.href = destination;
      link.removeAttribute('aria-disabled');
      help.textContent = 'Si aprirà l’app email. Potrai rileggere il testo e inviarlo tu.';
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
      help.textContent = kind === 'offer' ? 'Inserisci un importo valido.' : 'Scrivi un messaggio.';
    }
  }
  for (const trigger of root.querySelectorAll('[data-contact-kind]')) {
    trigger.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof contact.showModal !== 'function') return;
      event.preventDefault();
      kind = trigger.dataset.contactKind;
      const isOffer = kind === 'offer';
      contact.querySelector('#contact-title').textContent = isOffer ? 'Proponi un prezzo' : 'Scrivi al venditore';
      form.querySelector('#offer-field').hidden = !isOffer;
      offer.disabled = !isOffer;
      offer.value = '';
      note.value = isOffer ? '' : 'Ciao, è ancora disponibile?';
      refresh();
      if (open(contact, trigger)) (isOffer ? offer : note).focus();
    });
  }
  form.addEventListener('input', refresh);
  form.addEventListener('submit', event => { event.preventDefault(); refresh(); if (link.hasAttribute('href')) link.click(); });
  link.addEventListener('click', event => {
    refresh();
    if (!link.hasAttribute('href')) event.preventDefault();
  });
}

const steps = [
  ['paid', 'Pagamento ricevuto'],
  ['preparing', 'In preparazione'],
  ['shipped', 'Spedito'],
];
export function orderProgress(status) {
  const index = steps.findIndex(([state]) => state === status);
  return steps.map(([key, label], i) => ({
    key, label, state: index < 0 || i > index ? 'pending' : i === index ? 'current' : 'complete',
  }));
}
