/**
 * Evidenzia, in una barra di navigazione, la sezione che si sta leggendo.
 * Uso: <nav data-spy> con link del tipo <a href="#sezione">. Il link della
 * sezione visibile riceve aria-current="location" (da stilizzare nel CSS).
 * Con data-spy="follow" la barra scorre in orizzontale per tenerlo in vista.
 */
function setup(): void {
  if (!('IntersectionObserver' in window)) return;

  for (const nav of document.querySelectorAll<HTMLElement>('[data-spy]')) {
    const targets = new Map<Element, HTMLAnchorElement>();
    for (const link of nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target && !targets.has(target)) targets.set(target, link);
    }
    if (targets.size === 0) continue;

    let current: HTMLAnchorElement | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const link = targets.get(entry.target);
          if (!link || link === current) continue;
          current?.removeAttribute('aria-current');
          link.setAttribute('aria-current', 'location');
          current = link;
          if (nav.dataset.spy === 'follow') {
            const scroller = link.closest<HTMLElement>('[data-spy-scroller]') ?? nav;
            const left = link.offsetLeft - (scroller.clientWidth - link.offsetWidth) / 2;
            scroller.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
          }
        }
      },
      // La sezione "attiva" è quella che attraversa la fascia centrale-alta dello schermo.
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const target of targets.keys()) observer.observe(target);
  }
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
