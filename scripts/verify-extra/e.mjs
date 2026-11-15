/**
 * Controlli propri della demo E — "Quattro colori".
 *  - il colore non è mai l'unico segnale: ogni blocco o tassello colorato
 *    riporta il nome della camera; la camera bianca ha sempre un filetto;
 *  - la tabella di confronto è una vera tabella, con gli stessi dati nello
 *    stesso ordine, leggibile sia su smartphone sia su schermo largo;
 *  - le fasce delle camere riportano gli stessi dati nello stesso ordine;
 *  - l'indice a tasselli resta in alto, marca la sezione corrente con
 *    aria-current e con un segno che non è solo colore, e si può scorrere
 *    con i pulsanti;
 *  - ogni distanza è indicata come approssimativa.
 */
import { rooms } from '../../src/config/rooms.ts';
import { it } from '../../src/i18n/it.ts';

/** Attende che lo scorrimento della pagina sia terminato. */
async function settle(page) {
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
          if (now - still >= 250 || now - started >= 5000) done();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
}

export default async function ({ page, scope, record, viewport }) {
  const names = Object.fromEntries(rooms.map((room) => [room.id, room.name.it]));
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));

  // ───── 1) Colore e nome vanno sempre insieme ─────
  const tones = await page.evaluate((roomNames) => {
    const shown = (el) => {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    };
    const describe = (el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}[${el.dataset.tone}]`;
    const ink = (color) => /^rgb\(17, 17, 17\)$/.test(color);
    const all = [...document.querySelectorAll('[data-tone]')].filter(shown);
    const unnamed = all.filter((el) => !(el.textContent ?? '').includes(roomNames[el.dataset.tone] ?? '§')).map(describe);
    const unknown = all.filter((el) => !(el.dataset.tone in roomNames)).map(describe);

    // I blocchi bianchi su fondo chiaro devono avere un filetto nero che li delimita.
    const noKeyline = all
      .filter((el) => el.dataset.tone === 'bianca' && el.classList.contains('e-tone'))
      .filter((el) => {
        const style = getComputedStyle(el);
        const own =
          (parseFloat(style.borderTopWidth) >= 1 && ink(style.borderTopColor)) ||
          (parseFloat(style.borderBottomWidth) >= 1 && ink(style.borderBottomColor));
        const grid = el.closest('.e-cards');
        const framed = grid ? ink(getComputedStyle(grid).backgroundColor) && parseFloat(getComputedStyle(grid).rowGap) >= 1 : false;
        return !own && !framed;
      })
      .map(describe);

    // I tasselli di colore (quadratini) non stanno mai da soli e hanno il bordo.
    const swatches = [...document.querySelectorAll('.e-swatch')].filter(shown);
    const loneSwatches = swatches.filter((el) => {
      const owner = el.closest('[data-tone]');
      return !owner || !(owner.textContent ?? '').includes(roomNames[owner.dataset.tone] ?? '§') || parseFloat(getComputedStyle(el).borderTopWidth) < 1;
    }).length;

    return { count: all.length, unnamed, unknown, noKeyline, swatches: swatches.length, loneSwatches };
  }, names);
  record(scope, `quattro colori: ogni elemento colorato riporta il nome della camera (${tones.count} elementi)`, tones.count >= 16 && tones.unnamed.length === 0 && tones.unknown.length === 0, [...tones.unnamed, ...tones.unknown].slice(0, 4).join(', '));
  record(scope, 'quattro colori: la camera bianca è sempre delimitata da un filetto', tones.noKeyline.length === 0, tones.noKeyline.join(', '));
  record(scope, `quattro colori: i tasselli hanno bordo e nome accanto (${tones.swatches})`, tones.swatches >= 4 && tones.loneSwatches === 0, `${tones.loneSwatches} senza nome o bordo`);

  // ───── 2) Tabella di confronto ─────
  const table = await page.evaluate((roomList) => {
    const el = document.querySelector('table.e-cmp');
    if (!el) return null;
    const shown = (node) => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    };
    const rows = [...el.querySelectorAll('tbody tr')];
    const order = rows.map((row) => [...row.children].map((cell) => cell.className.split(' ')[0]).join(' '));
    return {
      rows: rows.length,
      summaries: rows.map((row) => row.dataset.roomSummary).join(','),
      rowHeaders: rows.every((row, index) => {
        const th = row.querySelector('th[scope="row"]');
        return th && (th.textContent ?? '').trim() === roomList[index]?.name;
      }),
      colHeaders: el.querySelectorAll('thead th[scope="col"]').length,
      headShown: shown(el.querySelector('thead')),
      sameOrder: new Set(order).size === 1,
      roles: el.getAttribute('role') === 'table' && rows.every((row) => row.getAttribute('role') === 'row' && [...row.children].every((cell) => cell.hasAttribute('role'))),
      // Senza intestazione di colonna ogni dato deve portare la propria etichetta visibile.
      labelled: rows.every((row) => [...row.querySelectorAll('td:not(.e-cmp__actions)')].every((cell) => {
        const label = cell.querySelector('.e-cmp__label');
        return label && shown(label) && (label.textContent ?? '').trim().length > 2;
      })),
      labelsHidden: [...el.querySelectorAll('.e-cmp__label')].every((label) => !shown(label)),
      facts: rows.every((row, index) => {
        const room = roomList[index];
        const text = (row.textContent ?? '').replace(/\s+/g, ' ');
        return room && text.includes(room.beds) && text.includes(String(room.guests)) && text.includes(`${room.size}`) && text.includes('m²');
      }),
      common: /bagno/i.test(el.querySelector('tfoot')?.textContent ?? '') && /spazio esterno/i.test(el.querySelector('tfoot')?.textContent ?? ''),
      fits: el.getBoundingClientRect().right <= window.innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1,
      buttons: rows.every((row) => {
        const link = row.querySelector('a[data-select-room]');
        return link && link.dataset.selectRoom === row.dataset.roomSummary && link.getBoundingClientRect().height >= 43.5;
      }),
    };
  }, rooms.map((room) => ({ name: room.name.it, beds: room.beds.it, guests: room.guests, size: room.sizeSqm })));
  record(scope, 'confronto: è una tabella con una riga per camera (intestazioni di riga e di colonna)', Boolean(table) && table.rows === 4 && table.rowHeaders && table.colHeaders === 6 && table.roles && table.summaries === rooms.map((room) => room.id).join(','), table ? `righe ${table.rows}, colonne ${table.colHeaders}` : 'tabella assente');
  if (table) {
    record(scope, 'confronto: stessi dati nello stesso ordine in ogni riga (ospiti, letti, vista, superficie)', table.sameOrder && table.facts);
    record(scope, 'confronto: ciò che vale per tutte le camere è detto una volta (bagno e spazio esterno)', table.common);
    record(scope, 'confronto: nessuno scorrimento laterale della tabella, pulsanti di richiesta alti almeno 44 px', table.fits && table.buttons);
    if (viewport === 'desktop') record(scope, 'confronto: su schermo largo le intestazioni di colonna sono visibili', table.headShown && table.labelsHidden);
    else record(scope, 'confronto: su smartphone ogni dato porta la propria etichetta', !table.headShown && table.labelled);
  }

  // Dalla riga del confronto la richiesta parte con la camera giusta
  const summaryRequest = page.locator('[data-room-summary="gialla"] a[data-select-room]').first();
  await summaryRequest.scrollIntoViewIfNeeded();
  await summaryRequest.click();
  await settle(page);
  const chosen = await page.evaluate(() => document.querySelector('request-builder select[name="room"]')?.value);
  record(scope, 'confronto: "Chiedi disponibilità" nella riga della Camera Gialla la seleziona nel modulo', chosen === 'gialla', String(chosen));

  // ───── 3) Fasce delle camere ─────
  const cards = await page.evaluate(() => {
    const list = [...document.querySelectorAll('[data-room-card]')];
    const order = list.map((card) => [...card.querySelectorAll('dl dt')].map((dt) => (dt.textContent ?? '').trim()).join(' | '));
    return {
      count: list.length,
      order: [...new Set(order)],
      walls: list.every((card) => (card.querySelector('.e-room__wall')?.textContent ?? '').trim().length > 4),
      photos: list.map((card) => card.querySelectorAll('a[data-lightbox-group] img').length),
      ownGroup: list.every((card) => [...card.querySelectorAll('a[data-lightbox-group]')].every((a) => a.dataset.lightboxGroup === `camera-${card.dataset.roomCard}` && (a.dataset.lightboxPhoto ?? '').startsWith(`${card.dataset.roomCard}/`))),
    };
  });
  record(scope, 'camere: quattro fasce con gli stessi dati nello stesso ordine', cards.count === 4 && cards.order.length === 1 && cards.order[0].split(' | ').length === 4, cards.order.join(' / '));
  record(scope, 'camere: il colore della fascia è detto anche a parole (colore della parete)', cards.walls);
  record(scope, 'camere: ogni fascia mostra solo fotografie della propria camera', cards.ownGroup && cards.photos.every((n) => n >= 4), cards.photos.join(', '));

  // ───── 4) Indice a tasselli ─────
  const chip = page.locator('.e-index a[href="#tripla-deluxe"]');
  await chip.scrollIntoViewIfNeeded();
  await chip.click();
  await page.waitForFunction(() => document.querySelector('.e-index a[href="#tripla-deluxe"]')?.getAttribute('aria-current') === 'location', null, { timeout: 6000 }).catch(() => {});
  await settle(page);
  const index = await page.evaluate(() => {
    const nav = document.querySelector('.e-index');
    const links = [...nav.querySelectorAll('a.e-chip')];
    const current = links.filter((link) => link.hasAttribute('aria-current'));
    const active = current[0];
    const other = links.find((link) => !link.hasAttribute('aria-current'));
    const band = document.getElementById('tripla-deluxe');
    const navRect = nav.getBoundingClientRect();
    const activeRect = active?.getBoundingClientRect();
    return {
      links: links.length,
      current: current.map((link) => link.getAttribute('href')).join(','),
      weight: active ? Number(getComputedStyle(active).fontWeight) : 0,
      otherWeight: other ? Number(getComputedStyle(other).fontWeight) : 0,
      bar: active ? getComputedStyle(active).boxShadow !== 'none' : false,
      sticky: getComputedStyle(nav).position === 'sticky' && Math.abs(navRect.top) <= 1,
      bandTop: Math.round(band.getBoundingClientRect().top - navRect.bottom),
      inView: Boolean(activeRect) && activeRect.left >= -1 && activeRect.right <= window.innerWidth + 1,
      named: links.every((link) => (link.textContent ?? '').trim().length > 2),
    };
  });
  record(scope, 'indice: resta in alto e un tocco sul nome porta alla camera, non coperta dall’indice', index.sticky && index.bandTop >= -2 && index.bandTop < 200, `fascia a ${index.bandTop}px dall’indice`);
  record(scope, 'indice: la camera corrente è marcata con aria-current (una sola voce)', index.current === '#tripla-deluxe', index.current);
  record(scope, 'indice: la voce corrente si distingue anche senza colore (grassetto e barra) ed è in vista', index.weight >= 700 && index.otherWeight < 700 && index.bar && index.inView && index.named, `peso ${index.weight} contro ${index.otherWeight}`);

  // Pulsanti di scorrimento della striscia: presenti solo se la striscia non entra nello schermo
  const strip = await page.evaluate(() => {
    const list = document.querySelector('[data-index-list]');
    const next = document.querySelector('[data-index-step="1"]');
    const prev = document.querySelector('[data-index-step="-1"]');
    list.scrollTo({ left: 0, behavior: 'instant' });
    return new Promise((done) =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => done({ overflow: list.scrollWidth - list.clientWidth > 4, next: !next.hidden, prev: !prev.hidden })),
      ),
    );
  });
  if (strip.overflow) {
    await page.locator('[data-index-step="1"]').click();
    await page.waitForFunction(() => document.querySelector('[data-index-list]').scrollLeft > 20, null, { timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(450);
    const moved = await page.evaluate(() => ({
      left: Math.round(document.querySelector('[data-index-list]').scrollLeft),
      prev: !document.querySelector('[data-index-step="-1"]').hidden,
    }));
    record(scope, 'indice: la striscia si scorre anche con i pulsanti (avanti, poi compare "indietro")', strip.next && !strip.prev && moved.left > 20 && moved.prev, `scorrimento ${moved.left}px`);
  } else {
    record(scope, 'indice: tutte le voci entrano nello schermo, nessun pulsante di scorrimento', !strip.next && !strip.prev);
  }

  // ───── 5) Distanze sempre indicative ─────
  const distances = await page.evaluate((note) => {
    const items = [...document.querySelectorAll('[data-distance]')];
    return {
      count: items.length,
      marked: items.every((item) => (item.textContent ?? '').includes('~') && /circa/.test(item.querySelector('.sr-only')?.textContent ?? '')),
      note: (document.querySelector('main')?.textContent ?? '').includes(note),
    };
  }, it.tivoli.distancesNote);
  record(scope, `distanze: tutte segnate come approssimative ("~", letto "circa") e con la nota (${distances.count})`, distances.count >= 7 && distances.marked && distances.note);

  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
}
