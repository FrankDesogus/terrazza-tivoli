# Dopo il lancio: monitoraggio e manutenzione

## Calendario

| Quando | Cosa | Dove guardare |
| --- | --- | --- |
| **Giorno 1–3** | La home è stata letta da Google? Nessun errore di scansione? | Search Console → Ispezione URL, Pagine |
| **Giorno 7** | Pagine indicizzate (IT, EN, privacy); sitemap letta senza errori; prime query | Search Console → Pagine, Sitemap, Prestazioni |
| **Giorno 7** | La ricerca «La Terrazza Tivoli» mostra sito e scheda Google? | Google (finestra anonima) |
| **Giorno 14** | Prime richieste con indicazione «dal sito»; chiedere al proprietario cosa ha notato | messaggi WhatsApp / email |
| **Giorno 30** | Primo rapporto mensile (vedi sotto); decisione D-005 (rimozione B–H) | — |
| **Giorno 30–60** | Prime pagine aggiuntive (D-006), se i dati lo giustificano | `05-SEO.md` §7 |
| **Giorno 90** | Revisione: query reali, cosa manca, cosa tagliare; aggiornare `01-DECISIONI.md` | Search Console |
| **Ogni mese** | `npm audit`, controllo link, Segnali web essenziali, statistiche scheda Google | |
| **Ogni trimestre** | `npm outdated`; rilettura di prezzi/orari/servizi con il proprietario; foto stagionali | |
| **Ogni anno** | Rinnovo dominio; rilettura documentazione Cloudflare (limiti, prodotto); informativa privacy; CIN | |

## Rapporto mensile (una pagina)

Modello da copiare in `docs/rapporti/AAAA-MM.md`:

```
Mese: ____
Search Console: impressioni ___  clic ___  posizione media ___  (query col nome: ___ clic)
Pagine indicizzate: ___ / ___ attese      Errori di copertura: ___
Segnali web essenziali: LCP ___  INP ___  CLS ___  (buoni / da migliorare)
Scheda Google: chiamate ___  indicazioni ___  clic sul sito ___
Richieste «dal sito»: ___ (telefono ___, WhatsApp ___, modulo ___)
Recensioni nuove: ___   media: ___
Modifiche fatte: ___
Da fare il mese prossimo: ___
```

## Quando cambiano i dati

Prezzi, orari, servizi, camere e foto cambiano. Regola: **si cambia prima il file dei dati, poi si pubblica**, mai
il testo a mano nel componente. Per ogni modifica: ramo `content/…`, anteprima, controllo del proprietario, unione.

## Aggiornamenti di sicurezza

- Dipendenze: `npm audit` mensile; correzioni di sicurezza in un ramo `fix/…`, con tutti i controlli.
- Se si attiva il calendario iCal (`functions-predisposte/`): è l'unica parte con esecuzione lato server; controllare
  i limiti giornalieri e i feed ogni mese.
- Accessi: attivare l'autenticazione a due fattori su registrar, Cloudflare e GitHub; almeno **due** persone che
  sanno come rientrare (o le credenziali di recupero in un luogo sicuro).

## Chi fa cosa (da compilare)

| Compito | Responsabile | Sostituto |
| --- | --- | --- |
| Modifiche ai contenuti | | |
| Rinnovo dominio e pagamenti | | |
| Risposte alle richieste | | |
| Scheda Google e recensioni | | |
| Aggiornamenti tecnici | | |
