/**
 * Funzioni sulle date, indipendenti dal fuso del dispositivo.
 * Le date di calendario sono stringhe "AAAA-MM-GG" e i calcoli passano
 * sempre da UTC, così l'ora legale non può spostare un giorno.
 */
import type { IsoDate } from './types.ts';

export const PROPERTY_TIMEZONE = 'Europe/Rome';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

function pad(value: number, length = 2): string {
  return String(value).padStart(length, '0');
}

export function toIso(year: number, month: number, day: number): IsoDate {
  return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
}

export function parseIso(date: IsoDate): { year: number; month: number; day: number } {
  const match = ISO_DATE.exec(date);
  if (!match) throw new RangeError(`Data non valida: ${date}`);
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
}

/** Vero solo per date realmente esistenti (rifiuta ad es. 2026-02-30). */
export function isIsoDate(value: unknown): value is IsoDate {
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
  const { year, month, day } = parseIso(value);
  const check = new Date(Date.UTC(year, month - 1, day));
  return (
    check.getUTCFullYear() === year && check.getUTCMonth() === month - 1 && check.getUTCDate() === day
  );
}

function toUtcMs(date: IsoDate): number {
  const { year, month, day } = parseIso(date);
  return Date.UTC(year, month - 1, day);
}

function fromUtcMs(ms: number): IsoDate {
  const d = new Date(ms);
  return toIso(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

export function addDays(date: IsoDate, days: number): IsoDate {
  return fromUtcMs(toUtcMs(date) + days * DAY_MS);
}

/** Giorni da `from` a `to` (positivo se `to` è successiva). */
export function diffDays(from: IsoDate, to: IsoDate): number {
  return Math.round((toUtcMs(to) - toUtcMs(from)) / DAY_MS);
}

export function firstOfMonth(date: IsoDate): IsoDate {
  const { year, month } = parseIso(date);
  return toIso(year, month, 1);
}

/** Primo giorno del mese che dista `months` mesi da quello di `date`. */
export function addMonths(date: IsoDate, months: number): IsoDate {
  const { year, month } = parseIso(date);
  const index = year * 12 + (month - 1) + months;
  return toIso(Math.floor(index / 12), (((index % 12) + 12) % 12) + 1, 1);
}

export function daysInMonth(date: IsoDate): number {
  const { year, month } = parseIso(date);
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Giorno della settimana con lunedì = 0 … domenica = 6. */
export function weekdayMondayFirst(date: IsoDate): number {
  return (new Date(toUtcMs(date)).getUTCDay() + 6) % 7;
}

/** Mezzogiorno UTC del giorno indicato: comodo per formattare la data con Intl senza slittamenti. */
export function toNoonUtc(date: IsoDate): Date {
  return new Date(toUtcMs(date) + DAY_MS / 2);
}

interface ZonedParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

function partsInTimeZone(instant: Date, timeZone: string): ZonedParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const out: Record<string, number> = {};
  for (const part of formatter.formatToParts(instant)) {
    if (part.type !== 'literal') out[part.type] = Number(part.value);
  }
  return {
    year: out.year ?? 0,
    month: out.month ?? 1,
    day: out.day ?? 1,
    hour: out.hour ?? 0,
    minute: out.minute ?? 0,
    second: out.second ?? 0,
  };
}

/** Data di calendario di un istante in un certo fuso orario. */
export function dateInTimeZone(instant: Date, timeZone: string = PROPERTY_TIMEZONE): IsoDate {
  const p = partsInTimeZone(instant, timeZone);
  return toIso(p.year, p.month, p.day);
}

export function todayInRome(now: Date = new Date()): IsoDate {
  return dateInTimeZone(now, PROPERTY_TIMEZONE);
}

/**
 * Converte un orario "da orologio" di un fuso (es. 15:00 a Roma) nell'istante
 * corrispondente. Usa Intl, quindi tiene conto dell'ora legale.
 */
export function zonedTimeToInstant(
  wall: { year: number; month: number; day: number; hour: number; minute: number; second: number },
  timeZone: string,
): Date {
  const wallAsUtc = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, wall.second);
  let ts = wallAsUtc;
  // Due passaggi bastano: il secondo corregge i casi a cavallo del cambio d'ora.
  for (let i = 0; i < 2; i++) {
    const p = partsInTimeZone(new Date(ts), timeZone);
    const shownAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const offset = shownAsUtc - ts;
    ts = wallAsUtc - offset;
  }
  return new Date(ts);
}
