/**
 * LOGICA DEL MODULO "PREPARA LA RICHIESTA"
 * ------------------------------------------------------------------
 * Funzione pura (niente browser): riceve ciò che l'utente ha inserito e dice
 * se la richiesta è pronta, incompleta o non valida, con i messaggi da
 * mostrare. È usata da src/scripts/request.ts ed è provata da `npm test`.
 *
 * Principi:
 *  - ciò che l'utente scrive NON viene mai modificato in silenzio (il numero
 *    di ospiti non viene ridotto alla capienza della camera: compare un avviso);
 *  - una richiesta incoerente non produce alcun messaggio da inviare o copiare;
 *  - le date possono mancare entrambe (richiesta generica), ma una sola data
 *    compilata viene segnalata, non ignorata.
 */
import { diffDays, isIsoDate, parseIso, toNoonUtc } from './availability/dates.ts';
import type { IsoDate } from './availability/types.ts';

export interface RequestRoom {
  id: string;
  name: string;
  /** Capienza massima. */
  guests: number;
}

export interface RequestLabels {
  msgIntro: string;
  msgRoom: string;
  msgAnyRoom: string;
  msgDates: string;
  msgNight: string;
  msgNights: string;
  msgGuest: string;
  msgGuests: string;
  msgEnd: string;
  hintArrival: string;
  hintDeparture: string;
  errorOrder: string;
  errorPast: string;
  errorDate: string;
  errorGuests: string;
  noteCapacity: string;
  noteSuitable: string;
  noteSeveral: string;
  listJoin: string;
}

export interface RequestInput {
  /** Identificativo della camera, oppure '' per "nessuna preferenza". */
  roomId: string;
  arrival: string;
  departure: string;
  /** Testo del campo ospiti, così come è stato scritto. */
  guests: string;
}

export interface RequestContext {
  rooms: readonly RequestRoom[];
  labels: RequestLabels;
  /** Es. 'it-IT' oppure 'en-GB'. */
  locale: string;
  /** Oggi nel fuso della struttura (Europe/Rome). */
  today: IsoDate;
}

export type RequestField = 'arrival' | 'departure' | 'guests';

export interface RequestState {
  /**
   * ready      → `message` è pronto per essere inviato o copiato
   * incomplete → manca qualcosa (es. una sola data): niente messaggio
   * invalid    → dati incoerenti: niente messaggio
   */
  status: 'ready' | 'incomplete' | 'invalid';
  message: string | null;
  /** Testo da mostrare accanto alle date. */
  datesText: string | null;
  /** 'hint' = invito a completare; 'error' = dato sbagliato. */
  datesKind: 'hint' | 'error' | null;
  /** Errore bloccante sul numero di ospiti. */
  guestsError: string | null;
  /** Avviso NON bloccante: capienza della camera scelta inferiore agli ospiti indicati. */
  capacityNote: string | null;
  /** Campi da segnalare (il primo è quello su cui portare il focus). */
  fields: RequestField[];
}

const MAX_GUESTS = 99;

function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

function formatRange(from: IsoDate, to: IsoDate, locale: string): { from: string; to: string } {
  const full = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const a = parseIso(from);
  const b = parseIso(to);
  let first: string;
  if (a.year === b.year && a.month === b.month) {
    first = new Intl.DateTimeFormat(locale, { day: 'numeric', timeZone: 'UTC' }).format(toNoonUtc(from));
  } else if (a.year === b.year) {
    first = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(toNoonUtc(from));
  } else {
    first = full.format(toNoonUtc(from));
  }
  return { from: first, to: full.format(toNoonUtc(to)) };
}

export function evaluateRequest(input: RequestInput, context: RequestContext): RequestState {
  const { labels, rooms, locale, today } = context;
  const room = rooms.find((item) => item.id === input.roomId) ?? null;
  const fields: RequestField[] = [];

  // ───── date
  const arrival = input.arrival.trim();
  const departure = input.departure.trim();
  let datesText: string | null = null;
  let datesKind: RequestState['datesKind'] = null;
  let datesPart = '';

  if (arrival || departure) {
    if (!arrival) {
      datesText = labels.hintArrival;
      datesKind = 'hint';
      fields.push('arrival');
    } else if (!departure) {
      datesText = labels.hintDeparture;
      datesKind = 'hint';
      fields.push('departure');
    } else if (!isIsoDate(arrival) || !isIsoDate(departure)) {
      datesText = labels.errorDate;
      datesKind = 'error';
      fields.push(!isIsoDate(arrival) ? 'arrival' : 'departure');
    } else if (arrival < today) {
      datesText = labels.errorPast;
      datesKind = 'error';
      fields.push('arrival');
    } else if (diffDays(arrival, departure) <= 0) {
      datesText = labels.errorOrder;
      datesKind = 'error';
      fields.push('departure');
    } else {
      const nights = diffDays(arrival, departure);
      const range = formatRange(arrival, departure, locale);
      datesPart = fill(labels.msgDates, {
        from: range.from,
        to: range.to,
        nights: nights === 1 ? labels.msgNight : fill(labels.msgNights, { n: nights }),
      });
    }
  }

  // ───── ospiti
  const guestsText = input.guests.trim();
  let guests: number | null = null;
  let guestsError: string | null = null;
  if (guestsText !== '') {
    const value = /^\d+$/.test(guestsText) ? Number(guestsText) : Number.NaN;
    if (!Number.isInteger(value) || value < 1 || value > MAX_GUESTS) {
      guestsError = labels.errorGuests;
      fields.push('guests');
    } else {
      guests = value;
    }
  }

  // ───── capienza: avviso, senza toccare ciò che l'utente ha scritto
  let capacityNote: string | null = null;
  if (guests !== null) {
    const largest = Math.max(...rooms.map((item) => item.guests));
    const suitable = rooms.filter((item) => item.guests >= guests!);
    const alternatives =
      suitable.length > 0
        ? fill(labels.noteSuitable, { n: guests, rooms: suitable.map((item) => item.name).join(labels.listJoin) })
        : fill(labels.noteSeveral, { n: guests, max: largest });
    if (room && guests > room.guests) {
      capacityNote = `${fill(labels.noteCapacity, { room: room.name, max: room.guests })} ${alternatives}`;
    } else if (!room && guests > largest) {
      capacityNote = alternatives;
    }
  }

  const status: RequestState['status'] =
    datesKind === 'error' || guestsError ? 'invalid' : datesKind === 'hint' ? 'incomplete' : 'ready';

  let message: string | null = null;
  if (status === 'ready') {
    const parts = [labels.msgIntro, room ? fill(labels.msgRoom, { room: room.name }) : labels.msgAnyRoom];
    if (datesPart) parts.push(datesPart);
    let text = parts.join(' ');
    if (guests !== null) text += `, ${guests === 1 ? labels.msgGuest : fill(labels.msgGuests, { n: guests })}`;
    message = `${text}. ${labels.msgEnd}`;
  }

  return { status, message, datesText, datesKind, guestsError, capacityNote, fields };
}
