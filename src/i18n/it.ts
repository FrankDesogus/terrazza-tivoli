/**
 * TESTI IN ITALIANO
 * ------------------------------------------------------------------
 * Testi dell'interfaccia e delle sezioni. Le informazioni sulla struttura
 * (servizi, distanze, orari) derivano dagli annunci pubblici: vedi
 * docs/IMMAGINI-E-FONTI.md e docs/DATI-MANCANTI.md prima di modificarle.
 *
 * `a` contiene i testi propri della demo A, `b` quelli della demo B; i testi
 * propri delle demo C–H stanno accanto ai loro componenti
 * (src/components/<lettera>/copy.ts), sempre in italiano e in inglese.
 * Il file en.ts deve avere esattamente le stesse chiavi.
 */
export const it = {
  meta: {
    title: 'La Terrazza · Camere a Tivoli vicino a Villa d’Este',
    description:
      'Quattro camere con bagno privato e spazio esterno a Tivoli, vicino al centro storico e a Villa d’Este. Wi-Fi, aria condizionata, Smart TV e sala comune.',
    roomDescription: (room: string, kind: string) =>
      `${room} a La Terrazza, Tivoli: ${kind.toLowerCase()}, con bagno privato e spazio esterno.`,
    privacyTitle: 'Informativa privacy (bozza) · La Terrazza',
    notFoundTitle: 'Pagina non trovata · La Terrazza',
  },

  a11y: {
    skip: 'Vai al contenuto',
    mainNav: 'Navigazione principale',
    footerNav: 'Collegamenti utili',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    menu: 'Menu',
    close: 'Chiudi',
    language: 'Lingua',
    switchTo: (name: string) => `Passa alla versione in ${name}`,
    newTab: 'si apre in una nuova scheda',
    home: 'pagina iniziale',
  },

  demo: {
    ribbon: 'Demo non pubblica',
    ribbonDetail: 'contatti e disponibilità sono dimostrativi',
    compare: 'Confronta le proposte',
    badge: 'Demo',
    toConfirm: 'da confermare',
    toComplete: 'da completare',
  },

  nav: {
    house: 'La casa',
    rooms: 'Camere',
    services: 'Servizi',
    gallery: 'Galleria',
    tivoli: 'Tivoli',
    directions: 'Come arrivare',
    location: 'Posizione',
    availability: 'Disponibilità',
    contact: 'Contatti',
  },

  /** Ancore delle sezioni (compaiono nell'indirizzo dopo il #). */
  anchors: {
    top: 'inizio',
    house: 'la-casa',
    rooms: 'camere',
    services: 'servizi',
    gallery: 'galleria',
    tivoli: 'tivoli',
    directions: 'come-arrivare',
    availability: 'disponibilita',
    contact: 'contatti',
  },

  /** Parti degli indirizzi delle pagine. */
  paths: {
    rooms: 'camere',
    privacy: 'privacy',
  },

  rooms: {
    guests: 'Ospiti',
    guestsUpTo: (n: number) => (n === 1 ? '1 ospite' : `fino a ${n} ospiti`),
    size: 'Superficie',
    sqm: (n: number) => `${n} m²`,
    beds: 'Letti',
    view: 'Vista',
    viewGarden: 'Giardino',
    viewPanorama: 'Panoramica',
    viewGardenFull: 'Vista giardino',
    viewPanoramaFull: 'Vista panoramica',
    bathroom: 'Bagno',
    bathroomValue: 'Privato, con doccia',
    outdoor: 'Spazio esterno',
    outdoorValue: 'Privato',
    seePhotos: 'Guarda le foto',
    seePhotosOf: (room: string) => `Guarda le foto: ${room}`,
    seeAvailability: 'Vedi la disponibilità',
    seeAvailabilityOf: (room: string) => `Vedi la disponibilità: ${room}`,
    details: 'Scheda camera',
    detailsOf: (room: string) => `Scheda camera: ${room}`,
    photoCount: (n: number) => `${n} foto`,
    all: 'Tutte le camere',
    others: 'Le altre camere',
    listingOn: (portal: string) => `Vedi l’annuncio su ${portal}`,
    sourceNote:
      'Superfici e capienze sono quelle indicate negli annunci della struttura.',
    request: 'Chiedi disponibilità',
    requestOf: (room: string) => `Chiedi disponibilità: ${room}`,
    compare: 'Camere a confronto',
    inAll: 'In tutte le camere',
    inAllText: 'Bagno privato con doccia e spazio esterno privato.',
    bathOutdoor: 'Bagno e spazio esterno',
    bathOutdoorValue: 'Privati',
    goTo: (room: string) => `Vai a: ${room}`,
  },

  dock: {
    label: 'Contatti rapidi',
    request: 'Chiedi disponibilità',
  },

  services: {
    inRoom: 'In ogni camera',
    shared: 'Negli spazi comuni',
    goodToKnow: 'Buono a sapersi',
  },

  gallery: {
    hint: 'Tocca una foto per ingrandirla.',
    open: (alt: string) => `Ingrandisci: ${alt}`,
    filterAll: 'Tutte',
    filterRooms: 'Camere',
    filterShared: 'Spazi comuni',
    filterOutdoors: 'Esterni',
    filterDetails: 'Dettagli',
    filterLabel: 'Filtra le fotografie',
    showAll: (n: number) => `Mostra tutte le ${n} foto`,
    showLess: 'Mostra meno foto',
    count: (n: number) => `${n} fotografie`,
    shownStatus: '{n} fotografie mostrate',
    lightbox: {
      label: 'Galleria fotografica',
      close: 'Chiudi la galleria',
      prev: 'Foto precedente',
      next: 'Foto successiva',
      counter: '{current} di {total}',
    },
  },

  tivoli: {
    distancesNote: 'Distanze indicative, come dichiarate dalla struttura negli annunci.',
    about: 'circa',
  },

  directions: {
    car: 'In auto',
    train: 'In treno',
    bus: 'In autobus',
    plane: 'In aereo',
    carText:
      'Da Roma si prende l’autostrada A24 in direzione L’Aquila e si esce a Tivoli. In zona c’è un parcheggio pubblico a pagamento.',
    trainText:
      'Treni regionali da Roma Tiburtina fino alla stazione di Tivoli, a circa 1 km dalla struttura.',
    busText:
      'Gli autobus Cotral collegano Tivoli con Roma (capolinea Ponte Mammolo, metro B). La fermata è a circa 100 metri.',
    planeText: 'L’aeroporto più vicino è Roma Ciampino, a circa 35 km.',
    addressLabel: 'Indirizzo',
    addressPending: 'Indirizzo completo in fase di conferma',
    addressPendingNote:
      'In questa demo via e numero civico non sono mostrati e il collegamento alle mappe non è attivo: compariranno quando l’indirizzo sarà confermato.',
    openMaps: 'Apri in Mappe',
    mapsNote: 'Si apre Google Maps in una nuova scheda: nessuna mappa è incorporata nel sito.',
  },

  availability: {
    demoNotice: 'Disponibilità dimostrativa — contattaci per conferma',
    demoDetail:
      'Le date qui sotto sono dati di esempio creati per la demo: non provengono da Airbnb, Booking o altri portali.',
    liveNotice: 'La disponibilità è indicativa — contattaci per conferma',
    liveDetail:
      'Il calendario si aggiorna periodicamente e può non riflettere le ultime prenotazioni.',
    roomPicker: 'Scegli la camera',
    prev: 'Mese precedente',
    next: 'Mese successivo',
    legend: 'Legenda',
    free: 'Disponibile',
    busy: 'Occupato',
    unknown: 'Non verificata',
    past: 'Data passata',
    today: 'oggi',
    updatedLabel: 'Ultimo aggiornamento riuscito',
    updatedDemo: 'non previsto: i dati sono dimostrativi',
    updatedNever: 'nessuno',
    loading: 'Carico il calendario…',
    noScript:
      'Il calendario richiede JavaScript. Per conoscere la disponibilità contattaci direttamente.',
    stateUnconfigured:
      'Il calendario di questa camera non è ancora collegato: tutte le date risultano non verificate.',
    stateError:
      'In questo momento non riusciamo a leggere il calendario di questa camera: le date non sono verificate. Contattaci per conferma.',
    stateStale:
      'I dati di questa camera non sono aggiornati di recente: le date libere vanno considerate non verificate.',
    monthSummary: '{month}: {free} giorni disponibili, {busy} occupati, {unknown} non verificati.',
    calendarOf: (room: string) => `Calendario della disponibilità: ${room}`,
    askRoom: 'Chiedi disponibilità',
    askRoomOf: (room: string) => `Chiedi disponibilità: ${room}`,
    consultOnly: 'Il calendario è di sola consultazione: le date si indicano nella richiesta.',
    nightsNote: 'Ogni casella indica la notte che inizia in quel giorno.',
  },

  contact: {
    call: 'Chiama',
    whatsapp: 'Scrivi su WhatsApp',
    whatsappShort: 'WhatsApp',
    email: 'Scrivi un’email',
    callNumber: (n: string) => `Chiama il ${n}`,
    demoState: 'non attivo in questa demo',
    demoNote:
      'Telefono e WhatsApp sono in fase di conferma: in questa demo i pulsanti non sono collegati a nessun numero.',
    noBooking:
      'Il sito non accetta pagamenti e non conferma prenotazioni in automatico: la disponibilità viene sempre confermata da noi.',
    languages: 'Parliamo italiano, inglese e spagnolo.',
    portalsTitle: 'Preferisci un portale?',
    portalsText: 'Trovi La Terrazza anche su:',
    portalProperty: 'tutta la struttura',
    reviewsNote: 'Sugli annunci trovi anche le recensioni degli ospiti.',
  },

  request: {
    title: 'Prepara la richiesta',
    intro: 'Indica camera, date e ospiti: componiamo il messaggio, tu lo invii.',
    room: 'Camera',
    anyRoom: 'Nessuna preferenza',
    arrival: 'Arrivo',
    departure: 'Partenza',
    guests: 'Ospiti',
    datesOptional: 'Le date sono facoltative: puoi lasciarle vuote per una richiesta generica.',
    preview: 'Il tuo messaggio',
    previewBlocked: 'Completa o correggi i dati qui sopra: il messaggio comparirà qui.',
    send: 'Invia su WhatsApp',
    copy: 'Copia il messaggio',
    copied: 'Messaggio copiato',
    copyFailed: 'Copia non riuscita: seleziona il testo e copialo a mano.',
    blocked: 'Prima completa o correggi i dati della richiesta.',
    free: 'Preferisci non compilare nulla? Puoi anche chiamarci o scriverci su WhatsApp liberamente.',
    noScript: 'Per comporre il messaggio serve JavaScript. Puoi comunque chiamarci o scriverci direttamente.',
    privacy:
      'Il messaggio viene composto sul tuo dispositivo: questo sito non riceve e non conserva ciò che scrivi.',
    hintArrival: 'Indica anche la data di arrivo, oppure lascia vuote entrambe le date.',
    hintDeparture: 'Indica anche la data di partenza, oppure lascia vuote entrambe le date.',
    errorOrder: 'La partenza deve essere successiva all’arrivo.',
    errorPast: 'La data di arrivo è già passata.',
    errorDate: 'Controlla le date: una non è valida.',
    errorGuests: 'Indica il numero di ospiti con una cifra, da 1 in su.',
    noteCapacity: 'La {room} ospita fino a {max} persone.',
    noteSuitable: 'Per {n} ospiti sono adatte: {rooms}.',
    noteSeveral: 'Per {n} ospiti servono più camere: ognuna ospita al massimo {max} persone.',
    listJoin: ', ',
    msgIntro: 'Buongiorno, vorrei chiedere la disponibilità',
    msgRoom: 'per la {room}',
    msgAnyRoom: 'per una camera',
    msgDates: 'dal {from} al {to} ({nights})',
    msgNight: '1 notte',
    msgNights: '{n} notti',
    msgGuest: 'per 1 ospite',
    msgGuests: 'per {n} ospiti',
    msgEnd: 'Grazie!',
  },

  footer: {
    owner: 'Titolare',
    taxId: 'C.F. / P. IVA',
    cin: 'CIN',
    regionalCode: 'Codice regionale',
    privacy: 'Informativa privacy',
    listings: 'Annunci',
    noTracking: 'Questo sito non usa cookie di profilazione né strumenti di tracciamento.',
    rights: 'Tutti i diritti riservati.',
    backToTop: 'Torna su',
  },

  privacy: {
    title: 'Informativa privacy',
    draftBadge: 'Bozza',
    draftNotice:
      'Questo testo è una bozza di lavoro: non è un documento legale definitivo. Va completato nei punti indicati e verificato in base ai trattamenti effettivamente svolti prima della pubblicazione.',
    back: 'Torna al sito',
    placeholderLabel: 'Da completare',
  },

  notFound: {
    title: 'Pagina non trovata',
    text: 'L’indirizzo non esiste o è stato spostato.',
    back: 'Torna alla pagina iniziale',
  },

  // ───────────────────────── DEMO A ─────────────────────────
  a: {
    hero: {
      overline: 'La Terrazza · Tivoli (Roma)',
      title: 'Il tuo soggiorno a Tivoli,',
      titleAccent: 'tra giardino e panorama.',
      lead: 'Quattro camere con bagno privato e spazio all’aperto, vicino al centro storico.',
      ctaPrimary: 'Chiedi disponibilità',
      ctaSecondary: 'Scopri le camere',
      caption: 'D’autunno, dal terrazzo.',
    },
    house: {
      overline: 'La casa',
      title: 'Una casa luminosa, a due passi dal centro.',
      p1: 'La Terrazza è una struttura moderna con quattro camere ampie e luminose: due guardano verso Roma, due si affacciano sul giardino interno. Ognuna ha il bagno privato e uno spazio esterno tutto suo.',
      p2: 'Siamo in una zona residenziale tranquilla, a circa 300 metri dal centro storico e da Villa d’Este. Si lascia la valigia in camera e si esce a piedi.',
      facts: ['Quattro camere', 'Bagno privato', 'Spazio esterno privato', 'Wi-Fi gratuito'],
      gardenTitle: 'Il giardino e la sala comune',
      gardenText:
        'Fuori c’è un grande giardino, con vialetti in pietra e angoli dove fermarsi senza fretta. Dentro, una sala comune con frigorifero, macchina per il caffè, bollitore e forno a microonde: per un caffè appena svegli o un tè la sera.',
      captionGarden: 'Il giardino, in una giornata di sole.',
      captionLounge: 'L’angolo caffè della sala comune.',
      captionView: 'L’ora blu, verso la pianura.',
    },
    rooms: {
      overline: 'Le camere',
      title: 'Quattro camere, quattro caratteri.',
      intro:
        'Tutte hanno bagno privato con doccia e uno spazio esterno privato. Cambiano i colori, la vista, i letti e lo spazio.',
      number: (n: number) => `N° ${n}`,
    },
    services: {
      overline: 'Servizi',
      title: 'Quello che trovi, senza sorprese.',
    },
    gallery: {
      overline: 'Galleria',
      title: 'Luce, colori, dettagli.',
    },
    tivoli: {
      overline: 'Tivoli',
      title: 'Ville, acqua e pietra, a pochi passi.',
      text: 'Tivoli si visita a piedi. Da qui il centro storico e Villa d’Este sono a pochi minuti; poco più in là, il parco di Villa Gregoriana. Villa Adriana è in pianura, a pochi chilometri.',
    },
    directions: {
      overline: 'Come arrivare',
      title: 'A una trentina di chilometri da Roma.',
    },
    availability: {
      overline: 'Disponibilità',
      title: 'Controlla le date, poi scrivici.',
      text: 'Il calendario mostra la situazione camera per camera. La conferma arriva sempre da noi, per telefono o su WhatsApp.',
    },
    contact: {
      overline: 'Contatti',
      title: 'Scrivici o chiamaci: rispondiamo noi.',
      text: 'Ci dici le date, ti confermiamo la disponibilità e ci mettiamo d’accordo direttamente.',
    },
  },

  // ───────────────────────── DEMO B ─────────────────────────
  b: {
    hero: {
      overline: 'La Terrazza · Tivoli (Roma)',
      title: 'Quattro camere a Tivoli, tra giardino e panorama.',
      lead: 'Ognuna con bagno privato e spazio all’aperto, vicino al centro storico e a Villa d’Este.',
      ctaRooms: 'Scopri le camere',
      ctaRequest: 'Chiedi disponibilità',
      captionGarden: 'Il giardino',
      captionView: 'Il panorama',
    },
    facts: [
      { value: '4', label: 'camere con bagno privato' },
      { value: '15–35 m²', label: 'di superficie' },
      { value: '15:00–20:00', label: 'orario di check-in' },
      { value: '300 m', label: 'circa, dal centro storico' },
    ],
    rooms: {
      title: 'Le camere',
      text: 'Due sul giardino, due con vista panoramica. Tutte con bagno privato e spazio esterno.',
    },
    services: {
      title: 'L’essenziale',
      text: 'Quello che è compreso in ogni soggiorno.',
    },
    gallery: {
      title: 'Fotografie',
    },
    location: {
      title: 'Posizione',
      text: 'Zona residenziale tranquilla, vicino al centro storico. Tivoli è a una trentina di chilometri da Roma.',
      nearby: 'Nei dintorni',
      gettingHere: 'Come arrivare',
    },
    availability: {
      title: 'Disponibilità per camera',
      text: 'Guarda le date, poi chiedi conferma: rispondiamo noi.',
    },
    contact: {
      title: 'Parliamone direttamente.',
      text: 'Chiama o scrivi su WhatsApp: ti rispondiamo noi, senza intermediari.',
    },
    room: {
      back: 'Tutte le camere',
      about: 'La camera',
      specs: 'Scheda',
      included: 'In camera',
      availabilityTitle: 'Disponibilità di questa camera',
      request: 'Chiedi disponibilità per questa camera',
      contactTitle: 'Ti interessa questa camera?',
      contactText: 'Scrivici le date: ti confermiamo la disponibilità.',
      photos: 'Fotografie',
    },
  },

  // ───────────────────────── PAGINA DI CONFRONTO ─────────────────────────
  chooser: {
    title: 'La Terrazza · Proposte a confronto',
    overline: 'Sito vetrina · demo non pubblica',
    heading: 'Otto proposte per La Terrazza',
    intro:
      'Stessi contenuti verificati, otto modi diversi di raccontarli. Aprile, meglio se anche dal telefono, e prendi nota di ciò che ti piace di ciascuna: si possono combinare.',
    open: 'Apri la demo',
    openEnglish: 'Versione inglese',
    items: {
      a: {
        name: 'Demo A',
        title: 'Terrazza mediterranea',
        text: 'Calda e narrativa: una sola pagina da scorrere, fotografie grandi, camere presentate come capitoli.',
        points: ['Avorio, sabbia, terracotta e oliva', 'Titoli con grazie, impianto editoriale', 'Galleria a mosaico'],
      },
      b: {
        name: 'Demo B',
        title: 'Boutique contemporanea',
        text: 'Essenziale e diretta: camere e contatti subito in vista, una scheda dedicata per ogni camera.',
        points: ['Toni chiari con accenti scuri', 'Carattere lineare, griglia ordinata', 'Contatti sempre a portata di mano'],
      },
      c: {
        name: 'Demo C',
        title: 'Belvedere al tramonto',
        text: 'Scura e fotografica: il panorama all’ora blu a tutto schermo, le camere subito dopo e le fotografie da scorrere come una pellicola.',
        points: ['Fondo notte con accenti ambra', 'Barra delle sezioni sempre in vista', 'Fotografie a pellicola, con i pulsanti per scorrere'],
      },
      d: {
        name: 'Demo D',
        title: 'I colori del logo',
        text: 'Nasce dal logo che esiste già: verde-acqua, giallo sole e cornici ad arco. Riquadri chiari e, sul telefono, una sola barra in basso come in un’app.',
        points: ['Logo e colori della struttura in primo piano', 'Dettagli di ogni camera in una scheda che sale dal basso', 'Servizi a fisarmonica'],
      },
      e: {
        name: 'Demo E',
        title: 'Quattro colori',
        text: 'Tipografica e decisa, come un manifesto: quattro fasce di colore, una per camera, e una tabella che confronta ospiti, letti, vista e metri quadrati prima di ogni racconto.',
        points: ['Il colore della parete di ogni camera, sempre con il nome accanto', 'Tabella di confronto subito dopo l’apertura', 'Indice sempre in alto per passare da una camera all’altra'],
      },
      f: {
        name: 'Demo F',
        title: 'Cartoline da Tivoli',
        text: 'Calda e personale: le camere come cartoline da confrontare a colpo d’occhio, le foto incorniciate come stampe, timbri e righe da posta aerea usati con misura.',
        points: ['Carta crema, rosso postale e blu posta aerea', 'Ogni camera è una cartolina a tre vedute, con gli stessi dati sulle stesse righe', 'La richiesta è una busta di posta aerea'],
      },
      g: {
        name: 'Demo G',
        title: 'Una giornata a La Terrazza',
        text: 'Narrativa: la pagina segue una giornata, dall’arrivo in camera al tramonto, alla notte, al mattino in giardino. La luce cambia con le ore, ma chi ha fretta salta dove vuole.',
        points: ['Dall’arrivo alla partenza, con i colori delle ore', 'La linea della giornata fa da indice, sempre a portata', 'Solo orari veri: check-in e check-out'],
      },
      h: {
        name: 'Demo H',
        title: 'Biglietto da visita',
        text: 'La più immediata dal telefono: una colonna pensata per il pollice, con foto, camere e l’essenziale subito in vista e gli approfondimenti da aprire al tocco. Adatta a un link condiviso o a un codice QR.',
        points: ['Camere e informazioni decisive subito', 'Approfondimenti in voci che si aprono', 'La più leggera da caricare'],
      },
    },
    tryTitle: 'Come provarle',
    tryText:
      'Fai in ognuna lo stesso percorso, dal telefono: cerca una camera per tre persone, guarda come si arriva e prepara una richiesta. Poi confronta: quale te lo ha fatto fare con meno fatica, e quale ti ha fatto venire più voglia di partire?',
    notesTitle: 'Cosa c’è di vero e cosa è dimostrativo',
    notes: [
      'Testi, servizi, orari e fotografie arrivano dagli annunci pubblici della struttura.',
      'Telefono, WhatsApp, email e indirizzo completo attendono conferma: i pulsanti non sono attivi.',
      'Il calendario mostra dati simulati: l’integrazione con i calendari reali è predisposta ma non collegata.',
      'Le pagine non sono indicizzabili dai motori di ricerca.',
    ],
    docs: 'Dettagli tecnici e dati mancanti: vedi README e cartella docs del progetto.',
  },
};
