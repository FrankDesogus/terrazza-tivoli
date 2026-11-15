/**
 * DEMO D — «I colori del logo»: testi propri di questa proposta, in italiano e in inglese.
 * I testi comuni a tutte le proposte (servizi, calendario, contatti, indicazioni stradali…)
 * stanno in src/i18n/it.ts e en.ts e vengono riusati da lì.
 * Le due versioni qui sotto devono avere le stesse chiavi.
 *
 * Regola: nessun fatto nuovo. Orari, distanze e numeri arrivano dai file dei dati
 * (src/config, src/data) e qui vengono solo accompagnati da poche parole.
 */
import type { Lang } from '../../i18n/index.ts';

const it = {
  brand: {
    /** Descrizione del logo, dove compare come marchio (apertura della pagina). */
    logoAlt:
      'Logo de La Terrazza, alloggio turistico: una finestra ad arco con il sole, una torre, un ulivo e due colline azzurre e verde-acqua',
  },
  hero: {
    overline: 'Quattro camere a Tivoli (Roma)',
    title: 'Apri la finestra: sei a Tivoli.',
    lead: 'Ognuna con bagno privato e spazio all’aperto, tra giardino e panorama. Il centro storico è a circa 300 metri.',
    ctaRooms: 'Scopri le camere',
  },
  facts: {
    rooms: 'Camere',
    roomsGuests: (min: number, max: number) => `da ${min} a ${max} ospiti`,
    inEvery: 'In ogni camera',
    bathroom: 'Bagno privato',
    outdoor: 'e spazio esterno privato',
    checkIn: 'Check-in',
    checkOut: (time: string) => `check-out entro le ${time}`,
    oldTown: 'Centro storico',
    about: (distance: string) => `a circa ${distance}`,
    sameAs: (place: string) => `come ${place}`,
  },
  rooms: {
    overline: 'Le camere',
    title: 'Scegli la tua camera',
    intro:
      'Tutte hanno bagno privato con doccia e spazio esterno privato. Cambiano i letti, la vista e lo spazio.',
    details: 'Dettagli',
    detailsOf: (room: string) => `Dettagli: ${room}`,
    close: 'Chiudi',
    closeOf: (room: string) => `Chiudi la scheda: ${room}`,
    photos: 'Qualche foto',
    allPhotos: (n: number) => `Guarda tutte le ${n} foto`,
    facts: 'La camera in breve',
  },
  services: {
    overline: 'Servizi',
    title: 'Servizi e cose utili',
    intro: 'Quello che trovi in camera e negli spazi comuni, con orari e regole della casa.',
  },
  gallery: {
    overline: 'Fotografie',
    title: 'Uno sguardo alla casa',
    text: 'Una struttura moderna in una zona residenziale tranquilla. Fuori c’è un grande giardino con vialetti in pietra; dentro, una sala comune con frigorifero, macchina per il caffè, bollitore e forno a microonde.',
  },
  location: {
    overline: 'Posizione',
    title: 'Come arrivare',
    text: 'Siamo in una zona residenziale tranquilla di Tivoli, a una trentina di chilometri da Roma.',
    nearby: 'Nei dintorni',
  },
  availability: {
    overline: 'Disponibilità',
    title: 'Controlla le date',
    text: 'Scegli la camera e scorri i mesi. La disponibilità va sempre confermata con noi.',
  },
  contact: {
    overline: 'Contatti',
    title: 'Ci sentiamo?',
    text: 'Dicci le date e in quanti siete: la disponibilità te la confermiamo noi.',
  },
  dock: {
    /** Nome, per le tecnologie assistive, delle scorciatoie nella barra in basso. */
    sections: 'Sezioni della pagina',
  },
};

const en: typeof it = {
  brand: {
    logoAlt:
      'Logo of La Terrazza, tourist lodging: an arched window with the sun, a tower, an olive tree and two hills in blue and sea-green',
  },
  hero: {
    overline: 'Four rooms in Tivoli (Rome)',
    title: 'Open the window: you’re in Tivoli.',
    lead: 'Each with a private bathroom and outdoor space, between garden and view. The old town is about 300 metres away.',
    ctaRooms: 'See the rooms',
  },
  facts: {
    rooms: 'Rooms',
    roomsGuests: (min: number, max: number) => `for ${min} to ${max} guests`,
    inEvery: 'In every room',
    bathroom: 'Private bathroom',
    outdoor: 'and private outdoor space',
    checkIn: 'Check-in',
    checkOut: (time: string) => `check-out by ${time}`,
    oldTown: 'Old town',
    about: (distance: string) => `about ${distance} away`,
    sameAs: (place: string) => `the same as ${place}`,
  },
  rooms: {
    overline: 'The rooms',
    title: 'Choose your room',
    intro:
      'All have a private bathroom with shower and a private outdoor space. What changes: the beds, the view and the size.',
    details: 'Details',
    detailsOf: (room: string) => `Details: ${room}`,
    close: 'Close',
    closeOf: (room: string) => `Close the details: ${room}`,
    photos: 'A few photos',
    allPhotos: (n: number) => `See all ${n} photos`,
    facts: 'The room at a glance',
  },
  services: {
    overline: 'Amenities',
    title: 'Amenities and useful details',
    intro: 'What you’ll find in the rooms and in the shared areas, with times and house rules.',
  },
  gallery: {
    overline: 'Photographs',
    title: 'A look around',
    text: 'A modern property in a quiet residential area. Outside there is a large garden with stone paths; inside, a shared lounge with a fridge, coffee machine, kettle and microwave.',
  },
  location: {
    overline: 'Location',
    title: 'Getting here',
    text: 'We are in a quiet residential area of Tivoli, some thirty kilometres from Rome.',
    nearby: 'Nearby',
  },
  availability: {
    overline: 'Availability',
    title: 'Check the dates',
    text: 'Choose a room and browse the months. Availability is always confirmed by us.',
  },
  contact: {
    overline: 'Contact',
    title: 'Shall we talk?',
    text: 'Tell us your dates and how many you are: we’ll confirm availability ourselves.',
  },
  dock: {
    sections: 'Page sections',
  },
};

export const copy: Record<Lang, typeof it> = { it, en };
