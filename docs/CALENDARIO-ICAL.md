# Calendario delle disponibilità e integrazione iCal

## 1. Come funziona oggi (demo)

Il calendario mostra la disponibilità **camera per camera**, mese per mese, senza Google Calendar e senza servizi
a pagamento. Nelle demo i dati sono **simulati**:

- li genera il browser (`src/lib/availability/demo-data.ts`), senza contattare nessun servizio;
- sono dichiarati come tali: avviso «Disponibilità dimostrativa — contattaci per conferma» e, alla voce
  «Ultimo aggiornamento riuscito», la dicitura «non previsto: i dati sono dimostrativi»;
- **non provengono da Airbnb, Booking o altri portali** e non hanno alcun legame con le prenotazioni reali;
- sono relativi alla data di oggi (la demo non «scade») e restano stabili per tutto il mese.

Tre stati, distinti da forma e testo oltre che dal colore:

| Stato | Aspetto | Per chi usa uno screen reader |
| --- | --- | --- |
| Disponibile | fondo pieno chiaro, numero in grassetto | «15, disponibile» |
| Occupato | tratteggio diagonale, numero barrato | «16, occupato» |
| Non verificata | bordo tratteggiato e punto interrogativo | «17, non verificata» |

Per far vedere tutti i casi, nella demo la **Quadrupla Deluxe** simula una camera senza calendario collegato
(tutte le date «non verificate») e, per ogni camera, le date oltre circa nove mesi risultano «non verificate».
Entrambe le scelte si cambiano in `src/config/availability.ts` (`demoUnconfigured`, `demoKnownDays`).

**Su un sito pubblicato i dati simulati non compaiono mai**: in modalità «live», finché il calendario reale non è
collegato, l'intera sezione «Disponibilità» non viene generata.

### Calendario di sola consultazione, richiesta separata

Il calendario **si guarda, non si usa per scegliere le date**: i giorni non sono selezionabili e nulla viene
prenotato. È una scelta voluta.

- Le date si indicano nel modulo «Prepara la richiesta», che controlla da sé coerenza e capienza
  (`src/lib/request.ts`); sotto il calendario lo dice una riga: «Il calendario è di sola consultazione: le date
  si indicano nella richiesta».
- Il pulsante «Chiedi disponibilità» sotto il calendario porta al modulo con **la camera già selezionata**
  (lo stesso fanno i pulsanti sulle schede delle camere). Le date non vengono trasferite.
- Perché non la selezione di arrivo e partenza sul calendario: con dati dimostrativi, o reali ma letti con ore di
  ritardo, un intervallo «selezionato» su date che appaiono libere somiglierebbe a una prenotazione o a una
  disponibilità garantita. In più richiederebbe una griglia interamente navigabile da tastiera e da lettore di
  schermo, con regole su soggiorni a cavallo di date occupate o non verificate: complessità che non aggiunge
  nulla a un sito che non conferma prenotazioni.
- Qualunque cosa mostri il calendario, la disponibilità è sempre confermata dal gestore.

## 2. Cosa è già predisposto

| Parte | File | Stato |
| --- | --- | --- |
| Formato dei dati scambiati | `src/lib/availability/types.ts` | definito: per ogni camera stato, notti occupate, ultimo aggiornamento riuscito, data fino a cui i dati valgono |
| Lettore di calendari `.ics` | `src/lib/availability/ical.ts` | scritto e provato |
| Fusione di più fonti, cache, errori, dati vecchi | `src/lib/availability/server.ts` | scritto e provato |
| Regola «nel dubbio, non disponibile» | `src/lib/availability/status.ts` | scritta e provata |
| Funzione Cloudflare | `functions-predisposte/api/availability.ts` | scritta, provata in locale, **non attiva** |
| Lettura dal sito | `src/lib/availability/client.ts` | pronta: basta `source: 'api'` |
| Prove automatiche | `tests/*.test.ts` (28 prove, `npm test`) | su calendari **sintetici** scritti a mano |

Verifiche fatte il 13/11/2026, senza alcun feed reale: `npm test`; inoltre, in una copia temporanea del progetto,
la funzione è stata eseguita con `wrangler pages dev` leggendo calendari sintetici serviti dal computer locale, e
il calendario del sito ha mostrato correttamente notti occupate, ultimo aggiornamento, camera in errore e camera
non collegata.

Non è stata fatta nessuna sincronizzazione reale e nessun account dei portali è stato toccato.

## 3. Che cosa sono (e non sono) i feed iCal

Ogni portale offre, per ciascun annuncio o camera, un indirizzo **segreto** che termina di solito in `.ics`:
contiene le date occupate di quel calendario. Si trova nell'area riservata del gestore, in genere alla voce
«sincronizza / esporta calendario».

**I link pubblici degli annunci non sono feed iCal**, e gli indirizzi dei feed non si possono dedurre da quelli:
vanno copiati dal proprietario dalla propria area riservata. Nessun indirizzo di feed è stato inventato; il file
`.dev.vars.example` contiene solo indirizzi finti (dominio `.invalid`).

Limiti da conoscere prima di affidarcisi:

- **Non è immediato.** I portali rigenerano e rileggono i feed a intervalli propri (da decine di minuti a
  qualche ora). Tra una prenotazione e la sua comparsa sul sito può passare tempo: per questo il sito dice
  sempre «contattaci per conferma» e non conferma nulla da solo.
- **Non è un channel manager.** iCal trasporta solo date occupate, in sola lettura: non allinea prezzi, non
  blocca le date sugli altri portali, non impedisce doppie prenotazioni. Se servono queste garanzie occorre un
  channel manager vero (servizio a pagamento).
- **Le prenotazioni prese per telefono o di persona non compaiono da sole.** Il gestore deve registrarle,
  bloccando quelle date nel calendario di uno dei portali collegati, oppure in un calendario dedicato esportato
  come `.ics` e aggiunto tra le fonti della camera (usare eventi singoli «tutto il giorno», non ricorrenti).
- **Un feed può contenere dati degli ospiti** (nome, parte del telefono, codice di prenotazione). La funzione
  legge soltanto le date e ignora tutto il resto; gli indirizzi dei feed vanno comunque custoditi come password.

## 4. Come si attiva, quando ci saranno i feed autentici

1. **Raccogliere i feed.** Per ogni camera, uno per ogni portale su cui è in vendita (quindi anche più di uno per
   camera). Annotarli in un posto sicuro, non nel repository.
2. **Attivare la funzione.** Rinominare la cartella:
   ```bash
   git mv functions-predisposte functions
   ```
   Cloudflare Pages pubblica automaticamente ciò che trova in `functions/`: il file diventa l'indirizzo
   `/api/availability`.
3. **Inserire i feed come variabile segreta.** Cloudflare → progetto Pages → *Settings* → *Variables and Secrets*
   → *Add* → nome `ICAL_FEEDS`, selezionare **Encrypt**, valore in JSON su una riga:
   ```json
   {"bianca":["https://…airbnb….ics","https://…booking….ics"],"gialla":["https://….ics"],"tripla-deluxe":["https://….ics"],"quadrupla-deluxe":["https://….ics"]}
   ```
   Le chiavi ammesse sono gli identificativi delle camere in `src/config/rooms.ts`. Una camera senza feed resta
   «non collegata» (date non verificate). La variabile va definita prima della pubblicazione.
4. **Dire al sito di usare la funzione.** In `src/config/availability.ts`: `source: 'api'`.
5. **Pubblicare** e aprire `https://dominio/api/availability`: deve comparire un JSON con sole date.
6. **Controllare a mano** qualche data nota (una prenotazione esistente, un giorno libero) camera per camera.

Prova in locale, facoltativa: copiare `.dev.vars.example` in `.dev.vars`, inserirvi i feed, poi
`npm run build && npx wrangler pages dev dist`. Il file `.dev.vars` è escluso dal repository.

### Dove NON devono finire gli indirizzi dei feed

| Luogo | Situazione |
| --- | --- |
| Codice e repository | mai: solo nella variabile segreta `ICAL_FEEDS` (e in `.dev.vars`, escluso da Git) |
| Pagine e JavaScript del sito | mai: il browser chiama solo `/api/availability` |
| Risposta della funzione | contiene solo stato, date occupate, orario dell'ultimo aggiornamento e numero di fonti |
| Cache | la chiave è l'impronta SHA-256 dell'indirizzo; il contenuto sono solo date |
| Log | solo camera, posizione della fonte nell'elenco (0, 1, …), esito e tipo di errore |

Queste proprietà sono controllate dalle prove automatiche (`tests/availability.test.ts`, `tests/function.test.ts`).

## 5. Regole applicate nella lettura dei calendari

| Tema | Regola |
| --- | --- |
| **Eventi di un'intera giornata** | `DTSTART;VALUE=DATE` / `DTEND;VALUE=DATE` letti come date, senza orari né fusi |
| **Data finale esclusa** | in iCal `DTEND` è il giorno di partenza: un evento 24→27 dicembre occupa le notti del 24, 25 e 26. Il 27 resta prenotabile |
| Evento senza fine | dura un giorno (o quanto indica `DURATION`) |
| **Fuso orario** | tutto è riportato a **Europe/Rome**, ora legale compresa: orari con `Z` sono UTC, con `TZID` nel fuso indicato, senza indicazione nel fuso della struttura. «Oggi» è calcolato a Roma, non sul dispositivo del visitatore |
| Eventi con orario | occupano dalla notte di inizio a quella che precede il giorno di fine; sempre almeno una notte |
| **Più fonti per camera** | le notti occupate di tutti i feed vengono unite; intervalli sovrapposti o adiacenti si fondono |
| Eventi annullati o «trasparenti» | ignorati (`STATUS:CANCELLED`, `TRANSP:TRANSPARENT`) |
| Eventi ricorrenti | considerata solo la prima occorrenza; il caso viene segnalato nei log |
| Storico | le notti passate non vengono restituite |
| Orizzonte | le date oltre 365 giorni (regolabile con `AVAILABILITY_HORIZON_DAYS`) risultano «non verificate» |

## 6. Errori, feed non disponibili, dati non aggiornati

Principio: **una data è «disponibile» solo se tutte le fonti della camera sono state lette e sono recenti**.
In ogni altro caso è «non verificata». Un errore non fa mai apparire libere tutte le date.

| Situazione | Cosa fa la funzione | Cosa vede il visitatore |
| --- | --- | --- |
| Tutto regolare | rilegge ogni feed al massimo ogni 30 minuti; la risposta è riusata per 5 minuti | date libere e occupate, con data e ora dell'ultimo aggiornamento |
| Un feed non risponde, ma era stato letto di recente | usa l'ultima lettura riuscita | come sopra; l'ora mostrata è quella dell'ultima lettura riuscita |
| L'ultima lettura riuscita ha più di 12 ore | camera in stato «non aggiornato» | le notti note come occupate restano occupate; le altre diventano «non verificate», con un avviso |
| Un feed non è mai stato letto con successo | camera in stato «errore» | tutte le date non occupate risultano «non verificate», con un avviso |
| La risposta non è un calendario (pagina d'errore, accesso richiesto, file troncato) | scartata come errore: non viene mai letta come «nessuna prenotazione» | come le due righe sopra |
| Nessun feed configurato per la camera | stato «non collegata» | tutte le date «non verificate» |
| La funzione non risponde o risponde in modo anomalo | — | il sito mostra tutte le camere come «non verificate» |
| Configurazione dei feed errata | errore 500 senza dettagli; nel log il nome della camera, mai gli indirizzi | come sopra |

L'**ultimo aggiornamento riuscito** mostrato sotto il calendario è, per ogni camera, quello della fonte meno
aggiornata: il dato più prudente.

Tempi e soglie si trovano in cima a `functions-predisposte/api/availability.ts` (durata della risposta) e in
`src/lib/availability/server.ts` (`refreshAfterMs`, `staleAfterMs`, `horizonDays`).

## 7. Costi e limiti della funzione

La funzione gira sul piano gratuito: ogni visita alla sezione calendario è una richiesta, entro il limite di
100.000 al giorno condiviso con Workers. La cache usata è quella gratuita di Cloudflare, separata per data
center: può capitare che data center diversi rileggano i feed in momenti diversi, il che non altera il risultato.
Ogni richiesta può fare al massimo 50 operazioni tra letture di feed e cache: circa tre per feed, quindi fino a
una quindicina di feed in totale. Valori letti sulla documentazione ufficiale il 13/11/2026; vanno ricontrollati
prima dell'attivazione, insieme al tempo di calcolo consentito per richiesta (10 ms), da osservare con i feed reali.
