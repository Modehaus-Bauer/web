/**
 * "Add to calendar" for events: an .ics file (Apple Calendar, Outlook, most phones)
 * and a Google Calendar link. Both are built from the event's Markdown file.
 *
 * Times come from `startTime` / `endTime` in the event file ("18:00"). Without `startTime`
 * the entry is all-day; without `endTime` it lasts two hours. Multi-day events use `endDate`.
 */
import { site } from '../data/site';
import { t, type Lang } from '../i18n';
import { isoDay, type EventEntry } from './events';

const TZ = 'Europe/Berlin';
const DEFAULT_HOURS = 2;

type Times =
  | { allDay: true; startDay: string; endDayExclusive: string }
  | { allDay: false; start: Date; end: Date };

/** "18", "18:30" or "18.30" → [18, 30] */
function parseClock(text: string): [number, number] | undefined {
  const m = /^(\d{1,2})(?:[:.](\d{2}))?$/.exec(text.trim());
  if (!m) return undefined;
  const h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  return h < 24 && min < 60 ? [h, min] : undefined;
}

/** The UTC moment of a wall-clock time in Germany on a given day (handles summer time) */
function berlinTime(day: string, [h, min]: [number, number]): Date {
  const [y, mo, d] = day.split('-').map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, min);
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
  }).formatToParts(new Date(guess));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const shown = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));
  return new Date(guess - (shown - guess));
}

function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function eventTimes(event: EventEntry): Times {
  const { date, endDate, startTime, endTime } = event.data;
  const day = isoDay(date);
  const lastDay = isoDay(endDate ?? date);
  const start = startTime ? parseClock(startTime) : undefined;
  const end = endTime ? parseClock(endTime) : undefined;
  if (!start) return { allDay: true, startDay: day, endDayExclusive: addDays(lastDay, 1) };

  const startAt = berlinTime(day, start);
  const endAt = end ? berlinTime(lastDay, end) : new Date(startAt.getTime() + DEFAULT_HOURS * 3600_000);
  return { allDay: false, start: startAt, end: endAt > startAt ? endAt : new Date(startAt.getTime() + DEFAULT_HOURS * 3600_000) };
}

export function eventLocation(event: EventEntry): string {
  const { contact } = site;
  return event.data.location ?? `${site.name}, ${contact.street}, ${contact.zip} ${contact.city}`;
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const dayStamp = (day: string) => day.replace(/-/g, '');

/** Escapes text for an .ics field */
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

/** Folds long lines to 75 bytes, as the calendar format asks */
function fold(line: string): string {
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    if (new TextEncoder().encode(cur + ch).length > 74) {
      out.push(cur);
      cur = ' ' + ch;
    } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n');
}

/** Plain text of the event for calendar notes */
function description(event: EventEntry, pageUrl: string, lang: Lang): string {
  const body = (event.body ?? '').replace(/^#+\s*/gm, '').replace(/[*_>`]/g, '').replace(/\n{3,}/g, '\n\n').trim();
  return [event.data.summary, body, `${t(lang).calMoreInfo}: ${pageUrl}`].filter(Boolean).join('\n\n');
}

export function icsFor(event: EventEntry, pageUrl: string, host: string, lang: Lang = 'de'): string {
  const t = eventTimes(event);
  const when = t.allDay
    ? [`DTSTART;VALUE=DATE:${dayStamp(t.startDay)}`, `DTEND;VALUE=DATE:${dayStamp(t.endDayExclusive)}`]
    : [`DTSTART:${stamp(t.start)}`, `DTEND:${stamp(t.end)}`];
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Modehaus Bauer//Events//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@${host}`,
    `DTSTAMP:${stamp(new Date())}`,
    ...when,
    `SUMMARY:${esc(`${event.data.title} · ${site.name}`)}`,
    `LOCATION:${esc(eventLocation(event))}`,
    `DESCRIPTION:${esc(description(event, pageUrl, lang))}`,
    `URL:${pageUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Opens Google Calendar with the event filled in (only when the visitor clicks it) */
export function googleCalendarUrl(event: EventEntry, pageUrl: string, lang: Lang = 'de'): string {
  const t = eventTimes(event);
  const dates = t.allDay ? `${dayStamp(t.startDay)}/${dayStamp(t.endDayExclusive)}` : `${stamp(t.start)}/${stamp(t.end)}`;
  const u = new URL('https://calendar.google.com/calendar/render');
  u.searchParams.set('action', 'TEMPLATE');
  u.searchParams.set('text', `${event.data.title} · ${site.name}`);
  u.searchParams.set('dates', dates);
  u.searchParams.set('details', description(event, pageUrl, lang));
  u.searchParams.set('location', eventLocation(event));
  u.searchParams.set('ctz', TZ);
  return u.toString();
}
