import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { icsFor } from '../../lib/calendar';
import { url } from '../../lib/url';

/** One calendar file per event: /events/<file name>.ics (Apple Calendar, Outlook, phones) */
export const getStaticPaths = (async () => {
  const events = (await getCollection('events')).filter((e) => !e.data.draft);
  return events.map((event) => ({ params: { id: event.id }, props: { event } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const { event } = props as { event: Awaited<ReturnType<typeof getCollection<'events'>>>[number] };
  const base = site ?? new URL('https://www.bauer-badrappenau.de');
  const pageUrl = new URL(url(`events/${event.id}/`), base).href;
  return new Response(icsFor(event, pageUrl, base.hostname), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
