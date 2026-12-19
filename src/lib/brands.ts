import type { ImageMetadata } from 'astro';

/** All logo files in src/assets/brands/, keyed by file name without extension. */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/brands/*.{svg,png,webp}', { eager: true });
const logos = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), mod.default]),
);

/** "Marc O'Polo" -> "marc-o-polo", "Lieblingsstück" -> "lieblingsstueck", "Rich & Royal" -> "rich-royal" */
export function brandSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** The brand's logo file, or undefined if there is none yet (the name is shown as text then). */
export function brandLogo(name: string): ImageMetadata | undefined {
  return logos.get(brandSlug(name));
}
