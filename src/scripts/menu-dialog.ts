/**
 * Demo A — menu a tutto schermo.
 * Il link "Menu" diventa un pulsante che apre il <dialog>; il browser
 * gestisce Esc, blocco della pagina e ritorno del focus.
 */
function setup(): void {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-menu]');
  const opener = document.querySelector<HTMLElement>('[data-menu-open]');
  if (!dialog || !opener || typeof dialog.showModal !== 'function') return;

  opener.setAttribute('role', 'button');
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-expanded', 'false');
  opener.setAttribute('aria-controls', dialog.id);

  const open = (event: Event) => {
    event.preventDefault();
    if (dialog.open) return;
    dialog.showModal();
    opener.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('has-menu');
  };

  opener.addEventListener('click', open);
  opener.addEventListener('keydown', (event) => {
    // Un link con ruolo di pulsante deve rispondere anche alla barra spaziatrice.
    if (event.key === ' ') open(event);
  });

  dialog.addEventListener('close', () => {
    opener.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('has-menu');
  });

  dialog.querySelector('[data-menu-close]')?.addEventListener('click', () => dialog.close());

  // Scegliere una voce chiude il menu; poi il browser scorre alla sezione.
  dialog.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a[href]')) dialog.close();
  });
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
