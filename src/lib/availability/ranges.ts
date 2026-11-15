/**
 * Operazioni sugli intervalli di notti occupate ([inizio, fine) con fine esclusa).
 */
import { isIsoDate } from './dates.ts';
import type { BusyRange, IsoDate } from './types.ts';

/** Ordina e fonde intervalli sovrapposti o adiacenti (anche provenienti da fonti diverse). */
export function mergeRanges(ranges: readonly BusyRange[]): BusyRange[] {
  const sorted = ranges
    .filter(([start, end]) => start < end)
    .map(([start, end]) => [start, end] as BusyRange)
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));

  const merged: BusyRange[] = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) {
      if (end > last[1]) last[1] = end;
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}

/** Limita gli intervalli alla finestra [from, to): evita di esporre lo storico delle prenotazioni. */
export function clipRanges(ranges: readonly BusyRange[], from: IsoDate, to: IsoDate): BusyRange[] {
  const clipped: BusyRange[] = [];
  for (const [start, end] of ranges) {
    const s = start < from ? from : start;
    const e = end > to ? to : end;
    if (s < e) clipped.push([s, e]);
  }
  return clipped;
}

/** Vero se la notte che inizia in `date` è occupata. */
export function isBusy(ranges: readonly BusyRange[], date: IsoDate): boolean {
  for (const [start, end] of ranges) {
    if (date >= start && date < end) return true;
  }
  return false;
}

/** Controlla che un valore sconosciuto (es. letto dalla rete) sia un elenco di intervalli valido. */
export function isBusyRangeList(value: unknown): value is BusyRange[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        Array.isArray(item) &&
        item.length === 2 &&
        isIsoDate(item[0]) &&
        isIsoDate(item[1]) &&
        item[0] < item[1],
    )
  );
}
