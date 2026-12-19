/**
 * English version of the Das Haus story (/en/das-haus/). Same order as src/data/haus.ts:
 * the n-th entry in `story` here is the English text for the n-th entry there.
 */
import type { DeepPartial } from '../i18n/merge';
import type { haus } from './haus';

export const hausEn: DeepPartial<typeof haus> = {
  eyebrow: 'The house',
  title: 'The House of Bauer.',
  titleAccent: 'Since 1925.',
  intro:
    'Modehaus Bauer has been part of Bad Rappenau for more than 100 years. One family, one place and a love of good clothes: this is our story.',
  sketchAlt: 'Drawing of Modehaus Bauer on Kirchplatz',
  lead:
    'Some shops belong to a place so naturally that it is hard to picture the street without them. For many people in Bad Rappenau, Modehaus Bauer is one of those places. Its story, though, does not begin on Kirchplatz but a few kilometers away, in a tailor’s workshop in Bonfeld.',
  story: [
    {
      heading: 'A workshop in Bonfeld',
      paragraphs: [
        'In 1925, Ferdinand Bauer set up on his own there as a master tailor. He made clothes to measure, with good cloth, careful work and the aim that every piece would be worn for a long time. Everything that followed grew out of this small workshop, and the attitude behind it has hardly changed since.',
      ],
    },
    {
      heading: 'In the middle of town',
      paragraphs: [
        'Over the years, the tailor’s shop became a fashion store, and the store moved to Bad Rappenau. In 1967 it settled into the building on Kirchplatz, where it still is today. The heart of today’s town center actually grew up around the store. It now stands in the middle of the pedestrian zone, and for many people it is simply part of the townscape.',
      ],
    },
    {
      heading: 'Frank and Karin Bauer',
      paragraphs: [
        'Later, Frank Bauer, the founder’s son, took over the business and runs it together with Karin Bauer. Under the two of them it has grown into a fashion house for women and men covering more than 1,000 square meters, with brands they choose with a fine sense of what works. What they have not changed is the way customers are looked after here: with time, with honesty, and with the understanding that a piece of clothing has to suit the person who wears it.',
      ],
    },
    { alt: 'Karin and Frank Bauer', caption: 'Karin and Frank Bauer' },
    {
      heading: 'A hundred years',
      paragraphs: [
        'A shop lasts a hundred years because of the people behind it: a team that has known many of its customers for years, and customers whose families have often been coming here for generations.',
      ],
    },
    { alt: 'The Modehaus Bauer team at the 100th anniversary', caption: 'The Modehaus Bauer team' },
    {
      heading: 'The third generation',
      paragraphs: [
        'In February 2027, Antonia Bauer, the founder’s granddaughter, joins the company. With her, the third generation joins the family business. The standard remains the one Ferdinand Bauer set in Bonfeld in 1925: good clothes and honest advice.',
      ],
    },
  ],
  closing: {
    title: 'Come and visit',
    text: 'At Kirchplatz 16, in the heart of Bad Rappenau. We look forward to seeing you.',
    label: 'Opening hours, directions and contact',
  },
};
