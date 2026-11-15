/**
 * Demo E — pulsanti "indietro / avanti" dell'indice a tasselli.
 * La striscia si può sempre scorrere con dito, rotella e tastiera (le voci
 * sono link): i pulsanti sono un aiuto in più e compaiono solo quando serve,
 * cioè se la striscia è più larga dello schermo e da quel lato c'è altro.
 * Con "movimento ridotto" lo spostamento è immediato, senza animazione.
 * Senza JavaScript i pulsanti restano nascosti (attributo hidden nell'HTML).
 */
function setup(): void {
  const nav = document.querySelector<HTMLElement>('[data-index]');
  const list = nav?.querySelector<HTMLElement>('[data-index-list]');
  if (!nav || !list) return;

  const buttons = [...nav.querySelectorAll<HTMLButtonElement>('button[data-index-step]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isBack = (button: HTMLButtonElement) => Number(button.dataset.indexStep) < 0;

  const update = () => {
    const max = list.scrollWidth - list.clientWidth;
    for (const button of buttons) {
      const useful = max > 4 && (isBack(button) ? list.scrollLeft > 2 : list.scrollLeft < max - 2);
      if (!useful && document.activeElement === button) {
        // A fine corsa il pulsante sparisce: il focus passa all'altro, non va perso.
        buttons.find((other) => other !== button)?.focus({ preventScroll: true });
      }
      button.hidden = !useful;
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const direction = isBack(button) ? -1 : 1;
      list.scrollBy({
        left: direction * list.clientWidth * 0.7,
        behavior: reduced.matches ? 'instant' : 'smooth',
      });
    });
  }

  list.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(list);
  update();
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
