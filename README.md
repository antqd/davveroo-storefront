# Davveroo Storefront

Davveroo pubblica gli annunci delle attività. Dalla scheda di un annuncio il
cliente contatta il venditore via email. Prezzo, consegna e pagamento si
concordano direttamente con il venditore.

## Pubblicare un annuncio

1. Apri **Pubblica annuncio** e inserisci l’email dell’attività e il codice
   attività (token) che usi su DavverooPay.
2. Inserisci titolo, descrizione, categoria, prezzo richiesto ed email pubblica
   per i contatti. Puoi caricare una foto JPEG, PNG o WebP fino a 20 MB.
3. Salva con **Visibile negli annunci** per pubblicare. Da **Modifica** puoi
   aggiornare l’annuncio, indicare che il prodotto è esaurito o ritirarlo.

Il catalogo conserva ricerca, preferiti, categorie e filtri. Gli annunci
preesistenti di Davveroo usano il contatto `info@davveroo.it`. Da `/admin`
l’amministratore può gestire categorie, caratteristiche, varianti e disponibilità.
Gli ordini storici si possono consultare nell’area clienti e nel pannello
amministratore.

## Collaudo in locale

Su Linux servono Node.js 22, MySQL 8 con `mysqld` nel `PATH`, `patch`, Playwright
con Chromium e una copia del backend con le sue dipendenze installate. Dalla
directory dello storefront esegui

```sh
node tests/run.mjs ../backend
```

Il percorso del backend è facoltativo e il valore predefinito è `../backend`.
Se Playwright è installato separatamente, indica la directory `node_modules` con
`NODE_PATH`. Per usare un eseguibile Chromium specifico imposta
`CHROMIUM_EXECUTABLE_PATH`.

Il comando copia i moduli necessari in una directory temporanea e avvia MySQL
su un socket privato senza rete. Usa la versione del backend che contiene
la migrazione `20261219160000_storefront_marketplace`.
Ogni gruppo di test usa un database nuovo con dati fittizi. Le prove coprono
accesso DavverooPay, annunci, foto, offerte, ruoli, navigazione da tastiera,
interruzioni di rete e migrazione con ordini precedenti. Le email di prova
restano in memoria. Per contatti e offerte si controllano destinatario, oggetto
e testo del link email. Alla fine il comando spegne MySQL e rimuove i file
temporanei. Un errore restituisce un codice di uscita diverso da zero.

## Backend e rilascio

Il frontend e le API proxy sono distribuiti su Vercel. Il backend Express e
MySQL si trovano nel progetto privato `davveroo-backend` su `api.davveroo.it`.
Il rilascio del backend comprende l’accesso con le credenziali DavverooPay e
la migrazione `20261219160000_storefront_marketplace`.
Prima del rilascio controlla le migrazioni pendenti e confrontale con lo schema
presente sul server. L’aggiornamento degli annunci aggiunge il collegamento
all’attività, l’email pubblica e disattiva il checkout. Dopo la migrazione,
rigenera il client Prisma e riavvia l’API con il suo processo di rilascio.
Se il servizio annunci è indisponibile, il sito può ancora mostrare il nome
dell’attività verificata da DavverooPay e consente di riprovare o uscire.

Il proxy usa la variabile Vercel `DAVVEROO_SHOP_SERVICE_TOKEN`, con lo stesso
valore di `STOREFRONT_ADMIN_TOKEN` nel backend. Le credenziali venditore vengono
verificate dal normale endpoint DavverooPay `/api/business/token/login`.
Il vecchio formato della richiesta resta compatibile per le schede già aperte.
Per i token viene controllata la corrispondenza
con l’email registrata dell’attività o del titolare. Per
l’amministrazione servono anche `DAVVEROO_ADMIN_PASSWORD_HASH` e
`DAVVEROO_ADMIN_SESSION_KEY`. Configura queste variabili come Sensitive.
Il valore di `DAVVEROO_ADMIN_PASSWORD_HASH` contiene sale e hash esadecimali
separati da `:` (scrypt con N=32768, r=8, p=3, sale di 32 byte e risultato
di 64 byte). La chiave sessione contiene 32 byte casuali in esadecimale.

Con `vercel dev` le funzioni API usano il backend pubblico configurato in
`api/shop.mjs`. Per i collaudi con dati fittizi usa `tests/run.mjs`.

### Verifica prima di pubblicare il marketplace

Il catalogo di produzione deve includere il campo `seller` per ogni prodotto:
oggetto con nome e indirizzo per gli annunci degli esercenti, `null` esplicito
per i prodotti storici Davveroo. Un campo assente non deve essere interpretato
come un annuncio Davveroo: in quel caso il contatto è non disponibile.

Verificare il rilascio del modulo storefront e la migrazione sul server,
senza modificare gli altri flussi DavverooPay. Collaudare con un'attività
autorizzata: login con email e codice, bozza, foto, pubblicazione controllata,
contatto giusto, ritiro e isolamento da una seconda attività. Nessun incasso
è necessario per questo collaudo. Test indipendenti dei proxy e dei contatti:
`node --test tests/check-storefront-release.mjs`.

## Percorso acquisto e contatto

La scheda annuncio organizza prezzo, disponibilità e identità del venditore
accanto ad azioni di contatto/offerta. I due moduli compongono una bozza email
indirizzata al venditore verificato dal catalogo; non esiste ancora un inbox o
una chat interna. Nessun invio automatico viene effettuato e nessuna offerta
costituisce un ordine. Il riepilogo acquisto è chiaramente un'anteprima, con
spedizione e totale non calcolati e pagamento disattivato. Gli ordini storici
mostrano soltanto lo stato e l'eventuale codice di tracciamento registrati.

Per completare il flusso marketplace, coordinare il backend:
- Rilasciare e verificare la migrazione marketplace, l'identità venditore e il
  servizio annunci, prima di consentire nuove pubblicazioni reali.
- Conversazioni e messaggi persistenti: ID cliente e attività derivati dalle
  rispettive sessioni, isolamento in lettura/scrittura, notifiche, rate limit,
  segnalazioni e moderazione. Offerte persistenti con prezzo in centesimi,
  variante, disponibilità, scadenza, accettazione/rifiuto e idempotenza.
- Ordini e checkout: preventivo del totale calcolato sul server, scorte
  atomiche, attività destinataria verificata, autorizzazione del modello
  Stripe Connect, webhook firmati e idempotenti, riconciliazione/rimborsi.
  Nessun fallback verso la piattaforma per un destinatario non valido.
- Consegna/ritiro: costo e modalità confermati prima del pagamento, corriere
  e codice tracking, eventi di spedizione affidabili, consegna confermata,
  assistenza e contestazioni. Un codice tracking non prova la consegna.
- Qualunque protezione acquisti, ritenzione fondi o rilascio dopo consegna
  richiede una soluzione e condizioni approvate; non presentarla come attiva
  sulla base del solo checkout.
- Aggiungere collaudi con due account, un annuncio vero autorizzato e ambiente
  di pagamento test, poi attivare il flusso reale solo dopo esito positivo.

Test puntuali senza DB: `node --test tests/check-marketplace-flow.mjs tests/check-storefront-release.mjs`.
