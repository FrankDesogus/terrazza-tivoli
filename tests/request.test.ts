/**
 * Prove del modulo "Prepara la richiesta" (logica in src/lib/request.ts),
 * con i testi veri in italiano e in inglese.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rooms } from '../src/config/rooms.ts';
import { en } from '../src/i18n/en.ts';
import { it } from '../src/i18n/it.ts';
import { evaluateRequest, type RequestContext, type RequestInput } from '../src/lib/request.ts';

const TODAY = '2026-11-14';

function context(lang: 'it' | 'en'): RequestContext {
  const labels = lang === 'it' ? it.request : en.request;
  return {
    labels,
    locale: lang === 'it' ? 'it-IT' : 'en-GB',
    today: TODAY,
    rooms: rooms.map((room) => ({ id: room.id, name: room.name[lang], guests: room.guests })),
  };
}

const input = (values: Partial<RequestInput>): RequestInput => ({
  roomId: '',
  arrival: '',
  departure: '',
  guests: '2',
  ...values,
});

test('richiesta generica: senza date e senza camera è valida', () => {
  const state = evaluateRequest(input({}), context('it'));
  assert.equal(state.status, 'ready');
  assert.equal(state.message, 'Buongiorno, vorrei chiedere la disponibilità per una camera, per 2 ospiti. Grazie!');
  assert.equal(state.datesText, null);
  assert.deepEqual(state.fields, []);
});

test('richiesta completa: camera, date e ospiti finiscono nel messaggio', () => {
  const state = evaluateRequest(
    input({ roomId: 'tripla-deluxe', arrival: '2026-12-12', departure: '2026-12-15', guests: '3' }),
    context('it'),
  );
  assert.equal(state.status, 'ready');
  assert.equal(
    state.message,
    'Buongiorno, vorrei chiedere la disponibilità per la Tripla Deluxe dal 12 al 15 dicembre 2026 (3 notti), per 3 ospiti. Grazie!',
  );
  assert.equal(state.capacityNote, null);
});

test('stessa richiesta in inglese', () => {
  const state = evaluateRequest(
    input({ roomId: 'tripla-deluxe', arrival: '2026-12-12', departure: '2026-12-15', guests: '3' }),
    context('en'),
  );
  assert.equal(
    state.message,
    'Hello, I would like to ask about availability for the Deluxe Triple from 12 to 15 December 2026 (3 nights), for 3 guests. Thank you!',
  );
});

test('date a cavallo di mese e di anno, una sola notte, un solo ospite', () => {
  const overMonth = evaluateRequest(input({ arrival: '2026-11-29', departure: '2026-12-02' }), context('it'));
  assert.match(overMonth.message ?? '', /dal 29 novembre al 2 dicembre 2026 \(3 notti\)/);
  const overYear = evaluateRequest(input({ arrival: '2026-12-31', departure: '2027-01-01', guests: '1' }), context('it'));
  assert.match(overYear.message ?? '', /dal 31 dicembre 2026 al 1 gennaio 2027 \(1 notte\), per 1 ospite\./);
  const english = evaluateRequest(input({ arrival: '2026-12-31', departure: '2027-01-01', guests: '1' }), context('en'));
  assert.match(english.message ?? '', /from 31 December 2026 to 1 January 2027 \(1 night\), for 1 guest\./);
});

test('una sola data compilata: non viene ignorata, e niente messaggio da inviare', () => {
  const onlyArrival = evaluateRequest(input({ arrival: '2026-12-12' }), context('it'));
  assert.equal(onlyArrival.status, 'incomplete');
  assert.equal(onlyArrival.message, null);
  assert.equal(onlyArrival.datesKind, 'hint');
  assert.equal(onlyArrival.datesText, it.request.hintDeparture);
  assert.deepEqual(onlyArrival.fields, ['departure']);

  const onlyDeparture = evaluateRequest(input({ departure: '2026-12-15' }), context('en'));
  assert.equal(onlyDeparture.status, 'incomplete');
  assert.equal(onlyDeparture.datesText, en.request.hintArrival);
  assert.deepEqual(onlyDeparture.fields, ['arrival']);
});

test('partenza prima dell’arrivo (o lo stesso giorno): richiesta bloccata con errore', () => {
  for (const departure of ['2026-12-10', '2026-12-12']) {
    const state = evaluateRequest(input({ arrival: '2026-12-12', departure }), context('it'));
    assert.equal(state.status, 'invalid');
    assert.equal(state.message, null, 'una richiesta incoerente non deve produrre un messaggio');
    assert.equal(state.datesKind, 'error');
    assert.equal(state.datesText, it.request.errorOrder);
    assert.deepEqual(state.fields, ['departure']);
  }
});

test('arrivo nel passato: richiesta bloccata; oggi è ammesso', () => {
  const past = evaluateRequest(input({ arrival: '2026-11-13', departure: '2026-11-16' }), context('it'));
  assert.equal(past.status, 'invalid');
  assert.equal(past.datesText, it.request.errorPast);
  assert.deepEqual(past.fields, ['arrival']);

  const today = evaluateRequest(input({ arrival: TODAY, departure: '2026-11-16' }), context('it'));
  assert.equal(today.status, 'ready');
});

test('data inesistente: segnalata come non valida', () => {
  const state = evaluateRequest(input({ arrival: '2027-02-30', departure: '2027-03-02' }), context('it'));
  assert.equal(state.status, 'invalid');
  assert.equal(state.datesText, it.request.errorDate);
});

test('numero di ospiti non valido: richiesta bloccata', () => {
  for (const guests of ['0', '-1', '2.5', 'due', '?', '100']) {
    const state = evaluateRequest(input({ guests }), context('it'));
    assert.equal(state.status, 'invalid', `"${guests}" doveva essere rifiutato`);
    assert.equal(state.message, null);
    assert.equal(state.guestsError, it.request.errorGuests);
    assert.deepEqual(state.fields, ['guests']);
  }
});

test('ospiti lasciati vuoti: il messaggio semplicemente non li cita', () => {
  const state = evaluateRequest(input({ guests: '', roomId: 'gialla' }), context('it'));
  assert.equal(state.status, 'ready');
  assert.equal(state.message, 'Buongiorno, vorrei chiedere la disponibilità per la Camera Gialla. Grazie!');
});

test('più ospiti della capienza: il numero NON viene ridotto e compare un avviso con le camere adatte', () => {
  const state = evaluateRequest(input({ roomId: 'bianca', guests: '3' }), context('it'));
  assert.equal(state.status, 'ready', 'l’avviso sulla capienza non blocca la richiesta');
  assert.match(state.message ?? '', /per la Camera Bianca, per 3 ospiti\./, 'il numero scritto dall’utente resta 3');
  assert.equal(
    state.capacityNote,
    'La Camera Bianca ospita fino a 2 persone. Per 3 ospiti sono adatte: Tripla Deluxe, Quadrupla Deluxe.',
  );

  const english = evaluateRequest(input({ roomId: 'bianca', guests: '4' }), context('en'));
  assert.equal(english.capacityNote, 'The White Room sleeps up to 2. For 4 guests these are suitable: Deluxe Quadruple.');
  assert.match(english.message ?? '', /for 4 guests\./);
});

test('gruppo più grande di qualsiasi camera: avviso, non blocco', () => {
  const noRoom = evaluateRequest(input({ guests: '6' }), context('it'));
  assert.equal(noRoom.status, 'ready');
  assert.equal(noRoom.capacityNote, 'Per 6 ospiti servono più camere: ognuna ospita al massimo 4 persone.');
  assert.match(noRoom.message ?? '', /per 6 ospiti\./);

  const withRoom = evaluateRequest(input({ roomId: 'quadrupla-deluxe', guests: '6' }), context('it'));
  assert.equal(
    withRoom.capacityNote,
    'La Quadrupla Deluxe ospita fino a 4 persone. Per 6 ospiti servono più camere: ognuna ospita al massimo 4 persone.',
  );
});

test('capienza rispettata: nessun avviso', () => {
  assert.equal(evaluateRequest(input({ roomId: 'tripla-deluxe', guests: '3' }), context('it')).capacityNote, null);
  assert.equal(evaluateRequest(input({ guests: '4' }), context('it')).capacityNote, null);
});

test('errore sulle date e sugli ospiti insieme: entrambi segnalati, date per prime', () => {
  const state = evaluateRequest(input({ arrival: '2026-12-12', departure: '2026-12-10', guests: '0' }), context('it'));
  assert.equal(state.status, 'invalid');
  assert.deepEqual(state.fields, ['departure', 'guests']);
  assert.ok(state.datesText && state.guestsError);
});

test('traduzioni: stesse chiavi, stessi segnaposto, testi diversi', () => {
  const keys = Object.keys(it.request) as (keyof typeof it.request)[];
  assert.deepEqual(Object.keys(en.request), keys);
  for (const key of keys) {
    const italian = String(it.request[key]);
    const english = String(en.request[key]);
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    assert.deepEqual(placeholders(english), placeholders(italian), `segnaposto diversi in "${key}"`);
    if (key !== 'listJoin') assert.notEqual(english, italian, `"${key}" non è tradotto`);
  }
});
