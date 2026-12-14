/**
 * Genera il file `_headers` letto da Cloudflare Pages.
 *
 * In modalità 'demo' aggiunge `X-Robots-Tag: noindex` a OGNI risposta
 * (pagine, immagini, font), in aggiunta al meta tag nelle pagine.
 * In modalità 'live' l'intestazione noindex NON viene scritta per il dominio,
 * ma resta sull'indirizzo `<progetto>.pages.dev` della produzione: altrimenti
 * quell'indirizzo servirebbe una copia indicizzabile del sito (regola indicata
 * nella documentazione Cloudflare Pages, «Headers»).
 *
 * Nota: `astro preview` non applica questo file; per provarlo in locale
 * servirebbe `wrangler pages dev dist` (vedi README).
 */
import { writeFile } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';
import { isDemo } from '../config/release.ts';

export function buildHeadersFile(demo: boolean): string {
  const everywhere = [
    ...(demo ? ['X-Robots-Tag: noindex, nofollow'] : []),
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy: strict-origin-when-cross-origin',
    'X-Frame-Options: DENY',
    'Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), browsing-topics=()',
  ];
  return [
    '# File generato a ogni build da src/integrations/cloudflare-headers.ts: non modificarlo a mano.',
    '/*',
    ...everywhere.map((line) => `  ${line}`),
    '',
    ...(demo
      ? []
      : [
          '# Il sito vero è solo sul dominio: l\'indirizzo *.pages.dev resta fuori dai motori di ricerca.',
          'https://:project.pages.dev/*',
          '  X-Robots-Tag: noindex',
          '',
        ]),
    '# I file in /_astro/ hanno un nome che cambia a ogni modifica: si possono tenere in cache a lungo.',
    '/_astro/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n');
}

export function cloudflareHeaders(): AstroIntegration {
  return {
    name: 'la-terrazza:cloudflare-headers',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        await writeFile(new URL('_headers', dir), buildHeadersFile(isDemo), 'utf8');
        logger.info(
          isDemo
            ? '_headers scritto (modalità demo: noindex su tutte le risposte)'
            : '_headers scritto (modalità live: indicizzazione consentita)',
        );
      },
    },
  };
}
