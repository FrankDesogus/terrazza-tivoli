/**
 * Prove del lettore iCal su calendari SINTETICI (tests/fixtures).
 * Nessun feed reale: i file sono scritti a mano per coprire i casi richiesti.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { IcsFormatError, parseIcs } from '../src/lib/availability/ical.ts';

const fixture = (name: string) =>
  readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

test('eventi di un’intera giornata: la data finale è esclusa', () => {
  const result = parseIcs(fixture('tutto-il-giorno.ics'));
  assert.deepEqual(result.busy, [
    // 24→27 e 27→29 dicembre sono adiacenti e vengono fusi: notti dal 24 al 28 comprese
    ['2026-12-24', '2026-12-29'],
    // senza DTEND: un solo giorno
    ['2027-01-05', '2027-01-06'],
    // DURATION:P3D
    ['2027-01-10', '2027-01-13'],
    // data senza parametro VALUE=DATE
    ['2027-02-10', '2027-02-12'],
    // evento ricorrente: solo la prima occorrenza
    ['2027-03-01', '2027-03-02'],
  ]);
  assert.equal(result.events, 6);
  assert.deepEqual(result.skipped, { cancelled: 1, transparent: 1, invalid: 1, recurring: 1 });
});

test('le proprietà dei blocchi annidati (VALARM) non alterano l’evento', () => {
  const result = parseIcs(fixture('tutto-il-giorno.ics'));
  // Il VALARM del primo evento contiene un DTSTART al 1° gennaio 2027: non deve creare occupazioni.
  assert.ok(!result.busy.some(([start]) => start === '2027-01-01'));
});

test('il risultato contiene solo date: nessun testo degli eventi', () => {
  const serialised = JSON.stringify(parseIcs(fixture('tutto-il-giorno.ics')));
  assert.ok(!/FITTIZIO|Telefono|Reserved|example\.invalid/i.test(serialised));
});

test('eventi con orario: conversione nel fuso Europe/Rome', () => {
  const result = parseIcs(fixture('con-orari.ics'));
  assert.deepEqual(result.busy, [
    // 23:00 UTC del 24 dicembre = mezzanotte del 25 a Roma
    ['2026-12-25', '2026-12-26'],
    // orario locale di Roma: check-in il 10, partenza il 13 mattina
    ['2027-01-10', '2027-01-13'],
    // 20:00 di New York del 1° febbraio = 02:00 del 2 febbraio a Roma
    ['2027-02-02', '2027-02-03'],
    // evento di poche ore senza fuso: occupa comunque la notte
    ['2027-02-20', '2027-02-21'],
    // 22:30 UTC del 28 marzo 2027, a ora legale già iniziata = 00:30 del 29 a Roma
    ['2027-03-29', '2027-03-30'],
    // fuso sconosciuto: si usa quello della struttura
    ['2027-04-10', '2027-04-12'],
  ]);
  assert.equal(result.events, 6);
});

test('un calendario valido ma vuoto non ha notti occupate', () => {
  const result = parseIcs(fixture('vuoto.ics'));
  assert.deepEqual(result.busy, []);
  assert.equal(result.events, 0);
});

test('una pagina HTML non viene scambiata per "nessuna prenotazione"', () => {
  assert.throws(() => parseIcs(fixture('non-calendario.html')), IcsFormatError);
  assert.throws(() => parseIcs(''), IcsFormatError);
});

test('un calendario troncato viene rifiutato', () => {
  assert.throws(() => parseIcs(fixture('troncato.ics')), IcsFormatError);
});

test('righe con fine riga CRLF e righe spezzate vengono ricomposte', () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'BEGIN:VEVENT',
    'DTSTART;VALUE=DA',
    ' TE:20270601',
    'DTEND;VALUE=DATE:2027',
    '\t0604',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  assert.deepEqual(parseIcs(ics).busy, [['2027-06-01', '2027-06-04']]);
});

test('fine precedente all’inizio: l’evento occupa comunque una notte', () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'BEGIN:VEVENT',
    'DTSTART;VALUE=DATE:20270710',
    'DTEND;VALUE=DATE:20270705',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\n');
  assert.deepEqual(parseIcs(ics).busy, [['2027-07-10', '2027-07-11']]);
});
