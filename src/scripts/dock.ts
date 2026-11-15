/**
 * Barra fissa dei contatti (elemento con data-dock).
 * La ritira quando sarebbe d'intralcio:
 *  - se un elemento marcato `data-dock-hide` è già sullo schermo (le azioni
 *    della copertina, la sezione contatti con il modulo di richiesta);
 *  - mentre si scrive in un campo (non copre il modulo né la tastiera).
 * Misura inoltre la propria altezza (--dock-height) per riservare lo spazio
 * giusto in fondo alla pagina, anche quando il testo è ingrandito.
 * Senza JavaScript la barra resta semplicemente visibile.
 */
function setup(): void {
  const dock = document.querySelector<HTMLElement>('[data-dock]');
  if (!dock) return;
  const root = document.documentElement;

  const visibleZones = new Set<Element>();
  let typing = false;

  const update = () => {
    // Non ritirare una barra che contiene il focus: chi usa Tab deve poter
    // completare l'azione, anche se lo scorrimento rende visibile il piè di pagina.
    const focused = dock.contains(document.activeElement) && document.activeElement?.matches(':focus-visible');
    dock.classList.toggle('is-away', !focused && (typing || visibleZones.size > 0));
  };

  const measure = () => {
    const height = dock.offsetHeight;
    if (height > 0) root.style.setProperty('--dock-height', `${height}px`);
    else root.style.removeProperty('--dock-height');
    return height;
  };

  let observer: IntersectionObserver | undefined;
  const observe = () => {
    observer?.disconnect();
    visibleZones.clear();
    if (!('IntersectionObserver' in window)) return;
    const height = measure();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleZones.add(entry.target);
          else visibleZones.delete(entry.target);
        }
        update();
      },
      // Una zona conta come "sullo schermo" quando spunta sopra il bordo della barra.
      { rootMargin: `0px 0px -${height}px 0px` },
    );
    for (const zone of document.querySelectorAll('[data-dock-hide]')) observer.observe(zone);
  };

  observe();
  if ('ResizeObserver' in window) {
    let last = dock.offsetHeight;
    new ResizeObserver(() => {
      const height = dock.offsetHeight;
      // Se la barra cambia altezza (o compare/scompare al cambio di larghezza) si rifanno i conti.
      if (Math.abs(height - last) > 1) {
        last = height;
        observe();
      }
    }).observe(dock);
  }

  const isField = (target: EventTarget | null) =>
    target instanceof HTMLElement && target.matches('input, select, textarea');
  document.addEventListener('focusin', (event) => {
    typing = isField(event.target);
    update();
  });
  document.addEventListener('focusout', () => {
    typing = false;
    update();
  });

  update();
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
