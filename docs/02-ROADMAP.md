# Roadmap

Fasi sequenziali, ciascuna con un **criterio di uscita**: non si passa alla successiva finché non è soddisfatto.
Le date si fissano quando i blocchi della fase 1 sono risolti; qui non se ne inventano.

Responsabili: **R** = Riccardo · **P** = proprietario della struttura · **C** = Claude (o altro assistente) su
richiesta di R.

Legenda stato: ☐ da fare · ◐ in corso · ☑ fatto

---

## Fase 0 — Decisione grafica ☑

| # | Attività | Chi | Stato |
| --- | --- | --- | --- |
| 0.1 | Scegliere la proposta: **A** | R | ☑ |
| 0.2 | Registrare la decisione (`01-DECISIONI.md`) | C | ☑ |
| 0.3 | Creare il tag `demo-otto-proposte` sullo stato attuale | R | ☐ |

**Uscita:** decisione registrata, stato attuale protetto da un tag.

---

## Fase 1 — Dati e permessi (blocca il lancio)

Fonte: `DATI-MANCANTI.md`. Senza i punti A.1–A.9 la build `live` **si rifiuta di partire**.

| # | Attività | Chi | Stato |
| --- | --- | --- | --- |
| 1.1 | Telefono e/o WhatsApp (basta uno dei due) | P | ☐ |
| 1.2 | Conferma indirizzo (Vicolo Nicolò Arnaldi, 4 – 00019 Tivoli, da confermare) | P | ☐ |
| 1.3 | Titolare: nome o denominazione, codice fiscale / partita IVA | P | ☐ |
| 1.4 | Conferma CIN e codice regionale | P | ☐ |
| 1.5 | Informativa privacy: recapito e data, rilettura da parte di un professionista | P + R | ☐ |
| 1.6 | **Dominio**: scelta, acquisto, accesso al registrar | R + P | ☐ |
| 1.7 | **Diritto di riutilizzo delle foto**: conferma scritta del proprietario | P | ☐ |
| 1.8 | Risposte alle domande pratiche (sezione D di `DATI-MANCANTI.md`): parcheggio, bagagli, scale, accessibilità, arrivi tardi, bambini, animali | P | ☐ |
| 1.9 | Nomi definitivi delle camere e quali hanno la vista panoramica | P | ☐ |
| 1.10 | Email pubblica (consigliata) e casella sul dominio | R + P | ☐ |
| 1.11 | Accesso alla scheda **Google Business Profile** (o creazione, se ammessa: 1.12–1.13) e ai profili Booking/Airbnb | P | ☐ |
| 1.12 | **Tipo di struttura** dalla licenza (affittacamere, B&B, locazione turistica…) e accoglienza di persona all'arrivo: decide se la scheda Google è ammessa (`05-SEO.md` §2) | P | ☐ |
| 1.13 | Esiste già una scheda su Google Maps (anche creata dai dati dei portali)? Chi la gestisce? | R + P | ☐ |
| 1.14 | Vantaggio per chi prenota direttamente e tempi di risposta (`05-SEO.md` §6) | P | ☐ |
| 1.15 | Dopo la richiesta: conferma, caparra, cancellazione, blocco delle date sui portali, WhatsApp Business | P | ☐ |
| 1.16 | Ospiti tipici: chi viene e perché (orienta testi e pagine future) | P | ☐ |

**Uscita:** punti 1.1–1.7 chiusi (1.8–1.16 non bloccano la build ma vanno chiusi prima del lancio o subito dopo;
1.12 e 1.13 prima della fase 4.6).

Suggerimento: inviare al proprietario **un solo messaggio** con tutte le domande (sezioni A–F di
`DATI-MANCANTI.md`), in forma di elenco numerato. Testo pronto in `MESSAGGIO-PROPRIETARIO.md`. È il percorso critico del progetto: il codice non è il collo di
bottiglia.

---

## Fase 2 — Consolidamento della proposta A

Lavoro sul codice. Si procede con rami e richieste di unione (vedi `03-WORKFLOW.md`).

| # | Attività | Chi | Stato |
| --- | --- | --- | --- |
| 2.1 | Inserire i dati confermati in `src/config/site.ts` e `src/data/services.ts` | C | ☐ |
| 2.2 | Rileggere i testi di A in italiano e **inglese** (non guardati a occhio finora, vedi README §9) | R + P | ☐ |
| 2.3 | Verificare A su Safari/iOS e su un telefono reale; larghezze da tablet | R | ☐ |
| 2.4 | Prova con lettore di schermo (VoiceOver o NVDA) sul percorso «richiesta» | R | ☐ |
| 2.5 | Metadati SEO per pagina: title, description, Open Graph, immagine di anteprima (fatti il 14/12/2026: title IT/EN, `<h1>` con il nome, occhielli dentro gli `<h2>` di A) | C | ◐ |
| 2.6 | Dati strutturati (JSON-LD) generati da `site.ts`, solo con dati confermati; tipo coerente con la licenza (1.12) | C | ☐ |
| 2.7 | Set di icone completo (oggi c'è solo `favicon.svg`): apple-touch-icon, icone 192/512, `site.webmanifest` | C | ☐ |
| 2.8 | Pagina 404 in due lingue, controllo dei collegamenti interni | C | ☐ |
| 2.9 | Calibrare il messaggio WhatsApp precompilato con un'indicazione di provenienza (vedi `05-SEO.md`, «Misurazione») | C | ☐ |
| 2.10 | Decidere D-005 (archivio B–H) e D-006 (pagine aggiuntive) | R | ☐ |
| 2.11 | Introdurre l'integrazione continua (modello in `docs/ci-github-actions.yml.example`: va copiato in `.github/workflows/ci.yml`) | R | ☐ |
| 2.12 | In live, `X-Robots-Tag: noindex` sull'indirizzo `*.pages.dev` (copia del sito fuori dai motori), con prova automatica | C | ☑ |

**Uscita:** `npm run check`, `npm test`, `npm run build`, `npm run verify` tutti verdi; rapporto `VERIFICA.md`
aggiornato; nessuna voce «da confermare» visibile nel sito `live`.

---

## Fase 3 — Prova generale protetta

| # | Attività | Chi | Stato |
| --- | --- | --- | --- |
| 3.1 | Prova **locale** in modalità live: `SITE_MODE=live SITE_VARIANT=a SITE_URL=… npm run build && npm run preview` | R/C | ☐ |
| 3.2 | Creare il progetto Cloudflare collegato al repository (vedi `04-DEPLOY.md`) | R | ☐ |
| 3.3 | Prima build sui server Cloudflare: misurare durata, attivare la *build cache* | R | ☐ |
| 3.4 | Controllare intestazioni (`_headers`), CSP, `robots.txt`, assenza di richieste esterne | R/C | ☐ |
| 3.5 | Test Lighthouse (telefono, rete lenta): obiettivi in `05-SEO.md` | R/C | ☐ |
| 3.6 | Far provare il sito al proprietario e a 2–3 persone esterne (telefono, percorso «voglio prenotare») | R + P | ☐ |

**Uscita:** nessun errore bloccante; il proprietario approva per iscritto (anche un messaggio).

Attenzione: la prova online in modalità `live` **non ha `noindex`**. Si fa solo dietro accesso protetto o
con indirizzo non comunicato e non collegato da nessuna parte: vedi `04-DEPLOY.md`, «Ambienti».

---

## Fase 4 — Messa online

Esecuzione guidata da `06-CHECKLIST-GO-LIVE.md`.

| # | Attività | Chi |
| --- | --- | --- |
| 4.1 | Collegare il dominio, DNS, HTTPS, redirect `www` ↔ dominio principale | R |
| 4.2 | Impostare le variabili `live` nell'ambiente Production e pubblicare | R |
| 4.3 | Verificare dal vivo (checklist) | R |
| 4.4 | Search Console: verifica del dominio, invio sitemap, richiesta di indicizzazione della home | R |
| 4.5 | Bing Webmaster Tools (importazione da Search Console) | R |
| 4.6 | Scheda Google Business Profile, **se ammessa** (1.12–1.13): sito web, categorie, foto, orari. Altrimenti piano B (`05-SEO.md` §2) | P + R |
| 4.7 | Aggiungere il link al sito su Instagram/Facebook, firma email e dove compare la struttura — **non** negli annunci Booking/Airbnb (D-008) | P |
| 4.8 | Tag `v1.0.0` e voce in `CHANGELOG.md` | R |

**Uscita:** sito raggiungibile, indicizzabile, con la home richiesta a Google.

---

## Fase 5 — Dopo il lancio

Dettaglio in `07-POST-LANCIO.md`.

| # | Attività | Quando |
| --- | --- | --- |
| 5.1 | Controllo copertura indicizzazione e prestazioni | 1ª settimana, poi ogni mese |
| 5.2 | Rimozione delle proposte B–H dal codice (D-005) | dopo ≥ 30 giorni stabili |
| 5.3 | Pagine aggiuntive per la SEO (D-006): camere, come arrivare, guide su Tivoli | 30–90 giorni |
| 5.4 | Calendario iCal reale (`functions-predisposte/`, `CALENDARIO-ICAL.md`) | quando i feed sono disponibili |
| 5.5 | Raccolta e uso delle recensioni (senza inventarne) | continuo |
| 5.6 | Rinnovi: dominio, documentazione Cloudflare, dipendenze | calendario annuale |
