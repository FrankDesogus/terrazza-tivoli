/**
 * Demo C — "la pellicola": striscia di fotografie a scorrimento orizzontale.
 *
 * La striscia si scorre già da sola (dito, rotella, tastiera, barra di
 * scorrimento): qui si aggiungono i pulsanti avanti/indietro e il contatore
 * dei fotogrammi in vista ("03–04 / 13").
 *  - I pulsanti a fine corsa restano raggiungibili da tastiera ma inattivi
 *    (aria-disabled), così il focus non si perde.
 *  - Con "movimento ridotto" lo spostamento è immediato, non animato.
 *  - Senza JavaScript pulsanti e contatore restano nascosti.
 *
 * Uso: <div data-strip-nav="id-della-striscia" hidden> con dentro
 * [data-strip-prev], [data-strip-next] e, se serve, [data-strip-count];
 * nella striscia ogni fotogramma porta data-strip-frame.
 */
function setup(nav: HTMLElement): void {
  const strip = document.getElementById(nav.dataset.stripNav ?? '');
  const prev = nav.querySelector<HTMLButtonElement>('[data-strip-prev]');
  const next = nav.querySelector<HTMLButtonElement>('[data-strip-next]');
  const count = nav.querySelector<HTMLElement>('[data-strip-count]');
  if (!strip || !prev || !next) return;

  const frames = [...strip.querySelectorAll<HTMLElement>('[data-strip-frame]')];
  if (frames.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const two = (n: number) => String(n).padStart(2, '0');

  const update = () => {
    const max = strip.scrollWidth - strip.clientWidth - 2;
    prev.setAttribute('aria-disabled', String(strip.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(strip.scrollLeft >= max));
    if (!count) return;

    // Fotogrammi visibili almeno per metà: il primo e l'ultimo danno l'intervallo.
    const box = strip.getBoundingClientRect();
    let first = 0;
    let last = 0;
    frames.forEach((frame, index) => {
      const rect = frame.getBoundingClientRect();
      const shown = Math.min(rect.right, box.right) - Math.max(rect.left, box.left);
      if (shown < rect.width / 2) return;
      if (first === 0) first = index + 1;
      last = index + 1;
    });
    if (first === 0) return;
    const range = first === last ? two(first) : `${two(first)}–${two(last)}`;
    count.textContent = `${range} / ${two(frames.length)}`;
  };

  const move = (button: HTMLButtonElement, direction: 1 | -1) => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    strip.scrollBy({
      left: direction * strip.clientWidth * 0.8,
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  };
  prev.addEventListener('click', () => move(prev, -1));
  next.addEventListener('click', () => move(next, 1));

  // Il contatore segue lo scorrimento, al massimo una volta per fotogramma dello schermo.
  let queued = false;
  strip.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    },
    { passive: true },
  );
  window.addEventListener('resize', update);

  nav.hidden = false;
  update();
}

for (const nav of document.querySelectorAll<HTMLElement>('[data-strip-nav]')) setup(nav);

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
