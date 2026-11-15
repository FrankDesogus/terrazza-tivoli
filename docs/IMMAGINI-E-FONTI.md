# Immagini e fonti

Questo documento elenca le fonti consultate e la provenienza di ogni immagine del progetto.
La versione leggibile dai programmi, con indirizzo esatto di ogni file scaricato e impronta SHA-256, è
[`asset-manifest.json`](asset-manifest.json). Entrambi sono stati prodotti il 13 novembre 2026.

> **Prima di pubblicare.** Le fotografie sono state recuperate dagli annunci pubblici della struttura e servono
> a valutare le demo. Prima della pubblicazione definitiva il proprietario deve **confermare di avere il diritto
> di riutilizzarle** (di norma sono sue, ma se le ha scattate un fotografo o un portale serve la sua
> autorizzazione) e, se possibile, fornire i file originali ad alta risoluzione. Le demo non sono pubblicate.

## Fonti consultate

| Fonte | Link fornito | Esito | Come è stata letta | Usata per |
| --- | --- | --- | --- | --- |
| **Booking.com – La Terrazza** | `https://www.booking.com/Share-EMj6c8`<br>→ `https://www.booking.com/hotel/it/la-terrazza-tivoli.it.html` | accessibile | Il link breve reindirizza alla scheda. Con una semplice richiesta HTTP il sito risponde con una verifica automatica del browser; la pagina si è aperta regolarmente in un normale Chrome (pilotato da Playwright), senza CAPTCHA e senza strumenti per eludere i controlli. Una sola visita con il browser. | descrizione del proprietario, tipologie di camera con superficie, ospiti e letti, servizi, orari di check-in/check-out, regole, codici CIN e regionale, distanze dichiarate, associazione foto ↔ camera, fotografie |
| **Expedia – La Terrazza** | `https://expe.onelink.me/hnLd/2uvh501l`<br>→ `https://www.expedia.it/Tivoli-Hotel-La-Terrazza.h122817684.Informazioni-Hotel` | NON accessibile | Il link breve reindirizza alla scheda, ma il sito risponde con la pagina di verifica «Sei un robot?» (HTTP 429) sia alla richiesta HTTP sia al browser. Il controllo non è stato aggirato: nessun contenuto e nessuna fotografia provengono da Expedia. | solo l'indirizzo della scheda, per il collegamento all'annuncio |
| **Airbnb – La Terrazza, confort & relax, camera bianca** | `https://www.airbnb.it/rooms/1331190131692021165`<br>→ `https://www.airbnb.it/rooms/1331190131692021165` | accessibile | Pagina pubblica letta con una richiesta HTTP e, una volta, in un normale Chrome per le sezioni caricate dopo l'apertura. | nome «camera bianca», descrizione, dati di registrazione (CIN), categorie delle foto per ambiente, orari, fotografie |
| **Airbnb – La terrazza, confort e relax, camera gialla** | `https://www.airbnb.it/rooms/1338494390105397249`<br>→ `https://www.airbnb.it/rooms/1338494390105397249` | accessibile | Come sopra. | nome «camera gialla», descrizione, dati di registrazione (CIN), categorie delle foto per ambiente, fotografie |

Regole seguite: nessun CAPTCHA risolto o aggirato, nessun accesso con credenziali, nessuna raffica di richieste.
Ogni pagina è stata richiesta al massimo due volte (una richiesta HTTP semplice e una visita con il browser).
Quando una fonte ha opposto un blocco (Expedia) è stata lasciata.

Documentazione Cloudflare consultata per limiti e istruzioni (13/11/2026): pagine *Pages › Limits*, *Functions ›
Pricing*, *Workers › Limits* e *Pricing*, *Cache API*, *Pages › Headers*, *Preview deployments*, *Build image*,
*Deploy an Astro site*, *Custom domains*, *Bindings*, *KV › Limits*, *Build caching*, *Workers › Static assets* su
`developers.cloudflare.com`.

## Come sono state scelte e abbinate le foto

Per la verifica visiva sono state scaricate miniature a bassa risoluzione di tutte le foto elencate negli annunci (24 foto uniche da Airbnb, 71 da Booking): sono rimaste nella cartella temporanea della sessione di lavoro e non fanno parte del progetto. In alta risoluzione sono state scaricate solo le 59 foto selezionate; 58 sono nel progetto (57 fotografie e il logo), una è stata scartata. Per sapere quali dimensioni offrono i due archivi di immagini sono state fatte una ventina di richieste di prova su due foto. Nessuna immagine è stata generata o presa da altre strutture.

- **Appartenenza alla struttura.** Tutte le foto vengono dai quattro link forniti; arredi e dettagli ricorrenti
  (testiere in legno, orchidea, pavimenti in graniglia, consolle della sala comune) sono stati controllati a vista.
- **Associazione alle camere.** Una foto è assegnata a una camera solo se lo dice la fonte: su Airbnb la sezione
  «Camera da letto» / «Bagno completo» dell'annuncio di quella camera, su Booking l'elenco foto della tipologia.
- **Bianca e Gialla ↔ tipologie Booking.** Le stesse fotografie compaiono nell'annuncio Airbnb «camera bianca» e
  nella tipologia Booking «Camera Matrimoniale con Vista Giardino»; lo stesso vale per «camera gialla» e «Camera
  Queen con Vista Giardino». Il confronto è stato fatto in automatico (impronta percettiva delle immagini) e
  ricontrollato a vista: la colonna «Stessa foto su» lo documenta riga per riga.
- **Foto non assegnate.** Due dipinti caricati nell'annuncio della camera gialla tra le «Foto aggiuntive» non sono
  attribuibili con certezza a una stanza: sono usati come dettagli generici. Le foto del panorama, che Booking
  associa alle due camere Deluxe, sono usate come immagini generali della struttura.
- **Foto scartata.** Viale alberato in autunno (Airbnb, foto aggiuntive; Booking photoId 618513504): ritrae auto parcheggiate, un furgone con insegna e un passante: esclusa per riservatezza.
- **Ritocchi.** Nessuno, salvo un ritaglio (indicato in tabella) per togliere dall'inquadratura auto e targhe.
  I file non contengono metadati EXIF (né posizione GPS).

## Elenco delle immagini (58 file: 23 da Airbnb, 35 da Booking)

### Esterni, giardino e vista

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/esterni/vista-panorama-ora-blu.jpg` | 2000×1500 | Booking — foto 618513431 (Camera Tripla Deluxe / Camera Quadrupla Deluxe) | — | non assegnata a una camera | nessuna |
| `src/assets/photos/esterni/vista-tramonto-pianura.jpg` | 2000×1500 | Booking — foto 778245474 (Camera Tripla Deluxe / Camera Quadrupla Deluxe) | — | non assegnata a una camera | nessuna |
| `src/assets/photos/esterni/vista-alberi-autunno.jpg` | 2000×900 | Booking — foto 618513696 (Camera Tripla Deluxe / Camera Quadrupla Deluxe) | — | non assegnata a una camera | ritaglio della fascia superiore (2000x900) per escludere le auto parcheggiate e le targhe |
| `src/assets/photos/esterni/vista-terrazzo-autunno.jpg` | 1500×2000 | Booking — foto 618513672 (Camera Tripla Deluxe) | — | non assegnata a una camera | nessuna |
| `src/assets/photos/esterni/giardino-sentiero-tramonto.jpg` | 1500×2000 | Booking — foto 778245493 (foto generale della struttura) | — | non assegnata a una camera | nessuna |
| `src/assets/photos/esterni/giardino-edificio-sole.jpg` | 1500×2000 | Booking — foto 778245876 (foto generale della struttura) | — | non assegnata a una camera | nessuna |
| `src/assets/photos/esterni/giardino-pergolato.jpg` | 1500×2000 | Booking — foto 778245785 (foto generale della struttura) | — | non assegnata a una camera | nessuna |
| `src/assets/photos/esterni/giardino-sentiero-verde.jpg` | 1500×2000 | Booking — foto 888401798 (foto generale della struttura) | — | non assegnata a una camera | nessuna |

### Sala comune

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/sala-comune/angolo-caffe.jpg` | 1920×1280 | Airbnb — annuncio «camera bianca», sezione «Zona pranzo condivisa» (foto 2065687551); annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072650886) | — | verificata | nessuna |
| `src/assets/photos/sala-comune/angolo-caffe-tavolo.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Zona pranzo condivisa» (foto 2065693317); annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072650898) | Booking 618513602 (struttura) | verificata | nessuna |
| `src/assets/photos/sala-comune/tavolo-finestra.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Zona pranzo condivisa» (foto 2065693511); annuncio «camera gialla», sezione «Zona pranzo» (foto 2072650900) | Booking 618513721 (struttura) | verificata | nessuna |
| `src/assets/photos/sala-comune/tavolo-orchidea.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Zona pranzo condivisa» (foto 2065693484); annuncio «camera gialla», sezione «Zona pranzo» (foto 2072650899) | — | verificata | nessuna |
| `src/assets/photos/sala-comune/orchidea-angolo-caffe.jpg` | 1333×2000 | Booking — foto 618513517 (foto generale della struttura) | — | verificata | nessuna |

### Camera Bianca

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/bianca/letto-finestra.jpg` | 1920×1280 | Airbnb — annuncio «camera bianca», sezione «Camera da letto» (foto 2065689082) | Booking 619291201 (Camera Matrimoniale con Vista Giardino); Booking 618513709 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/letto-fronte.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Camera da letto» (foto 2065688907) | Booking 618513495 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/scrittoio-tv.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Camera da letto» (foto 2065689070) | Booking 619291416 (Camera Matrimoniale con Vista Giardino); Booking 618513452 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/quadri.jpg` | 1920×1440 | Airbnb — annuncio «camera bianca», sezione «Camera da letto» (foto 2065687630) | Booking 619301049 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/comodino.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Camera da letto» (foto 2065688950) | Booking 619292970 (Camera Matrimoniale con Vista Giardino); Booking 618513363 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/portafinestra-giardino.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Camera da letto» (foto 2065689014) | Booking 618513591 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/bagno-lavabo-doccia.jpg` | 1440×2159 | Airbnb — annuncio «camera bianca», sezione «Bagno completo» (foto 2065688920) | Booking 619292017 (Camera Matrimoniale con Vista Giardino); Booking 618513462 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/bianca/bagno.jpg` | 1440×2160 | Airbnb — annuncio «camera bianca», sezione «Bagno completo» (foto 2065822238) | Booking 618513723 (Camera Matrimoniale con Vista Giardino) | verificata | nessuna |

### Camera Gialla

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/gialla/letto-fronte.jpg` | 1440×2160 | Airbnb — annuncio «camera gialla», sezione «Camera da letto» (foto 2072660438) | Booking 618513540 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/letto-sera.jpg` | 1440×1920 | Airbnb — annuncio «camera gialla», sezione «Camera da letto» (foto 2072660993) | — | verificata | nessuna |
| `src/assets/photos/gialla/letto-sera-orizzontale.jpg` | 2000×1500 | Booking — foto 619293202 (Camera Queen con Vista Giardino) | — | verificata | nessuna |
| `src/assets/photos/gialla/camera-luce.jpg` | 1284×1926 | Booking — foto 618513679 (Camera Queen con Vista Giardino) | — | verificata | nessuna |
| `src/assets/photos/gialla/lampada-parete-gialla.jpg` | 1440×2160 | Airbnb — annuncio «camera gialla», sezione «Camera da letto» (foto 2072656290) | Booking 618513646 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/lampada-dettaglio.jpg` | 1500×2000 | Booking — foto 618513580 (Camera Queen con Vista Giardino) | — | verificata | nessuna |
| `src/assets/photos/gialla/dettaglio-luce.jpg` | 1440×2160 | Airbnb — annuncio «camera gialla», sezione «Camera da letto» (foto 2072656608) | Booking 619293686 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/camera-armadio-scrittoio.jpg` | 1440×2160 | Airbnb — annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072656664) | Booking 619293752 (Camera Queen con Vista Giardino); Booking 618513525 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/scrittoio-poltroncina.jpg` | 1440×2160 | Airbnb — annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072656948) | Booking 619293859 (Camera Queen con Vista Giardino); Booking 618513469 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/armadio-orchidea.jpg` | 1440×2160 | Airbnb — annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072656614) | Booking 618513649 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/portafinestra-giardino.jpg` | 1440×2161 | Airbnb — annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072656916) | Booking 618513349 (Camera Queen con Vista Giardino) | verificata | nessuna |
| `src/assets/photos/gialla/bagno.jpg` | 1440×2158 | Airbnb — annuncio «camera gialla», sezione «Bagno completo» (foto 2072656743) | Booking 618513663 (Camera Queen con Vista Giardino) | verificata | nessuna |

### Tripla Deluxe

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/tripla-deluxe/letto.jpg` | 1156×1734 | Booking — foto 619294196 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/divano-finestra.jpg` | 1320×1980 | Booking — foto 619294145 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/finestra-scrittoio.jpg` | 1320×1980 | Booking — foto 618513369 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/scrittoio-tv.jpg` | 1320×1980 | Booking — foto 618513565 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/letto-dettaglio.jpg` | 1320×1980 | Booking — foto 618513554 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/lampada.jpg` | 1500×2000 | Booking — foto 618513485 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/bagno-doccia.jpg` | 1980×1320 | Booking — foto 618513588 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/bagno-lavabo.jpg` | 1320×1980 | Booking — foto 618513616 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/bagno-sanitari.jpg` | 1320×1980 | Booking — foto 618513724 (Camera Tripla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/tripla-deluxe/bagno-dettaglio.jpg` | 1320×1980 | Booking — foto 618513549 (Camera Tripla Deluxe) | — | verificata | nessuna |

### Quadrupla Deluxe

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/quadrupla-deluxe/letto-parete-verde.jpg` | 1320×1980 | Booking — foto 619295031 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/letto-fronte.jpg` | 1333×2000 | Booking — foto 618513636 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/letto-seconda-stanza.jpg` | 1333×2000 | Booking — foto 619294775 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/porte-scorrevoli-poltrona.jpg` | 1333×2000 | Booking — foto 619294883 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/letto-dettaglio.jpg` | 1320×1980 | Booking — foto 618513246 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/poltrona-tv.jpg` | 1333×2000 | Booking — foto 618513596 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/scrittoio.jpg` | 1320×1980 | Booking — foto 618513609 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/quadri.jpg` | 2000×1500 | Booking — foto 618513497 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/finestra-vista.jpg` | 1289×1934 | Booking — foto 618513657 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/bagno-lavabo.jpg` | 1333×2000 | Booking — foto 619294441 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/bagno.jpg` | 1320×1980 | Booking — foto 618513400 (Camera Quadrupla Deluxe) | — | verificata | nessuna |
| `src/assets/photos/quadrupla-deluxe/bagno-sanitari.jpg` | 1333×2000 | Booking — foto 618513480 (Camera Quadrupla Deluxe) | — | verificata | nessuna |

### Dettagli non assegnati a una camera

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/photos/dettagli/dipinto-paesaggio.jpg` | 1920×1440 | Airbnb — annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072660987) | — | non verificabile | nessuna |
| `src/assets/photos/dettagli/dipinti-paesaggi.jpg` | 1440×1920 | Airbnb — annuncio «camera gialla», sezione «Foto aggiuntive» (foto 2072661650) | — | non verificabile | nessuna |

### Marchio

| File | Dimensioni | Origine | Stessa foto su | Stato dell'associazione | Modifiche |
| --- | --- | --- | --- | --- | --- |
| `src/assets/brand/logo-la-terrazza.jpg` | 1431×1944 | Booking — foto 888401732 (foto generale della struttura) | — | verificata | nessuna |

## Caratteri e icone

Ogni proposta carica **solo i propri caratteri** (al massimo tre famiglie); tutti hanno licenza SIL Open Font
License 1.1, verificata nel file `LICENSE` di ciascun pacchetto npm.

| Risorsa | Uso | Licenza | Dove si trova |
| --- | --- | --- | --- |
| Cormorant Garamond (variabile, tondo e corsivo) | titoli della demo A | SIL OFL 1.1 | `@fontsource-variable/cormorant-garamond` |
| Figtree (variabile) | testi delle demo A e F, pagina di confronto | SIL OFL 1.1 | `@fontsource-variable/figtree` |
| Instrument Sans (variabile) | demo B | SIL OFL 1.1 | `@fontsource-variable/instrument-sans` |
| Fraunces (variabile, tondo e corsivo) | titoli della demo C | SIL OFL 1.1 | `@fontsource-variable/fraunces` |
| Manrope (variabile) | testi delle demo C e G | SIL OFL 1.1 | `@fontsource-variable/manrope` |
| Marcellus | titoli della demo D | SIL OFL 1.1 | `@fontsource/marcellus` |
| Plus Jakarta Sans (variabile) | testi della demo D | SIL OFL 1.1 | `@fontsource-variable/plus-jakarta-sans` |
| Bricolage Grotesque (variabile) | demo E | SIL OFL 1.1 | `@fontsource-variable/bricolage-grotesque` |
| DM Serif Display (tondo e corsivo) | titoli della demo F | SIL OFL 1.1 | `@fontsource/dm-serif-display` |
| Caveat (variabile) | brevi accenti «a mano» della demo F (mai per le informazioni pratiche) | SIL OFL 1.1 | `@fontsource-variable/caveat` |
| Newsreader (variabile, tondo e corsivo) | titoli della demo G | SIL OFL 1.1 | `@fontsource-variable/newsreader` |
| Outfit (variabile) | demo H | SIL OFL 1.1 | `@fontsource-variable/outfit` |
| Lucide (icone) | icone al tratto, inserite come SVG nel codice | ISC | `lucide-static` |

I file dei caratteri vengono copiati nel sito durante la build (`dist/_astro/fonts/`): il browser non contatta
Google Fonts né altri servizi. Solo il sottoinsieme latino viene incluso. Quando si sceglierà la proposta da
pubblicare, i pacchetti dei caratteri non più usati si possono togliere da `package.json` e da
`astro.config.ts` (non pesano sul sito pubblicato: una pagina scarica solo i caratteri che usa).

## Logo

Il logo «La Terrazza — alloggio turistico» è l'immagine pubblicata dal gestore tra le foto dell'annuncio Booking
(JPEG su fondo bianco). È usato nel piè di pagina di tutte le proposte e, in evidenza, nell'apertura della demo D,
nell'intestazione della demo H e nel «francobollo» decorativo della demo F. Per l'intestazione e per la stampa conviene chiedere al
proprietario il file vettoriale originale (SVG o PDF).
