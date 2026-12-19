# Brand logos

One file per brand, named after the brand as written in `src/data/site.ts` (`brands.list`):

- lowercase, `ä` → `ae`, `ö` → `oe`, `ü` → `ue`, `ß` → `ss`
- `&`, spaces, apostrophes and anything else that is not a letter or digit → `-`, no dashes at the start or end
- examples: `Marc O'Polo` → `marc-o-polo.svg`, `Rich & Royal` → `rich-royal.png`, `Lieblingsstück` → `lieblingsstueck.png`

Use `.svg` if possible, otherwise a `.png` or `.webp` with a transparent background, trimmed tight to the logo.
The files are stored in black; the site also forces them black. A brand without a file is shown as text.
