/**
 * Demo D — servizi a fisarmonica (<details data-d-acc>).
 * Su smartphone resta aperto solo il primo gruppo; sugli schermi larghi i tre
 * gruppi stanno affiancati e non c'è motivo di tenerli chiusi: si aprono tutti.
 * Senza JavaScript restano semplicemente tre voci da aprire.
 */
function setup(): void {
  const groups = document.querySelectorAll<HTMLDetailsElement>('details[data-d-acc]');
  if (groups.length === 0) return;

  const wide = window.matchMedia('(min-width: 56rem)');
  const openAll = (): void => {
    if (!wide.matches) return;
    for (const group of groups) group.open = true;
  };

  wide.addEventListener('change', openAll);
  openAll();
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
