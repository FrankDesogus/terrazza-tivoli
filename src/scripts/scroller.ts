/**
 * Pulsanti "avanti / indietro" per le strisce a scorrimento orizzontale.
 * Uso: <button data-scroll-by="1" data-scroll-target="id-della-striscia">.
 * La striscia si può comunque scorrere con dito, rotella e tastiera: i
 * pulsanti sono un aiuto in più e si disattivano a inizio e fine corsa.
 */
function setup(): void {
  const groups = new Map<HTMLElement, HTMLButtonElement[]>();
  for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-scroll-by]')) {
    const target = document.getElementById(button.dataset.scrollTarget ?? '');
    if (!target) continue;
    button.hidden = false;
    if (!groups.has(target)) groups.set(target, []);
    groups.get(target)!.push(button);
    button.addEventListener('click', () => {
      const direction = Number(button.dataset.scrollBy) < 0 ? -1 : 1;
      // Con "movimento ridotto" lo spostamento è immediato.
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollBy({ left: direction * target.clientWidth * 0.85, behavior: calm ? 'auto' : 'smooth' });
    });
  }

  for (const [target, buttons] of groups) {
    const update = () => {
      const max = target.scrollWidth - target.clientWidth - 2;
      for (const button of buttons) {
        const back = Number(button.dataset.scrollBy) < 0;
        button.disabled = back ? target.scrollLeft <= 2 : target.scrollLeft >= max;
      }
    };
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
