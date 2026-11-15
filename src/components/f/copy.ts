/**
 * DEMO F — testi propri di questa proposta, in italiano e in inglese.
 * I testi comuni a tutte le proposte (servizi, calendario, contatti…) stanno
 * in src/i18n/it.ts e en.ts. Le due versioni qui sotto devono avere le stesse chiavi.
 *
 * Le voci `hand` sono gli accenti scritti a mano (carattere Caveat): poche
 * parole, mai un dato pratico. Orari, distanze, letti e istruzioni restano
 * sempre nel carattere di testo.
 */
import type { Lang } from '../../i18n/index.ts';

const it = {
  hero: {
    hand: 'Saluti da Tivoli',
    title: 'Quattro camere tra giardino e panorama.',
    lead: 'A Tivoli, vicino a Roma: ognuna con bagno privato e spazio all’aperto, a circa 300 metri dal centro storico.',
    ctaRooms: 'Scopri le camere',
    handPhoto: 'dal terrazzo, d’autunno',
  },
  rooms: {
    title: 'Le camere',
    intro: 'Due sul giardino, due con vista panoramica. Ogni cartolina riporta gli stessi dati, nello stesso ordine.',
  },
  house: {
    title: 'Com’è la casa',
    p1: 'La Terrazza è una struttura moderna, in una zona residenziale tranquilla. Il centro storico e Villa d’Este sono a circa 300 metri.',
    p2: 'Fuori c’è un grande giardino, con i vialetti in pietra. Dentro, una sala comune con frigorifero, macchina per il caffè, bollitore e forno a microonde.',
    handGarden: 'il giardino, al sole',
    handCoffee: 'l’angolo caffè',
  },
  services: {
    title: 'Cosa trovi',
    intro: 'In camera, negli spazi comuni, e le cose utili da sapere prima di partire.',
  },
  tivoli: {
    title: 'Cartoline da Tivoli',
    intro: 'Quattro luoghi da vedere, dal più vicino al più lontano.',
    hand: 'le foto le farai tu',
  },
  directions: {
    title: 'Come arrivare',
    intro: 'Da Roma si arriva a Tivoli in auto, in treno o in autobus.',
  },
  gallery: {
    title: 'Qualche scatto',
  },
  availability: {
    title: 'Quando vorresti venire?',
    text: 'Il calendario mostra la situazione camera per camera. La conferma arriva sempre da noi.',
  },
  contact: {
    title: 'Scrivici due righe',
    text: 'Dicci le date e quanti siete: la disponibilità te la confermiamo noi, direttamente.',
  },
  footer: {
    hand: 'A presto, a Tivoli',
    sections: 'Nel sito',
  },
};

const en: typeof it = {
  hero: {
    hand: 'Greetings from Tivoli',
    title: 'Four rooms, between the garden and the view.',
    lead: 'In Tivoli, near Rome: each with a private bathroom and outdoor space, about 300 metres from the old town.',
    ctaRooms: 'See the rooms',
    handPhoto: 'from the terrace, in autumn',
  },
  rooms: {
    title: 'The rooms',
    intro: 'Two on the garden, two with a panoramic view. Every postcard lists the same details, in the same order.',
  },
  house: {
    title: 'What the house is like',
    p1: 'La Terrazza is a modern property in a quiet residential area. The old town and Villa d’Este are about 300 metres away.',
    p2: 'Outside there is a large garden with stone paths. Inside, a shared lounge with a fridge, coffee machine, kettle and microwave.',
    handGarden: 'the garden, in the sun',
    handCoffee: 'the coffee corner',
  },
  services: {
    title: 'What you will find',
    intro: 'In your room, in the shared areas, and a few things worth knowing before you set off.',
  },
  tivoli: {
    title: 'Postcards from Tivoli',
    intro: 'Four places to see, from the nearest to the farthest.',
    hand: 'the photos are up to you',
  },
  directions: {
    title: 'Getting here',
    intro: 'From Rome you can reach Tivoli by car, by train or by bus.',
  },
  gallery: {
    title: 'A few snapshots',
  },
  availability: {
    title: 'When would you like to come?',
    text: 'The calendar shows the situation room by room. Confirmation always comes from us.',
  },
  contact: {
    title: 'Drop us a line',
    text: 'Tell us your dates and how many you are: we confirm availability ourselves, directly.',
  },
  footer: {
    hand: 'See you soon, in Tivoli',
    sections: 'On this site',
  },
};

export const copy: Record<Lang, typeof it> = { it, en };
