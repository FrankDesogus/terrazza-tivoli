/**
 * LOGICA LATO SERVER PER I FEED iCal (predisposta, non ancora attiva)
 * ------------------------------------------------------------------
 * Questo modulo contiene tutta la logica della futura funzione Cloudflare:
 * legge i feed .ics di ogni camera, li mette in cache, fonde più fonti e
 * restituisce solo le notti occupate. Non dipende da Cloudflare: riceve
 * dall'esterno "come scaricare un testo" e "dove salvare l'ultima lettura
 * riuscita", per questo si può provare con `npm test` senza feed reali.
 *
 * Riservatezza:
 *  - gli URL dei feed arrivano da una variabile segreta e non compaiono mai
 *    nella risposta, nelle chiavi della cache (che sono impronte SHA-256) né
 *    nei messaggi di log;
 *  - dei calendari vengono conservate solo le date occupate.
 *
 * Prudenza:
 *  - una fonte che non risponde viene sostituita dall'ultima lettura riuscita,
 *    e la camera passa allo stato "stale" quando quella lettura è vecchia;
 *  - se di una fonte non esiste nessuna lettura riuscita la camera è "error":
 *    il sito mostrerà le sue date come non verificate, mai come disponibili.
 */
import { addDays, todayInRome } from './dates.ts';
import { IcsFormatError, parseIcs } from './ical.ts';
import { clipRanges, isBusyRangeList, mergeRanges } from './ranges.ts';
import type { AvailabilityPayload, BusyRange, RoomAvailability } from './types.ts';

/** Per ogni camera, l'elenco degli indirizzi dei suoi feed iCal. */
export type FeedMap = Record<string, string[]>;

export class FeedConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FeedConfigError';
  }
}

export type FeedFailure = 'timeout' | 'http' | 'too-large' | 'format' | 'network';

export class FeedFetchError extends Error {
  category: FeedFailure;
  constructor(category: FeedFailure) {
    super(`Lettura del feed non riuscita (${category}).`);
    this.name = 'FeedFetchError';
    this.category = category;
  }
}

/**
 * Legge la configurazione segreta dei feed. Formato (JSON):
 *   { "bianca": ["https://…/calendario.ics", "https://…"], "gialla": ["https://…"] }
 * Le camere senza voce restano "unconfigured". I messaggi d'errore citano solo
 * il nome della camera, mai gli indirizzi.
 */
export function parseFeedConfig(raw: string | null | undefined, knownRooms: readonly string[]): FeedMap {
  if (!raw || !raw.trim()) return {};

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new FeedConfigError('La configurazione dei feed non è un JSON valido.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new FeedConfigError('La configurazione dei feed deve essere un oggetto { camera: [indirizzi] }.');
  }

  const feeds: FeedMap = {};
  for (const [room, value] of Object.entries(parsed as Record<string, unknown>)) {
    if (!knownRooms.includes(room)) {
      throw new FeedConfigError(`Camera sconosciuta nella configurazione dei feed: "${room}".`);
    }
    if (!Array.isArray(value)) {
      throw new FeedConfigError(`I feed della camera "${room}" devono essere un elenco.`);
    }
    const urls: string[] = [];
    for (const item of value) {
      let url: URL | null = null;
      try {
        url = typeof item === 'string' ? new URL(item) : null;
      } catch {
        url = null;
      }
      // Solo https; http è ammesso esclusivamente verso il proprio computer, per le prove in locale.
      const isLocalTest =
        url?.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
      if (!url || (url.protocol !== 'https:' && !isLocalTest)) {
        throw new FeedConfigError(`La camera "${room}" ha un indirizzo di feed non valido (serve https).`);
      }
      urls.push(url.toString());
    }
    feeds[room] = urls;
  }
  return feeds;
}

/** Ultima lettura riuscita di una fonte: solo date, nessun altro contenuto del calendario. */
export interface SourceSnapshot {
  busy: BusyRange[];
  fetchedAt: string;
}

export interface SnapshotStore {
  get(key: string): Promise<SourceSnapshot | null>;
  put(key: string, snapshot: SourceSnapshot): Promise<void>;
}

export interface SourceLogEvent {
  room: string;
  /** Posizione della fonte nell'elenco della camera (0, 1, …): non rivela l'indirizzo. */
  source: number;
  outcome: 'cached' | 'refreshed' | 'fallback' | 'failed';
  reason?: FeedFailure;
  /** Eventi ricorrenti incontrati (considerata solo la prima occorrenza). */
  recurring?: number;
}

export interface BuildOptions {
  roomIds: readonly string[];
  feeds: FeedMap;
  fetchText: (url: string) => Promise<string>;
  store: SnapshotStore;
  now?: Date;
  /** Una lettura più recente di così viene riusata senza interrogare il portale. */
  refreshAfterMs?: number;
  /** Oltre questa età l'ultima lettura riuscita rende la camera "stale". */
  staleAfterMs?: number;
  /** Quanti giorni in avanti vengono considerati coperti dai feed. */
  horizonDays?: number;
  log?: (event: SourceLogEvent) => void;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/** Impronta SHA-256 dell'indirizzo: usata come chiave di cache al posto dell'URL. */
export async function sourceKey(url: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(url));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function isSnapshot(value: unknown): value is SourceSnapshot {
  if (!value || typeof value !== 'object') return false;
  const snapshot = value as Record<string, unknown>;
  return (
    typeof snapshot.fetchedAt === 'string' &&
    !Number.isNaN(Date.parse(snapshot.fetchedAt)) &&
    (Array.isArray(snapshot.busy) && snapshot.busy.length === 0 ? true : isBusyRangeList(snapshot.busy))
  );
}

function failureOf(error: unknown): FeedFailure {
  if (error instanceof FeedFetchError) return error.category;
  if (error instanceof IcsFormatError) return 'format';
  return 'network';
}

interface SourceResult {
  snapshot: SourceSnapshot | null;
}

export async function buildAvailability(options: BuildOptions): Promise<AvailabilityPayload> {
  const now = options.now ?? new Date();
  const refreshAfterMs = options.refreshAfterMs ?? 30 * MINUTE;
  const staleAfterMs = options.staleAfterMs ?? 12 * HOUR;
  const horizonDays = options.horizonDays ?? 365;
  const log = options.log ?? (() => {});

  const windowStart = todayInRome(now);
  const windowEnd = addDays(windowStart, horizonDays);

  async function readSource(room: string, url: string, index: number): Promise<SourceResult> {
    const key = await sourceKey(url);

    let previous: SourceSnapshot | null = null;
    try {
      const stored = await options.store.get(key);
      previous = isSnapshot(stored) ? stored : null;
    } catch {
      previous = null;
    }

    const age = previous ? now.getTime() - Date.parse(previous.fetchedAt) : Infinity;
    if (previous && age >= 0 && age < refreshAfterMs) {
      log({ room, source: index, outcome: 'cached' });
      return { snapshot: previous };
    }

    try {
      const parsed = parseIcs(await options.fetchText(url));
      const snapshot: SourceSnapshot = {
        busy: clipRanges(parsed.busy, windowStart, windowEnd),
        fetchedAt: now.toISOString(),
      };
      try {
        await options.store.put(key, snapshot);
      } catch {
        // La cache è un aiuto, non un requisito: si prosegue con il dato appena letto.
      }
      log({ room, source: index, outcome: 'refreshed', recurring: parsed.skipped.recurring || undefined });
      return { snapshot };
    } catch (error) {
      const reason = failureOf(error);
      if (previous) {
        log({ room, source: index, outcome: 'fallback', reason });
        return { snapshot: previous };
      }
      log({ room, source: index, outcome: 'failed', reason });
      return { snapshot: null };
    }
  }

  const rooms: Record<string, RoomAvailability> = {};

  await Promise.all(
    options.roomIds.map(async (room) => {
      const urls = options.feeds[room] ?? [];
      if (urls.length === 0) {
        rooms[room] = { status: 'unconfigured', busy: [], lastSuccess: null, knownUntil: null, sources: 0 };
        return;
      }

      const results = await Promise.all(urls.map((url, index) => readSource(room, url, index)));
      const snapshots = results.flatMap((result) => (result.snapshot ? [result.snapshot] : []));
      const missing = snapshots.length < results.length;

      const oldest = snapshots.reduce<number | null>((min, snapshot) => {
        const time = Date.parse(snapshot.fetchedAt);
        return min === null || time < min ? time : min;
      }, null);

      const status: RoomAvailability['status'] = missing
        ? 'error'
        : oldest !== null && now.getTime() - oldest > staleAfterMs
          ? 'stale'
          : 'ok';

      rooms[room] = {
        status,
        busy: clipRanges(mergeRanges(snapshots.flatMap((s) => s.busy)), windowStart, windowEnd),
        lastSuccess: oldest === null ? null : new Date(oldest).toISOString(),
        knownUntil: status === 'error' ? null : windowEnd,
        sources: urls.length,
      };
    }),
  );

  return {
    version: 1,
    kind: 'live',
    timezone: 'Europe/Rome',
    generatedAt: now.toISOString(),
    rooms,
  };
}

/**
 * Scarica un calendario con limite di tempo e di dimensione.
 * L'errore prodotto contiene solo la categoria del problema, mai l'indirizzo.
 */
export async function fetchCalendarText(
  url: string,
  options: { timeoutMs?: number; maxBytes?: number; fetchImpl?: typeof fetch } = {},
): Promise<string> {
  const timeoutMs = options.timeoutMs ?? 8000;
  const maxBytes = options.maxBytes ?? 2_000_000;
  const fetchImpl = options.fetchImpl ?? fetch;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    let response: Response;
    try {
      response = await fetchImpl(url, {
        signal: controller.signal,
        redirect: 'follow',
        headers: { Accept: 'text/calendar, text/plain;q=0.8, */*;q=0.1' },
      });
    } catch {
      throw new FeedFetchError(controller.signal.aborted ? 'timeout' : 'network');
    }
    if (!response.ok) throw new FeedFetchError('http');

    const declared = Number(response.headers.get('content-length') ?? 0);
    if (declared > maxBytes) throw new FeedFetchError('too-large');

    let text: string;
    try {
      text = await response.text();
    } catch {
      throw new FeedFetchError(controller.signal.aborted ? 'timeout' : 'network');
    }
    if (text.length > maxBytes) throw new FeedFetchError('too-large');
    return text;
  } finally {
    clearTimeout(timer);
  }
}
