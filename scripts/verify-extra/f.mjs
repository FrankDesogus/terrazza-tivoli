/**
 * Controlli propri della demo F — "Cartoline da Tivoli".
 *  - la scrittura a mano compare solo in accenti brevi e mai dove ci sono dati pratici
 *  - sono inclinate soltanto le fotografie, mai oltre 2°
 *  - nella sezione sui luoghi di Tivoli non ci sono immagini
 *  - le cartoline delle camere riportano gli stessi dati nello stesso ordine
 *  - menu su smartphone (apertura, Esc, scelta di una voce, barra dei contatti)
 *  - voci in riga e sezione corrente su desktop
 */

const HAND = /caveat|segoe print|bradley hand|cursive/i;

/** Attende una condizione nella pagina; restituisce false se non si avvera in tempo. */
const waitFor = (page, fn, arg) =>
  page
    .waitForFunction(fn, arg, { timeout: 4000 })
    .then(() => true)
    .catch(() => false);

export default async function ({ page, scope, record, viewport }) {
  await page.evaluate(() => {
    document.activeElement?.blur?.();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });

  // ───── Scrittura a mano: poche parole, grande abbastanza, mai sui dati pratici ─────
  const hand = await page.evaluate((pattern) => {
    const isHand = (el) => new RegExp(pattern, 'i').test(getComputedStyle(el).fontFamily);
    const accents = [...document.querySelectorAll('.f-hand')].map((el) => ({
      text: (el.textContent ?? '').trim(),
      size: parseFloat(getComputedStyle(el).fontSize),
      hand: isHand(el),
    }));
    // Tutto ciò che nella pagina usa il carattere a mano deve essere un accento dichiarato (.f-hand)
    const stray = [...document.querySelectorAll('body *')]
      .filter((el) => [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim()))
      .filter((el) => isHand(el) && !el.closest('.f-hand'))
      .map((el) => (el.textContent ?? '').trim().slice(0, 30));
    const practical =
      '.f-facts, .f-list, .f-common, .f-directions, .f-place__distance, request-builder, .contact-actions, .cal, .f-nav, .f-footer__nav, .legal, .lang-switch, [data-dock], .btn, label, input, select';
    const inPractical = [...document.querySelectorAll(practical)]
      .flatMap((root) => [root, ...root.querySelectorAll('*')])
      .filter((el) => isHand(el))
      .map((el) => (el.textContent ?? '').trim().slice(0, 30));
    return { accents, stray, inPractical };
  }, HAND.source);
  const long = hand.accents.filter((item) => item.text.length > 32 || item.text.split(/\s+/).length > 6 || /\d/.test(item.text));
  const small = hand.accents.filter((item) => item.size < 20);
  record(scope, `scrittura a mano: solo accenti brevi e senza cifre (${hand.accents.length})`, hand.accents.length > 0 && long.length === 0 && hand.accents.every((item) => item.hand), long.map((item) => item.text).join(' | '));
  record(scope, 'scrittura a mano: mai più piccola di 20 px', small.length === 0, small.map((item) => `${item.text} (${item.size}px)`).join(' | '));
  record(scope, 'scrittura a mano: nessun altro testo la usa', hand.stray.length === 0, hand.stray.join(' | '));
  record(scope, 'dati pratici (camere, servizi, come arrivare, distanze, modulo, pulsanti, navigazione): mai scritti a mano', hand.inPractical.length === 0, [...new Set(hand.inPractical)].slice(0, 4).join(' | '));

  // ───── Inclinazioni: solo fotografie e ornamenti, fotografie entro 2° ─────
  const tilt = await page.evaluate(() => {
    const angle = (el) => {
      const transform = getComputedStyle(el).transform;
      if (!transform || transform === 'none') return 0;
      const matrix = new DOMMatrixReadOnly(transform);
      return (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI;
    };
    const photos = '.f-print, .f-views, .f-footer__logo';
    const ornaments = '.f-postmark, .f-stamp';
    const wrong = [];
    let max = 0;
    for (const el of document.querySelectorAll('body *')) {
      const degrees = Math.abs(angle(el));
      if (degrees < 0.01) continue;
      if (el.matches(photos)) max = Math.max(max, degrees);
      else if (!el.matches(ornaments)) wrong.push(el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? `.${el.className.split(' ')[0]}` : ''));
    }
    // Dentro una fotografia inclinata non devono esserci testi, pulsanti o campi
    const textInside = [...document.querySelectorAll(photos)].filter((el) => angle(el) !== 0 && (el.innerText ?? '').trim().length > 0).length;
    return { wrong, max, textInside };
  });
  record(scope, 'inclinazione: riguarda solo fotografie e ornamenti, mai testi, moduli o pulsanti', tilt.wrong.length === 0 && tilt.textInside === 0, `${[...new Set(tilt.wrong)].slice(0, 4).join(', ')} · testi dentro foto inclinate: ${tilt.textInside}`);
  record(scope, 'inclinazione: le fotografie non superano i 2°', tilt.max <= 2.05, `${tilt.max.toFixed(2)}°`);

  // ───── Luoghi di Tivoli: solo testo; ornamenti senza date e nascosti ai lettori di schermo ─────
  const honest = await page.evaluate(() => {
    const places = document.querySelector('.f-places');
    const marks = [...document.querySelectorAll('.f-postmark, .f-stamp')];
    return {
      places: places ? places.querySelectorAll('.f-place').length : 0,
      images: places ? places.closest('section').querySelectorAll('img, picture, svg:not(.icon)').length : -1,
      about: places ? [...places.querySelectorAll('.f-place__distance')].every((el) => /circa|about/i.test(el.textContent ?? '')) : false,
      marks: marks.length,
      marksHidden: marks.every((el) => el.closest('[aria-hidden="true"]')),
      marksNoDigits: marks.every((el) => !/\d/.test(el.textContent ?? '')),
    };
  });
  record(scope, 'luoghi di Tivoli: quattro schede di solo testo, nessuna immagine', honest.places === 4 && honest.images === 0, `${honest.places} schede, ${honest.images} immagini`);
  record(scope, 'luoghi di Tivoli: ogni distanza è indicata come approssimativa', honest.about);
  record(scope, 'annullo e francobollo: ornamenti senza date né cifre, nascosti ai lettori di schermo', honest.marks >= 2 && honest.marksHidden && honest.marksNoDigits, `${honest.marks} ornamenti`);

  // ───── Cartoline delle camere: stessi dati, stesso ordine, tre vedute, richiesta nella busta ─────
  const cards = await page.evaluate(() => {
    const list = [...document.querySelectorAll('[data-room-card]')].map((card) => ({
      labels: [...card.querySelectorAll('.f-facts li .sr-only')].map((el) => (el.textContent ?? '').trim()).join('|'),
      views: [...card.querySelectorAll('.f-views a[data-lightbox-group] img')].filter((img) => img.getBoundingClientRect().width >= 60).length,
    }));
    return {
      count: list.length,
      sameOrder: list.every((item) => item.labels === list[0]?.labels && item.labels.split('|').length === 4),
      views: list.every((item) => item.views === 3),
      envelope: Boolean(document.querySelector('.f-envelope request-builder#richiesta-f')),
    };
  });
  record(scope, 'cartoline delle camere: quattro dati, sempre nello stesso ordine', cards.count === 4 && cards.sameOrder);
  record(scope, 'cartoline delle camere: tre vedute visibili su ciascuna', cards.views);
  record(scope, 'il modulo di richiesta è dentro la busta, sempre visibile', cards.envelope && (await page.locator('.f-envelope request-builder').isVisible()));

  if (viewport === 'mobile') {
    // ───── Menu su smartphone ─────
    const toggle = page.locator('[data-f-menu-toggle]');
    const panel = page.locator('[data-f-menu-panel]');
    const before = { toggle: await toggle.isVisible(), panel: await panel.isVisible(), expanded: await toggle.getAttribute('aria-expanded'), lang: await page.locator('.lang-switch__link:visible').count() };
    record(scope, 'menu: pulsante visibile, pannello chiuso, lingue in vista', before.toggle && !before.panel && before.expanded === 'false' && before.lang === 2, `lingue visibili: ${before.lang}`);

    // A metà pagina la barra dei contatti è al suo posto; aprendo il menu si fa da parte
    await page.evaluate(() => {
      const cards = document.querySelectorAll('[data-room-card]');
      cards[cards.length - 1]?.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    const dockBack = await waitFor(page, () => !document.querySelector('[data-dock]')?.classList.contains('is-away'));
    const sticky = await page.evaluate(() => {
      const rect = document.querySelector('[data-f-header]')?.getBoundingClientRect();
      return Boolean(rect) && Math.abs(rect.top) < 1;
    });
    record(scope, 'menu: l’intestazione resta in alto mentre si scorre', sticky && dockBack);
    await toggle.click();
    const open = { panel: await panel.isVisible(), expanded: await toggle.getAttribute('aria-expanded'), links: await panel.locator('a:visible').count() };
    record(scope, 'menu: il pulsante apre il pannello (aria-expanded)', open.panel && open.expanded === 'true' && open.links >= 7, `${open.links} voci`);
    const dockAway = await waitFor(page, () => document.querySelector('[data-dock]')?.classList.contains('is-away'));
    record(scope, 'menu: con il pannello aperto la barra dei contatti si ritira', dockAway);
    await page.keyboard.press('Escape');
    const closed = { panel: await panel.isVisible(), expanded: await toggle.getAttribute('aria-expanded'), focus: await page.evaluate(() => document.activeElement?.hasAttribute('data-f-menu-toggle') ?? false) };
    record(scope, 'menu: Esc lo richiude e riporta il focus al pulsante', !closed.panel && closed.expanded === 'false' && closed.focus);

    await toggle.click();
    await page.mouse.click(195, 700);
    record(scope, 'menu: un tocco fuori dal pannello lo richiude', !(await panel.isVisible()));

    await toggle.click();
    const target = await panel.locator('a[href$="#come-arrivare"]').first();
    await target.click();
    await waitFor(page, () => decodeURIComponent(location.hash) === '#come-arrivare');
    await page.waitForTimeout(900);
    const after = await page.evaluate(() => {
      const header = document.querySelector('[data-f-header]').getBoundingClientRect();
      const title = document.querySelector('#come-arrivare h2').getBoundingClientRect();
      return { hash: decodeURIComponent(location.hash), clear: title.top >= header.bottom - 1 && title.top < window.innerHeight * 0.6 };
    });
    record(scope, 'menu: "Come arrivare" chiude il pannello e porta alla sezione, non coperta dall’intestazione', !(await panel.isVisible()) && after.hash === '#come-arrivare' && after.clear, after.hash);
  } else {
    // ───── Desktop: voci in riga, richiesta nell'intestazione, sezione corrente ─────
    const bar = await page.evaluate(() => {
      const shown = (el) => Boolean(el) && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
      const header = document.querySelector('[data-f-header]');
      const links = [...header.querySelectorAll('.f-nav a')].filter(shown);
      const tops = new Set(links.map((a) => Math.round(a.getBoundingClientRect().top)));
      return {
        toggle: shown(header.querySelector('[data-f-menu-toggle]')),
        links: links.length,
        oneRow: tops.size === 1,
        directions: links.some((a) => a.getAttribute('href') === '#come-arrivare'),
        cta: [...header.querySelectorAll('a.btn')].filter(shown).map((a) => a.getAttribute('href')).join(','),
        lang: [...document.querySelectorAll('.lang-switch__link')].filter(shown).length,
        barHeight: Math.round(header.getBoundingClientRect().height),
      };
    });
    record(scope, 'intestazione: voci in riga senza pulsante menu, con "Come arrivare"', !bar.toggle && bar.links >= 6 && bar.oneRow && bar.directions, `${bar.links} voci, alta ${bar.barHeight}px`);
    record(scope, 'intestazione: "Chiedi disponibilità" porta al modulo; un solo selettore lingua in vista', bar.cta === '#richiesta-f' && bar.lang === 2, `${bar.cta} · lingue: ${bar.lang}`);

    await page.evaluate(() => document.getElementById('camere')?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    const current = await waitFor(page, () => document.querySelector('.f-nav a[aria-current="location"]')?.getAttribute('href') === '#camere');
    const marked = await page.evaluate(() => {
      const link = document.querySelector('.f-nav a[aria-current="location"]');
      return link ? getComputedStyle(link).boxShadow !== 'none' : false;
    });
    record(scope, 'intestazione: la sezione che si sta leggendo è segnata (non solo con il colore)', current && marked);
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  }
}
