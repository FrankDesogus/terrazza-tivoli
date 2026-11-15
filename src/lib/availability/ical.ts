/**
 * LETTURA DI UN CALENDARIO iCal (.ics)
 * ------------------------------------------------------------------
 * Estrae da un feed iCal SOLO le notti occupate. Non legge mai titolo,
 * descrizione, partecipanti o altri campi che possono contenere dati
 * personali degli ospiti: di ogni evento vengono considerati soltanto
 * DTSTART, DTEND, DURATION, STATUS, TRANSP e la presenza di RRULE.
 *
 * Regole applicate (RFC 5545 + uso tipico dei portali di prenotazione):
 *  - eventi "tutto il giorno" (VALUE=DATE): DTEND è ESCLUSO, cioè è il giorno
 *    del check-out. Un evento 24→27 dicembre occupa le notti del 24, 25 e 26;
 *  - senza DTEND né DURATION un evento "tutto il giorno" dura un giorno;
 *  - eventi con orario: vengono riportati al fuso della struttura
 *    (Europe/Rome). Il giorno di fine è trattato come giorno di partenza,
 *    quindi non occupa la notte; un evento occupa sempre almeno una notte;
 *  - orari con "Z" sono UTC, con TZID sono nel fuso indicato, senza nulla
 *    ("floating") sono interpretati nel fuso della struttura;
 *  - eventi annullati (STATUS:CANCELLED) o trasparenti (TRANSP:TRANSPARENT)
 *    non occupano date;
 *  - eventi ricorrenti (RRULE): viene considerata solo la prima occorrenza e
 *    l'evento viene conteggiato in `skipped.recurring`, così chi gestisce la
 *    funzione può accorgersene. Per bloccare date usare eventi singoli.
 *
 * Se il testo non è un calendario (pagina d'errore, HTML, risposta vuota)
 * viene sollevato IcsFormatError: un feed illeggibile non deve mai essere
 * scambiato per "nessuna prenotazione".
 */
import { addDays, dateInTimeZone, isIsoDate, PROPERTY_TIMEZONE, toIso, zonedTimeToInstant } from './dates.ts';
import { mergeRanges } from './ranges.ts';
import type { BusyRange, IsoDate } from './types.ts';

export class IcsFormatError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'IcsFormatError';
  }
}

export interface IcsParseResult {
  /** Notti occupate, già ordinate e fuse. */
  busy: BusyRange[];
  /** Eventi che occupano date. */
  events: number;
  skipped: {
    cancelled: number;
    transparent: number;
    /** Eventi senza data di inizio leggibile. */
    invalid: number;
    /** Eventi ricorrenti: considerata solo la prima occorrenza. */
    recurring: number;
  };
}

interface Property {
  name: string;
  params: Record<string, string>;
  value: string;
}

interface WallTime {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

type ParsedMoment =
  | { kind: 'date'; date: IsoDate }
  | { kind: 'datetime'; date: IsoDate; instant: Date };

const DATE_ONLY = /^(\d{4})(\d{2})(\d{2})$/;
const DATE_TIME = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/;
const DURATION = /^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/;

/** Ricompone le righe spezzate ("folding"): una riga che inizia con spazio o tab continua la precedente. */
function unfold(text: string): string[] {
  return text
    .replace(/^﻿/, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\n[ \t]/g, '')
    .split('\n');
}

function parseProperty(line: string): Property | null {
  let inQuotes = false;
  let colon = -1;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') inQuotes = !inQuotes;
    else if (ch === ':' && !inQuotes) {
      colon = i;
      break;
    }
  }
  if (colon <= 0) return null;

  const head = line.slice(0, colon);
  const value = line.slice(colon + 1).trim();

  const segments: string[] = [];
  let current = '';
  inQuotes = false;
  for (const ch of head) {
    if (ch === '"') {
      inQuotes = !inQuotes;
      current += ch;
    } else if (ch === ';' && !inQuotes) {
      segments.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  segments.push(current);

  const name = (segments[0] ?? '').trim().toUpperCase();
  if (!name) return null;

  const params: Record<string, string> = {};
  for (const segment of segments.slice(1)) {
    const eq = segment.indexOf('=');
    if (eq <= 0) continue;
    params[segment.slice(0, eq).trim().toUpperCase()] = segment
      .slice(eq + 1)
      .trim()
      .replace(/^"(.*)"$/, '$1');
  }
  return { name, params, value };
}

function parseMoment(prop: Property, propertyTimeZone: string): ParsedMoment | null {
  const dateMatch = DATE_ONLY.exec(prop.value);
  if (dateMatch) {
    const date = toIso(Number(dateMatch[1]), Number(dateMatch[2]), Number(dateMatch[3]));
    return isIsoDate(date) ? { kind: 'date', date } : null;
  }

  const match = DATE_TIME.exec(prop.value);
  if (!match) return null;

  const wall: WallTime = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4]),
    minute: Number(match[5]),
    second: Number(match[6]),
  };
  if (!isIsoDate(toIso(wall.year, wall.month, wall.day))) return null;
  if (wall.hour > 23 || wall.minute > 59 || wall.second > 60) return null;

  let instant: Date;
  if (match[7] === 'Z') {
    instant = new Date(Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, wall.second));
  } else {
    const zone = prop.params.TZID || propertyTimeZone;
    try {
      instant = zonedTimeToInstant(wall, zone);
    } catch {
      // Fuso sconosciuto al sistema: si usa quello della struttura.
      instant = zonedTimeToInstant(wall, propertyTimeZone);
    }
  }
  return { kind: 'datetime', date: dateInTimeZone(instant, propertyTimeZone), instant };
}

/** Durata in millisecondi, oppure null se non leggibile o negativa. */
function parseDuration(value: string): number | null {
  const match = DURATION.exec(value.trim());
  if (!match || match[1] === '-') return null;
  const weeks = Number(match[2] ?? 0);
  const days = Number(match[3] ?? 0);
  const hours = Number(match[4] ?? 0);
  const minutes = Number(match[5] ?? 0);
  const seconds = Number(match[6] ?? 0);
  const total = ((weeks * 7 + days) * 24 * 3600 + hours * 3600 + minutes * 60 + seconds) * 1000;
  return total > 0 ? total : null;
}

interface RawEvent {
  start?: Property;
  end?: Property;
  duration?: string;
  status?: string;
  transp?: string;
  recurring: boolean;
}

function eventToRange(event: RawEvent, timeZone: string): BusyRange | null {
  if (!event.start) return null;
  const start = parseMoment(event.start, timeZone);
  if (!start) return null;

  let end: IsoDate | null = null;

  if (event.end) {
    const parsedEnd = parseMoment(event.end, timeZone);
    if (parsedEnd) end = parsedEnd.date;
  } else if (event.duration) {
    const ms = parseDuration(event.duration);
    if (ms !== null) {
      if (start.kind === 'date') {
        end = addDays(start.date, Math.max(1, Math.ceil(ms / 86_400_000)));
      } else {
        end = dateInTimeZone(new Date(start.instant.getTime() + ms), timeZone);
      }
    }
  }

  // Nessuna fine leggibile, oppure fine non successiva all'inizio: almeno una notte.
  if (!end || end <= start.date) end = addDays(start.date, 1);
  return [start.date, end];
}

export function parseIcs(text: string, options: { timeZone?: string } = {}): IcsParseResult {
  const timeZone = options.timeZone ?? PROPERTY_TIMEZONE;

  if (typeof text !== 'string' || !/^\s*﻿?\s*BEGIN:VCALENDAR/i.test(text)) {
    throw new IcsFormatError('Il contenuto non è un calendario iCal (manca BEGIN:VCALENDAR).');
  }

  const lines = unfold(text);
  const stack: string[] = [];
  let current: RawEvent | null = null;
  let sawEnd = false;

  const ranges: BusyRange[] = [];
  const result: IcsParseResult = {
    busy: [],
    events: 0,
    skipped: { cancelled: 0, transparent: 0, invalid: 0, recurring: 0 },
  };

  for (const line of lines) {
    if (!line.trim()) continue;
    const prop = parseProperty(line);
    if (!prop) continue;

    if (prop.name === 'BEGIN') {
      const component = prop.value.toUpperCase();
      stack.push(component);
      if (component === 'VEVENT' && stack.length === 2) current = { recurring: false };
      continue;
    }

    if (prop.name === 'END') {
      const component = prop.value.toUpperCase();
      if (component === 'VCALENDAR') sawEnd = true;
      if (component === 'VEVENT' && current && stack.length === 2) {
        if (current.status === 'CANCELLED') {
          result.skipped.cancelled++;
        } else if (current.transp === 'TRANSPARENT') {
          result.skipped.transparent++;
        } else {
          const range = eventToRange(current, timeZone);
          if (range) {
            ranges.push(range);
            result.events++;
            if (current.recurring) result.skipped.recurring++;
          } else {
            result.skipped.invalid++;
          }
        }
        current = null;
      }
      const index = stack.lastIndexOf(component);
      if (index !== -1) stack.length = index;
      continue;
    }

    // Solo le proprietà dirette dell'evento (non quelle di VALARM o altri blocchi annidati).
    if (!current || stack.length !== 2) continue;

    switch (prop.name) {
      case 'DTSTART':
        current.start = prop;
        break;
      case 'DTEND':
        current.end = prop;
        break;
      case 'DURATION':
        current.duration = prop.value;
        break;
      case 'STATUS':
        current.status = prop.value.toUpperCase();
        break;
      case 'TRANSP':
        current.transp = prop.value.toUpperCase();
        break;
      case 'RRULE':
      case 'RDATE':
        current.recurring = true;
        break;
      default:
        // Tutti gli altri campi (SUMMARY, DESCRIPTION, ATTENDEE, …) vengono ignorati di proposito.
        break;
    }
  }

  if (!sawEnd) {
    throw new IcsFormatError('Calendario iCal incompleto (manca END:VCALENDAR).');
  }

  result.busy = mergeRanges(ranges);
  return result;
}
