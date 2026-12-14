# SEO e visibilità

Obiettivo: far arrivare al sito, e poi a una **richiesta di disponibilità** (telefono, WhatsApp, modulo), chi cerca
dove dormire a Tivoli. Il sito non vende e non confronta prezzi: compete con Booking e Airbnb sulle ricerche con
il nome della struttura e sulle ricerche locali, e convince chi ci arriva da quei portali.

Nessuna promessa di posizionamento: i motori non la permettono. Questo documento riduce gli errori e crea le
condizioni; i risultati si misurano (sezione 8).

---

## 1. Cosa c'è già e cosa manca

| Elemento | Stato | Fonte |
| --- | --- | --- |
| Sito statico, veloce, font e immagini serviti dal sito stesso | ✔ | README §8 |
| Immagini AVIF/WebP/JPEG a più larghezze, testi alternativi in due lingue | ✔ | `src/data/photos.ts` |
| Lingue IT/EN con `hreflang` reciproco, `canonical`, `sitemap.xml`, immagine di anteprima | ✔ solo in modalità live | README §5 |
| `robots.txt` diverso tra demo e live | ✔ | `src/pages/robots.txt.ts` |
| Pagina privacy | ◐ bozza | `src/data/privacy.ts` |
| Title/description **per pagina**, Open Graph curati | ◐ title IT/EN della home aggiornati (14/12/2026, §2); descrizioni e anteprima da rifinire con i dati reali | fase 2.5 |
| `<h1>` con nome e luogo; occhiello dentro ogni `<h2>` (proposta A) | ✔ | §3 |
| Indirizzo `*.pages.dev` fuori dai motori anche in live | ✔ | `src/integrations/cloudflare-headers.ts` |
| Dati strutturati (schema.org) | ☐ volutamente assenti finché i dati non sono confermati | README §5 |
| Set di icone e `site.webmanifest` | ☐ c'è solo `favicon.svg` | fase 2.7 |
| Google Business Profile (**prima verificare se la struttura è ammessa**, §2), Search Console, Bing | ☐ | fase 1.12, fase 4 |
| Pagine dedicate (camere, arrivo, guide) | ☐ A è una sola pagina | D-006 |

---

## 2. Identità e nome: attenzione alla omonimia

«La Terrazza» è un nome molto comune. Da soli, questi due termini non identificano la struttura.

- Il nome da usare ovunque, **identico**, è «La Terrazza» + «Tivoli» (o la forma completa confermata dal
  proprietario). Scegliere la dicitura una volta e riportarla in `site.ts`.
- **Title della home**: nome + luogo + tipo di struttura confermato, entro circa 60 caratteri.
  Esempio da adattare: `La Terrazza · Camere a Tivoli, a 300 m da Villa d'Este`
- Prima del lancio cercare su Google «La Terrazza Tivoli»: vedere chi c'è già (ristoranti, altre strutture) e
  scegliere la formulazione che distingue.
- **Tipo di struttura**: usare nel testo e nei dati strutturati **la categoria che risulta dalla licenza e dal CIN**,
  non una scelta di marketing. Da chiedere al proprietario (bed and breakfast, affittacamere, casa vacanze…);
  cambia le parole che le persone usano per cercarla. Vedi il paragrafo qui sotto.
- **Inglese**: in inglese «Tivoli» da solo indica soprattutto i giardini Tivoli di Copenaghen (e altri luoghi
  omonimi). Nel title, nella descrizione e nell'occhiello del titolo principale compare sempre «near Rome» o
  «Tivoli (Rome)».
- **Title attuali** (`meta.title` in `src/i18n/`): `La Terrazza · Camere a Tivoli vicino a Villa d’Este` e
  `La Terrazza · Rooms in Tivoli near Rome, by Villa d’Este`. «Vicino» e non «a 300 m»: le distanze restano
  sempre «circa» (§3).

### Tipo di struttura e scheda Google (da chiarire prima della fase 4)

Il codice regionale letto su Booking è `058104-LOC-00025`. «LOC» fa pensare a una **locazione turistica**, non a un
affittacamere o a un B&B. Sulle fonti ufficiali della Regione Lazio non è stato possibile confermarlo: va chiesto al
proprietario (`DATI-MANCANTI.md` §F, roadmap 1.12). Il tipo cambia tre cose:

1. **Se la scheda Google è ammessa.** Le regole di Google Business Profile escludono gli immobili in affitto come le
   case vacanza; la guida di Google sugli affitti per vacanze dice che i singoli proprietari non possono avere una
   scheda per la propria casa (lette il 14/12/2026, §11). Una struttura ricettiva con accoglienza di persona
   (affittacamere, B&B) rientra invece tra gli alloggi. Una scheda non ammessa rischia la sospensione: meglio
   saperlo prima.
2. **Le parole del sito**: mai «B&B» o «hotel» se la struttura non lo è. «Camere», usato oggi, è la scelta prudente.
3. **Il tipo nei dati strutturati** (§5).

Prima di creare una scheda, **cercare la struttura su Google Maps**: per chi è su Booking ed Expedia può esistere
già una scheda alberghiera creata dai dati dei portali. In quel caso si rivendica, non se ne crea un'altra.

Se la scheda non è possibile, la visibilità locale si regge su: ricerca del nome (sito al primo posto), nome
identico ovunque, portali, profili social. Nessuna scorciatoia (indirizzi di comodo, categorie forzate).

---

## 3. Parole chiave e intenzioni di ricerca

Punto di partenza, da validare con Search Console dopo il lancio (le query reali valgono più di ogni elenco).

| Intenzione | Esempi (IT) | Esempi (EN) | Dove risponde |
| --- | --- | --- | --- |
| Nome della struttura | «la terrazza tivoli», «la terrazza tivoli camere» | «la terrazza tivoli» | home |
| Dormire vicino a un'attrazione | «dormire vicino villa d'este», «camere vicino villa d'este tivoli» | «where to stay near villa d'este» | home (sezione posizione) → poi pagina dedicata |
| Dormire a Tivoli | «dove dormire a tivoli», «b&b tivoli centro» | «stay in tivoli italy» | home → guida |
| Camera per gruppo | «camera tripla tivoli», «camera quadrupla tivoli» | «family room tivoli» | sezione camere → pagine camera |
| Praticità | «tivoli da roma in treno», «parcheggio tivoli centro» | «rome to tivoli by train» | sezione «Come arrivare» → pagina dedicata |

Regole di scrittura:

- Usare le parole **che usano le persone**, nella forma in cui compaiono nei testi già verificati
  («vista», «terrazzo», «giardino», «a 300 m»…). Distanze sempre precedute da «circa», come già fatto.
- Nessun testo scritto solo per i motori. Ogni frase deve servire a chi sta decidendo.
- Un solo `<h1>` per pagina, con nome e luogo; gerarchia `h2/h3` coerente con le sezioni (le ancore fisse
  `t.anchors.*` non vanno rotte).
- Nella proposta A l'occhiello («Le camere», «Come arrivare»…) sta **dentro** l'intestazione
  (`<span class="overline">` in un titolo con classe `a-heading`): il titolo può restare evocativo, ma
  l'intestazione dice sempre di che cosa parla la sezione. Il titolo principale comincia con «La Terrazza · Tivoli
  (Roma)» («La Terrazza · Tivoli, near Rome» in inglese).
- Inglese: tradurre l'intenzione, non la lettera («where to stay near Villa d'Este», non il calco dell'italiano).

---

## 4. SEO tecnica (da verificare a ogni rilascio)

| Voce | Requisito | Come si verifica |
| --- | --- | --- |
| Indicizzabilità | nessun `noindex` in live, né in HTML né in `X-Robots-Tag` | `curl -sI` e `curl -s \| grep -ci noindex` (`04-DEPLOY.md` §6) |
| `robots.txt` | non vieta la scansione; indica la sitemap | aprire `/robots.txt` |
| Sitemap | solo gli indirizzi live, dominio giusto, `hreflang` | aprire `/sitemap.xml`; inviare in Search Console |
| Canonical | autoreferenziale, con barra finale (`trailingSlash: 'always'`), dominio canonico | sorgente pagina |
| `hreflang` | `it`, `en`, `x-default` → italiano; reciproco | sorgente + Search Console |
| Forma del dominio | una sola (`www` o no); l'altra reindirizza con 301 | `curl -sI` |
| Codici di risposta | 200 sulle pagine, 404 vera sulla pagina inesistente (non 200) | `curl -sI /inesistente/` |
| Collegamenti interni | nessun 404, nessun collegamento a demo/anteprime | `npm run verify` + controllo manuale |
| Immagine di anteprima | 1200×630, peso contenuto, testo leggibile | anteprima su WhatsApp/Facebook |
| Titolo e descrizione | unici per pagina e per lingua; descrizione ~150 caratteri | sorgente pagina |

### Prestazioni (Core Web Vitals)

Soglie «buone» indicate da Google: **LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1**, misurate sui dati reali al 75°
percentile. Obiettivo interno, su telefono con rete lenta simulata in Lighthouse: punteggio Prestazioni ≥ 90,
Accessibilità ≥ 95, SEO = 100.

Punti di attenzione per A:

- l'immagine di apertura (la più grande) deve avere dimensioni dichiarate, essere servita in AVIF/WebP e **non**
  essere caricata in modo ritardato (`loading="lazy"` solo sotto la piega);
- i due caratteri di A (Cormorant Garamond, Figtree) con `font-display` adeguato e fallback di metrica simile,
  per evitare salti di impaginazione;
- il peso totale della prima schermata resta basso: le altre foto si caricano scorrendo.

I dati reali di campo arrivano in Search Console (rapporto «Segnali web essenziali») solo dopo alcune settimane
di traffico sufficiente.

---

## 5. Dati strutturati (schema.org)

**Realistica aspettativa:** per le strutture ricettive i dati strutturati aiutano i motori a capire *che cosa è*
la pagina (nome, indirizzo, contatti, servizi), ma **non garantiscono alcun risultato arricchito**. Le funzioni
di Google dedicate agli alloggi (per esempio prezzi su Google Hotels, affitti per vacanze) richiedono
integrazioni e requisiti propri, e le indicazioni sul formato dei dati di prezzo sono cambiate di recente: non
si inseriscono prezzi o disponibilità nei dati strutturati (comunque non sono pubblicati sul sito).
Priorità quindi **bassa**: dopo i dati reali e dopo il resto di questo documento.

Regole:

1. Solo dati **già visibili** nella pagina e confermati dal proprietario. Mai valutazioni o recensioni inventate o
   copiate dai portali.
2. Generato da `src/config/site.ts` (una sola fonte), non scritto a mano nei componenti.
3. Formato JSON-LD in un blocco `<script type="application/ld+json">`. Essendo un blocco di dati e non codice
   eseguibile, la Content Security Policy non lo blocca; verificarlo comunque con `npm run verify`.
4. Provarlo con il *Rich Results Test* e con il validatore schema.org prima del rilascio.

Modello (tipo da adattare alla categoria confermata, vedi §2; campi vuoti si **omettono**):

```json
{
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "name": "La Terrazza",
  "url": "https://www.dominio.it/",
  "image": "https://www.dominio.it/<immagine-anteprima>.jpg",
  "telephone": "+39…",
  "email": "…",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Vicolo Nicolò Arnaldi, 4",
    "postalCode": "00019",
    "addressLocality": "Tivoli",
    "addressRegion": "RM",
    "addressCountry": "IT"
  },
  "checkinTime": "15:00",
  "checkoutTime": "11:00",
  "availableLanguage": ["it", "en", "es"],
  "petsAllowed": true,
  "sameAs": ["<link scheda Booking>", "<link scheda Airbnb>", "<profilo social>"]
}
```

(Indirizzo, `petsAllowed`, orari e `sameAs` vanno inseriti solo dopo conferma; gli orari qui sono quelli trovati
negli annunci e ancora «da confermare».)

---

## 6. SEO locale: la parte che pesa di più per una piccola struttura

| Azione | Dettaglio | Chi |
| --- | --- | --- |
| **Google Business Profile** | **solo se la struttura è ammessa** (§2); prima cercare se la scheda esiste già, poi rivendicarla o crearla; categoria coerente con la licenza; indirizzo, telefono, sito web, orari di check-in, servizi, foto reali (le stesse del sito), descrizione senza esagerazioni; collegamento «Prenota/Sito» verso la home | P + R |
| **Coerenza NAP** | nome, indirizzo, telefono **identici** (carattere per carattere) su sito, Google, Booking, Airbnb, social, directory | P + R |
| Collegamenti al sito | profili social, scheda Google, firma email, materiali propri. **Non negli annunci Booking/Airbnb** (D-008): Airbnb vieta i link che portano fuori dalla piattaforma, pena la sospensione dell'annuncio; per Booking verificare le regole prima di inserire indirizzi o contatti. Il collegamento tra portali e sito è il **nome**: chi vede l'annuncio cerca «La Terrazza Tivoli» | P |
| Altri elenchi | Bing Places, Apple Business Connect, TripAdvisor (se si decide di esserci), directory del turismo locale | R |
| Recensioni | chiedere recensioni a chi ha soggiornato, sul canale più adatto; rispondere a tutte con tono sobrio. **Mai** acquistarle né scriverle. Non riprodurle sul sito senza autorizzazione. Agli ospiti Airbnb non chiedere recensioni su altri siti: le regole di Airbnb lo vietano | P |
| Mappa | il sito rimanda a Google Maps con un semplice collegamento (nessuna mappa incorporata, per scelta di privacy); verificare che il link apra la scheda giusta (`address.mapsQuery`) | R |

Il sito deve rendere ovvio il percorso «ho visto la scheda su Google → voglio chiedere disponibilità».

### Dare un motivo per scriverci direttamente

Chi arriva da un portale ha già «prenota con un clic». Il sito dice «rispondiamo noi, senza intermediari», ma oggi
non offre un vantaggio concreto. Da fine 2024, con il Digital Markets Act, Booking.com non può più imporre la parità
di prezzo alle strutture dello Spazio economico europeo (scheda della Commissione europea, §11): il proprietario può
offrire condizioni migliori sul canale diretto.

- Non serve pubblicare prezzi: basta **una frase** con un vantaggio vero, scelto dal proprietario (prezzo migliore,
  cancellazione più flessibile, check-out più tardi se la camera è libera…).
- Se il proprietario riesce a mantenerlo, indicare i tempi di risposta («di solito rispondiamo entro … ore»).
- Finché non c'è una risposta (`DATI-MANCANTI.md` §F), sul sito non compare nulla in merito.

### Dopo la richiesta

Il sito produce richieste: se il passo successivo si inceppa, ci rimette il sito. Da concordare col proprietario
prima del lancio (`DATI-MANCANTI.md` §F):

- come si conferma una prenotazione diretta (caparra, condizioni di cancellazione);
- come si bloccano subito le stesse date su Booking e Airbnb, per non vendere due volte la camera;
- **WhatsApp Business** (gratuito): messaggio di benvenuto, risposte rapide in italiano e inglese, etichetta
  «dal sito» per contare le richieste (§8).

---

## 7. Contenuti e struttura: espansione (D-006)

La proposta A è **una pagina sola**: va bene per chi arriva da telefono con l'intenzione già chiara, ma offre un solo
bersaglio per i motori. Dopo il lancio, in ordine di rendimento atteso:

| Priorità | Pagina | Intenzione | Note |
| --- | --- | --- | --- |
| 1 | **Come arrivare** (`/come-arrivare/`) | «tivoli da roma», «parcheggio tivoli» | testi già presenti, da rileggere; quando il proprietario risponde alle domande della sezione D di `DATI-MANCANTI.md` diventa la pagina più utile del sito |
| 2 | **Una pagina per camera** (`/camere/<nome>/`) | «camera tripla tivoli», nome camera | foto, capienza, letti, vista; l'infrastruttura esiste già nella proposta B (schede camera) |
| 3 | **Dormire vicino a Villa d'Este** / guida a Tivoli | «dove dormire a tivoli», «cosa vedere a tivoli» | contenuto originale e verificato; distanze «circa»; niente testi copiati |
| 4 | Versioni inglesi di tutte | ricerche in inglese | stesse chiavi i18n |

Due argomenti che distinguono la struttura (solo con dati confermati), da usare prima nei testi esistenti e poi,
se serve, in pagine nuove:

- **Restare a dormire**: quasi tutti visitano Tivoli in giornata da Roma; fermarsi permette di vedere Villa d'Este e
  Villa Adriana in due giorni, senza fretta.
- **Famiglie e gruppi**: una tripla e una quadrupla vicino al centro storico sono rare; «camera per 4 a Tivoli» è
  un'intenzione di ricerca precisa.

Per scegliere le parole, leggere le recensioni sui portali (senza copiarle): dicono chi viene, perché e con quali
termini.

Prima di ogni pagina nuova: la domanda «risponde a qualcosa che le persone cercano davvero, con dati che possiamo
garantire?». Se no, non si scrive. Il costo è di sviluppo (rotte, i18n, `verify`) e di manutenzione dei dati.

---

## 8. Misurazione senza tracciare i visitatori (D-004)

Il sito non usa analytics. Si misura con:

| Strumento | Cosa dice | Quando |
| --- | --- | --- |
| **Google Search Console** (verifica del *dominio* con record DNS TXT) | impressioni, clic, posizione media, query, pagine, copertura, segnali web essenziali | dal giorno 1 |
| **Bing Webmaster Tools** | idem per Bing (si può importare da Search Console) | giorno 1 |
| **Google Business Profile → Statistiche** | chiamate, richieste di indicazioni, clic sul sito | mensile |
| **Statistiche dei portali** | traffico dalle schede Booking/Airbnb | mensile |
| **Origine dichiarata nel messaggio** | il testo precompilato di WhatsApp e del modulo contiene un'indicazione tipo «Richiesta dal sito web»; il proprietario conta quante richieste arrivano così e chiede «come ci ha trovati?». Con WhatsApp Business basta un'etichetta «dal sito» sulle chat | continuo, a costo zero e senza tracciamento |
| Statistiche del DNS/CDN di Cloudflare | visite aggregate lato rete, senza script nelle pagine | se il DNS passa a Cloudflare; da verificare cosa offre il piano |

Un analytics sul sito (anche senza cookie) è possibile ma è una **decisione separata**: richiede di rivedere CSP,
informativa privacy e D-004.

### Indicatori da guardare ogni mese (con numeri di partenza il primo mese)

1. Impressioni e clic in Search Console, per le sole query contenenti il nome della struttura e per le altre
2. Pagine indicizzate (copertura) e errori
3. Segnali web essenziali (dati di campo)
4. Chiamate e richieste di indicazioni dalla scheda Google
5. Richieste ricevute con indicazione «dal sito»
6. Numero e valutazione media delle recensioni (sui portali, non sul sito)

---

## 9. Aspetti legali che toccano il sito (da far verificare a un professionista)

- **CIN**: negli annunci online delle strutture ricettive va indicato; il sito lo mostra nel piè di pagina. Confermarlo
  col proprietario (fase 1.4) e verificare le regole vigenti.
- **Dati del titolare** (denominazione, sede, partita IVA) sul sito: confermare quali sono obbligatori nel caso
  specifico con il commercialista.
- **Informativa privacy**: il sito non usa cookie né tracciamenti, ma il modulo di richiesta e i contatti vanno
  descritti correttamente, comprese eventuali telecamere citate dai portali (`DATI-MANCANTI.md` §C).
- **Foto**: conferma scritta del diritto di riutilizzo (fase 1.7).
- Nulla di quanto qui scritto è consulenza legale.

---

## 10. Controllo prima del lancio (sintesi)

- [ ] Title e description unici e curati, in italiano e in inglese
- [ ] `canonical`, `hreflang`, sitemap corretti sul dominio definitivo
- [ ] Nessun `noindex` residuo; `robots.txt` corretto
- [ ] Immagine di anteprima e icone complete
- [ ] JSON-LD valido (se inserito)
- [ ] Lighthouse mobile: Prestazioni ≥ 90, Accessibilità ≥ 95, SEO = 100
- [ ] Google Business Profile pronto; NAP coerente ovunque
- [ ] Search Console e Bing pronti; DNS TXT di verifica inserito
- [ ] Tipo di struttura confermato; scheda Google ammessa e rivendicata/creata, oppure piano B (§2)
- [ ] `*.pages.dev` risponde con `X-Robots-Tag: noindex`, il dominio no
- [ ] Nessun link al sito negli annunci Booking/Airbnb (D-008)

La lista completa del giorno del lancio è in `06-CHECKLIST-GO-LIVE.md`.

---

## 11. Fonti esterne citate (lette il 14/12/2026)

- Google, regole di idoneità di Business Profile: <https://support.google.com/business/answer/13763036>
- Google, affitti per vacanze: <https://support.google.com/hotelprices/answer/12564561>
- Airbnb, regole sulle comunicazioni e i pagamenti fuori piattaforma: <https://www.airbnb.com/help/article/2799>
- Commissione europea, DMA e Booking.com (libertà di prezzo sui canali diretti):
  <https://digital-markets-act.ec.europa.eu/factsheet-how-dma-ensures-businesses-using-bookingcom-are-free-set-their-prices-and-bookingcom-2026-09-28_en>
- Regione Lazio, codice identificativo regionale:
  <https://regione.lazio.it/cittadini/turismo/strutture-ricettive/strutture-ricettive-extralberghiere/codice-identificativo-regionale>
- Cloudflare Pages, intestazioni (`_headers`, regola per `*.pages.dev`):
  <https://developers.cloudflare.com/pages/configuration/headers/>

Le regole di Google, Airbnb e Booking cambiano: rileggerle prima di agire.
