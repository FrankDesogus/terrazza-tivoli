# Checklist di messa online

Si copia in una issue o in una nota il giorno del lancio e si spunta. Se una voce **bloccante** (🔴) non è a posto,
non si pubblica.

Data prevista: ____________  Responsabile: ____________  Ora di fine lavori: ____________

## A. Dati e permessi

- [ ] 🔴 Telefono e/o WhatsApp inseriti e provati chiamando davvero
- [ ] 🔴 Indirizzo confermato (`address.confirmed = true`)
- [ ] 🔴 Titolare, codice fiscale/partita IVA inseriti
- [ ] 🔴 CIN confermato (`legal.cinConfirmed = true`); codice regionale confermato o rimosso
- [ ] 🔴 Informativa privacy completa, con recapito e data
- [ ] 🔴 Diritto di riutilizzo delle foto confermato per iscritto
- [ ] Risposte pratiche (parcheggio, bagagli, scale, accessibilità, arrivi tardi, bambini, animali) inserite in
      `src/data/services.ts` — o assenti dal sito (mai «non disponibile»)
- [ ] Nomi definitivi delle camere; vista panoramica confermata
- [ ] Tipo di struttura confermato (licenza); deciso se rivendicare/creare la scheda Google (`05-SEO.md` §2)
- [ ] Concordato il dopo-richiesta: conferma, caparra, blocco delle date sui portali (`DATI-MANCANTI.md` §F)
- [ ] Il proprietario ha riletto **italiano e inglese** e approvato (anche con un messaggio)

## B. Codice e qualità

- [ ] `npm run check` verde
- [ ] `npm test` verde
- [ ] `npm run build` in modalità live locale verde (nessun blocco di `validate-release`)
- [ ] `npm run verify` completo verde; `docs/VERIFICA.md` aggiornato
- [ ] Prova su telefono reale (Android e iPhone/Safari) del percorso «scelgo una camera → preparo la richiesta»
- [ ] Nessun testo «Demo», «da completare», «da confermare» visibile
- [ ] Lighthouse mobile: Prestazioni ≥ 90, Accessibilità ≥ 95, SEO = 100
- [ ] `CHANGELOG.md` e `version` aggiornati; tag `v1.0.0` pronto

## C. Cloudflare e dominio

- [ ] Prodotto scelto (D-002) e progetto collegato al repository
- [ ] `NODE_VERSION` impostata; build cache attiva
- [ ] Variabili **solo Production**: `SITE_MODE=live`, `SITE_VARIANT=a`, `SITE_URL=https://…`
- [ ] Anteprime ancora in demo con `noindex` (controllato)
- [ ] Dominio collegato; forma canonica scelta; l'altra forma reindirizza in 301
- [ ] HTTPS attivo, «Always Use HTTPS» attivo
- [ ] Casella email del dominio con SPF/DKIM/DMARC (se esiste)
- [ ] Copia scritta dei record DNS prima della modifica
- [ ] Accesso protetto (se usato per la prova) **tolto**

## D. Verifiche dal vivo (subito dopo la pubblicazione)

- [ ] 🔴 `curl -sI https://dominio/` → 200, nessun `X-Robots-Tag: noindex`
- [ ] 🔴 `curl -s https://dominio/ | grep -ci noindex` → 0
- [ ] `curl -sI https://<progetto>.pages.dev/` → `X-Robots-Tag: noindex` (la copia su pages.dev resta fuori dai motori)
- [ ] `/robots.txt` corretto, indica la sitemap
- [ ] `/sitemap.xml` con solo gli indirizzi live e il dominio giusto
- [ ] Sorgente della home: `canonical`, `hreflang it/en/x-default`, title, description, Open Graph
- [ ] `/en/` e le due pagine privacy raggiungibili
- [ ] Pagina inesistente → vera 404 con pagina dedicata
- [ ] `http://` e l'altra forma del dominio → 301 verso la forma canonica
- [ ] Intestazioni di sicurezza e CSP presenti; console del browser senza errori né richieste esterne
- [ ] Link `tel:`, `wa.me`, «Apri in Mappe» aprono la destinazione giusta
- [ ] Modulo: messaggio composto correttamente; indicazione «dal sito» presente
- [ ] Anteprima di condivisione corretta (WhatsApp, Facebook)
- [ ] Rich Results Test sul JSON-LD (se inserito)

## E. Visibilità

- [ ] Search Console: proprietà *dominio* verificata via DNS; sitemap inviata; ispezione URL della home
      (IT e EN) e richiesta di indicizzazione
- [ ] Bing Webmaster Tools importato/verificato
- [ ] Google Business Profile (se ammessa): sito web, categorie, foto, orari, servizi, descrizione
- [ ] Link al sito aggiunto su social, scheda Google, firma email — **non** negli annunci Booking/Airbnb (D-008)
- [ ] NAP identico ovunque (nome, indirizzo, telefono)

## F. Chiusura

- [ ] Tag `v1.0.0` e voce nel `CHANGELOG.md`
- [ ] Tag `demo-otto-proposte` presente (D-005)
- [ ] `02-ROADMAP.md` aggiornata (fasi 3–4 spuntate)
- [ ] Proprietario informato con: indirizzo del sito, a chi rivolgersi, cosa guardare nelle prime due settimane
- [ ] Promemoria creati: controllo a 7, 30, 90 giorni (`07-POST-LANCIO.md`); rinnovo dominio

## Se qualcosa va storto

Rollback: `04-DEPLOY.md` §7. Non improvvisare modifiche al DNS con il sito in condizioni incerte: prima si
ripristina l'ultimo deploy buono, poi si indaga.
