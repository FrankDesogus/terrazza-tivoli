/**
 * Caricamento dei dati di disponibilità nel browser.
 *
 * source 'demo' → dati simulati generati sul dispositivo (nessuna richiesta di rete)
 * source 'api'  → richiesta a un endpoint dello stesso sito (funzione Cloudflare)
 *
 * Qualsiasi problema (rete, risposta non valida, tempo scaduto) produce dati
 * in stato "error": il calendario mostra le date come NON verificate, mai
 * come disponibili.
 */
import { createDemoPayload } from './demo-data.ts';
import { isIsoDate } from './dates.ts';
import { isBusyRangeList } from './ranges.ts';
import type { AvailabilityPayload, RoomAvailability, RoomAvailabilityStatus } from './types.ts';

export interface AvailabilityClientConfig {
  source: 'demo' | 'api';
  endpoint: string;
  roomIds: readonly string[];
  demoUnconfigured: readonly string[];
  demoKnownDays: number;
  timeoutMs?: number;
}

const STATUSES: readonly RoomAvailabilityStatus[] = ['ok', 'stale', 'error', 'unconfigured'];

function failedRoom(): RoomAvailability {
  return { status: 'error', busy: [], lastSuccess: null, knownUntil: null, sources: 0 };
}

export function errorPayload(roomIds: readonly string[], now: Date = new Date()): AvailabilityPayload {
  const rooms: Record<string, RoomAvailability> = {};
  for (const id of roomIds) rooms[id] = failedRoom();
  return { version: 1, kind: 'live', timezone: 'Europe/Rome', generatedAt: now.toISOString(), rooms };
}

function validateRoom(value: unknown): RoomAvailability {
  if (!value || typeof value !== 'object') return failedRoom();
  const room = value as Record<string, unknown>;
  const status = room.status;
  if (typeof status !== 'string' || !STATUSES.includes(status as RoomAvailabilityStatus)) {
    return failedRoom();
  }
  if (!isBusyRangeList(room.busy)) return failedRoom();
  const lastSuccess =
    typeof room.lastSuccess === 'string' && !Number.isNaN(Date.parse(room.lastSuccess))
      ? room.lastSuccess
      : null;
  const knownUntil = isIsoDate(room.knownUntil) ? room.knownUntil : null;
  return {
    status: status as RoomAvailabilityStatus,
    busy: room.busy,
    lastSuccess,
    knownUntil,
    sources: typeof room.sources === 'number' ? room.sources : 0,
  };
}

/** Controlla una risposta sconosciuta; le camere mancanti o malformate diventano "error". */
export function validatePayload(value: unknown, roomIds: readonly string[]): AvailabilityPayload | null {
  if (!value || typeof value !== 'object') return null;
  const payload = value as Record<string, unknown>;
  if (payload.version !== 1) return null;
  if (payload.kind !== 'demo' && payload.kind !== 'live') return null;
  if (!payload.rooms || typeof payload.rooms !== 'object') return null;

  const source = payload.rooms as Record<string, unknown>;
  const rooms: Record<string, RoomAvailability> = {};
  for (const id of roomIds) rooms[id] = validateRoom(source[id]);

  return {
    version: 1,
    kind: payload.kind,
    timezone: 'Europe/Rome',
    generatedAt: typeof payload.generatedAt === 'string' ? payload.generatedAt : new Date().toISOString(),
    rooms,
  };
}

export async function loadAvailability(
  config: AvailabilityClientConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<AvailabilityPayload> {
  if (config.source === 'demo') {
    return createDemoPayload(config.roomIds, {
      unconfigured: config.demoUnconfigured,
      knownDays: config.demoKnownDays,
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs ?? 8000);
  try {
    const response = await fetchImpl(config.endpoint, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
      credentials: 'omit',
    });
    if (!response.ok) return errorPayload(config.roomIds);
    const payload = validatePayload(await response.json(), config.roomIds);
    return payload ?? errorPayload(config.roomIds);
  } catch {
    return errorPayload(config.roomIds);
  } finally {
    clearTimeout(timer);
  }
}
