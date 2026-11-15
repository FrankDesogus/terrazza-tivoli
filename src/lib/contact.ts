/**
 * Collegamenti di contatto costruiti a partire da src/config/site.ts.
 * Se un recapito non è configurato il risultato è null: i componenti mostrano
 * lo stato "demo" e NON creano link verso numeri inventati.
 */
import { site } from '../config/site.ts';

const E164 = /^\+[1-9]\d{7,14}$/;

function normalisePhone(value: string, field: string): string {
  const compact = value.replace(/[\s().-]/g, '');
  if (!E164.test(compact)) {
    throw new Error(
      `src/config/site.ts → contacts.${field}: "${value}" non è un numero in formato internazionale (es. +390774000000).`,
    );
  }
  return compact;
}

export interface ContactLink {
  href: string;
  display: string;
}

export interface ContactLinks {
  phone: ContactLink | null;
  /** `number` è il numero senza "+", come richiesto da wa.me */
  whatsapp: (ContactLink & { number: string }) | null;
  email: ContactLink | null;
  /** true se manca sia il telefono sia WhatsApp: i pulsanti principali sono dimostrativi. */
  isDemo: boolean;
}

export function getContactLinks(): ContactLinks {
  const { phone, phoneDisplay, whatsapp, email } = site.contacts;

  const phoneLink = phone
    ? { href: `tel:${normalisePhone(phone, 'phone')}`, display: phoneDisplay ?? phone }
    : null;

  let whatsappLink: ContactLinks['whatsapp'] = null;
  if (whatsapp) {
    const number = normalisePhone(whatsapp, 'whatsapp').slice(1);
    whatsappLink = { href: `https://wa.me/${number}`, display: whatsapp, number };
  }

  let emailLink: ContactLink | null = null;
  if (email) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error(`src/config/site.ts → contacts.email: "${email}" non è un indirizzo valido.`);
    }
    emailLink = { href: `mailto:${email}`, display: email };
  }

  return {
    phone: phoneLink,
    whatsapp: whatsappLink,
    email: emailLink,
    isDemo: !phoneLink && !whatsappLink,
  };
}

export interface AddressInfo {
  confirmed: boolean;
  /** Righe da mostrare. Senza conferma: solo città e provincia. */
  lines: string[];
  /** Link esterno alle mappe: presente solo con indirizzo confermato. */
  mapsUrl: string | null;
}

export function getAddress(): AddressInfo {
  const a = site.address;
  if (!a.confirmed) {
    return { confirmed: false, lines: [`${a.city} (${a.province})`], mapsUrl: null };
  }
  const query = a.mapsQuery ?? `${site.name}, ${a.street}, ${a.postalCode} ${a.city} ${a.province}`;
  return {
    confirmed: true,
    lines: [a.street, `${a.postalCode} ${a.city} (${a.province})`],
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  };
}
