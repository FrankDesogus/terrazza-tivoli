/**
 * Demo F — voci della pagina su smartphone.
 * Senza JavaScript le voci restano visibili sotto la barra; con JavaScript
 * diventano un pannello che si apre dal pulsante "Menu" (aria-expanded).
 * Il pannello si richiude scegliendo una voce, con Esc (il focus torna al
 * pulsante), toccando fuori o uscendone con il tasto Tab.
 */
function setup(): void {
  const header = document.querySelector<HTMLElement>('[data-f-header]');
  const toggle = header?.querySelector<HTMLButtonElement>('[data-f-menu-toggle]');
  const panel = header?.querySelector<HTMLElement>('[data-f-menu-panel]');
  if (!header || !toggle || !panel) return;

  header.classList.add('is-enhanced');
  toggle.hidden = false;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Scelta una voce il pannello si richiude; poi il browser scorre alla sezione.
  panel.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a[href]')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (isOpen() && event.target instanceof Node && !header.contains(event.target)) setOpen(false);
  });

  header.addEventListener('focusout', (event) => {
    const next = event.relatedTarget;
    if (isOpen() && next instanceof Node && !header.contains(next)) setOpen(false);
  });

  // Sugli schermi larghi le voci sono in riga: il pannello torna allo stato iniziale.
  window.matchMedia('(min-width: 75rem)').addEventListener('change', () => setOpen(false));
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
