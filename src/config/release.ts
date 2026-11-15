/**
 * MODALITÀ DI PUBBLICAZIONE
 * ------------------------------------------------------------------
 * 'demo'  → tutte le proposte, sotto /demo-a/ … /demo-h/, con una pagina di
 *           confronto in / . Tutte le pagine hanno `noindex`.
 * 'live'  → viene generata SOLO la proposta scelta, servita dalla radice del
 *           dominio ( / e /en/ ), senza nastro "demo" e senza `noindex`.
 *
 * Per andare online basta cambiare i tre valori qui sotto (oppure impostare le
 * variabili d'ambiente SITE_MODE, SITE_VARIANT e SITE_URL nel progetto
 * Cloudflare Pages: hanno la precedenza su questo file).
 *
 * Questo file viene letto solo durante la build: non importarlo da script
 * eseguiti nel browser.
 */
export type ReleaseMode = 'demo' | 'live';

/** Le proposte disponibili. Ognuna ha la sua cartella in src/components/<lettera>/. */
export const variants = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export type Variant = (typeof variants)[number];

const fileDefaults = {
  /** 'demo' finché il sito non è pronto; 'live' per la pubblicazione. */
  mode: 'demo' as ReleaseMode,
  /** Quale proposta pubblicare quando mode === 'live'. */
  liveVariant: 'a' as Variant,
  /**
   * Dominio definitivo, completo di https:// e senza barra finale
   * (es. 'https://www.esempio.it'). Serve per canonical, hreflang e sitemap.
   * Finché è null questi elementi NON vengono generati (niente URL inventati).
   */
  siteUrl: null as string | null,
};

const env: Record<string, string | undefined> = typeof process !== 'undefined' ? process.env : {};

function readMode(): ReleaseMode {
  const raw = env.SITE_MODE?.trim().toLowerCase();
  if (raw === 'live' || raw === 'demo') return raw;
  return fileDefaults.mode;
}

function readVariant(): Variant {
  const raw = env.SITE_VARIANT?.trim().toLowerCase();
  const known = variants.find((variant) => variant === raw);
  return known ?? fileDefaults.liveVariant;
}

function readSiteUrl(): string | null {
  const raw = (env.SITE_URL ?? fileDefaults.siteUrl ?? '').trim().replace(/\/+$/, '');
  if (!raw) return null;
  if (!/^https:\/\/[^/\s]+$/.test(raw)) {
    throw new Error(`SITE_URL non valido: "${raw}". Usa la forma https://www.esempio.it (senza percorso).`);
  }
  return raw;
}

export const release = {
  mode: readMode(),
  liveVariant: readVariant(),
  siteUrl: readSiteUrl(),
} as const;

export const isDemo = release.mode === 'demo';
