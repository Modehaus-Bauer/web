/**
 * ─────────────────────────────────────────────────────────────
 *  English texts for the website (pages under /en/)
 * ─────────────────────────────────────────────────────────────
 *  Same structure as src/data/site.ts, but only the texts. Everything left out here
 *  (addresses, images, amounts, …) comes from the German file. Lists are matched by
 *  position: the second entry here is the English version of the second entry there.
 *  Small interface words (buttons, labels) are in src/i18n/ui.ts.
 */
import type { DeepPartial } from '../i18n/merge';
import type { Site } from './site';

/** Short lines under some brand logos on /en/marken/, by their German text */
export const brandDescriptionsEn: Record<string, string> = {
  'Jeans aus Dänemark': 'Jeans from Denmark',
  Hosen: 'Trousers',
  Schuhe: 'Shoes',
  Denim: 'Denim',
  Strick: 'Knitwear',
};

export const siteEn: DeepPartial<Site> = {
  slogan: 'Distinctive. Beautiful. For you.',
  description:
    'Modehaus Bauer on Kirchplatz in Bad Rappenau: curated fashion for women and men, personal advice and special events. For more than 100 years.',

  openingHours: [
    { days: 'Monday – Friday', hours: '10:00 – 18:00' },
    { days: 'Saturday', hours: '10:00 – 14:00' },
  ],

  hero: {
    eyebrow: 'Bad Rappenau · For more than 100 years',
    title: 'Distinctive. Beautiful.',
    titleAccent: 'For you.',
    text: 'Curated fashion, personal advice and a store where time passes pleasantly. On Kirchplatz, in the heart of Bad Rappenau.',
    imageAlt: 'Drawing of Modehaus Bauer with its large shop windows and planted roof',
  },

  story: {
    eyebrow: 'Our story',
    title: 'At home in Bad Rappenau for more than 100 years',
    lead: 'What began more than a century ago is still a family business today: a house for fashion, for meeting people, and for everyone who enjoys dressing well.',
    chapters: [
      {
        label: 'Since 1925',
        title: 'A house with a history',
        text: 'Modehaus Bauer has been part of Bad Rappenau for more than 100 years. Generations of customers have found their favorite pieces here, and many of them still come today. We are proud of that.',
        imageAlt: 'Modehaus Bauer on Kirchplatz',
      },
      {
        label: 'Today',
        title: 'Owner-managed, with short paths',
        text: 'Our team of 15 to 18 people works closely together, with a direct line to the owning family. That means clear decisions, real advice and a range of clothes we would happily wear ourselves.',
        imageAlt: 'Karin and Frank Bauer at Modehaus Bauer',
      },
    ],
    facts: [
      { label: 'years on Kirchplatz' },
      { value: '1,000\u00a0m²', label: 'of retail space' },
      { label: 'selected brands' },
      { label: 'people in our team' },
    ],
  },

  store: {
    eyebrow: 'The house',
    title: 'More than 1,000\u00a0m² for your style',
    text: 'Across more than 1,000\u00a0m² we offer a carefully selected range for women and men, plus a franchise store just a few steps from the main house. You will find fashion that goes beyond the usual, and people who take time for you.',
    imageAlt: 'View of the sales floor at Modehaus Bauer',
    areas: [
      { title: 'Women', text: 'Feminine collections, from the business look to a favorite piece for the weekend.' },
      { title: 'Men', text: 'Timeless classics, modern casual looks and everything for a special occasion.' },
      { title: 'Denim & casual', text: 'Finding the right jeans: with choice, calm and honest advice.' },
      { title: 'Advice', text: 'We take time for you, for your style and for the details.' },
    ],
  },

  services: {
    eyebrow: 'Services',
    title: 'More than shopping',
    items: [
      { title: 'Personal styling advice', text: 'Individual advice for your look, with time and a real interest in your style.' },
      { title: 'Alterations', text: 'We fit your new favorite pieces right here in the house.' },
      { title: 'Gift wrapping', text: 'On request, we wrap your purchase beautifully, ready to give.' },
      { title: 'Gift cards', text: 'The right gift card for every occasion. Available in the store, by phone or ordered here online.', linkLabel: 'Order a gift card' },
      { title: 'Parking', text: 'Plenty of parking spaces right next to the house on Kirchplatz.' },
    ],
  },

  brands: {
    eyebrow: 'Brands',
    title: 'A carefully curated selection',
    allLink: 'See all brands',
  },

  brandsPage: {
    eyebrow: 'Brands',
    title: 'Our brands',
    text: 'Every season we buy with care: labels we like to wear ourselves, chosen for quality, fit and style. Here you will find the brands you can discover in our store.',
    damen: 'Women',
    herren: 'Men',
    note: 'Not every brand is available in every size and line each season. Just ask, we are happy to advise you in person.',
  },

  voucher: {
    eyebrow: 'Gift card',
    title: 'The gift card for special occasions',
    text: 'Give the joy of shopping at our house. Choose an amount, and we will send the gift card by mail or have it ready for you to pick up in the store.',
    openLabel: 'Order a gift card',
    paymentNote: 'Payment on pickup in the store or by invoice. We will get in touch to confirm.',
    thanksTitle: 'Thank you for your order!',
    steps: [
      { title: 'Choose amount and delivery', text: 'A set amount or any amount you like, by mail or for pickup in the store.' },
      { title: 'Send your order', text: 'Your email program opens with the finished message to us. Just send it.' },
      { title: 'We get in touch', text: 'We confirm your order. Payment on pickup in the store or by invoice.' },
    ],
  },

  eventsTeaser: {
    eyebrow: 'Events',
    title: 'New collections, special evenings',
    text: 'Fashion breakfast, VIP evening or late-night shopping: there is always a reason to come by and discover something new together.',
  },

  jobs: {
    eyebrow: 'Careers',
    title: 'Become part of our team',
    text: 'We are a team of 15 to 18 people with short paths and a direct line to the owning family. Clear decisions, real involvement and personal responsibility are not just words here.',
    imageAlt: 'The Modehaus Bauer team at the 100th anniversary',
    contact: 'Contact: Frank Bauer',
    noOpenings: 'All positions are currently filled. Unsolicited applications are always welcome.',
    openingsTitle: 'Open positions',
    moreLabel: 'View job description',
    backLabel: 'All positions',
    applyTitle: 'Interested?',
    applyText: 'Just send us your documents by email. We will get back to you quickly and personally.',
  },

  visit: {
    eyebrow: 'Visit',
    title: 'We look forward to seeing you on Kirchplatz',
  },

  eventsPage: {
    eyebrow: 'Events',
    title: 'Experience fashion together',
    text: 'At our house, shopping is more than an errand. Here you will find all upcoming events at Modehaus Bauer and a look back at past ones.',
    upcomingTitle: 'Coming up',
    pastTitle: 'Looking back',
    empty: 'No events are planned right now. Follow us on Instagram to be the first to hear what is next.',
  },
};
