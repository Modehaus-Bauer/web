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

export interface BrandLogo {
  src: string;
  width: number;
  height: number;
  /** Tall logos get a bit more height, long thin ones a bit less, so all look equally heavy */
  scale: string;
}

/** A ready-to-use logo: SVGs as they are, pixel logos scaled down to a sharp but small WebP */
export async function brandLogoImage(name: string): Promise<BrandLogo | undefined> {
  const file = brandLogo(name);
  if (!file) return undefined;
  const { getImage } = await import('astro:assets');
  const scale = Math.min(1.6, Math.max(0.8, Math.sqrt(4.5 / (file.width / file.height)))).toFixed(2);
  if (file.format === 'svg') return { src: file.src, width: file.width, height: file.height, scale };
  const img = await getImage({ src: file, height: Math.min(file.height, 140), format: 'webp' });
  return { src: img.src, width: Number(img.attributes.width), height: Number(img.attributes.height), scale };
}
