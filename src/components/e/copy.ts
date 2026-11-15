/**
 * DEMO E — testi propri di questa proposta, in italiano e in inglese.
 * I testi comuni a tutte le proposte (servizi, calendario, contatti…) stanno
 * in src/i18n/it.ts e en.ts. Le due versioni qui sotto devono avere le stesse chiavi.
 *
 * Regola della proposta: il colore accompagna sempre il nome vero della camera
 * ("Camera Gialla", mai "la gialla"). `walls` dice a parole di che colore è la
 * parete: sono le stesse espressioni usate nelle descrizioni di src/config/rooms.ts.
 */
import type { RoomId } from '../../config/rooms.ts';
import type { Lang } from '../../i18n/index.ts';

const it = {
  /** Ancore proprie della demo E (le altre arrivano da t.anchors). */
  anchors: { compare: 'confronto' },
  index: {
    compare: 'Confronto',
    photos: 'Foto',
    prev: 'Scorri l’indice indietro',
    next: 'Scorri l’indice in avanti',
  },
  hero: {
    title: 'Quattro camere a Tivoli.',
    lead: 'Ognuna con bagno privato e spazio all’aperto, a circa 300 metri dal centro storico e da Villa d’Este.',
    compare: 'Confronta le camere',
  },
  walls: {
    bianca: 'Pareti bianche',
    gialla: 'Parete giallo sole',
    'tripla-deluxe': 'Parete color tortora',
    'quadrupla-deluxe': 'Parete verde',
  } as Record<RoomId, string>,
  compare: {
    title: 'Camere a confronto.',
    intro:
      'In questa pagina ogni camera ha il colore della sua parete. Qui sotto, quello che cambia: ospiti, letti, vista e metri quadrati.',
    actions: 'Azioni',
    details: 'Foto e dettagli',
  },
  house: {
    title: 'La casa.',
    lead: 'Una struttura moderna in una zona residenziale tranquilla, a circa 300 metri dal centro storico e da Villa d’Este.',
    figureRooms: 'camere ampie e luminose',
    figureGarden: 'affacciate sul giardino interno',
    figurePanorama: 'con vista panoramica, verso Roma e la pianura',
    gardenTitle: 'Il giardino',
    gardenText: 'Grande, con vialetti in pietra.',
    loungeTitle: 'La sala comune',
    loungeText: 'Con frigorifero, macchina per il caffè, bollitore e forno a microonde.',
  },
  services: {
    title: 'Servizi.',
    text: 'Quello che trovi in camera e negli spazi comuni, e le regole della casa.',
  },
  tivoli: {
    title: 'Tivoli, in metri.',
    text: 'Dalla struttura alle ville e al centro storico.',
  },
  directions: {
    title: 'Come arrivare.',
    carToken: 'A24',
    carCaption: 'Autostrada, uscita Tivoli',
  },
  gallery: {
    title: 'Provino.',
    text: 'Il giardino, il panorama, la sala comune e qualche dettaglio.',
  },
  availability: {
    title: 'Le date.',
    text: 'Camera per camera. La conferma arriva sempre da noi.',
  },
  contact: {
    title: 'Scrivici o chiamaci.',
    text: 'Ci dici le date e la camera, ti confermiamo noi la disponibilità.',
  },
  footer: {
    page: 'In questa pagina',
  },
};

const en: typeof it = {
  anchors: { compare: 'compare' },
  index: {
    compare: 'Compare',
    photos: 'Photos',
    prev: 'Scroll the index back',
    next: 'Scroll the index forward',
  },
  hero: {
    title: 'Four rooms in Tivoli.',
    lead: 'Each with a private bathroom and outdoor space, about 300 metres from the old town and Villa d’Este.',
    compare: 'Compare the rooms',
  },
  walls: {
    bianca: 'White walls',
    gialla: 'Sun-yellow wall',
    'tripla-deluxe': 'Taupe wall',
    'quadrupla-deluxe': 'Green wall',
  },
  compare: {
    title: 'Rooms compared.',
    intro:
      'On this page each room wears the colour of its wall. Below, what actually changes: guests, beds, view and square metres.',
    actions: 'Actions',
    details: 'Photos and details',
  },
  house: {
    title: 'The house.',
    lead: 'A modern property in a quiet residential area, about 300 metres from the old town and Villa d’Este.',
    figureRooms: 'spacious, bright rooms',
    figureGarden: 'facing the inner garden',
    figurePanorama: 'with a panoramic view, towards Rome and the plain',
    gardenTitle: 'The garden',
    gardenText: 'Large, with stone paths.',
    loungeTitle: 'The shared lounge',
    loungeText: 'With a fridge, coffee machine, kettle and microwave.',
  },
  services: {
    title: 'Amenities.',
    text: 'What you find in the room and in the shared areas, and the house rules.',
  },
  tivoli: {
    title: 'Tivoli, in metres.',
    text: 'From the property to the villas and the old town.',
  },
  directions: {
    title: 'Getting here.',
    carToken: 'A24',
    carCaption: 'Motorway, Tivoli exit',
  },
  gallery: {
    title: 'Contact sheet.',
    text: 'The garden, the view, the shared lounge and a few details.',
  },
  availability: {
    title: 'The dates.',
    text: 'Room by room. Confirmation always comes from us.',
  },
  contact: {
    title: 'Write or call.',
    text: 'Tell us your dates and the room: we confirm availability ourselves.',
  },
  footer: {
    page: 'On this page',
  },
};

export const copy: Record<Lang, typeof it> = { it, en };
