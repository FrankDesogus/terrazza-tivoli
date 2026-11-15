/**
 * DEMO G — "Una giornata a La Terrazza": testi propri di questa proposta, in
 * italiano e in inglese. I testi comuni a tutte le proposte (camere, servizi,
 * calendario, contatti…) stanno in src/i18n/it.ts e en.ts.
 * Le due versioni qui sotto devono avere le stesse chiavi.
 *
 * Regole di questa proposta:
 *  - gli unici orari veri sono check-in e check-out (src/config/site.ts): i
 *    testi non li contengono mai; dove servono arrivano dai dati
 *    (funzioni `from`, `until` e voci di src/data/services.ts);
 *  - i capitoli si chiamano come i momenti della giornata, senza orari
 *    inventati; nessuna colazione, nessun aperitivo, nessuna attività promessa;
 *  - gli asterischi segnano le parole in corsivo dei titoli (vedi `accent`).
 */
import type { Lang } from '../../i18n/index.ts';

const it = {
  /** Ancore dei capitoli che non hanno un'ancora comune in src/i18n. */
  anchors: { sunset: 'tramonto' },

  rail: {
    label: 'La giornata, momento per momento',
    title: 'La giornata',
    arrivalTime: (from: string, until: string) => `${from}–${until}`,
    departureTime: (until: string) => `entro le ${until}`,
  },

  /** I momenti della giornata: nomi dei capitoli. */
  moments: {
    arrival: 'Arrivo',
    sunset: 'Tramonto',
    night: 'Notte',
    morning: 'Mattina',
    day: 'Di giorno',
    departure: 'Partenza',
  },

  /** Etichette pratiche accanto ai momenti, nella barra del tempo. */
  topics: {
    sunset: 'Panorama',
    night: 'In camera',
    morning: 'Giardino',
    request: 'Richiesta',
  },

  hero: {
    overline: 'Camere a Tivoli (Roma)',
    title: '*Una giornata* a Tivoli, tra giardino e panorama.',
    lead: 'Quattro camere con bagno privato e spazio all’aperto, vicino al centro storico.',
    ctaRooms: 'Scopri le camere',
    ctaRequest: 'Chiedi disponibilità',
    caption: 'Il giardino, in una giornata di sole.',
  },

  arrival: {
    title: 'Per prima cosa, *la camera*.',
    text: 'Facci sapere prima a che ora arrivi.',
    text2: 'Due camere si affacciano sul giardino, due hanno la vista panoramica.',
  },

  /** Scorciatoie dopo le camere: chi ha fretta salta il racconto. */
  shortcuts: {
    label: 'Scorciatoie',
    text: 'Da qui la giornata prosegue. Se hai fretta, vai a:',
    request: 'Richiesta e contatti',
  },

  sunset: {
    title: 'Poi il sole scende *sulla pianura*.',
    text: 'Verso sera il cielo si fa arancione dietro gli alberi e, in fondo, si apre la pianura in direzione di Roma.',
    rooms: 'Le camere con vista panoramica:',
    captionPlain: 'Il tramonto, verso la pianura.',
    captionTrees: 'Le chiome d’autunno, mentre il sole scende.',
  },

  night: {
    title: 'Quando fa buio, *si accendono le luci*.',
    text: 'Al crepuscolo la pianura si riempie di luci. In camera, intanto, c’è quello che serve.',
    captionBlue: 'L’ora blu, verso la pianura.',
    captionEvening: (room: string) => `${room}, di sera.`,
    captionLamp: (room: string) => `${room}: la lampada accanto al letto.`,
  },

  morning: {
    title: 'Al mattino, *il giardino*.',
    text: 'Fuori c’è un grande giardino, con i vialetti in pietra. Dentro, la sala comune: macchina per il caffè e bollitore, frigorifero e forno a microonde.',
    captionPath: 'Il vialetto in pietra, nel verde.',
    captionPergola: 'Il pergolato, in giardino.',
    captionCoffee: 'L’angolo caffè della sala comune.',
    captionTable: 'Un tavolo accanto alla finestra, nella sala comune.',
  },

  day: {
    title: 'Di giorno, Tivoli *si gira a piedi*.',
    text: 'Il centro storico e Villa d’Este sono a pochi minuti; poco più in là c’è il parco di Villa Gregoriana. Villa Adriana è in pianura, a qualche chilometro.',
    places: 'Da qui, a piedi e non solo',
    captionTerrace: 'D’autunno, dal terrazzo.',
  },

  directions: {
    title: 'Come arrivare',
    text: 'Tivoli è a una trentina di chilometri da Roma: ci si arriva in auto, in treno o in autobus.',
  },

  departure: {
    title: 'E la tua giornata, *quando comincia*?',
    text: 'Per venire, guarda le date camera per camera e poi scrivici: la disponibilità te la confermiamo sempre noi.',
  },

  contact: {
    title: 'Scrivici o *chiamaci*.',
    text: 'Dicci le date e quanti siete: ti confermiamo noi la disponibilità e ci accordiamo direttamente.',
  },

  footer: {
    index: 'Nella pagina',
  },
};

const en: typeof it = {
  anchors: { sunset: 'sunset' },

  rail: {
    label: 'The day, moment by moment',
    title: 'The day',
    arrivalTime: (from: string, until: string) => `${from}–${until}`,
    departureTime: (until: string) => `by ${until}`,
  },

  moments: {
    arrival: 'Arrival',
    sunset: 'Sunset',
    night: 'Night',
    morning: 'Morning',
    day: 'By day',
    departure: 'Departure',
  },

  topics: {
    sunset: 'The view',
    night: 'In your room',
    morning: 'Garden',
    request: 'Request',
  },

  hero: {
    overline: 'Rooms in Tivoli (Rome)',
    title: '*A day* in Tivoli, between garden and view.',
    lead: 'Four rooms with private bathroom and outdoor space, close to the old town.',
    ctaRooms: 'See the rooms',
    ctaRequest: 'Ask about availability',
    caption: 'The garden on a sunny day.',
  },

  arrival: {
    title: 'First things first: *your room*.',
    text: 'Let us know in advance what time you will arrive.',
    text2: 'Two rooms face the garden, two have the panoramic view.',
  },

  shortcuts: {
    label: 'Shortcuts',
    text: 'From here the day goes on. In a hurry? Go to:',
    request: 'Request and contact',
  },

  sunset: {
    title: 'Then the sun goes down *over the plain*.',
    text: 'Towards evening the sky turns orange behind the trees and, beyond them, the plain opens out towards Rome.',
    rooms: 'Rooms with the panoramic view:',
    captionPlain: 'Sunset, looking towards the plain.',
    captionTrees: 'Autumn treetops as the sun goes down.',
  },

  night: {
    title: 'After dark, *the lights come on*.',
    text: 'At dusk the plain fills with lights. Back in your room, everything you need is there.',
    captionBlue: 'The blue hour, looking towards the plain.',
    captionEvening: (room: string) => `${room}, in the evening.`,
    captionLamp: (room: string) => `${room}: the lamp by the bed.`,
  },

  morning: {
    title: 'In the morning, *the garden*.',
    text: 'Outside is a large garden with stone paths. Inside, the shared lounge: coffee machine and kettle, fridge and microwave.',
    captionPath: 'The stone path through the greenery.',
    captionPergola: 'The pergola in the garden.',
    captionCoffee: 'The coffee corner in the shared lounge.',
    captionTable: 'A table by the window in the shared lounge.',
  },

  day: {
    title: 'By day, Tivoli *is best on foot*.',
    text: 'The old town and Villa d’Este are a few minutes away; a little further on is the park of Villa Gregoriana. Villa Adriana lies on the plain, a few kilometres off.',
    places: 'From here, on foot and beyond',
    captionTerrace: 'Autumn, from the terrace.',
  },

  directions: {
    title: 'Getting here',
    text: 'Tivoli is about thirty kilometres from Rome: you can get here by car, train or bus.',
  },

  departure: {
    title: 'And your day, *when does it begin*?',
    text: 'To come and stay, check the dates room by room and then write to us: availability is always confirmed by us.',
  },

  contact: {
    title: 'Write to us or *call*.',
    text: 'Tell us your dates and how many you are: we confirm availability ourselves and arrange everything directly with you.',
  },

  footer: {
    index: 'On this page',
  },
};

export const copy: Record<Lang, typeof it> = { it, en };

/**
 * Divide un titolo nelle sue parti: quelle fra asterischi vanno in corsivo.
 * Esempio: accent('Al mattino, *il giardino*.') → "Al mattino, " + <em>il giardino</em> + "."
 */
export function accent(text: string): { text: string; em: boolean }[] {
  return text
    .split(/\*(.+?)\*/g)
    .map((part, index) => ({ text: part, em: index % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}

/** I momenti della giornata, nell'ordine della pagina. */
export type Moment = keyof typeof it.moments;
