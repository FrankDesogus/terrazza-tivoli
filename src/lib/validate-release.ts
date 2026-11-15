/**
 * Controlli prima della pubblicazione.
 *
 * In modalità 'demo' l'elenco dei dati mancanti viene solo stampato durante
 * la build. In modalità 'live' la build si interrompe finché restano dati
 * obbligatori mancanti o non confermati: non è possibile andare online con
 * segnaposto dimostrativi per errore.
 */
import { availabilityConfig } from '../config/availability.ts';
import { release } from '../config/release.ts';
import { site } from '../config/site.ts';
import { privacySections } from '../data/privacy.ts';

export interface ReleaseCheck {
  /** Bloccano la pubblicazione. */
  blocking: string[];
  /** Da valutare, ma non bloccanti. */
  warnings: string[];
}

export function checkRelease(): ReleaseCheck {
  const blocking: string[] = [];
  const warnings: string[] = [];
  const { contacts, address, legal } = site;

  if (!contacts.phone && !contacts.whatsapp) {
    blocking.push('contatti: indicare almeno il telefono o il numero WhatsApp (src/config/site.ts → contacts)');
  }
  if (!contacts.phone) warnings.push('contatti: telefono non indicato, il pulsante "Chiama" non verrà mostrato');
  if (!contacts.whatsapp) warnings.push('contatti: WhatsApp non indicato, il pulsante WhatsApp non verrà mostrato');
  if (!contacts.email) warnings.push('contatti: email non indicata (facoltativa)');

  if (!address.confirmed) {
    blocking.push('indirizzo: verificarlo e impostare address.confirmed = true');
  }
  if (!legal.ownerName) blocking.push('dati legali: indicare il titolare (legal.ownerName)');
  if (!legal.taxId) warnings.push('dati legali: codice fiscale / partita IVA non indicato (legal.taxId)');
  if (!legal.cin || !legal.cinConfirmed) {
    blocking.push('dati legali: confermare il CIN e impostare legal.cinConfirmed = true');
  }
  if (legal.regionalCode && !legal.regionalCodeConfirmed) {
    warnings.push('dati legali: il codice regionale non è confermato e non verrà mostrato');
  }
  const privacyHasPlaceholders = privacySections.some((section) =>
    Object.values(section.paragraphs).some((paragraphs) => paragraphs.some((text) => text.includes('{{'))),
  );
  if (privacyHasPlaceholders) {
    blocking.push('privacy: l’informativa contiene ancora campi {{da completare}} (src/data/privacy.ts)');
  }
  if (!legal.privacyContact || !legal.privacyUpdated) {
    blocking.push('privacy: indicare recapito e data di revisione (legal.privacyContact, legal.privacyUpdated)');
  }
  if (!release.siteUrl) {
    blocking.push('dominio: impostare siteUrl in src/config/release.ts (oppure la variabile SITE_URL)');
  }
  if (availabilityConfig.source === 'demo') {
    warnings.push('calendario: nessun feed collegato, la sezione disponibilità non verrà pubblicata');
  }
  warnings.push('fotografie: il proprietario deve confermare il diritto di riutilizzo (docs/IMMAGINI-E-FONTI.md)');

  return { blocking, warnings };
}

let reported = false;

export function assertReleaseReady(): void {
  if (reported) return;
  reported = true;
  const { blocking, warnings } = checkRelease();

  if (release.mode === 'live') {
    if (blocking.length > 0) {
      throw new Error(
        [
          '',
          'Pubblicazione bloccata: mancano dati obbligatori.',
          ...blocking.map((item) => `  ✗ ${item}`),
          '',
          'Completa i dati oppure torna alla modalità demo (src/config/release.ts).',
          '',
        ].join('\n'),
      );
    }
    for (const item of warnings) console.warn(`[la-terrazza] attenzione → ${item}`);
    return;
  }

  console.info(
    [
      '',
      '[la-terrazza] Modalità demo. Dati ancora mancanti per andare online:',
      ...blocking.map((item) => `  • ${item}`),
      ...warnings.map((item) => `  ◦ ${item}`),
      '',
    ].join('\n'),
  );
}
