import { it } from './it.ts';
import { en } from './en.ts';

export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'it';

/** Testo disponibile in tutte le lingue del sito. */
export type L<T = string> = Record<Lang, T>;

export type Dictionary = typeof it;

const dictionaries: Record<Lang, Dictionary> = { it, en };

export function useT(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export const htmlLang: Record<Lang, string> = { it: 'it', en: 'en' };
export const ogLocale: Record<Lang, string> = { it: 'it_IT', en: 'en_GB' };
export const dateLocale: Record<Lang, string> = { it: 'it-IT', en: 'en-GB' };
export const languageNames: Record<Lang, string> = { it: 'Italiano', en: 'English' };
