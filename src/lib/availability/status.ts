/**
 * Stato di un giorno a partire dai dati di una camera.
 *
 * Principio di prudenza: una data viene mostrata come "disponibile" soltanto
 * se i dati della camera sono completi e aggiornati. In tutti gli altri casi
 * (errore, feed mancante, dati vecchi, data oltre l'orizzonte coperto) lo
 * stato è "non verificata".
 */
import { isBusy } from './ranges.ts';
import type { DayStatus, IsoDate, RoomAvailability } from './types.ts';

export function dayStatus(
  room: RoomAvailability | undefined,
  date: IsoDate,
  today: IsoDate,
): DayStatus {
  if (date < today) return 'past';
  if (!room) return 'unknown';

  // Una notte che risulta occupata resta occupata anche se i dati non sono freschi.
  if (isBusy(room.busy, date)) return 'busy';

  if (room.status !== 'ok') return 'unknown';
  if (!room.knownUntil || date >= room.knownUntil) return 'unknown';
  return 'free';
}

export interface MonthCounts {
  free: number;
  busy: number;
  unknown: number;
  past: number;
}

export function countStatuses(statuses: readonly DayStatus[]): MonthCounts {
  const counts: MonthCounts = { free: 0, busy: 0, unknown: 0, past: 0 };
  for (const status of statuses) counts[status]++;
  return counts;
}
