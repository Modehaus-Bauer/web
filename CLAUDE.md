# Notes for Claude

This is the Modehaus Bauer website (Astro, static). The owner edits content by asking Claude, so keep it simple.

- Site language is German (formal "Sie", except the job ad which uses "du"). Talk to the owner in English.
- No online shop, no checkout, no online payment. The one exception is the voucher request form (`src/components/VoucherForm.astro`): it only opens a prefilled e-mail to the store, payment happens in the store or by invoice. Otherwise the site only presents the local store, its brands, events and jobs.
- Content lives in `src/data/site.ts` (texts), `src/content/events/*.md` (one file per event), `src/content/jobs/*.md`. Prefer editing these over touching components.
- Events need `title`, `date` (YYYY-MM-DD), `summary`, `image`. Upcoming vs. past is computed from the date; never move files by hand.
- Design tokens are at the top of `src/styles/global.css`: beige `#f6f2ec`, ink `#211d18`, orange `#f58a00` (use `--accent-text` for small orange text). Headings Domine, body Work Sans, both self-hosted.
- Keep it GDPR friendly: no external fonts, scripts, trackers or embeds that load without consent.
- After changes run `npm run build` (and `npx astro check`) and look at the page on desktop and mobile widths.
