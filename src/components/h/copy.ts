/**
 * DEMO H — testi propri di questa proposta, in italiano e in inglese.
 * I testi comuni a tutte le proposte (servizi, calendario, contatti…) stanno
 * in src/i18n/it.ts e en.ts. Le due versioni qui sotto devono avere le stesse chiavi.
 *
 * Orari e distanze NON sono scritti qui: la pagina li legge da
 * src/config/site.ts e src/data/tivoli.ts, così restano allineati ai dati.
 */
import type { Lang } from '../../i18n/index.ts';

const it = {
  /** Riga sotto il nome, accanto al logo. */
  brandLine: 'Camere a Tivoli',
  hero: {
    title: 'A Tivoli, tra giardino e panorama.',
    lead: 'Quattro camere con bagno privato e spazio all’aperto, a circa 300 metri dal centro storico.',
    ctaRooms: 'Scopri le camere',
  },
  rooms: {
    title: 'Le camere',
    intro: 'Due si affacciano sul giardino, due hanno la vista panoramica.',
    about: 'Descrizione',
  },
  facts: {
    title: 'In breve',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    checkOutBy: (time: string) => `entro le ${time}`,
    location: 'Posizione',
    locationDetail: 'dal centro storico e da Villa d’Este',
    parking: 'Parcheggio',
    parkingValue: 'in zona',
    parkingDetail: 'Pubblico, a pagamento.',
  },
  more: {
    title: 'Per saperne di più',
    text: 'Apri la voce che ti interessa.',
    services: {
      label: 'In camera e negli spazi comuni',
      hint: 'Wi-Fi, aria condizionata, sala comune, giardino',
    },
    goodToKnow: { hint: 'Orari, animali, bambini, parcheggio' },
    directions: { hint: 'In auto, in treno, in autobus, in aereo' },
    tivoli: {
      label: 'Tivoli e dintorni',
      hint: 'Le ville e il centro storico, con le distanze',
    },
    gallery: {
      label: 'Fotografie',
      hint: (n: number) => `${n} foto tra camere, giardino e panorama`,
    },
    house: { hint: 'Il giardino e la sala comune' },
    availability: {
      hintDemo: 'Calendario dimostrativo, camera per camera',
      hintLive: 'Calendario indicativo, camera per camera',
    },
  },
  house: {
    garden:
      'La Terrazza è una struttura moderna, in una zona residenziale tranquilla. Fuori c’è un grande giardino, con i vialetti in pietra.',
    lounge:
      'Dentro, la sala comune ha frigorifero, macchina per il caffè, bollitore e forno a microonde.',
    caption: 'Il giardino, in una giornata di sole.',
  },
  availability: {
    text: 'Le date, camera per camera. Per la conferma scrivici: rispondiamo noi.',
  },
  contact: {
    title: 'Scrivici o chiamaci',
    text: 'Dicci le date e quanti siete: la disponibilità te la confermiamo noi, direttamente.',
  },
  /** Ancora della voce "Buono a sapersi" (le altre arrivano da t.anchors). */
  anchors: { goodToKnow: 'buono-a-sapersi' },
};

const en: typeof it = {
  brandLine: 'Rooms in Tivoli',
  hero: {
    title: 'In Tivoli, between garden and view.',
    lead: 'Four rooms with private bathroom and outdoor space, about 300 metres from the old town.',
    ctaRooms: 'See the rooms',
  },
  rooms: {
    title: 'The rooms',
    intro: 'Two face the garden, two have the panoramic view.',
    about: 'Description',
  },
  facts: {
    title: 'At a glance',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    checkOutBy: (time: string) => `by ${time}`,
    location: 'Location',
    locationDetail: 'from the old town and Villa d’Este',
    parking: 'Parking',
    parkingValue: 'nearby',
    parkingDetail: 'Public, paid.',
  },
  more: {
    title: 'More details',
    text: 'Open the item you need.',
    services: {
      label: 'In the rooms and shared areas',
      hint: 'Wi-Fi, air conditioning, shared lounge, garden',
    },
    goodToKnow: { hint: 'Times, pets, children, parking' },
    directions: { hint: 'By car, train, bus or plane' },
    tivoli: {
      label: 'Tivoli and around',
      hint: 'The villas and the old town, with distances',
    },
    gallery: {
      label: 'Photographs',
      hint: (n: number) => `${n} photos of the rooms, garden and view`,
    },
    house: { hint: 'The garden and the shared lounge' },
    availability: {
      hintDemo: 'Demonstration calendar, room by room',
      hintLive: 'Indicative calendar, room by room',
    },
  },
  house: {
    garden:
      'La Terrazza is a modern property in a quiet residential area. Outside there is a large garden with stone paths.',
    lounge: 'Inside, the shared lounge has a fridge, coffee machine, kettle and microwave.',
    caption: 'The garden on a sunny day.',
  },
  availability: {
    text: 'The dates, room by room. To confirm, write to us: we answer in person.',
  },
  contact: {
    title: 'Write or call us',
    text: 'Tell us your dates and how many you are: we confirm availability ourselves, directly.',
  },
  anchors: { goodToKnow: 'good-to-know' },
};

export const copy: Record<Lang, typeof it> = { it, en };
