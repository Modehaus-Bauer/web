/**
 * The site is static, so the upcoming/past split is made when the site is built.
 * This small script re-checks it in the visitor's browser, so an event that ended
 * yesterday never shows as "upcoming", even if nobody rebuilt the site since.
 */
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Berlin',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

document.querySelectorAll<HTMLElement>('[data-events-upcoming]').forEach((upcoming) => {
  const past = document.querySelector<HTMLElement>('[data-events-past]');
  const limit = Number(upcoming.dataset.limit || 0);

  const items = [...upcoming.querySelectorAll<HTMLElement>('[data-event-item]')];
  for (const item of items) {
    const end = item.querySelector<HTMLElement>('[data-event-end]')?.dataset.eventEnd;
    if (!end || end >= today) continue;
    if (past) {
      const card = item.querySelector('.event');
      card?.classList.replace('event--feature', 'event--card');
      card?.querySelector('.event__text')?.remove();
      item.hidden = false;
      past.prepend(item);
      past.closest<HTMLElement>('[data-events-past-section]')?.removeAttribute('hidden');
    } else {
      item.remove();
    }
  }

  const remaining = [...upcoming.querySelectorAll<HTMLElement>('[data-event-item]')];
  remaining.forEach((item, i) => (item.hidden = limit > 0 && i >= limit));
  if (remaining.length === 0) {
    upcoming.hidden = true;
    document.querySelectorAll<HTMLElement>('[data-events-empty]').forEach((el) => (el.hidden = false));
  }
});

// "Add to calendar" only makes sense for events that are still ahead
document.querySelectorAll<HTMLElement>('[data-calendar][data-event-end]').forEach((el) => {
  if ((el.dataset.eventEnd ?? '') < today) {
    el.hidden = true;
    el.closest('[data-event-detail]')?.querySelector<HTMLElement>('[data-event-over]')?.removeAttribute('hidden');
  }
});
