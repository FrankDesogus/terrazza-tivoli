/**
 * Demo B — galleria con filtri per categoria e pulsante "Mostra tutte".
 * Senza JavaScript tutte le foto sono semplicemente visibili.
 * Il gruppo della galleria a tutto schermo segue il filtro attivo, così
 * sfogliando si vedono solo le foto della categoria scelta.
 */
function setupGallery(gallery: HTMLElement): void {
  const filters = gallery.querySelector<HTMLElement>('[data-gallery-filters]');
  const more = gallery.querySelector<HTMLElement>('[data-gallery-more]');
  const toggle = gallery.querySelector<HTMLButtonElement>('[data-gallery-toggle]');
  const status = gallery.querySelector<HTMLElement>('[data-gallery-status]');
  const items = [...gallery.querySelectorAll<HTMLElement>('li[data-category]')];
  if (!filters || !more || !toggle || items.length === 0) return;

  const chips = [...filters.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  let filter = 'all';
  let expanded = false;

  function apply(announce: boolean): void {
    let shown = 0;
    for (const item of items) {
      const matches = filter === 'all' || item.dataset.category === filter;
      const collapsed = filter === 'all' && !expanded && item.dataset.extra !== undefined;
      const visible = matches && !collapsed;
      item.hidden = !visible;
      if (visible) shown++;
      const link = item.querySelector<HTMLElement>('[data-lightbox-group]');
      if (link) link.dataset.lightboxGroup = filter;
    }

    for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));

    // Con un filtro attivo si vedono tutte le foto della categoria: il pulsante non serve.
    more!.hidden = filter !== 'all';
    toggle!.setAttribute('aria-expanded', String(expanded));
    toggle!.textContent = (expanded ? toggle!.dataset.lessLabel : toggle!.dataset.moreLabel) ?? '';

    if (announce && status) {
      status.textContent = (status.dataset.template ?? '{n}').replace('{n}', String(shown));
    }
  }

  filters.addEventListener('click', (event) => {
    const chip = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-filter]') : null;
    if (!chip?.dataset.filter) return;
    filter = chip.dataset.filter;
    apply(true);
  });

  toggle.addEventListener('click', () => {
    expanded = !expanded;
    apply(true);
    if (!expanded) gallery.scrollIntoView({ block: 'start' });
  });

  filters.hidden = false;
  apply(false);
  gallery.classList.add('is-ready');
}

for (const gallery of document.querySelectorAll<HTMLElement>('[data-gallery]')) setupGallery(gallery);
