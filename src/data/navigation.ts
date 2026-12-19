/**
 * Main menu. `href` is relative to the site root; "#..." jumps to a section on the start page.
 * The words shown come from `nav` in src/i18n/ui.ts (German and English), by `key`.
 */
export const navigation = [
  { key: 'haus', href: 'das-haus/' },
  { key: 'marken', href: 'marken/' },
  { key: 'service', href: '#service' },
  { key: 'events', href: 'events/' },
  { key: 'gutschein', href: 'gutschein/' },
  { key: 'karriere', href: 'karriere/' },
] as const;

export const contactLink = { key: 'contact', href: '#besuch' } as const;
