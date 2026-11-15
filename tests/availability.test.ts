/**
 * Prove della logica di disponibilità: fusione di più fonti, errori, dati
 * non aggiornati, stato dei giorni, dati dimostrativi.
 * Gli indirizzi dei feed sono finti (dominio .invalid) e non vengono mai contattati.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { errorPayload, loadAvailability, validatePayload } from '../src/lib/availability/client.ts';
import { addDays, addMonths, daysInMonth, todayInRome, weekdayMondayFirst } from '../src/lib/availability/dates.ts';
import { createDemoPayload } from '../src/lib/availability/demo-data.ts';
import { clipRanges, mergeRanges } from '../src/lib/availability/ranges.ts';
import {
  buildAvailability,
  FeedConfigError,
  FeedFetchError,
  parseFeedConfig,
  type SnapshotStore,
  type SourceLogEvent,
  type SourceSnapshot,
} from '../src/lib/availability/server.ts';
import { dayStatus } from '../src/lib/availability/status.ts';

const fixture = (name: string) =>
  readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

const ROOMS = ['bianca', 'gialla', 'tripla-deluxe', 'quadrupla-deluxe'] as const;
const FEED_A = 'https://feed-a.example.invalid/calendario.ics?token=SEGRETO-A';
const FEED_B = 'https://feed-b.example.invalid/export?t=SEGRETO-B';
const NOW = new Date('2026-12-20T09:00:00Z');

function memoryStore(): SnapshotStore & { data: Map<string, SourceSnapshot> } {
  const data = new Map<string, SourceSnapshot>();
  return {
    data,
    async get(key) {
      return data.get(key) ?? null;
    },
    async put(key, snapshot) {
      data.set(key, snapshot);
    },
  };
}

// ───────────────────────── date ─────────────────────────

test('date: calcoli indipendenti dall’ora legale', () => {
  assert.equal(addDays('2027-03-27', 2), '2027-03-29');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addMonths('2026-11-13', 2), '2027-01-01');
  assert.equal(addMonths('2027-01-15', -1), '2026-12-01');
  assert.equal(daysInMonth('2028-02-01'), 29);
  assert.equal(weekdayMondayFirst('2026-11-13'), 4); // venerdì
});

test('date: "oggi" è calcolato nel fuso di Roma', () => {
  // 23:30 UTC del 31 dicembre è già il 1° gennaio a Roma
  assert.equal(todayInRome(new Date('2026-12-31T23:30:00Z')), '2027-01-01');
  // 22:30 UTC del 30 giugno (ora legale, UTC+2) è già il 1° luglio a Roma
  assert.equal(todayInRome(new Date('2027-06-30T22:30:00Z')), '2027-07-01');
});

// ───────────────────────── intervalli ─────────────────────────

test('intervalli: fusione di sovrapposti e adiacenti, anche in disordine', () => {
  assert.deepEqual(
    mergeRanges([
      ['2027-01-10', '2027-01-12'],
      ['2027-01-01', '2027-01-03'],
      ['2027-01-03', '2027-01-05'],
      ['2027-01-11', '2027-01-15'],
      ['2027-02-01', '2027-02-01'], // vuoto: scartato
    ]),
    [
      ['2027-01-01', '2027-01-05'],
      ['2027-01-10', '2027-01-15'],
    ],
  );
  assert.deepEqual(clipRanges([['2026-12-01', '2027-01-10']], '2026-12-20', '2027-01-05'), [
    ['2026-12-20', '2027-01-05'],
  ]);
});

// ───────────────────────── configurazione dei feed ─────────────────────────

test('configurazione: accetta solo camere note e indirizzi https', () => {
  assert.deepEqual(parseFeedConfig(undefined, ROOMS), {});
  assert.deepEqual(parseFeedConfig('  ', ROOMS), {});
  assert.deepEqual(parseFeedConfig(JSON.stringify({ bianca: [FEED_A, FEED_B] }), ROOMS), {
    bianca: [FEED_A, FEED_B],
  });
  assert.throws(() => parseFeedConfig('{non json', ROOMS), FeedConfigError);
  assert.throws(() => parseFeedConfig(JSON.stringify({ suite: [FEED_A] }), ROOMS), FeedConfigError);
  assert.throws(
    () => parseFeedConfig(JSON.stringify({ bianca: ['http://insicuro.example.invalid/a.ics'] }), ROOMS),
    FeedConfigError,
  );
  // http è accettato solo verso il proprio computer, per le prove in locale
  assert.deepEqual(parseFeedConfig(JSON.stringify({ gialla: ['http://127.0.0.1:8788/prova.ics'] }), ROOMS), {
    gialla: ['http://127.0.0.1:8788/prova.ics'],
  });
});

test('configurazione: i messaggi d’errore non contengono gli indirizzi', () => {
  try {
    parseFeedConfig(JSON.stringify({ bianca: ['ftp://feed.example.invalid/SEGRETO.ics'] }), ROOMS);
    assert.fail('doveva sollevare un errore');
  } catch (error) {
    assert.ok(error instanceof FeedConfigError);
    assert.ok(!/SEGRETO|example\.invalid/.test(error.message));
  }
});

// ───────────────────────── costruzione della risposta ─────────────────────────

test('più fonti per la stessa camera vengono fuse; le altre camere restano non collegate', async () => {
  const store = memoryStore();
  const payload = await buildAvailability({
    roomIds: ROOMS,
    feeds: { bianca: [FEED_A, FEED_B] },
    fetchText: async (url) => fixture(url === FEED_A ? 'tutto-il-giorno.ics' : 'seconda-fonte.ics'),
    store,
    now: NOW,
  });

  assert.equal(payload.kind, 'live');
  assert.equal(payload.rooms.bianca?.status, 'ok');
  assert.equal(payload.rooms.bianca?.sources, 2);
  assert.equal(payload.rooms.bianca?.lastSuccess, NOW.toISOString());
  assert.equal(payload.rooms.bianca?.knownUntil, '2027-12-20');
  assert.deepEqual(payload.rooms.bianca?.busy, [
    ['2026-12-24', '2026-12-31'], // 24→29 (fonte A) + 26→31 (fonte B)
    ['2027-01-05', '2027-01-06'],
    ['2027-01-10', '2027-01-13'],
    ['2027-02-10', '2027-02-12'],
    ['2027-03-01', '2027-03-02'],
    ['2027-04-01', '2027-04-04'],
  ]);
  assert.equal(payload.rooms.gialla?.status, 'unconfigured');
  assert.equal(payload.rooms.gialla?.knownUntil, null);
});

test('la risposta e la cache non contengono mai gli indirizzi dei feed', async () => {
  const store = memoryStore();
  const logs: SourceLogEvent[] = [];
  const payload = await buildAvailability({
    roomIds: ROOMS,
    feeds: { bianca: [FEED_A], gialla: [FEED_B] },
    fetchText: async (url) => {
      if (url === FEED_B) throw new FeedFetchError('http');
      return fixture('tutto-il-giorno.ics');
    },
    store,
    now: NOW,
    log: (event) => logs.push(event),
  });

  const everything = JSON.stringify({ payload, logs, cacheKeys: [...store.data.keys()], cache: [...store.data.values()] });
  assert.ok(!/SEGRETO|example\.invalid|token=|FITTIZIO/.test(everything));
  assert.ok([...store.data.keys()].every((key) => /^[0-9a-f]{64}$/.test(key)));
});

test('fonte mai letta con successo: la camera è in errore e nessuna data risulta disponibile', async () => {
  const logs: SourceLogEvent[] = [];
  const payload = await buildAvailability({
    roomIds: ROOMS,
    feeds: { bianca: [FEED_A, FEED_B] },
    fetchText: async (url) => {
      if (url === FEED_B) throw new FeedFetchError('timeout');
      return fixture('tutto-il-giorno.ics');
    },
    store: memoryStore(),
    now: NOW,
    log: (event) => logs.push(event),
  });

  const room = payload.rooms.bianca;
  assert.equal(room?.status, 'error');
  assert.equal(room?.knownUntil, null);
  // Le notti note come occupate restano occupate…
  assert.equal(dayStatus(room, '2026-12-25', '2026-12-20'), 'busy');
  // …ma una data senza prenotazioni note NON viene mostrata come disponibile.
  assert.equal(dayStatus(room, '2026-12-22', '2026-12-20'), 'unknown');
  assert.deepEqual(
    logs.find((event) => event.outcome === 'failed'),
    { room: 'bianca', source: 1, outcome: 'failed', reason: 'timeout' },
  );
});

test('una risposta che non è un calendario viene trattata come errore', async () => {
  const payload = await buildAvailability({
    roomIds: ROOMS,
    feeds: { gialla: [FEED_A] },
    fetchText: async () => fixture('non-calendario.html'),
    store: memoryStore(),
    now: NOW,
  });
  assert.equal(payload.rooms.gialla?.status, 'error');
  assert.equal(dayStatus(payload.rooms.gialla, '2027-01-15', '2026-12-20'), 'unknown');
});

test('feed non disponibile: si usa l’ultima lettura riuscita e si indica quando è avvenuta', async () => {
  const store = memoryStore();
  const base = {
    roomIds: ROOMS,
    feeds: { bianca: [FEED_A] },
    store,
  };

  // 1) prima lettura riuscita
  await buildAvailability({ ...base, now: NOW, fetchText: async () => fixture('tutto-il-giorno.ics') });

  // 2) due ore dopo il portale non risponde: dati ancora validi, data dell'ultima lettura invariata
  const twoHoursLater = new Date(NOW.getTime() + 2 * 3600_000);
  const logs: SourceLogEvent[] = [];
  const recent = await buildAvailability({
    ...base,
    now: twoHoursLater,
    fetchText: async () => {
      throw new FeedFetchError('http');
    },
    log: (event) => logs.push(event),
  });
  assert.equal(recent.rooms.bianca?.status, 'ok');
  assert.equal(recent.rooms.bianca?.lastSuccess, NOW.toISOString());
  assert.equal(logs[0]?.outcome, 'fallback');

  // 3) il giorno dopo il portale non risponde ancora: dati "non aggiornati"
  const nextDay = new Date(NOW.getTime() + 26 * 3600_000);
  const stale = await buildAvailability({
    ...base,
    now: nextDay,
    fetchText: async () => {
      throw new FeedFetchError('network');
    },
  });
  const room = stale.rooms.bianca;
  assert.equal(room?.status, 'stale');
  assert.equal(room?.lastSuccess, NOW.toISOString());
  const today = todayInRome(nextDay);
  assert.equal(dayStatus(room, '2026-12-25', today), 'busy');
  assert.equal(dayStatus(room, '2026-12-22', today), 'unknown');
});

test('una lettura recente viene riusata senza contattare di nuovo il portale', async () => {
  const store = memoryStore();
  let calls = 0;
  const fetchText = async () => {
    calls++;
    return fixture('tutto-il-giorno.ics');
  };
  const base = { roomIds: ROOMS, feeds: { bianca: [FEED_A] }, store, fetchText };
  await buildAvailability({ ...base, now: NOW });
  await buildAvailability({ ...base, now: new Date(NOW.getTime() + 10 * 60_000) });
  assert.equal(calls, 1);
  await buildAvailability({ ...base, now: new Date(NOW.getTime() + 45 * 60_000) });
  assert.equal(calls, 2);
});

test('lo storico non viene esposto: le notti passate sono escluse dalla risposta', async () => {
  const later = new Date('2027-01-11T12:00:00Z');
  const payload = await buildAvailability({
    roomIds: ROOMS,
    feeds: { bianca: [FEED_A] },
    fetchText: async () => fixture('tutto-il-giorno.ics'),
    store: memoryStore(),
    now: later,
  });
  assert.deepEqual(payload.rooms.bianca?.busy, [
    ['2027-01-11', '2027-01-13'],
    ['2027-02-10', '2027-02-12'],
    ['2027-03-01', '2027-03-02'],
  ]);
});

// ───────────────────────── stato dei giorni ─────────────────────────

test('stato dei giorni: disponibile solo con dati completi e aggiornati', () => {
  const today = '2026-12-20';
  const ok = {
    status: 'ok' as const,
    busy: [['2026-12-24', '2026-12-27']] as [string, string][],
    lastSuccess: NOW.toISOString(),
    knownUntil: '2027-06-01',
    sources: 1,
  };
  assert.equal(dayStatus(ok, '2026-12-19', today), 'past');
  assert.equal(dayStatus(ok, '2026-12-23', today), 'free');
  assert.equal(dayStatus(ok, '2026-12-24', today), 'busy');
  assert.equal(dayStatus(ok, '2026-12-26', today), 'busy');
  assert.equal(dayStatus(ok, '2026-12-27', today), 'free'); // giorno di partenza: la notte è libera
  assert.equal(dayStatus(ok, '2027-06-01', today), 'unknown'); // oltre l'orizzonte coperto
  assert.equal(dayStatus(undefined, '2026-12-23', today), 'unknown');
  assert.equal(dayStatus({ ...ok, status: 'stale' }, '2026-12-23', today), 'unknown');
  assert.equal(dayStatus({ ...ok, status: 'unconfigured', busy: [] }, '2026-12-23', today), 'unknown');
});

// ───────────────────────── lato browser ─────────────────────────

test('browser: una risposta malformata non produce date disponibili', async () => {
  assert.equal(validatePayload(null, ROOMS), null);
  assert.equal(validatePayload({ version: 2, kind: 'live', rooms: {} }, ROOMS), null);

  const partial = validatePayload(
    {
      version: 1,
      kind: 'live',
      generatedAt: NOW.toISOString(),
      rooms: {
        bianca: { status: 'ok', busy: [['2026-12-24', '2026-12-27']], lastSuccess: NOW.toISOString(), knownUntil: '2027-12-20', sources: 1 },
        gialla: { status: 'ok', busy: [['2026-12-27', '2026-12-24']], lastSuccess: null, knownUntil: null, sources: 1 },
      },
    },
    ROOMS,
  );
  assert.equal(partial?.rooms.bianca?.status, 'ok');
  assert.equal(partial?.rooms.gialla?.status, 'error'); // intervallo rovesciato
  assert.equal(partial?.rooms['tripla-deluxe']?.status, 'error'); // camera mancante

  const config = {
    source: 'api' as const,
    endpoint: '/api/availability',
    roomIds: ROOMS,
    demoUnconfigured: [],
    demoKnownDays: 270,
    timeoutMs: 50,
  };
  const failing = await loadAvailability(config, (async () => {
    throw new Error('rete assente');
  }) as unknown as typeof fetch);
  assert.deepEqual(
    Object.values(failing.rooms).map((room) => room.status),
    ['error', 'error', 'error', 'error'],
  );

  const html = await loadAvailability(config, (async () =>
    new Response('<html>errore</html>', { status: 200 })) as unknown as typeof fetch);
  assert.equal(html.rooms.bianca?.status, 'error');

  assert.equal(errorPayload(ROOMS).rooms.gialla?.status, 'error');
});

// ───────────────────────── dati dimostrativi ─────────────────────────

test('dati dimostrativi: stabili, etichettati come demo e con tutti gli stati', () => {
  const now = new Date('2026-11-13T10:00:00Z');
  const options = { unconfigured: ['quadrupla-deluxe'], knownDays: 270 };
  const first = createDemoPayload(ROOMS, options, now);
  const second = createDemoPayload(ROOMS, options, new Date('2026-11-20T18:00:00Z'));

  assert.equal(first.kind, 'demo');
  // stessi soggiorni simulati per tutto il mese (cambia solo la finestra "nota")
  assert.deepEqual(first.rooms.bianca?.busy.slice(0, 5), second.rooms.bianca?.busy.slice(0, 5));
  assert.notDeepEqual(first.rooms.bianca?.busy, first.rooms.gialla?.busy);

  assert.equal(first.rooms['quadrupla-deluxe']?.status, 'unconfigured');
  assert.equal(first.rooms.bianca?.lastSuccess, null);
  assert.equal(first.rooms.bianca?.knownUntil, '2027-08-10');

  const today = todayInRome(now);
  const statuses = new Set<string>();
  for (let offset = 0; offset < 365; offset++) {
    statuses.add(dayStatus(first.rooms.bianca, addDays(today, offset), today));
  }
  assert.deepEqual([...statuses].sort(), ['busy', 'free', 'unknown']);

  const days = 120;
  let busy = 0;
  for (let offset = 0; offset < days; offset++) {
    if (dayStatus(first.rooms.gialla, addDays(today, offset), today) === 'busy') busy++;
  }
  assert.ok(busy > days * 0.25 && busy < days * 0.85, `occupazione simulata poco credibile: ${busy}/${days}`);
});
