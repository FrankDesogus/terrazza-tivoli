# La Terrazza · Tivoli — sito vetrina (otto proposte)

Otto proposte complete e navigabili per il sito de **La Terrazza**, struttura ricettiva a Tivoli.
Sito statico costruito con [Astro](https://astro.build) e TypeScript, pensato per **Cloudflare Pages gratuito**:
nessun server sempre acceso, nessun database, nessun abbonamento.

Stessi contenuti verificati, otto identità diverse. La pagina `/` le mette a confronto; ogni proposta è
all'indirizzo `/demo-<lettera>/` (inglese: `/demo-<lettera>/en/`).

| Demo | Nome | In breve | Caratteri |
| --- | --- | --- | --- |
| **A** | Terrazza mediterranea | calda ed editoriale: avorio, sabbia, terracotta; una pagina da scorrere, camere come capitoli, foto ad arco | Cormorant Garamond, Figtree |
| **B** | Boutique contemporanea | essenziale: bianco e nero con un accento verde-petrolio; pagina sintetica più una scheda per ogni camera | Instrument Sans |
| **C** | Belvedere al tramonto | scura e fotografica: il panorama a tutto schermo, barra delle sezioni sempre in vista, fotografie a pellicola | Fraunces, Manrope |
| **D** | I colori del logo | nasce dal logo della struttura: verde-acqua, giallo sole, forme morbide; su telefono si usa come un'app | Marcellus, Plus Jakarta Sans |
| **E** | Quattro colori | tipografica: ogni camera ha il colore della sua parete (sempre con il nome), confronto in primo piano | Bricolage Grotesque |
| **F** | Cartoline da Tivoli | calda e giocosa: fotografie come cartoline, timbri e bordi da posta aerea, pochi accenti scritti a mano | DM Serif Display, Caveat, Figtree |
| **G** | Una giornata a La Terrazza | narrativa: dall'arrivo alla partenza, con la luce che cambia; scorciatoie per chi ha fretta | Newsreader, Manrope |
| **H** | Biglietto da visita | la più immediata da telefono: una colonna, l'essenziale subito, il resto in sezioni che si aprono | Outfit |

**Stato al 14 novembre 2026:** tutte le proposte A–H sono integrate nel progetto principale.
Le copie di lavoro temporanee usate durante la costruzione non vanno ricopiate sopra questi file:
contengono versioni precedenti dei componenti condivisi. Per proseguire, partire da questa cartella e
dal rapporto di verifica aggiornato. Restano da scegliere la proposta definitiva e completare i dati
elencati in `docs/DATI-MANCANTI.md`.

**Proposta scelta: A** (13 dicembre 2026). Roadmap, flusso di lavoro, deploy, SEO e checklist di lancio sono in
[`docs/00-INDICE.md`](docs/00-INDICE.md).

**Le demo non sono pubblicate e non vanno indicizzate** (vedi la sezione 5). Le proposte si possono combinare:
condividono dati, componenti e regole, cambia solo la veste (`src/components/<lettera>/` e
`src/styles/<lettera>.css`).

### Che cosa hanno in comune tutte le proposte

Pensate prima di tutto per chi arriva **da telefono**, tutte permettono di:

1. capire subito che cos'è e dov'è: nel primo schermo una fotografia vera, un messaggio breve, un'azione chiara;
2. vedere e **confrontare le camere**: foto, nome, ospiti, letti, vista, sempre nello stesso ordine; ciò che è
   uguale per tutte (bagno privato con doccia, spazio esterno privato) è detto una volta sola;
3. trovare le informazioni pratiche: servizi, orari, come arrivare, parcheggio (solo dati confermati);
4. **chiedere disponibilità**: ogni scheda camera ha il suo pulsante, che apre il modulo con la camera già
   scelta; su telefono resta in basso una barra discreta con «Chiedi disponibilità» e «Chiama», che si fa da
   parte vicino al modulo e mentre si scrive. Chiamare o scrivere su WhatsApp senza compilare nulla è sempre
   possibile.

Il modulo «Prepara la richiesta» compone un messaggio sul dispositivo dell'utente (il sito non riceve nulla) e
non lascia partire richieste incoerenti: vedi la sezione 4.

---

## 1. Comandi

Serve Node.js **22.23.4 o successivo** (la versione è indicata anche in `.nvmrc`).

```bash
npm install          # una volta sola: scarica le dipendenze

npm run dev          # sviluppo: http://localhost:4321  (si aggiorna a ogni salvataggio)

npm run build        # genera il sito nella cartella dist/
npm run preview      # mostra dist/ su http://localhost:4321

npm test             # prove della logica: calendario / iCal (calendari sintetici), modulo di richiesta, _headers
npm run check        # controllo dei tipi + coerenza tra foto, manifest e testi alternativi
npm run verify       # dopo la build: verifica nel browser e screenshot (richiede Google Chrome)
```

`npm run verify` apre in Chrome tutte le pagine delle otto proposte, in italiano e in inglese, su smartphone da
320, 390 e 430 px e su desktop. Controlla impaginazione, immagini, console, richieste esterne, accessibilità
(axe-core), tastiera e focus, menu, lingue, galleria, calendario, modulo di richiesta, barra dei contatti, testo
ingrandito, movimento ridotto e il percorso «cerco una camera per tre, come arrivo, preparo la richiesta».
Salva gli screenshot in `docs/screenshots/` e il rapporto in [`docs/VERIFICA.md`](docs/VERIFICA.md).
Per una sola proposta: `VERIFY_ONLY=c npm run verify` (in questo caso il rapporto non viene riscritto).
Se Chrome non è installato: `PLAYWRIGHT_CHANNEL=msedge npm run verify` oppure
`PLAYWRIGHT_EXECUTABLE=/percorso/di/chromium npm run verify`.

La prima build elabora tutte le fotografie: circa un minuto su un computer a 16 core (misurato: 1 min 2 s, pari a
circa 4 minuti di lavoro del processore). Le successive riusano la cache; la durata dipende anche dal numero di proposte e dai formati delle immagini.

---

## 2. Cosa è reale, cosa è dimostrativo, cosa è predisposto

| Stato | Che cosa |
| --- | --- |
| **Reale e funzionante** | Le otto demo complete, in italiano e inglese, con selettore lingua. Testi, servizi, orari, superfici e capienze presi dagli annunci pubblici (fonti in [`docs/IMMAGINI-E-FONTI.md`](docs/IMMAGINI-E-FONTI.md)). 57 fotografie reali della struttura, ottimizzate in AVIF/WebP/JPEG a più larghezze. Galleria a tutto schermo, menu, calendario navigabile, barra dei contatti per smartphone, modulo «Prepara la richiesta» (compone il messaggio sul dispositivo e controlla date, ospiti e capienza). Collegamenti agli annunci originali. Intestazioni di sicurezza e Content Security Policy. |
| **Dimostrativo** | **Disponibilità del calendario**: dati simulati nel browser, dichiarati come tali («Disponibilità dimostrativa — contattaci per conferma»); non provengono da nessun portale. **Chiama / WhatsApp / email**: i pulsanti esistono ma non puntano a nessun numero (stato «Demo»). **Indirizzo**: solo «Tivoli (RM)», senza link alle mappe. **Dati del titolare**: segnaposto «da completare». **CIN e codice regionale**: quelli letti negli annunci, marcati «da confermare». **Informativa privacy**: bozza con campi evidenziati. |
| **Predisposto (non attivo)** | **Integrazione iCal**: lettore di calendari `.ics`, fusione di più fonti, gestione di errori e dati vecchi, funzione Cloudflare pronta in `functions-predisposte/` — provati con calendari sintetici, mai collegati a feed reali ([`docs/CALENDARIO-ICAL.md`](docs/CALENDARIO-ICAL.md)). **Modalità «live»**: un interruttore pubblica una sola proposta alla radice del dominio, senza `noindex`, con canonical, hreflang e sitemap. **Link `tel:`, `wa.me`, mappe**: si attivano da soli quando i dati vengono inseriti in configurazione. |

Il sito **non accetta pagamenti e non conferma prenotazioni**: mostra informazioni e mette in contatto con il gestore.

---

## 3. Dati mancanti per andare online

Elenco completo, con ciò che è già stato trovato negli annunci e va solo confermato, in
[`docs/DATI-MANCANTI.md`](docs/DATI-MANCANTI.md). In breve:

1. numero di telefono e/o numero WhatsApp (e, se si vuole, un'email);
2. conferma dell'indirizzo;
3. nome del titolare e codice fiscale / partita IVA;
4. conferma del CIN (e del codice regionale);
5. informativa privacy completata;
6. dominio definitivo;
7. conferma del diritto di riutilizzo delle fotografie;
8. quale delle otto proposte pubblicare (o quali elementi combinare).

La build in modalità «live» **si ferma da sola** finché i punti 1–6 non sono a posto, elencando ciò che manca.

Nello stesso documento, alla sezione D, ci sono le **domande pratiche per il proprietario** a cui gli annunci non
rispondono in modo affidabile (arrivo con i bagagli, scale e ascensore, accessibilità, arrivi fuori orario,
condizioni per bambini e animali): finché non c'è una risposta, sul sito non compare nulla in merito.

---

## 4. Dove si modifica cosa

```
src/
├── config/
│   ├── site.ts            ← contatti, indirizzo, dati legali, link agli annunci  (PUNTO UNICO)
│   ├── rooms.ts           ← le quattro camere: nomi, descrizioni, foto, superfici
│   ├── availability.ts    ← calendario: dati demo oppure funzione iCal
│   └── release.ts         ← modalità demo / live, proposta scelta, dominio
├── i18n/
│   ├── it.ts  en.ts       ← tutti i testi, in italiano e inglese (stesse chiavi)
├── data/
│   ├── photos.ts          ← registro delle foto: testo alternativo, categoria, camera
│   ├── services.ts        ← elenco dei servizi
│   ├── tivoli.ts          ← luoghi e distanze
│   └── privacy.ts         ← bozza dell'informativa
├── assets/photos/         ← fotografie originali (le versioni ottimizzate le crea la build)
├── components/
│   ├── shared/            ← pezzi comuni: foto, galleria, calendario, contatti, barra per smartphone, richiesta…
│   ├── a/ … h/            ← una cartella per proposta (la B ha anche la scheda camera); i testi propri
│   │                        delle proposte C–H stanno nel loro `copy.ts`, in italiano e inglese
│   └── Chooser.astro      ← pagina di confronto
├── lib/
│   ├── routes.ts          ← elenco delle pagine e degli indirizzi
│   ├── contact.ts         ← costruzione dei link tel: / wa.me / mappe
│   ├── request.ts         ← regole del modulo di richiesta (provate da `npm test`)
│   ├── room-facts.ts      ← dati essenziali di una camera, uguali in tutte le proposte
│   ├── validate-release.ts← controlli che bloccano una pubblicazione incompleta
│   └── availability/      ← logica del calendario e lettore iCal (provati da `npm test`)
├── scripts/               ← il poco JavaScript del browser: menu, galleria, calendario, richiesta, barra
├── styles/                ← base.css, components.css, un foglio per proposta (a.css … h.css), chooser.css
├── layouts/Base.astro     ← metadati, noindex, lingua
└── pages/
    ├── [...path].astro    ← unica rotta: genera tutte le pagine da lib/routes.ts
    ├── 404.astro          ← pagina «non trovata» (serve anche a Cloudflare Pages)
    ├── robots.txt.ts      ← robots.txt, diverso tra demo e live
    └── [sitemap].xml.ts   ← sitemap, solo in modalità live con dominio impostato
functions-predisposte/     ← funzione Cloudflare per i feed iCal (NON attiva)
tests/                     ← prove automatiche + calendari sintetici
scripts/verify.mjs         ← verifica nel browser (comune a tutte le proposte)
scripts/verify-extra/      ← controlli in più, propri di una proposta (schede, strisce, fisarmoniche…)
docs/                      ← documentazione, manifest delle immagini, screenshot
```

Operazioni tipiche:

- **Inserire telefono e WhatsApp**: `src/config/site.ts` → `contacts`. Formato internazionale senza spazi
  (`+39…`). I pulsanti smettono di essere «Demo» e diventano veri link in tutto il sito.
- **Confermare l'indirizzo**: `address.confirmed = true` (e correggere via/CAP se serve). Compaiono indirizzo
  completo e pulsante «Apri in Mappe» (semplice link a Google Maps, nessuna mappa incorporata).
- **Cambiare un testo**: `src/i18n/it.ts` e la stessa chiave in `src/i18n/en.ts`.
- **Rinominare una camera o correggerne i dati**: `src/config/rooms.ts`.
- **Aggiungere o sostituire una foto**: mettere il file in `src/assets/photos/<cartella>/`, registrarlo in
  `src/data/photos.ts` (testo alternativo in due lingue) e in `docs/asset-manifest.json` (provenienza), poi
  aggiungerlo all'elenco `photos` della camera in `rooms.ts`. `npm run check` segnala le dimenticanze.
  In `rooms.ts` le prime cinque foto di ogni camera sono scelte perché la raccontino da sole (letto, ciò che la
  distingue, zona giorno, bagno, affaccio); `highlights` indica le due che affiancano la copertina.
- **Aggiungere un'informazione pratica confermata** (per esempio sugli arrivi dopo le 20): `src/data/services.ts`,
  elenco `goodToKnow`. Compare in tutte le proposte.

### Regole comuni alle proposte (le controlla `npm run verify`)

Chi modifica o combina le proposte deve conservarle:

| Regola | Come si realizza |
| --- | --- |
| Schede camera confrontabili | ogni scheda porta `data-room-card="<id camera>"` e contiene foto, nome, ospiti (`t.rooms.guestsUpTo`), letti (`room.beds`), vista, un'azione per dettagli o foto e l'azione di richiesta |
| Richiesta per una camera | link `href="#richiesta-<lettera>" data-select-room="<id>" data-room-request`: porta al modulo e preseleziona la camera (lo stesso attributo `data-select-room` aggiorna anche il calendario) |
| Modulo sempre raggiungibile | `<RequestBuilder id="richiesta-<lettera>">` nella sezione contatti, mai dentro pannelli chiusi; accanto, i pulsanti «Chiama» e «Scrivi su WhatsApp» (`ContactButtons`) |
| Una sola barra fissa su telefono | `MobileDock` (o una barra propria con `data-dock`, `data-dock-request`, `data-dock-call`); gli elementi marcati `data-dock-hide` (azioni della copertina, sezione contatti) la fanno ritirare; rispetta l'area sicura dei telefoni |
| Sezioni con ancore fisse | `t.anchors.rooms`, `.directions`, `.contact`… così menu, barra e collegamenti funzionano in ogni proposta |
| Dati veri soltanto | testi pratici dai file comuni (`i18n`, `data`, `config`); nessun numero, prezzo, distanza o servizio scritto a mano nelle proposte |
| Demo ben distinta dal sito vero | nastro «Demo», etichette sui pulsanti non attivi, avviso sul calendario; in modalità live spariscono da soli |

### Il modulo «Prepara la richiesta»

Regole in `src/lib/request.ts`, provate da `npm test` (anche sui testi in italiano e inglese):

- camera, date e ospiti sono facoltativi: senza date è una richiesta generica; il numero di ospiti parte vuoto;
- **nulla di ciò che l'utente scrive viene corretto in silenzio**: se gli ospiti superano la capienza della camera
  scelta il numero resta, e compare un avviso con la capienza e le camere adatte;
- partenza non successiva all'arrivo, arrivo nel passato, data inesistente o numero di ospiti non valido:
  errore accanto ai campi (annunciato anche ai lettori di schermo) e **invio e copia bloccati**: una richiesta
  incoerente non produce alcun messaggio;
- una sola data compilata non viene ignorata: il modulo chiede di completarla o di svuotare entrambe;
- per un contatto libero restano sempre «Chiama» e «Scrivi su WhatsApp».

Il calendario è di **sola consultazione** (vedi [`docs/CALENDARIO-ICAL.md`](docs/CALENDARIO-ICAL.md)): le date si
indicano nel modulo, e «Chiedi disponibilità» sotto il calendario porta al modulo con la camera già scelta.

---

## 5. Indicizzazione: `noindex` oggi, come toglierlo domani

**Oggi (modalità demo)** ogni pagina è esclusa dai motori di ricerca in due modi:

- `<meta name="robots" content="noindex, nofollow">` in tutte le pagine (`src/layouts/Base.astro`);
- intestazione `X-Robots-Tag: noindex, nofollow` su ogni risposta, immagini comprese, scritta nel file
  `dist/_headers` che Cloudflare Pages applica (`src/integrations/cloudflare-headers.ts`).

`robots.txt` lascia volutamente aperta la scansione: se la vietasse, i motori non potrebbero leggere il
`noindex` e gli indirizzi potrebbero comparire comunque nei risultati.

**Per pubblicare una sola proposta, senza `noindex`:**

1. completare i dati (sezione 3);
2. in `src/config/release.ts` impostare
   ```ts
   mode: 'live',
   liveVariant: 'a',                    // una lettera da 'a' a 'h'
   siteUrl: 'https://www.dominio.it',   // senza barra finale
   ```
   oppure, senza toccare il file, definire in Cloudflare Pages le variabili `SITE_MODE=live`,
   `SITE_VARIANT=a` (una lettera da `a` a `h`) e `SITE_URL=https://www.dominio.it`;
3. `npm run build`.

In modalità «live» viene generata **solo la proposta scelta**, direttamente alla radice (`/`, `/en/`, …):
le altre demo e la pagina di confronto non esistono più nel sito, il nastro «Demo» sparisce, `noindex` non viene
scritto né nelle pagine né in `_headers` (tranne che per l'indirizzo `*.pages.dev`, che resta fuori dai motori per
non creare una copia del sito), e compaiono `canonical`, `hreflang`, `sitemap.xml` e l'immagine di
anteprima per le condivisioni. Per tornare indietro basta rimettere `mode: 'demo'`.

> Suggerimento: impostando le tre variabili **solo nell'ambiente «Production»** di Cloudflare Pages, le
> anteprime dei rami restano in modalità demo con `noindex`.

Non sono stati inseriti dati strutturati (schema.org) né URL canonici inventati: si potranno aggiungere quando
indirizzo e dati della struttura saranno confermati.

---

## 6. Pubblicazione su Cloudflare Pages

> Nulla è stato pubblicato, acquistato o configurato online. Questi sono i passi da fare quando si deciderà.

1. **Repository Git.** Creare un repository (meglio **privato**, finché non è confermato il diritto di
   riutilizzo delle foto) e caricare il progetto. `node_modules/`, `dist/`, `.dev.vars` e `.env` sono già
   esclusi da `.gitignore`.
2. **Progetto Pages.** Cloudflare → *Workers & Pages* → *Create* → *Pages* → *Connect to Git*, scegliere il
   repository e indicare:
   - *Framework preset*: Astro
   - *Build command*: `npm run build`
   - *Build output directory*: `dist`
   - variabile `NODE_VERSION` = `22.23.4` (il file `.nvmrc` la indica già)

   Non serve nessun adapter: il sito è interamente statico.
3. **Indirizzo di prova.** Cloudflare assegna `nome-progetto.pages.dev`. Le anteprime dei rami ricevono da
   Cloudflare un `noindex` automatico; l'indirizzo principale `*.pages.dev` no — per questo il progetto lo aggiunge da sé:
   in demo a tutto il sito, in live solo a `*.pages.dev`. Per mostrare la demo solo a chi si vuole si può valutare Cloudflare Access (condizioni non verificate in questa sede).
4. **Dominio.** *Custom domains* → *Set up a domain*. Per il dominio «nudo» (`dominio.it`) Cloudflare richiede
   che il DNS del dominio sia gestito da Cloudflare (cambio dei nameserver presso il registrar); per un
   sottodominio come `www` basta un record CNAME verso `nome-progetto.pages.dev`. Il certificato HTTPS è incluso.
5. **Messa online.** Seguire la sezione 5, poi controllare `https://dominio/robots.txt`, l'assenza di `noindex`
   nel sorgente della pagina e la presenza di `sitemap.xml`.

In alternativa al collegamento Git si può caricare la cartella già costruita:
`npx wrangler pages deploy dist --project-name <nome>` (richiede l'accesso a Cloudflare).

**Nota sullo stato del prodotto (verificato il 13/11/2026).** La documentazione Cloudflare mostra un avviso che
invita ad avviare i nuovi progetti su *Workers* («static assets») anziché su *Pages*. Pages resta documentato e
supportato, e per questo sito conserva un vantaggio: accetta domini il cui DNS non è gestito da Cloudflare
(tramite CNAME), cosa che Workers non fa. Se in futuro si volesse migrare esiste una guida ufficiale; il sito,
essendo statico, non richiede modifiche al codice.

---

## 7. Costi ricorrenti previsti

| Voce | Costo | Note |
| --- | --- | --- |
| Hosting (Cloudflare Pages, piano Free) | **0 €** | richieste ai file statici gratuite e illimitate |
| Certificato HTTPS, CDN, DNS su Cloudflare | **0 €** | inclusi nel piano Free |
| Dominio | **rinnovo annuale** | unico costo certo; importo deciso dal registrar: da verificare |
| Astro, caratteri, icone | **0 €** | licenze MIT, SIL OFL 1.1, ISC |
| Calendario con feed iCal (se attivato) | **0 €** | entro i limiti del piano Free qui sotto |
| WhatsApp | **0 €** | normale app WhatsApp o WhatsApp Business |
| Casella email sul dominio | non inclusa | facoltativa; eventuale costo dal fornitore scelto |

**Condizioni del piano gratuito da ricontrollare prima del rilascio** (lette sulla documentazione ufficiale il
13/11/2026; possono cambiare):

| Limite | Valore | Situazione del progetto |
| --- | --- | --- |
| Build al mese | 500 | una build per ogni modifica pubblicata |
| Build contemporanee / durata massima | 1 / 20 minuti | build a freddo: circa 1 minuto in locale (≈4 minuti di CPU); sui server Cloudflare, meno potenti, va misurata alla prima pubblicazione. Attivando la *build cache* (Settings → Build) le successive riusano le immagini già elaborate |
| File per sito | 20.000 | 2.017 nella build delle otto demo; meno con una sola |
| Dimensione massima di un file | 25 MiB | il file più grande è sotto 1 MB |
| Domini personalizzati per progetto | 100 | ne serve 1 (più eventuale `www`) |
| Richieste alle Functions | 100.000 al giorno, condivise con Workers | solo se si attiva il calendario iCal: una richiesta per ogni visita alla sezione calendario |
| Tempo CPU per richiesta (Functions) | 10 ms | la funzione fa poco calcolo; da osservare con i feed reali |
| Sotto-richieste per richiesta | 50 | circa 3 per feed: fino a una quindicina di feed in tutto |

Non verificato sulla documentazione (e quindi da controllare): eventuali limiti di banda specifici di Pages e il
comportamento esatto al superamento della quota giornaliera delle Functions.

---

## 8. Privacy e sicurezza

- Nessun analytics, pixel, video o mappa incorporati, nessun widget esterno, nessun cookie, nessun dato salvato
  nel browser. WhatsApp, mappe e portali sono semplici link.
- Una **Content Security Policy** impedisce al browser di caricare qualsiasi risorsa da altri domini.
- Caratteri e immagini sono serviti dal sito stesso.
- L'informativa (`/privacy/`) è una **bozza** con i campi da completare evidenziati: non è un documento legale
  definitivo e non c'è alcun banner cookie, perché il sito non ne usa.
- Gli indirizzi dei feed iCal, quando ci saranno, vanno solo nelle variabili segrete di Cloudflare
  (mai nel codice o nel repository).

## 9. Verifiche eseguite

Dettaglio in [`docs/VERIFICA.md`](docs/VERIFICA.md), rigenerato da `npm run verify` con il conteggio
aggiornato e gli eventuali errori. La build demo genera **42 pagine HTML**: confronto, otto proposte con
home e privacy in due lingue, otto schede camera della B e pagina «non trovata».

Le pagine sono controllate a 390 px e 1440 px; le home anche a 320 e 430 px e con viewport ridotto per
simulare lo zoom. Le prove includono accessibilità automatica, navigazione da tastiera, immagini, errori
JavaScript, assenza di richieste esterne, modulo in entrambe le lingue, barra contatti, testo al 150%,
movimento ridotto e percorso «camera per tre → richiesta → come arrivare → richiesta».
Le proposte C–H hanno inoltre prove specifiche per gallerie, schede, indici e sezioni espandibili.

Il 14 novembre 2026 è stata verificata anche la modalità live delle otto proposte in una **copia temporanea
con dati fittizi**, senza pubblicare nulla: 37 controlli per proposta (296 complessivi), su telefono e desktop.
I controlli riguardano contatti, composizione e blocco dei messaggi non validi, canonical/hreflang, sitemap,
assenza delle rotte demo e rimozione del calendario dimostrativo. I dati fittizi non sono nel progetto.

Oltre alle prove automatiche, il 14 novembre 2026 sono stati guardati a occhio: le aperture di tutte le
proposte a 320, 390 e 430 px e su desktop, in italiano e in inglese; gran parte di ogni pagina iniziale a
390 px (per intero solo la H: delle altre non ogni schermata fino al piè di pagina); le pagine privacy; i tre
passi del percorso di richiesta (camera per tre, modulo, come arrivare).
Sono state provate a mano la scheda dal basso della D (apertura, scorrimento, tasto Indietro, richiesta dalla
scheda) e le sezioni espandibili della H. Con JavaScript disattivato le otto pagine restano utilizzabili:
camere, indicazioni, contatti e collegamento al modulo funzionano; modulo e calendario avvisano che serve
JavaScript (senza, il messaggio non viene composto e la camera non viene preselezionata).
Non sono stati guardati a occhio: le pagine in inglese oltre l'apertura, le schede camera della B in inglese,
le larghezze intermedie da tablet e il testo sopra le fotografie in ogni sezione (vedi le osservazioni nel
rapporto).
Le prove automatiche non equivalgono a una certificazione di accessibilità: restano da controllare
Safari/iOS, dispositivi reali, lettori di schermo e disponibilità da feed autentici. Le intestazioni
Cloudflare dovranno essere ricontrollate quando sarà autorizzata una pubblicazione.
