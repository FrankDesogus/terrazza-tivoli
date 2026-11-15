/**
 * DATI DELLA STRUTTURA — unico punto da aggiornare
 * ------------------------------------------------------------------
 * Tutto ciò che compare nel sito su contatti, indirizzo, dati legali e
 * collegamenti agli annunci arriva da qui.
 *
 * Regola: un dato "non confermato" non viene mai mostrato come definitivo.
 *  - valore `null`            → il sito mostra lo stato "demo / in arrivo"
 *  - `confirmed: false`       → il dato è stato trovato in un annuncio pubblico
 *                               ma il proprietario deve ancora confermarlo
 *
 * In modalità 'live' la build si ferma se mancano i dati obbligatori
 * (vedi src/lib/validate-release.ts).
 */

export const site = {
  name: 'La Terrazza',
  city: 'Tivoli',
  province: 'RM',
  region: 'Lazio',

  // ───────────────────────── CONTATTI ─────────────────────────
  contacts: {
    /**
     * Telefono per le chiamate, formato internazionale senza spazi
     * (es. '+390774000000'). DA CONFERMARE: lasciare null finché il
     * proprietario non comunica il numero. Con null non viene creato
     * nessun link `tel:` e il pulsante "Chiama" resta in stato demo.
     */
    phone: null as string | null,
    /** Come scriverlo a video (es. '+39 0774 000 000'). Se null si usa `phone`. */
    phoneDisplay: null as string | null,
    /**
     * Numero WhatsApp, formato internazionale senza spazi (es. '+393330000000').
     * DA CONFERMARE: con null non viene creato nessun link wa.me.
     */
    whatsapp: null as string | null,
    /** Email pubblica. DA CONFERMARE. Facoltativa. */
    email: null as string | null,
  },

  // ───────────────────────── INDIRIZZO ─────────────────────────
  address: {
    /**
     * Mettere `true` solo dopo la conferma del proprietario.
     * Finché è false il sito NON mostra via e numero civico e NON crea
     * il link alle mappe.
     */
    confirmed: false,
    /** Fonte: annuncio Booking.com della struttura (letto il 13/11/2026). */
    street: 'Vicolo Nicolò Arnaldi, 4',
    postalCode: '00019',
    city: 'Tivoli',
    province: 'RM',
    country: 'Italia',
    /**
     * Facoltativo: testo da cercare nelle mappe al posto dell'indirizzo
     * (es. il nome esatto della scheda Google). Se null si usa l'indirizzo.
     */
    mapsQuery: null as string | null,
  },

  // ───────────────────────── DATI LEGALI ─────────────────────────
  legal: {
    /** Titolare / denominazione che gestisce la struttura. DA COMPLETARE. */
    ownerName: null as string | null,
    /** Codice fiscale o partita IVA del titolare. DA COMPLETARE. */
    taxId: null as string | null,
    /**
     * Codice Identificativo Nazionale (CIN).
     * Fonte: compare identico negli annunci Airbnb ("Dati di registrazione")
     * e Booking ("Numero di licenza"). Il proprietario deve confermarlo.
     */
    cin: 'IT058104C2QKFZSOT8' as string | null,
    cinConfirmed: false,
    /** Codice regionale riportato su Booking accanto al CIN. Facoltativo. */
    regionalCode: '058104-LOC-00025' as string | null,
    regionalCodeConfirmed: false,
    /** Email o recapito per le richieste privacy. DA COMPLETARE. */
    privacyContact: null as string | null,
    /** Data dell'ultima revisione dell'informativa (es. '2026-12-01'). */
    privacyUpdated: null as string | null,
  },

  // ───────────────────────── SOGGIORNO ─────────────────────────
  /** Fonte: Booking (Condizioni) e Airbnb (Regole della casa), coincidenti. */
  stay: {
    checkInFrom: '15:00',
    checkInUntil: '20:00',
    checkOutUntil: '11:00',
  },

  /** Fonte: Booking e profilo host Airbnb. */
  languagesSpoken: ['it', 'en', 'es'] as const,

  // ───────────────────────── ANNUNCI ORIGINALI ─────────────────────────
  /**
   * Collegamenti agli annunci forniti dal proprietario.
   * Per Booking ed Expedia è usato l'indirizzo "pulito" a cui rimandano i
   * link brevi di condivisione; gli annunci Airbnb riguardano ciascuno UNA
   * camera (non l'intera struttura).
   */
  listings: [
    {
      id: 'booking',
      portal: 'Booking.com',
      scope: 'property' as const,
      room: null,
      url: {
        it: 'https://www.booking.com/hotel/it/la-terrazza-tivoli.it.html',
        en: 'https://www.booking.com/hotel/it/la-terrazza-tivoli.en-gb.html',
      },
    },
    {
      id: 'expedia',
      portal: 'Expedia',
      scope: 'property' as const,
      room: null,
      url: {
        it: 'https://www.expedia.it/Tivoli-Hotel-La-Terrazza.h122817684.Informazioni-Hotel',
        en: 'https://www.expedia.it/Tivoli-Hotel-La-Terrazza.h122817684.Informazioni-Hotel',
      },
    },
    {
      id: 'airbnb-bianca',
      portal: 'Airbnb',
      scope: 'room' as const,
      room: 'bianca',
      url: {
        it: 'https://www.airbnb.it/rooms/1331190131692021165',
        en: 'https://www.airbnb.it/rooms/1331190131692021165',
      },
    },
    {
      id: 'airbnb-gialla',
      portal: 'Airbnb',
      scope: 'room' as const,
      room: 'gialla',
      url: {
        it: 'https://www.airbnb.it/rooms/1338494390105397249',
        en: 'https://www.airbnb.it/rooms/1338494390105397249',
      },
    },
  ],
};

export type Site = typeof site;
export type Listing = Site['listings'][number];
