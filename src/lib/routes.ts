/**
 * Tabella degli indirizzi del sito.
 *
 * In modalità 'demo' le proposte vivono sotto /demo-a/ … /demo-h/ e la
 * radice ospita la pagina di confronto. In modalità 'live' viene generata la
 * sola proposta scelta, direttamente alla radice. Tutti i link interni passano
 * da queste funzioni, così il cambio di modalità non richiede altre modifiche.
 */
import { isDemo, release, variants, type Variant } from '../config/release.ts';
import { getRoom, rooms, type RoomId } from '../config/rooms.ts';
import { defaultLang, languages, useT, type Dictionary, type Lang } from '../i18n/index.ts';

export type Route =
  | { kind: 'chooser'; path: string }
  | { kind: 'home'; path: string; variant: Variant; lang: Lang }
  | { kind: 'room'; path: string; variant: Variant; lang: Lang; room: RoomId }
  | { kind: 'privacy'; path: string; variant: Variant; lang: Lang };

export type AnchorKey = keyof Dictionary['anchors'];

/** La demo B ha una scheda dedicata per ogni camera; le altre sono a pagina unica. */
export const hasRoomPages: Record<Variant, boolean> = {
  a: false,
  b: true,
  c: false,
  d: false,
  e: false,
  f: false,
  g: false,
  h: false,
};

export const chooserPath = '/';

export function activeVariants(): Variant[] {
  return isDemo ? [...variants] : [release.liveVariant];
}

function langBase(variant: Variant, lang: Lang): string {
  const variantBase = isDemo ? `/demo-${variant}` : '';
  return variantBase + (lang === defaultLang ? '' : `/${lang}`);
}

export function homePath(variant: Variant, lang: Lang): string {
  return `${langBase(variant, lang)}/`;
}

export function privacyPath(variant: Variant, lang: Lang): string {
  return `${langBase(variant, lang)}/${useT(lang).paths.privacy}/`;
}

export function roomPath(variant: Variant, lang: Lang, room: RoomId): string {
  return `${langBase(variant, lang)}/${useT(lang).paths.rooms}/${getRoom(room).slug[lang]}/`;
}

/** Link a una sezione della pagina iniziale (es. #camere). */
export function sectionPath(variant: Variant, lang: Lang, anchor: AnchorKey): string {
  return `${homePath(variant, lang)}#${useT(lang).anchors[anchor]}`;
}

export function getRoutes(): Route[] {
  const routes: Route[] = [];
  if (isDemo) routes.push({ kind: 'chooser', path: chooserPath });
  for (const variant of activeVariants()) {
    for (const lang of languages) {
      routes.push({ kind: 'home', path: homePath(variant, lang), variant, lang });
      routes.push({ kind: 'privacy', path: privacyPath(variant, lang), variant, lang });
      if (hasRoomPages[variant]) {
        for (const room of rooms) {
          routes.push({
            kind: 'room',
            path: roomPath(variant, lang, room.id),
            variant,
            lang,
            room: room.id,
          });
        }
      }
    }
  }
  const seen = new Set<string>();
  for (const route of routes) {
    if (seen.has(route.path)) throw new Error(`Indirizzo duplicato: ${route.path}`);
    seen.add(route.path);
  }
  return routes;
}

/** La stessa pagina nelle altre lingue (per selettore lingua e hreflang). */
export function alternates(route: Route): Record<Lang, string> | null {
  if (route.kind === 'chooser') return null;
  const entries = languages.map((lang) => {
    switch (route.kind) {
      case 'home':
        return [lang, homePath(route.variant, lang)] as const;
      case 'privacy':
        return [lang, privacyPath(route.variant, lang)] as const;
      case 'room':
        return [lang, roomPath(route.variant, lang, route.room)] as const;
    }
  });
  return Object.fromEntries(entries) as Record<Lang, string>;
}

/** Indirizzo assoluto, disponibile solo quando il dominio definitivo è configurato. */
export function absoluteUrl(path: string): string | null {
  return release.siteUrl ? `${release.siteUrl}${path}` : null;
}
