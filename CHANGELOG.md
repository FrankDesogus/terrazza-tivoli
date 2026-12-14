# Storia dei rilasci

Formato: [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/). Versionamento descritto in
`docs/03-WORKFLOW.md`.

## [Non rilasciato]

### Aggiunto
- In modalità live, `_headers` assegna `X-Robots-Tag: noindex` all'indirizzo `*.pages.dev`, così la copia del sito
  su Cloudflare resta fuori dai motori di ricerca; prove in `tests/headers.test.ts`.
- `docs/DATI-MANCANTI.md` §F: domande al proprietario su tipo di struttura, scheda Google, vantaggio diretto,
  conferma delle prenotazioni e blocco delle date sui portali. Decisione D-008 (nessun link al sito negli annunci).
- Documentazione di progetto in `docs/00-INDICE.md` … `07-POST-LANCIO.md`: decisioni, roadmap, flusso di lavoro,
  deploy, SEO, checklist di lancio, manutenzione.
- Modello di integrazione continua (`docs/ci-github-actions.yml.example`): `npm run check`, `npm test`, `npm run build` a ogni PR.

### Modificato
- Title della home: «La Terrazza · Camere a Tivoli vicino a Villa d’Este» e «La Terrazza · Rooms in Tivoli near
  Rome, by Villa d’Este»; descrizione inglese con «near Rome».
- Proposta A: l'occhiello sta dentro `<h1>` e `<h2>`, e il titolo principale comincia con «La Terrazza · Tivoli
  (Roma)». L'aspetto non cambia.
- `docs/05-SEO.md`, roadmap e checklist: scheda Google subordinata al tipo di struttura, niente link al sito negli
  annunci dei portali, vantaggio per la prenotazione diretta, passi dopo la richiesta.

### Deciso
- Proposta grafica **A — Terrazza mediterranea** (D-001).
- Nessun link al sito negli annunci Booking/Airbnb (D-008).

## [0.1.0]

### Aggiunto
- Otto proposte grafiche (A–H) in italiano e inglese, dati comuni, modulo «Prepara la richiesta», calendario
  dimostrativo, integrazione iCal predisposta, modalità demo/live.
