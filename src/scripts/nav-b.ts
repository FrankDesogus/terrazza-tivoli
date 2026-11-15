/**
 * Demo B — pannello di navigazione su smartphone.
 * Senza JavaScript il pannello è sempre visibile; con JavaScript diventa
 * un pannello a scomparsa comandato dal pulsante (aria-expanded).
 */
function setup(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-nav-panel]');
  if (!header || !toggle || !panel) return;

  const label = toggle.querySelector<HTMLElement>('[data-open-label]');
  header.classList.add('is-enhanced');
  toggle.hidden = false;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
    if (label) label.textContent = (open ? label.dataset.closeLabel : label.dataset.openLabel) ?? '';
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  // Scelta una voce il pannello si richiude.
  panel.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a[href]')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Passando alla vista larga il pannello torna allo stato iniziale.
  window.matchMedia('(min-width: 60rem)').addEventListener('change', () => setOpen(false));
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
