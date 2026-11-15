import { defineConfig, fontProviders } from 'astro/config';
import { release } from './src/config/release.ts';
import { cloudflareHeaders } from './src/integrations/cloudflare-headers.ts';

const fontFile = (pkg: string, file: string) =>
  `./node_modules/@fontsource-variable/${pkg}/files/${file}.woff2`;

interface FontVariant {
  src: [string];
  weight: string;
  style: 'normal' | 'italic';
}

/** Carattere variabile con il solo asse del peso (un file per stile). */
function variableFont(name: string, cssVariable: string, pkg: string, weight: string, fallbacks: string[], italic = false) {
  const variants: [FontVariant, ...FontVariant[]] = [
    { src: [fontFile(pkg, `${pkg}-latin-wght-normal`)], weight, style: 'normal' },
  ];
  if (italic) variants.push({ src: [fontFile(pkg, `${pkg}-latin-wght-italic`)], weight, style: 'italic' });
  return { provider: fontProviders.local(), name, cssVariable, fallbacks, options: { variants } };
}

const SANS = ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'];
const SERIF = ['Georgia', 'Times New Roman', 'serif'];

// Sito completamente statico: nessun server, nessun adapter.
export default defineConfig({
  output: 'static',
  // Il dominio definitivo si imposta in src/config/release.ts (o con SITE_URL).
  site: release.siteUrl ?? undefined,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Cartella della cache delle immagini elaborate (si può spostare con ASTRO_CACHE_DIR).
  cacheDir: process.env.ASTRO_CACHE_DIR || './node_modules/.astro',
  devToolbar: { enabled: false },

  // Content Security Policy: il browser rifiuta qualsiasi risorsa esterna
  // (script, immagini, font, chiamate di rete), quindi niente tracciamento
  // nemmeno per errore. Astro aggiunge da solo gli hash di script e stili.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },

  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        // Qualità per formato: AVIF per i browser recenti, WebP e JPEG come riserva.
        avif: { quality: 55, effort: 3 },
        webp: { quality: 76 },
        jpeg: { quality: 80, mozjpeg: true },
      },
    },
  },

  // Font ospitati localmente (pacchetti Fontsource, licenza SIL OFL 1.1):
  // nessuna richiesta a Google Fonts o ad altri servizi.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Cormorant Garamond',
      cssVariable: '--font-cormorant',
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
      options: {
        variants: [
          {
            src: [fontFile('cormorant-garamond', 'cormorant-garamond-latin-wght-normal')],
            weight: '300 700',
            style: 'normal',
          },
          {
            src: [fontFile('cormorant-garamond', 'cormorant-garamond-latin-wght-italic')],
            weight: '300 700',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      fallbacks: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: [fontFile('figtree', 'figtree-latin-wght-normal')],
            weight: '300 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Instrument Sans',
      cssVariable: '--font-instrument',
      fallbacks: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: [fontFile('instrument-sans', 'instrument-sans-latin-wght-normal')],
            weight: '400 700',
            style: 'normal',
          },
        ],
      },
    },
    // Demo C
    variableFont('Fraunces', '--font-fraunces', 'fraunces', '100 900', SERIF, true),
    variableFont('Manrope', '--font-manrope', 'manrope', '200 800', SANS),
    // Demo D
    {
      provider: fontProviders.local(),
      name: 'Marcellus',
      cssVariable: '--font-marcellus',
      fallbacks: SERIF,
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff2'],
            weight: '400',
            style: 'normal',
          },
        ],
      },
    },
    variableFont('Plus Jakarta Sans', '--font-jakarta', 'plus-jakarta-sans', '200 800', SANS),
    // Demo E
    variableFont('Bricolage Grotesque', '--font-bricolage', 'bricolage-grotesque', '200 800', SANS),
    // Demo F
    {
      provider: fontProviders.local(),
      name: 'DM Serif Display',
      cssVariable: '--font-dm-serif',
      fallbacks: SERIF,
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2'],
            weight: '400',
            style: 'normal',
          },
          {
            src: ['./node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-italic.woff2'],
            weight: '400',
            style: 'italic',
          },
        ],
      },
    },
    variableFont('Caveat', '--font-caveat', 'caveat', '400 700', ['Segoe Print', 'Bradley Hand', 'cursive']),
    // Demo G
    variableFont('Newsreader', '--font-newsreader', 'newsreader', '200 800', SERIF, true),
    // Demo H
    variableFont('Outfit', '--font-outfit', 'outfit', '100 900', SANS),
  ],

  vite: {
    build: {
      rolldownOptions: {
        output: {
          // La rotta unica "[...path]" darebbe al foglio di stile il nome "_..<hash>.css":
          // qui i nomi vengono ripuliti (solo lettere, cifre, trattino e trattino basso).
          assetFileNames: (asset) => {
            const original = asset.names?.[0] ?? 'file';
            const base = original.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '').replace(/^[_-]+$/, '');
            return `_astro/${base || 'sito'}.[hash][extname]`;
          },
        },
      },
    },
  },

  integrations: [cloudflareHeaders()],
});
