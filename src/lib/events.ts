import { getCollection, type CollectionEntry } from 'astro:content';

export type EventEntry = CollectionEntry<'events'>;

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
export async function getEvents() {
  const today = isoDay(new Date());
  const all = (await getCollection('events')).filter((e) => !e.data.draft);
  const byDate = (a: EventEntry, b: EventEntry) => a.data.date.getTime() - b.data.date.getTime();
  const upcoming = all.filter((e) => lastDay(e) >= today).sort(byDate);
  const past = all.filter((e) => lastDay(e) < today).sort((a, b) => byDate(b, a));
  return { upcoming, past };
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('de-DE', { timeZone: TZ, ...opts });

/** "Samstag, 13. März 2027" or "13. – 15. März 2027" */
export function formatEventDate(event: EventEntry): string {
  const { date, endDate } = event.data;
  if (!endDate || isoDay(endDate) === isoDay(date)) {
    return fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }
  return `${fmt({ day: 'numeric', month: 'long' }).format(date)} – ${fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(endDate)}`;
}

/** Parts for the calendar badge on the cards */
export function dateBadge(event: EventEntry) {
  const d = event.data.date;
  return {
    day: fmt({ day: '2-digit' }).format(d),
    month: fmt({ month: 'short' }).format(d).replace('.', ''),
    year: fmt({ year: 'numeric' }).format(d),
  };
}
