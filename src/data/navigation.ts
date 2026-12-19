/** Main menu. `href` is relative to the site root; "#..." jumps to a section on the start page. */
export const navigation = [
  { label: 'Geschichte', href: '#geschichte' },
  { label: 'Das Haus', href: '#haus' },
  { label: 'Marken', href: '#marken' },
  { label: 'Service', href: '#service' },
  { label: 'Events', href: 'events/' },
  { label: 'Karriere', href: 'karriere/' },
];

export const contactLink = { label: 'Besuch & Kontakt', href: '#besuch' };

/** Little sitemap in the footer. Same rule for `href` as above; '' is the start page. */
export const footerPages = [
  { label: 'Startseite', href: '' },
  { label: 'Unsere Geschichte', href: '#geschichte' },
  { label: 'Das Haus', href: '#haus' },
  { label: 'Marken', href: '#marken' },
  { label: 'Service', href: '#service' },
  { label: 'Events', href: 'events/' },
  { label: 'Karriere', href: 'karriere/' },
  { label: contactLink.label, href: contactLink.href },
  { label: 'Impressum', href: 'impressum/' },
  { label: 'Datenschutz', href: 'datenschutz/' },
];
