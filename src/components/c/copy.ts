/**
 * DEMO C — "Belvedere al tramonto": testi propri di questa proposta, in
 * italiano e in inglese. I testi comuni a tutte le proposte (servizi,
 * calendario, contatti, come arrivare…) stanno in src/i18n/it.ts e en.ts.
 * Le due versioni qui sotto devono avere le stesse chiavi.
 *
 * Regola: solo ciò che gli annunci dichiarano o che le fotografie mostrano.
 */
import type { Lang } from '../../i18n/index.ts';
import type { IconName } from '../../lib/icons.ts';

interface HouseItem {
  icon: IconName;
  title: string;
  text: string;
}

const it = {
  /** Nome della barra con le sezioni della pagina. */
  sections: 'Sezioni della pagina',
  nav: {
    gallery: 'Fotografie',
  },
  hero: {
    place: 'Tivoli (Roma)',
    title: 'Quattro camere e un orizzonte.',
    lead: 'Con bagno privato e spazio all’aperto, vicino al centro storico.',
    ctaRooms: 'Scopri le camere',
  },
  rooms: {
    title: 'Le camere',
    text: 'Due sul giardino, due con vista panoramica: da due a quattro ospiti.',
  },
  gallery: {
    title: 'Fotogramma per fotogramma.',
    hint: 'Scorri di lato o usa le frecce. Tocca una foto per ingrandirla.',
    prev: 'Foto precedenti',
    next: 'Foto successive',
  },
  house: {
    title: 'Una casa moderna, con un grande giardino.',
    text: 'Le camere sono ampie e luminose. Intorno, una zona residenziale tranquilla, a circa 300 metri dal centro storico e da Villa d’Este.',
    items: [
      { icon: 'trees', title: 'Il giardino', text: 'Grande, attraversato da vialetti in pietra.' },
      {
        icon: 'coffee',
        title: 'La sala comune',
        text: 'Con frigorifero, macchina per il caffè, bollitore e forno a microonde.',
      },
    ] as HouseItem[],
    captionGarden: 'Il giardino, verso sera.',
    captionLounge: 'L’angolo caffè della sala comune.',
  },
  services: {
    title: 'Servizi e informazioni pratiche',
  },
  location: {
    title: 'Come arrivare',
    text: 'Tivoli si raggiunge da Roma in auto, in treno o in autobus.',
    nearby: 'Nei dintorni',
  },
  availability: {
    title: 'Disponibilità',
    text: 'Guarda le date camera per camera, poi chiedici conferma: rispondiamo noi.',
  },
  contact: {
    title: 'Scrivici o chiamaci.',
    text: 'Ci dici le date, ti confermiamo la disponibilità e ci mettiamo d’accordo direttamente.',
  },
  footer: {
    tagline: 'Camere a Tivoli (Roma)',
  },
};

const en: typeof it = {
  sections: 'Page sections',
  nav: {
    gallery: 'Photographs',
  },
  hero: {
    place: 'Tivoli (Rome)',
    title: 'Four rooms and a horizon.',
    lead: 'With private bathroom and outdoor space, close to the old town.',
    ctaRooms: 'See the rooms',
  },
  rooms: {
    title: 'The rooms',
    text: 'Two on the garden, two with a panoramic view: for two to four guests.',
  },
  gallery: {
    title: 'Frame by frame.',
    hint: 'Swipe sideways or use the arrows. Tap a photo to enlarge it.',
    prev: 'Previous photos',
    next: 'Next photos',
  },
  house: {
    title: 'A modern house with a large garden.',
    text: 'The rooms are spacious and bright. Around them, a quiet residential area about 300 metres from the old town and Villa d’Este.',
    items: [
      { icon: 'trees', title: 'The garden', text: 'Large, crossed by stone paths.' },
      {
        icon: 'coffee',
        title: 'The shared lounge',
        text: 'With a fridge, coffee machine, kettle and microwave.',
      },
    ] as HouseItem[],
    captionGarden: 'The garden, towards evening.',
    captionLounge: 'The coffee corner in the shared lounge.',
  },
  services: {
    title: 'Amenities and practical information',
  },
  location: {
    title: 'Getting here',
    text: 'Tivoli can be reached from Rome by car, train or bus.',
    nearby: 'Nearby',
  },
  availability: {
    title: 'Availability',
    text: 'Check the dates room by room, then ask us to confirm: we reply in person.',
  },
  contact: {
    title: 'Write or call.',
    text: 'Tell us your dates, we confirm availability and arrange the rest directly with you.',
  },
  footer: {
    tagline: 'Rooms in Tivoli (Rome)',
  },
};

export const copy: Record<Lang, typeof it> = { it, en };
