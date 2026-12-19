/**
 * ─────────────────────────────────────────────────────────────
 *  Modehaus Bauer: all texts and settings of the website
 * ─────────────────────────────────────────────────────────────
 *  Change a text here and it changes everywhere on the site.
 *  Events live in src/content/events/ (one file per event),
 *  open positions in src/content/jobs/.
 *
 *  Images: replace a file in src/assets/images/ with a photo of the
 *  same name, or point the import below to a new file.
 */
import heroImage from '../assets/images/hero-haus-skizze.png';
import geschichteHaus from '../assets/images/geschichte-haus.jpg';
import geschichteFamilie from '../assets/images/geschichte-familie.jpg';
import storeFlaeche from '../assets/images/store-flaeche.jpg';
import storeDamen from '../assets/images/store-damen.jpg';
import storeHerren from '../assets/images/store-herren.jpg';
import storeDenim from '../assets/images/store-denim.jpg';
import storeBeratung from '../assets/images/store-beratung.jpg';
import teamImage from '../assets/images/team.jpg';

type Department = 'damen' | 'herren';
interface Brand {
  name: string;
  gender: Department[];
  /** Optional short line shown under the logo on /marken/ */
  description?: string;
}

/** All brands. Change the list here; the start page and /marken/ follow. */
const brands: Brand[] = [
  { name: 'Drykorn', gender: ['damen', 'herren'] },
  { name: 'Rich & Royal', gender: ['damen'] },
  { name: 'Opus', gender: ['damen'] },
  { name: 'Someday', gender: ['damen'] },
  { name: 'Gabba', gender: ['herren'], description: 'Jeans aus Dänemark' },
  { name: 'Jack & Jones', gender: ['herren'] },
  { name: 'PME Legend', gender: ['herren'] },
  { name: "Marc O'Polo", gender: ['damen', 'herren'] },
  { name: 'Les Deux', gender: ['herren'] },
  { name: 'by-bar', gender: ['damen'] },
  { name: 'Cambio', gender: ['damen'], description: 'Hosen' },
  { name: 'Copenhagen', gender: ['damen'], description: 'Schuhe' },
  { name: 'Gang', gender: ['damen'], description: 'Hosen' },
  { name: 'Herrlicher', gender: ['damen', 'herren'], description: 'Denim' },
  { name: 'Lieblingsstück', gender: ['damen'] },
  { name: 'American Vintage', gender: ['damen', 'herren'] },
  { name: 'JcSophie', gender: ['damen'] },
  { name: 'Street One', gender: ['damen'] },
  { name: 'Monari', gender: ['damen'] },
  { name: 'More & More', gender: ['damen'] },
  { name: 'Nowadays', gender: ['herren'], description: 'Strick' },
  { name: 'Raffaello Rossi', gender: ['damen'], description: 'Hosen' },
  { name: 'Replay', gender: ['damen', 'herren'], description: 'Denim' },
  { name: 'Selected Homme', gender: ['herren'] },
  { name: 'Yaya', gender: ['damen'] },
  { name: 'PNTS', gender: ['damen'], description: 'Hosen' },
  { name: 'Brax', gender: ['damen', 'herren'], description: 'Hosen' },
];

export const site = {
  name: 'Modehaus Bauer',
  slogan: 'Besonders. Schön. Für Sie.',
  description:
    'Modehaus Bauer am Kirchplatz in Bad Rappenau: kuratierte Mode für Damen und Herren, persönliche Beratung und besondere Events. Seit über 100 Jahren.',

  contact: {
    street: 'Kirchplatz 16',
    zip: '74906',
    city: 'Bad Rappenau',
    phone: '+49 7264 9156-0',
    phoneLink: '+49726491560',
    email: 'info@bauer-badrappenau.de',
    mapsLink: 'https://www.google.com/maps/search/?api=1&query=Modehaus+Bauer+Kirchplatz+16+74906+Bad+Rappenau',
    mapsEmbed: 'https://www.google.com/maps?q=Kirchplatz+16,+74906+Bad+Rappenau&output=embed',
  },

  /**
   * Shown in the contact section and the footer. `weekdays` (1 = Monday … 6 = Saturday) with
   * `open`/`close` drive the "Jetzt geöffnet" note; keep them in step with the text.
   */
  openingHours: [
    { days: 'Montag – Freitag', hours: '10:00 – 18:00 Uhr', weekdays: [1, 2, 3, 4, 5], open: '10:00', close: '18:00' },
    { days: 'Samstag', hours: '10:00 – 14:00 Uhr', weekdays: [6], open: '10:00', close: '14:00' },
  ],

  social: [
    { name: 'Instagram', handle: '@modehaus_bauer', url: 'https://www.instagram.com/modehaus_bauer/' },
    { name: 'Facebook', handle: 'Modehaus Bauer', url: 'https://www.facebook.com/modehausbauer/' },
    { name: 'LinkedIn', handle: 'Modehaus Bauer GmbH', url: 'https://www.linkedin.com/company/modehaus-bauer-gmbh' },
  ],

  /** Instagram section on the start page (see docs/instagram-setup.md) */
  instagram: {
    handle: '@modehaus_bauer',
    profileUrl: 'https://www.instagram.com/modehaus_bauer/',
    /** Behold JSON feed, e.g. 'https://feeds.behold.so/AbC123'. Empty: sample tiles are shown. Not a secret. */
    feedUrl: 'https://feeds.behold.so/n0C9MldTvgPwDOpgxdPr',
    /** How many posts the grid shows (Behold's free plan delivers 6) */
    count: 6,
  },

  /* ── Startseite ─────────────────────────────────────────── */

  hero: {
    eyebrow: 'Bad Rappenau · Seit über 100 Jahren',
    title: 'Besonders. Schön.',
    titleAccent: 'Für Sie.',
    text: 'Kuratierte Mode, persönliche Beratung und ein Haus, in dem man gerne Zeit verbringt. Am Kirchplatz, mitten in Bad Rappenau.',
    image: heroImage,
    imageAlt: 'Gezeichnete Ansicht des Modehaus Bauer mit großen Schaufenstern und begrüntem Dach',
  },

  story: {
    eyebrow: 'Unsere Geschichte',
    title: 'Seit über 100 Jahren in Bad Rappenau zu Hause',
    lead: 'Was vor mehr als einem Jahrhundert am Kirchplatz begann, ist bis heute ein Familienunternehmen geblieben: ein Haus für Mode, für Begegnungen und für Menschen, die sich gerne gut anziehen.',
    chapters: [
      {
        label: 'Seit 1925',
        title: 'Ein Haus mit Geschichte',
        text: 'Modehaus Bauer ist seit über 100 Jahren in Bad Rappenau zu Hause. Generationen von Kundinnen und Kunden haben bei uns ihr Lieblingsstück gefunden, und viele von ihnen kommen bis heute. Darauf sind wir stolz.',
        image: geschichteHaus,
        imageAlt: 'Das Modehaus Bauer am Kirchplatz',
      },
      {
        label: 'Heute',
        title: 'Inhabergeführt, mit kurzen Wegen',
        text: 'Unser Team aus 15 bis 18 Mitarbeitern arbeitet eng zusammen, mit direktem Draht zur Inhaberfamilie. So entstehen klare Entscheidungen, echte Beratung und ein Sortiment, das wir selbst mit Überzeugung tragen würden.',
        image: geschichteFamilie,
        imageAlt: 'Karin und Frank Bauer im Modehaus Bauer',
        /** Keeps both faces in view when the photo is cropped */
        imagePosition: 'center 20%',
      },
    ],
    facts: [
      { value: '100+', label: 'Jahre am Kirchplatz' },
      { value: '1.000\u00a0m²', label: 'Verkaufsfläche' },
      { value: '25+', label: 'ausgewählte Marken' },
      { value: '15+', label: 'Mitarbeiter im Team' },
    ],
  },

  store: {
    eyebrow: 'Das Haus',
    title: 'Mehr als 1.000\u00a0m² für Ihren Stil',
    text: 'Auf über 1.000\u00a0m² führen wir ein individuell zusammengestelltes Sortiment für Damen und Herren. Dazu kommt eine Franchise-Filiale, nur wenige Meter vom Haupthaus entfernt. Bei uns finden Sie Mode, die über das Standardsortiment hinausgeht, und Mitarbeiter, die sich Zeit für Sie nehmen.',
    image: storeFlaeche,
    imageAlt: 'Blick auf die Verkaufsfläche im Modehaus Bauer',
    areas: [
      { title: 'Damen', text: 'Feminine Kollektionen vom Business-Look bis zum Lieblingsteil fürs Wochenende.', image: storeDamen },
      { title: 'Herren', text: 'Zeitlose Klassiker, moderne Casual-Looks und alles für den besonderen Anlass.', image: storeHerren },
      { title: 'Denim & Casual', text: 'Die passende Jeans finden: mit Auswahl, Ruhe und ehrlicher Beratung.', image: storeDenim },
      { title: 'Beratung', text: 'Wir nehmen uns Zeit für Sie, für Ihren Stil und für das Detail.', image: storeBeratung },
    ],
  },

  services: {
    eyebrow: 'Service',
    title: 'Mehr als Einkaufen',
    items: [
      { icon: 'person', title: 'Persönliche Stilberatung', text: 'Individuelle Beratung für Ihren Look, mit Zeit und echtem Interesse an Ihrem Stil.' },
      { icon: 'scissors', title: 'Änderungsservice', text: 'Wir passen Ihre neuen Lieblingsstücke direkt bei uns im Haus an.' },
      { icon: 'gift', title: 'Geschenkverpackung', text: 'Auf Wunsch verpacken wir Ihren Einkauf ansprechend zum Verschenken.' },
      { icon: 'voucher', title: 'Gutscheine', text: 'Der passende Gutschein für jeden Anlass. Erhältlich im Haus, telefonisch oder hier online bestellt.', href: '#gutschein', linkLabel: 'Gutschein bestellen' },
      { icon: 'parking', title: 'Parken', text: 'Zahlreiche Parkplätze in unmittelbarer Nähe zum Haus am Kirchplatz.' },
    ],
  },

  brands: {
    eyebrow: 'Marken',
    title: 'Ein sorgfältig kuratiertes Sortiment',
    allLink: 'Alle Marken ansehen',
    /** The brands we carry, in the order of the logo band on the start page.
     *  gender: which departments carry the brand (a brand in both shows up twice on /marken/).
     *  Logo files live in src/assets/brands/ (see the README there). */
    items: brands,
    list: brands.map((b) => b.name),
  },

  /* ── Marken-Seite ───────────────────────────────────────── */

  brandsPage: {
    eyebrow: 'Marken',
    title: 'Unsere Marken',
    text: 'Wir kaufen jede Saison mit Sorgfalt ein: Labels, die wir selbst gerne tragen, ausgewählt für Qualität, Passform und Stil. Hier finden Sie die Marken, die Sie bei uns im Haus entdecken können.',
    damen: 'Damen',
    herren: 'Herren',
    note: 'Nicht jede Marke führen wir in jeder Saison in allen Größen und Linien. Fragen Sie gerne nach, wir beraten Sie persönlich.',
  },

  voucher: {
    eyebrow: 'Gutschein',
    title: 'Der Gutschein für besondere Anlässe',
    text: 'Verschenken Sie die Freude am Einkaufen bei uns im Haus. Wählen Sie einen Betrag, und wir senden den Gutschein per Post oder legen ihn zur Abholung im Store für Sie bereit.',
    openLabel: 'Gutschein bestellen',
    amounts: [25, 50, 100, 200],
    defaultAmount: 50,
    paymentNote: 'Bezahlung bei Abholung im Store oder per Rechnung. Wir melden uns zur Bestätigung.',
    thanksTitle: 'Danke für Ihre Bestellung!',
    /** The three steps beside the form on /gutschein/ */
    steps: [
      { title: 'Betrag und Versand wählen', text: 'Ein fester Betrag oder Ihr Wunschbetrag, per Post oder zur Abholung im Store.' },
      { title: 'Bestellung absenden', text: 'Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht an uns. Einfach abschicken.' },
      { title: 'Wir melden uns', text: 'Wir bestätigen Ihre Bestellung. Bezahlt wird bei Abholung im Store oder per Rechnung.' },
    ],
  },

  eventsTeaser: {
    eyebrow: 'Events',
    title: 'Neue Kollektionen, besondere Abende',
    text: 'Mode-Frühstück, VIP-Abend oder Lange Einkaufsnacht: Bei uns gibt es regelmäßig Anlässe, gemeinsam Neues zu entdecken.',
  },

  jobs: {
    eyebrow: 'Karriere',
    title: 'Werden Sie Teil unseres Teams',
    text: 'Wir sind ein Team aus 15 bis 18 Mitarbeitern mit kurzen Wegen und direktem Draht zur Inhaberfamilie. Klare Entscheidungen, echte Mitgestaltung und Eigenverantwortung sind bei uns keine Floskeln.',
    image: teamImage,
    imageAlt: 'Das Team des Modehaus Bauer zum 100-jährigen Jubiläum',
    /** Keeps the "100 JAHRE" lettering and all faces in view */
    imagePosition: 'center 12%',
    contact: 'Ansprechpartner: Frank Bauer',
    noOpenings: 'Aktuell sind alle Stellen besetzt. Initiativbewerbungen sind uns trotzdem jederzeit willkommen.',
    email: 'jobs@bauer-badrappenau.de',
    openingsTitle: 'Offene Stellen',
    moreLabel: 'Zur Stellenbeschreibung',
    backLabel: 'Alle Stellen',
    applyTitle: 'Interesse geweckt?',
    applyText: 'Schick uns deine Unterlagen gern per E-Mail. Wir melden uns schnell und persönlich bei dir.',
  },

  visit: {
    eyebrow: 'Besuch',
    title: 'Wir freuen uns auf Sie am Kirchplatz',
  },

  /* ── Events-Seite ───────────────────────────────────────── */

  eventsPage: {
    eyebrow: 'Events',
    title: 'Gemeinsam Mode erleben',
    text: 'Bei uns ist Einkaufen mehr als ein Termin. Hier finden Sie alle kommenden Veranstaltungen im Modehaus Bauer und einen Blick zurück auf die vergangenen.',
    upcomingTitle: 'Demnächst',
    pastTitle: 'Rückblick',
    empty: 'Gerade sind keine Termine geplant. Auf Instagram erfahren Sie als Erste, wann es weitergeht.',
  },

  /* ── Rechtliches ────────────────────────────────────────── */

  legal: {
    /** As in the Impressum on www.bauer-badrappenau.de */
    company: 'Modehaus Bauer GmbH',
    representative: 'Frank Bauer',
    register: 'Amtsgericht Stuttgart HRB 101501',
    vatId: 'DE 813538406',
  },
};

export type Site = typeof site;
