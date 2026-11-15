/**
 * DEMO H — voci espandibili (<details>) e link interni.
 *
 * Le voci si aprono e si chiudono da sole (sono <details> nativi: non serve
 * JavaScript). Questo file aggiunge una sola cosa: quando l'indirizzo punta a
 * una voce chiusa — o a qualcosa che sta dentro una voce chiusa — la apre.
 * Così "Come arrivare" (#come-arrivare) mostra subito il contenuto, anche
 * arrivando da un'altra pagina o da un link condiviso.
 * Senza JavaScript il link porta comunque alla voce, che si apre con un tocco.
 */

/** Apre le voci che contengono l'elemento con questo id (o che lo sono). */
function reveal(id: string, scroll: boolean): void {
  const target = id ? document.getElementById(id) : null;
  if (!target) return;

  let opened = false;
  for (let node: Element | null = target; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement && !node.open) {
      node.open = true;
      opened = true;
    }
  }

  // Se il bersaglio era nascosto dentro una voce chiusa, il browser non ha potuto
  // raggiungerlo: lo si porta in vista adesso (senza animazione se il movimento è ridotto).
  if (scroll && opened && !(target instanceof HTMLDetailsElement)) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ block: 'start', behavior: reduce ? 'instant' : 'auto' });
  }
}

const fromHash = (hash: string) => {
  try {
    return decodeURIComponent(hash.replace(/^#/, ''));
  } catch {
    return '';
  }
};

// All'apertura della pagina e quando cambia l'ancora (anche con Indietro/Avanti).
reveal(fromHash(window.location.hash), true);
window.addEventListener('hashchange', () => reveal(fromHash(window.location.hash), true));

// Tocco su un link interno: la voce si apre PRIMA che il browser ci arrivi.
// Serve anche quando l'ancora non cambia (stesso link toccato due volte).
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href*="#"]');
  if (!link || link.pathname !== window.location.pathname || link.search !== window.location.search) return;
  reveal(fromHash(link.hash), false);
});

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
