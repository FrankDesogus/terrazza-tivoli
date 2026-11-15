/**
 * REGISTRO DELLE FOTOGRAFIE
 * ------------------------------------------------------------------
 * Ogni foto usata nel sito è elencata qui con testo alternativo in due lingue,
 * categoria ed eventuale camera di appartenenza.
 *
 * - I file stanno in src/assets/photos/<cartella>/<nome>.jpg
 * - La provenienza di ogni file è in docs/asset-manifest.json
 * - `room` è valorizzato SOLO quando l'associazione è verificata negli annunci.
 *
 * Per aggiungere una foto: copiare il file nella cartella giusta, aggiungere
 * una voce qui sotto e una riga nel manifest (lo script `npm run check`
 * segnala le foto non registrate).
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/index.ts';
import type { RoomId } from '../config/rooms.ts';

const files = import.meta.glob<ImageMetadata>('../assets/photos/**/*.jpg', {
  eager: true,
  import: 'default',
});

export type PhotoCategory = 'rooms' | 'shared' | 'outdoors' | 'details';
/** Punto da tenere visibile quando l'immagine viene ritagliata. */
export type PhotoFocus = 'top' | 'upper' | 'center' | 'lower' | 'bottom';

interface PhotoEntry {
  alt: Record<Lang, string>;
  category: PhotoCategory;
  room?: RoomId;
  focus?: PhotoFocus;
}

const entries = {
  // ───────────── Esterni, giardino e vista ─────────────
  'esterni/vista-terrazzo-autunno': {
    alt: {
      it: 'Terrazzo con pavimento rosso mattone e ringhiera, davanti a un albero dalle foglie dorate sotto un cielo limpido',
      en: 'Terrace with brick-red paving and a railing, facing a tree with golden leaves under a clear sky',
    },
    category: 'outdoors',
    focus: 'lower',
  },
  'esterni/vista-panorama-ora-blu': {
    alt: {
      it: 'Panorama al crepuscolo: una balaustra in pietra in primo piano e le luci della pianura fino all’orizzonte',
      en: 'View at dusk: a stone balustrade in the foreground and the lights of the plain stretching to the horizon',
    },
    category: 'outdoors',
    focus: 'lower',
  },
  'esterni/vista-tramonto-pianura': {
    alt: {
      it: 'Tramonto arancione dietro gli alberi spogli, con la pianura sullo sfondo',
      en: 'Orange sunset behind bare trees, with the plain in the background',
    },
    category: 'outdoors',
    focus: 'lower',
  },
  'esterni/vista-alberi-autunno': {
    alt: {
      it: 'Chiome d’autunno accese dal sole al tramonto',
      en: 'Autumn treetops lit by the setting sun',
    },
    category: 'outdoors',
    focus: 'lower',
  },
  'esterni/giardino-edificio-sole': {
    alt: {
      it: 'Il giardino in una giornata di sole, con ulivi, vialetti in pietra e la facciata dell’edificio',
      en: 'The garden on a sunny day, with olive trees, stone paths and the façade of the building',
    },
    category: 'outdoors',
  },
  'esterni/giardino-sentiero-tramonto': {
    alt: {
      it: 'Sentiero in pietra nel giardino al tramonto, accanto a un cipresso',
      en: 'Stone path through the garden at sunset, next to a cypress tree',
    },
    category: 'outdoors',
  },
  'esterni/giardino-pergolato': {
    alt: {
      it: 'Angolo del giardino con pergolato in legno e vialetto lastricato',
      en: 'Corner of the garden with a wooden pergola and a paved path',
    },
    category: 'outdoors',
  },
  'esterni/giardino-sentiero-verde': {
    alt: {
      it: 'Vialetto in pietra che attraversa il verde del giardino',
      en: 'Stone path winding through the greenery of the garden',
    },
    category: 'outdoors',
  },

  // ───────────── Sala comune ─────────────
  'sala-comune/angolo-caffe': {
    alt: {
      it: 'Angolo caffè della sala comune con macchina per il caffè, bollitore e forno a microonde',
      en: 'Coffee corner in the shared lounge with coffee machine, kettle and microwave',
    },
    category: 'shared',
  },
  'sala-comune/angolo-caffe-tavolo': {
    alt: {
      it: 'Sala comune: la consolle con l’angolo caffè e un tavolino con orchidea',
      en: 'Shared lounge: the sideboard with the coffee corner and a small table with an orchid',
    },
    category: 'shared',
  },
  'sala-comune/tavolo-finestra': {
    alt: {
      it: 'Tavolo per due accanto alla finestra nella sala comune',
      en: 'Table for two by the window in the shared lounge',
    },
    category: 'shared',
  },
  'sala-comune/tavolo-orchidea': {
    alt: {
      it: 'Tavolino bianco con sedie rosse e un’orchidea rosa',
      en: 'White table with red chairs and a pink orchid',
    },
    category: 'shared',
  },
  'sala-comune/orchidea-angolo-caffe': {
    alt: {
      it: 'Orchidea in primo piano e, sullo sfondo, l’angolo caffè',
      en: 'An orchid in the foreground with the coffee corner behind it',
    },
    category: 'shared',
  },

  // ───────────── Camera Bianca ─────────────
  'bianca/letto-finestra': {
    alt: {
      it: 'Camera Bianca: il letto accanto alle finestre con tende grigio-azzurre',
      en: 'White Room: the bed next to the windows with grey-blue curtains',
    },
    category: 'rooms',
    room: 'bianca',
  },
  'bianca/letto-fronte': {
    alt: {
      it: 'Camera Bianca: letto con testiera in legno e comodini bianchi',
      en: 'White Room: bed with wooden headboard and white bedside tables',
    },
    category: 'rooms',
    room: 'bianca',
    focus: 'lower',
  },
  'bianca/portafinestra-giardino': {
    alt: {
      it: 'Camera Bianca: la portafinestra con le tende aperte sullo spazio esterno e sul muro in pietra del giardino',
      en: 'White Room: the French window with open curtains onto the outdoor space and the garden’s stone wall',
    },
    category: 'rooms',
    room: 'bianca',
  },
  'bianca/scrittoio-tv': {
    alt: {
      it: 'Camera Bianca: scrittoio azzurro con sedia bianca sotto la TV a parete',
      en: 'White Room: pale-blue desk with a white chair beneath the wall-mounted TV',
    },
    category: 'rooms',
    room: 'bianca',
  },
  'bianca/quadri': {
    alt: {
      it: 'Camera Bianca: cinque dipinti di paesaggi alla parete',
      en: 'White Room: five landscape paintings on the wall',
    },
    category: 'details',
    room: 'bianca',
  },
  'bianca/comodino': {
    alt: {
      it: 'Camera Bianca: comodino bianco con lampada accanto al letto',
      en: 'White Room: white bedside table with a lamp next to the bed',
    },
    category: 'details',
    room: 'bianca',
  },
  'bianca/bagno-lavabo-doccia': {
    alt: {
      it: 'Camera Bianca: bagno con lavabo e doccia',
      en: 'White Room: bathroom with washbasin and shower',
    },
    category: 'rooms',
    room: 'bianca',
  },
  'bianca/bagno': {
    alt: {
      it: 'Camera Bianca: bagno con doccia, finestra e sanitari',
      en: 'White Room: bathroom with shower, window and toilet',
    },
    category: 'rooms',
    room: 'bianca',
  },

  // ───────────── Camera Gialla ─────────────
  'gialla/letto-fronte': {
    alt: {
      it: 'Camera Gialla: il letto matrimoniale contro la parete gialla, con lampade blu sui comodini',
      en: 'Yellow Room: the double bed against the yellow wall, with blue lamps on the bedside tables',
    },
    category: 'rooms',
    room: 'gialla',
    focus: 'lower',
  },
  'gialla/letto-sera-orizzontale': {
    alt: {
      it: 'Camera Gialla di sera, con le lampade accese ai lati del letto',
      en: 'Yellow Room in the evening, with the lamps lit on either side of the bed',
    },
    category: 'rooms',
    room: 'gialla',
  },
  'gialla/letto-sera': {
    alt: {
      it: 'Camera Gialla: il letto con le lampade accese',
      en: 'Yellow Room: the bed with the bedside lamps on',
    },
    category: 'rooms',
    room: 'gialla',
    focus: 'lower',
  },
  'gialla/camera-luce': {
    alt: {
      it: 'Camera Gialla: la luce del sole sul letto e sul pavimento in graniglia',
      en: 'Yellow Room: sunlight on the bed and on the terrazzo floor',
    },
    category: 'rooms',
    room: 'gialla',
  },
  'gialla/scrittoio-poltroncina': {
    alt: {
      it: 'Camera Gialla: scrittoio bianco con poltroncina in velluto blu sotto la TV',
      en: 'Yellow Room: white desk with a blue velvet armchair beneath the TV',
    },
    category: 'rooms',
    room: 'gialla',
  },
  'gialla/camera-armadio-scrittoio': {
    alt: {
      it: 'Camera Gialla: armadio a muro con ante decorate, TV e scrittoio',
      en: 'Yellow Room: built-in wardrobe with patterned doors, TV and desk',
    },
    category: 'rooms',
    room: 'gialla',
  },
  'gialla/lampada-dettaglio': {
    alt: {
      it: 'Camera Gialla: lampada blu accesa sul comodino in legno',
      en: 'Yellow Room: blue lamp lit on the wooden bedside table',
    },
    category: 'details',
    room: 'gialla',
  },
  'gialla/lampada-parete-gialla': {
    alt: {
      it: 'Camera Gialla: comodino con lampada blu contro la parete gialla',
      en: 'Yellow Room: bedside table with a blue lamp against the yellow wall',
    },
    category: 'details',
    room: 'gialla',
  },
  'gialla/dettaglio-luce': {
    alt: {
      it: 'Camera Gialla: una lama di luce attraversa il letto',
      en: 'Yellow Room: a shaft of light falls across the bed',
    },
    category: 'details',
    room: 'gialla',
  },
  'gialla/armadio-orchidea': {
    alt: {
      it: 'Camera Gialla: orchidea rosa davanti alle ante decorate dell’armadio',
      en: 'Yellow Room: pink orchid in front of the patterned wardrobe doors',
    },
    category: 'details',
    room: 'gialla',
  },
  'gialla/portafinestra-giardino': {
    alt: {
      it: 'Camera Gialla: la portafinestra sullo spazio esterno lastricato e sul muro in pietra del giardino',
      en: 'Yellow Room: the French window onto the paved outdoor space and the garden’s stone wall',
    },
    category: 'rooms',
    room: 'gialla',
  },
  'gialla/bagno': {
    alt: {
      it: 'Camera Gialla: bagno con doccia in cristallo',
      en: 'Yellow Room: bathroom with glass shower',
    },
    category: 'rooms',
    room: 'gialla',
  },

  // ───────────── Tripla Deluxe ─────────────
  'tripla-deluxe/letto': {
    alt: {
      it: 'Tripla Deluxe: letto matrimoniale contro la parete color tortora, pavimento in graniglia',
      en: 'Deluxe Triple: double bed against the taupe wall, terrazzo floor',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
    focus: 'lower',
  },
  'tripla-deluxe/divano-finestra': {
    alt: {
      it: 'Tripla Deluxe: il divano letto e la portafinestra con le tende',
      en: 'Deluxe Triple: the sofa bed and the curtained French window',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
    focus: 'lower',
  },
  'tripla-deluxe/finestra-scrittoio': {
    alt: {
      it: 'Tripla Deluxe: portafinestra luminosa, scrittoio in legno e TV a parete',
      en: 'Deluxe Triple: bright French window, wooden desk and wall-mounted TV',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/scrittoio-tv': {
    alt: {
      it: 'Tripla Deluxe: scrittoio in legno scuro con sedia rivestita sotto la TV',
      en: 'Deluxe Triple: dark-wood desk with an upholstered chair beneath the TV',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/letto-dettaglio': {
    alt: {
      it: 'Tripla Deluxe: tavolino rotondo con lampada accanto al letto',
      en: 'Deluxe Triple: round side table with a lamp next to the bed',
    },
    category: 'details',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/lampada': {
    alt: {
      it: 'Tripla Deluxe: lampada con paralume plissettato',
      en: 'Deluxe Triple: lamp with a pleated shade',
    },
    category: 'details',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/bagno-doccia': {
    alt: {
      it: 'Tripla Deluxe: bagno con ampia doccia in cristallo',
      en: 'Deluxe Triple: bathroom with a large glass shower',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/bagno-lavabo': {
    alt: {
      it: 'Tripla Deluxe: mobile lavabo con specchio accanto alla doccia',
      en: 'Deluxe Triple: vanity unit with mirror next to the shower',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/bagno-sanitari': {
    alt: {
      it: 'Tripla Deluxe: WC e bidet nel bagno privato',
      en: 'Deluxe Triple: toilet and bidet in the private bathroom',
    },
    category: 'rooms',
    room: 'tripla-deluxe',
  },
  'tripla-deluxe/bagno-dettaglio': {
    alt: {
      it: 'Tripla Deluxe: dettaglio del lavabo',
      en: 'Deluxe Triple: close-up of the washbasin',
    },
    category: 'details',
    room: 'tripla-deluxe',
  },

  // ───────────── Quadrupla Deluxe ─────────────
  'quadrupla-deluxe/letto-parete-verde': {
    alt: {
      it: 'Quadrupla Deluxe: letto matrimoniale contro la parete verde, con le porte scorrevoli sullo sfondo',
      en: 'Deluxe Quadruple: double bed against the green wall, with the sliding doors in the background',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
    focus: 'lower',
  },
  'quadrupla-deluxe/letto-seconda-stanza': {
    alt: {
      it: 'Quadrupla Deluxe: oltre le porte scorrevoli aperte, la seconda stanza con due letti singoli',
      en: 'Deluxe Quadruple: beyond the open sliding doors, the second room with two single beds',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/letto-fronte': {
    alt: {
      it: 'Quadrupla Deluxe: letto matrimoniale con testiera in legno e parete verde',
      en: 'Deluxe Quadruple: double bed with wooden headboard and green wall',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
    focus: 'lower',
  },
  'quadrupla-deluxe/porte-scorrevoli-poltrona': {
    alt: {
      it: 'Quadrupla Deluxe: porte scorrevoli grigie, poltroncina e scrittoio',
      en: 'Deluxe Quadruple: grey sliding doors, armchair and desk',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/scrittoio': {
    alt: {
      it: 'Quadrupla Deluxe: scrittoio con poltroncina e TV a parete',
      en: 'Deluxe Quadruple: desk with armchair and wall-mounted TV',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/poltrona-tv': {
    alt: {
      it: 'Quadrupla Deluxe: poltroncina grigia sotto la TV',
      en: 'Deluxe Quadruple: grey armchair beneath the TV',
    },
    category: 'details',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/letto-dettaglio': {
    alt: {
      it: 'Quadrupla Deluxe: comodino bianco con lampada accanto al letto',
      en: 'Deluxe Quadruple: white bedside table with a lamp next to the bed',
    },
    category: 'details',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/quadri': {
    alt: {
      it: 'Quadrupla Deluxe: quattro acquerelli incorniciati alla parete',
      en: 'Deluxe Quadruple: four framed watercolours on the wall',
    },
    category: 'details',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/finestra-vista': {
    alt: {
      it: 'Quadrupla Deluxe: la portafinestra con le tende blu e gli alberi d’autunno fuori',
      en: 'Deluxe Quadruple: the French window with blue curtains and autumn trees outside',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/bagno': {
    alt: {
      it: 'Quadrupla Deluxe: bagno con doccia a filo pavimento e mobile lavabo',
      en: 'Deluxe Quadruple: bathroom with walk-in shower and vanity unit',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/bagno-lavabo': {
    alt: {
      it: 'Quadrupla Deluxe: lavabo con grande specchio e doccia',
      en: 'Deluxe Quadruple: washbasin with a large mirror and shower',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },
  'quadrupla-deluxe/bagno-sanitari': {
    alt: {
      it: 'Quadrupla Deluxe: WC e bidet nel bagno privato',
      en: 'Deluxe Quadruple: toilet and bidet in the private bathroom',
    },
    category: 'rooms',
    room: 'quadrupla-deluxe',
  },

  // ───────────── Dettagli non assegnati a una camera ─────────────
  'dettagli/dipinto-paesaggio': {
    alt: {
      it: 'Dipinto di un paesaggio collinare appeso alla parete',
      en: 'Painting of a hillside landscape hanging on the wall',
    },
    category: 'details',
  },
  'dettagli/dipinti-paesaggi': {
    alt: {
      it: 'Tre dipinti di paesaggi alla parete',
      en: 'Three landscape paintings on the wall',
    },
    category: 'details',
  },
} satisfies Record<string, PhotoEntry>;

export type PhotoId = keyof typeof entries;

export interface Photo extends PhotoEntry {
  id: PhotoId;
  src: ImageMetadata;
}

function resolve(id: PhotoId): Photo {
  const key = `../assets/photos/${id}.jpg`;
  const src = files[key];
  if (!src) {
    throw new Error(`Foto mancante: ${key}. Controlla src/assets/photos e src/data/photos.ts.`);
  }
  return { id, src, ...(entries[id] as PhotoEntry) };
}

export const photoIds = Object.keys(entries) as PhotoId[];

export function getPhoto(id: PhotoId): Photo {
  return resolve(id);
}

export function getPhotos(ids: readonly PhotoId[]): Photo[] {
  return ids.map(resolve);
}

/** File presenti in cartella ma non registrati qui (usato dai controlli). */
export const unregisteredFiles = Object.keys(files)
  .map((key) => key.replace('../assets/photos/', '').replace(/\.jpg$/, ''))
  .filter((id) => !(id in entries));
