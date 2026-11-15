/**
 * CONTRATTO DEI DATI DI DISPONIBILITÀ
 * ------------------------------------------------------------------
 * È il formato che il calendario del sito sa leggere. Oggi lo produce il
 * generatore di dati dimostrativi (demo-data.ts); domani lo produrrà la
 * funzione Cloudflare che legge i feed iCal (server.ts). Il browser riceve
 * SOLO queste informazioni: mai URL dei feed, nomi o altri dati degli ospiti.
 *
 * Nota tecnica: i file di questa cartella usano import con estensione .ts e
 * sola sintassi "cancellabile", così girano identici nel browser, nei test
 * (node --test) e nella funzione Cloudflare.
 */

/** Data di calendario nel fuso della struttura (Europe/Rome), es. "2026-12-24". */
export type IsoDate = string;

/** Intervallo di notti occupate: dalla data iniziale (inclusa) alla finale (ESCLUSA), come in iCal. */
export type BusyRange = [start: IsoDate, end: IsoDate];

/**
 * ok           → tutte le fonti della camera sono state lette di recente
 * stale        → dati disponibili ma non aggiornati di recente
 * error        → almeno una fonte non è mai stata letta con successo
 * unconfigured → nessun calendario collegato alla camera
 */
export type RoomAvailabilityStatus = 'ok' | 'stale' | 'error' | 'unconfigured';

export interface RoomAvailability {
  status: RoomAvailabilityStatus;
  busy: BusyRange[];
  /** Istante (ISO 8601) dell'ultimo aggiornamento riuscito della fonte meno aggiornata. */
  lastSuccess: string | null;
  /** I dati coprono le date fino a questa (esclusa); oltre, la disponibilità non è verificata. */
  knownUntil: IsoDate | null;
  /** Numero di fonti collegate (solo il conteggio, mai gli indirizzi). */
  sources: number;
}

export interface AvailabilityPayload {
  version: 1;
  /** 'demo' = dati simulati; 'live' = dati letti dai calendari reali. */
  kind: 'demo' | 'live';
  timezone: 'Europe/Rome';
  /** Istante (ISO 8601) in cui la risposta è stata prodotta. */
  generatedAt: string;
  rooms: Record<string, RoomAvailability>;
}

/** Stato di un singolo giorno, come viene mostrato nel calendario. */
export type DayStatus = 'free' | 'busy' | 'unknown' | 'past';
