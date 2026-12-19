import type { APIRoute, GetStaticPaths } from 'astro';
import { getAllEvents, type EventEntry } from '../../lib/events';
import { icsFor } from '../../lib/calendar';
import { href } from '../../i18n';

/** One calendar file per event: /events/<file name>.ics (Apple Calendar, Outlook, phones) */
export const getStaticPaths = (async () => {
  const events = await getAllEvents('de');
  return events.map((event) => ({ params: { id: event.id }, props: { event } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const { event } = props as { event: EventEntry };
  const base = site ?? new URL('https://www.bauer-badrappenau.de');
  const pageUrl = new URL(href(`events/${event.id}/`, 'de'), base).href;
  return new Response(icsFor(event, pageUrl, base.hostname, 'de'), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
