# Dati mancanti e dati da confermare

Aggiornato al 14 novembre 2026. Tutto ciò che segue si inserisce in **`src/config/site.ts`** (contatti, indirizzo,
dati legali), salvo dove indicato. Finché un dato manca il sito lo mostra come «Demo» o «da completare»: nessun
numero, indirizzo o nome è stato inventato o ricavato da strutture omonime o dal mittente dei messaggi.

## A. Indispensabili per andare online

La build in modalità «live» si interrompe finché questi punti non sono risolti.

| # | Dato | Stato | Dove si inserisce |
| --- | --- | --- | --- |
| 1 | **Telefono** per il pulsante «Chiama» | mancante | `contacts.phone` (es. `+390774…`), `contacts.phoneDisplay` |
| 2 | **Numero WhatsApp** per «Scrivi su WhatsApp» | mancante | `contacts.whatsapp` (es. `+39333…`) |
| 3 | **Indirizzo** | da confermare (vedi B) | `address.confirmed = true` |
| 4 | **Titolare** (nome o denominazione) | mancante | `legal.ownerName` |
| 5 | **CIN** | da confermare (vedi B) | `legal.cinConfirmed = true` |
| 6 | **Informativa privacy** completata, con recapito e data | bozza | testo in `src/data/privacy.ts`; `legal.privacyContact`, `legal.privacyUpdated` |
| 7 | **Dominio definitivo** | mancante | `src/config/release.ts` → `siteUrl` |
| 8 | **Quale proposta pubblicare** (una tra A e H, o una combinazione) | da decidere | `src/config/release.ts` → `liveVariant` |
| 9 | **Diritto di riutilizzo delle fotografie** | da confermare | conferma del proprietario; vedi `IMMAGINI-E-FONTI.md` |

Basta uno tra telefono e WhatsApp perché la build proceda; il pulsante dell'altro semplicemente non compare.

## B. Trovati negli annunci, da far confermare al proprietario

Sono già in configurazione, ma marcati come non confermati.

| Dato | Valore trovato | Fonte | Come compare oggi nel sito |
| --- | --- | --- | --- |
| Indirizzo | Vicolo Nicolò Arnaldi, 4 – 00019 Tivoli (RM) | scheda Booking | **non compare**: solo «Tivoli (RM)», nessun link alle mappe |
| CIN | IT058104C2QKFZSOT8 | Airbnb («Dati di registrazione», entrambi gli annunci) e Booking («Numero di licenza») | nel piè di pagina, con l'etichetta «da confermare» |
| Codice regionale | 058104-LOC-00025 | scheda Booking | nel piè di pagina, «da confermare»; in modalità live compare solo se confermato |
| Check-in / check-out | 15:00–20:00 / entro le 11:00 | Booking e Airbnb, coincidenti | nei servizi |
| Lingue parlate | italiano, inglese, spagnolo | Booking e profilo Airbnb | nei contatti e nei servizi |
| Superfici | 15, 22, 25 e 35 m² | schede camera Booking | nelle camere |
| Capienze | 2, 2, 3 e 4 ospiti | Booking (e Airbnb per Bianca e Gialla) | nelle camere |
| Letti | alla francese; matrimoniale; matrimoniale + divano letto; matrimoniale + 2 singoli | Booking | nelle camere |
| Distanze | centro e Villa d'Este 300 m, Villa Gregoriana 700 m, Villa Adriana 4 km, stazione 1 km, fermata autobus 100 m, Ciampino 35 km | testo del proprietario su Booking («Informazioni sul quartiere») | sempre precedute da «circa» |

Punti su cui serve una parola del proprietario:

- **Nomi delle camere.** «Camera Bianca» e «Camera Gialla» vengono dai titoli Airbnb. Le altre due sul sito si
  chiamano «Tripla Deluxe» e «Quadrupla Deluxe», cioè come le tipologie su Booking: se hanno un nome proprio
  (per esempio un colore), va indicato in `src/config/rooms.ts`.
- **Quali camere hanno la vista panoramica.** La descrizione parla di due camere con vista su Roma e due sul
  giardino; Booking chiama «Vista Giardino» la Bianca e la Gialla e associa le foto del panorama alle due
  Deluxe. Il sito presenta quindi le Deluxe come «con vista panoramica»: è una deduzione ragionevole, da confermare.
- **Distanze.** Booking calcola in automatico valori un po' diversi da quelli dichiarati (Villa d'Este 500 m,
  stazione 1,4 km). Sul sito ci sono quelli del proprietario, con «circa».
- **Indicazioni stradali.** I testi «In auto / In treno / In autobus / In aereo» sono informazioni generali su
  Tivoli (A24, treni da Roma Tiburtina, autobus Cotral da Ponte Mammolo): da rileggere.
- **Fotografia di copertina.** La foto del terrazzo in autunno è associata su Booking alla Tripla Deluxe; nelle
  demo è usata come immagine generale con la didascalia «D'autunno, dal terrazzo».

## C. Visti negli annunci ma lasciati fuori di proposito

Non compaiono sul sito perché incerti, variabili nel tempo o da concordare. Si aggiungono in
`src/data/services.ts` quando confermati.

| Voce | Perché è fuori |
| --- | --- |
| Colazione | alcune recensioni la citano, ma gli annunci non la dichiarano con chiarezza |
| Prezzi e tariffe | richiesto di non pubblicarli; cambiano per data |
| Recensioni e punteggi | richiesto di non inventarne; quelli dei portali cambiano e appartengono ai portali. Il sito rimanda agli annunci |
| Tariffa del parcheggio pubblico | Booking indica un costo orario: sul sito c'è solo «parcheggio pubblico a pagamento in zona», «non prenotabile» |
| «Parcheggio per disabili», «Accessibile ai non udenti», «Check-in e check-out privati» | voci dell'elenco servizi di Booking, senza spiegazione: vedi le domande della sezione D |
| «Nessun supplemento» per gli animali, culla gratuita, assenza di letti supplementari | dichiarati da Booking: condizioni economiche e limiti vanno confermati prima di scriverli |
| Noleggio biciclette, pulizia giornaliera, giochi da tavolo, servizio streaming, fattura su richiesta | elencati da Booking, da confermare prima di prometterli |
| Telecamere esterne e nelle aree comuni, accesso con chiavi magnetiche | elencati dai portali; valutare se e come comunicarli (anche nell'informativa privacy) |
| Nome del gestore | presente sui portali; sul sito va solo se il proprietario lo desidera |
| Coordinate geografiche | i portali le mostrano approssimate: non usate |

## D. Informazioni pratiche: cosa dicono gli annunci e cosa chiedere

Chi arriva da telefono cerca soprattutto risposte pratiche. Gli annunci (riletti il 14 novembre 2026) ne danno
solo alcune: sul sito compare **soltanto ciò che è confermato**; il resto è qui sotto come domanda per il
proprietario. Sul sito pubblico non c'è, e non deve esserci, un elenco di «informazioni non disponibili».
Le risposte si aggiungono in `src/data/services.ts` (elenco «Buono a sapersi») e, per l'arrivo in auto, nei testi
`directions` di `src/i18n/it.ts` e `en.ts`.

| Tema | Cosa dicono gli annunci | Cosa c'è oggi sul sito | Domanda per il proprietario |
| --- | --- | --- | --- |
| **Parcheggio** | Booking: «Parcheggio pubblico disponibile in zona e non prenotabile» (con una tariffa oraria) | «Parcheggio pubblico a pagamento in zona. Non prenotabile.» | Dove si trova il parcheggio più comodo e quanto dista a piedi? Ci sono strisce bianche o un parcheggio gratuito vicino? La tariffa va indicata? |
| **Arrivo con i bagagli** | nulla | nulla | Si può arrivare in auto fino all'ingresso per scaricare? La via è a traffico limitato (ZTL) o stretta? C'è un punto dove lasciare i bagagli prima del check-in o dopo il check-out? |
| **Scale e ascensore** | nulla | nulla | A che piano sono le camere? Ci sono scale o gradini per raggiungerle (quanti)? C'è un ascensore? Il giardino e gli spazi esterni si raggiungono senza gradini? |
| **Accessibilità** | Booking elenca «Parcheggio per disabili» e «Accessibile ai non udenti», senza spiegazioni; nessuna indicazione su sedie a rotelle, larghezza delle porte, bagni | nulla | Almeno una camera è accessibile a chi usa una sedia a rotelle o ha difficoltà con le scale? Che cosa significano, in concreto, le due voci di Booking? |
| **Arrivi fuori orario** | Check-in 15:00–20:00; «Dovrai comunicare in anticipo alla struttura il tuo orario di arrivo». Booking elenca anche «Check-in e check-out privati» e «Accesso con chiavi magnetiche» | «Check-in dalle 15:00 alle 20:00 — Comunicateci in anticipo l'orario di arrivo.» | È possibile arrivare dopo le 20:00? Come (accordo telefonico, ingresso autonomo con codice o chiave)? C'è un supplemento? Si può arrivare prima delle 15:00 se la camera è pronta? |
| **Partenza** | Booking: dalle 08:00 alle 11:00; Airbnb: entro le 11:00 | «Check-out entro le 11:00» | Si può lasciare la camera più tardi su richiesta? |
| **Bambini** | Booking: «I bambini di tutte le età sono i benvenuti», «Culla su richiesta» (0–3 anni, soggetta a disponibilità), «In questa struttura non c'è disponibilità di letti supplementari» | «Bambini di tutte le età benvenuti — Culla disponibile su richiesta.» | La culla è gratuita? Va confermato che non si aggiungono letti (quindi tre persone solo in Tripla o Quadrupla)? In quali camere entra la culla? |
| **Animali** | Booking: «Animali ammessi su richiesta. Non è previsto alcun supplemento»; Airbnb (Camera Gialla): «Animali domestici ammessi» | «Animali ammessi su richiesta» | Valgono per tutte le camere? Ci sono limiti (taglia, numero) o regole per giardino e spazi comuni? Il «nessun supplemento» si può scrivere? |

Il modulo di richiesta tiene già conto delle capienze: se si indicano tre ospiti per una camera da due non
corregge il numero, ma avvisa e propone le camere adatte.

## E. Facoltativi, utili più avanti

- **Email** pubblica (`contacts.email`) e recapito per le richieste privacy.
- **Codice fiscale / partita IVA** del titolare (`legal.taxId`).
- **Logo in formato vettoriale** (SVG o PDF): oggi è usato il JPEG pubblicato su Booking.
- **Fotografie originali** ad alta risoluzione, soprattutto del terrazzo, del giardino e della vista.
- **Feed iCal** di ogni camera, per collegare il calendario reale (`CALENDARIO-ICAL.md`).
- **Testo sulla scheda Google** (`address.mapsQuery`), se si vuole che «Apri in Mappe» porti alla scheda della
  struttura invece che all'indirizzo.
