/**
 * TIVOLI E DINTORNI
 * ------------------------------------------------------------------
 * Le distanze sono quelle dichiarate dal proprietario nella sezione
 * "Informazioni sul quartiere" dell'annuncio Booking (lette il 13/11/2026):
 * centro e Villa d'Este 300 m, Villa Gregoriana 700 m, Villa Adriana 4 km,
 * stazione 1 km, fermata autobus 100 m, aeroporto di Ciampino 35 km.
 * Booking calcola in automatico valori un po' diversi (es. Villa d'Este
 * 500 m, stazione 1,4 km): per questo sul sito compaiono sempre con "circa".
 * DA CONFERMARE col proprietario.
 */
import type { L } from '../i18n/index.ts';

export interface Place {
  id: string;
  name: L;
  distance: string;
  text: L;
}

export const places: Place[] = [
  {
    id: 'villa-deste',
    name: { it: 'Villa d’Este', en: 'Villa d’Este' },
    distance: '300 m',
    text: {
      it: 'Giardini rinascimentali a terrazze, tra fontane e giochi d’acqua. Patrimonio UNESCO.',
      en: 'Terraced Renaissance gardens full of fountains and water features. A UNESCO World Heritage Site.',
    },
  },
  {
    id: 'centro-storico',
    name: { it: 'Centro storico', en: 'Old town' },
    distance: '300 m',
    text: {
      it: 'Vicoli, piazze e la Rocca Pia: tutto a portata di passeggiata.',
      en: 'Lanes, squares and the Rocca Pia fortress, all within a stroll.',
    },
  },
  {
    id: 'villa-gregoriana',
    name: { it: 'Villa Gregoriana', en: 'Villa Gregoriana' },
    distance: '700 m',
    text: {
      it: 'Un parco tra bosco, grotte e la grande cascata dell’Aniene.',
      en: 'A park of woods, grottoes and the great waterfall of the river Aniene.',
    },
  },
  {
    id: 'villa-adriana',
    name: { it: 'Villa Adriana', en: 'Villa Adriana (Hadrian’s Villa)' },
    distance: '4 km',
    text: {
      it: 'La residenza dell’imperatore Adriano, in pianura. Patrimonio UNESCO.',
      en: 'Emperor Hadrian’s residence, down on the plain. A UNESCO World Heritage Site.',
    },
  },
];

export interface TransportPoint {
  id: string;
  name: L;
  distance: string;
}

export const transport: TransportPoint[] = [
  {
    id: 'bus',
    name: { it: 'Fermata dell’autobus per Roma', en: 'Bus stop for Rome' },
    distance: '100 m',
  },
  {
    id: 'station',
    name: { it: 'Stazione di Tivoli', en: 'Tivoli railway station' },
    distance: '1 km',
  },
  {
    id: 'airport',
    name: { it: 'Aeroporto di Roma Ciampino', en: 'Rome Ciampino airport' },
    distance: '35 km',
  },
];
