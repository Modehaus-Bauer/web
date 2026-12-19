/**
 * Languages: German (default, at the usual addresses) and English (under /en/).
 * The language of a page comes only from its address.
 */
import { site, type Site } from '../data/site';
import { siteEn, brandDescriptionsEn } from '../data/site.en';
import { haus } from '../data/haus';
import { hausEn } from '../data/haus.en';
import { deepMerge } from './merge';
import { ui } from './ui';

export const languages = ['de', 'en'] as const;
export type Lang = (typeof languages)[number];

const base = () => import.meta.env.BASE_URL.replace(/\/$/, '');

/** The language of the page being built (Astro works it out from the address) */
export function langOf(astro: { currentLocale?: string }): Lang {
  return astro.currentLocale === 'en' ? 'en' : 'de';
}

/** Link to a page of the site in a language, e.g. href('marken/', 'en') → /en/marken/ (base path included) */
export function href(path: string, lang: Lang): string {
  const clean = path.replace(/^\//, '');
  return `${base()}/${lang === 'en' ? `en/${clean}` : clean}`;
}

/** Pages that exist only in German: Impressum, Datenschutz (legally binding) and the 404 page */
const GERMAN_ONLY = /^\/(impressum|datenschutz|404)(\/|\.html)?$/;

const pageOf = (pathname: string) =>
  (pathname.startsWith(base()) ? pathname.slice(base().length) : pathname).replace(/^\/en(\/|$)/, '/') || '/';

/** Whether this page also exists in English */
export function hasEnglish(pathname: string): boolean {
  return !GERMAN_ONLY.test(pageOf(pathname));
}

/** The same page in the other language (a German-only page leads to the English start page) */
export function switchHref(pathname: string, to: Lang): string {
  const rest = pageOf(pathname);
  if (/^\/404/.test(rest)) return href('', to);
  if (to === 'en' && GERMAN_ONLY.test(rest)) return href('', 'en');
  return href(rest, to);
}

/** Interface words for a language */
export function t(lang: Lang) {
  return ui[lang];
}

const siteEnFull: Site = (() => {
  const merged = deepMerge<Site>(site, siteEn);
  const items = site.brands.items.map((b) =>
    b.description ? { ...b, description: brandDescriptionsEn[b.description] ?? b.description } : b,
  );
  return { ...merged, brands: { ...merged.brands, items } } as Site;
})();

/** All texts and settings of the site in a language */
export function siteFor(lang: Lang): Site {
  return lang === 'en' ? siteEnFull : site;
}

const hausEnFull = deepMerge<typeof haus>(haus, hausEn);
/** The Das Haus story in a language */
export function hausFor(lang: Lang) {
  return lang === 'en' ? hausEnFull : haus;
}
