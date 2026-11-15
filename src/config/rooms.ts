/**
 * LE QUATTRO CAMERE
 * ------------------------------------------------------------------
 * Fonti (lette il 13/11/2026):
 *  - nomi "camera bianca" e "camera gialla": titoli dei due annunci Airbnb;
 *  - "Tripla Deluxe" e "Quadrupla Deluxe": nomi delle tipologie su Booking
 *    (il proprietario può indicare qui i nomi che preferisce);
 *  - ospiti, superficie e letti: schede camera di Booking;
 *  - corrispondenza Bianca = "Matrimoniale con Vista Giardino" e
 *    Gialla = "Queen con Vista Giardino": verificata confrontando le stesse
 *    fotografie pubblicate sui due portali (vedi docs/asset-manifest.json);
 *  - "vista panoramica" per le due Deluxe: la descrizione del proprietario
 *    parla di due camere con vista su Roma e due sul giardino; Booking chiama
 *    "Vista Giardino" la Bianca e la Gialla. DA CONFERMARE col proprietario.
 *
 * Nessun prezzo: le tariffe non sono pubblicate sul sito.
 */
import type { L } from '../i18n/index.ts';
import type { PhotoId } from '../data/photos.ts';

export const roomIds = ['bianca', 'gialla', 'tripla-deluxe', 'quadrupla-deluxe'] as const;
export type RoomId = (typeof roomIds)[number];

export interface Room {
  id: RoomId;
  /** Parte finale dell'indirizzo della scheda camera (solo demo B). */
  slug: L;
  name: L;
  /** Tipologia, come negli annunci. */
  kind: L;
  view: 'garden' | 'panorama';
  /** Numero massimo di ospiti (Booking). */
  guests: number;
  /** Superficie in metri quadrati (Booking). */
  sizeSqm: number;
  beds: L;
  /** Una riga, per elenchi e schede compatte. */
  short: L;
  /** Paragrafo descrittivo. */
  description: L;
  /** Foto di copertina verticale e, se esiste, orizzontale. */
  cover: PhotoId;
  coverWide: PhotoId;
  /**
   * Due foto che completano la copertina nelle schede compatte: ciò che
   * distingue la camera (affaccio, divano letto, seconda stanza) e il bagno.
   */
  highlights: [PhotoId, PhotoId];
  /**
   * Tutte le foto della camera, nell'ordine in cui vanno mostrate: le prime
   * cinque la raccontano da sole (letto, seconda vista, zona giorno, bagno,
   * affaccio), poi vengono le altre viste e i dettagli.
   */
  photos: PhotoId[];
}

export const rooms: Room[] = [
  {
    id: 'bianca',
    slug: { it: 'camera-bianca', en: 'white-room' },
    name: { it: 'Camera Bianca', en: 'White Room' },
    kind: { it: 'Matrimoniale con vista giardino', en: 'Double room with garden view' },
    view: 'garden',
    guests: 2,
    sizeSqm: 15,
    beds: { it: '1 letto matrimoniale alla francese', en: '1 small double bed' },
    short: {
      it: 'La più raccolta: toni chiari e una portafinestra sul giardino.',
      en: 'The cosiest: light tones and a French window onto the garden.',
    },
    description: {
      it: 'Pareti bianche, tende color polvere e una portafinestra che si apre sul giardino. È la più raccolta delle quattro, pensata per due: letto alla francese, uno scrittoio azzurro e piccoli paesaggi dipinti alle pareti.',
      en: 'White walls, dusty-blue curtains and a French window that opens onto the garden. The cosiest of the four and made for two: a small double bed, a pale-blue desk and small landscape paintings on the walls.',
    },
    cover: 'bianca/letto-fronte',
    coverWide: 'bianca/letto-finestra',
    highlights: ['bianca/portafinestra-giardino', 'bianca/bagno-lavabo-doccia'],
    photos: [
      'bianca/letto-finestra',
      'bianca/letto-fronte',
      'bianca/scrittoio-tv',
      'bianca/bagno-lavabo-doccia',
      'bianca/portafinestra-giardino',
      'bianca/bagno',
      'bianca/quadri',
      'bianca/comodino',
    ],
  },
  {
    id: 'gialla',
    slug: { it: 'camera-gialla', en: 'yellow-room' },
    name: { it: 'Camera Gialla', en: 'Yellow Room' },
    kind: { it: 'Queen con vista giardino', en: 'Queen room with garden view' },
    view: 'garden',
    guests: 2,
    sizeSqm: 22,
    beds: { it: '1 letto matrimoniale', en: '1 double bed' },
    short: {
      it: 'Una parete giallo sole, dettagli blu e l’affaccio sul giardino.',
      en: 'A sun-yellow wall, blue details and the garden outside.',
    },
    description: {
      it: 'Una parete giallo sole dietro il letto, lampade blu e pavimento in graniglia. Più ampia della Bianca, ha uno scrittoio con poltroncina in velluto e una portafinestra sullo spazio esterno, dal lato del giardino.',
      en: 'A sun-yellow wall behind the bed, blue lamps and a terrazzo floor. Larger than the White Room, it has a desk with a velvet armchair and a French window onto its outdoor space, on the garden side.',
    },
    cover: 'gialla/letto-fronte',
    coverWide: 'gialla/letto-sera-orizzontale',
    highlights: ['gialla/portafinestra-giardino', 'gialla/bagno'],
    photos: [
      'gialla/letto-fronte',
      'gialla/camera-luce',
      'gialla/scrittoio-poltroncina',
      'gialla/bagno',
      'gialla/portafinestra-giardino',
      'gialla/camera-armadio-scrittoio',
      'gialla/letto-sera-orizzontale',
      'gialla/letto-sera',
      'gialla/lampada-dettaglio',
      'gialla/lampada-parete-gialla',
      'gialla/dettaglio-luce',
      'gialla/armadio-orchidea',
    ],
  },
  {
    id: 'tripla-deluxe',
    slug: { it: 'tripla-deluxe', en: 'deluxe-triple' },
    name: { it: 'Tripla Deluxe', en: 'Deluxe Triple' },
    kind: { it: 'Tripla con vista panoramica', en: 'Triple room with panoramic view' },
    view: 'panorama',
    guests: 3,
    sizeSqm: 25,
    beds: { it: '1 letto matrimoniale e 1 divano letto', en: '1 double bed and 1 sofa bed' },
    short: {
      it: 'Spaziosa, con divano letto e vista panoramica.',
      en: 'Spacious, with a sofa bed and a panoramic view.',
    },
    description: {
      it: 'Ampia e luminosa, con una parete color tortora, il pavimento in graniglia, un divano letto e uno scrittoio in legno scuro. È una delle due camere con vista panoramica, e ha il suo spazio esterno privato.',
      en: 'Spacious and bright, with a taupe wall, terrazzo floor, a sofa bed and a dark-wood desk. One of the two rooms with a panoramic view, with its own private outdoor space.',
    },
    cover: 'tripla-deluxe/letto',
    coverWide: 'tripla-deluxe/bagno-doccia',
    highlights: ['tripla-deluxe/divano-finestra', 'tripla-deluxe/bagno-lavabo'],
    photos: [
      'tripla-deluxe/letto',
      'tripla-deluxe/divano-finestra',
      'tripla-deluxe/finestra-scrittoio',
      'tripla-deluxe/bagno-lavabo',
      'tripla-deluxe/scrittoio-tv',
      'tripla-deluxe/bagno-doccia',
      'tripla-deluxe/bagno-sanitari',
      'tripla-deluxe/letto-dettaglio',
      'tripla-deluxe/lampada',
      'tripla-deluxe/bagno-dettaglio',
    ],
  },
  {
    id: 'quadrupla-deluxe',
    slug: { it: 'quadrupla-deluxe', en: 'deluxe-quadruple' },
    name: { it: 'Quadrupla Deluxe', en: 'Deluxe Quadruple' },
    kind: { it: 'Quadrupla con vista panoramica', en: 'Quadruple room with panoramic view' },
    view: 'panorama',
    guests: 4,
    sizeSqm: 35,
    beds: { it: '1 letto matrimoniale e 2 letti singoli', en: '1 double bed and 2 single beds' },
    short: {
      it: 'Due ambienti e quattro posti letto, con vista panoramica.',
      en: 'Two rooms and four beds, with a panoramic view.',
    },
    description: {
      it: 'La più grande: una camera matrimoniale con la parete verde e, oltre le porte scorrevoli, una seconda stanza con due letti singoli. Comoda per una famiglia o per chi viaggia in quattro, con vista panoramica e spazio esterno privato.',
      en: 'The largest: a double bedroom with a green wall and, beyond the sliding doors, a second room with two single beds. A good fit for a family or a group of four, with a panoramic view and private outdoor space.',
    },
    cover: 'quadrupla-deluxe/letto-parete-verde',
    coverWide: 'quadrupla-deluxe/quadri',
    highlights: ['quadrupla-deluxe/letto-seconda-stanza', 'quadrupla-deluxe/bagno'],
    photos: [
      'quadrupla-deluxe/letto-parete-verde',
      'quadrupla-deluxe/letto-seconda-stanza',
      'quadrupla-deluxe/porte-scorrevoli-poltrona',
      'quadrupla-deluxe/bagno',
      'quadrupla-deluxe/finestra-vista',
      'quadrupla-deluxe/letto-fronte',
      'quadrupla-deluxe/scrittoio',
      'quadrupla-deluxe/poltrona-tv',
      'quadrupla-deluxe/bagno-lavabo',
      'quadrupla-deluxe/bagno-sanitari',
      'quadrupla-deluxe/letto-dettaglio',
      'quadrupla-deluxe/quadri',
    ],
  },
];

export function getRoom(id: RoomId): Room {
  const room = rooms.find((r) => r.id === id);
  if (!room) throw new Error(`Camera sconosciuta: ${id}`);
  return room;
}
