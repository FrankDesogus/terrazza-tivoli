/**
 * Dati essenziali di una camera, pronti da mostrare e uguali in tutte le
 * proposte: così le camere si confrontano sempre sugli stessi elementi.
 *   - `roomKeyFacts`  → ciò che distingue una camera dall'altra
 *   - `commonRoomFacts` → ciò che è uguale per tutte (bagno e spazio esterno)
 */
import type { Room } from '../config/rooms.ts';
import { useT, type Lang } from '../i18n/index.ts';
import type { IconName } from './icons.ts';

export interface RoomFact {
  key: 'guests' | 'beds' | 'view' | 'size' | 'bathroom' | 'outdoor';
  icon: IconName;
  label: string;
  value: string;
}

/** Ospiti, letti, vista e superficie: gli elementi che cambiano da camera a camera. */
export function roomKeyFacts(room: Room, lang: Lang): RoomFact[] {
  const t = useT(lang).rooms;
  return [
    { key: 'guests', icon: 'users', label: t.guests, value: t.guestsUpTo(room.guests) },
    { key: 'beds', icon: 'bed-double', label: t.beds, value: room.beds[lang] },
    { key: 'view', icon: 'eye', label: t.view, value: room.view === 'garden' ? t.viewGarden : t.viewPanorama },
    { key: 'size', icon: 'scaling', label: t.size, value: t.sqm(room.sizeSqm) },
  ];
}

/** "Vista giardino" / "Vista panoramica": la vista scritta per esteso, per elenchi compatti. */
export function roomViewLabel(room: Room, lang: Lang): string {
  const t = useT(lang).rooms;
  return room.view === 'garden' ? t.viewGardenFull : t.viewPanoramaFull;
}

/** Bagno e spazio esterno: presenti, e privati, in tutte le camere. */
export function commonRoomFacts(lang: Lang): RoomFact[] {
  const t = useT(lang).rooms;
  return [
    { key: 'bathroom', icon: 'shower-head', label: t.bathroom, value: t.bathroomValue },
    { key: 'outdoor', icon: 'sun', label: t.outdoor, value: t.outdoorValue },
  ];
}

export function roomFacts(room: Room, lang: Lang): RoomFact[] {
  return [...roomKeyFacts(room, lang), ...commonRoomFacts(lang)];
}
