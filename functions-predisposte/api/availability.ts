/**
 * FUNZIONE CLOUDFLARE PAGES  →  GET /api/availability
 * ==================================================================
 * PREDISPOSTA, NON ATTIVA. Cloudflare Pages esegue solo ciò che si trova
 * nella cartella `functions/`: finché questa cartella si chiama
 * `functions-predisposte/` il file non viene pubblicato né eseguito.
 * Per attivarla vedi docs/CALENDARIO-ICAL.md.
 *
 * Cosa fa:
 *  1. legge dalla variabile SEGRETA `ICAL_FEEDS` gli indirizzi dei calendari
 *     .ics di ogni camera (mai scritti nel codice o nel repository);
 *  2. scarica i calendari, li tiene in cache e fonde più fonti per camera;
 *  3. restituisce al browser SOLO le notti occupate di ogni camera.
 *
 * Cosa NON fa: non scrive sui portali, non conferma prenotazioni, non
 * conserva né restituisce nomi, telefoni o altri dati degli ospiti.
 *
 * Tutta la logica sta in src/lib/availability/server.ts (provata con
 * `npm test`); qui c'è solo il collegamento con l'ambiente Cloudflare.
 */
import { roomIds } from '../../src/config/rooms.ts';
import {
  buildAvailability,
  FeedConfigError,
  fetchCalendarText,
  parseFeedConfig,
  type SnapshotStore,
  type SourceSnapshot,
} from '../../src/lib/availability/server.ts';

interface Env {
  /** JSON segreto: { "bianca": ["https://…ics", "https://…ics"], "gialla": ["https://…ics"] } */
  ICAL_FEEDS?: string;
  /** Facoltativo: giorni in avanti considerati coperti dai feed (predefinito 365). */
  AVAILABILITY_HORIZON_DAYS?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
  waitUntil(promise: Promise<unknown>): void;
}

/** Cache di Cloudflare (gratuita, per singolo data center). */
declare const caches: { default: Cache };

/** Per quanto tempo browser e Cloudflare riusano la risposta già pronta. */
const RESPONSE_TTL_SECONDS = 300;
/** Per quanto tempo si conserva l'ultima lettura riuscita di ogni calendario. */
const SNAPSHOT_TTL_SECONDS = 7 * 24 * 3600;

/**
 * Ultima lettura riuscita di ogni fonte, salvata nella cache di Cloudflare.
 * La chiave è l'impronta SHA-256 dell'indirizzo del feed (mai l'indirizzo) e
 * il contenuto sono soltanto le date occupate.
 */
function snapshotStore(request: Request): SnapshotStore {
  const keyFor = (key: string) => new Request(new URL(`/__ical-cache/${key}`, request.url).toString());
  return {
    async get(key) {
      const hit = await caches.default.match(keyFor(key));
      return hit ? ((await hit.json()) as SourceSnapshot) : null;
    },
    async put(key, snapshot) {
      await caches.default.put(
        keyFor(key),
        new Response(JSON.stringify(snapshot), {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': `public, max-age=${SNAPSHOT_TTL_SECONDS}`,
          },
        }),
      );
    },
  };
}

function json(body: unknown, status: number, maxAge: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': maxAge > 0 ? `public, max-age=${maxAge}` : 'no-store',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  // Stessa risposta per tutti: la chiave ignora eventuali parametri dell'indirizzo.
  const responseKey = new Request(new URL('/api/availability', request.url).toString());
  const ready = await caches.default.match(responseKey);
  if (ready) return ready;

  let feeds;
  try {
    feeds = parseFeedConfig(env.ICAL_FEEDS, roomIds);
  } catch (error) {
    // Il messaggio cita al massimo il nome della camera, mai gli indirizzi dei feed.
    const reason = error instanceof FeedConfigError ? error.message : 'errore imprevisto';
    console.error(`[availability] configurazione dei feed non valida: ${reason}`);
    // Il sito tratta qualsiasi errore come "disponibilità non verificata".
    return json({ error: 'configuration' }, 500, 0);
  }

  const horizon = Number(env.AVAILABILITY_HORIZON_DAYS);
  const payload = await buildAvailability({
    roomIds,
    feeds,
    fetchText: (url) => fetchCalendarText(url),
    store: snapshotStore(request),
    horizonDays: Number.isFinite(horizon) && horizon > 0 ? Math.min(horizon, 730) : undefined,
    log: (event) => {
      // Solo camera, posizione della fonte ed esito: nessun indirizzo, nessun dato degli eventi.
      if (event.outcome !== 'cached') console.log(`[availability] ${JSON.stringify(event)}`);
    },
  });

  const response = json(payload, 200, RESPONSE_TTL_SECONDS);
  context.waitUntil(caches.default.put(responseKey, response.clone()));
  return response;
}
