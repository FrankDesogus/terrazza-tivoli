/**
 * Controlli propri della demo G — "Una giornata a La Terrazza".
 *
 * Che cosa viene provato in più rispetto ai controlli comuni:
 *  - la barra del tempo: voci con momento + etichetta pratica, sezioni di
 *    arrivo esistenti, voce corrente segnata (non solo dal colore), salto a
 *    "Come arrivare" senza che il titolo finisca sotto la barra;
 *  - le scorciatoie: dal primo schermo si va a camere e richiesta;
 *  - il contrasto, capitolo per capitolo, misurato dagli stili calcolati
 *    (titolo, racconto e ogni altro testo contro il proprio fondo);
 *  - la luce delle barre (del tempo e dei contatti) su ogni capitolo;
 *  - il movimento ridotto: nulla si anima e la barra del tempo funziona;
 *  - la verità degli orari: in pagina compaiono solo check-in e check-out.
 */
import { site } from '../../src/config/site.ts';

/** Funzioni di misura iniettate nella pagina (window.__g). */
function installTools() {
  if (window.__g) return;
  const parse = (value) => {
    const match = String(value).match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const channel = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const lum = (c) => 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const over = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  });
  /** Fondo effettivo di un elemento; null se c'è una sfumatura o un'immagine (non misurabile). */
  const background = (el) => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none') return null;
      const colour = parse(style.backgroundColor);
      if (colour && colour.a > 0) {
        layers.push(colour);
        if (colour.a >= 1) break;
      }
    }
    let result = { r: 255, g: 255, b: 255, a: 1 };
    for (const layer of layers.reverse()) result = over(layer, result);
    return result;
  };
  const shown = (el) => {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
  };
  /** Contrasto del testo di un elemento contro il suo fondo, con la soglia AA che gli spetta. */
  const textContrast = (el) => {
    const style = getComputedStyle(el);
    const bg = background(el);
    const fg = parse(style.color);
    if (!bg || !fg) return null;
    const size = parseFloat(style.fontSize);
    const weight = Number(style.fontWeight) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    return { ratio: ratio(over(fg, bg), bg), needed: large ? 3 : 4.5, size, weight };
  };
  /** Tutti gli elementi con testo proprio dentro `root` (esclusi quelli solo per lettori di schermo). */
  const textElements = (root) =>
    [...root.querySelectorAll('*')].filter((el) => {
      if (el.closest('.sr-only, svg, [hidden], noscript')) return false;
      if (![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim().length > 1)) return false;
      return shown(el);
    });
  window.__g = { parse, ratio, over, background, shown, textContrast, textElements };
}

export default async function ({ page, scope, record, viewport, origin }) {
  const mobile = viewport === 'mobile';
  await page.goto(`${origin}/demo-g/`, { waitUntil: 'networkidle' });
  await page.evaluate(installTools);
  const instant = (top) => page.evaluate((y) => window.scrollTo({ top: y, left: 0, behavior: 'instant' }), top);
  const frames = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));

  // ───────── 1) Barra del tempo: struttura ─────────
  const rail = await page.evaluate(() => {
    const links = [...document.querySelectorAll('[data-rail] nav a[href^="#"]')];
    return {
      count: links.length,
      incomplete: links
        .filter((a) => !a.querySelector('.g-rail__moment')?.textContent.trim() || !a.querySelector('.g-rail__label')?.textContent.trim())
        .map((a) => a.getAttribute('href')),
      missing: links.filter((a) => !document.getElementById(decodeURIComponent(a.hash.slice(1)))).map((a) => a.getAttribute('href')),
      hrefs: links.map((a) => a.getAttribute('href')),
      labels: links.map((a) => `${a.querySelector('.g-rail__moment')?.firstChild?.textContent.trim()} · ${a.querySelector('.g-rail__label')?.textContent.trim()}`),
      moments: document.querySelectorAll('[data-chapter]').length,
      arcs: document.querySelectorAll('[data-chapter] .g-arc').length,
    };
  });
  record(scope, 'G · barra del tempo: ogni voce ha momento ed etichetta pratica', rail.count >= 7 && rail.incomplete.length === 0, `${rail.count} voci; incomplete: ${rail.incomplete.join(', ')}`);
  record(scope, 'G · barra del tempo: ogni voce porta a una sezione esistente', rail.missing.length === 0, rail.missing.join(', '));
  record(scope, 'G · barra del tempo: camere, come arrivare e richiesta a un tocco', ['#camere', '#come-arrivare', '#contatti'].every((href) => rail.hrefs.includes(href)), rail.labels.join(' | '));
  record(scope, 'G · sei momenti della giornata, ognuno con il suo arco', rail.moments === 6 && rail.arcs === 6, `${rail.moments} momenti, ${rail.arcs} archi`);

  // ───────── 2) Scorciatoie nel primo schermo ─────────
  await instant(0);
  const first = await page.evaluate(() => {
    const vh = window.innerHeight;
    const inside = (el) => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= vh && rect.height >= 44;
    };
    const railRect = document.querySelector('[data-rail]').getBoundingClientRect();
    return {
      rooms: inside(document.querySelector('.g-hero__actions a[href="#camere"]')),
      request: inside(document.querySelector('.g-hero__actions a[href="#richiesta-g"]')),
      railTop: Math.round(railRect.top),
      vh,
    };
  });
  record(scope, 'G · primo schermo: azioni dirette verso camere e richiesta', first.rooms && first.request, `camere: ${first.rooms}, richiesta: ${first.request}`);
  record(scope, 'G · primo schermo: la barra del tempo è già in vista', first.railTop < first.vh - 24, `inizia a ${first.railTop}px su ${first.vh}px`);

  // ───────── 3) Voce corrente: segue la lettura, e non è segnata solo dal colore ─────────
  const wrongCurrent = [];
  for (const href of rail.hrefs) {
    await page.evaluate((hash) => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      const top = target.getBoundingClientRect().top + window.scrollY;
      // La sezione attraversa la fascia "di lettura" dello schermo (un terzo dall'alto).
      window.scrollTo({ top: top - window.innerHeight * 0.3 + 40, left: 0, behavior: 'instant' });
    }, href);
    const ok = await page
      .waitForFunction(
        (hash) => {
          const current = [...document.querySelectorAll('[data-rail] nav a[aria-current]')];
          return current.length === 1 && current[0].getAttribute('href') === hash && current[0].getAttribute('aria-current') === 'location';
        },
        href,
        { timeout: 2500 },
      )
      .then(() => true)
      .catch(() => false);
    if (!ok) wrongCurrent.push(href);
  }
  record(scope, 'G · barra del tempo: la voce del capitolo in lettura è marcata (aria-current), una sola alla volta', wrongCurrent.length === 0, `non marcate: ${wrongCurrent.join(', ')}`);

  const cue = await page.evaluate(() => {
    const links = [...document.querySelectorAll('[data-rail] nav a')];
    const current = links.find((a) => a.hasAttribute('aria-current'));
    const other = links.find((a) => !a.hasAttribute('aria-current'));
    if (!current || !other) return null;
    const read = (a) => {
      const text = getComputedStyle(a.querySelector('.g-rail__label'));
      const dot = getComputedStyle(a, '::after');
      return { weight: Number(text.fontWeight), underline: text.textDecorationLine.includes('underline'), dot: parseFloat(dot.width) };
    };
    return { current: read(current), other: read(other) };
  });
  record(
    scope,
    'G · voce corrente distinta anche senza colore (grassetto, sottolineatura, punto più grande)',
    Boolean(cue) && cue.current.weight > cue.other.weight && cue.current.underline && !cue.other.underline && cue.current.dot > cue.other.dot + 3,
    JSON.stringify(cue),
  );

  // ───────── 4) Salto a "Come arrivare": si arriva al titolo, non sotto la barra ─────────
  await instant(0);
  await page.locator('[data-rail] nav a[href="#come-arrivare"]').click();
  await page.waitForFunction(() => {
    const top = document.getElementById('come-arrivare').getBoundingClientRect().top;
    return top > -2 && top < window.innerHeight * 0.5;
  }, null, { timeout: 6000 }).catch(() => {});
  await page.waitForTimeout(350);
  const jump = await page.evaluate(() => {
    const title = document.getElementById('g-arrivare');
    const rect = title.getBoundingClientRect();
    const railBox = document.querySelector('[data-rail]').getBoundingClientRect();
    const top = document.elementFromPoint(rect.left + 10, rect.top + rect.height / 2);
    return {
      hash: decodeURIComponent(location.hash),
      visible: rect.top >= 0 && rect.bottom <= window.innerHeight,
      free: Boolean(top && (title.contains(top) || top.contains(title))),
      titleTop: Math.round(rect.top),
      railBottom: Math.round(railBox.bottom),
      current: document.querySelector('[data-rail] nav a[aria-current]')?.getAttribute('href') ?? '',
    };
  });
  record(scope, 'G · un tocco su "Come arrivare" porta al titolo della sezione, libero dalla barra', jump.hash === '#come-arrivare' && jump.visible && jump.free, `titolo a ${jump.titleTop}px, barra fino a ${jump.railBottom}px`);
  record(scope, 'G · dopo il salto la barra del tempo segna "Come arrivare"', jump.current === '#come-arrivare', jump.current);

  // ───────── 5) Contrasto, capitolo per capitolo (dagli stili calcolati) ─────────
  const zones = await page.evaluate(() => {
    const out = [];
    for (const zone of document.querySelectorAll('[data-light-zone]')) {
      const { textContrast, textElements } = window.__g;
      const name = zone.id || zone.className.split(' ')[0];
      const heading = zone.querySelector('h1, h2');
      const body = zone.querySelector('.g-lead, .g-hero__lead') ?? zone.querySelector('p:not(.g-label):not(.g-moment)');
      const headingFacts = heading ? textContrast(heading) : null;
      const bodyFacts = body ? textContrast(body) : null;
      let min = Infinity;
      let measured = 0;
      let skipped = 0;
      const low = [];
      for (const el of textElements(zone)) {
        const facts = textContrast(el);
        if (!facts) {
          skipped += 1;
          continue;
        }
        measured += 1;
        min = Math.min(min, facts.ratio);
        if (facts.ratio < facts.needed) low.push(`${(el.textContent ?? '').trim().slice(0, 24)} ${facts.ratio.toFixed(2)}:1`);
      }
      out.push({
        name,
        light: zone.dataset.light,
        heading: headingFacts ? { ratio: headingFacts.ratio, needed: headingFacts.needed } : null,
        body: bodyFacts ? { ratio: bodyFacts.ratio, needed: bodyFacts.needed } : null,
        min,
        measured,
        skipped,
        low,
      });
    }
    return out;
  });
  for (const zone of zones) {
    const headingOk = !zone.heading || zone.heading.ratio >= zone.heading.needed;
    const bodyOk = !zone.body || zone.body.ratio >= 4.5;
    record(
      scope,
      `G · contrasto «${zone.name}» (luce ${zone.light}): titolo ${zone.heading ? zone.heading.ratio.toFixed(1) : '–'}:1, testo ${zone.body ? zone.body.ratio.toFixed(1) : '–'}:1, minimo ${zone.min.toFixed(1)}:1 su ${zone.measured} testi`,
      headingOk && bodyOk && zone.low.length === 0 && zone.measured > 0,
      zone.low.slice(0, 5).join(' | '),
    );
  }

  // ───────── 6) La luce delle barre: stessa del capitolo sotto, sempre leggibili ─────────
  const bars = await page.evaluate(async () => {
    const { textContrast, textElements, shown } = window.__g;
    const railEl = document.querySelector('[data-rail]');
    const dock = document.querySelector('[data-dock]');
    const wait = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
    const problems = [];
    const seen = { rail: new Set(), dock: new Set() };
    const lightAt = (y) => {
      for (const zone of document.querySelectorAll('[data-light-zone]')) {
        const rect = zone.getBoundingClientRect();
        if (rect.top <= y && rect.bottom > y) return zone.dataset.light;
      }
      return undefined;
    };
    const check = (bar, kind, expected) => {
      if ((bar.dataset.light ?? undefined) !== expected) problems.push(`${kind}: luce ${bar.dataset.light} invece di ${expected}`);
      seen[kind].add(expected ?? 'partenza');
      for (const el of textElements(bar)) {
        const facts = textContrast(el);
        if (facts && facts.ratio < facts.needed) problems.push(`${kind} su ${expected}: "${(el.textContent ?? '').trim().slice(0, 18)}" ${facts.ratio.toFixed(2)}:1`);
      }
    };
    const dockOn = dock && getComputedStyle(dock).display !== 'none';
    for (const zone of document.querySelectorAll('[data-light-zone]')) {
      const top = zone.getBoundingClientRect().top + window.scrollY;
      const height = zone.offsetHeight;
      // a) la zona passa sotto la barra del tempo
      window.scrollTo({ top: top + Math.min(height - 10, 160), left: 0, behavior: 'instant' });
      await wait();
      if (shown(railEl)) {
        const box = railEl.getBoundingClientRect();
        check(railEl, 'rail', lightAt(box.top + box.height / 2));
      }
      // b) la zona passa sotto la barra dei contatti
      if (dockOn) {
        const dockMiddle = window.innerHeight - dock.offsetHeight / 2;
        window.scrollTo({ top: Math.max(0, top + Math.min(height / 2, 200) - dockMiddle), left: 0, behavior: 'instant' });
        await wait();
        check(dock, 'dock', lightAt(dockMiddle));
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return { problems, rail: [...seen.rail], dock: [...seen.dock], dockOn };
  });
  record(scope, `G · barra del tempo: prende la luce del capitolo sotto ed è sempre leggibile (${bars.rail.length} luci provate)`, bars.problems.filter((p) => p.startsWith('rail')).length === 0 && bars.rail.length >= 5, bars.problems.filter((p) => p.startsWith('rail')).slice(0, 4).join(' | '));
  if (bars.dockOn) {
    record(scope, `G · barra dei contatti: stessa luce del capitolo, pulsanti sempre leggibili (${bars.dock.length} luci provate)`, bars.problems.filter((p) => p.startsWith('dock')).length === 0 && bars.dock.length >= 5, bars.problems.filter((p) => p.startsWith('dock')).slice(0, 4).join(' | '));
  }

  // ───────── 7) Impaginazione della barra: striscia su smartphone, colonnina su desktop ─────────
  await instant(0);
  if (mobile) {
    const strip = await page.evaluate(async () => {
      const list = document.querySelector('.g-rail__list');
      // All'inizio della pagina la striscia è al suo punto di partenza.
      list.scrollTo({ left: 0, behavior: 'instant' });
      const box = list.getBoundingClientRect();
      const links = [...list.querySelectorAll('a')];
      const cut = links.some((a) => {
        const rect = a.getBoundingClientRect();
        return rect.left < box.right - 8 && rect.right > box.right + 8;
      });
      const last = links[links.length - 1];
      last.focus();
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
      const rect = last.getBoundingClientRect();
      const reached = rect.left >= box.left - 1 && rect.right <= box.right + 1;
      last.blur();
      list.scrollTo({ left: 0, behavior: 'instant' });
      return {
        scrollable: list.scrollWidth > list.clientWidth + 8,
        cut,
        reached,
        minHeight: Math.min(...links.map((a) => a.getBoundingClientRect().height)),
        pageOverflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    record(scope, 'G · striscia del tempo: si capisce che scorre (una voce è tagliata dal bordo)', strip.scrollable && strip.cut && !strip.pageOverflow, JSON.stringify(strip));
    record(scope, 'G · striscia del tempo: ogni voce si raggiunge anche da tastiera ed è alta almeno 44 px', strip.reached && strip.minHeight >= 44, `ultima voce in vista: ${strip.reached}, altezza minima ${Math.round(strip.minHeight)}px`);
  } else {
    const side = await page.evaluate(async () => {
      const railEl = document.querySelector('[data-rail]');
      const target = document.getElementById('servizi');
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + 200, left: 0, behavior: 'instant' });
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
      const box = railEl.getBoundingClientRect();
      const content = target.querySelector('.g-wrap').getBoundingClientRect();
      const cta = railEl.querySelector('.g-rail__cta');
      const ctaBox = cta.getBoundingClientRect();
      return {
        sticky: getComputedStyle(railEl).position === 'sticky',
        inView: box.top >= 0 && box.bottom <= window.innerHeight,
        beside: box.right <= content.left,
        cta: getComputedStyle(cta).display !== 'none' && ctaBox.height >= 44 && cta.getAttribute('href') === '#richiesta-g',
        gap: Math.round(content.left - box.right),
      };
    });
    record(scope, 'G · desktop: la barra del tempo è una colonnina a lato, sempre in vista, e non copre i testi', side.sticky && side.inView && side.beside, JSON.stringify(side));
    record(scope, 'G · desktop: "Chiedi disponibilità" sempre a portata di mano nella colonnina', side.cta);
  }

  // ───────── 8) Camere confrontabili: stessi dati, stesso ordine, tre foto ─────────
  const cards = await page.evaluate(() =>
    [...document.querySelectorAll('[data-room-card]')].map((card) => ({
      facts: [...card.querySelectorAll('[data-fact]')].map((el) => el.dataset.fact).join(','),
      photos: card.querySelectorAll('.g-room__media img').length,
    })),
  );
  record(scope, 'G · camere: stessi quattro dati nello stesso ordine e tre foto per scheda', cards.length === 4 && cards.every((card) => card.facts === 'guests,beds,view,size' && card.photos === 3), JSON.stringify(cards));

  // ───────── 9) Orari: in pagina solo quelli veri (check-in e check-out) ─────────
  const times = await page.evaluate(() => [...new Set((document.querySelector('main').innerText.match(/\b(?:[01]?\d|2[0-3])[:.][0-5]\d\b/g) ?? []))]);
  const real = [site.stay.checkInFrom, site.stay.checkInUntil, site.stay.checkOutUntil];
  record(scope, 'G · orari: compaiono solo check-in e check-out, nessun orario inventato', times.every((time) => real.includes(time)) && real.every((time) => times.includes(time)), `trovati: ${times.join(', ')}`);

  // ───────── 10) Movimento ridotto: nulla si anima, la barra del tempo funziona ─────────
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await instant(0);
  await frames();
  await page.locator('[data-rail] nav a[href="#servizi"]').click();
  const still = await page.evaluate(async () => {
    // Subito dopo il tocco: lo scorrimento è già finito (nessuna animazione) e nulla è in corso.
    await new Promise((done) => requestAnimationFrame(() => done()));
    const first = window.scrollY;
    const top = document.getElementById('servizi').getBoundingClientRect().top;
    await new Promise((done) => setTimeout(done, 250));
    const running = document.getAnimations().filter((animation) => animation.playState === 'running' && Number(animation.effect?.getComputedTiming().duration ?? 0) > 20);
    const slow = ['[data-rail]', '[data-dock]', '.g-rail__link', '.btn', '.g-link']
      .map((selector) => document.querySelector(selector))
      .filter(Boolean)
      .filter((el) => getComputedStyle(el).transitionDuration.split(',').some((d) => parseFloat(d) > 0.02) || getComputedStyle(el).animationName !== 'none');
    return {
      jumped: Math.abs(window.scrollY - first) < 2 && top > -2 && top < window.innerHeight * 0.5,
      behaviour: getComputedStyle(document.documentElement).scrollBehavior,
      running: running.length,
      slow: slow.map((el) => el.className.toString().split(' ')[0]),
    };
  });
  const marked = await page
    .waitForFunction(() => document.querySelector('[data-rail] nav a[aria-current]')?.getAttribute('href') === '#servizi', null, { timeout: 2500 })
    .then(() => true)
    .catch(() => false);
  // La barra prende la luce di ciò che ha sotto: dopo il salto, quella della zona al suo centro.
  const railLight = await page.evaluate(() => {
    const railEl = document.querySelector('[data-rail]');
    const box = railEl.getBoundingClientRect();
    const y = box.top + box.height / 2;
    const zone = [...document.querySelectorAll('[data-light-zone]')].find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= y && rect.bottom > y;
    });
    return { actual: railEl.dataset.light ?? '', expected: zone?.dataset.light ?? '' };
  });
  record(scope, 'G · movimento ridotto: nessuna animazione o transizione, il salto è immediato', still.jumped && still.behaviour !== 'smooth' && still.running === 0 && still.slow.length === 0, JSON.stringify(still));
  record(scope, 'G · movimento ridotto: la barra del tempo porta al capitolo, lo segna e resta leggibile (luce aggiornata)', marked && railLight.actual === railLight.expected && railLight.actual !== '', `marcata: ${marked}, luce: ${railLight.actual} (attesa ${railLight.expected})`);
  await page.emulateMedia({ reducedMotion: null });
  await instant(0);
}
