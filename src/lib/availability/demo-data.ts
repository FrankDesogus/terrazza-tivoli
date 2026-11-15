/**
 * DATI DI DISPONIBILITÀ DIMOSTRATIVI
 * ------------------------------------------------------------------
 * Genera nel browser un calendario verosimile ma FINTO, senza contattare
 * nessun servizio. I dati:
 *  - non provengono da Airbnb, Booking o altri portali;
 *  - sono relativi alla data odierna, così la demo non "scade";
 *  - sono stabili per tutto il mese (stesso risultato a ogni caricamento);
 *  - mostrano tutti e tre gli stati: le camere indicate in `unconfigured`
 *    simulano un calendario non collegato e, oltre `knownDays` giorni da
 *    oggi, tutte le date risultano non verificate.
 */
import { addDays, firstOfMonth, todayInRome, weekdayMondayFirst } from './dates.ts';
import { mergeRanges } from './ranges.ts';
import type { AvailabilityPayload, BusyRange, RoomAvailability } from './types.ts';

export interface DemoOptions {
  /** Camere per cui simulare "calendario non collegato". */
  unconfigured?: readonly string[];
  /** Per quanti giorni da oggi i dati simulati sono "noti". */
  knownDays?: number;
}

/** Generatore pseudo-casuale deterministico (mulberry32). */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function simulateRoom(roomId: string, today: string, knownDays: number): RoomAvailability {
  const monthStart = firstOfMonth(today);
  const random = createRandom(hash(`${roomId}|${monthStart}`));
  const knownUntil = addDays(today, knownDays);

  const ranges: BusyRange[] = [];
  let cursor = addDays(monthStart, -Math.floor(random() * 3));

  while (cursor < knownUntil) {
    // Pausa tra un soggiorno e l'altro: da 0 a 6 notti libere.
    cursor = addDays(cursor, Math.floor(random() * random() * 7));
    // Soggiorno: da 1 a 5 notti, un po' più lungo se inizia nel fine settimana.
    const weekday = weekdayMondayFirst(cursor);
    const weekendStart = weekday === 4 || weekday === 5;
    const nights = 1 + Math.floor(random() * (weekendStart ? 3 : 5)) + (weekendStart ? 1 : 0);
    const end = addDays(cursor, nights);
    ranges.push([cursor, end]);
    // Almeno una notte libera ogni tanto, per non riempire tutto il calendario.
    cursor = addDays(end, random() < 0.45 ? 0 : 1 + Math.floor(random() * 3));
  }

  return {
    status: 'ok',
    busy: mergeRanges(ranges).filter(([start]) => start < knownUntil),
    lastSuccess: null,
    knownUntil,
    sources: 0,
  };
}

export function createDemoPayload(
  roomIds: readonly string[],
  options: DemoOptions = {},
  now: Date = new Date(),
): AvailabilityPayload {
  const today = todayInRome(now);
  const knownDays = options.knownDays ?? 270;
  const unconfigured = new Set(options.unconfigured ?? []);

  const rooms: Record<string, RoomAvailability> = {};
  for (const id of roomIds) {
    rooms[id] = unconfigured.has(id)
      ? { status: 'unconfigured', busy: [], lastSuccess: null, knownUntil: null, sources: 0 }
      : simulateRoom(id, today, knownDays);
  }

  return {
    version: 1,
    kind: 'demo',
    timezone: 'Europe/Rome',
    generatedAt: now.toISOString(),
    rooms,
  };
}
