/**
 * "Jetzt geöffnet · bis 18:00 Uhr" / "Öffnet morgen um 10:00 Uhr": worked out in the visitor's
 * browser (the page may have been built hours ago), always in Bad Rappenau time (Europe/Berlin).
 * When closed (also Sundays and public holidays in Baden-Württemberg) it says when we open next.
 * Preview any moment with ?jetzt=2026-12-21T11:00 in the address.
 */
export type Hours = { weekdays: number[]; open: string; close: string };

/** The wording, in the page's language (see openNow in src/i18n/ui.ts) */
export type OpenNowText = {
  open: (close: string) => string;
  today: (open: string) => string;
  tomorrow: (open: string) => string;
  on: (day: string, open: string) => string;
  days: string[];
};

/** Date and time on the clock in Bad Rappenau right now */
function berlinNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const y = +parts.year, m = +parts.month, d = +parts.day;
  return { y, m, d, minutes: +parts.hour * 60 + +parts.minute };
}

/** Easter Sunday (Gregorian), as [month, day] */
function easter(y: number): [number, number] {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return [month, day];
}

/** Public holidays in Baden-Württemberg */
export function isHoliday(y: number, m: number, d: number) {
  const fixed = ['1-1', '1-6', '5-1', '10-3', '11-1', '12-25', '12-26'];
  if (fixed.includes(`${m}-${d}`)) return true;
  const [em, ed] = easter(y);
  const easterDay = Date.UTC(y, em - 1, ed);
  const offset = Math.round((Date.UTC(y, m - 1, d) - easterDay) / 86400000);
  // Good Friday, Easter Monday, Ascension, Whit Monday, Corpus Christi
  return [-2, 1, 39, 50, 60].includes(offset);
}

const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);

type Clock = { y: number; m: number; d: number; minutes: number };

/** Preview a moment by hand: ?jetzt=2026-12-21T11:00 (Bad Rappenau time) */
function previewClock(): Clock | null {
  const v = new URLSearchParams(location.search).get('jetzt');
  const m = v?.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  return m ? { y: +m[1], m: +m[2], d: +m[3], minutes: +m[4] * 60 + +m[5] } : null;
}

export function openNote(hours: Hours[], text: OpenNowText, now: Date | Clock = new Date()): { text: string; open: boolean } | null {
  const t = now instanceof Date ? berlinNow(now) : now;
  const weekday = new Date(Date.UTC(t.y, t.m - 1, t.d)).getUTCDay();
  const closedToday = weekday === 0 || isHoliday(t.y, t.m, t.d);

  const today = closedToday ? undefined : hours.find((h) => h.weekdays.includes(weekday));
  if (today) {
    if (t.minutes >= toMin(today.open) && t.minutes < toMin(today.close)) return { text: text.open(today.close), open: true };
    if (t.minutes < toMin(today.open)) return { text: text.today(today.open), open: false };
  }
  // Next opening day (skipping Sundays and holidays)
  for (let ahead = 1; ahead <= 7; ahead++) {
    const date = new Date(Date.UTC(t.y, t.m - 1, t.d + ahead));
    const wd = date.getUTCDay();
    if (wd === 0 || isHoliday(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())) continue;
    const h = hours.find((x) => x.weekdays.includes(wd));
    if (!h) continue;
    return { text: ahead === 1 ? text.tomorrow(h.open) : text.on(text.days[wd], h.open), open: false };
  }
  return null;
}

/** Fills every [data-open-now] element; refreshes each minute. */
export function initOpenNow(hours: Hours[], text: OpenNowText) {
  const els = document.querySelectorAll<HTMLElement>('[data-open-now]');
  if (!els.length) return;
  const update = () => {
    const note = openNote(hours, text, previewClock() ?? new Date());
    els.forEach((el) => {
      el.hidden = !note;
      el.classList.toggle('is-open', !!note?.open);
      const span = el.querySelector('[data-open-now-text]');
      if (span) span.textContent = note?.text ?? '';
    });
  };
  update();
  setInterval(update, 60_000);
}
