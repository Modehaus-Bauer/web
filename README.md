# Modehaus Bauer – Website

Static website for Modehaus Bauer, Kirchplatz 16, Bad Rappenau. Built with [Astro](https://astro.build): plain HTML and CSS in the browser, no database, no CMS, no tracking.

## Run it locally

Needs Node.js 22.12 or newer (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321, reloads on every change
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ to check the build
```

## Where the content lives

| What | Where |
| --- | --- |
| All texts, opening hours, address, services, brands, story | `src/data/site.ts` |
| Main menu | `src/data/navigation.ts` |
| Events (one file per event) | `src/content/events/*.md` |
| Event photos | `src/content/events/images/` |
| Open positions (one file per job) | `src/content/jobs/*.md` |
| Photos (hero drawing, story, store, team) | `src/assets/images/` |
| Colors and fonts | top of `src/styles/global.css` |
| Brand logos (one file per brand) | `src/assets/brands/` (see the README there) |
| Instagram feed address | `src/data/site.ts` → `instagram.feedUrl` |

### Add an event

Create `src/content/events/2027-06-12-sommerfest.md`:

```md
---
title: Sommerfest
date: 2027-06-12
time: ab 11 Uhr
summary: One or two sentences for the card.
image: ./images/sommerfest.jpg
---

Optional longer text, shown on the events page.
```

Optional fields: `endDate` (multi-day events), `location` (defaults to the store), `imageAlt`, `draft: true` (hides it).

Events sort themselves: everything up to and including its last day is under "Demnächst", afterwards it moves to "Rückblick". The browser re-checks the date on every visit, so this is right even if the site was built weeks ago.

### Replace a placeholder photo

Every image currently labeled "Platzhalter" is a stand-in. Drop a real photo into the same folder with the same file name (e.g. `src/assets/images/store-damen.jpg`). Astro resizes and converts it to modern formats during the build, so full-size camera JPGs are fine.

## Instagram feed

The start page shows the latest 6 posts of @modehaus_bauer. They come from a free [Behold](https://behold.so) JSON feed: Behold keeps the connection to Instagram alive, so there is no token to renew. Setup steps for the owner: `docs/instagram-setup.md`.

- The feed URL goes into `src/data/site.ts` (`instagram.feedUrl`). It is not a secret.
- The feed is read once per build (`src/lib/instagram.ts`). The photos are downloaded and resized during the build and served from this site, so visitors load nothing from Behold or Instagram and no consent banner is needed.
- If the URL is empty or the feed can't be read, the section shows sample photos and a "Mehr auf Instagram" link. The build never fails because of Instagram.
- New posts appear when the site is rebuilt. The GitHub Pages workflow rebuilds every morning (see Hosting). Behold's free plan refreshes the feed once a day, allows 6 posts and 1,200 feed requests a month; one build is one request.

## Before going live

- Fill in the `legal` block in `src/data/site.ts` (managing director, commercial register, VAT ID) and have Impressum and Datenschutz checked.
- Set the real domain in `astro.config.mjs` (`site`).
- Replace the placeholder events (all marked "Beispiel-Event") and photos.

## Privacy notes

- Fonts (Domine, Work Sans) are bundled, so no request goes to Google Fonts.
- Google Maps only loads after the visitor clicks "Google Maps laden".
- Instagram photos are copied into the site at build time; the page never contacts Instagram or Behold.
- The voucher form sends nothing by itself: it opens the visitor's own e-mail program with the order.
- No cookies, no analytics.

## Hosting

`npm run build` produces a plain folder (`dist/`) that any static host can serve: GitHub Pages, Netlify, Cloudflare Pages or the existing web host. If the site lives in a subfolder (e.g. `user.github.io/modehaus-bauer/`), set `BASE_PATH=/modehaus-bauer/` when building.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site:

- on every push to `main`, by hand ("Run workflow" in the Actions tab), and every day at 04:00 UTC (05:00 Berlin winter time) so new Instagram posts show up;
- `SITE_URL` and `BASE_PATH` come from the Pages settings automatically. With a custom domain (Settings → Pages → Custom domain) they become that domain and `/`.

One-time setup: Settings → Pages → Source: "GitHub Actions". GitHub pauses scheduled workflows in repositories with no activity for 60 days; a click on "Enable workflow" in the Actions tab turns it back on.

## English version

German stays at the usual addresses; English lives under `/en/` (e.g. `/en/das-haus/`). The DE · EN switch in the
menu leads to the same page in the other language. Where to edit English texts:

- Page texts: `src/data/site.en.ts` (same structure as `src/data/site.ts`) and `src/data/haus.en.ts` (Das Haus story)
- Buttons, labels, menu, small notes (both languages): `src/i18n/ui.ts`
- Events: `src/content/events-en/` and jobs: `src/content/jobs-en/`, one file with the same name as the German one.
  Only the texts go there. Without an English file, the English page shows the German text.
- Impressum and Datenschutz stay German only (legally binding); English pages link to them.
