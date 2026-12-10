# Davveroo Storefront

Il negozio pubblico e il pannello `/admin` sono distribuiti su Vercel. Il backend
Express e il database del negozio sono gestiti su `api.davveroo.it` nel progetto
privato `davveroo-backend`. Le API Vercel inoltrano solo le operazioni del negozio.

## Primo avvio

1. Apri `/admin` e accedi con `info@davveroo.it` e la password amministratore.
2. In **Catalogo**, aggiungi i prodotti reali con SKU, categoria, prezzo IVA
   inclusa e disponibilità. Puoi caricare un’immagine JPEG, PNG o WebP dal computer
   (fino a 20 MB, ridimensionata al salvataggio) o indicare un URL HTTPS. Spunta
   **Visibile nel negozio** per pubblicarli. Per ritirare un articolo, togli la spunta.
3. In **Spedizioni e pagamenti**, imposta i Paesi di destinazione e la tariffa per
   ordine, quindi abilita gli acquisti online. Stripe gestisce il pagamento con carta
   e la raccolta dell’indirizzo. Il catalogo è vuoto finché non pubblichi un prodotto.
4. In **Ordini**, apri i dettagli degli ordini pagati, avvia la preparazione e
   registra la spedizione e il tracking.

Su Vercel, configura come Sensitive `DAVVEROO_ADMIN_PASSWORD_HASH` (sale e hash
esadecimali separati da `:`, derivati con scrypt: N=32768, r=8, p=3, sale di 32
byte e risultato di 64 byte), `DAVVEROO_ADMIN_SESSION_KEY` (32 byte casuali
esadecimali) e `DAVVEROO_SHOP_SERVICE_TOKEN` (lo stesso segreto del backend
`STOREFRONT_ADMIN_TOKEN`). Un nuovo deploy carica le modifiche a queste variabili.
La sessione amministratore scade dopo quattro ore. Il cambio password invalida
le sessioni esistenti.

## Catalogo e filtri

- Da **Categorie**, crea reparti e sottocategorie. I prodotti già presenti
  conservano la categoria precedente finché non ne assegni una nuova.
- Nel prodotto puoi aggiungere marchio, destinatari e caratteristiche filtrabili
  come materiale, memoria e compatibilità. Aggiungi più valori quando servono.
- Attiva la gestione per varianti per vendere combinazioni come **Taglia M ·
  Colore Blu**. Dai a ogni variante uno SKU distinto e una quantità. Il prezzo
  della variante può ereditare quello del prodotto. Le varianti si possono
  disattivare singolarmente. Le scorte si modificano in **Magazzino**.
- Il catalogo pubblico mostra le categorie usate e combina i filtri di categoria,
  marchio, destinatari, caratteristiche, prezzo e disponibilità. I filtri sulle
  opzioni devono corrispondere alla stessa variante.

## Area clienti

Da **Area clienti** il cliente può attivare il proprio account tramite email,
recuperare la password e consultare gli ordini effettuati dopo l’accesso. I dati
del profilo, le sessioni e i riferimenti agli ordini sono salvati dal backend.
Il negozio consente anche il checkout come ospite.

Per avviare anche le funzioni API in locale, usa `vercel dev`. Il backend di
produzione è l’origine configurata in `api/shop.mjs`.
