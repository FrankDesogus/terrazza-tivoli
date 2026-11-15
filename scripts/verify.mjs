#!/usr/bin/env node
/**
 * VERIFICA AUTOMATICA DELLE DEMO
 * ------------------------------------------------------------------
 * Uso:  npm run build && npm run verify
 *       VERIFY_ONLY=c npm run verify        (solo una proposta, o più: c,d)
 *
 * Serve la cartella dist/ su una porta locale e, con Chrome pilotato da
 * Playwright, controlla tutte le proposte in italiano e in inglese.
 *
 * Su ogni pagina (smartphone 390 px e desktop):
 *   - nessuno scorrimento orizzontale, immagini caricate, nessun errore in console
 *   - nessuna richiesta verso altri domini (quindi nessun tracciamento)
 *   - noindex presente, nessun link tel:/wa.me/mappe finché i dati non sono confermati
 *   - accessibilità con axe-core (WCAG 2.1/2.2 A e AA, contrasto compreso)
 *   - immagini responsive e a caricamento differito, numero di caratteri caricati
 * Sulle pagine iniziali anche a 320 e 430 px, e a 640 px (desktop con zoom 200%):
 *   - primo schermo: fotografia, titolo, azione, luogo
 *   - pulsanti principali alti almeno 44 px
 * Interazioni (smartphone, e dove serve desktop):
 *   - tastiera, focus visibile e mai coperto da barre fisse
 *   - lingue, galleria, calendario, menu
 *   - modulo di richiesta: date incoerenti, passate o parziali, ospiti non validi,
 *     capienza superata (il numero non viene alterato), copia bloccata se incoerente
 *   - barra dei contatti: presente, unica, non copre campi e azioni, aree sicure
 *   - percorso "da telefono cerco una camera per tre, come arrivo, preparo la richiesta"
 *   - testo ingrandito (150%) e movimento ridotto
 * Salva gli screenshot in docs/screenshots/ e un rapporto in docs/VERIFICA.md.
 *
 * Il browser usato è Chrome installato nel sistema (canale "chrome").
 * In alternativa: PLAYWRIGHT_CHANNEL=msedge oppure PLAYWRIGHT_EXECUTABLE=/percorso/chromium
 */
import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as axeModule from '@axe-core/playwright';
// Testi e camere arrivano dai file del sito: le prove usano le stesse parole che vede il visitatore.
import { rooms } from '../src/config/rooms.ts';
import { en } from '../src/i18n/en.ts';
import { it } from '../src/i18n/it.ts';

const AxeBuilder = axeModule.AxeBuilder ?? axeModule.default?.AxeBuilder ?? axeModule.default;
const texts = { it, en };

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = join(root, 'dist');
const shotsDir = join(root, 'docs', 'screenshots');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

/** Piccolo server statico per la cartella dist/. */
function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const path = normalize(decodeURIComponent(url.pathname));
      let file = join(dist, path);
      // Mai uscire dalla cartella dist/
      if (file !== dist && !file.startsWith(dist + sep)) throw new Error('percorso non valido');
      const info = await stat(file).catch(() => null);
      if (info?.isDirectory()) {
        if (!path.endsWith('/')) {
          res.writeHead(308, { Location: `${path}/${url.search}` });
          res.end();
          return;
        }
        file = join(file, 'index.html');
      }
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      // Come su Cloudflare Pages: indirizzo sconosciuto → pagina 404.html con stato 404.
      const notFound = await readFile(join(dist, '404.html')).catch(() => 'Non trovato');
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(notFound);
    }
  });
  return new Promise((done) => {
    server.listen(0, '127.0.0.1', () => done({ server, origin: `http://127.0.0.1:${server.address().port}` }));
  });
}

/**
 * Finestre di prova. "mobile" e "desktop" sono le due principali (ricevono
 * anche i controlli propri di ogni proposta); le altre servono per
 * l'impaginazione: smartphone stretto, smartphone grande, desktop con zoom 200%.
 */
const VIEWPORTS = {
  narrow: { label: '320 px', width: 320, height: 640, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  mobile: { label: '390 px', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  large: { label: '430 px', width: 430, height: 932, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desktop: { label: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  zoom: { label: 'desktop con zoom 200%', width: 640, height: 450, deviceScaleFactor: 2, isMobile: false, hasTouch: false },
};

const results = [];
const failures = [];
/** Osservazioni che non sono errori ma vanno riportate nel rapporto. */
const notes = [];
/** Per proposta: quanti elementi, al massimo, hanno un contrasto che axe-core non sa misurare. */
const unsureContrast = new Map();

const output = new Map();

function record(scope, name, ok, detail = '') {
  results.push({ scope, name, ok, detail });
  if (!ok) failures.push(`${scope} → ${name}${detail ? `: ${detail}` : ''}`);
  if (!output.has(scope)) output.set(scope, []);
  output.get(scope).push(`${ok ? '  ✓' : '  ✗'} ${name}${!ok && detail ? ` — ${detail}` : ''}`);
}

/** Stampa in un colpo solo le righe di un ambito (le pagine sono controllate in parallelo). */
function flush(scope) {
  const lines = output.get(scope) ?? [];
  process.stdout.write(`\n${scope}\n${lines.join('\n')}\n`);
  output.delete(scope);
}

/** Esegue i compiti con un numero massimo di operazioni contemporanee. */
async function pool(tasks, limit = 4) {
  const queue = [...tasks];
  await Promise.all(
    Array.from({ length: Math.min(limit, queue.length) }, async () => {
      while (queue.length) await queue.shift()();
    }),
  );
}

const langOf = (path) => (path.includes('/en/') ? 'en' : 'it');
const norm = (text) => String(text ?? '').replace(/\s+/g, ' ').trim().toLowerCase();

async function newPage(browser, origin, viewportName, lang = 'it', options = {}) {
  const viewport = VIEWPORTS[viewportName];
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: options.scale ?? viewport.deviceScaleFactor,
    isMobile: viewport.isMobile,
    hasTouch: viewport.hasTouch,
    locale: lang === 'it' ? 'it-IT' : 'en-GB',
    timezoneId: 'Europe/Rome',
    reducedMotion: options.reducedMotion ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const log = { console: [], external: [], failed: [] };
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') log.console.push(`[${message.type()}] ${message.text()}`);
  });
  page.on('pageerror', (error) => log.console.push(`[errore] ${error.message}`));
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(origin) && !url.startsWith('data:') && !url.startsWith('blob:')) log.external.push(url);
  });
  page.on('requestfailed', (request) => log.failed.push(`${request.url()} (${request.failure()?.errorText})`));
  page.on('response', (response) => {
    if (response.status() >= 400) log.failed.push(`${response.url()} (HTTP ${response.status()})`);
  });
  return { context, page, log };
}

/**
 * Fa caricare tutte le immagini della pagina, comprese quelle a caricamento
 * differito ("lazy") e quelle nelle strisce scorrevoli, e attende che siano
 * pronte: così il controllo verifica che ogni file esista davvero.
 */
async function loadAllImages(page) {
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = 'eager';
    await Promise.all(
      [...document.images].map((img) =>
        img.complete
          ? null
          : new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
              setTimeout(r, 10000);
            }),
      ),
    );
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });
}

const toTop = (page) => page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));

/** Attende che lo scorrimento (animato) della pagina sia terminato. */
async function settle(page) {
  await page.waitForTimeout(120);
  await page.evaluate(
    () =>
      new Promise((done) => {
        const started = performance.now();
        let last = window.scrollY;
        let still = started;
        const tick = () => {
          const now = performance.now();
          if (window.scrollY !== last) {
            last = window.scrollY;
            still = now;
          }
          if (now - still >= 220 || now - started >= 5000) done();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
  await page.waitForTimeout(80);
}

/**
 * Tocca il centro di un elemento come farebbe una persona, anche se è marcato
 * aria-disabled (Playwright altrimenti aspetterebbe che torni attivo).
 */
async function tap(page, locator) {
  await locator.scrollIntoViewIfNeeded();
  await settle(page);
  const box = await locator.boundingBox();
  if (!box) throw new Error('elemento non visibile');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

/** Primo schermo di una pagina iniziale: che cosa vede chi arriva, senza scorrere. */
async function firstScreen(page, scope, lang) {
  const t = texts[lang];
  const anchors = [t.anchors.rooms, t.anchors.contact, 'richiesta', 'request'];
  const facts = await page.evaluate((anchorList) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const shown = (el) => {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0.05 && rect.width > 0 && rect.height > 0;
    };
    const inside = (rect) => rect.top >= -1 && rect.bottom <= vh + 1 && rect.left >= -1 && rect.right <= vw + 1;
    const share = [...document.images]
      .filter(shown)
      .map((img) => {
        const rect = img.getBoundingClientRect();
        const w = Math.min(rect.right, vw) - Math.max(rect.left, 0);
        const h = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        return w > 0 && h > 0 ? (w * h) / (vw * vh) : 0;
      })
      .reduce((a, b) => Math.max(a, b), 0);
    const h1 = document.querySelector('h1');
    const actions = [...document.querySelectorAll('a[href], button')]
      .filter(shown)
      .filter((el) => inside(el.getBoundingClientRect()) && el.getBoundingClientRect().height >= 40)
      .filter(
        (el) =>
          el.matches('[data-dock-request], [data-room-request]') ||
          anchorList.some((anchor) => (el.getAttribute('href') ?? '').includes(`#${anchor}`)),
      )
      // Un pulsante coperto da un altro elemento non conta.
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        const top = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return top && (el.contains(top) || top.contains(el));
      });
    // Testo visibile nel primo schermo
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let place = false;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!/Tivoli/.test(node.textContent ?? '')) continue;
      const parent = node.parentElement;
      if (!parent || !shown(parent) || parent.closest('.demo-ribbon, .sr-only')) continue;
      const rect = parent.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        place = true;
        break;
      }
    }
    return {
      share,
      h1: h1 ? inside(h1.getBoundingClientRect()) && shown(h1) : false,
      h1Text: h1?.textContent?.trim() ?? '',
      actions: actions.map((el) => el.textContent?.trim().replace(/\s+/g, ' ').slice(0, 30)),
      place,
    };
  }, anchors);
  record(scope, 'primo schermo: una fotografia ben visibile', facts.share >= 0.1, `la più grande occupa il ${Math.round(facts.share * 100)}% dello schermo`);
  record(scope, 'primo schermo: titolo leggibile per intero', facts.h1, facts.h1Text.slice(0, 60));
  record(scope, 'primo schermo: un’azione chiara (camere o richiesta)', facts.actions.length > 0, facts.actions.join(' · '));
  record(scope, 'primo schermo: si capisce dove siamo (Tivoli)', facts.place);
}

/** Pulsanti principali comodi da toccare: almeno 44 px di altezza. */
async function touchTargets(page, scope) {
  const small = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('.btn, [data-room-request], [data-dock] a, [data-dock] button')) {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (style.display === 'none' || rect.width === 0 || rect.height === 0) continue;
      if (el.closest('dialog:not([open]), [hidden]')) continue;
      if (rect.height < 43.5) out.push(`${(el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 24)} (${Math.round(rect.height)} px)`);
    }
    return out;
  });
  record(scope, 'pulsanti principali alti almeno 44 px', small.length === 0, [...new Set(small)].slice(0, 5).join(', '));
}

async function checkPage(browser, origin, path, viewportName, options = {}) {
  const scope = `${path} [${VIEWPORTS[viewportName].label}${options.label ? `, ${options.label}` : ''}]`;
  const lang = langOf(path);
  const isHome = /^\/demo-[a-h]\/(en\/)?$/.test(path);
  const { context, page, log } = await newPage(browser, origin, viewportName, lang, options.context);
  try {
    const response = await page.goto(origin + path, { waitUntil: 'networkidle' });
    record(scope, 'la pagina risponde', response?.status() === 200, `HTTP ${response?.status()}`);

    if (options.basics !== false) {
      if (isHome && VIEWPORTS[viewportName].isMobile) await firstScreen(page, scope, lang);

      // Prima di forzare il caricamento: come sono dichiarate le immagini
      const imageFacts = await page.evaluate(() => {
        const vh = window.innerHeight;
        const images = [...document.images].filter((img) => img.getBoundingClientRect().width > 0);
        const far = images.filter((img) => img.getBoundingClientRect().top + window.scrollY > vh * 3);
        const large = images.filter((img) => img.getBoundingClientRect().width >= 200);
        return {
          eager: images.filter((img) => img.loading !== 'lazy').length,
          farNotLazy: far.filter((img) => img.loading !== 'lazy').length,
          noSrcset: large.filter((img) => !img.srcset && !img.closest('picture')?.querySelector('source[srcset]')).length,
          noModern: large.filter((img) => !img.closest('picture')?.querySelector('source[type="image/avif"], source[type="image/webp"]')).length,
        };
      });

      const prepare = prepareFor(path);
      if (prepare) await prepare(page);
      await loadAllImages(page);
      await page.waitForLoadState('networkidle');

      const facts = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          images: document.images.length,
          broken: [...document.images]
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.currentSrc || img.src),
          missingAlt: [...document.images].filter((img) => !img.hasAttribute('alt')).length,
          robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '',
          lang: document.documentElement.lang,
          title: document.title,
          h1: document.querySelectorAll('h1').length,
          telLinks: document.querySelectorAll('a[href^="tel:"]').length,
          waLinks: document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]').length,
          mailLinks: document.querySelectorAll('a[href^="mailto:"]').length,
          mapsLinks: document.querySelectorAll('a[href*="google.com/maps"]').length,
          unsafeExternal: [...document.querySelectorAll('a[target="_blank"]')].filter(
            (a) => !(a.getAttribute('rel') ?? '').includes('noopener'),
          ).length,
          externalEmbeds: document.querySelectorAll('iframe, embed, object, video, audio').length,
          cookies: document.cookie,
          storage: window.localStorage.length + window.sessionStorage.length,
        };
      });

      const width = VIEWPORTS[viewportName].width;
      record(scope, 'nessuno scorrimento orizzontale', facts.scrollWidth <= width && facts.innerWidth <= width, `contenuto largo ${facts.scrollWidth}px su una finestra di ${width}px (impaginazione: ${facts.innerWidth}px)`);
      record(scope, `immagini caricate (${facts.images})`, facts.broken.length === 0, facts.broken.slice(0, 3).join(', '));
      record(scope, 'tutte le immagini hanno l’attributo alt', facts.missingAlt === 0, `${facts.missingAlt} senza alt`);
      record(scope, 'immagini in più larghezze e in formato moderno (AVIF/WebP)', imageFacts.noSrcset === 0 && imageFacts.noModern === 0, `${imageFacts.noSrcset} senza srcset, ${imageFacts.noModern} senza formato moderno`);
      record(scope, 'immagini lontane dal primo schermo a caricamento differito', imageFacts.farNotLazy === 0 && imageFacts.eager <= 8, `${imageFacts.farNotLazy} lontane non differite, ${imageFacts.eager} caricate subito`);
      record(scope, 'nessun errore o avviso in console', log.console.length === 0, log.console.slice(0, 3).join(' | '));
      record(scope, 'nessuna richiesta verso altri domini', log.external.length === 0, log.external.slice(0, 3).join(', '));
      record(scope, 'nessuna risorsa mancante', log.failed.length === 0, log.failed.slice(0, 3).join(', '));
      record(scope, 'noindex presente', /noindex/.test(facts.robots), facts.robots || 'meta robots assente');
      record(scope, 'lingua dichiarata corretta', facts.lang === lang, facts.lang);
      record(scope, 'un solo titolo principale (h1)', facts.h1 === 1, `${facts.h1} h1`);
      record(scope, 'nessun link a numeri di telefono o WhatsApp non confermati', facts.telLinks + facts.waLinks === 0, `tel: ${facts.telLinks}, WhatsApp: ${facts.waLinks}`);
      record(scope, 'nessun link alle mappe senza indirizzo confermato', facts.mapsLinks === 0, `${facts.mapsLinks}`);
      record(scope, 'link esterni con rel="noopener"', facts.unsafeExternal === 0, `${facts.unsafeExternal}`);
      record(scope, 'nessun contenuto incorporato (iframe, video, mappe)', facts.externalEmbeds === 0, `${facts.externalEmbeds}`);
      record(scope, 'nessun cookie e nessun dato salvato nel browser', facts.cookies === '' && facts.storage === 0, `cookie: "${facts.cookies}", storage: ${facts.storage}`);
      if (isHome) {
        // Caratteri effettivamente scaricati dalla pagina (uno per stile: tondo, corsivo…)
        const fonts = await page.evaluate(() => [
          ...new Set(
            [...document.fonts]
              .filter((face) => face.status === 'loaded' && !/fallback/i.test(face.family))
              .map((face) => `${face.family.replace(/["']/g, '').replace(/[-_ ][0-9a-f]{6,}$/i, '')}${face.style === 'italic' ? ' corsivo' : ''}`),
          ),
        ]);
        record(scope, `caratteri tipografici: ${fonts.length} file, tutti locali`, fonts.length >= 1 && fonts.length <= 6, fonts.join(', '));
        if (viewportName === 'mobile' && lang === 'it') notes.push(`Caratteri caricati da ${path}: ${fonts.join(', ') || 'nessuno'}.`);
      }
      if (VIEWPORTS[viewportName].isMobile) await touchTargets(page, scope);

      if (options.axe !== false) {
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        const violations = axe.violations.map(
          (v) => `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target?.join(' ')}`,
        );
        record(scope, 'accessibilità: nessuna violazione WCAG A/AA (axe-core)', violations.length === 0, violations.slice(0, 4).join(' | '));
        const unsure = axe.incomplete.filter((item) => item.id === 'color-contrast').reduce((sum, item) => sum + item.nodes.length, 0);
        if (unsure > 0) {
          const key = path.match(/^\/demo-([a-h])\//)?.[1] ?? 'altre';
          unsureContrast.set(key, Math.max(unsureContrast.get(key) ?? 0, unsure));
        }
      }

      if (options.screenshot) {
        await toTop(page);
        await page.waitForTimeout(250);
        await page.screenshot({ path: join(shotsDir, `${options.screenshot}.jpg`), type: 'jpeg', quality: 78 });
      }
    } else {
      const prepare = options.prepare === false ? null : prepareFor(path);
      if (prepare) await prepare(page);
    }
    if (options.after) await options.after(page, scope, log);
  } catch (error) {
    record(scope, 'controllo completato senza eccezioni', false, error.message.split('\n')[0]);
  } finally {
    await context.close();
    flush(scope);
  }
}

/**
 * Screenshot dell'intera pagina, composto da più "schermate" unite con sharp:
 * è più affidabile dello screenshot unico su pagine molto lunghe.
 */
async function fullPageShot(browser, origin, path, viewportName, file, outWidth) {
  const { width, height } = VIEWPORTS[viewportName];
  const { context, page } = await newPage(browser, origin, viewportName, 'it', { scale: 1 });
  try {
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    const prepare = prepareFor(path);
    if (prepare) await prepare(page);
    await loadAllImages(page);
    await page.evaluate(async () => {
      await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
      // Per la stampa "a rotolo": le barre fisse non devono ripetersi a ogni schermata.
      for (const el of document.querySelectorAll('body *')) {
        const position = getComputedStyle(el).position;
        if (position === 'sticky') el.style.position = 'static';
        if (position === 'fixed' && !el.matches('dialog')) el.style.display = 'none';
      }
      document.body.style.paddingBottom = '0';
    });
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const parts = [];
    for (let y = 0; y < total; y += height) {
      await page.evaluate((top) => window.scrollTo({ top, left: 0, behavior: 'instant' }), y);
      await page.waitForTimeout(120);
      const actual = await page.evaluate(() => Math.round(window.scrollY));
      const skip = Math.max(0, y - actual);
      parts.push({ buffer: await page.screenshot({ type: 'png' }), top: y, skip, rows: Math.min(height - skip, total - y) });
    }
    const { default: sharp } = await import('sharp');
    const layers = await Promise.all(
      parts
        .filter((part) => part.rows > 0)
        .map(async (part) => ({
          input: await sharp(part.buffer).extract({ left: 0, top: part.skip, width, height: part.rows }).toBuffer(),
          left: 0,
          top: part.top,
        })),
    );
    const stitched = await sharp({ create: { width, height: total, channels: 3, background: '#ffffff' } })
      .composite(layers)
      .png()
      .toBuffer();
    await sharp(stitched).resize({ width: outWidth }).jpeg({ quality: 70, mozjpeg: true }).toFile(file);
    return true;
  } catch (error) {
    console.error(`  (screenshot intero non riuscito per ${path}: ${error.message.split('\n')[0]})`);
    return false;
  } finally {
    await context.close();
  }
}

// ───────────────────────── prove di interazione ─────────────────────────

async function testKeyboard(page, scope) {
  await toTop(page);
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => ({
    isSkip: document.activeElement?.classList.contains('skip-link') ?? false,
    outline: getComputedStyle(document.activeElement).outlineStyle,
    width: parseFloat(getComputedStyle(document.activeElement).outlineWidth),
  }));
  record(scope, 'tastiera: il primo elemento è "Vai al contenuto"', first.isSkip);
  record(scope, 'tastiera: il focus è visibile', first.outline !== 'none' && first.width >= 2, `${first.outline} ${first.width}px`);
  await page.keyboard.press('Enter');
  const target = await page.evaluate(() => document.activeElement?.id || location.hash);
  record(scope, 'tastiera: il salto porta al contenuto', /contenuto/.test(target), target);

  // Ogni elemento raggiungibile con Tab deve mostrare un indicatore di focus
  // e, una volta raggiunto, non deve restare nascosto sotto una barra fissa (WCAG 2.4.11).
  const report = await page.evaluate(async () => {
    const selector = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';
    const describe = (el) =>
      el.tagName.toLowerCase() +
      (el.id ? `#${el.id}` : el.className && typeof el.className === 'string' ? `.${el.className.split(' ')[0]}` : '');
    const missing = [];
    const obscured = [];
    document.documentElement.style.scrollBehavior = 'auto';
    for (const el of document.querySelectorAll(selector)) {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (style.display === 'none' || style.visibility === 'hidden' || rect.width === 0 || rect.height === 0) continue;
      if (el.closest('dialog:not([open])') || el.closest('[hidden]') || el.disabled) continue;
      const closed = el.closest('details:not([open])');
      if (closed && !(el.tagName === 'SUMMARY' && el.parentElement === closed)) continue;
      el.focus();
      if (document.activeElement !== el) continue;
      if (el.matches(':focus-visible')) {
        const focused = getComputedStyle(el);
        const sibling = el.matches('input[type="radio"], input[type="checkbox"]') ? el.nextElementSibling : null;
        const siblingOutline = sibling ? getComputedStyle(sibling).outlineStyle : 'none';
        const hasRing = focused.outlineStyle !== 'none' && parseFloat(focused.outlineWidth) >= 1;
        const hasShadow = focused.boxShadow !== 'none';
        if (!hasRing && !hasShadow && siblingOutline === 'none') missing.push(describe(el));
      }
      // I campi fanno ritirare la barra dei contatti: sono verificati a parte, con le attese del caso.
      if (el.matches('input, select, textarea')) continue;
      await new Promise((r) => requestAnimationFrame(() => r()));
      let box = el.getBoundingClientRect();
      if (box.top + box.height / 2 < 0 || box.top + box.height / 2 > window.innerHeight) {
        // La pagina può essere ancora in assestamento (immagini, barra dei contatti): si riprova una volta.
        await new Promise((r) => setTimeout(r, 150));
        el.focus();
        await new Promise((r) => requestAnimationFrame(() => r()));
        box = el.getBoundingClientRect();
      }
      const x = Math.min(Math.max(box.left + box.width / 2, 1), window.innerWidth - 1);
      const y = box.top + box.height / 2;
      if (y < 0 || y > window.innerHeight) {
        obscured.push(`${describe(el)} resta fuori dallo schermo`);
        continue;
      }
      const top = document.elementFromPoint(x, y);
      if (!top || el.contains(top) || top.contains(el)) continue;
      // Conta solo se a coprirlo è qualcosa di fisso o appiccicato al bordo.
      for (let node = top; node && node !== document.body; node = node.parentElement) {
        const position = getComputedStyle(node).position;
        if ((position === 'fixed' || position === 'sticky') && !node.contains(el)) {
          obscured.push(`${describe(el)} coperto da ${describe(node)}`);
          break;
        }
      }
    }
    document.activeElement?.blur?.();
    document.documentElement.style.scrollBehavior = '';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return { missing, obscured };
  });
  record(scope, 'tastiera: tutti i controlli hanno un indicatore di focus', report.missing.length === 0, [...new Set(report.missing)].slice(0, 5).join(', '));
  record(scope, 'tastiera: l’elemento con il focus non è mai coperto da barre fisse', report.obscured.length === 0, [...new Set(report.obscured)].slice(0, 5).join(', '));
}

/** Le sezioni raggiunte con un collegamento interno non devono finire sotto le barre appiccicate in alto. */
async function testAnchors(page, scope, lang) {
  const t = texts[lang];
  const ids = [t.anchors.rooms, t.anchors.services, t.anchors.directions, t.anchors.availability, t.anchors.contact];
  const problems = [];
  let tested = 0;
  for (const id of ids) {
    const exists = await page.evaluate((value) => Boolean(document.getElementById(value)), id);
    if (!exists) continue;
    await page.evaluate((value) => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.location.hash = '';
      window.location.hash = `#${value}`;
    }, id);
    await settle(page);
    const result = await page.evaluate((value) => {
      const target = document.getElementById(value);
      const rect = target.getBoundingClientRect();
      let barBottom = 0;
      let bar = '';
      for (const el of document.querySelectorAll('body *')) {
        const style = getComputedStyle(el);
        if (style.position !== 'fixed' && style.position !== 'sticky') continue;
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        const box = el.getBoundingClientRect();
        if (box.width < window.innerWidth * 0.5 || box.height === 0 || box.height > window.innerHeight * 0.4) continue;
        // Solo ciò che in questo momento è attaccato al bordo superiore
        if (box.top > 4 || box.bottom <= 0 || el.contains(target)) continue;
        if (box.bottom > barBottom) {
          barBottom = box.bottom;
          bar = (typeof el.className === 'string' && el.className.split(' ')[0]) || el.tagName.toLowerCase();
        }
      }
      return { top: Math.round(rect.top), barBottom: Math.round(barBottom), bar, inView: rect.top < window.innerHeight && rect.bottom > 0 };
    }, id);
    tested += 1;
    if (!result.inView) problems.push(`#${id}: non raggiunta`);
    else if (result.top < result.barBottom - 2) problems.push(`#${id} inizia a ${result.top}px ma ${result.bar} arriva a ${result.barBottom}px`);
  }
  await toTop(page);
  record(scope, `ancore: le sezioni raggiunte dai collegamenti non finiscono sotto barre fisse (${tested} provate)`, tested >= 3 && problems.length === 0, problems.join('; '));
}

async function testLightbox(page, scope, triggerSelector) {
  const trigger = page.locator(triggerSelector).first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const dialog = page.locator('dialog[data-lightbox]');
  await dialog.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  const open = await dialog.evaluate((d) => d.open);
  record(scope, 'galleria: si apre a tutto schermo', open);
  if (!open) return;

  await page.locator('dialog[data-lightbox] img').first().waitFor({ state: 'visible' });
  await page.waitForFunction(() => {
    const img = document.querySelector('dialog[data-lightbox] img');
    return img && img.complete && img.naturalWidth > 0;
  }, null, { timeout: 15000 }).catch(() => {});
  const first = await page.evaluate(() => {
    const dock = document.querySelector('[data-dock]');
    const rect = dock?.getBoundingClientRect();
    const dockShown = dock && getComputedStyle(dock).display !== 'none' && getComputedStyle(dock).visibility !== 'hidden' && rect.height > 0 && rect.top < window.innerHeight;
    const over = dockShown ? document.elementFromPoint(rect.left + rect.width / 2, Math.min(rect.top + rect.height / 2, window.innerHeight - 2)) : null;
    return {
      counter: document.querySelector('[data-lightbox-counter]')?.textContent ?? '',
      src: document.querySelector('dialog[data-lightbox] img')?.currentSrc ?? '',
      loaded: (document.querySelector('dialog[data-lightbox] img')?.naturalWidth ?? 0) > 0,
      caption: document.querySelector('[data-lightbox-caption]')?.textContent ?? '',
      focusInside: document.querySelector('dialog[data-lightbox]')?.contains(document.activeElement) ?? false,
      dockAbove: over ? !over.closest('dialog[data-lightbox]') : false,
    };
  });
  record(scope, 'galleria: la foto grande è caricata', first.loaded, first.src);
  record(scope, 'galleria: contatore e didascalia presenti', /\d+/.test(first.counter) && first.caption.length > 5, `${first.counter} / ${first.caption}`);
  record(scope, 'galleria: il focus è dentro la finestra', first.focusInside);
  record(scope, 'galleria: nessuna barra fissa sopra la foto aperta', !first.dockAbove);

  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(250);
  const second = await page.evaluate(() => document.querySelector('[data-lightbox-counter]')?.textContent ?? '');
  record(scope, 'galleria: freccia destra passa alla foto successiva', second !== first.counter, `${first.counter} → ${second}`);

  await page.locator('[data-lightbox-prev]').click();
  await page.waitForTimeout(250);
  const back = await page.evaluate(() => document.querySelector('[data-lightbox-counter]')?.textContent ?? '');
  record(scope, 'galleria: il pulsante "precedente" torna indietro', back === first.counter, back);

  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const closed = await page.evaluate(() => ({
    open: document.querySelector('dialog[data-lightbox]')?.open ?? true,
    focusOnTrigger: document.activeElement?.hasAttribute('data-lightbox-group') ?? false,
  }));
  record(scope, 'galleria: Esc chiude e riporta il focus alla foto di partenza', !closed.open && closed.focusOnTrigger);
}

async function testCalendar(page, scope) {
  const calendar = page.locator('availability-calendar').first();
  await calendar.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('availability-calendar td.cal__day'), null, { timeout: 8000 }).catch(() => {});

  const initial = await calendar.evaluate((el) => ({
    notice: el.querySelector('.cal__notice')?.textContent ?? '',
    month: el.dataset.month,
    room: el.dataset.activeRoom,
    days: el.querySelectorAll('td.cal__day').length,
    free: el.querySelectorAll('td.is-free').length,
    busy: el.querySelectorAll('td.is-busy').length,
    spoken: [...el.querySelectorAll('td.cal__day')].every((td) => td.querySelector('.sr-only')?.textContent?.trim().length > 2),
    legend: el.querySelectorAll('.cal__legend li').length,
    updated: el.querySelector('[data-cal-updated]')?.textContent ?? '',
    prevDisabled: el.querySelector('[data-cal-prev]')?.disabled,
    radios: el.querySelectorAll('input[type="radio"]').length,
    label: el.getAttribute('aria-label') ?? '',
    meta: el.querySelector('.cal__meta')?.textContent ?? '',
    selectable: el.querySelectorAll('td.cal__day button, td.cal__day a, td.cal__day[tabindex], td.cal__day[role="button"]').length,
  }));
  record(scope, 'calendario: avviso "dimostrativa" ben visibile', /dimostrativ|[Dd]emonstration/.test(initial.notice), initial.notice.slice(0, 60));
  record(scope, 'calendario: i giorni del mese sono disegnati', initial.days >= 28, `${initial.days} giorni`);
  record(scope, 'calendario: ogni giorno riporta lo stato anche come testo', initial.spoken);
  record(scope, 'calendario: legenda con i tre stati', initial.legend === 3, `${initial.legend} voci`);
  record(scope, 'calendario: i dati simulati non dichiarano aggiornamenti reali', /dimostrativ|demonstration/i.test(initial.updated), initial.updated);
  record(scope, 'calendario: non si può andare nel passato', initial.prevDisabled === true);
  record(scope, 'calendario: ha un nome accessibile con la camera', initial.label.length > 10, initial.label);
  record(scope, 'calendario: dichiarato di sola consultazione (le date non si selezionano)', /consultazione|reference only/i.test(initial.meta) && initial.selectable === 0, initial.meta.slice(0, 80));

  // Mese successivo e ritorno
  await calendar.locator('[data-cal-next]').click();
  const next = await calendar.evaluate((el) => ({ month: el.dataset.month, live: el.querySelector('[data-cal-live]')?.textContent ?? '' }));
  record(scope, 'calendario: "mese successivo" cambia mese e lo annuncia', next.month > initial.month && next.live.length > 10, `${initial.month} → ${next.month}`);
  const statuses = await calendar.evaluate((el) => ({
    free: el.querySelectorAll('td.is-free').length,
    busy: el.querySelectorAll('td.is-busy').length,
    struck: [...el.querySelectorAll('td.is-busy .cal__num')].every((n) => getComputedStyle(n).textDecorationLine.includes('line-through')),
  }));
  record(scope, 'calendario: date disponibili e occupate distinte (anche senza colore)', statuses.free > 0 && statuses.busy > 0 && statuses.struck, `${statuses.free} libere, ${statuses.busy} occupate`);
  await calendar.locator('[data-cal-prev]').click();
  const back = await calendar.evaluate((el) => el.dataset.month);
  record(scope, 'calendario: "mese precedente" torna indietro', back === initial.month, back);

  // Oltre l'orizzonte dei dati le date non sono verificate
  for (let i = 0; i < 11; i++) await calendar.locator('[data-cal-next]').click();
  const far = await calendar.evaluate((el) => ({
    unknown: el.querySelectorAll('.cal__month:first-child td.is-unknown').length,
    free: el.querySelectorAll('.cal__month:first-child td.is-free').length,
    marks: el.querySelectorAll('.cal__month:first-child td.is-unknown .cal__mark').length,
  }));
  record(scope, 'calendario: oltre i dati noti le date risultano "non verificate"', far.unknown > 20 && far.free === 0 && far.marks === far.unknown, `${far.unknown} non verificate, ${far.free} libere`);
  for (let i = 0; i < 11; i++) await calendar.locator('[data-cal-prev]').click();

  if (initial.radios > 1) {
    // Cambio camera: ogni camera ha i propri dati
    const before = await calendar.evaluate((el) => [...el.querySelectorAll('td.cal__day')].map((td) => td.dataset.status).join(''));
    await calendar.locator('label.cal__room').nth(1).click();
    const second = await calendar.evaluate((el) => ({
      room: el.dataset.activeRoom,
      pattern: [...el.querySelectorAll('td.cal__day')].map((td) => td.dataset.status).join(''),
    }));
    record(scope, 'calendario: cambiando camera cambiano i dati', second.room !== initial.room && second.pattern !== before, `${initial.room} → ${second.room}`);

    // Camera senza calendario collegato: tutto "non verificato", mai "disponibile"
    await calendar.locator('label.cal__room').last().click();
    const last = await calendar.evaluate((el) => ({
      state: el.dataset.state,
      free: el.querySelectorAll('td.is-free').length,
      unknown: el.querySelectorAll('td.is-unknown').length,
      message: el.querySelector('[data-cal-state]')?.textContent ?? '',
      hidden: el.querySelector('[data-cal-state]')?.hidden,
    }));
    record(scope, 'calendario: camera non collegata → nessuna data "disponibile"', last.state === 'unconfigured' && last.free === 0 && last.unknown > 0 && !last.hidden, `${last.unknown} non verificate; "${last.message.slice(0, 50)}"`);

    // Tastiera: le camere sono un gruppo di opzioni
    await calendar.locator('input[type="radio"]').first().focus();
    await page.keyboard.press('ArrowRight');
    const viaKeyboard = await calendar.evaluate((el) => el.querySelector('input[type="radio"]:checked')?.value);
    record(scope, 'calendario: la camera si cambia anche con le frecce', viaKeyboard !== undefined && viaKeyboard !== initial.room, viaKeyboard);
    await calendar.locator('label.cal__room').first().click();

    // "Chiedi disponibilità" dal calendario porta la camera scelta nel modulo
    await calendar.locator('label.cal__room').nth(2).click();
    const chosen = await calendar.evaluate((el) => el.dataset.activeRoom);
    await calendar.locator('[data-cal-ask]').click();
    await settle(page);
    const inForm = await page.evaluate(() => document.querySelector('request-builder select[name="room"]')?.value ?? null);
    record(scope, 'calendario: "Chiedi disponibilità" porta la camera scelta nel modulo', inForm === chosen, `${chosen} → ${inForm}`);
    await calendar.locator('label.cal__room').first().click();
  }
}

/** Date relative a oggi (fuso della struttura), in formato AAAA-MM-GG. */
function romeDates(page) {
  return page.evaluate(() => {
    const iso = (offset) => {
      const d = new Date(Date.now() + offset * 86400000);
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
    };
    return { yesterday: iso(-1), tomorrow: iso(1), arrival: iso(10), before: iso(9), departure: iso(13) };
  });
}

/** Stato del modulo di richiesta così come lo vede l'utente. */
function requestState(builder) {
  return builder.evaluate((el) => {
    const text = (selector) => {
      const node = el.querySelector(selector);
      return node && !node.hidden && getComputedStyle(node).display !== 'none' ? (node.textContent ?? '').trim() : '';
    };
    const field = (name) => el.querySelector(`[name="${name}"]`);
    const copy = el.querySelector('[data-req-copy]');
    return {
      status: el.dataset.status,
      message: (el.querySelector('[data-req-message]')?.textContent ?? '').trim(),
      datesError: text('[data-req-dates-error]'),
      datesHint: text('[data-req-dates-hint]'),
      guestsError: text('[data-req-guests-error]'),
      note: text('[data-req-guests-note]'),
      room: field('room')?.value ?? null,
      guests: field('guests')?.value ?? null,
      arrivalInvalid: field('arrival')?.getAttribute('aria-invalid'),
      departureInvalid: field('departure')?.getAttribute('aria-invalid'),
      guestsInvalid: field('guests')?.getAttribute('aria-invalid'),
      copyDisabled: copy?.getAttribute('aria-disabled') === 'true',
      live: (el.querySelector('[data-req-status]')?.textContent ?? '').trim(),
      focus: document.activeElement?.getAttribute('name') ?? document.activeElement?.tagName ?? '',
      errorRole: el.querySelector('[data-req-dates-error]')?.getAttribute('role'),
      described: (field('departure')?.getAttribute('aria-describedby') ?? '').split(' ').includes(el.querySelector('[data-req-dates-error]')?.id ?? '-'),
      errorGap: (() => {
        const error = el.querySelector('[data-req-dates-error]');
        const input = field('departure');
        if (!error || error.hidden || !input) return null;
        return Math.round(error.getBoundingClientRect().top - input.getBoundingClientRect().bottom);
      })(),
      sendLink: el.querySelector('a[data-req-send]')?.getAttribute('href') ?? null,
      sendDemo: el.querySelector('button.is-demo[aria-disabled="true"]') !== null,
    };
  });
}

async function testRequest(page, scope, lang) {
  const t = texts[lang];
  const r = t.request;
  const name = (id) => rooms.find((room) => room.id === id).name[lang];
  const builder = page.locator('request-builder').first();
  await builder.scrollIntoViewIfNeeded();
  const select = builder.locator('select[name="room"]');
  const arrival = builder.locator('input[name="arrival"]');
  const departure = builder.locator('input[name="departure"]');
  const guests = builder.locator('input[name="guests"]');
  const dates = await romeDates(page);
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  // Gli appunti sono condivisi fra le pagine in prova: si annota qui che cosa la pagina chiede di copiare.
  await page.evaluate(() => {
    const original = navigator.clipboard.writeText.bind(navigator.clipboard);
    window.__copied = [];
    navigator.clipboard.writeText = (text) => {
      window.__copied.push(text);
      return original(text);
    };
  });
  const copiedTexts = () => page.evaluate(() => window.__copied);

  // 1) Richiesta generica: nessuna camera, nessuna data
  await select.selectOption('');
  await arrival.fill('');
  await departure.fill('');
  await guests.fill('2');
  let state = await requestState(builder);
  record(scope, 'richiesta: senza date è una richiesta generica valida', state.status === 'ready' && state.message.includes(r.msgAnyRoom) && !state.copyDisabled, state.message);

  // 2) Richiesta completa
  await select.selectOption('tripla-deluxe');
  await arrival.fill(dates.arrival);
  await departure.fill(dates.departure);
  await guests.fill('3');
  state = await requestState(builder);
  const nights = r.msgNights.replace('{n}', '3');
  const three = r.msgGuests.replace('{n}', '3');
  record(scope, 'richiesta: il messaggio riporta camera, date, notti e ospiti', state.status === 'ready' && state.message.includes(name('tripla-deluxe')) && state.message.includes(nights) && state.message.includes(three) && state.note === '', state.message);

  // 3) Capienza superata: il numero resta quello scritto, compare un avviso con le camere adatte
  await select.selectOption('bianca');
  state = await requestState(builder);
  record(scope, 'richiesta: scegliendo una camera più piccola il numero di ospiti NON viene ridotto', state.guests === '3' && state.message.includes(three), `ospiti: ${state.guests}`);
  record(scope, 'richiesta: avviso con la capienza e le camere adatte', state.note.includes(name('bianca')) && state.note.includes(name('tripla-deluxe')) && state.note.includes(name('quadrupla-deluxe')) && state.status === 'ready', state.note);
  await select.selectOption('tripla-deluxe');
  state = await requestState(builder);
  record(scope, 'richiesta: con la camera adatta l’avviso scompare', state.note === '' && state.guests === '3', state.note);

  // 4) Partenza prima dell'arrivo: errore vicino ai campi, niente invio né copia
  await departure.fill(dates.before);
  state = await requestState(builder);
  record(scope, 'richiesta: partenza prima dell’arrivo → errore accanto alle date', state.status === 'invalid' && state.datesError === r.errorOrder && state.errorGap !== null && state.errorGap >= 0 && state.errorGap < 90, `"${state.datesError}" a ${state.errorGap}px dai campi`);
  record(scope, 'richiesta: l’errore è accessibile (role="alert", campo marcato e descritto)', state.errorRole === 'alert' && state.departureInvalid === 'true' && state.described);
  record(scope, 'richiesta: una richiesta incoerente non produce un messaggio', state.message === r.previewBlocked && state.copyDisabled, state.message);
  await tap(page, builder.locator('[data-req-copy]'));
  await page.waitForTimeout(200);
  state = await requestState(builder);
  const whileBlocked = await copiedTexts();
  record(scope, 'richiesta: "Copia" è bloccata, lo spiega e porta al campo da correggere', state.live === r.blocked && state.focus === 'departure' && whileBlocked.length === 0, `"${state.live}", focus: ${state.focus}, copiati: ${whileBlocked.length}`);

  // 5) Una sola data
  await departure.fill('');
  state = await requestState(builder);
  record(scope, 'richiesta: una sola data non viene ignorata (invito a completare, niente messaggio)', state.status === 'incomplete' && state.datesHint === r.hintDeparture && state.copyDisabled && state.message === r.previewBlocked, state.datesHint);

  // 6) Arrivo nel passato
  await arrival.fill(dates.yesterday);
  await departure.fill(dates.tomorrow);
  state = await requestState(builder);
  record(scope, 'richiesta: data di arrivo passata → errore', state.status === 'invalid' && state.datesError === r.errorPast && state.arrivalInvalid === 'true', state.datesError);

  // 7) Ospiti non validi
  await arrival.fill(dates.arrival);
  await departure.fill(dates.departure);
  await guests.fill('0');
  state = await requestState(builder);
  record(scope, 'richiesta: numero di ospiti non valido → errore e blocco', state.status === 'invalid' && state.guestsError === r.errorGuests && state.guestsInvalid === 'true' && state.copyDisabled, state.guestsError);
  await guests.fill('3');

  // 8) Invio e copia
  state = await requestState(builder);
  record(scope, 'richiesta: invio su WhatsApp in stato dimostrativo (nessun numero)', state.sendLink === null && state.sendDemo);
  await tap(page, builder.locator('[data-req-copy]'));
  await page.waitForTimeout(250);
  const copied = await requestState(builder);
  const pasted = await copiedTexts();
  record(scope, 'richiesta: "Copia il messaggio" copia proprio il testo mostrato', copied.live === r.copied && pasted.length === 1 && pasted[0] === copied.message, pasted.join(' | '));
}

async function testLanguage(page, scope) {
  await toTop(page);
  const before = new URL(page.url()).pathname;
  const link = page.locator('.lang-switch__link[hreflang="en"]:visible').first();
  await link.click();
  await page.waitForLoadState('networkidle');
  const english = await page.evaluate(() => ({ lang: document.documentElement.lang, url: location.pathname, current: document.querySelector('.lang-switch__link[aria-current]')?.getAttribute('hreflang') }));
  record(scope, 'lingue: il selettore porta alla versione inglese', english.lang === 'en' && english.url.includes('/en/') && english.current === 'en', english.url);
  await page.locator('.lang-switch__link[hreflang="it"]:visible').first().click();
  await page.waitForLoadState('networkidle');
  const backPath = new URL(page.url()).pathname;
  record(scope, 'lingue: e riporta a quella italiana', backPath === before && (await page.evaluate(() => document.documentElement.lang)) === 'it', backPath);
}

async function testMenuA(page, scope) {
  await toTop(page);
  const opener = page.locator('[data-menu-open]');
  await opener.click();
  const open = await page.evaluate(() => ({
    open: document.querySelector('dialog[data-menu]')?.open ?? false,
    expanded: document.querySelector('[data-menu-open]')?.getAttribute('aria-expanded'),
    focusInside: document.querySelector('dialog[data-menu]')?.contains(document.activeElement) ?? false,
    links: document.querySelectorAll('dialog[data-menu] nav a').length,
  }));
  record(scope, 'menu: si apre e riceve il focus', open.open && open.expanded === 'true' && open.focusInside, `${open.links} voci`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  const closed = await page.evaluate(() => ({
    open: document.querySelector('dialog[data-menu]')?.open ?? true,
    focus: document.activeElement?.hasAttribute('data-menu-open') ?? false,
  }));
  record(scope, 'menu: Esc lo chiude e riporta il focus al pulsante', !closed.open && closed.focus);

  // Apertura da tastiera e scelta di una voce
  await opener.focus();
  await page.keyboard.press('Enter');
  await page.locator('dialog[data-menu] nav a').nth(1).click();
  await page.waitForTimeout(700);
  const after = await page.evaluate(() => ({
    open: document.querySelector('dialog[data-menu]')?.open ?? true,
    hash: decodeURIComponent(location.hash),
    scrolled: window.scrollY > 200,
  }));
  record(scope, 'menu: scegliere una voce chiude il menu e porta alla sezione', !after.open && after.hash.length > 1 && after.scrolled, after.hash);
}

async function testNavB(page, scope) {
  await toTop(page);
  const toggle = page.locator('[data-nav-toggle]');
  const panelVisible = () => page.locator('[data-nav-panel]').isVisible();
  record(scope, 'menu: chiuso all’apertura della pagina', !(await panelVisible()));
  await toggle.click();
  const open = (await toggle.getAttribute('aria-expanded')) === 'true' && (await panelVisible());
  record(scope, 'menu: il pulsante apre il pannello (aria-expanded)', open);
  const dockWhileOpen = await dockState(page);
  record(scope, 'menu: con il menu aperto la barra dei contatti si fa da parte', !dockWhileOpen.exists || !dockWhileOpen.shown);
  await page.keyboard.press('Escape');
  record(scope, 'menu: Esc lo richiude', !(await panelVisible()) && (await toggle.getAttribute('aria-expanded')) === 'false');
  await toggle.click();
  await page.locator('[data-nav-panel] nav a').first().click();
  await page.waitForTimeout(700);
  const after = await page.evaluate(() => ({ hash: decodeURIComponent(location.hash), scrolled: window.scrollY > 200 }));
  record(scope, 'menu: scegliere una voce porta alla sezione e chiude il pannello', !(await panelVisible()) && after.hash.length > 1 && after.scrolled, after.hash);
}

async function testGalleryFilters(page, scope) {
  const gallery = page.locator('[data-gallery]');
  await gallery.scrollIntoViewIfNeeded();
  const initial = await gallery.evaluate((el) => ({
    visible: [...el.querySelectorAll('li[data-category]')].filter((li) => !li.hidden).length,
    total: el.querySelectorAll('li[data-category]').length,
  }));
  record(scope, 'fotografie: all’inizio solo una selezione', initial.visible === 8 && initial.total > 8, `${initial.visible} di ${initial.total}`);
  await gallery.locator('[data-gallery-toggle]').click();
  const all = await gallery.evaluate((el) => [...el.querySelectorAll('li[data-category]')].filter((li) => !li.hidden).length);
  record(scope, 'fotografie: "Mostra tutte" le rivela tutte', all === initial.total, `${all}`);
  await gallery.locator('[data-filter="outdoors"]').click();
  const filtered = await gallery.evaluate((el) => {
    const shown = [...el.querySelectorAll('li[data-category]')].filter((li) => !li.hidden);
    return {
      count: shown.length,
      onlyOutdoors: shown.every((li) => li.dataset.category === 'outdoors'),
      pressed: el.querySelector('[data-filter="outdoors"]')?.getAttribute('aria-pressed'),
      status: el.querySelector('[data-gallery-status]')?.textContent ?? '',
    };
  });
  record(scope, 'fotografie: il filtro mostra solo la categoria scelta', filtered.count > 0 && filtered.onlyOutdoors && filtered.pressed === 'true' && filtered.status.length > 3, `${filtered.count} foto`);
  await gallery.locator('[data-filter="all"]').click();
}

/** Dove si trova la barra dei contatti e che cosa contiene, in questo istante. */
function dockState(page) {
  return page.evaluate(() => {
    const dock = document.querySelector('[data-dock]');
    if (!dock) return { exists: false };
    const style = getComputedStyle(dock);
    const rect = dock.getBoundingClientRect();
    const shown = style.display !== 'none' && style.visibility !== 'hidden' && rect.height > 0 && rect.top < window.innerHeight - 4 && rect.bottom > 0;
    const part = (selector) => {
      const el = dock.querySelector(selector);
      if (!el) return null;
      const box = el.getBoundingClientRect();
      return { text: (el.textContent ?? '').replace(/\s+/g, ' ').trim(), height: Math.round(box.height), href: el.getAttribute('href') ?? '', clipped: el.scrollWidth > el.clientWidth + 1 };
    };
    // Altre barre fisse appoggiate al bordo inferiore
    const others = [...document.querySelectorAll('body *')].filter((el) => {
      if (el === dock || dock.contains(el) || el.contains(dock) || el.matches('dialog')) return false;
      const s = getComputedStyle(el);
      if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden') return false;
      const box = el.getBoundingClientRect();
      return box.height > 20 && box.width > window.innerWidth * 0.5 && box.bottom > window.innerHeight - 8 && box.top > window.innerHeight * 0.5;
    }).length;
    return {
      exists: true,
      shown,
      position: style.position,
      away: dock.classList.contains('is-away'),
      top: Math.round(rect.top),
      gap: Math.round(window.innerHeight - rect.bottom),
      height: Math.round(rect.height),
      paddingBottom: parseFloat(style.paddingBottom),
      request: part('[data-dock-request]'),
      call: part('[data-dock-call]'),
      others,
      pagePadding: parseFloat(getComputedStyle(document.body).paddingBottom),
    };
  });
}

async function testDock(page, scope, lang) {
  const initial = await dockState(page);
  record(scope, 'barra dei contatti: presente', initial.exists);
  if (!initial.exists) return;

  // A metà pagina, lontano da copertina e contatti, la barra deve essere al suo posto
  await page.evaluate(() => {
    const cards = document.querySelectorAll('[data-room-card]');
    const target = cards[cards.length - 1];
    target?.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  await page.waitForTimeout(500);
  const middle = await dockState(page);
  record(scope, 'barra dei contatti: fissa in basso mentre si scorre', middle.shown && !middle.away && middle.position === 'fixed' && middle.gap >= 0 && middle.gap <= 28, `distanza dal bordo ${middle.gap}px, alta ${middle.height}px`);
  record(scope, 'barra dei contatti: "Chiedi disponibilità" e "Chiama", una sola riga di barre', Boolean(middle.request && middle.call) && middle.others === 0, `${middle.request?.text} · ${middle.call?.text} · altre barre fisse: ${middle.others}`);
  record(scope, 'barra dei contatti: pulsanti alti almeno 44 px, testo intero', (middle.request?.height ?? 0) >= 43.5 && (middle.call?.height ?? 0) >= 43.5 && !middle.request?.clipped && !middle.call?.clipped, `${middle.request?.height}px / ${middle.call?.height}px`);
  record(scope, 'barra dei contatti: "Chiama" non punta a un numero non confermato', !/^tel:/.test(middle.call?.href ?? ''), middle.call?.href);
  record(scope, 'barra dei contatti: occupa meno di un quinto dello schermo', middle.height <= page.viewportSize().height * 0.2, `${middle.height}px`);

  // Regressione: lo scorrimento verso i contatti non deve far sparire il
  // pulsante su cui una persona sta lavorando con la tastiera.
  await page.keyboard.press('Tab');
  await page.locator('[data-dock-request]').focus();
  await page.evaluate(() => document.querySelector('request-builder')?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.waitForTimeout(350);
  const focusedDock = await dockState(page);
  record(scope, 'barra dei contatti: il pulsante raggiunto da tastiera resta visibile anche vicino al modulo', focusedDock.shown && !focusedDock.away);
  await page.evaluate(() => {
    document.activeElement?.blur?.();
    const cards = document.querySelectorAll('[data-room-card]');
    cards[cards.length - 1]?.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  await page.waitForTimeout(350);

  // Tocco su "Chiedi disponibilità": si arriva al modulo e la barra si fa da parte
  await page.locator('[data-dock-request]').click();
  await settle(page);
  const atForm = await page.evaluate(() => {
    const form = document.querySelector('request-builder');
    const rect = form?.getBoundingClientRect();
    return { visible: !!rect && rect.top < window.innerHeight * 0.75 && rect.bottom > 0 };
  });
  record(scope, 'barra dei contatti: "Chiedi disponibilità" porta al modulo', atForm.visible);

  // Nessun campo e nessuna azione del modulo deve restare sotto la barra
  const covered = await page.evaluate(async () => {
    const dock = document.querySelector('[data-dock]');
    const out = [];
    const controls = document.querySelectorAll('request-builder select, request-builder input, request-builder [data-req-copy], request-builder [data-req-send], request-builder .btn');
    for (const el of controls) {
      el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      el.focus();
      await new Promise((r) => setTimeout(r, 320));
      const box = el.getBoundingClientRect();
      const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      if (top && dock && dock.contains(top)) out.push(el.getAttribute('name') ?? el.textContent?.trim().slice(0, 20));
      if (box.bottom > window.innerHeight + 1 || box.top < -1) out.push(`${el.getAttribute('name') ?? 'pulsante'} fuori schermo`);
    }
    document.activeElement?.blur?.();
    return out;
  });
  record(scope, 'barra dei contatti: non copre campi né pulsanti del modulo', covered.length === 0, covered.join(', '));
  await builderFocus(page);
  const typing = await dockState(page);
  record(scope, 'barra dei contatti: si ritira mentre si scrive in un campo', !typing.shown || typing.away, `visibile: ${typing.shown}`);
  await page.evaluate(() => document.activeElement?.blur?.());

  // In fondo alla pagina le ultime righe restano leggibili sopra la barra
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, left: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
  const bottom = await page.evaluate(() => {
    const dock = document.querySelector('[data-dock]');
    const rect = dock.getBoundingClientRect();
    const shown = getComputedStyle(dock).visibility !== 'hidden' && rect.top < window.innerHeight - 4;
    if (!shown) return { ok: true, detail: 'barra ritirata' };
    const links = [...document.querySelectorAll('footer a[href], footer button')].filter((el) => el.getBoundingClientRect().height > 0);
    const hidden = links.filter((el) => {
      const box = el.getBoundingClientRect();
      const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      return box.top < window.innerHeight && top && dock.contains(top);
    });
    return { ok: hidden.length === 0, detail: `${hidden.length} link coperti` };
  });
  record(scope, 'barra dei contatti: in fondo alla pagina non copre il piè di pagina', bottom.ok, bottom.detail);

  // Aree sicure (tacca e barra di sistema), simulate tramite gli strumenti di Chrome
  if (lang === 'it') {
    try {
      await page.evaluate(() => {
        const cards = document.querySelectorAll('[data-room-card]');
        cards[cards.length - 1]?.scrollIntoView({ block: 'center', behavior: 'instant' });
      });
      await page.waitForTimeout(400);
      const before = await dockState(page);
      const client = await page.context().newCDPSession(page);
      await client.send('Emulation.setSafeAreaInsetsOverride', { insets: { bottom: 34, left: 0, right: 0, top: 0 } });
      await page.waitForTimeout(300);
      const after = await dockState(page);
      const grown = Math.round(after.paddingBottom - before.paddingBottom) + (after.gap - before.gap);
      record(scope, 'barra dei contatti: rispetta l’area sicura in basso (simulata: 34 px)', grown >= 30, `spazio aggiunto: ${grown}px`);
      await client.send('Emulation.setSafeAreaInsetsOverride', { insets: {} });
    } catch (error) {
      notes.push(`Aree sicure non simulabili con questa versione di Chrome (${scope}): ${error.message.split('\n')[0]}`);
    }
  }
}

function builderFocus(page) {
  return page.evaluate(async () => {
    const input = document.querySelector('request-builder input[name="guests"]');
    input?.scrollIntoView({ block: 'center', behavior: 'instant' });
    input?.focus();
    await new Promise((r) => setTimeout(r, 450));
  });
}

/**
 * IL PERCORSO DA TELEFONO
 * "Cerco una camera per tre persone, voglio capire come arrivare e preparare una richiesta."
 * Si contano i tocchi e si verifica che i dati non vengano alterati lungo la strada.
 */
async function testJourney(page, scope, lang, shots) {
  const t = texts[lang];
  const triple = rooms.find((room) => room.id === 'tripla-deluxe');
  let taps = 0;

  // 1) Le camere si trovano subito e si confrontano sugli stessi elementi
  const overview = await page.evaluate(
    ({ list, anchor }) => {
      const vh = window.innerHeight;
      const shown = (el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
      };
      const cards = list.map((room) => {
        const card = [...document.querySelectorAll(`[data-room-card="${room.id}"]`)].find(shown);
        if (!card) return { id: room.id, found: false };
        const request = [...card.querySelectorAll('[data-room-request]')].find(shown);
        const others = [...card.querySelectorAll('a[href], button')].filter((el) => shown(el) && !el.matches('[data-room-request]'));
        return {
          id: room.id,
          found: true,
          text: card.innerText.replace(/\s+/g, ' ').toLowerCase(),
          photo: [...card.querySelectorAll('img')].some((img) => img.getBoundingClientRect().width >= 60),
          request: Boolean(request),
          requestHeight: request ? Math.round(request.getBoundingClientRect().height) : 0,
          requestName: request ? (request.getAttribute('aria-label') ?? request.textContent ?? '').trim() : '',
          details: others.length,
          top: Math.round(card.getBoundingClientRect().top + window.scrollY),
        };
      });
      const section = document.getElementById(anchor);
      const summaries = [...document.querySelectorAll('[data-room-summary]')].filter(shown).map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY));
      const link = [...document.querySelectorAll(`a[href$="#${anchor}"]`)].find((el) => {
        const rect = el.getBoundingClientRect();
        return shown(el) && rect.top >= 0 && rect.bottom <= vh;
      });
      return {
        cards,
        sectionText: (section?.innerText ?? '').replace(/\s+/g, ' ').toLowerCase(),
        sectionTop: section ? Math.round(section.getBoundingClientRect().top + window.scrollY) : null,
        linkInFirstScreen: Boolean(link),
        summaries,
        vh,
      };
    },
    { list: rooms.map((room) => ({ id: room.id })), anchor: t.anchors.rooms },
  );

  const firstCardTop = Math.min(...overview.cards.filter((card) => card.found).map((card) => card.top), ...overview.summaries, Infinity);
  const reachable = overview.linkInFirstScreen || firstCardTop < overview.vh * 2;
  record(scope, 'percorso: le camere si raggiungono subito (link nel primo schermo o entro due schermate)', reachable, overview.linkInFirstScreen ? 'link nel primo schermo' : `prime camere a ${firstCardTop}px dall’inizio`);

  const problems = [];
  for (const card of overview.cards) {
    const room = rooms.find((item) => item.id === card.id);
    const label = room.name[lang];
    if (!card.found) {
      problems.push(`${label}: scheda assente`);
      continue;
    }
    if (!card.text.includes(norm(label))) problems.push(`${label}: nome`);
    if (!new RegExp(`(^|[^0-9])${room.guests}\\s*(ospiti|ospite|persone|guests|guest|people)`).test(card.text)) problems.push(`${label}: ospiti`);
    if (!card.text.includes(norm(room.beds[lang]))) problems.push(`${label}: letti`);
    const viewWord = room.view === 'garden' ? /giardino|garden/ : /panoram/;
    if (!viewWord.test(card.text)) problems.push(`${label}: vista`);
    if (!card.photo) problems.push(`${label}: foto`);
    if (!card.request) problems.push(`${label}: azione di richiesta`);
    else if (!norm(card.requestName).includes(norm(label))) problems.push(`${label}: il nome dell’azione non cita la camera`);
    if (card.details < 1) problems.push(`${label}: azione per i dettagli o le foto`);
  }
  record(scope, 'percorso: quattro schede camera confrontabili (foto, nome, ospiti, letti, vista, dettagli, richiesta)', problems.length === 0, problems.join('; '));
  const bath = lang === 'it' ? /bagno/ : /bathroom/;
  const outdoor = lang === 'it' ? /spazio (esterno|all’aperto|all'aperto)/ : /outdoor/;
  const everyCard = overview.cards.every((card) => card.found && bath.test(card.text) && outdoor.test(card.text));
  record(scope, 'percorso: bagno e spazio esterno indicati (sulla scheda o una volta per tutte)', everyCard || (bath.test(overview.sectionText) && outdoor.test(overview.sectionText)));

  // 2) Camera per tre: la Tripla Deluxe
  const card = page.locator('[data-room-card="tripla-deluxe"]:visible').first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  if (shots) await page.screenshot({ path: join(shotsDir, `${shots}-percorso-1-camere.jpg`), type: 'jpeg', quality: 76 });
  const requestButton = card.locator('[data-room-request]:visible').first();
  await requestButton.click();
  taps += 1;
  await settle(page);
  const builder = page.locator('request-builder').first();
  let state = await requestState(builder);
  const landed = await page.evaluate(() => {
    const select = document.querySelector('request-builder select[name="room"]');
    const rect = select?.getBoundingClientRect();
    const dock = document.querySelector('[data-dock]');
    const top = rect ? document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2) : null;
    return { inView: !!rect && rect.top >= 0 && rect.bottom <= window.innerHeight, covered: Boolean(top && dock?.contains(top)) };
  });
  record(scope, 'percorso: "Chiedi disponibilità" sulla Tripla apre il modulo con la camera già scelta', state.room === 'tripla-deluxe' && state.message.includes(triple.name[lang]), `camera nel modulo: ${state.room}`);
  record(scope, 'percorso: dopo il tocco il modulo è sullo schermo, non coperto', landed.inView && !landed.covered, `in vista: ${landed.inView}, coperto: ${landed.covered}`);

  await builder.locator('input[name="guests"]').fill('3');
  const dates = await romeDates(page);
  await builder.locator('input[name="arrival"]').fill(dates.arrival);
  await builder.locator('input[name="departure"]').fill(dates.departure);
  await page.evaluate(() => document.activeElement?.blur?.());
  state = await requestState(builder);
  const expected = t.request.msgGuests.replace('{n}', '3');
  record(scope, 'percorso: tre ospiti nella Tripla → messaggio pronto, nessun avviso', state.status === 'ready' && state.guests === '3' && state.message.includes(expected) && state.note === '', state.message);
  if (shots) {
    await builder.evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(shotsDir, `${shots}-percorso-2-richiesta.jpg`), type: 'jpeg', quality: 76 });
  }

  // 3) Come arrivare: auto (con parcheggio), treno, autobus
  const anchor = t.anchors.directions;
  const navLink = await page.evaluate((id) => document.querySelectorAll(`a[href$="#${id}"]`).length, anchor);
  const sample = (text) => text.split(/[.:]/)[0].trim();
  const wanted = [sample(t.directions.carText), sample(t.directions.trainText), sample(t.directions.busText)];
  const locate = () =>
    page.evaluate(
      ({ id, phrases }) => {
        const section = document.getElementById(id);
        if (!section) return { section: false };
        section.scrollIntoView({ block: 'start', behavior: 'instant' });
        const all = [...document.querySelectorAll('main *')].filter((el) => el.children.length === 0 || [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 20));
        const result = phrases.map((phrase) => {
          const node = all.find((el) => el.textContent.includes(phrase));
          if (!node) return { phrase, present: false, visible: false, closed: false };
          const rect = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          const closed = node.closest('details:not([open])');
          const visible = !closed && style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          if (closed) closed.setAttribute('data-verify-open', '');
          return { phrase, present: true, visible, closed: Boolean(closed) };
        });
        return { section: true, result };
      },
      { id: anchor, phrases: wanted },
    );
  let directions = await locate();
  if (directions.section && directions.result.some((item) => item.closed)) {
    // Sezioni a fisarmonica: un tocco per aprirle
    const summaries = page.locator('details[data-verify-open] > summary');
    const count = await summaries.count();
    for (let i = 0; i < count; i++) {
      await summaries.nth(i).scrollIntoViewIfNeeded();
      await summaries.nth(i).click();
      taps += 1;
    }
    await page.waitForTimeout(300);
    directions = await locate();
  }
  const missing = directions.section ? directions.result.filter((item) => !item.visible).map((item) => item.phrase.slice(0, 30)) : ['sezione assente'];
  record(scope, 'percorso: "Come arrivare" si trova (voce di navigazione) e si legge: auto e parcheggio, treno, autobus', missing.length === 0 && navLink > 0, missing.length ? `non visibili: ${missing.join(' / ')}` : `link alla sezione: ${navLink}`);
  const parking = await page.evaluate((word) => document.querySelector('main')?.innerText.toLowerCase().includes(word), lang === 'it' ? 'parcheggio' : 'parking');
  record(scope, 'percorso: il parcheggio è indicato', parking === true);
  if (shots) {
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(shotsDir, `${shots}-percorso-3-come-arrivare.jpg`), type: 'jpeg', quality: 76 });
  }

  // 4) Ritorno alla richiesta dalla barra dei contatti: i dati sono rimasti quelli inseriti
  const dock = await dockState(page);
  if (dock.exists && dock.shown && !dock.away) {
    await page.locator('[data-dock-request]').click();
    taps += 1;
    await settle(page);
  } else {
    await builder.scrollIntoViewIfNeeded();
  }
  state = await requestState(builder);
  const back = await page.evaluate(() => {
    const rect = document.querySelector('request-builder')?.getBoundingClientRect();
    return !!rect && rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
  });
  record(scope, 'percorso: tornando alla richiesta camera, date e ospiti sono rimasti invariati', back && state.room === 'tripla-deluxe' && state.guests === '3' && state.status === 'ready' && state.message.includes(expected), `camera ${state.room}, ospiti ${state.guests}`);

  // 5) Il messaggio si può portare via
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await tap(page, builder.locator('[data-req-copy]'));
  taps += 1;
  await page.waitForTimeout(250);
  const done = await requestState(builder);
  record(scope, `percorso: completato in ${taps} tocchi (camera → richiesta → come arrivare → richiesta → copia)`, done.live === t.request.copied && taps <= 6, done.live);
}

/** Testo ingrandito al 150%: niente scorrimento orizzontale, niente testo tagliato, azioni ancora raggiungibili. */
async function testTextSize(page, scope) {
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '150%';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    await document.fonts.ready;
    let last = -1;
    for (let i = 0; i < 12; i++) {
      const now = document.documentElement.scrollWidth + document.documentElement.scrollHeight;
      if (now === last) break;
      last = now;
      await new Promise((r) => setTimeout(r, 150));
    }
  });
  const facts = await page.evaluate(() => {
    const clipped = [];
    for (const el of document.querySelectorAll('main *, header *, footer *, [data-dock] *')) {
      if (el.closest('.sr-only, dialog:not([open]), [hidden]') || el.matches('.sr-only')) continue;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const hasText = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim().length > 1);
      if (!hasText) continue;
      const hides = style.overflowX === 'hidden' || style.overflowX === 'clip' || style.textOverflow === 'ellipsis';
      if (hides && el.scrollWidth > el.clientWidth + 2) clipped.push((el.textContent ?? '').trim().slice(0, 24));
    }
    // Chi sporge oltre il bordo destro (per dire dove guardare, se il controllo fallisce)
    const limit = document.documentElement.clientWidth;
    const wide = [];
    for (const el of document.querySelectorAll('body *')) {
      if (getComputedStyle(el).display === 'none' || el.closest('dialog:not([open]), .sr-only, [hidden]')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.right > limit + 1 && rect.left < limit) {
        wide.push(`${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? `.${el.className.split(' ')[0]}` : ''} (fino a ${Math.round(rect.right)}px)`);
      }
    }
    return { scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, clientWidth: limit, clipped: [...new Set(clipped)], wide: [...new Set(wide)].slice(0, 6) };
  });
  const width = page.viewportSize().width;
  record(scope, 'testo ingrandito al 150%: nessuno scorrimento orizzontale', facts.scrollWidth <= width && facts.innerWidth <= width, `contenuto largo ${facts.scrollWidth}px su una finestra di ${width}px (impaginazione: ${facts.innerWidth}px, utile: ${facts.clientWidth}px): ${facts.wide.join(', ')}`);
  record(scope, 'testo ingrandito al 150%: nessun testo tagliato', facts.clipped.length === 0, facts.clipped.slice(0, 5).join(' | '));

  await page.evaluate(() => {
    const cards = document.querySelectorAll('[data-room-card]');
    cards[cards.length - 1]?.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  await page.waitForTimeout(500);
  const dock = await dockState(page);
  if (dock.exists) {
    record(scope, 'testo ingrandito al 150%: la barra dei contatti resta utilizzabile e contenuta', dock.shown && Boolean(dock.request) && !dock.request.clipped && dock.height <= page.viewportSize().height * 0.3, `alta ${dock.height}px`);
    record(scope, 'testo ingrandito al 150%: lo spazio in fondo alla pagina segue l’altezza della barra', dock.pagePadding >= dock.height - 2, `barra ${dock.height}px, spazio ${Math.round(dock.pagePadding)}px`);
  }
  const request = page.locator('[data-room-card="tripla-deluxe"]:visible [data-room-request]:visible').first();
  await request.scrollIntoViewIfNeeded();
  await request.click();
  await settle(page);
  const room = await page.evaluate(() => document.querySelector('request-builder select[name="room"]')?.value);
  record(scope, 'testo ingrandito al 150%: la richiesta per una camera funziona ancora', room === 'tripla-deluxe', String(room));
}

/** Movimento ridotto: nessuna animazione o transizione percepibile, scorrimento non animato. */
async function testReducedMotion(page, scope) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = page.viewportSize().height;
  const running = new Set();
  for (let y = 0; y < total; y += step) {
    await page.evaluate((top) => window.scrollTo({ top, left: 0, behavior: 'instant' }), y);
    await page.waitForTimeout(90);
    const found = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((animation) => animation.playState === 'running' && Number(animation.effect?.getComputedTiming().duration ?? 0) > 120)
        .map((animation) => {
          const target = animation.effect?.target;
          return target ? target.tagName.toLowerCase() + (typeof target.className === 'string' && target.className ? `.${target.className.split(' ')[0]}` : '') : 'sconosciuto';
        }),
    );
    for (const item of found) running.add(item);
  }
  const facts = await page.evaluate(() => ({
    behaviour: getComputedStyle(document.documentElement).scrollBehavior,
    media: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    autoplay: document.querySelectorAll('video[autoplay], marquee').length,
  }));
  record(scope, 'movimento ridotto: nessuna animazione o transizione in corso scorrendo la pagina', facts.media && running.size === 0, [...running].slice(0, 5).join(', '));
  record(scope, 'movimento ridotto: scorrimento non animato, nessun contenuto in movimento automatico', facts.behaviour !== 'smooth' && facts.autoplay === 0, facts.behaviour);
}

// ───────────────────────── programma ─────────────────────────

const started = Date.now();
await mkdir(shotsDir, { recursive: true });
if (!(await stat(join(dist, 'index.html')).catch(() => null))) {
  console.error('La cartella dist/ non esiste: esegui prima "npm run build".');
  process.exit(1);
}

const { server, origin } = await startServer();
const browser = await chromium.launch({
  headless: true,
  channel: process.env.PLAYWRIGHT_EXECUTABLE ? undefined : (process.env.PLAYWRIGHT_CHANNEL ?? 'chrome'),
  executablePath: process.env.PLAYWRIGHT_EXECUTABLE || undefined,
});
const browserVersion = browser.version();

// Proposte da controllare: tutte, oppure solo alcune con VERIFY_ONLY=c  (o VERIFY_ONLY=c,d)
const ALL_VARIANTS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const only = (process.env.VERIFY_ONLY ?? '')
  .split(',')
  .map((value) => value.trim().toLowerCase())
  .filter(Boolean);
const active = only.length ? ALL_VARIANTS.filter((variant) => only.includes(variant)) : ALL_VARIANTS;
const everything = only.length === 0;

const roomIt = '/demo-b/camere/camera-bianca/';
const roomPages = [
  roomIt,
  '/demo-b/camere/camera-gialla/',
  '/demo-b/camere/tripla-deluxe/',
  '/demo-b/camere/quadrupla-deluxe/',
  '/demo-b/en/rooms/white-room/',
  '/demo-b/en/rooms/yellow-room/',
  '/demo-b/en/rooms/deluxe-triple/',
  '/demo-b/en/rooms/deluxe-quadruple/',
];

const pages = everything ? ['/', '/404.html'] : [];
for (const variant of active) {
  pages.push(`/demo-${variant}/`, `/demo-${variant}/en/`, `/demo-${variant}/privacy/`, `/demo-${variant}/en/privacy/`);
  if (variant === 'b') pages.push(...roomPages);
}

/**
 * Controlli aggiuntivi propri di una proposta: file facoltativo
 * scripts/verify-extra/<lettera>.mjs che può esportare
 *   export async function prepare(page) { … }      ← eseguita appena caricata ogni pagina della
 *                                                     proposta (es. per aprire pannelli chiusi)
 *   export default async function ({ page, scope, record, viewport, origin, lang }) { … }
 *                                                  ← prove in più, dopo quelle comuni
 *                                                     (viewport: 'mobile' oppure 'desktop')
 */
async function loadExtra(variant) {
  const file = join(root, 'scripts', 'verify-extra', `${variant}.mjs`);
  if (!(await stat(file).catch(() => null))) return {};
  return import(pathToFileURL(file).href);
}

const extras = {};
for (const variant of active) extras[variant] = await loadExtra(variant);
const prepareFor = (path) => extras[path.match(/^\/demo-([a-h])\//)?.[1] ?? '']?.prepare;

async function openStateCheck(scope, path, viewportName, prepare, selector, shot) {
  const { context, page } = await newPage(browser, origin, viewportName);
  try {
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    await prepare(page);
    await page.waitForTimeout(300);
    if (shot) await page.screenshot({ path: join(shotsDir, `${shot}.jpg`), type: 'jpeg', quality: 78 });
    const axe = await new AxeBuilder({ page }).include(selector).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    record(scope, 'accessibilità: nessuna violazione WCAG A/AA (axe-core)', axe.violations.length === 0, axe.violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`).join(', '));
  } catch (error) {
    record(scope, 'controllo completato senza eccezioni', false, error.message.split('\n')[0]);
  } finally {
    await context.close();
    flush(scope);
  }
}

async function openLightbox(page, triggerSelector, index = 1) {
  const trigger = page.locator(triggerSelector).nth(index);
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await page
    .waitForFunction(() => {
      const img = document.querySelector('dialog[data-lightbox] img');
      return img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 15000 })
    .catch(() => {});
}

/** Primo link visibile che apre la galleria, qualunque sia la proposta. */
const ANY_PHOTO = 'main a[data-lightbox-group]:visible';
const PHOTO = {
  a: { mobile: '.a-gallery__grid a[data-lightbox-group]', desktop: '.a-room__cover' },
  b: { mobile: '.b-gallery__grid li:not([hidden]) a[data-lightbox-group]', desktop: '.b-gallery__grid li:not([hidden]) a[data-lightbox-group]' },
};
const slug = (path) => (path === '/' ? 'confronto' : path.replace(/^\/|\/$/g, '').replace(/\.html$/, '').replace(/\//g, '-'));

try {
  const tasks = [];
  const interaction = (path, viewportName, label, after, options = {}) =>
    tasks.push(() => checkPage(browser, origin, path, viewportName, { basics: false, label, after, ...options }));

  // 1) Controlli di base su tutte le pagine: smartphone (390 px) e desktop.
  //    Screenshot: pagine italiane, più le pagine iniziali in inglese.
  for (const path of pages) {
    const keep = langOf(path) === 'it' || /^\/demo-[a-h]\/en\/$/.test(path) || path === '/demo-b/en/rooms/white-room/';
    tasks.push(() => checkPage(browser, origin, path, 'mobile', { screenshot: keep ? `${slug(path)}-mobile` : null }));
    tasks.push(() => checkPage(browser, origin, path, 'desktop', { screenshot: keep ? `${slug(path)}-desktop` : null }));
  }

  // 2) Pagine iniziali (e una scheda camera della B) alle altre larghezze: 320, 430 e desktop con zoom 200%
  const homes = active.flatMap((variant) => [`/demo-${variant}/`, `/demo-${variant}/en/`]);
  const layoutOnly = [...(everything ? ['/'] : []), ...homes, ...(active.includes('b') ? [roomIt] : [])];
  for (const path of layoutOnly) {
    const italian = langOf(path) === 'it' && path !== '/';
    tasks.push(() => checkPage(browser, origin, path, 'narrow', { axe: false, screenshot: italian ? `${slug(path)}-320` : null }));
    tasks.push(() => checkPage(browser, origin, path, 'large', { axe: false, screenshot: italian ? `${slug(path)}-430` : null }));
    tasks.push(() => checkPage(browser, origin, path, 'zoom', { axe: false }));
  }

  // 3) Interazioni, proposta per proposta
  for (const variant of active) {
    const home = `/demo-${variant}/`;
    const homeEn = `/demo-${variant}/en/`;
    const extra = extras[variant]?.default;
    const photo = PHOTO[variant] ?? { mobile: ANY_PHOTO, desktop: ANY_PHOTO };

    for (const viewportName of ['mobile', 'desktop']) {
      interaction(home, viewportName, 'interazioni', async (page, scope) => {
        await testKeyboard(page, scope);
        await testAnchors(page, scope, 'it');
        if (variant === 'a' && viewportName === 'mobile') await testMenuA(page, scope);
        if (variant === 'b' && viewportName === 'mobile') await testNavB(page, scope);
        await testLanguage(page, scope);
        if (variant === 'b') await testGalleryFilters(page, scope);
        await testLightbox(page, scope, photo[viewportName]);
        await testCalendar(page, scope);
        if (extra) await extra({ page, scope, record, viewport: viewportName, origin, lang: 'it' });
      });
    }

    // Modulo di richiesta nelle due lingue
    interaction(home, 'mobile', 'modulo di richiesta', (page, scope) => testRequest(page, scope, 'it'));
    interaction(homeEn, 'mobile', 'modulo di richiesta', (page, scope) => testRequest(page, scope, 'en'));

    // Barra dei contatti alle tre larghezze, e in inglese
    for (const viewportName of ['narrow', 'mobile', 'large']) {
      interaction(home, viewportName, 'barra dei contatti', (page, scope) => testDock(page, scope, 'it'), { prepare: false });
    }
    interaction(homeEn, 'mobile', 'barra dei contatti', (page, scope) => testDock(page, scope, 'en'), { prepare: false });

    // Il percorso da telefono: senza aiuti (nessun pannello aperto in anticipo)
    interaction(home, 'mobile', 'percorso da telefono', (page, scope) => testJourney(page, scope, 'it', `demo-${variant}`), { prepare: false });
    interaction(home, 'narrow', 'percorso da telefono', (page, scope) => testJourney(page, scope, 'it'), { prepare: false });
    interaction(home, 'large', 'percorso da telefono', (page, scope) => testJourney(page, scope, 'it'), { prepare: false });
    interaction(homeEn, 'mobile', 'percorso da telefono', (page, scope) => testJourney(page, scope, 'en'), { prepare: false });

    // Testo ingrandito e movimento ridotto
    interaction(home, 'mobile', 'testo ingrandito', (page, scope) => testTextSize(page, scope), { prepare: false });
    interaction(homeEn, 'narrow', 'testo ingrandito', (page, scope) => testTextSize(page, scope), { prepare: false });
    interaction(home, 'mobile', 'movimento ridotto', (page, scope) => testReducedMotion(page, scope), { context: { reducedMotion: true } });
    interaction(home, 'desktop', 'movimento ridotto', (page, scope) => testReducedMotion(page, scope), { context: { reducedMotion: true } });

    // Galleria aperta: accessibilità e screenshot
    tasks.push(() =>
      openStateCheck(`${home} [390 px, galleria aperta]`, home, 'mobile', async (page) => {
        await extras[variant]?.prepare?.(page);
        await openLightbox(page, photo.mobile, variant === 'a' || variant === 'b' ? 1 : 0);
      }, 'dialog[data-lightbox]', `demo-${variant}-galleria-mobile`),
    );
  }

  if (active.includes('a')) {
    tasks.push(() =>
      openStateCheck('/demo-a/ [390 px, menu aperto]', '/demo-a/', 'mobile', (page) => page.locator('[data-menu-open]').click(), 'dialog[data-menu]', 'demo-a-menu-mobile'),
    );
  }

  if (active.includes('b')) {
    interaction(roomIt, 'mobile', 'interazioni', async (page, scope) => {
      await testLanguage(page, scope);
      await testLightbox(page, scope, '.b-shots a[data-lightbox-group]');
      await testCalendar(page, scope);
    });
    interaction('/demo-b/camere/tripla-deluxe/', 'mobile', 'richiesta dalla scheda camera', async (page, scope) => {
      const state = await requestState(page.locator('request-builder').first());
      record(scope, 'scheda camera: il modulo ha già la camera della pagina', state.room === 'tripla-deluxe' && state.message.includes('Tripla Deluxe'), state.message);
      await testDock(page, scope, 'it');
    });
    tasks.push(() =>
      openStateCheck('/demo-b/ [390 px, menu aperto]', '/demo-b/', 'mobile', (page) => page.locator('[data-nav-toggle]').click(), '.b-header', 'demo-b-menu-mobile'),
    );
  }

  await pool(tasks, Number(process.env.VERIFY_PARALLEL ?? 5));

  // 4) Pagine intere, per il confronto visivo
  process.stdout.write('\nScreenshot delle pagine intere…\n');
  const full = [];
  const fullPages = active.map((variant) => [`/demo-${variant}/`, `demo-${variant}`]);
  if (active.includes('b')) fullPages.push([roomIt, 'demo-b-camera-bianca']);
  for (const [path, name] of fullPages) {
    full.push(() => fullPageShot(browser, origin, path, 'mobile', join(shotsDir, `${name}-mobile-pagina-intera.jpg`), 390));
    full.push(() => fullPageShot(browser, origin, path, 'desktop', join(shotsDir, `${name}-desktop-pagina-intera.jpg`), 1080));
  }
  await pool(full, 3);
} finally {
  await browser.close();
  server.close();
}

// ───────────────────────── rapporto ─────────────────────────

const passed = results.filter((r) => r.ok).length;
const seconds = Math.round((Date.now() - started) / 1000);
const date = new Intl.DateTimeFormat('it-IT', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(new Date());

const byScope = new Map();
for (const result of results) {
  if (!byScope.has(result.scope)) byScope.set(result.scope, []);
  byScope.get(result.scope).push(result);
}

/** Riepilogo per proposta: quanti controlli, quanti superati. */
const summary = ALL_VARIANTS.filter((variant) => active.includes(variant)).map((variant) => {
  const own = results.filter((result) => result.scope.startsWith(`/demo-${variant}/`));
  return `| Demo ${variant.toUpperCase()} | ${own.filter((r) => r.ok).length} | ${own.length} |`;
});

for (const [key, count] of [...unsureContrast.entries()].sort()) {
  const where = key === 'altre' ? 'Pagina di confronto' : `Demo ${key.toUpperCase()}`;
  notes.push(`${where}: fino a ${count} elementi per pagina con contrasto non misurabile in automatico (testo sopra fotografie, sfumature o elementi sovrapposti). axe-core non dà un esito: vanno guardati a occhio.`);
}
const uniqueNotes = [...new Set(notes)].sort();

const report = [
  '# Rapporto di verifica',
  '',
  `Generato da \`npm run verify\` il ${date} (Chrome ${browserVersion} pilotato da Playwright, ${seconds} s).`,
  '',
  `**Esito: ${passed} controlli superati su ${results.length}${failures.length ? `, ${failures.length} da rivedere` : ''}.**`,
  '',
  'Finestre di prova: smartphone da 320 × 640, 390 × 844 e 430 × 932 px; desktop 1440 × 900; desktop con zoom 200% (640 × 450).',
  'Ogni proposta è controllata in italiano e in inglese.',
  '',
  '| Proposta | Superati | Controlli |',
  '| --- | ---: | ---: |',
  ...summary,
  '',
  failures.length ? '## Da rivedere\n\n' + failures.map((f) => `- ${f}`).join('\n') + '\n' : '',
  '## Che cosa viene provato',
  '',
  '- **Pagine**: risposta, scorrimento orizzontale, immagini (caricate, con `alt`, in più larghezze, AVIF/WebP, differite), console, richieste esterne, `noindex`, lingua, titolo, assenza di link a numeri o mappe non confermati, assenza di cookie, regole WCAG A/AA di axe-core (contrasto compreso).',
  '- **Primo schermo da telefono**: fotografia visibile, titolo intero, un’azione chiara, il luogo.',
  '- **Tastiera**: salto al contenuto, indicatore di focus su ogni controllo, elemento con il focus mai coperto da barre fisse.',
  '- **Modulo di richiesta** (italiano e inglese): richiesta generica, richiesta completa, capienza superata senza alterare il numero, partenza prima dell’arrivo, una sola data, data passata, ospiti non validi, copia bloccata finché i dati non sono coerenti.',
  '- **Barra dei contatti** (320, 390, 430 px): presente, unica, pulsanti da almeno 44 px, non copre campi, pulsanti né piè di pagina, si ritira mentre si scrive, rispetta l’area sicura.',
  '- **Percorso da telefono**: «cerco una camera per tre persone, voglio capire come arrivare e preparare una richiesta», contando i tocchi e controllando che camera, date e ospiti non cambino lungo la strada.',
  '- **Testo ingrandito** al 150% e **movimento ridotto**.',
  '- **Calendario**: avviso «dimostrativa», stati distinti anche senza colore, date oltre i dati note come «non verificate», sola consultazione.',
  '',
  uniqueNotes.length ? '## Osservazioni\n\n' + uniqueNotes.map((note) => `- ${note}`).join('\n') + '\n' : '',
  '## Cosa non è coperto',
  '',
  '- Le intestazioni HTTP del file `_headers` (X-Robots-Tag, cache): le applica solo Cloudflare Pages.',
  '- Dispositivi reali e Safari/iOS: le prove usano Chrome in emulazione. Tastiera a schermo, barra degli indirizzi che si ritira e area sicura sono simulate o dedotte dal codice: un controllo manuale su un iPhone e su un telefono Android resta necessario.',
  '- Lettori di schermo reali: axe-core copre le regole automatiche, non l’esperienza d’uso.',
  '- Contrasto del testo sopra fotografie, sfumature o elementi sovrapposti: axe-core non lo misura (vedi le osservazioni). Durante lo sviluppo sono state guardate a occhio le pagine iniziali in italiano, a 390 px e su desktop; non ogni pagina in ogni lingua.',
  '- L’ingrandimento del testo è simulato aumentando del 50% la dimensione di base dei caratteri; lo zoom 200% su desktop è simulato con una finestra da 640 px.',
  '',
  '## Dettaglio',
  '',
  ...[...byScope.entries()].flatMap(([scope, items]) => [
    `### \`${scope}\``,
    '',
    ...items.map((item) => `- ${item.ok ? '✓' : '✗'} ${item.name}${!item.ok && item.detail ? ` — ${item.detail}` : ''}`),
    '',
  ]),
].join('\n');

// Con VERIFY_ONLY il rapporto riguarda solo una parte del sito: non sovrascrive quello completo.
if (everything) await writeFile(join(root, 'docs', 'VERIFICA.md'), report, 'utf8');

console.log(
  `\n${passed}/${results.length} controlli superati in ${seconds} s. ` +
    (everything ? 'Rapporto: docs/VERIFICA.md · ' : `(solo proposte: ${active.join(', ')}) · `) +
    'Screenshot: docs/screenshots/',
);
if (failures.length) {
  console.log('\nDa rivedere:');
  for (const failure of failures) console.log(`  ✗ ${failure}`);
  process.exit(1);
}
