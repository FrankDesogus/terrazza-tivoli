/**
 * Demo D — schede delle camere che salgono dal basso (<dialog data-sheet>).
 *
 * La scheda aperta corrisponde sempre all'indirizzo della pagina (#scheda-…):
 *  - "Dettagli" aggiunge una voce alla cronologia e apre la scheda;
 *  - il tasto Indietro del browser toglie quella voce, quindi la chiude;
 *  - un link condiviso con l'ancora apre la pagina già sulla scheda.
 * Esc, "Chiudi" e un tocco sullo sfondo la chiudono e rimettono a posto
 * l'indirizzo; il focus torna al pulsante da cui si era partiti.
 * Un link interno dentro la scheda (es. "Chiedi disponibilità") la chiude e
 * porta alla destinazione, senza lasciare la scheda nella cronologia.
 *
 * <dialog>.showModal() pensa al resto: la scheda sta sopra a tutto (barra in
 * basso compresa), il focus resta al suo interno, la pagina dietro è inerte.
 * Senza JavaScript vale la regola :target di d.css: la scheda compare nella pagina.
 */
interface SheetState {
  dSheet?: string;
}

function setup(): void {
  const sheets = [...document.querySelectorAll<HTMLDialogElement>('dialog[data-sheet]')];
  const first = sheets[0];
  if (!first || typeof first.showModal !== 'function') return;

  const root = document.documentElement;
  // Da qui in poi le schede sono finestre modali: la variante senza JavaScript (:target) si spegne.
  root.classList.add('d-js');

  /** Il "Dettagli" da cui si è aperta la scheda: lì torna il focus alla chiusura. */
  let opener: HTMLElement | null = null;
  /** Vero quando la scheda si chiude per andare a un'altra sezione: il focus non torna indietro. */
  let leaving = false;

  const hashId = (): string => {
    try {
      return decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return '';
    }
  };
  const byId = (id: string) => (id ? (sheets.find((sheet) => sheet.id === id) ?? null) : null);
  const current = () => sheets.find((sheet) => sheet.open) ?? null;

  const open = (sheet: HTMLDialogElement): void => {
    if (sheet.open) return;
    sheet.showModal();
    root.classList.add('has-sheet');
    // Ogni apertura riparte dall'inizio del contenuto.
    sheet.scrollTop = 0;
    const body = sheet.querySelector<HTMLElement>('[data-sheet-body]');
    if (body) body.scrollTop = 0;
  };

  /** Allinea ciò che si vede all'indirizzo: è così che "Indietro" chiude la scheda. */
  const sync = (): void => {
    const wanted = byId(hashId());
    const shown = current();
    if (wanted === shown) return;
    if (shown) {
      // Una foto ingrandita sopra la scheda si chiude insieme a lei.
      document.querySelector<HTMLDialogElement>('dialog[data-lightbox][open]')?.close();
      shown.close();
    }
    if (wanted) open(wanted);
  };

  for (const sheet of sheets) {
    // "close" arriva comunque sia stata chiusa: Esc, "Chiudi", sfondo, Indietro.
    sheet.addEventListener('close', () => {
      if (current()) return; // un'altra scheda ha preso il suo posto
      root.classList.remove('has-sheet');

      // Chiusa dall'interfaccia: l'indirizzo indica ancora la scheda, va rimesso a posto.
      if (hashId() === sheet.id) {
        const state = window.history.state as SheetState | null;
        if (state && state.dSheet === sheet.id) {
          window.history.back(); // la voce l'avevamo aggiunta noi
        } else {
          // pagina aperta direttamente sulla scheda (link condiviso): non c'è una voce da togliere
          window.history.replaceState(state, '', window.location.pathname + window.location.search);
        }
      }

      if (!leaving && opener?.isConnected) opener.focus({ preventScroll: true });
      opener = null;
      leaving = false;
    });

    // Tocco sullo sfondo scuro, cioè fuori dal riquadro della scheda: chiude.
    sheet.addEventListener('click', (event) => {
      if (event.target !== sheet) return;
      const box = sheet.getBoundingClientRect();
      const inside =
        event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) sheet.close();
    });
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    // Con Ctrl/Cmd/Maiusc o tasto centrale il link si comporta normalmente.
    if (event instanceof MouseEvent && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const inside = link.closest<HTMLDialogElement>('dialog[data-sheet]');

    // "Chiudi"
    if (inside && link.hasAttribute('data-sheet-close')) {
      if (inside.open) {
        event.preventDefault();
        inside.close();
      }
      return;
    }

    // "Dettagli" (o qualsiasi link a una scheda)
    const sheet = byId(decodeURIComponent(link.hash.slice(1)));
    if (sheet) {
      event.preventDefault();
      opener = link;
      if (hashId() !== sheet.id) {
        const state: SheetState = { dSheet: sheet.id };
        window.history.pushState(state, '', `#${sheet.id}`);
      }
      open(sheet);
      return;
    }

    // Link interno dentro la scheda aperta: si chiude e la sua voce nella
    // cronologia viene sostituita dalla destinazione (Indietro riporta alle camere).
    if (inside?.open) {
      event.preventDefault();
      leaving = true;
      inside.close();
      window.location.replace(link.hash);
    }
  });

  // I link che aprono o chiudono una scheda si comportano da pulsanti:
  // lo dichiarano e rispondono anche alla barra spaziatrice.
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-sheet-open], a[data-sheet-close]')) {
    link.setAttribute('role', 'button');
    if (link.hasAttribute('data-sheet-open')) link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('keydown', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      link.click();
    });
  }

  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
  sync();
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
