/**
 * BOZZA DI INFORMATIVA PRIVACY
 * ------------------------------------------------------------------
 * NON è un documento legale definitivo. Descrive i trattamenti che il sito,
 * così com'è costruito, comporta; i punti tra doppie parentesi graffe
 * {{...}} sono campi da completare e vengono evidenziati nella pagina.
 * Prima della pubblicazione il testo va completato e verificato in base ai
 * trattamenti effettivi (meglio con un consulente).
 */
import type { L } from '../i18n/index.ts';

export interface PrivacySection {
  heading: L;
  paragraphs: L<string[]>;
}

export const privacySections: PrivacySection[] = [
  {
    heading: { it: 'Titolare del trattamento', en: 'Data controller' },
    paragraphs: {
      it: [
        'Il titolare del trattamento è {{nome e cognome o denominazione del titolare}}, {{indirizzo}}, {{codice fiscale o partita IVA}}.',
        'Per qualsiasi richiesta sui dati personali puoi scrivere a {{email o altro recapito dedicato}}.',
      ],
      en: [
        'The data controller is {{full name or business name of the controller}}, {{address}}, {{tax code or VAT number}}.',
        'For any request about personal data you can write to {{email or other dedicated contact}}.',
      ],
    },
  },
  {
    heading: { it: 'Che cosa fa (e non fa) questo sito', en: 'What this site does (and does not do)' },
    paragraphs: {
      it: [
        'Questo sito è una vetrina informativa. Non contiene aree riservate, sistemi di prenotazione o di pagamento, né moduli che inviano dati al sito.',
        'Il sito non installa cookie di profilazione e non usa strumenti di analisi o di tracciamento. Non incorpora mappe, video o widget di terze parti.',
        'Il riquadro «Prepara la richiesta» compone un messaggio direttamente nel browser: ciò che inserisci resta sul tuo dispositivo e non viene trasmesso al sito.',
      ],
      en: [
        'This site is an informational showcase. It has no reserved areas, no booking or payment systems, and no forms that send data to the site.',
        'The site sets no profiling cookies and uses no analytics or tracking tools. It embeds no third-party maps, videos or widgets.',
        'The “Prepare your request” box composes a message directly in the browser: what you type stays on your device and is not transmitted to the site.',
      ],
    },
  },
  {
    heading: { it: 'Dati di navigazione e hosting', en: 'Browsing data and hosting' },
    paragraphs: {
      it: [
        'Il sito è ospitato da Cloudflare, Inc. tramite il servizio Cloudflare Pages. Come per ogni servizio web, l’infrastruttura tratta dati tecnici di navigazione (per esempio indirizzo IP, data e ora della richiesta, pagina richiesta, tipo di browser) per consegnare le pagine e garantire la sicurezza del servizio.',
        '{{verificare e indicare: ruolo del fornitore di hosting, accordo sul trattamento dei dati, eventuali trasferimenti fuori dallo Spazio economico europeo e relative garanzie, tempi di conservazione dei dati tecnici}}',
      ],
      en: [
        'The site is hosted by Cloudflare, Inc. through the Cloudflare Pages service. As with any web service, the infrastructure processes technical browsing data (for example IP address, date and time of the request, page requested, browser type) in order to deliver the pages and keep the service secure.',
        '{{check and state: role of the hosting provider, data processing agreement, any transfers outside the European Economic Area and the related safeguards, retention period of technical data}}',
      ],
    },
  },
  {
    heading: {
      it: 'Contatti per telefono, WhatsApp o email',
      en: 'Contact by phone, WhatsApp or email',
    },
    paragraphs: {
      it: [
        'Se ci contatti per telefono, WhatsApp o email trattiamo i dati che ci comunichi (per esempio nome, numero di telefono, date del soggiorno) per rispondere alla richiesta e, se lo desideri, organizzare il soggiorno.',
        'Base giuridica: esecuzione di misure precontrattuali adottate su tua richiesta (art. 6, par. 1, lett. b del Regolamento UE 2016/679). {{verificare la base giuridica e indicare per quanto tempo vengono conservati messaggi e recapiti}}',
        'WhatsApp è un servizio fornito da un soggetto terzo: quando lo usi valgono anche le sue condizioni e la sua informativa privacy.',
      ],
      en: [
        'If you contact us by phone, WhatsApp or email we process the data you give us (for example name, phone number, dates of stay) in order to answer your request and, if you wish, arrange your stay.',
        'Legal basis: steps taken at your request prior to entering into a contract (Art. 6(1)(b) of Regulation (EU) 2016/679). {{check the legal basis and state how long messages and contact details are kept}}',
        'WhatsApp is a service provided by a third party: when you use it, its own terms and privacy notice also apply.',
      ],
    },
  },
  {
    heading: { it: 'Collegamenti a siti esterni', en: 'Links to external sites' },
    paragraphs: {
      it: [
        'Il sito contiene collegamenti a servizi esterni (Booking.com, Expedia, Airbnb, Google Maps, WhatsApp). Sono semplici link: nessun dato viene trasmesso finché non scegli di aprirli. Una volta aperti, il trattamento dei dati è regolato dalle informative dei rispettivi titolari.',
      ],
      en: [
        'The site contains links to external services (Booking.com, Expedia, Airbnb, Google Maps, WhatsApp). They are plain links: no data is transmitted until you choose to open them. Once opened, data processing is governed by the privacy notices of the respective controllers.',
      ],
    },
  },
  {
    heading: { it: 'Calendario delle disponibilità', en: 'Availability calendar' },
    paragraphs: {
      it: [
        'Il calendario mostra soltanto date libere, occupate o non verificate: non contiene nomi né altri dati degli ospiti.',
        '{{se verrà attivato il collegamento con i calendari dei portali: precisare che una funzione sul server legge i calendari iCal e restituisce al browser solo le date occupate, senza alcun dato personale}}',
      ],
      en: [
        'The calendar only shows dates as available, booked or not verified: it contains no names or other guest data.',
        '{{if the connection with the portals’ calendars is activated: state that a server-side function reads the iCal calendars and returns only the booked dates to the browser, with no personal data}}',
      ],
    },
  },
  {
    heading: { it: 'Soggiorno e obblighi di legge', en: 'Your stay and legal obligations' },
    paragraphs: {
      it: [
        '{{descrivere i trattamenti legati al soggiorno che avvengono fuori dal sito: registrazione degli ospiti e comunicazione alle autorità di pubblica sicurezza, imposta di soggiorno, adempimenti fiscali e contabili, con basi giuridiche e tempi di conservazione}}',
      ],
      en: [
        '{{describe the processing related to the stay that takes place outside the site: guest registration and reporting to the public-security authorities, tourist tax, tax and accounting duties, with legal bases and retention periods}}',
      ],
    },
  },
  {
    heading: { it: 'Chi può ricevere i dati', en: 'Who may receive the data' },
    paragraphs: {
      it: [
        '{{indicare i soggetti che trattano dati per conto del titolare o a cui i dati sono comunicati: fornitore di hosting, consulente fiscale, autorità competenti, ecc.}}',
      ],
      en: [
        '{{list the parties that process data on behalf of the controller or to whom data is disclosed: hosting provider, accountant, competent authorities, etc.}}',
      ],
    },
  },
  {
    heading: { it: 'I tuoi diritti', en: 'Your rights' },
    paragraphs: {
      it: [
        'Puoi chiedere al titolare l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento e la portabilità, e puoi opporti al trattamento, nei casi previsti dagli articoli 15–22 del Regolamento UE 2016/679.',
        'Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
      ],
      en: [
        'You may ask the controller for access to your data, rectification, erasure, restriction of processing and portability, and you may object to processing, in the cases set out in Articles 15–22 of Regulation (EU) 2016/679.',
        'You also have the right to lodge a complaint with the Italian Data Protection Authority, the Garante per la protezione dei dati personali (www.garanteprivacy.it).',
      ],
    },
  },
  {
    heading: { it: 'Aggiornamenti', en: 'Updates' },
    paragraphs: {
      it: ['Ultimo aggiornamento di questa informativa: {{data}}.'],
      en: ['This notice was last updated on: {{date}}.'],
    },
  },
];
