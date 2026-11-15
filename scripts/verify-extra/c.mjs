/**
 * Controlli propri della demo C — "Belvedere al tramonto".
 *  - apertura: titolo e azioni nel primo schermo, barra dei contatti ritirata
 *  - barra delle sezioni: resta in cima, segna la sezione letta (forma, non solo
 *    colore), le ancore non finiscono sotto la barra; su smartphone scorre di
 *    lato in modo riconoscibile e ogni voce si raggiunge da tastiera
 *  - "pellicola": fotogramma successivo in vista, pulsanti e contatore, fine
 *    corsa, tastiera, galleria, movimento ridotto; la pagina non scorre di lato
 *  - camere: stessi dati nello stesso ordine su ogni scheda
 *  - tema scuro: contrasto dei colori di base e stati del calendario distinti
 */
import { en } from '../../src/i18n/en.ts';
import { it } from '../../src/i18n/it.ts';

const texts = { it, en };
const toTop = (page) => page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));

/** Attende che una grandezza letta nella pagina (es. lo scorrimento) smetta di cambiare. */
async function steady(page, read, arg) {
  let last = await page.evaluate(read, arg);
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(120);
    const now = await page.evaluate(read, arg);
    if (Math.abs(now - last) < 1) return now;
    last = now;
  }
  return last;
}

export default async function ({ page, scope, record, viewport, lang }) {
  const t = texts[lang];
  const mobile = viewport === 'mobile';
  await toTop(page);
  await page.waitForTimeout(200);

  // ───── Apertura ─────
  const hero = await page.evaluate(() => {
    const vh = window.innerHeight;
    const inside = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.height > 0 && rect.top >= 0 && rect.bottom <= vh + 1;
    };
    const actions = [...document.querySelectorAll('.c-hero__actions a')];
    const bar = document.querySelector('.c-bar');
    return {
      title: inside(document.querySelector('h1')),
      actions: actions.length === 2 && actions.every(inside),
      dockAway: document.querySelector('[data-dock]')?.classList.contains('is-away') ?? false,
      bar: bar ? inside(bar) : false,
    };
  });
  record(scope, 'apertura: titolo e le due azioni dentro il primo schermo', hero.title && hero.actions);
  record(scope, 'apertura: la barra delle sezioni si vede già nel primo schermo', hero.bar);
  if (mobile) record(scope, 'apertura: la barra dei contatti resta ritirata finché si vedono le azioni', hero.dockAway);

  // ───── Barra delle sezioni ─────
  const services = t.anchors.services;
  await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }), services);
  await page.waitForTimeout(450);
  const bar = await page.evaluate((id) => {
    const nav = document.querySelector('.c-bar');
    const current = [...nav.querySelectorAll('a[aria-current="location"]')];
    const mark = current[0] ? getComputedStyle(current[0], '::after') : null;
    const other = nav.querySelector('.c-bar__list a:not([aria-current])');
    return {
      position: getComputedStyle(nav).position,
      top: Math.round(nav.getBoundingClientRect().top),
      current: current.map((link) => link.getAttribute('href')),
      expected: `#${id}`,
      mark: Boolean(mark && mark.content !== 'none' && parseFloat(mark.width) > 4),
      otherMark: other ? getComputedStyle(other, '::after').content : 'none',
    };
  }, services);
  record(scope, 'barra delle sezioni: resta in cima allo schermo mentre si scorre', bar.position === 'sticky' && bar.top === 0, `${bar.position}, a ${bar.top}px`);
  record(scope, 'barra delle sezioni: segna una sola voce, quella della sezione che si legge', bar.current.length === 1 && bar.current[0] === bar.expected, bar.current.join(', '));
  record(scope, 'barra delle sezioni: la voce attiva ha un segno proprio (non solo il colore)', bar.mark && bar.otherMark === 'none');

  // Una voce porta alla sezione, e il titolo non finisce sotto la barra
  await page.evaluate((id) => document.querySelector(`.c-bar__list a[href="#${id}"]`)?.click(), t.anchors.rooms);
  await steady(page, () => window.scrollY);
  const landed = await page.evaluate((id) => {
    const barBottom = document.querySelector('.c-bar').getBoundingClientRect().bottom;
    const title = document.querySelector(`#${id} h2`).getBoundingClientRect();
    return { clear: title.top >= barBottom - 1, near: title.top < window.innerHeight * 0.5, top: Math.round(title.top), barBottom: Math.round(barBottom) };
  }, t.anchors.rooms);
  record(scope, 'barra delle sezioni: la sezione scelta non resta nascosta sotto la barra', landed.clear && landed.near, `titolo a ${landed.top}px, barra fino a ${landed.barBottom}px`);

  const scroller = await page.evaluate(() => {
    const el = document.querySelector('[data-bar-scroller]');
    el.scrollTo({ left: 0, behavior: 'instant' });
    const box = el.getBoundingClientRect();
    const links = [...el.querySelectorAll('a')];
    const style = getComputedStyle(el);
    const cut = links.some((link) => {
      const rect = link.getBoundingClientRect();
      return rect.left < box.right - 8 && rect.right > box.right - 8;
    });
    // Tastiera: l'ultima voce, raggiunta con il focus, deve entrare tutta nella barra
    const last = links[links.length - 1];
    last.focus();
    const rect = last.getBoundingClientRect();
    const reached = rect.left >= box.left - 1 && rect.right <= box.right + 1;
    last.blur();
    el.scrollTo({ left: 0, behavior: 'instant' });
    return {
      overflow: el.scrollWidth - el.clientWidth,
      fade: (style.getPropertyValue('mask-image') || style.getPropertyValue('-webkit-mask-image') || 'none') !== 'none',
      cut,
      reached,
      cta: (() => {
        const cta = document.querySelector('.c-bar__cta');
        return cta && getComputedStyle(cta).display !== 'none' ? cta.getAttribute('href') : null;
      })(),
    };
  });
  if (mobile) {
    record(scope, 'barra delle sezioni: su smartphone lo scorrimento laterale è riconoscibile (bordo sfumato, voce tagliata)', scroller.overflow > 40 && scroller.fade && scroller.cut, `sporgenza ${scroller.overflow}px, sfumatura ${scroller.fade}, voce tagliata ${scroller.cut}`);
  } else {
    record(scope, 'barra delle sezioni: su schermo largo tutte le voci sono in vista, con "Chiedi disponibilità"', scroller.overflow <= 1 && scroller.cta === '#richiesta-c', `sporgenza ${scroller.overflow}px, pulsante ${scroller.cta}`);
  }
  record(scope, 'barra delle sezioni: con la tastiera si raggiunge anche l’ultima voce', scroller.reached);

  // ───── La pellicola ─────
  await page.evaluate(() => document.querySelector('[data-strip]')?.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(300);
  const strip = await page.evaluate(() => {
    const el = document.querySelector('[data-strip]');
    const nav = document.querySelector('[data-strip-nav]');
    el.scrollTo({ left: 0, behavior: 'instant' });
    const box = el.getBoundingClientRect();
    const frames = [...el.querySelectorAll('[data-strip-frame]')];
    const data = JSON.parse(document.getElementById('lightbox-data').textContent);
    const links = frames.map((frame) => frame.querySelector('a[data-lightbox-group]'));
    return {
      frames: frames.length,
      overflow: el.scrollWidth - el.clientWidth,
      peek: frames.some((frame) => {
        const rect = frame.getBoundingClientRect();
        return rect.left < box.right - 12 && rect.right > box.right + 12;
      }),
      snap: getComputedStyle(el).scrollSnapType,
      navShown: nav && !nav.hidden && getComputedStyle(nav).display !== 'none',
      prevOff: nav?.querySelector('[data-strip-prev]')?.getAttribute('aria-disabled'),
      nextOff: nav?.querySelector('[data-strip-next]')?.getAttribute('aria-disabled'),
      buttons: [...(nav?.querySelectorAll('button') ?? [])].map((button) => Math.round(button.getBoundingClientRect().height)),
      count: nav?.querySelector('[data-strip-count]')?.textContent ?? '',
      zoomable: links.every((link) => link && data.groups[link.dataset.lightboxGroup]?.includes(link.dataset.lightboxPhoto)),
      pageScroll: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
  record(scope, `pellicola: ${strip.frames} fotogrammi, il successivo spunta dal bordo`, strip.frames >= 12 && strip.frames <= 16 && strip.overflow > 200 && strip.peek && strip.snap.startsWith('x'), `sporgenza ${strip.overflow}px, in vista: ${strip.peek}`);
  record(scope, 'pellicola: pulsanti avanti/indietro visibili (almeno 44 px) e contatore', strip.navShown && strip.buttons.length === 2 && strip.buttons.every((h) => h >= 44) && /\d/.test(strip.count), `${strip.buttons.join('/')} px, "${strip.count}"`);
  record(scope, 'pellicola: all’inizio "indietro" è inattivo, "avanti" attivo', strip.prevOff === 'true' && strip.nextOff === 'false');
  record(scope, 'pellicola: ogni fotogramma si apre anche nella galleria a tutto schermo', strip.zoomable);

  await page.locator('[data-strip-next]').click();
  const moved = await steady(page, () => document.querySelector('[data-strip]').scrollLeft);
  await page.waitForTimeout(100);
  const after = await page.evaluate(() => ({
    count: document.querySelector('[data-strip-count]').textContent,
    prevOff: document.querySelector('[data-strip-prev]').getAttribute('aria-disabled'),
  }));
  record(scope, 'pellicola: "avanti" fa scorrere la striscia e aggiorna il contatore', moved > 40 && after.count !== strip.count && after.prevOff === 'false', `${Math.round(moved)}px, "${strip.count}" → "${after.count}"`);

  const end = await page.evaluate(async () => {
    const el = document.querySelector('[data-strip]');
    el.scrollTo({ left: el.scrollWidth, behavior: 'instant' });
    await new Promise((done) => setTimeout(done, 250));
    const box = el.getBoundingClientRect();
    const frames = [...el.querySelectorAll('[data-strip-frame]')];
    const last = frames[frames.length - 1].getBoundingClientRect();
    return {
      nextOff: document.querySelector('[data-strip-next]').getAttribute('aria-disabled'),
      lastShown: last.right <= box.right + 1 && last.left >= box.left - 1,
      count: document.querySelector('[data-strip-count]').textContent,
      total: frames.length,
    };
  });
  record(scope, 'pellicola: a fine corsa "avanti" si disattiva e l’ultimo fotogramma è tutto in vista', end.nextOff === 'true' && end.lastShown && end.count.includes(String(end.total)), `"${end.count}"`);

  const keyboard = await page.evaluate(async () => {
    const el = document.querySelector('[data-strip]');
    el.scrollTo({ left: el.scrollWidth, behavior: 'instant' });
    const first = el.querySelector('[data-strip-frame] a');
    first.focus();
    await new Promise((done) => setTimeout(done, 200));
    const box = el.getBoundingClientRect();
    const rect = first.getBoundingClientRect();
    const ok = rect.left >= box.left - 1 && rect.right <= box.right + 1;
    first.blur();
    return { ok, pageScroll: document.documentElement.scrollWidth - window.innerWidth };
  });
  record(scope, 'pellicola: con la tastiera il fotogramma che riceve il focus entra in vista', keyboard.ok);
  record(scope, 'pellicola: la pagina non scorre mai di lato', strip.pageScroll <= 0 && keyboard.pageScroll <= 0, `${keyboard.pageScroll}px`);

  // Movimento ridotto: lo spostamento con i pulsanti è immediato
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => document.querySelector('[data-strip]').scrollTo({ left: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
  await page.locator('[data-strip-next]').click();
  await page.waitForTimeout(60);
  const soon = await page.evaluate(() => document.querySelector('[data-strip]').scrollLeft);
  await page.waitForTimeout(400);
  const later = await page.evaluate(() => document.querySelector('[data-strip]').scrollLeft);
  record(scope, 'pellicola: con "movimento ridotto" i pulsanti spostano la striscia senza animazione', soon > 40 && Math.abs(later - soon) < 2, `${Math.round(soon)}px subito, ${Math.round(later)}px dopo`);
  await page.emulateMedia({ reducedMotion: null });
  await page.evaluate(() => document.querySelector('[data-strip]').scrollTo({ left: 0, behavior: 'instant' }));

  // ───── Camere ─────
  const cards = await page.evaluate(() =>
    [...document.querySelectorAll('[data-room-card]')].map((card) =>
      [...card.querySelectorAll('.c-room__fact')].map((fact) => fact.className.match(/c-room__fact--(\w+)/)?.[1]).join(','),
    ),
  );
  record(scope, 'camere: su ogni scheda gli stessi dati nello stesso ordine (ospiti, letti, vista, superficie)', cards.length === 4 && cards.every((order) => order === 'guests,beds,view,size'), cards.join(' | '));

  // ───── Tema scuro ─────
  const theme = await page.evaluate(() => {
    const parse = (value) => {
      const hex = value.trim().replace('#', '');
      return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    };
    const luminance = (value) => {
      const [r, g, b] = parse(value).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a, b) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    const low = [];
    const check = (element, pairs, label) => {
      const style = getComputedStyle(element);
      for (const [fg, bg] of pairs) {
        const value = ratio(style.getPropertyValue(fg), style.getPropertyValue(bg));
        if (!(value >= 4.5)) low.push(`${label} ${fg} su ${bg}: ${value.toFixed(2)}`);
      }
    };
    check(document.body, [['--text', '--bg'], ['--text-soft', '--bg'], ['--text-soft', '--bg-alt'], ['--accent', '--bg-alt'], ['--on-accent', '--accent'], ['--danger', '--bg-alt'], ['--cal-past-text', '--bg'], ['--cal-past-text', '--bg-alt'], ['--cal-free-text', '--cal-free-bg'], ['--cal-busy-text', '--cal-busy-bg'], ['--cal-busy-text', '--cal-busy-stripe']], 'notte:');
    const light = document.querySelector('.theme-light');
    if (light) check(light, [['--text', '--surface'], ['--text-soft', '--surface'], ['--text-soft', '--bg-alt'], ['--accent', '--surface'], ['--on-accent', '--accent'], ['--danger', '--bg']], 'pannello chiaro:');
    const swatch = (name) => {
      const el = document.querySelector(`.cal__swatch.is-${name}`);
      return el ? getComputedStyle(el) : null;
    };
    const free = swatch('free');
    const busy = swatch('busy');
    const unknown = swatch('unknown');
    return {
      low,
      states: Boolean(free && busy && unknown) && free.backgroundImage === 'none' && busy.backgroundImage.includes('gradient') && unknown.borderTopStyle === 'dashed' && free.backgroundColor !== busy.backgroundColor,
    };
  });
  record(scope, 'tema scuro: testo, accento e calendario con contrasto di almeno 4,5:1 (colori di base)', theme.low.length === 0, theme.low.join('; '));
  record(scope, 'calendario: libero (pieno), occupato (tratteggio) e non verificato (bordo tratteggiato) si distinguono dalla forma', theme.states);

  await toTop(page);
}
