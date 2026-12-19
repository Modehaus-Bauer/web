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

## Before going live

- Fill in the `legal` block in `src/data/site.ts` (managing director, commercial register, VAT ID) and have Impressum and Datenschutz checked.
- Set the real domain in `astro.config.mjs` (`site`).
- Replace the placeholder events (all marked "Beispiel-Event") and photos.

## Privacy notes

- Fonts (Domine, Work Sans) are bundled, so no request goes to Google Fonts.
- Google Maps only loads after the visitor clicks "Google Maps laden".
- No cookies, no analytics.

## Hosting

`npm run build` produces a plain folder (`dist/`) that any static host can serve: GitHub Pages, Netlify, Cloudflare Pages or the existing web host. If the site lives in a subfolder (e.g. `user.github.io/modehaus-bauer/`), set `BASE_PATH=/modehaus-bauer/` when building.
