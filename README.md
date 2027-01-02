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
su un socket privato senza rete. Usa un checkout del backend con entrambe
le migrazioni marketplace.
Ogni gruppo di test usa un database nuovo con dati fittizi. Le prove coprono
accesso DavverooPay, annunci, foto, offerte, ruoli, navigazione da tastiera,
interruzioni di rete, entrambe le migrazioni con ordini precedenti e il
flusso marketplace con Stripe simulato e webhook firmati. Le email di prova
restano in memoria. Per contatti e offerte si controllano destinatario, oggetto
e testo del link email. Alla fine il comando spegne MySQL e rimuove i file
temporanei. Un errore restituisce un codice di uscita diverso da zero.

## Backend e rilascio

Il frontend e le API proxy sono distribuiti su Vercel. Il backend Express e
MySQL si trovano nel progetto privato `davveroo-backend` su `api.davveroo.it`.
Nel checkout di rilascio del backend applica le patch nell’ordine indicato.

1. La migrazione `20261219160000_storefront_marketplace` collega gli annunci
   alle attività e introduce le rotte venditore. Disattiva la creazione di
   ordini tramite il checkout precedente.
2. La migrazione `20270102143000_storefront_transactions` introduce le API
   marketplace.

Controlla lo stato di Prisma e le migrazioni pendenti sul server prima di
applicarle. Dopo la migrazione rigenera il client Prisma, riavvia il backend
con il suo processo di rilascio e distribuisci il proxy Vercel. Il catalogo
aggiornato include il campo `seller`. Una sessione DavverooPay valida può
mostrare `listingsUnavailable: true` durante un disservizio degli annunci.
I log Vercel riportano lo stato HTTP del backend e la presenza della
variabile di servizio.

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

Le API marketplace qui sotto gestiscono le transazioni. Il collegamento
delle schermate alle API richiede un aggiornamento del frontend.

Test puntuali senza DB: `node --test tests/check-marketplace-flow.mjs tests/check-storefront-release.mjs`.

## API marketplace

Il proxy usa `/api/account?action=marketplace&resource=…` per il cliente e
`/api/seller?action=marketplace&resource=…` per il venditore. Usa il cookie
della rispettiva area e JSON per le richieste POST dalla stessa origine.
Gli importi sono interi in centesimi di euro.

| Metodo e risorsa | Uso |
| --- | --- |
| `GET threads`, `GET threads/{id}` | Elenco delle conversazioni e dettaglio con messaggi e offerte. Usa `page` per l’elenco e `before` con `nextBefore` per i messaggi precedenti. |
| `POST threads` | Il cliente apre una conversazione con `listingId`. |
| `POST threads/{id}/messages` | Invia un messaggio con `message`. |
| `POST threads/{id}/offers` | Cliente o venditore propone `itemAmount` e `shippingAmount`. |
| `POST offers/{id}/decision` | Il destinatario usa `action: "accept"` o `"reject"`. L’autore può usare `"cancel"` mentre l’offerta è in attesa. L’accettazione riserva una unità e restituisce l’ordine. Le offerte gestiscono gli annunci singoli. |
| `GET orders`, `GET orders/{id}` | Elenco paginato e dettaglio degli ordini marketplace. |
| `POST orders/{id}/checkout` | Il cliente indica `country` e riceve l’URL Stripe Checkout. Il checkout raccoglie l’indirizzo. Il webhook conferma il pagamento. |
| `POST orders/{id}/ship` | Il venditore di un ordine pagato registra `carrier` e `trackingCode`. |
| `POST orders/{id}/receive`, `POST orders/{id}/dispute` | Il cliente conferma la ricezione o apre una contestazione con `reason`. |
| `GET notifications`, `POST notifications/read` | Notifiche in-app con conteggio non lette e cursore `after`. Il POST riceve `ids` per segnarle come lette. |

L’assistenza usa la sessione amministratore e `GET /admin?dati=marketplace`
con `disputed=true` per filtrare le contestazioni aperte. Allo stesso URL
invia `POST` con `id`, `action: "resolve"` e `resolution` per chiudere una
contestazione, oppure con `action: "refund"` per rimborsare l’importo residuo.
Il venditore inserisce manualmente i dati della spedizione. Una protezione
acquisti richiede un progetto e un’approvazione dedicati.

## Stripe Connect

Imposta `STOREFRONT_ORIGIN` sull’origine HTTPS dello storefront. Per la
piattaforma usata dall’attività, configura la relativa chiave Stripe
(`STRIPE_SECRET_KEY` per `default`, `STRIPE_SECRET_KEY2` per `dojo`) e il
segreto Connect (`STOREFRONT_CONNECT_WEBHOOK_SECRET` o
`STOREFRONT_CONNECT_WEBHOOK_SECRET_DOJO`). Il checkout esegue un addebito
diretto sul conto Connect dell’attività e blocca il conto piattaforma o un
conto privo di capacità di pagamento. Stripe Checkout gestisce il pagamento
con carta. Le prenotazioni scadono dopo 24 ore senza avvio del pagamento.
La sessione Checkout ha una finestra di 45 minuti. Il backend riconcilia
pagamenti e rimborsi sul conto Connect registrato per l’ordine.

In Stripe configura l’origine degli eventi su **Account collegati** e
usa `/api/storefront/connect/webhook/default` o
`/api/storefront/connect/webhook/dojo` su `api.davveroo.it`. Sottoscrivi
`checkout.session.completed`, `checkout.session.expired`,
`charge.refunded`, `refund.created`, `refund.updated`, `refund.failed`
e `charge.dispute.created`, `charge.dispute.updated`,
`charge.dispute.closed`. Esegui una transazione e un rimborso in Stripe
Test Mode su un conto collegato prima di abilitare i pagamenti reali.
