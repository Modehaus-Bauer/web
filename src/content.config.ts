import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Events: one Markdown file per event in src/content/events/.
 * Whether an event shows as "upcoming" or "past" is worked out from its date,
 * so nothing needs to be moved by hand when an event is over.
 */
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** First day of the event, YYYY-MM-DD */
      date: z.coerce.date(),
      /** Last day, only for events that run over several days */
      endDate: z.coerce.date().optional(),
      /** Free text shown on the site, e.g. "ab 10 Uhr" or "18 – 22 Uhr" */
      time: z.string().optional(),
      /** For "add to calendar": start and end as HH:MM, e.g. "18:00". Without startTime the event is all-day. */
      startTime: z.string().regex(/^\d{1,2}:\d{2}$/).optional(),
      endTime: z.string().regex(/^\d{1,2}:\d{2}$/).optional(),
      /** Defaults to the store address */
      location: z.string().optional(),
      /** One or two sentences for the event card */
      summary: z.string(),
      image: image(),
      imageAlt: z.string().optional(),
      /** Which part of the photo stays visible when it is cropped, e.g. "35% center" */
      imagePosition: z.string().optional(),
      /** Set to true to hide an event without deleting it */
      draft: z.boolean().default(false),
    }),
});

/** Open positions: one Markdown file per job in src/content/jobs/. */
const jobs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    meta: z.string(),
    summary: z.string(),
    applyEmail: z.email(),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

/**
 * English versions: a file with the same name in src/content/events-en/ or src/content/jobs-en/.
 * Only the texts go there; date, times, image and everything else come from the German file.
 * Without an English file, the English pages show the German text.
 */
const eventsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events-en' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    time: z.string().optional(),
    location: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const jobsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs-en' }),
  schema: z.object({
    title: z.string(),
    meta: z.string(),
    summary: z.string(),
  }),
});

export const collections = { events, jobs, eventsEn, jobsEn };
