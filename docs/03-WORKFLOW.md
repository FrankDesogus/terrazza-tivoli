# Flusso di lavoro: Git, qualità, rilasci

## Rami

| Ramo | Scopo | Regole |
| --- | --- | --- |
| `main` | ciò che è (o sarà) online | sempre costruibile; si modifica **solo** con richiesta di unione (PR) |
| `feat/<tema>` | una funzionalità o un blocco di contenuti | nasce da `main`, vive pochi giorni |
| `fix/<tema>` | correzione | idem |
| `content/<tema>` | solo testi e dati (nessun codice) | idem; revisione veloce |

Per un progetto di una persona sola va bene il flusso «ramo → PR → unione», anche senza revisore: la PR serve a
ottenere l'**anteprima Cloudflare** e l'esecuzione dei controlli automatici prima di toccare `main`.

Impostazioni consigliate sul repository (GitHub): protezione di `main` (niente push diretti, controlli
obbligatori), eliminazione automatica dei rami uniti, repository **privato** finché non è confermato il diritto di
riutilizzo delle foto.

## Messaggi di commit

Formato `tipo(ambito): descrizione breve`, in italiano, al presente.

Tipi: `feat`, `fix`, `content`, `docs`, `style`, `refactor`, `test`, `build`, `chore`.

Esempi:

```
content(site): inserisce telefono e WhatsApp confermati
feat(seo): aggiunge dati strutturati Hotel generati da site.ts
fix(request): blocca invio con partenza uguale all'arrivo
docs(deploy): aggiorna la procedura di rollback
```

## Definition of done (prima di unire in `main`)

1. `npm run check` — tipi e coerenza foto/manifest/testi alternativi
2. `npm test` — logica calendario, modulo di richiesta, intestazioni `_headers`
3. `npm run build` — nessun errore, nessun avviso nuovo
4. `npm run verify` — per ogni modifica visibile (richiede Chrome; per una sola proposta
   `VERIFY_ONLY=a npm run verify`, ma prima del rilascio si esegue **completo**)
5. Italiano e inglese aggiornati insieme (stesse chiavi in `it.ts` e `en.ts`)
6. Nessun numero, prezzo, distanza o servizio scritto a mano nei componenti: solo dai file comuni
7. Se cambia un dato o una regola: aggiornare il documento che la descrive (vedi `00-INDICE.md`)
8. Voce in `CHANGELOG.md` se la modifica è visibile a chi usa il sito

L'integrazione continua (modello in `docs/ci-github-actions.yml.example`, da copiare in `.github/workflows/ci.yml`) esegue 1–3 a ogni PR. Il punto 4 resta manuale perché
richiede un browser e produce screenshot.

## Contenuti: chi modifica cosa

| Cosa | File | Attenzione |
| --- | --- | --- |
| Contatti, indirizzo, dati legali | `src/config/site.ts` | formato internazionale `+39…` senza spazi; conferme con i campi `…Confirmed` |
| Testi | `src/i18n/it.ts` e `en.ts` | stesse chiavi in entrambi |
| Camere | `src/config/rooms.ts` | le prime 5 foto raccontano la camera da sole |
| Foto | `src/assets/photos/`, `src/data/photos.ts`, `docs/asset-manifest.json` | `npm run check` segnala le dimenticanze |
| Servizi, «Buono a sapersi» | `src/data/services.ts` | solo informazioni confermate dal proprietario |
| Rilascio | `src/config/release.ts` o variabili Cloudflare | vedi `04-DEPLOY.md` |

## Segreti

- Mai nel repository: `.dev.vars`, `.env`, indirizzi dei feed iCal (già esclusi da `.gitignore`).
- I segreti vivono nelle variabili di Cloudflare. In locale, copia di `.dev.vars.example` in `.dev.vars`.
- Se un segreto finisce per errore in un commit: considerarlo compromesso, rigenerarlo, poi ripulire la storia.

## Versioni e rilasci

Versionamento semantico semplificato per un sito:

- `MAJOR` — cambia l'identità o la struttura (nuova grafica, nuove rotte)
- `MINOR` — nuove pagine o funzioni (pagine camere, calendario reale)
- `PATCH` — correzioni e aggiornamenti di contenuto

Procedura di rilascio:

1. PR unita in `main`; l'anteprima è stata guardata
2. aggiornare `CHANGELOG.md` e la `version` in `package.json`
3. `git tag -a vX.Y.Z -m "…"` e `git push --tags`
4. Cloudflare pubblica da `main`; controllare il sito secondo `04-DEPLOY.md`, «Dopo ogni pubblicazione»

Tag già previsti: `demo-otto-proposte` (stato prima della scelta, vedi D-005) e `v1.0.0` (primo lancio).

## Dipendenze

- Versioni di Astro e TypeScript sono **fissate** in `package.json`: aggiornarle una alla volta, in un ramo, con
  tutti i controlli. Mai aggiornare nello stesso giorno di un lancio.
- `npm audit` una volta al mese; `npm outdated` ogni trimestre.
- Node: il file `.nvmrc` e la variabile `NODE_VERSION` su Cloudflare devono coincidere.
