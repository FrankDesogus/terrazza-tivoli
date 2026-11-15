/**
 * Controlli propri della demo H — "Biglietto da visita".
 *
 * La pagina affida gli approfondimenti a voci espandibili (<details>): qui si
 * prova che siano chiuse all'apertura, che si aprano con il tocco e con la
 * tastiera, che lo stato non sia affidato al colore, che un link interno apra
 * la voce giusta, e che camere, contatti e modulo NON siano mai dentro una voce.
 * In più: il peso del primo schermo e l'impianto a due parti sugli schermi larghi.
 */
import { en } from '../../src/i18n/en.ts';
import { it } from '../../src/i18n/it.ts';

const texts = { it, en };

/**
 * Apre tutte le voci chiuse, perché i controlli comuni possano caricare le
 * immagini e raggiungere il calendario. Vale anche per i ricaricamenti fatti
 * dalle prove comuni (es. cambio lingua e ritorno): per questo, oltre ad aprire
 * le voci della pagina corrente, si registra lo stesso gesto per i caricamenti successivi.
 */
export async function prepare(page) {
  const openAll = () => {
    const run = () => {
      for (const details of document.querySelectorAll('details:not([open])')) details.open = true;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
  };
  await page.addInitScript(openAll);
  await page.evaluate(openAll);
}

/** Stato di una voce: aperta o no, contenuto visibile, quale segno è mostrato. */
function foldState(summary) {
  return summary.evaluate((el) => {
    const details = el.parentElement;
    const shown = (node) => Boolean(node) && getComputedStyle(node).display !== 'none';
    const panel = details.querySelector(':scope > :not(summary)');
    const box = panel?.getBoundingClientRect();
    return {
      open: details.open,
      attribute: details.hasAttribute('open'),
      panelVisible: Boolean(box && box.height > 4 && panel.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true })),
      plus: shown(el.querySelector('.h-sign__plus')),
      minus: shown(el.querySelector('.h-sign__minus')),
    };
  });
}

export default async function ({ page, scope, record, viewport, origin, lang }) {
  const t = texts[lang];
  const home = new URL(page.url()).pathname;
  // Pagina nuova nello stesso contesto: qui prepare() non è passata, le voci
  // sono come le trova il visitatore.
  const fresh = await page.context().newPage();
  fresh.setDefaultTimeout(10000);
  try {
    await fresh.goto(origin + home, { waitUntil: 'networkidle' });

    // ── 1) All'apertura: voci chiuse, essenziale fuori dalle voci, primo schermo leggero
    const start = await fresh.evaluate(() => {
      const visible = (el) => el.getBoundingClientRect().height > 0 && el.checkVisibility();
      const folds = [...document.querySelectorAll('main details')];
      const inFolds = [...document.querySelectorAll('main details img')];
      return {
        folds: folds.length,
        open: folds.filter((d) => d.open).length,
        labels: [...document.querySelectorAll('main details > summary')].filter((s) => (s.textContent ?? '').trim().length < 3).length,
        low: [...document.querySelectorAll('main details > summary')]
          .filter((s) => s.getBoundingClientRect().height < 47.5)
          .map((s) => `${(s.textContent ?? '').trim().slice(0, 20)} (${Math.round(s.getBoundingClientRect().height)} px)`),
        cards: document.querySelectorAll('[data-room-card]').length,
        cardsOutside: [...document.querySelectorAll('[data-room-card]')].filter((el) => !el.closest('details') && visible(el)).length,
        formOutside: [...document.querySelectorAll('request-builder, [data-contact-actions], .portal-links')].every((el) => !el.closest('details') && visible(el)),
        eager: [...document.images].filter((img) => img.loading !== 'lazy').length,
        foldImages: inFolds.length,
        foldImagesLazy: inFolds.every((img) => img.loading === 'lazy'),
        foldImagesLoaded: inFolds.filter((img) => img.naturalWidth > 0).length,
        fonts: performance.getEntriesByType('resource').filter((entry) => /\.woff2?(\?|$)/.test(entry.name)).length,
        qr: document.querySelectorAll('[class*="qr"], [aria-label*="QR"]').length,
      };
    });
    record(scope, 'voci espandibili: tutte chiuse all’apertura (l’essenziale è già in pagina)', start.folds >= 7 && start.open === 0, `${start.open} aperte su ${start.folds}`);
    record(scope, 'voci espandibili: ognuna ha un’etichetta e un’area di tocco alta almeno 48 px', start.labels === 0 && start.low.length === 0, start.low.join(', '));
    record(scope, 'camere, contatti e modulo di richiesta non sono dentro una voce chiusa', start.cards === 4 && start.cardsOutside === 4 && start.formOutside, `${start.cardsOutside} camere visibili su ${start.cards}`);
    record(scope, 'peso: subito solo la foto di copertina e il logo; un solo file di caratteri', start.eager <= 2 && start.fonts === 1, `${start.eager} immagini non differite, ${start.fonts} file di caratteri`);
    record(scope, 'peso: le foto dentro le voci non vengono scaricate finché la voce è chiusa', start.foldImages >= 12 && start.foldImagesLazy && start.foldImagesLoaded === 0, `${start.foldImagesLoaded} già scaricate su ${start.foldImages}`);
    record(scope, 'nessun codice QR disegnato in pagina', start.qr === 0);

    // ── 2) Ogni voce si apre e si chiude con il tocco e con la tastiera; il segno cambia forma
    const summaries = fresh.locator('main details > summary');
    const count = await summaries.count();
    const problems = [];
    for (let i = 0; i < count; i++) {
      const summary = summaries.nth(i);
      const name = ((await summary.textContent()) ?? '').replace(/\s+/g, ' ').trim().slice(0, 24);
      const closed = await foldState(summary);
      if (closed.open || !closed.plus || closed.minus) problems.push(`${name}: stato iniziale`);
      await summary.click();
      const opened = await foldState(summary);
      if (!opened.open || !opened.attribute || !opened.panelVisible) problems.push(`${name}: il tocco non apre`);
      if (opened.plus || !opened.minus) problems.push(`${name}: il segno non cambia`);
      await summary.click();
      if ((await foldState(summary)).open) problems.push(`${name}: il tocco non richiude`);
      await summary.focus();
      await fresh.keyboard.press('Enter');
      if (!(await foldState(summary)).open) problems.push(`${name}: Invio non apre`);
      await fresh.keyboard.press('Space');
      if ((await foldState(summary)).open) problems.push(`${name}: Spazio non richiude`);
    }
    record(scope, `voci espandibili: ${count} voci si aprono e si chiudono con tocco, Invio e Spazio; il segno passa da + a −`, count >= 7 && problems.length === 0, problems.slice(0, 4).join('; '));

    // ── 3) La descrizione di una camera: testo e foto arrivano solo aprendo la voce
    const roomFold = fresh.locator('[data-room-card="tripla-deluxe"] details > summary');
    await roomFold.click();
    await fresh.waitForFunction(() => {
      const images = [...document.querySelectorAll('[data-room-card="tripla-deluxe"] details img')];
      return images.length === 2 && images.every((img) => img.complete && img.naturalWidth > 0);
    }, null, { timeout: 8000 }).catch(() => {});
    const roomOpen = await fresh.evaluate(() => {
      const details = document.querySelector('[data-room-card="tripla-deluxe"] details');
      return {
        text: (details.querySelector('p')?.textContent ?? '').trim().length,
        photos: [...details.querySelectorAll('img')].filter((img) => img.naturalWidth > 0).length,
      };
    });
    record(scope, 'camera: "Descrizione" mostra il testo e le due foto della camera', roomOpen.text > 60 && roomOpen.photos === 2, `${roomOpen.text} caratteri, ${roomOpen.photos} foto`);
    await roomFold.click();

    // ── 4) I link interni aprono la voce giusta (all'arrivo, al cambio di ancora, al tocco)
    const isOpen = (id) => fresh.waitForFunction((target) => document.getElementById(target)?.open === true, id, { timeout: 4000 }).then(() => true, () => false);
    const directions = t.anchors.directions;
    // Da una pagina vuota: è un vero arrivo (link condiviso), non un cambio di ancora.
    await fresh.goto('about:blank');
    await fresh.goto(`${origin}${home}#${directions}`, { waitUntil: 'networkidle' });
    const arrived = await isOpen(directions);
    await fresh
      .waitForFunction((id) => {
        const top = document.getElementById(id).getBoundingClientRect().top;
        return top >= -2 && top < window.innerHeight * 0.6;
      }, directions, { timeout: 4000 })
      .catch(() => {});
    const landed = await fresh.evaluate(
      ({ id, phrase }) => {
        const details = document.getElementById(id);
        const top = details.getBoundingClientRect().top;
        const text = [...details.querySelectorAll('p')].find((p) => p.textContent.includes(phrase));
        return { top: Math.round(top), text: Boolean(text && text.getBoundingClientRect().height > 0), others: document.querySelectorAll('main details[open]').length };
      },
      { id: directions, phrase: t.directions.trainText },
    );
    record(scope, 'link interni: arrivando con #come-arrivare la voce è già aperta e in vista', arrived && landed.text && landed.top >= -2 && landed.top < fresh.viewportSize().height * 0.6 && landed.others === 1, `a ${landed.top}px dall’alto, voci aperte: ${landed.others}`);

    await fresh.evaluate((id) => {
      window.location.hash = id;
    }, t.anchors.gallery);
    const viaHash = await isOpen(t.anchors.gallery);
    record(scope, 'link interni: cambiando ancora (anche con Indietro/Avanti) si apre la voce indicata', viaHash);

    await fresh.evaluate((id) => {
      document.getElementById(id).open = false;
    }, directions);
    await fresh.locator(`main a[href$="#${directions}"]`).first().click();
    const viaClick = await isOpen(directions);
    record(scope, 'link interni: "Come arrivare" riapre la voce anche se l’ancora non cambia', viaClick);

    const english = `${home}en/`;
    await fresh.goto(`${origin}${english}#${en.anchors.availability}`, { waitUntil: 'networkidle' });
    const englishOpen = await isOpen(en.anchors.availability);
    record(scope, 'link interni: funzionano anche nella versione inglese', englishOpen || (await fresh.locator(`#${en.anchors.availability}`).count()) === 0);

    // ── 5) Lingua attiva riconoscibile senza il colore; impianto della pagina
    await fresh.goto(origin + home, { waitUntil: 'networkidle' });
    const layout = await fresh.evaluate(() => {
      const weight = (el) => Number(getComputedStyle(el).fontWeight);
      const current = document.querySelector('.lang-switch__link[aria-current]');
      const other = document.querySelector('.lang-switch__link:not([aria-current])');
      const front = document.querySelector('.h-front');
      const back = document.querySelector('.h-back');
      const dock = document.querySelector('[data-dock]');
      return {
        langCue: Boolean(current && other) && weight(current) >= weight(other) + 100,
        frontPosition: getComputedStyle(front).position,
        frontRight: front.getBoundingClientRect().right,
        backLeft: back.getBoundingClientRect().left,
        backWidth: back.getBoundingClientRect().width,
        rem: parseFloat(getComputedStyle(document.documentElement).fontSize),
        dockDisplay: getComputedStyle(dock).display,
        dockRadius: parseFloat(getComputedStyle(dock).borderTopLeftRadius),
        dockLeft: dock.getBoundingClientRect().left,
      };
    });
    record(scope, 'lingue: quella attiva è distinta anche dal peso del carattere, non solo dal colore', layout.langCue);

    if (viewport === 'desktop') {
      await fresh.evaluate(() => window.scrollTo({ top: 2400, left: 0, behavior: 'instant' }));
      await fresh.waitForTimeout(150);
      const scrolled = await fresh.evaluate(() => {
        const vh = window.innerHeight;
        const front = document.querySelector('.h-front').getBoundingClientRect();
        const actions = [...document.querySelectorAll('.h-hero__actions a')].map((a) => a.getBoundingClientRect());
        return {
          y: window.scrollY,
          frontTop: Math.round(front.top),
          frontBottom: Math.round(front.bottom),
          actionsVisible: actions.length === 2 && actions.every((box) => box.top >= 0 && box.bottom <= vh && box.height >= 44),
          vh,
        };
      });
      const column = layout.backWidth / layout.rem;
      record(scope, 'schermo largo: fronte a sinistra e colonna dei contenuti a destra (28–36rem)', layout.frontPosition === 'sticky' && layout.frontRight <= layout.backLeft && column >= 28 && column <= 36, `colonna di ${column.toFixed(1)}rem`);
      record(scope, 'schermo largo: scorrendo, foto e azioni del fronte restano sullo schermo', scrolled.y > 2000 && scrolled.frontTop >= 0 && scrolled.frontBottom <= scrolled.vh + 1 && scrolled.actionsVisible, `fronte da ${scrolled.frontTop} a ${scrolled.frontBottom}px`);
      record(scope, 'schermo largo: nessuna barra in basso (le azioni sono nel fronte)', layout.dockDisplay === 'none');
    } else {
      record(scope, 'smartphone: una sola colonna, il fronte scorre con la pagina', layout.frontPosition === 'static' && layout.backWidth >= fresh.viewportSize().width - 40);
      record(scope, 'smartphone: la barra dei contatti è un cartoncino staccato dai bordi', layout.dockDisplay !== 'none' && layout.dockRadius >= 12 && layout.dockLeft >= 8, `raggio ${layout.dockRadius}px, margine ${Math.round(layout.dockLeft)}px`);
    }
  } finally {
    await fresh.close();
  }
}
