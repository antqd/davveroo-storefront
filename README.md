# Davveroo.it — anteprima e-commerce
Frontend autonomo, ispirato alla struttura del negozio DMStreetwear, con palette DavverooPay e illustrazioni proprie. Nessun servizio o dato DMStreetwear è riutilizzato.
## Avvio
Dalla cartella del progetto: `python3 -m http.server 4173`. Apri http://localhost:4173.
Home, catalogo, ricerca, filtri, ordinamento, schede, preferiti, carrello laterale e riepilogo sono dimostrativi. Prezzi e articoli sono esempi, non offerte. Non ci sono pagamenti, ordini o invio di dati personali. Il carrello e i preferiti restano nel browser.
## Prima di mettere online su davveroo.it
- Collegare un feed/API Sellrapido autorizzato lato server, verificare SKU, disponibilità, IVA, spedizione e prezzi. Non usare dati demo in produzione.
- Collegare il checkout esistente o implementarne uno server-side dopo accordo sulla soluzione; collaudare un ordine completo e la gestione degli esiti. Non riusare i servizi, gli account o le chiavi DMStreetwear.
- Predisporre URL dei prodotti e redirect SEO da quelli esistenti, pagine legali e resi, e un piano di rollback. Il dominio davveroo.it e il DNS attuale non sono stati modificati.
- Sostituire il routing ad hash con URL indicizzabili prima del lancio.
