/**
 * Instagram posts for the start page, read once per build from a Behold JSON feed
 * (behold.so keeps the connection to Instagram alive; see docs/instagram-setup.md).
 * The feed URL lives in src/data/site.ts (instagram.feedUrl).
 *
 * Visitors never load anything from Behold or Meta: Instagram.astro downloads the photos
 * during the build and serves them from this site. If the feed URL is empty or the feed
 * cannot be read, the section shows sample tiles instead, so the build never breaks.
 */
import type { ImageMetadata } from 'astro';
import { site } from '../data/site';
import storeDamen from '../assets/images/store-damen.jpg';
import storeHerren from '../assets/images/store-herren.jpg';
import storeDenim from '../assets/images/store-denim.jpg';
import storeBeratung from '../assets/images/store-beratung.jpg';
import storeFlaeche from '../assets/images/store-flaeche.jpg';
import team from '../assets/images/team.jpg';

/** Shown while there is no feed (placeholder photos from src/assets/images) */
export const sampleTiles: ImageMetadata[] = [storeDamen, storeHerren, storeDenim, storeBeratung, storeFlaeche, team];

/** Give up after this long, so a slow feed never blocks a build */
const TIMEOUT_MS = 10000;

export interface InstagramPost {
  id: string;
  permalink: string;
  imageUrl: string;
  caption: string;
}

/** The parts of Behold's v2 JSON feed this site uses (full format: behold.so/docs/json-feeds) */
interface BeholdSize {
  mediaUrl?: string;
  width?: number;
  height?: number;
}
interface BeholdPost {
  id: string;
  permalink?: string;
  mediaType?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  mediaUrl?: string | null;
  thumbnailUrl?: string;
  caption?: string;
  prunedCaption?: string;
  sizes?: { small?: BeholdSize; medium?: BeholdSize; large?: BeholdSize; full?: BeholdSize };
}

let cached: Promise<InstagramPost[]> | undefined;

/** The latest posts, or an empty list if there is no feed or it cannot be read. Fetched once per build. */
export function getInstagramPosts(): Promise<InstagramPost[]> {
  cached ??= load();
  return cached;
}

async function load(): Promise<InstagramPost[]> {
  const { feedUrl, count, profileUrl } = site.instagram;
  if (!feedUrl.trim()) return [];

  try {
    const res = await fetch(feedUrl, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) {
      console.warn(`[instagram] The feed answered ${res.status}; showing sample tiles.`);
      return [];
    }
    const json = (await res.json()) as { posts?: BeholdPost[] } | BeholdPost[];
    // Current feeds are an object with "posts"; older ones were a plain list
    const posts = Array.isArray(json) ? json : (json.posts ?? []);
    return posts
      .map((p) => ({
        id: p.id,
        permalink: p.permalink ?? profileUrl,
        // Behold's ready-sized images first; videos fall back to their still image
        imageUrl:
          p.sizes?.large?.mediaUrl ??
          p.sizes?.medium?.mediaUrl ??
          (p.mediaType === 'VIDEO' ? p.thumbnailUrl : p.mediaUrl) ??
          p.thumbnailUrl ??
          '',
        caption: (p.prunedCaption ?? p.caption ?? '').trim(),
      }))
      .filter((p) => p.imageUrl)
      .slice(0, count);
  } catch (err) {
    console.warn(`[instagram] Could not read the feed (${(err as Error).message}); showing sample tiles.`);
    return [];
  }
}
