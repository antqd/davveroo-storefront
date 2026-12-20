# Davveroo Storefront

Davveroo pubblica gli annunci delle attività. Dalla scheda di un annuncio il
cliente contatta il venditore via email. Prezzo, consegna e pagamento si
concordano direttamente con il venditore.

## Pubblicare un annuncio

1. Apri **Pubblica annuncio** e inserisci l’email dell’attività e la password
   o il token che usi su DavverooPay. Se l’email è condivisa da più attività,
   inserisci anche l’ID attività.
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
verificate dagli endpoint DavverooPay `/api/business/password/login` e
`/api/business/token/login`. Per i token viene controllata la corrispondenza
con l’email registrata dell’attività o del titolare. Per
l’amministrazione servono anche `DAVVEROO_ADMIN_PASSWORD_HASH` e
`DAVVEROO_ADMIN_SESSION_KEY`. Configura queste variabili come Sensitive.
Il valore di `DAVVEROO_ADMIN_PASSWORD_HASH` contiene sale e hash esadecimali
separati da `:` (scrypt con N=32768, r=8, p=3, sale di 32 byte e risultato
di 64 byte). La chiave sessione contiene 32 byte casuali in esadecimale.

Con `vercel dev` le funzioni API usano il backend pubblico configurato in
`api/shop.mjs`. Per i collaudi con dati fittizi usa `tests/run.mjs`.
