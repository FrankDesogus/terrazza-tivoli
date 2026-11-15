/**
 * sitemap.xml — generata solo in modalità 'live' e solo se il dominio
 * definitivo è configurato (nessun indirizzo inventato).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { isDemo, release } from '../config/release.ts';
import { languages } from '../i18n/index.ts';
import { absoluteUrl, alternates, getRoutes } from '../lib/routes.ts';

export const getStaticPaths = (() =>
  !isDemo && release.siteUrl ? [{ params: { sitemap: 'sitemap' } }] : []) satisfies GetStaticPaths;

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const entries = getRoutes()
    .filter((route) => route.kind !== 'chooser')
    .map((route) => {
      const paths = alternates(route);
      const links = paths
        ? languages
            .map(
              (code) =>
                `    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(absoluteUrl(paths[code]) ?? '')}"/>`,
            )
            .join('\n')
        : '';
      return `  <url>\n    <loc>${escapeXml(absoluteUrl(route.path) ?? '')}</loc>\n${links}\n  </url>`;
    });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
