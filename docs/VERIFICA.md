# Rapporto di verifica

Generato da `npm run verify` il 14 novembre 2026 alle ore 15:16 (Chrome 157.0.8103.38 pilotato da Playwright, 225 s).

**Esito: 4748 controlli superati su 4748.**

Finestre di prova: smartphone da 320 × 640, 390 × 844 e 430 × 932 px; desktop 1440 × 900; desktop con zoom 200% (640 × 450).
Ogni proposta è controllata in italiano e in inglese.

| Proposta | Superati | Controlli |
| --- | ---: | ---: |
| Demo A | 502 | 502 |
| Demo B | 896 | 896 |
| Demo C | 539 | 539 |
| Demo D | 538 | 538 |
| Demo E | 532 | 532 |
| Demo F | 532 | 532 |
| Demo G | 553 | 553 |
| Demo H | 529 | 529 |


## Che cosa viene provato

- **Pagine**: risposta, scorrimento orizzontale, immagini (caricate, con `alt`, in più larghezze, AVIF/WebP, differite), console, richieste esterne, `noindex`, lingua, titolo, assenza di link a numeri o mappe non confermati, assenza di cookie, regole WCAG A/AA di axe-core (contrasto compreso).
- **Primo schermo da telefono**: fotografia visibile, titolo intero, un’azione chiara, il luogo.
- **Tastiera**: salto al contenuto, indicatore di focus su ogni controllo, elemento con il focus mai coperto da barre fisse.
- **Modulo di richiesta** (italiano e inglese): richiesta generica, richiesta completa, capienza superata senza alterare il numero, partenza prima dell’arrivo, una sola data, data passata, ospiti non validi, copia bloccata finché i dati non sono coerenti.
- **Barra dei contatti** (320, 390, 430 px): presente, unica, pulsanti da almeno 44 px, non copre campi, pulsanti né piè di pagina, si ritira mentre si scrive, rispetta l’area sicura.
- **Percorso da telefono**: «cerco una camera per tre persone, voglio capire come arrivare e preparare una richiesta», contando i tocchi e controllando che camera, date e ospiti non cambino lungo la strada.
- **Testo ingrandito** al 150% e **movimento ridotto**.
- **Calendario**: avviso «dimostrativa», stati distinti anche senza colore, date oltre i dati note come «non verificate», sola consultazione.

## Osservazioni

- Caratteri caricati da /demo-a/: Cormorant Garamond, Cormorant Garamond corsivo, Figtree.
- Caratteri caricati da /demo-b/: Instrument Sans.
- Caratteri caricati da /demo-c/: Fraunces, Fraunces corsivo, Manrope.
- Caratteri caricati da /demo-d/: Marcellus, Plus Jakarta Sans.
- Caratteri caricati da /demo-e/: Bricolage Grotesque.
- Caratteri caricati da /demo-f/: DM Serif Display, Figtree, Caveat.
- Caratteri caricati da /demo-g/: Newsreader, Newsreader corsivo, Manrope.
- Caratteri caricati da /demo-h/: Outfit.
- Demo A: fino a 11 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo B: fino a 25 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo C: fino a 49 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo D: fino a 26 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo E: fino a 22 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo F: fino a 26 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo G: fino a 71 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Demo H: fino a 11 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.
- Pagina di confronto: fino a 1 elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.

## Cosa non è coperto

- Le intestazioni HTTP del file `_headers` (X-Robots-Tag, cache): le applica solo Cloudflare Pages.
- Dispositivi reali e Safari/iOS: le prove usano Chrome in emulazione. Tastiera a schermo, barra degli indirizzi che si ritira e area sicura sono simulate o dedotte dal codice: un controllo manuale su un iPhone e su un telefono Android resta necessario.
- Lettori di schermo reali: axe-core copre le regole automatiche, non l’esperienza d’uso.
- Contrasto del testo sopra fotografie, sfumature o elementi sovrapposti: axe-core non lo misura (vedi le osservazioni). Durante lo sviluppo sono state guardate a occhio le pagine iniziali in italiano, a 390 px e su desktop; non ogni pagina in ogni lingua.
- L’ingrandimento del testo è simulato aumentando del 50% la dimensione di base dei caratteri; lo zoom 200% su desktop è simulato con una finestra da 640 px.

## Dettaglio

### `/404.html [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (0)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/404.html [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (0)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (8)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (8)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/camera-bianca/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/camera-bianca/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/camera-gialla/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/camera-gialla/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/tripla-deluxe/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (14)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/tripla-deluxe/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (14)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/quadrupla-deluxe/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/quadrupla-deluxe/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/white-room/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/white-room/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/yellow-room/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/yellow-room/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/deluxe-triple/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (14)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/deluxe-triple/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (14)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/deluxe-quadruple/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/rooms/deluxe-quadruple/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (16)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (1)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/en/ [390 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/en/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/en/privacy/ [390 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/en/privacy/ [desktop]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (2)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/ [320 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (8)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px

### `/ [430 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (8)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px

### `/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (8)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser

### `/demo-a/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-a/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-a/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-a/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-a/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-a/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (42)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-b/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-b/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-b/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali

### `/demo-b/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-b/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-b/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (64)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali

### `/demo-c/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-c/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-c/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-c/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-c/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-c/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (23)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-d/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-d/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-d/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali

### `/demo-d/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-d/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-d/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 2 file, tutti locali

### `/demo-e/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-e/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-e/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali

### `/demo-e/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-e/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-e/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (43)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali

### `/demo-f/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-f/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-f/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-f/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-f/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-f/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (29)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-g/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-g/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-g/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-g/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-g/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-g/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (24)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 3 file, tutti locali

### `/demo-h/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-h/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-h/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali

### `/demo-h/en/ [320 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-h/en/ [430 px]`

- ✓ la pagina risponde
- ✓ primo schermo: una fotografia ben visibile
- ✓ primo schermo: titolo leggibile per intero
- ✓ primo schermo: un’azione chiara (camere o richiesta)
- ✓ primo schermo: si capisce dove siamo (Tivoli)
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali
- ✓ pulsanti principali alti almeno 44 px

### `/demo-h/en/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (28)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ caratteri tipografici: 1 file, tutti locali

### `/demo-b/camere/camera-bianca/ [320 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px

### `/demo-b/camere/camera-bianca/ [430 px]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser
- ✓ pulsanti principali alti almeno 44 px

### `/demo-b/camere/camera-bianca/ [desktop con zoom 200%]`

- ✓ la pagina risponde
- ✓ nessuno scorrimento orizzontale
- ✓ immagini caricate (12)
- ✓ tutte le immagini hanno l’attributo alt
- ✓ immagini in più larghezze e in formato moderno (AVIF/WebP)
- ✓ immagini lontane dal primo schermo a caricamento differito
- ✓ nessun errore o avviso in console
- ✓ nessuna richiesta verso altri domini
- ✓ nessuna risorsa mancante
- ✓ noindex presente
- ✓ lingua dichiarata corretta
- ✓ un solo titolo principale (h1)
- ✓ nessun link a numeri di telefono o WhatsApp non confermati
- ✓ nessun link alle mappe senza indirizzo confermato
- ✓ link esterni con rel="noopener"
- ✓ nessun contenuto incorporato (iframe, video, mappe)
- ✓ nessun cookie e nessun dato salvato nel browser

### `/demo-a/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ menu: si apre e riceve il focus
- ✓ menu: Esc lo chiude e riporta il focus al pulsante
- ✓ menu: scegliere una voce chiude il menu e porta alla sezione
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo

### `/demo-a/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo

### `/demo-a/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-a/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-a/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-a/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-a/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-a/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-a/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-a/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-a/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-a/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-a/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-a/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-a/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-a/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-b/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ menu: chiuso all’apertura della pagina
- ✓ menu: il pulsante apre il pannello (aria-expanded)
- ✓ menu: con il menu aperto la barra dei contatti si fa da parte
- ✓ menu: Esc lo richiude
- ✓ menu: scegliere una voce porta alla sezione e chiude il pannello
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ fotografie: all’inizio solo una selezione
- ✓ fotografie: "Mostra tutte" le rivela tutte
- ✓ fotografie: il filtro mostra solo la categoria scelta
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo

### `/demo-b/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ fotografie: all’inizio solo una selezione
- ✓ fotografie: "Mostra tutte" le rivela tutte
- ✓ fotografie: il filtro mostra solo la categoria scelta
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo

### `/demo-b/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-a/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-b/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-b/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-b/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-b/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-b/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-b/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-b/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-b/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-b/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-b/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-b/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-b/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-c/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ apertura: titolo e le due azioni dentro il primo schermo
- ✓ apertura: la barra delle sezioni si vede già nel primo schermo
- ✓ apertura: la barra dei contatti resta ritirata finché si vedono le azioni
- ✓ barra delle sezioni: resta in cima allo schermo mentre si scorre
- ✓ barra delle sezioni: segna una sola voce, quella della sezione che si legge
- ✓ barra delle sezioni: la voce attiva ha un segno proprio (non solo il colore)
- ✓ barra delle sezioni: la sezione scelta non resta nascosta sotto la barra
- ✓ barra delle sezioni: su smartphone lo scorrimento laterale è riconoscibile (bordo sfumato, voce tagliata)
- ✓ barra delle sezioni: con la tastiera si raggiunge anche l’ultima voce
- ✓ pellicola: 13 fotogrammi, il successivo spunta dal bordo
- ✓ pellicola: pulsanti avanti/indietro visibili (almeno 44 px) e contatore
- ✓ pellicola: all’inizio "indietro" è inattivo, "avanti" attivo
- ✓ pellicola: ogni fotogramma si apre anche nella galleria a tutto schermo
- ✓ pellicola: "avanti" fa scorrere la striscia e aggiorna il contatore
- ✓ pellicola: a fine corsa "avanti" si disattiva e l’ultimo fotogramma è tutto in vista
- ✓ pellicola: con la tastiera il fotogramma che riceve il focus entra in vista
- ✓ pellicola: la pagina non scorre mai di lato
- ✓ pellicola: con "movimento ridotto" i pulsanti spostano la striscia senza animazione
- ✓ camere: su ogni scheda gli stessi dati nello stesso ordine (ospiti, letti, vista, superficie)
- ✓ tema scuro: testo, accento e calendario con contrasto di almeno 4,5:1 (colori di base)
- ✓ calendario: libero (pieno), occupato (tratteggio) e non verificato (bordo tratteggiato) si distinguono dalla forma

### `/demo-c/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ apertura: titolo e le due azioni dentro il primo schermo
- ✓ apertura: la barra delle sezioni si vede già nel primo schermo
- ✓ barra delle sezioni: resta in cima allo schermo mentre si scorre
- ✓ barra delle sezioni: segna una sola voce, quella della sezione che si legge
- ✓ barra delle sezioni: la voce attiva ha un segno proprio (non solo il colore)
- ✓ barra delle sezioni: la sezione scelta non resta nascosta sotto la barra
- ✓ barra delle sezioni: su schermo largo tutte le voci sono in vista, con "Chiedi disponibilità"
- ✓ barra delle sezioni: con la tastiera si raggiunge anche l’ultima voce
- ✓ pellicola: 13 fotogrammi, il successivo spunta dal bordo
- ✓ pellicola: pulsanti avanti/indietro visibili (almeno 44 px) e contatore
- ✓ pellicola: all’inizio "indietro" è inattivo, "avanti" attivo
- ✓ pellicola: ogni fotogramma si apre anche nella galleria a tutto schermo
- ✓ pellicola: "avanti" fa scorrere la striscia e aggiorna il contatore
- ✓ pellicola: a fine corsa "avanti" si disattiva e l’ultimo fotogramma è tutto in vista
- ✓ pellicola: con la tastiera il fotogramma che riceve il focus entra in vista
- ✓ pellicola: la pagina non scorre mai di lato
- ✓ pellicola: con "movimento ridotto" i pulsanti spostano la striscia senza animazione
- ✓ camere: su ogni scheda gli stessi dati nello stesso ordine (ospiti, letti, vista, superficie)
- ✓ tema scuro: testo, accento e calendario con contrasto di almeno 4,5:1 (colori di base)
- ✓ calendario: libero (pieno), occupato (tratteggio) e non verificato (bordo tratteggiato) si distinguono dalla forma

### `/demo-b/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-c/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-c/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-c/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-c/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-c/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-c/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-c/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-c/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-c/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-c/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-c/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-c/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-c/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-c/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-d/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ logo: quello vero nell’apertura (primo schermo, con testo alternativo) e in piccolo nell’intestazione, sempre su fondo bianco
- ✓ servizi: tre gruppi, all’inizio è aperto solo il primo
- ✓ servizi: un gruppo si apre con un tocco e da tastiera (Invio), senza richiudere gli altri
- ✓ servizi: lo stesso comando richiude il gruppo
- ✓ scheda camera: "Dettagli" la apre come finestra modale e l’indirizzo la indica (link condivisibile)
- ✓ scheda camera: contiene descrizione, foto, dati completi e "Chiedi disponibilità"; ha un nome accessibile
- ✓ scheda camera: il focus entra nella scheda
- ✓ scheda camera: la barra in basso non compare sopra la scheda aperta
- ✓ scheda camera: con la scheda aperta la pagina dietro è bloccata e non scorre
- ✓ scheda camera: Esc la chiude, l’indirizzo torna quello della pagina e il focus torna a "Dettagli"
- ✓ scheda camera: il tasto Indietro del browser la chiude senza lasciare la pagina
- ✓ scheda camera: "Avanti" la riapre e il pulsante "Chiudi" la chiude
- ✓ scheda camera: un tocco sullo sfondo, fuori dalla scheda, la chiude
- ✓ scheda camera: una foto apre la galleria sopra la scheda; Esc chiude solo la galleria e la pagina resta bloccata
- ✓ scheda camera: su uno schermo basso resta nello schermo, il contenuto scorre al suo interno, "Chiudi" e "Chiedi disponibilità" restano visibili
- ✓ scheda camera: "Chiedi disponibilità" dentro la scheda la chiude e porta al modulo con la camera già scelta
- ✓ scheda camera: dopo la richiesta, Indietro riporta alla pagina senza riaprire la scheda
- ✓ scheda camera aperta: nessuna violazione WCAG A/AA (axe-core)
- ✓ scheda camera: un link con l’ancora apre la pagina già sulla scheda; chiudendola si resta sulla pagina
- ✓ scheda camera senza JavaScript: "Dettagli" è un’ancora e la scheda compare nella pagina, con "Chiudi" e la richiesta come link
- ✓ barra in basso: scorciatoie con icona ed etichetta leggibile, alte almeno 44 px
- ✓ barra in basso: la sezione che si legge è segnata (aria-current) con forma, peso e sottolineatura, non solo con il colore
- ✓ barra in basso: nessuna scorciatoia resta accesa in una sezione che non le appartiene; "Posizione" si accende su "Come arrivare"

### `/demo-d/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ logo: quello vero nell’apertura (primo schermo, con testo alternativo) e in piccolo nell’intestazione, sempre su fondo bianco
- ✓ servizi: su schermo largo i tre gruppi sono affiancati e tutti aperti
- ✓ scheda camera: "Dettagli" la apre come finestra modale e l’indirizzo la indica (link condivisibile)
- ✓ scheda camera: contiene descrizione, foto, dati completi e "Chiedi disponibilità"; ha un nome accessibile
- ✓ scheda camera: il focus entra nella scheda
- ✓ scheda camera: con la scheda aperta la pagina dietro è bloccata e non scorre
- ✓ scheda camera: Esc la chiude, l’indirizzo torna quello della pagina e il focus torna a "Dettagli"
- ✓ scheda camera: il tasto Indietro del browser la chiude senza lasciare la pagina
- ✓ scheda camera: "Avanti" la riapre e il pulsante "Chiudi" la chiude
- ✓ scheda camera: un tocco sullo sfondo, fuori dalla scheda, la chiude
- ✓ scheda camera: una foto apre la galleria sopra la scheda; Esc chiude solo la galleria e la pagina resta bloccata
- ✓ scheda camera: "Chiedi disponibilità" dentro la scheda la chiude e porta al modulo con la camera già scelta
- ✓ scheda camera: dopo la richiesta, Indietro riporta alla pagina senza riaprire la scheda
- ✓ scheda camera aperta: nessuna violazione WCAG A/AA (axe-core)
- ✓ scheda camera: un link con l’ancora apre la pagina già sulla scheda; chiudendola si resta sulla pagina
- ✓ navigazione: su schermo largo la barra in basso lascia il posto alle voci in alto, che restano visibili scorrendo
- ✓ navigazione: la voce della sezione che si legge è segnata (aria-current) con pastiglia e sottolineatura

### `/demo-d/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-c/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-d/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-d/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-d/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-d/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-d/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-d/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-d/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-d/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-d/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-d/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-d/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-d/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-d/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-e/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ quattro colori: ogni elemento colorato riporta il nome della camera (20 elementi)
- ✓ quattro colori: la camera bianca è sempre delimitata da un filetto
- ✓ quattro colori: i tasselli hanno bordo e nome accanto (8)
- ✓ confronto: è una tabella con una riga per camera (intestazioni di riga e di colonna)
- ✓ confronto: stessi dati nello stesso ordine in ogni riga (ospiti, letti, vista, superficie)
- ✓ confronto: ciò che vale per tutte le camere è detto una volta (bagno e spazio esterno)
- ✓ confronto: nessuno scorrimento laterale della tabella, pulsanti di richiesta alti almeno 44 px
- ✓ confronto: su smartphone ogni dato porta la propria etichetta
- ✓ confronto: "Chiedi disponibilità" nella riga della Camera Gialla la seleziona nel modulo
- ✓ camere: quattro fasce con gli stessi dati nello stesso ordine
- ✓ camere: il colore della fascia è detto anche a parole (colore della parete)
- ✓ camere: ogni fascia mostra solo fotografie della propria camera
- ✓ indice: resta in alto e un tocco sul nome porta alla camera, non coperta dall’indice
- ✓ indice: la camera corrente è marcata con aria-current (una sola voce)
- ✓ indice: la voce corrente si distingue anche senza colore (grassetto e barra) ed è in vista
- ✓ indice: la striscia si scorre anche con i pulsanti (avanti, poi compare "indietro")
- ✓ distanze: tutte segnate come approssimative ("~", letto "circa") e con la nota (7)

### `/demo-e/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ quattro colori: ogni elemento colorato riporta il nome della camera (20 elementi)
- ✓ quattro colori: la camera bianca è sempre delimitata da un filetto
- ✓ quattro colori: i tasselli hanno bordo e nome accanto (8)
- ✓ confronto: è una tabella con una riga per camera (intestazioni di riga e di colonna)
- ✓ confronto: stessi dati nello stesso ordine in ogni riga (ospiti, letti, vista, superficie)
- ✓ confronto: ciò che vale per tutte le camere è detto una volta (bagno e spazio esterno)
- ✓ confronto: nessuno scorrimento laterale della tabella, pulsanti di richiesta alti almeno 44 px
- ✓ confronto: su schermo largo le intestazioni di colonna sono visibili
- ✓ confronto: "Chiedi disponibilità" nella riga della Camera Gialla la seleziona nel modulo
- ✓ camere: quattro fasce con gli stessi dati nello stesso ordine
- ✓ camere: il colore della fascia è detto anche a parole (colore della parete)
- ✓ camere: ogni fascia mostra solo fotografie della propria camera
- ✓ indice: resta in alto e un tocco sul nome porta alla camera, non coperta dall’indice
- ✓ indice: la camera corrente è marcata con aria-current (una sola voce)
- ✓ indice: la voce corrente si distingue anche senza colore (grassetto e barra) ed è in vista
- ✓ indice: tutte le voci entrano nello schermo, nessun pulsante di scorrimento
- ✓ distanze: tutte segnate come approssimative ("~", letto "circa") e con la nota (7)

### `/demo-d/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-e/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-e/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-e/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-e/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-e/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-e/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-e/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-e/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-e/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-e/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-e/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-e/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-e/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-e/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-f/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ scrittura a mano: solo accenti brevi e senza cifre (6)
- ✓ scrittura a mano: mai più piccola di 20 px
- ✓ scrittura a mano: nessun altro testo la usa
- ✓ dati pratici (camere, servizi, come arrivare, distanze, modulo, pulsanti, navigazione): mai scritti a mano
- ✓ inclinazione: riguarda solo fotografie e ornamenti, mai testi, moduli o pulsanti
- ✓ inclinazione: le fotografie non superano i 2°
- ✓ luoghi di Tivoli: quattro schede di solo testo, nessuna immagine
- ✓ luoghi di Tivoli: ogni distanza è indicata come approssimativa
- ✓ annullo e francobollo: ornamenti senza date né cifre, nascosti ai lettori di schermo
- ✓ cartoline delle camere: quattro dati, sempre nello stesso ordine
- ✓ cartoline delle camere: tre vedute visibili su ciascuna
- ✓ il modulo di richiesta è dentro la busta, sempre visibile
- ✓ menu: pulsante visibile, pannello chiuso, lingue in vista
- ✓ menu: l’intestazione resta in alto mentre si scorre
- ✓ menu: il pulsante apre il pannello (aria-expanded)
- ✓ menu: con il pannello aperto la barra dei contatti si ritira
- ✓ menu: Esc lo richiude e riporta il focus al pulsante
- ✓ menu: un tocco fuori dal pannello lo richiude
- ✓ menu: "Come arrivare" chiude il pannello e porta alla sezione, non coperta dall’intestazione

### `/demo-f/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ scrittura a mano: solo accenti brevi e senza cifre (6)
- ✓ scrittura a mano: mai più piccola di 20 px
- ✓ scrittura a mano: nessun altro testo la usa
- ✓ dati pratici (camere, servizi, come arrivare, distanze, modulo, pulsanti, navigazione): mai scritti a mano
- ✓ inclinazione: riguarda solo fotografie e ornamenti, mai testi, moduli o pulsanti
- ✓ inclinazione: le fotografie non superano i 2°
- ✓ luoghi di Tivoli: quattro schede di solo testo, nessuna immagine
- ✓ luoghi di Tivoli: ogni distanza è indicata come approssimativa
- ✓ annullo e francobollo: ornamenti senza date né cifre, nascosti ai lettori di schermo
- ✓ cartoline delle camere: quattro dati, sempre nello stesso ordine
- ✓ cartoline delle camere: tre vedute visibili su ciascuna
- ✓ il modulo di richiesta è dentro la busta, sempre visibile
- ✓ intestazione: voci in riga senza pulsante menu, con "Come arrivare"
- ✓ intestazione: "Chiedi disponibilità" porta al modulo; un solo selettore lingua in vista
- ✓ intestazione: la sezione che si sta leggendo è segnata (non solo con il colore)

### `/demo-f/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-e/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-f/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-f/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-f/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-f/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-f/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-f/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-f/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-f/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-f/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-f/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-f/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-f/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-f/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-g/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ G · barra del tempo: ogni voce ha momento ed etichetta pratica
- ✓ G · barra del tempo: ogni voce porta a una sezione esistente
- ✓ G · barra del tempo: camere, come arrivare e richiesta a un tocco
- ✓ G · sei momenti della giornata, ognuno con il suo arco
- ✓ G · primo schermo: azioni dirette verso camere e richiesta
- ✓ G · primo schermo: la barra del tempo è già in vista
- ✓ G · barra del tempo: la voce del capitolo in lettura è marcata (aria-current), una sola alla volta
- ✓ G · voce corrente distinta anche senza colore (grassetto, sottolineatura, punto più grande)
- ✓ G · un tocco su "Come arrivare" porta al titolo della sezione, libero dalla barra
- ✓ G · dopo il salto la barra del tempo segna "Come arrivare"
- ✓ G · contrasto «inizio» (luce afternoon): titolo 13.5:1, testo 13.5:1, minimo 6.4:1 su 6 testi
- ✓ G · contrasto «camere» (luce afternoon): titolo 13.5:1, testo 13.5:1, minimo 6.4:1 su 47 testi
- ✓ G · contrasto «tramonto» (luce dusk): titolo 12.8:1, testo 12.8:1, minimo 8.7:1 su 9 testi
- ✓ G · contrasto «servizi» (luce night): titolo 14.5:1, testo 14.5:1, minimo 9.7:1 su 15 testi
- ✓ G · contrasto «la-casa» (luce morning): titolo 13.6:1, testo 13.6:1, minimo 6.7:1 su 25 testi
- ✓ G · contrasto «tivoli» (luce day): titolo 15.1:1, testo 15.1:1, minimo 6.5:1 su 19 testi
- ✓ G · contrasto «come-arrivare» (luce day): titolo 15.1:1, testo 15.1:1, minimo 6.8:1 su 17 testi
- ✓ G · contrasto «disponibilita» (luce departure): titolo 13.7:1, testo 13.7:1, minimo 5.5:1 su 38 testi
- ✓ G · contrasto «contatti» (luce departure): titolo 13.7:1, testo 13.7:1, minimo 5.8:1 su 36 testi
- ✓ G · contrasto «g-footer» (luce night): titolo –:1, testo 14.5:1, minimo 9.7:1 su 21 testi
- ✓ G · barra del tempo: prende la luce del capitolo sotto ed è sempre leggibile (7 luci provate)
- ✓ G · barra dei contatti: stessa luce del capitolo, pulsanti sempre leggibili (6 luci provate)
- ✓ G · striscia del tempo: si capisce che scorre (una voce è tagliata dal bordo)
- ✓ G · striscia del tempo: ogni voce si raggiunge anche da tastiera ed è alta almeno 44 px
- ✓ G · camere: stessi quattro dati nello stesso ordine e tre foto per scheda
- ✓ G · orari: compaiono solo check-in e check-out, nessun orario inventato
- ✓ G · movimento ridotto: nessuna animazione o transizione, il salto è immediato
- ✓ G · movimento ridotto: la barra del tempo porta al capitolo, lo segna e resta leggibile (luce aggiornata)

### `/demo-g/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ G · barra del tempo: ogni voce ha momento ed etichetta pratica
- ✓ G · barra del tempo: ogni voce porta a una sezione esistente
- ✓ G · barra del tempo: camere, come arrivare e richiesta a un tocco
- ✓ G · sei momenti della giornata, ognuno con il suo arco
- ✓ G · primo schermo: azioni dirette verso camere e richiesta
- ✓ G · primo schermo: la barra del tempo è già in vista
- ✓ G · barra del tempo: la voce del capitolo in lettura è marcata (aria-current), una sola alla volta
- ✓ G · voce corrente distinta anche senza colore (grassetto, sottolineatura, punto più grande)
- ✓ G · un tocco su "Come arrivare" porta al titolo della sezione, libero dalla barra
- ✓ G · dopo il salto la barra del tempo segna "Come arrivare"
- ✓ G · contrasto «inizio» (luce afternoon): titolo 13.5:1, testo 13.5:1, minimo 6.4:1 su 7 testi
- ✓ G · contrasto «camere» (luce afternoon): titolo 13.5:1, testo 13.5:1, minimo 6.4:1 su 47 testi
- ✓ G · contrasto «tramonto» (luce dusk): titolo 12.8:1, testo 12.8:1, minimo 8.7:1 su 9 testi
- ✓ G · contrasto «servizi» (luce night): titolo 14.5:1, testo 14.5:1, minimo 9.7:1 su 15 testi
- ✓ G · contrasto «la-casa» (luce morning): titolo 13.6:1, testo 13.6:1, minimo 6.7:1 su 25 testi
- ✓ G · contrasto «tivoli» (luce day): titolo 15.1:1, testo 15.1:1, minimo 6.5:1 su 19 testi
- ✓ G · contrasto «come-arrivare» (luce day): titolo 15.1:1, testo 15.1:1, minimo 6.8:1 su 17 testi
- ✓ G · contrasto «disponibilita» (luce departure): titolo 13.7:1, testo 13.7:1, minimo 5.5:1 su 59 testi
- ✓ G · contrasto «contatti» (luce departure): titolo 13.7:1, testo 13.7:1, minimo 5.8:1 su 36 testi
- ✓ G · contrasto «g-footer» (luce night): titolo –:1, testo 14.5:1, minimo 9.7:1 su 21 testi
- ✓ G · barra del tempo: prende la luce del capitolo sotto ed è sempre leggibile (6 luci provate)
- ✓ G · desktop: la barra del tempo è una colonnina a lato, sempre in vista, e non copre i testi
- ✓ G · desktop: "Chiedi disponibilità" sempre a portata di mano nella colonnina
- ✓ G · camere: stessi quattro dati nello stesso ordine e tre foto per scheda
- ✓ G · orari: compaiono solo check-in e check-out, nessun orario inventato
- ✓ G · movimento ridotto: nessuna animazione o transizione, il salto è immediato
- ✓ G · movimento ridotto: la barra del tempo porta al capitolo, lo segna e resta leggibile (luce aggiornata)

### `/demo-g/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-f/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-g/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-g/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-g/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-g/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-g/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-g/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 3 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-g/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-g/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-g/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 2 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-g/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-g/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-g/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-g/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-h/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ voci espandibili: tutte chiuse all’apertura (l’essenziale è già in pagina)
- ✓ voci espandibili: ognuna ha un’etichetta e un’area di tocco alta almeno 48 px
- ✓ camere, contatti e modulo di richiesta non sono dentro una voce chiusa
- ✓ peso: subito solo la foto di copertina e il logo; un solo file di caratteri
- ✓ peso: le foto dentro le voci non vengono scaricate finché la voce è chiusa
- ✓ nessun codice QR disegnato in pagina
- ✓ voci espandibili: 11 voci si aprono e si chiudono con tocco, Invio e Spazio; il segno passa da + a −
- ✓ camera: "Descrizione" mostra il testo e le due foto della camera
- ✓ link interni: arrivando con #come-arrivare la voce è già aperta e in vista
- ✓ link interni: cambiando ancora (anche con Indietro/Avanti) si apre la voce indicata
- ✓ link interni: "Come arrivare" riapre la voce anche se l’ancora non cambia
- ✓ link interni: funzionano anche nella versione inglese
- ✓ lingue: quella attiva è distinta anche dal peso del carattere, non solo dal colore
- ✓ smartphone: una sola colonna, il fronte scorre con la pagina
- ✓ smartphone: la barra dei contatti è un cartoncino staccato dai bordi

### `/demo-h/ [desktop, interazioni]`

- ✓ la pagina risponde
- ✓ tastiera: il primo elemento è "Vai al contenuto"
- ✓ tastiera: il focus è visibile
- ✓ tastiera: il salto porta al contenuto
- ✓ tastiera: tutti i controlli hanno un indicatore di focus
- ✓ tastiera: l’elemento con il focus non è mai coperto da barre fisse
- ✓ ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (5 provate)
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"
- ✓ calendario: cambiando camera cambiano i dati
- ✓ calendario: camera non collegata → nessuna data "disponibile"
- ✓ calendario: la camera si cambia anche con le frecce
- ✓ calendario: "Chiedi disponibilità" porta la camera scelta nel modulo
- ✓ voci espandibili: tutte chiuse all’apertura (l’essenziale è già in pagina)
- ✓ voci espandibili: ognuna ha un’etichetta e un’area di tocco alta almeno 48 px
- ✓ camere, contatti e modulo di richiesta non sono dentro una voce chiusa
- ✓ peso: subito solo la foto di copertina e il logo; un solo file di caratteri
- ✓ peso: le foto dentro le voci non vengono scaricate finché la voce è chiusa
- ✓ nessun codice QR disegnato in pagina
- ✓ voci espandibili: 11 voci si aprono e si chiudono con tocco, Invio e Spazio; il segno passa da + a −
- ✓ camera: "Descrizione" mostra il testo e le due foto della camera
- ✓ link interni: arrivando con #come-arrivare la voce è già aperta e in vista
- ✓ link interni: cambiando ancora (anche con Indietro/Avanti) si apre la voce indicata
- ✓ link interni: "Come arrivare" riapre la voce anche se l’ancora non cambia
- ✓ link interni: funzionano anche nella versione inglese
- ✓ lingue: quella attiva è distinta anche dal peso del carattere, non solo dal colore
- ✓ schermo largo: fronte a sinistra e colonna dei contenuti a destra (28–36rem)
- ✓ schermo largo: scorrendo, foto e azioni del fronte restano sullo schermo
- ✓ schermo largo: nessuna barra in basso (le azioni sono nel fronte)

### `/demo-h/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-g/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-h/en/ [390 px, modulo di richiesta]`

- ✓ la pagina risponde
- ✓ richiesta: senza date è una richiesta generica valida
- ✓ richiesta: il messaggio riporta camera, date, notti e ospiti
- ✓ richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto
- ✓ richiesta: avviso con la capienza e le camere adatte
- ✓ richiesta: con la camera adatta l’avviso scompare
- ✓ richiesta: partenza prima dell’arrivo → errore accanto alle date
- ✓ richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)
- ✓ richiesta: una richiesta incoerente non produce un messaggio
- ✓ richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere
- ✓ richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)
- ✓ richiesta: data di arrivo passata → errore
- ✓ richiesta: numero di ospiti non valido → errore e blocco
- ✓ richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)
- ✓ richiesta: "Copia il messaggio" copia proprio il testo mostrato

### `/demo-h/ [320 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-h/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-h/ [430 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-h/en/ [390 px, barra dei contatti]`

- ✓ la pagina risponde
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina

### `/demo-h/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 4 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-h/ [320 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 4 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-h/ [430 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 4 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-h/en/ [390 px, percorso da telefono]`

- ✓ la pagina risponde
- ✓ percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)
- ✓ percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)
- ✓ percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)
- ✓ percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta
- ✓ percorso: dopo il tocco il modulo è sullo schermo, non coperto
- ✓ percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso
- ✓ percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus
- ✓ percorso: il parcheggio è indicato
- ✓ percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati
- ✓ percorso: completato in 4 tocchi (camera → richiesta → come arrivare → richiesta → copia)

### `/demo-h/ [390 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-h/en/ [320 px, testo ingrandito]`

- ✓ la pagina risponde
- ✓ testo ingrandito al 150%: nessuno scorrimento orizzontale
- ✓ testo ingrandito al 150%: nessun testo tagliato
- ✓ testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta
- ✓ testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra
- ✓ testo ingrandito al 150%: la richiesta per una camera funziona ancora

### `/demo-h/ [390 px, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-h/ [desktop, movimento ridotto]`

- ✓ la pagina risponde
- ✓ movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina
- ✓ movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico

### `/demo-b/camere/camera-bianca/ [390 px, interazioni]`

- ✓ la pagina risponde
- ✓ lingue: il selettore porta alla versione inglese
- ✓ lingue: e riporta a quella italiana
- ✓ galleria: si apre a tutto schermo
- ✓ galleria: la foto grande è caricata
- ✓ galleria: contatore e didascalia presenti
- ✓ galleria: il focus è dentro la finestra
- ✓ galleria: nessuna barra fissa sopra la foto aperta
- ✓ galleria: freccia destra passa alla foto successiva
- ✓ galleria: il pulsante "precedente" torna indietro
- ✓ galleria: Esc chiude e riporta il focus alla foto di partenza
- ✓ calendario: avviso "dimostrativa" ben visibile
- ✓ calendario: i giorni del mese sono disegnati
- ✓ calendario: ogni giorno riporta lo stato anche come testo
- ✓ calendario: legenda con i tre stati
- ✓ calendario: i dati simulati non dichiarano aggiornamenti reali
- ✓ calendario: non si può andare nel passato
- ✓ calendario: ha un nome accessibile con la camera
- ✓ calendario: dichiarato di sola consultazione (le date non si selezionano)
- ✓ calendario: "mese successivo" cambia mese e lo annuncia
- ✓ calendario: date disponibili e occupate distinte (anche senza colore)
- ✓ calendario: "mese precedente" torna indietro
- ✓ calendario: oltre i dati noti le date risultano "non verificate"

### `/demo-h/ [390 px, galleria aperta]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-a/ [390 px, menu aperto]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)

### `/demo-b/camere/tripla-deluxe/ [390 px, richiesta dalla scheda camera]`

- ✓ la pagina risponde
- ✓ scheda camera: il modulo ha già la camera della pagina
- ✓ barra dei contatti: presente
- ✓ barra dei contatti: fissa in basso mentre si scorre
- ✓ barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre
- ✓ barra dei contatti: pulsanti alti almeno 44 px, testo intero
- ✓ barra dei contatti: "Chiama" non punta a un numero non confermato
- ✓ barra dei contatti: occupa meno di un quinto dello schermo
- ✓ barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo
- ✓ barra dei contatti: "Chiedi disponibilità" porta al modulo
- ✓ barra dei contatti: non copre campi né pulsanti del modulo
- ✓ barra dei contatti: si ritira mentre si scrive in un campo
- ✓ barra dei contatti: in fondo alla pagina non copre il piè di pagina
- ✓ barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)

### `/demo-b/ [390 px, menu aperto]`

- ✓ accessibilità: nessuna violazione WCAG A/AA (axe-core)
