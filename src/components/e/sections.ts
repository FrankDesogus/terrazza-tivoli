/**
 * DEMO E — voci dell'indice: le quattro camere (ognuna con il suo colore e il
 * suo nome) e le sezioni della pagina. La stessa lista alimenta l'indice a
 * tasselli sotto l'apertura e l'elenco nel piè di pagina.
 */
import { showAvailability } from '../../config/availability.ts';
import { rooms, type RoomId } from '../../config/rooms.ts';
import { useT, type Lang } from '../../i18n/index.ts';
import { homePath } from '../../lib/routes.ts';
import { copy } from './copy.ts';

/** Identificativo del modulo di richiesta: bersaglio di tutti i "Chiedi disponibilità". */
export const REQUEST_ID = 'richiesta-e';

export interface IndexEntry {
  /** Ancora della sezione (senza #). */
  id: string;
  label: string;
  /** Presente solo per le camere: decide il colore del tassello. */
  room?: RoomId;
}

/** Camere, nell'ordine della pagina. */
export function roomEntries(lang: Lang): IndexEntry[] {
  return rooms.map((room) => ({ id: room.slug[lang], label: room.name[lang], room: room.id }));
}

/** Sezioni dopo le camere, nell'ordine della pagina. */
export function sectionEntries(lang: Lang): IndexEntry[] {
  const t = useT(lang);
  const c = copy[lang];
  const entries: IndexEntry[] = [
    { id: t.anchors.house, label: t.nav.house },
    { id: t.anchors.services, label: t.nav.services },
    { id: t.anchors.tivoli, label: t.nav.tivoli },
    { id: t.anchors.directions, label: t.nav.directions },
    { id: t.anchors.gallery, label: c.index.photos },
  ];
  // La voce "Disponibilità" esiste solo se il calendario è pubblicabile.
  if (showAvailability) entries.push({ id: t.anchors.availability, label: t.nav.availability });
  entries.push({ id: t.anchors.contact, label: t.nav.contact });
  return entries;
}

/** Indirizzo di una voce: ancora semplice nella pagina iniziale, indirizzo completo altrove. */
export function entryHref(entry: IndexEntry, lang: Lang, onHome: boolean): string {
  return onHome ? `#${entry.id}` : `${homePath('e', lang)}#${entry.id}`;
}
