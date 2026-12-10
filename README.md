# Davveroo Storefront

Il negozio pubblico e il pannello `/admin` sono distribuiti su Vercel. Il backend
Express e il database del negozio sono gestiti su `api.davveroo.it` nel progetto
privato `davveroo-backend`. Le API Vercel inoltrano solo le operazioni del negozio.

## Primo avvio

1. Apri `/admin` con il codice amministratore.
2. In **Catalogo**, aggiungi i prodotti reali con SKU, categoria, prezzo IVA
   inclusa, disponibilità e, se presente, URL HTTPS dell’immagine. Spunta
   **Visibile nel negozio** per pubblicarli. Per ritirare un articolo, togli la spunta.
3. In **Spedizioni e pagamenti**, imposta i Paesi di destinazione e la tariffa per
   ordine, quindi abilita gli acquisti online. Stripe gestisce il pagamento con carta
   e la raccolta dell’indirizzo. Il catalogo è vuoto finché non pubblichi un prodotto.
4. In **Ordini**, apri i dettagli degli ordini pagati, avvia la preparazione e
   registra la spedizione e il tracking.

Su Vercel, configura le variabili Sensitive `DAVVEROO_ADMIN_ACCESS_CODE` (64
caratteri esadecimali) e `DAVVEROO_SHOP_SERVICE_TOKEN` (lo stesso segreto del
backend `STOREFRONT_ADMIN_TOKEN`). Un nuovo deploy carica le modifiche a queste
variabili. La sessione amministratore scade dopo quattro ore.

Per avviare anche le funzioni API in locale, usa `vercel dev`. Il backend di
produzione è l’origine configurata in `api/shop.mjs`.
