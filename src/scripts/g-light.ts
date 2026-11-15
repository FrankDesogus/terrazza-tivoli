/**
 * Demo G — la luce delle barre.
 * La barra del tempo (data-rail) e la barra dei contatti (data-dock) restano
 * sempre sullo schermo mentre sotto di loro scorrono capitoli di colore
 * diverso. Per restare leggibili prendono la "luce" (data-light) del capitolo
 * su cui si trovano in quel momento: i colori di ogni luce sono definiti in
 * src/styles/g.css e rispettano tutti il contrasto AA.
 *
 * Non è un'animazione: è un cambio di stato immediato, uno per capitolo, senza
 * dissolvenze né movimento (così non c'è mai un istante di testo poco
 * leggibile e non c'è nulla da disattivare con "movimento ridotto").
 * Senza JavaScript le barre restano con la luce chiara di partenza.
 */
function setup(): void {
  const zones = [...document.querySelectorAll<HTMLElement>('[data-light-zone]')];
  const rail = document.querySelector<HTMLElement>('[data-rail]');
  const dock = document.querySelector<HTMLElement>('[data-dock]');
  if (zones.length === 0 || (!rail && !dock)) return;

  /** Luce della zona che passa all'altezza `y` della finestra (null se nessuna). */
  const lightAt = (y: number): string | null => {
    for (const zone of zones) {
      const rect = zone.getBoundingClientRect();
      if (rect.top <= y && rect.bottom > y) return zone.dataset.light ?? null;
    }
    return null;
  };

  const apply = (bar: HTMLElement, light: string | null) => {
    if (light) {
      if (bar.dataset.light !== light) bar.dataset.light = light;
    } else if (bar.dataset.light !== undefined) {
      delete bar.dataset.light;
    }
  };

  let queued = false;
  const update = () => {
    queued = false;
    if (rail) {
      // Punto di riferimento: il centro della barra (in alto su smartphone, a lato su desktop).
      const rect = rail.getBoundingClientRect();
      apply(rail, lightAt(rect.top + rect.height / 2));
    }
    if (dock && dock.offsetHeight > 0) {
      // La barra dei contatti può essere ritirata fuori schermo: conta la sua posizione di riposo.
      apply(dock, lightAt(window.innerHeight - dock.offsetHeight / 2));
    }
  };
  // Al massimo un aggiornamento per fotogramma, e solo letture: nessun effetto legato allo scorrimento.
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
