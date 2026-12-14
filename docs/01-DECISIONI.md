# Registro delle decisioni

Una voce per decisione. Non si cancellano: se una decisione cambia, se ne aggiunge una nuova che la sostituisce.

Stati: **presa** · **da prendere** · **sostituita**.

---

## D-001 — Proposta grafica: A «Terrazza mediterranea»

- **Stato:** presa (13 dicembre 2026, su indicazione di Riccardo)
- **Scelta:** pubblicare la proposta **A**. Caratteri Cormorant Garamond e Figtree; avorio, sabbia, terracotta;
  una pagina da scorrere, camere come capitoli, foto ad arco.
- **Conseguenze**
  - In modalità `live` il sito genera solo A, alla radice (`/`, `/en/`, `/privacy/`, `/en/privacy/`).
  - Le proposte B–H e la pagina di confronto non vanno online. Restano nel repository finché il lancio non è
    stabile (vedi D-005).
  - A è **una sola pagina lunga**: ottima da telefono, ma offre poche pagine indicizzabili. Per la SEO è il limite
    principale: vedi `05-SEO.md`, sezione «Espansione dei contenuti», e D-006.
  - Si possono ancora prendere in prestito elementi da altre proposte (per esempio le schede camera della B)
    solo se si rispettano le regole comuni del README (sezione 4).

## D-002 — Hosting: Cloudflare, sito interamente statico

- **Stato:** presa per il principio; **da prendere** per il prodotto (Pages o Workers con asset statici)
- **Scelta:** nessun server, nessun database, costo di hosting zero.
- **Da decidere prima di creare il progetto su Cloudflare.** La documentazione Cloudflare, riletta il 13/12/2026,
  indica Workers con asset statici come via raccomandata per i nuovi progetti; Pages continua a funzionare ed è
  documentato. Il README (verificato il 13/11/2026) preferiva Pages perché accetta domini con DNS fuori da
  Cloudflare tramite CNAME. **Ricontrollare questo punto sulla documentazione ufficiale** prima di scegliere e
  riportare qui l'esito. Dettagli operativi in `04-DEPLOY.md`.
- **Criterio di scelta:** dove sarà gestito il DNS del dominio? Se passa a Cloudflare, entrambe le strade vanno
  bene e conviene la via raccomandata. Se resta presso il registrar, verificare prima che il prodotto scelto lo
  consenta.

## D-003 — Un solo comando per passare da demo a live

- **Stato:** presa (già implementata)
- **Scelta:** `SITE_MODE`, `SITE_VARIANT`, `SITE_URL` (o `src/config/release.ts`). La build `live` si ferma da sola
  se mancano i dati indispensabili (`src/lib/validate-release.ts`).
- **Regola:** le variabili `live` si impostano **solo nell'ambiente «Production»**; le anteprime restano in
  modalità demo con `noindex`.

## D-004 — Nessun tracciamento, nessuna risorsa esterna

- **Stato:** presa (già implementata)
- **Scelta:** niente analytics, pixel, mappe incorporate, cookie. Content Security Policy rigida.
- **Conseguenza:** per misurare i risultati si usano strumenti che non toccano il sito (Search Console, Bing
  Webmaster Tools, schede Google/OTA) e il metodo descritto in `05-SEO.md`, sezione «Misurazione».
  Introdurre un analytics, anche senza cookie, richiede di modificare la CSP, l'informativa privacy e questa
  decisione.

## D-005 — Che fare delle proposte B–H

- **Stato:** da prendere (proposta: archiviare, non cancellare)
- **Proposta:** al momento del lancio creare il tag `demo-otto-proposte` sul commit precedente e lasciare il
  codice in `main` finché la pubblicazione non è stabile (almeno 30 giorni). Poi, in un rilascio a parte,
  eliminare `src/components/b … h`, i relativi fogli di stile e i caratteri non usati da A
  (alleggerisce build e `astro.config.ts`). Il tag permette di recuperarle.

## D-006 — Pagine aggiuntive per la SEO

- **Stato:** da prendere
- **Questione:** restare con la sola pagina A (più privacy) o aggiungere pagine dedicate (camere, come arrivare,
  guide su Tivoli). La seconda strada richiede sviluppo (nuove rotte in `src/lib/routes.ts`, testi in
  `src/i18n/`, regole comuni) e contenuti confermati dal proprietario.
- **Proposta:** lanciare con la sola A, per non ritardare la messa online; pianificare le pagine aggiuntive nella
  fase 5 con i dati reali (richieste ricevute, query in Search Console). Dettagli in `05-SEO.md`.

## D-007 — Lingue

- **Stato:** presa
- **Scelta:** italiano (lingua principale, alla radice) e inglese (`/en/`), con `hreflang` reciproco e
  `x-default` verso l'italiano. Lo spagnolo è parlato dal gestore ma non è tra le lingue del sito: valutarlo
  solo dopo il lancio, se le richieste lo giustificano.

## D-008 — Portali: nessun link al sito negli annunci

- **Stato:** presa (14 dicembre 2026)
- **Scelta:** il link al sito va su profili social, scheda Google (se ammessa), firma email e materiali propri;
  **non** negli annunci Booking e Airbnb. Airbnb vieta i link che portano fuori dalla piattaforma e le richieste di
  recensione su altri siti (pena la sospensione dell'annuncio); per Booking le regole vanno verificate prima di
  inserire indirizzi o contatti.
- **Conseguenza:** il collegamento tra portali e sito è il **nome**: la ricerca «La Terrazza Tivoli» deve portare al
  sito. Vedi `05-SEO.md` §2 e §6.
