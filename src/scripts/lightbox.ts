/**
 * Galleria a tutto schermo.
 * - si apre dai link con data-lightbox-group / data-lightbox-photo
 * - frecce della tastiera, pulsanti e scorrimento con il dito per cambiare foto
 * - Esc o clic fuori dall'immagine per chiudere (gestiti da <dialog>)
 */
interface Item {
  avif: string;
  webp: string;
  src: string;
  w: number;
  h: number;
  alt: string;
}

interface Data {
  photos: Record<string, Item>;
  groups: Record<string, string[]>;
}

function setup(): void {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-lightbox]');
  const dataElement = document.getElementById('lightbox-data');
  if (!dialog || !dataElement || typeof dialog.showModal !== 'function') return;

  let data: Data;
  try {
    data = JSON.parse(dataElement.textContent ?? '') as Data;
  } catch {
    return;
  }

  const stage = dialog.querySelector<HTMLElement>('[data-lightbox-stage]');
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const counter = dialog.querySelector<HTMLElement>('[data-lightbox-counter]');
  const prev = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const next = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const close = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  if (!stage || !caption || !counter || !prev || !next || !close) return;

  const counterTemplate = dialog.dataset.counter ?? '{current} / {total}';
  let group: string[] = [];
  let index = 0;

  function displayedWidth(item: Item): number {
    // L'immagine è contenuta nell'area disponibile: si calcola la larghezza reale
    // così il browser sceglie il file più piccolo che basta.
    const maxWidth = window.innerWidth;
    const maxHeight = window.innerHeight * 0.8;
    return Math.max(320, Math.round(Math.min(maxWidth, (maxHeight * item.w) / item.h)));
  }

  function render(): void {
    const id = group[index];
    const item = id ? data.photos[id] : undefined;
    if (!item) return;

    const sizes = `${displayedWidth(item)}px`;
    const picture = document.createElement('picture');

    const avif = document.createElement('source');
    avif.type = 'image/avif';
    avif.srcset = item.avif;
    avif.sizes = sizes;

    const webp = document.createElement('source');
    webp.type = 'image/webp';
    webp.srcset = item.webp;
    webp.sizes = sizes;

    const img = document.createElement('img');
    img.alt = item.alt;
    img.width = item.w;
    img.height = item.h;
    img.decoding = 'async';
    img.src = item.src;

    picture.append(avif, webp, img);
    stage!.replaceChildren(picture);

    caption!.textContent = item.alt;
    counter!.textContent = counterTemplate
      .replace('{current}', String(index + 1))
      .replace('{total}', String(group.length));

    const single = group.length < 2;
    prev!.hidden = single;
    next!.hidden = single;
  }

  function step(delta: number): void {
    if (group.length < 2) return;
    index = (index + delta + group.length) % group.length;
    render();
  }

  function open(groupName: string, photoId: string | undefined): void {
    const ids = data.groups[groupName];
    if (!ids || ids.length === 0) return;
    group = ids;
    index = Math.max(0, photoId ? ids.indexOf(photoId) : 0);
    render();
    document.documentElement.classList.add('has-lightbox');
    dialog!.showModal();
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const trigger = event.target.closest<HTMLElement>('[data-lightbox-group]');
    if (!trigger) return;
    // Con Ctrl/Cmd/Maiusc o tasto centrale il link si comporta normalmente.
    if (event instanceof MouseEvent && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) {
      return;
    }
    const groupName = trigger.dataset.lightboxGroup;
    if (!groupName || !data.groups[groupName]) return;
    event.preventDefault();
    open(groupName, trigger.dataset.lightboxPhoto);
  });

  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  close.addEventListener('click', () => dialog.close());

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('has-lightbox');
    stage.replaceChildren();
  });

  // Clic sullo sfondo (fuori dalla foto e dai comandi): chiude.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target === stage) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    }
  });

  // Scorrimento orizzontale con il dito.
  let startX = 0;
  let startY = 0;
  let tracking = false;
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    tracking = true;
    startX = event.clientX;
    startY = event.clientY;
  });
  stage.addEventListener('pointerup', (event) => {
    if (!tracking) return;
    tracking = false;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => {
    tracking = false;
  });
}

setup();

// Rende il file un modulo: le funzioni non finiscono nello spazio globale.
export {};
