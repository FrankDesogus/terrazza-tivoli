/**
 * Prova della funzione Cloudflare predisposta, eseguita in Node con una cache
 * finta e con richieste di rete simulate (nessun feed reale, nessuna rete).
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, test } from 'node:test';
import { onRequestGet } from '../functions-predisposte/api/availability.ts';
import { validatePayload } from '../src/lib/availability/client.ts';

const fixture = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

const ROOMS = ['bianca', 'gialla', 'tripla-deluxe', 'quadrupla-deluxe'];
const FEED_OK = 'https://feed-a.example.invalid/cal.ics?s=SEGRETO-1';
const FEED_KO = 'https://feed-b.example.invalid/cal.ics?t=SEGRETO-2';

const globals = globalThis as unknown as Record<string, unknown>;
const realFetch = globalThis.fetch;
let store: Map<string, Response>;
let fetched: string[];
let logged: string[];
const realLog = console.log;
const realError = console.error;

beforeEach(() => {
  store = new Map();
  fetched = [];
  logged = [];
  globals.caches = {
    default: {
      async match(request: Request) {
        return store.get(request.url)?.clone();
      },
      async put(request: Request, response: Response) {
        store.set(request.url, response.clone());
      },
    },
  };
  globals.fetch = async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    fetched.push(url);
    if (url === FEED_OK) return new Response(fixture('tutto-il-giorno.ics'), { status: 200 });
    return new Response('errore', { status: 503 });
  };
  console.log = (...args: unknown[]) => void logged.push(args.join(' '));
  console.error = (...args: unknown[]) => void logged.push(args.join(' '));
});

afterEach(() => {
  globals.fetch = realFetch;
  delete globals.caches;
  console.log = realLog;
  console.error = realError;
});

function context(feeds: unknown) {
  const pending: Promise<unknown>[] = [];
  return {
    pending,
    ctx: {
      request: new Request('https://sito.example.invalid/api/availability?x=1'),
      env: { ICAL_FEEDS: typeof feeds === 'string' ? feeds : JSON.stringify(feeds) },
      waitUntil: (promise: Promise<unknown>) => void pending.push(promise),
    },
  };
}

test('funzione: restituisce solo date, con intestazioni corrette, senza indirizzi dei feed', async () => {
  const { ctx, pending } = context({ bianca: [FEED_OK], gialla: [FEED_KO] });
  const response = await onRequestGet(ctx);
  await Promise.all(pending);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /application\/json/);
  assert.match(response.headers.get('cache-control') ?? '', /max-age=300/);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex');

  const text = await response.text();
  const payload = validatePayload(JSON.parse(text), ROOMS);
  assert.ok(payload);
  assert.equal(payload.kind, 'live');
  assert.equal(payload.rooms.bianca?.status, 'ok');
  assert.ok((payload.rooms.bianca?.busy.length ?? 0) > 0);
  assert.equal(payload.rooms.gialla?.status, 'error'); // feed non raggiungibile
  assert.equal(payload.rooms['tripla-deluxe']?.status, 'unconfigured');

  const everything = [text, ...logged, ...store.keys()].join('\n');
  assert.ok(!/SEGRETO|feed-a|feed-b|FITTIZIO|Reserved/.test(everything), 'indirizzi o dati degli eventi trapelati');
  assert.ok(logged.some((line) => line.includes('"outcome":"failed"') && line.includes('"room":"gialla"')));
});

test('funzione: la seconda richiesta usa la risposta in cache senza ricontattare i portali', async () => {
  const first = context({ bianca: [FEED_OK] });
  await onRequestGet(first.ctx);
  await Promise.all(first.pending);
  const calls = fetched.length;

  const second = context({ bianca: [FEED_OK] });
  const response = await onRequestGet(second.ctx);
  assert.equal(response.status, 200);
  assert.equal(fetched.length, calls);
});

test('funzione: configurazione errata → errore senza dettagli riservati', async () => {
  const { ctx } = context('{ non è json');
  const response = await onRequestGet(ctx);
  assert.equal(response.status, 500);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { error: 'configuration' });
  assert.equal(fetched.length, 0);
});

test('funzione: senza configurazione tutte le camere risultano non collegate', async () => {
  const { ctx, pending } = context('');
  const response = await onRequestGet(ctx);
  await Promise.all(pending);
  const payload = validatePayload(await response.json(), ROOMS);
  assert.deepEqual(
    ROOMS.map((room) => payload?.rooms[room]?.status),
    ['unconfigured', 'unconfigured', 'unconfigured', 'unconfigured'],
  );
});
