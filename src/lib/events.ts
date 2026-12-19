import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** An event, with its texts in the page's language. `content` is the file to render for the full text. */
export type EventEntry = CollectionEntry<'events'> & { content?: CollectionEntry<'events'> | CollectionEntry<'eventsEn'> };

/** Events with their English texts laid over the German ones (German stays where no English file exists) */
export async function localizeEvents(events: CollectionEntry<'events'>[], lang: Lang): Promise<EventEntry[]> {
  if (lang === 'de') return events;
  const en = new Map((await getCollection('eventsEn')).map((e) => [e.id, e]));
  return events.map((e) => {
    const t = en.get(e.id);
    return t ? { ...e, data: { ...e.data, ...t.data }, body: t.body, content: t } : e;
  });
}

/** All published events in a language */
export async function getAllEvents(lang: Lang = 'de'): Promise<EventEntry[]> {
  return localizeEvents((await getCollection('events')).filter((e) => !e.data.draft), lang);
}

const TZ = 'Europe/Berlin';

/** YYYY-MM-DD of a date, as seen in Germany */
export function isoDay(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

/** Last day of an event, YYYY-MM-DD. Used to decide whether it is over. */
export function lastDay(event: EventEntry): string {
  return isoDay(event.data.endDate ?? event.data.date);
}

/**
 * Splits events into upcoming (soonest first) and past (latest first).
 * An event counts as upcoming until the end of its last day.
 * The page re-checks this in the browser, so the split stays right
 * even if the site was built a while ago.
 */
export async function getEvents(lang: Lang = 'de') {
  const today = isoDay(new Date());
  const all = await getAllEvents(lang);
  const byDate = (a: EventEntry, b: EventEntry) => a.data.date.getTime() - b.data.date.getTime();
  const upcoming = all.filter((e) => lastDay(e) >= today).sort(byDate);
  const past = all.filter((e) => lastDay(e) < today).sort((a, b) => byDate(b, a));
  return { upcoming, past };
}

const fmtFor = (lang: Lang) => (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'de-DE', { timeZone: TZ, ...opts });

/** "Samstag, 13. März 2027" / "Saturday, March 13, 2027", or a range for multi-day events */
export function formatEventDate(event: EventEntry, lang: Lang = 'de'): string {
  const fmt = fmtFor(lang);
  const { date, endDate } = event.data;
  if (!endDate || isoDay(endDate) === isoDay(date)) {
    return fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }
  return `${fmt({ day: 'numeric', month: 'long' }).format(date)} – ${fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(endDate)}`;
}

/** Parts for the calendar badge on the cards */
export function dateBadge(event: EventEntry, lang: Lang = 'de') {
  const fmt = fmtFor(lang);
  const d = event.data.date;
  return {
    day: fmt({ day: '2-digit' }).format(d),
    month: fmt({ month: 'short' }).format(d).replace('.', ''),
    year: fmt({ year: 'numeric' }).format(d),
  };
}
