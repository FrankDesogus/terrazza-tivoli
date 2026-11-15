/**
 * CALENDARIO DELLE DISPONIBILITÀ
 * ------------------------------------------------------------------
 * source: 'demo' → dati simulati generati nel browser (situazione attuale)
 * source: 'api'  → dati letti da `endpoint`, cioè dalla funzione Cloudflare
 *                  che interroga i feed iCal (vedi docs/CALENDARIO-ICAL.md)
 *
 * Con source 'demo' il calendario compare SOLO in modalità demo: su un sito
 * pubblicato ('live') i dati simulati non vengono mai mostrati.
 */
import { isDemo } from './release.ts';
import type { RoomId } from './rooms.ts';

export const availabilityConfig = {
  source: 'demo' as 'demo' | 'api',
  /** Indirizzo, sullo stesso dominio, della funzione che restituisce le date occupate. */
  endpoint: '/api/availability',
  /** Quanti mesi in avanti si possono sfogliare. */
  monthsAhead: 12,
  /** Solo demo: camere mostrate come "calendario non collegato". */
  demoUnconfigured: ['quadrupla-deluxe'] as RoomId[],
  /** Solo demo: oltre questo numero di giorni le date risultano "non verificate". */
  demoKnownDays: 270,
};

/**
 * La sezione "Disponibilità" compare se siamo in demo oppure se è collegato
 * l'endpoint reale: i dati simulati non finiscono mai su un sito pubblicato.
 */
export const showAvailability = isDemo || availabilityConfig.source === 'api';
