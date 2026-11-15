/**
 * robots.txt
 *
 * Demo: la scansione resta consentita DI PROPOSITO. Il divieto di
 * indicizzazione è dato da `noindex` (meta tag nelle pagine + intestazione
 * X-Robots-Tag in _headers): se robots.txt bloccasse la scansione, i motori
 * non potrebbero leggere il noindex e gli indirizzi potrebbero comparire
 * comunque nei risultati.
 *
 * Live: indicizzazione consentita, con la sitemap se il dominio è configurato.
 */
import type { APIRoute } from 'astro';
import { isDemo, release } from '../config/release.ts';

export const GET: APIRoute = () => {
  const lines = isDemo
    ? [
        '# Demo non pubblica: le pagine sono escluse dai motori di ricerca tramite noindex',
        '# (meta robots + intestazione X-Robots-Tag). La scansione resta aperta perché il noindex sia letto.',
        'User-agent: *',
        'Allow: /',
      ]
    : ['User-agent: *', 'Allow: /', ...(release.siteUrl ? ['', `Sitemap: ${release.siteUrl}/sitemap.xml`] : [])];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
