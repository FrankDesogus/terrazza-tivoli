/**
 * Demo D — segna la sezione che si sta leggendo nelle barre di navigazione
 * (elementi con data-d-spy: le scorciatoie in basso e le voci in alto).
 * Il link della sezione sullo schermo riceve aria-current="location"; quando
 * si legge una sezione che nella barra non ha una voce, nessuna resta accesa
 * (per questo non si usa section-spy.ts, che lascerebbe accesa l'ultima).
 */
function setup(): void {
  if (!('IntersectionObserver' in window)) return;
  const main = document.querySelector('main');
  const navs = document.querySelectorAll<HTMLElement>('[data-d-spy]');
  if (!main || navs.length === 0) return;

  /** La sezione di primo livello che contiene l'elemento indicato dal link. */
  const topSection = (element: Element | null): Element | null => {
    let node = element;
    while (node && node.parentElement !== main) node = node.parentElement;
    return node;
  };

  // sezione → link che la rappresentano (al più uno per barra)
  const links = new Map<Element, HTMLAnchorElement[]>();
  for (const nav of navs) {
    const seen = new Set<Element>();
    for (const link of nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      const section = topSection(document.getElementById(decodeURIComponent(link.hash.slice(1))));
      if (!section || seen.has(section)) continue;
      seen.add(section);
      links.set(section, [...(links.get(section) ?? []), link]);
    }
  }
  if (links.size === 0) return;

  const sections = [...main.children].filter((element) => element.matches('section'));
  const inBand = new Set<Element>();
  let current: Element | null = null;

  const update = (): void => {
    // Fra le sezioni che attraversano la fascia di lettura vale l'ultima nell'ordine della pagina.
    const next = sections.filter((section) => inBand.has(section)).pop() ?? null;
    if (next === current) return;
    if (current) for (const link of links.get(current) ?? []) link.removeAttribute('aria-current');
    if (next) for (const link of links.get(next) ?? []) link.setAttribute('aria-current', 'location');
    current = next;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inBand.add(entry.target);
        else inBand.delete(entry.target);
      }
      update();
    },
    // La fascia di lettura è nella parte centrale-alta dello schermo.
    { rootMargin: '-30% 0px -60% 0px' },
  );
  for (const section of sections) observer.observe(section);
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
