# Deploy e messa online

> Nulla è stato ancora pubblicato o configurato online. Questo documento è la procedura da seguire.
> Il README (sezioni 5–7) descrive il meccanismo demo/live e i limiti del piano gratuito: qui c'è l'ordine delle
> operazioni.

## 1. Ambienti

| Ambiente | Dove | Modalità | Indicizzabile | Scopo |
| --- | --- | --- | --- | --- |
| **Locale** | `npm run dev` / `npm run preview` | demo (o live, vedi sotto) | no (non pubblico) | sviluppo e prove |
| **Anteprima** | una per ramo/PR, indirizzo `…pages.dev` generato da Cloudflare | **demo** con `noindex` | no | vedere e far vedere le modifiche |
| **Produzione** | dominio definitivo | **live** | sì | il sito vero |

Regola: le variabili `SITE_MODE=live`, `SITE_VARIANT=a`, `SITE_URL=…` esistono **solo nell'ambiente Production**
di Cloudflare. Così nessuna anteprima può finire per errore su Google.

### Come si prova la modalità live senza rischi

La modalità live **toglie `noindex`**. Quindi non si prova su un indirizzo pubblico e raggiungibile da tutti.
In ordine di preferenza:

1. **Locale**, con dati reali già inseriti:
   ```bash
   SITE_MODE=live SITE_VARIANT=a SITE_URL=https://www.dominio.it npm run build
   npm run preview
   ```
   Controllare `/robots.txt`, `/sitemap.xml`, il sorgente della home (canonical, hreflang, nessun `noindex`).
   `npm run preview` non applica `_headers`: per provare anche le intestazioni usare `npx wrangler pages dev dist`.
2. **Produzione dietro accesso protetto** (Cloudflare Access) sull'indirizzo `…pages.dev` prima di collegare il
   dominio; si toglie la protezione il giorno del lancio. Condizioni e limiti del piano gratuito di Access: da
   verificare sulla documentazione ufficiale al momento dell'uso.
3. Mai: pubblicare in live su un indirizzo aperto «solo per provare».

## 2. Prima di creare il progetto: scelta del prodotto Cloudflare

Vedi decisione **D-002**. Riepilogo dei fatti letti il 13/12/2026 sulla documentazione Cloudflare:

- Cloudflare indica **Workers con asset statici** come via raccomandata per i nuovi progetti statici e
  concentra lì le novità; **Pages continua a funzionare** e ha una guida di migrazione verso Workers.
- Il sito è statico e non richiede codice da adattare in nessuno dei due casi (nessun adapter).
- In live, `_headers` tiene fuori dai motori l'indirizzo `*.pages.dev` della produzione (regola
  `https://:project.pages.dev/*`, indicata dalla documentazione Cloudflare Pages). Con Workers l'equivalente è
  disattivare l'indirizzo `*.workers.dev` del progetto, una volta collegato il dominio.
- Differenze da controllare **di nuovo** al momento di scegliere, perché cambiano nel tempo: gestione di
  `_headers` (il progetto genera `dist/_headers` con CSP e intestazioni di sicurezza), reindirizzamenti, dominio
  con DNS esterno, limiti del piano gratuito, anteprime per ramo con `noindex` automatico.

Dopo la scelta, riportare l'esito in `01-DECISIONI.md` (D-002) e aggiornare le sezioni 3–5 se i passaggi
differiscono.

## 3. Creazione del progetto (percorso Pages; adattare se si sceglie Workers)

1. Repository Git **privato** con il progetto (`node_modules/`, `dist/`, `.dev.vars`, `.env` sono già in
   `.gitignore`).
2. Cloudflare → *Workers & Pages* → collegare il repository.
3. Impostazioni di build:

   | Campo | Valore |
   | --- | --- |
   | Ramo di produzione | `main` |
   | Comando di build | `npm run build` |
   | Cartella di output | `dist` |
   | `NODE_VERSION` | `22.23.4` (come `.nvmrc`) |

4. **Cache di build**: attivarla (Settings → Build). La prima build elabora tutte le foto (circa un minuto su
   16 core in locale, più lenta sui server Cloudflare); le successive riusano la cache.
5. Variabili d'ambiente:

   | Variabile | Anteprima | Produzione | Note |
   | --- | --- | --- | --- |
   | `NODE_VERSION` | `22.23.4` | `22.23.4` | |
   | `SITE_MODE` | *(non impostare)* | `live` | |
   | `SITE_VARIANT` | *(non impostare)* | `a` | |
   | `SITE_URL` | *(non impostare)* | `https://www.dominio.it` | senza barra finale; scegliere **una** forma canonica (con o senza `www`) |
   | feed iCal | — | solo se si attiva il calendario (segreti) | mai nel repository |

6. Primo deploy di anteprima: aprire l'indirizzo, verificare che sia in modalità demo con `noindex`.

## 4. Dominio, DNS, HTTPS

| Passo | Dettaglio |
| --- | --- |
| Forma canonica | Decidere **una** forma: `https://www.dominio.it` oppure `https://dominio.it`. L'altra reindirizza (301) alla prima. `SITE_URL` deve corrispondere esattamente. |
| Collegamento | Dominio personalizzato dal pannello del progetto. Il dominio «nudo» richiede, per Pages, che il DNS sia gestito da Cloudflare (nameserver cambiati presso il registrar); un sottodominio come `www` può usare un CNAME. Verificare sulla documentazione corrente (vedi §2). |
| Redirect | Dall'altra forma (`dominio.it` → `www.dominio.it` o viceversa) e da `http` a `https`. Un solo salto, mai catene. |
| HTTPS | Certificato incluso. Attivare «Always Use HTTPS». Non attivare HSTS con `includeSubDomains`/preload finché il dominio non è stabile. |
| Email | Se si crea una casella sul dominio: impostare **SPF, DKIM, DMARC** presso il fornitore, altrimenti le risposte ai clienti finiscono in spam. |
| Promemoria | Rinnovo del dominio: attivare il rinnovo automatico e un promemoria a 60 giorni dalla scadenza. |

## 5. Il giorno del lancio

Seguire `06-CHECKLIST-GO-LIVE.md`. In sintesi:

1. `main` pronta, controlli verdi, tag `v1.0.0` pronto.
2. Impostare/confermare le variabili Production → pubblicare.
3. Collegare il dominio (se non già fatto) e togliere l'accesso protetto.
4. Verifiche dal vivo (robots, sitemap, canonical, hreflang, intestazioni, modulo, link `tel:`/`wa.me`).
5. Search Console + richiesta di indicizzazione.

## 6. Dopo ogni pubblicazione

Controllo di 5 minuti, dopo **ogni** rilascio in produzione:

```bash
URL=https://www.dominio.it
curl -sI  $URL/                     # 200, nessun X-Robots-Tag: noindex, CSP presente
curl -s   $URL/robots.txt           # punta alla sitemap, non vieta la scansione
curl -s   $URL/sitemap.xml | head   # indirizzi con il dominio giusto
curl -s   $URL/ | grep -ci noindex  # deve stampare 0
curl -sI  http://dominio.it/        # redirect 301 verso la forma canonica, https
curl -sI  https://<progetto>.pages.dev/ | grep -i x-robots   # deve indicare noindex
```

Poi a occhio, da telefono: home in italiano e in inglese, un pulsante «Chiama», il modulo con una camera
preselezionata, la pagina privacy.

## 7. Rollback

| Situazione | Azione |
| --- | --- |
| Pubblicazione sbagliata, ma l'ultima buona esiste | dal pannello Cloudflare, ripristinare il deploy precedente (operazione immediata) |
| Errore nel codice o nei dati | `git revert <commit>` su `main` (mai riscrivere la storia di `main`), attendere la build |
| Sito indicizzato per errore (qualcosa che non doveva esserci) | ripubblicare **senza** il contenuto; non vietare in `robots.txt` (impedirebbe la lettura del `noindex`/410); per rimozioni urgenti usare lo strumento «Rimozioni» di Search Console |
| Domini/DNS | tenere una copia scritta dei record DNS prima di ogni modifica |

## 8. Prestazioni e limiti da tenere d'occhio

Dal README §7 (valori da ricontrollare sulla documentazione al momento del lancio): 500 build al mese, 1 build
contemporanea, 20 minuti di durata massima, 20.000 file per sito, 25 MiB per file. Una sola proposta in modalità
live produce molti meno file delle 2.017 della build demo.

Ogni modifica a `main` consuma una build: accorpare le correzioni minori in un'unica PR.
