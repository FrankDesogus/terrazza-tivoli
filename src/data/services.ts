/**
 * SERVIZI
 * ------------------------------------------------------------------
 * Solo voci presenti negli annunci della struttura (descrizione del
 * proprietario su Airbnb/Booking e scheda servizi di Booking).
 * Altre voci viste su Booking ma NON inserite perché da confermare:
 * colazione, noleggio biciclette, pulizia giornaliera, giochi da tavolo.
 * Su scale e ascensore, accessibilità, arrivo con i bagagli e arrivi fuori
 * orario gli annunci non danno risposte affidabili: non compaiono sul sito
 * e sono tra le domande per il proprietario in docs/DATI-MANCANTI.md.
 */
import type { L } from '../i18n/index.ts';
import type { IconName } from '../lib/icons.ts';
import { site } from '../config/site.ts';

export interface ServiceItem {
  icon: IconName;
  label: L;
  note?: L;
}

export const servicesInRoom: ServiceItem[] = [
  { icon: 'wifi', label: { it: 'Wi-Fi gratuito', en: 'Free Wi-Fi' } },
  {
    icon: 'air-vent',
    label: { it: 'Aria condizionata e riscaldamento', en: 'Air conditioning and heating' },
  },
  { icon: 'tv', label: { it: 'Smart TV', en: 'Smart TV' } },
  {
    icon: 'shower-head',
    label: {
      it: 'Bagno privato con doccia, set di cortesia e asciugacapelli',
      en: 'Private bathroom with shower, toiletries and hairdryer',
    },
  },
  { icon: 'sun', label: { it: 'Spazio esterno privato', en: 'Private outdoor space' } },
  {
    icon: 'bed-double',
    label: { it: 'Biancheria da letto e asciugamani', en: 'Bed linen and towels' },
  },
  { icon: 'lamp-desk', label: { it: 'Scrittoio', en: 'Desk' } },
];

export const servicesShared: ServiceItem[] = [
  { icon: 'armchair', label: { it: 'Sala comune', en: 'Shared lounge' } },
  { icon: 'refrigerator', label: { it: 'Frigorifero', en: 'Fridge' } },
  {
    icon: 'coffee',
    label: { it: 'Macchina per il caffè e bollitore', en: 'Coffee machine and kettle' },
  },
  { icon: 'microwave', label: { it: 'Forno a microonde', en: 'Microwave' } },
  { icon: 'trees', label: { it: 'Giardino', en: 'Garden' } },
];

export const goodToKnow: ServiceItem[] = [
  {
    icon: 'log-in',
    label: {
      it: `Check-in dalle ${site.stay.checkInFrom} alle ${site.stay.checkInUntil}`,
      en: `Check-in from ${site.stay.checkInFrom} to ${site.stay.checkInUntil}`,
    },
    note: {
      it: 'Comunicateci in anticipo l’orario di arrivo.',
      en: 'Please let us know your arrival time in advance.',
    },
  },
  {
    icon: 'log-out',
    label: {
      it: `Check-out entro le ${site.stay.checkOutUntil}`,
      en: `Check-out by ${site.stay.checkOutUntil}`,
    },
  },
  { icon: 'cigarette-off', label: { it: 'Struttura non fumatori', en: 'Non-smoking property' } },
  {
    icon: 'paw-print',
    label: { it: 'Animali ammessi su richiesta', en: 'Pets allowed on request' },
  },
  {
    icon: 'baby',
    label: {
      it: 'Bambini di tutte le età benvenuti',
      en: 'Children of all ages welcome',
    },
    note: { it: 'Culla disponibile su richiesta.', en: 'Cot available on request.' },
  },
  {
    icon: 'square-parking',
    label: {
      it: 'Parcheggio pubblico a pagamento in zona',
      en: 'Paid public parking nearby',
    },
    note: { it: 'Non prenotabile.', en: 'Cannot be reserved.' },
  },
  {
    icon: 'languages',
    label: { it: 'Parliamo italiano, inglese e spagnolo', en: 'We speak Italian, English and Spanish' },
  },
];
