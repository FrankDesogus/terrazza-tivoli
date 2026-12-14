/**
 * ENGLISH TEXTS
 * Same keys as it.ts (the type below enforces it).
 */
import type { it } from './it.ts';

export const en: typeof it = {
  meta: {
    title: 'La Terrazza · Rooms in Tivoli near Rome, by Villa d’Este',
    description:
      'Four rooms with private bathroom and outdoor space in Tivoli, near Rome, close to the old town and Villa d’Este. Wi-Fi, air conditioning, Smart TV and a shared lounge.',
    roomDescription: (room: string, kind: string) =>
      `${room} at La Terrazza, Tivoli: ${kind.toLowerCase()}, with private bathroom and outdoor space.`,
    privacyTitle: 'Privacy notice (draft) · La Terrazza',
    notFoundTitle: 'Page not found · La Terrazza',
  },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Useful links',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    switchTo: (name: string) => `Switch to the ${name} version`,
    newTab: 'opens in a new tab',
    home: 'home page',
  },

  demo: {
    ribbon: 'Private demo',
    ribbonDetail: 'contact details and availability are for demonstration only',
    compare: 'Compare the proposals',
    badge: 'Demo',
    toConfirm: 'to be confirmed',
    toComplete: 'to be completed',
  },

  nav: {
    house: 'The house',
    rooms: 'Rooms',
    services: 'Amenities',
    gallery: 'Gallery',
    tivoli: 'Tivoli',
    directions: 'Getting here',
    location: 'Location',
    availability: 'Availability',
    contact: 'Contact',
  },

  anchors: {
    top: 'top',
    house: 'the-house',
    rooms: 'rooms',
    services: 'amenities',
    gallery: 'gallery',
    tivoli: 'tivoli',
    directions: 'getting-here',
    availability: 'availability',
    contact: 'contact',
  },

  paths: {
    rooms: 'rooms',
    privacy: 'privacy',
  },

  rooms: {
    guests: 'Guests',
    guestsUpTo: (n: number) => (n === 1 ? '1 guest' : `up to ${n} guests`),
    size: 'Size',
    sqm: (n: number) => `${n} m²`,
    beds: 'Beds',
    view: 'View',
    viewGardenFull: 'Garden view',
    viewPanoramaFull: 'Panoramic view',
    viewGarden: 'Garden',
    viewPanorama: 'Panoramic',
    bathroom: 'Bathroom',
    bathroomValue: 'Private, with shower',
    outdoor: 'Outdoor space',
    outdoorValue: 'Private',
    seePhotos: 'See the photos',
    seePhotosOf: (room: string) => `See the photos: ${room}`,
    seeAvailability: 'Check availability',
    seeAvailabilityOf: (room: string) => `Check availability: ${room}`,
    details: 'Room details',
    detailsOf: (room: string) => `Room details: ${room}`,
    photoCount: (n: number) => `${n} photos`,
    all: 'All rooms',
    others: 'The other rooms',
    listingOn: (portal: string) => `View the listing on ${portal}`,
    sourceNote: 'Sizes and capacities are those stated in the property’s listings.',
    request: 'Ask about availability',
    requestOf: (room: string) => `Ask about availability: ${room}`,
    compare: 'Rooms compared',
    inAll: 'In every room',
    inAllText: 'Private bathroom with shower and private outdoor space.',
    bathOutdoor: 'Bathroom and outdoor space',
    bathOutdoorValue: 'Private',
    goTo: (room: string) => `Go to: ${room}`,
  },

  dock: {
    label: 'Quick contact',
    request: 'Ask about availability',
  },

  services: {
    inRoom: 'In every room',
    shared: 'In the shared areas',
    goodToKnow: 'Good to know',
  },

  gallery: {
    hint: 'Tap a photo to enlarge it.',
    open: (alt: string) => `Enlarge: ${alt}`,
    filterAll: 'All',
    filterRooms: 'Rooms',
    filterShared: 'Shared areas',
    filterOutdoors: 'Outdoors',
    filterDetails: 'Details',
    filterLabel: 'Filter the photographs',
    showAll: (n: number) => `Show all ${n} photos`,
    showLess: 'Show fewer photos',
    count: (n: number) => `${n} photographs`,
    shownStatus: '{n} photographs shown',
    lightbox: {
      label: 'Photo gallery',
      close: 'Close the gallery',
      prev: 'Previous photo',
      next: 'Next photo',
      counter: '{current} of {total}',
    },
  },

  tivoli: {
    distancesNote: 'Approximate distances, as stated by the property in its listings.',
    about: 'about',
  },

  directions: {
    car: 'By car',
    train: 'By train',
    bus: 'By bus',
    plane: 'By plane',
    carText:
      'From Rome take the A24 motorway towards L’Aquila and exit at Tivoli. There is paid public parking nearby.',
    trainText:
      'Regional trains run from Roma Tiburtina to Tivoli station, about 1 km from the property.',
    busText:
      'Cotral buses connect Tivoli with Rome (Ponte Mammolo terminus, metro line B). The stop is about 100 metres away.',
    planeText: 'The nearest airport is Rome Ciampino, about 35 km away.',
    addressLabel: 'Address',
    addressPending: 'Full address awaiting confirmation',
    addressPendingNote:
      'In this demo the street and number are not shown and the map link is not active: they will appear once the address has been confirmed.',
    openMaps: 'Open in Maps',
    mapsNote: 'Opens Google Maps in a new tab: no map is embedded in this site.',
  },

  availability: {
    demoNotice: 'Demonstration availability — contact us to confirm',
    demoDetail:
      'The dates below are sample data created for this demo: they do not come from Airbnb, Booking or any other portal.',
    liveNotice: 'Availability is indicative — contact us to confirm',
    liveDetail: 'The calendar is refreshed periodically and may not reflect the latest bookings.',
    roomPicker: 'Choose a room',
    prev: 'Previous month',
    next: 'Next month',
    legend: 'Key',
    free: 'Available',
    busy: 'Booked',
    unknown: 'Not verified',
    past: 'Past date',
    today: 'today',
    updatedLabel: 'Last successful update',
    updatedDemo: 'not applicable: the data is for demonstration',
    updatedNever: 'none',
    loading: 'Loading the calendar…',
    noScript: 'The calendar needs JavaScript. To check availability, please contact us directly.',
    stateUnconfigured:
      'The calendar for this room is not connected yet: all dates are shown as not verified.',
    stateError:
      'We cannot read this room’s calendar right now: the dates are not verified. Please contact us to confirm.',
    stateStale:
      'This room’s data has not been refreshed recently: free dates should be treated as not verified.',
    monthSummary: '{month}: {free} days available, {busy} booked, {unknown} not verified.',
    calendarOf: (room: string) => `Availability calendar: ${room}`,
    askRoom: 'Ask about availability',
    askRoomOf: (room: string) => `Ask about availability: ${room}`,
    consultOnly: 'The calendar is for reference only: you enter your dates in the request.',
    nightsNote: 'Each cell refers to the night starting on that day.',
  },

  contact: {
    call: 'Call',
    whatsapp: 'Message on WhatsApp',
    whatsappShort: 'WhatsApp',
    email: 'Send an email',
    callNumber: (n: string) => `Call ${n}`,
    demoState: 'not active in this demo',
    demoNote:
      'Phone and WhatsApp are awaiting confirmation: in this demo the buttons are not linked to any number.',
    noBooking:
      'This site takes no payments and confirms no bookings automatically: availability is always confirmed by us.',
    languages: 'We speak Italian, English and Spanish.',
    portalsTitle: 'Prefer a booking site?',
    portalsText: 'You can also find La Terrazza on:',
    portalProperty: 'whole property',
    reviewsNote: 'Guest reviews are available on the listings.',
  },

  request: {
    title: 'Prepare your request',
    intro: 'Tell us room, dates and guests: we compose the message, you send it.',
    room: 'Room',
    anyRoom: 'No preference',
    arrival: 'Arrival',
    departure: 'Departure',
    guests: 'Guests',
    datesOptional: 'Dates are optional: leave them empty for a general enquiry.',
    preview: 'Your message',
    previewBlocked: 'Complete or correct the details above: the message will appear here.',
    send: 'Send on WhatsApp',
    copy: 'Copy the message',
    copied: 'Message copied',
    copyFailed: 'Copy failed: please select the text and copy it manually.',
    blocked: 'Please complete or correct the request details first.',
    free: 'Prefer not to fill anything in? You can also call or message us on WhatsApp freely.',
    noScript: 'Composing the message needs JavaScript. You can still call or message us directly.',
    privacy:
      'The message is composed on your device: this site does not receive or store what you write.',
    hintArrival: 'Please add the arrival date too, or leave both dates empty.',
    hintDeparture: 'Please add the departure date too, or leave both dates empty.',
    errorOrder: 'Departure must be after arrival.',
    errorPast: 'The arrival date is already in the past.',
    errorDate: 'Please check the dates: one is not valid.',
    errorGuests: 'Please enter the number of guests as a figure, 1 or more.',
    noteCapacity: 'The {room} sleeps up to {max}.',
    noteSuitable: 'For {n} guests these are suitable: {rooms}.',
    noteSeveral: 'For {n} guests more than one room is needed: each sleeps {max} at most.',
    listJoin: ', ',
    msgIntro: 'Hello, I would like to ask about availability',
    msgRoom: 'for the {room}',
    msgAnyRoom: 'for a room',
    msgDates: 'from {from} to {to} ({nights})',
    msgNight: '1 night',
    msgNights: '{n} nights',
    msgGuest: 'for 1 guest',
    msgGuests: 'for {n} guests',
    msgEnd: 'Thank you!',
  },

  footer: {
    owner: 'Owner',
    taxId: 'Tax code / VAT no.',
    cin: 'CIN',
    regionalCode: 'Regional code',
    privacy: 'Privacy notice',
    listings: 'Listings',
    noTracking: 'This site uses no profiling cookies and no tracking tools.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },

  privacy: {
    title: 'Privacy notice',
    draftBadge: 'Draft',
    draftNotice:
      'This text is a working draft: it is not a final legal document. It must be completed where indicated and checked against the processing actually carried out before publication.',
    back: 'Back to the site',
    placeholderLabel: 'To be completed',
  },

  notFound: {
    title: 'Page not found',
    text: 'This address does not exist or has been moved.',
    back: 'Back to the home page',
  },

  // ───────────────────────── DEMO A ─────────────────────────
  a: {
    hero: {
      overline: 'La Terrazza · Tivoli, near Rome',
      title: 'Your stay in Tivoli,',
      titleAccent: 'between garden and view.',
      lead: 'Four rooms with private bathroom and outdoor space, close to the old town.',
      ctaPrimary: 'Ask about availability',
      ctaSecondary: 'See the rooms',
      caption: 'Autumn, from the terrace.',
    },
    house: {
      overline: 'The house',
      title: 'A bright house, a short walk from the old town.',
      p1: 'La Terrazza is a modern property with four spacious, bright rooms: two look towards Rome, two face the inner garden. Each has a private bathroom and an outdoor space of its own.',
      p2: 'We are in a quiet residential area, about 300 metres from the old town and Villa d’Este. Leave your bags in the room and head out on foot.',
      facts: ['Four rooms', 'Private bathroom', 'Private outdoor space', 'Free Wi-Fi'],
      gardenTitle: 'The garden and the shared lounge',
      gardenText:
        'Outside there is a large garden, with stone paths and corners where time slows down. Inside, a shared lounge with a fridge, coffee machine, kettle and microwave: for a coffee first thing or a cup of tea in the evening.',
      captionGarden: 'The garden on a sunny day.',
      captionLounge: 'The coffee corner in the shared lounge.',
      captionView: 'The blue hour, towards the plain.',
    },
    rooms: {
      overline: 'The rooms',
      title: 'Four rooms, four characters.',
      intro:
        'All have a private bathroom with shower and a private outdoor space. What changes is the colour, the view, the beds and the size.',
      number: (n: number) => `No. ${n}`,
    },
    services: {
      overline: 'Amenities',
      title: 'What you will find, no surprises.',
    },
    gallery: {
      overline: 'Gallery',
      title: 'Light, colour, details.',
    },
    tivoli: {
      overline: 'Tivoli',
      title: 'Villas, water and stone, a few steps away.',
      text: 'Tivoli is best explored on foot. From here the old town and Villa d’Este are minutes away; a little further on is the park of Villa Gregoriana. Villa Adriana lies on the plain, a few kilometres off.',
    },
    directions: {
      overline: 'Getting here',
      title: 'Some thirty kilometres from Rome.',
    },
    availability: {
      overline: 'Availability',
      title: 'Check the dates, then get in touch.',
      text: 'The calendar shows the situation room by room. Confirmation always comes from us, by phone or on WhatsApp.',
    },
    contact: {
      overline: 'Contact',
      title: 'Write or call: we answer in person.',
      text: 'Tell us your dates, we confirm availability and arrange everything directly with you.',
    },
  },

  // ───────────────────────── DEMO B ─────────────────────────
  b: {
    hero: {
      overline: 'La Terrazza · Tivoli (Rome)',
      title: 'Four rooms in Tivoli, between garden and view.',
      lead: 'Each with private bathroom and outdoor space, close to the old town and Villa d’Este.',
      ctaRooms: 'See the rooms',
      ctaRequest: 'Ask about availability',
      captionGarden: 'The garden',
      captionView: 'The view',
    },
    facts: [
      { value: '4', label: 'rooms with private bathroom' },
      { value: '15–35 m²', label: 'room size' },
      { value: '15:00–20:00', label: 'check-in time' },
      { value: '300 m', label: 'approx., from the old town' },
    ],
    rooms: {
      title: 'The rooms',
      text: 'Two on the garden, two with a panoramic view. All with private bathroom and outdoor space.',
    },
    services: {
      title: 'The essentials',
      text: 'What is included in every stay.',
    },
    gallery: {
      title: 'Photographs',
    },
    location: {
      title: 'Location',
      text: 'A quiet residential area close to the old town. Tivoli is some thirty kilometres from Rome.',
      nearby: 'Nearby',
      gettingHere: 'Getting here',
    },
    availability: {
      title: 'Availability by room',
      text: 'Check the dates, then ask us to confirm: we answer in person.',
    },
    contact: {
      title: 'Let’s talk directly.',
      text: 'Call or message us on WhatsApp: we answer in person, with no middlemen.',
    },
    room: {
      back: 'All rooms',
      about: 'The room',
      specs: 'At a glance',
      included: 'In the room',
      availabilityTitle: 'Availability for this room',
      request: 'Ask about availability for this room',
      contactTitle: 'Interested in this room?',
      contactText: 'Send us your dates: we will confirm availability.',
      photos: 'Photographs',
    },
  },

  // ───────────────────────── COMPARISON PAGE ─────────────────────────
  chooser: {
    title: 'La Terrazza · Proposals compared',
    overline: 'Showcase site · private demo',
    heading: 'Eight proposals for La Terrazza',
    intro:
      'The same verified content, told in eight different ways. Open them, ideally on a phone too, and note what you like in each: they can be combined.',
    open: 'Open the demo',
    openEnglish: 'English version',
    items: {
      a: {
        name: 'Demo A',
        title: 'Mediterranean terrace',
        text: 'Warm and narrative: a single page to scroll, large photographs, rooms presented as chapters.',
        points: ['Ivory, sand, terracotta and olive', 'Serif headings, editorial layout', 'Mosaic gallery'],
      },
      b: {
        name: 'Demo B',
        title: 'Contemporary boutique',
        text: 'Essential and direct: rooms and contacts in view straight away, a dedicated page for each room.',
        points: ['Light tones with dark accents', 'Clean sans-serif, orderly grid', 'Contacts always within reach'],
      },
      c: {
        name: 'Demo C',
        title: 'Sunset belvedere',
        text: 'Dark and photographic: the view at blue hour fills the screen, the rooms come right after and the photographs scroll like a film strip.',
        points: ['Night background with amber accents', 'Section bar always in view', 'Film-strip photographs, with buttons to scroll'],
      },
      d: {
        name: 'Demo D',
        title: 'The colours of the logo',
        text: 'Built from the logo that already exists: sea green, sun yellow and arched frames. Light tiles and, on a phone, a single bottom bar like an app.',
        points: ['The property’s logo and colours up front', 'Room details in a sheet that slides up', 'Accordion for the amenities'],
      },
      e: {
        name: 'Demo E',
        title: 'Four colours',
        text: 'Typographic and bold, like a poster: four colour bands, one per room, and a table comparing guests, beds, view and square metres before any storytelling.',
        points: ['Each room’s wall colour, always with its name', 'Comparison table right after the opening', 'An index always at the top to jump between rooms'],
      },
      f: {
        name: 'Demo F',
        title: 'Postcards from Tivoli',
        text: 'Warm and personal: rooms as postcards to compare at a glance, photos framed like prints, stamps and airmail stripes used sparingly.',
        points: ['Cream paper, postal red and airmail blue', 'Each room is a three-view postcard, with the same facts on the same lines', 'The request is an airmail envelope'],
      },
      g: {
        name: 'Demo G',
        title: 'A day at La Terrazza',
        text: 'Narrative: the page follows a day, from arriving in the room to sunset, night and the morning in the garden. The light changes with the hours, but anyone in a hurry can jump ahead.',
        points: ['From arrival to departure, in the colours of the hours', 'The line of the day works as an index, always at hand', 'Real times only: check-in and check-out'],
      },
      h: {
        name: 'Demo H',
        title: 'Business card',
        text: 'The quickest on a phone: one column made for the thumb, with photos, rooms and the essentials in view at once and the details a tap away. Suited to a shared link or a QR code.',
        points: ['Rooms and key information straight away', 'Details in sections that open', 'The lightest to load'],
      },
    },
    tryTitle: 'How to try them',
    tryText:
      'Take the same path in each one, on your phone: look for a room for three people, check how to get there and prepare a request. Then compare: which one made it easiest, and which one made you want to go?',
    notesTitle: 'What is real and what is for demonstration',
    notes: [
      'Texts, amenities, times and photographs come from the property’s public listings.',
      'Phone, WhatsApp, email and full address await confirmation: the buttons are not active.',
      'The calendar shows simulated data: the integration with real calendars is prepared but not connected.',
      'The pages cannot be indexed by search engines.',
    ],
    docs: 'Technical details and missing data: see the README and the docs folder of the project.',
  },
};
