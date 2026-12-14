# La Terrazza · Tivoli — documentazione di progetto

Punto di partenza per chi riprende il lavoro. Il sito è **statico (Astro + TypeScript)**, destinato a Cloudflare.
La proposta grafica scelta è la **A — Terrazza mediterranea** (Cormorant Garamond + Figtree; avorio, sabbia,
terracotta; una pagina da scorrere, camere come capitoli).

Ultimo aggiornamento: 14 dicembre 2026.

## Dove trovare cosa

| Documento | A cosa serve | Quando consultarlo |
| --- | --- | --- |
| [`01-DECISIONI.md`](01-DECISIONI.md) | Registro delle decisioni (scelta di A, hosting, regole di pubblicazione) | prima di cambiare una scelta già fatta |
| [`02-ROADMAP.md`](02-ROADMAP.md) | Fasi 0–5 con criteri di uscita e responsabili | per sapere «a che punto siamo» e cosa viene dopo |
| [`03-WORKFLOW.md`](03-WORKFLOW.md) | Git, rami, commit, test, rilasci, versioni | a ogni modifica |
| [`04-DEPLOY.md`](04-DEPLOY.md) | Ambienti, variabili, Cloudflare, dominio, DNS, rollback | per pubblicare |
| [`05-SEO.md`](05-SEO.md) | Strategia SEO locale, tecnica, contenuti, misurazione | prima del lancio e nei mesi dopo |
| [`06-CHECKLIST-GO-LIVE.md`](06-CHECKLIST-GO-LIVE.md) | Lista di controllo da spuntare il giorno del lancio | il giorno del lancio |
| [`07-POST-LANCIO.md`](07-POST-LANCIO.md) | Monitoraggio, manutenzione, calendario 30/60/90 giorni | dopo il lancio |

Documenti già presenti, che restano la fonte per il loro argomento:

| Documento | Contenuto |
| --- | --- |
| [`../README.md`](../README.md) | Comandi, struttura del codice, modalità demo/live, regole comuni, costi |
| [`DATI-MANCANTI.md`](DATI-MANCANTI.md) | Dati da raccogliere dal proprietario (blocchi del lancio) |
| [`MESSAGGIO-PROPRIETARIO.md`](MESSAGGIO-PROPRIETARIO.md) | Testo da inviare al proprietario con tutte le domande, e dove riportare le risposte |
| [`IMMAGINI-E-FONTI.md`](IMMAGINI-E-FONTI.md) | Provenienza di foto e testi |
| [`CALENDARIO-ICAL.md`](CALENDARIO-ICAL.md) | Integrazione calendario (predisposta, non attiva) |
| [`VERIFICA.md`](VERIFICA.md) | Rapporto generato da `npm run verify` (non modificare a mano) |
| [`../CHANGELOG.md`](../CHANGELOG.md) | Storia dei rilasci |

## Regola d'oro

Una sola fonte per ogni cosa: dati in `src/config/site.ts`, testi in `src/i18n/`, decisioni in
`01-DECISIONI.md`. Se una informazione compare in due posti, uno dei due diventa presto sbagliato.
