/**
 * Controlli propri della demo D — «I colori del logo».
 * Coprono ciò che questa proposta ha di suo: le schede delle camere che salgono
 * dal basso (apertura, chiusura, tasto Indietro, focus, scorrimento, richiesta
 * dall'interno, variante senza JavaScript), i servizi a fisarmonica, la barra
 * unica in basso con il segno della sezione corrente, la navigazione su schermo
 * largo e il logo.
 */
import * as axeModule from '@axe-core/playwright';

const AxeBuilder = axeModule.AxeBuilder ?? axeModule.default?.AxeBuilder ?? axeModule.default;

/**
 * Eseguita dopo il caricamento di ogni pagina, prima dei controlli comuni:
 * apre i gruppi chiusi della fisarmonica, così anche il loro contenuto viene esaminato.
 */
export async function prepare(page) {
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details:not([open])')) details.open = true;
  });
}

/** Attende che lo scorrimento della pagina (anche animato) sia terminato. */
async function still(page) {
  await page.waitForTimeout(120);
  await page.evaluate(
    () =>
      new Promise((done) => {
        const started = performance.now();
        let last = window.scrollY;
        let quiet = started;
        const tick = () => {
          const now = performance.now();
          if (window.scrollY !== last) {
            last = window.scrollY;
            quiet = now;
          }
          if (now - quiet >= 220 || now - started >= 5000) done();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
}

export default async function ({ page, scope, record, viewport, origin, lang }) {
  const home = lang === 'en' ? '/demo-d/en/' : '/demo-d/';
  const prefix = lang === 'en' ? 'details' : 'scheda';
  const sheetId = `${prefix}-${lang === 'en' ? 'deluxe-triple' : 'tripla-deluxe'}`;
  const otherId = `${prefix}-${lang === 'en' ? 'yellow-room' : 'camera-gialla'}`;
  const mobile = viewport === 'mobile';
  const size = page.viewportSize();

  const fresh = async (hash = '') => {
    // Passando da una pagina vuota il caricamento è sempre completo (non un semplice cambio di ancora).
    await page.goto('about:blank');
    await page.goto(origin + home + hash, { waitUntil: 'networkidle' });
  };
  const sheet = page.locator(`dialog#${sheetId}`);
  const opener = page.locator('[data-room-card="tripla-deluxe"] a[data-sheet-open]');
  const openSheet = async () => {
    await opener.scrollIntoViewIfNeeded();
    await opener.click();
    await sheet.waitFor({ state: 'visible' });
    await page.waitForTimeout(320); // fine dell'entrata animata
  };
  const closed = (id = sheetId) => page.waitForFunction((value) => !document.getElementById(value)?.open, id, { timeout: 4000 }).catch(() => {});
  const noHash = () => page.waitForFunction(() => window.location.hash === '', null, { timeout: 4000 }).catch(() => {});
  const state = (id = sheetId) =>
    page.evaluate((value) => {
      const dialog = document.getElementById(value);
      const root = document.documentElement;
      return {
        open: Boolean(dialog?.open),
        modal: Boolean(dialog?.matches(':modal')),
        hash: decodeURIComponent(window.location.hash),
        path: window.location.pathname,
        locked: root.classList.contains('has-sheet') && getComputedStyle(root).overflowY === 'hidden',
        focusInside: Boolean(dialog?.contains(document.activeElement)),
        focusOnOpener: Boolean(document.activeElement?.matches('[data-room-card="tripla-deluxe"] a[data-sheet-open]')),
        scrollY: Math.round(window.scrollY),
      };
    }, id);
  /** Un punto sullo sfondo scuro, fuori dal riquadro della scheda. */
  const backdropPoint = mobile ? { x: Math.round(size.width / 2), y: 14 } : { x: 14, y: 14 };

  await fresh();

  // ───── Logo ─────
  const logo = await page.evaluate(() => {
    const white = (el) => el && getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)';
    const hero = document.querySelector('.d-hero__logo img');
    const mark = document.querySelector('.d-brand__mark img');
    return {
      hero: Boolean(hero && hero.complete && hero.naturalWidth > 0),
      alt: hero?.getAttribute('alt') ?? '',
      heroOnWhite: white(document.querySelector('.d-hero__logo')),
      mark: Boolean(mark && mark.complete && mark.naturalWidth > 0),
      markDecorative: mark?.getAttribute('alt') === '',
      markOnWhite: white(document.querySelector('.d-brand__mark')),
      inFirstScreen: hero ? hero.getBoundingClientRect().bottom <= window.innerHeight && hero.getBoundingClientRect().top >= 0 : false,
    };
  });
  record(scope, 'logo: quello vero nell’apertura (primo schermo, con testo alternativo) e in piccolo nell’intestazione, sempre su fondo bianco', logo.hero && logo.alt.length > 20 && logo.heroOnWhite && logo.mark && logo.markDecorative && logo.markOnWhite && logo.inFirstScreen, JSON.stringify(logo));

  // ───── Servizi a fisarmonica ─────
  const groups = () => page.evaluate(() => [...document.querySelectorAll('details[data-d-acc]')].map((details) => details.open));
  const initial = await groups();
  if (mobile) {
    record(scope, 'servizi: tre gruppi, all’inizio è aperto solo il primo', initial.length === 3 && initial[0] && !initial[1] && !initial[2], initial.join(', '));
    const summaries = page.locator('details[data-d-acc] > summary');
    await summaries.nth(1).scrollIntoViewIfNeeded();
    await summaries.nth(1).click();
    await summaries.nth(2).focus();
    await page.keyboard.press('Enter');
    const opened = await page.evaluate(() => {
      const all = [...document.querySelectorAll('details[data-d-acc]')];
      const item = all[2]?.querySelector('li');
      return { open: all.map((details) => details.open), shown: Boolean(item && item.getBoundingClientRect().height > 0) };
    });
    record(scope, 'servizi: un gruppo si apre con un tocco e da tastiera (Invio), senza richiudere gli altri', opened.open.every(Boolean) && opened.shown, opened.open.join(', '));
    await page.keyboard.press('Enter');
    const again = await groups();
    record(scope, 'servizi: lo stesso comando richiude il gruppo', again[2] === false, again.join(', '));
  } else {
    record(scope, 'servizi: su schermo largo i tre gruppi sono affiancati e tutti aperti', initial.length === 3 && initial.every(Boolean), initial.join(', '));
  }

  // ───── Scheda della camera: apertura ─────
  await openSheet();
  let now = await state();
  const content = await sheet.evaluate((dialog) => ({
    title: dialog.querySelector('h3')?.textContent?.trim() ?? '',
    labelled: document.getElementById(dialog.getAttribute('aria-labelledby') ?? '')?.textContent?.trim() ?? '',
    text: (dialog.querySelector('.d-sheet__text')?.textContent ?? '').trim().length,
    facts: dialog.querySelectorAll('.d-sheet__facts > div').length,
    photos: dialog.querySelectorAll('.d-sheet__shots a[data-lightbox-group]').length,
    request: Boolean(dialog.querySelector('.d-sheet__foot a[data-select-room="tripla-deluxe"]')),
    closeHeight: Math.round(dialog.querySelector('[data-sheet-close]')?.getBoundingClientRect().height ?? 0),
  }));
  record(scope, 'scheda camera: "Dettagli" la apre come finestra modale e l’indirizzo la indica (link condivisibile)', now.open && now.modal && now.hash === `#${sheetId}`, `aperta: ${now.open}, modale: ${now.modal}, indirizzo: ${now.hash}`);
  record(scope, 'scheda camera: contiene descrizione, foto, dati completi e "Chiedi disponibilità"; ha un nome accessibile', content.title.length > 3 && content.labelled === content.title && content.text > 60 && content.facts === 6 && content.photos >= 2 && content.request && content.closeHeight >= 44, JSON.stringify(content));
  record(scope, 'scheda camera: il focus entra nella scheda', now.focusInside);
  if (mobile) {
    const dock = await page.evaluate(() => {
      const bar = document.querySelector('[data-dock]');
      const box = bar.getBoundingClientRect();
      const top = document.elementFromPoint(box.left + box.width / 2, Math.min(box.top + box.height / 2, window.innerHeight - 2));
      return { above: Boolean(top && bar.contains(top)) };
    });
    record(scope, 'scheda camera: la barra in basso non compare sopra la scheda aperta', !dock.above);
  }

  // La pagina dietro non scorre
  await page.mouse.move(backdropPoint.x, backdropPoint.y);
  await page.mouse.wheel(0, 700);
  await page.waitForTimeout(300);
  const wheeled = await state();
  record(scope, 'scheda camera: con la scheda aperta la pagina dietro è bloccata e non scorre', now.locked && wheeled.scrollY === now.scrollY, `da ${now.scrollY}px a ${wheeled.scrollY}px`);

  // Esc
  await page.keyboard.press('Escape');
  await closed();
  await noHash();
  now = await state();
  record(scope, 'scheda camera: Esc la chiude, l’indirizzo torna quello della pagina e il focus torna a "Dettagli"', !now.open && now.hash === '' && now.path === home && now.focusOnOpener && !now.locked, `aperta: ${now.open}, indirizzo: ${now.path}${now.hash}, focus su Dettagli: ${now.focusOnOpener}`);

  // Tasto Indietro
  await openSheet();
  await page.goBack();
  await closed();
  now = await state();
  record(scope, 'scheda camera: il tasto Indietro del browser la chiude senza lasciare la pagina', !now.open && now.path === home && now.hash === '' && !now.locked, `aperta: ${now.open}, indirizzo: ${now.path}${now.hash}`);
  await page.goForward();
  await sheet.waitFor({ state: 'visible', timeout: 4000 }).catch(() => {});
  now = await state();
  const forward = now.open && now.modal;

  // "Chiudi"
  await sheet.locator('[data-sheet-close]').click();
  await closed();
  await noHash();
  now = await state();
  record(scope, 'scheda camera: "Avanti" la riapre e il pulsante "Chiudi" la chiude', forward && !now.open && now.hash === '' && now.path === home, `riaperta: ${forward}, poi aperta: ${now.open}, indirizzo: ${now.path}${now.hash}`);

  // Tocco sullo sfondo
  await openSheet();
  await page.mouse.click(backdropPoint.x, backdropPoint.y);
  await closed();
  await noHash();
  now = await state();
  record(scope, 'scheda camera: un tocco sullo sfondo, fuori dalla scheda, la chiude', !now.open && now.hash === '');

  // Foto dentro la scheda: la galleria si apre sopra, Esc chiude solo la galleria
  await openSheet();
  await sheet.locator('.d-sheet__shots a[data-lightbox-group]').first().click();
  await page.locator('dialog[data-lightbox]').waitFor({ state: 'visible', timeout: 4000 }).catch(() => {});
  const stacked = await page.evaluate((id) => ({ lightbox: Boolean(document.querySelector('dialog[data-lightbox]')?.open), sheet: Boolean(document.getElementById(id)?.open) }), sheetId);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const unstacked = await page.evaluate((id) => {
    const dialog = document.getElementById(id);
    return { lightbox: Boolean(document.querySelector('dialog[data-lightbox]')?.open), sheet: Boolean(dialog?.open), focusInside: Boolean(dialog?.contains(document.activeElement)), locked: getComputedStyle(document.documentElement).overflowY === 'hidden' };
  }, sheetId);
  record(scope, 'scheda camera: una foto apre la galleria sopra la scheda; Esc chiude solo la galleria e la pagina resta bloccata', stacked.lightbox && stacked.sheet && !unstacked.lightbox && unstacked.sheet && unstacked.focusInside && unstacked.locked, JSON.stringify({ stacked, unstacked }));
  await page.keyboard.press('Escape');
  await closed();
  await noHash();

  // Schermo basso: la scheda sta nello schermo e il contenuto scorre al suo interno
  if (mobile) {
    await page.setViewportSize({ width: size.width, height: 520 });
    await openSheet();
    const before = await state();
    const fit = await sheet.evaluate((dialog) => {
      const body = dialog.querySelector('[data-sheet-body]');
      const inView = (el) => {
        const box = el.getBoundingClientRect();
        return box.top >= -1 && box.bottom <= window.innerHeight + 1 && box.height > 0;
      };
      const box = body.getBoundingClientRect();
      return {
        inScreen: inView(dialog),
        scrollable: body.scrollHeight > body.clientHeight + 4 && getComputedStyle(body).overflowY === 'auto',
        contained: getComputedStyle(body).overscrollBehaviorY === 'contain',
        close: inView(dialog.querySelector('[data-sheet-close]')),
        request: inView(dialog.querySelector('.d-sheet__foot a')),
        x: box.left + box.width / 2,
        y: box.top + box.height / 2,
      };
    });
    await page.mouse.move(fit.x, fit.y);
    await page.mouse.wheel(0, 260);
    await page.waitForTimeout(300);
    const scrolled = await sheet.evaluate((dialog) => Math.round(dialog.querySelector('[data-sheet-body]').scrollTop));
    const behind = await state();
    record(scope, 'scheda camera: su uno schermo basso resta nello schermo, il contenuto scorre al suo interno, "Chiudi" e "Chiedi disponibilità" restano visibili', fit.inScreen && fit.scrollable && fit.contained && fit.close && fit.request && scrolled > 0 && behind.scrollY === before.scrollY, JSON.stringify({ ...fit, scrolled, pagina: `${before.scrollY}→${behind.scrollY}` }));
    await page.keyboard.press('Escape');
    await closed();
    await noHash();
    await page.setViewportSize(size);
  }

  // Richiesta dall'interno della scheda
  await openSheet();
  await sheet.locator('.d-sheet__foot a[data-select-room]').click();
  await closed();
  await still(page);
  const asked = await page.evaluate((id) => {
    const form = document.querySelector('request-builder');
    const box = form?.getBoundingClientRect();
    return {
      open: Boolean(document.getElementById(id)?.open),
      room: form?.querySelector('select[name="room"]')?.value ?? null,
      inView: Boolean(box && box.top < window.innerHeight * 0.8 && box.bottom > 0),
      hash: decodeURIComponent(window.location.hash),
      locked: document.documentElement.classList.contains('has-sheet'),
    };
  }, sheetId);
  record(scope, 'scheda camera: "Chiedi disponibilità" dentro la scheda la chiude e porta al modulo con la camera già scelta', !asked.open && asked.room === 'tripla-deluxe' && asked.inView && asked.hash === '#richiesta-d' && !asked.locked, JSON.stringify(asked));
  await page.goBack();
  await still(page);
  now = await state();
  record(scope, 'scheda camera: dopo la richiesta, Indietro riporta alla pagina senza riaprire la scheda', !now.open && now.path === home && now.hash === '', `aperta: ${now.open}, indirizzo: ${now.path}${now.hash}`);

  // Link condiviso: la pagina si apre già sulla scheda
  await fresh(`#${otherId}`);
  await page.locator(`dialog#${otherId}`).waitFor({ state: 'visible', timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(350);
  const shared = await state(otherId);
  const axe = await new AxeBuilder({ page }).include(`dialog#${otherId}`).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  record(scope, 'scheda camera aperta: nessuna violazione WCAG A/AA (axe-core)', axe.violations.length === 0, axe.violations.map((violation) => `${violation.id}: ${violation.nodes[0]?.target}`).join(', '));
  await page.keyboard.press('Escape');
  await closed(otherId);
  await noHash();
  const left = await state(otherId);
  record(scope, 'scheda camera: un link con l’ancora apre la pagina già sulla scheda; chiudendola si resta sulla pagina', shared.open && shared.modal && !left.open && left.path === home && left.hash === '', `aperta: ${shared.open}, poi indirizzo: ${left.path}${left.hash}`);

  // Senza JavaScript "Dettagli" resta un link che porta alla stessa scheda, mostrata nella pagina
  if (mobile) {
    const context = await page.context().browser().newContext({ javaScriptEnabled: false, viewport: size });
    try {
      const plain = await context.newPage();
      await plain.goto(`${origin}${home}#${sheetId}`, { waitUntil: 'load' });
      const fallback = await plain.evaluate((id) => {
        const dialog = document.getElementById(id);
        const style = getComputedStyle(dialog);
        const link = document.querySelector('[data-room-card="tripla-deluxe"] a[data-sheet-open]');
        const others = [...document.querySelectorAll('dialog[data-sheet]')].filter((item) => item !== dialog && getComputedStyle(item).display !== 'none').length;
        return {
          href: link?.getAttribute('href') ?? '',
          shown: style.display !== 'none' && dialog.getBoundingClientRect().height > 200,
          inFlow: style.position === 'static',
          text: (dialog.querySelector('.d-sheet__text')?.getBoundingClientRect().height ?? 0) > 0,
          request: (dialog.querySelector('.d-sheet__foot a')?.getAttribute('href') ?? '').startsWith('#richiesta'),
          closeHref: dialog.querySelector('[data-sheet-close]')?.getAttribute('href') ?? '',
          others,
        };
      }, sheetId);
      record(scope, 'scheda camera senza JavaScript: "Dettagli" è un’ancora e la scheda compare nella pagina, con "Chiudi" e la richiesta come link', fallback.href === `#${sheetId}` && fallback.shown && fallback.inFlow && fallback.text && fallback.request && fallback.closeHref.startsWith('#') && fallback.others === 0, JSON.stringify(fallback));
    } finally {
      await context.close();
    }
  }

  // ───── Navigazione ─────
  await fresh();
  const scrollTo = async (selector) => {
    await page.evaluate((value) => document.querySelector(value)?.scrollIntoView({ block: 'start', behavior: 'instant' }), selector);
    await page.evaluate(() => window.scrollBy({ top: -40, left: 0, behavior: 'instant' }));
    await page.waitForTimeout(400);
  };
  const marks = (selector) =>
    page.evaluate((value) => {
      const visible = (el) => {
        const style = getComputedStyle(el);
        const box = el.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && box.width > 0 && box.height > 0;
      };
      return [...document.querySelectorAll(value)].filter(visible).map((link) => {
        const label = link.querySelector('.d-tab__label') ?? link;
        const icon = link.querySelector('.d-tab__icon') ?? link;
        return {
          href: link.getAttribute('href'),
          text: (label.textContent ?? '').trim(),
          current: link.getAttribute('aria-current'),
          weight: Number(getComputedStyle(label).fontWeight),
          underline: getComputedStyle(label).textDecorationLine.includes('underline'),
          pill: getComputedStyle(icon).backgroundColor,
          height: Math.round(link.getBoundingClientRect().height),
          labelSize: parseFloat(getComputedStyle(label).fontSize),
        };
      });
    }, selector);
  // Sezioni della pagina, nell'ordine: apertura, camere, servizi, fotografie, come arrivare…
  const ids = await page.evaluate(() => [...document.querySelectorAll('main > section[id]')].map((item) => item.id));
  const roomsId = ids[1];
  const galleryId = ids[3];
  const directionsId = ids[4];

  if (mobile) {
    await scrollTo(`#${roomsId}`);
    const atRooms = await marks('[data-dock] .d-tab');
    const currentTab = atRooms.find((tab) => tab.current === 'location');
    const otherTab = atRooms.find((tab) => tab.current !== 'location');
    record(scope, 'barra in basso: scorciatoie con icona ed etichetta leggibile, alte almeno 44 px', atRooms.length >= 2 && atRooms.every((tab) => tab.height >= 44 && tab.text.length > 2 && tab.labelSize >= 11), JSON.stringify(atRooms.map((tab) => `${tab.text} ${tab.height}px`)));
    record(scope, 'barra in basso: la sezione che si legge è segnata (aria-current) con forma, peso e sottolineatura, non solo con il colore', Boolean(currentTab && otherTab) && currentTab.href === `#${roomsId}` && currentTab.weight > otherTab.weight && currentTab.underline && currentTab.pill !== otherTab.pill, JSON.stringify(atRooms.map((tab) => `${tab.text}:${tab.current ?? '-'}`)));
    await scrollTo(`#${galleryId}`);
    const atGallery = await marks('[data-dock] .d-tab');
    await scrollTo(`#${directionsId}`);
    const atDirections = await marks('[data-dock] .d-tab');
    record(scope, 'barra in basso: nessuna scorciatoia resta accesa in una sezione che non le appartiene; "Posizione" si accende su "Come arrivare"', atGallery.every((tab) => tab.current === null) && atDirections.find((tab) => tab.current === 'location')?.href === `#${directionsId}`, JSON.stringify({ galleria: atGallery.map((tab) => tab.current), posizione: atDirections.map((tab) => `${tab.text}:${tab.current ?? '-'}`) }));
  } else {
    await scrollTo(`#${roomsId}`);
    const desktop = await page.evaluate(() => {
      const dock = document.querySelector('[data-dock]');
      const header = document.querySelector('.d-header');
      return {
        dockHidden: getComputedStyle(dock).display === 'none',
        headerTop: Math.round(header.getBoundingClientRect().top),
        sticky: getComputedStyle(header).position === 'sticky',
        pagePadding: parseFloat(getComputedStyle(document.body).paddingBottom),
      };
    });
    const nav = await marks('.d-header__nav a');
    const currentLink = nav.find((link) => link.current === 'location');
    record(scope, 'navigazione: su schermo largo la barra in basso lascia il posto alle voci in alto, che restano visibili scorrendo', desktop.dockHidden && desktop.sticky && desktop.headerTop === 0 && desktop.pagePadding === 0 && nav.length >= 5 && nav.some((link) => link.href === `#${directionsId}`), JSON.stringify({ ...desktop, voci: nav.length }));
    record(scope, 'navigazione: la voce della sezione che si legge è segnata (aria-current) con pastiglia e sottolineatura', Boolean(currentLink) && currentLink.href === `#${roomsId}` && currentLink.underline, JSON.stringify(nav.map((link) => `${link.text}:${link.current ?? '-'}`)));
  }
}
