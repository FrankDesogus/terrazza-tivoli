/**
 * Prepara, in fase di build, le versioni grandi delle foto per la galleria a
 * tutto schermo. Il risultato viene scritto nella pagina come dati JSON e
 * letto da src/scripts/lightbox.ts.
 */
import { getImage } from 'astro:assets';
import { getPhoto, type PhotoId } from '../data/photos.ts';
import type { Lang } from '../i18n/index.ts';

export interface LightboxItem {
  /** srcset AVIF e WebP, più un JPEG di riserva. */
  avif: string;
  webp: string;
  src: string;
  w: number;
  h: number;
  alt: string;
}

export interface LightboxData {
  photos: Record<string, LightboxItem>;
  /** Per ogni gruppo, l'elenco ordinato degli identificativi delle foto. */
  groups: Record<string, string[]>;
}

const WIDTHS = [900, 1600];
const cache = new Map<PhotoId, Promise<Omit<LightboxItem, 'alt'>>>();

function build(id: PhotoId): Promise<Omit<LightboxItem, 'alt'>> {
  const cached = cache.get(id);
  if (cached) return cached;

  const promise = (async () => {
    const { src } = getPhoto(id);
    const widths = WIDTHS.filter((w) => w <= src.width);
    if (widths.length === 0 || src.width < Math.max(...WIDTHS)) {
      if (!widths.includes(src.width)) widths.push(src.width);
    }
    const largest = Math.max(...widths);
    const [avif, webp, jpeg] = await Promise.all([
      getImage({ src, widths, format: 'avif' }),
      getImage({ src, widths, format: 'webp' }),
      getImage({ src, width: largest, format: 'jpeg' }),
    ]);
    return {
      avif: avif.srcSet.attribute,
      webp: webp.srcSet.attribute,
      src: jpeg.src,
      w: src.width,
      h: src.height,
    };
  })();

  cache.set(id, promise);
  return promise;
}

/** Indirizzo del JPEG grande: usato come destinazione dei link (funziona anche senza JavaScript). */
export async function largeImageUrl(id: PhotoId): Promise<string> {
  return (await build(id)).src;
}

export async function buildLightboxData(
  groups: Record<string, readonly PhotoId[]>,
  lang: Lang,
): Promise<LightboxData> {
  const photos: Record<string, LightboxItem> = {};
  for (const ids of Object.values(groups)) {
    for (const id of ids) {
      if (!photos[id]) photos[id] = { ...(await build(id)), alt: getPhoto(id).alt[lang] };
    }
  }
  return {
    photos,
    groups: Object.fromEntries(Object.entries(groups).map(([name, ids]) => [name, [...ids]])),
  };
}
