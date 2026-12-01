import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Every piece, newest first — the running order of the issue. */
export async function getIssue(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Hand-numbered folios: the cover is pp. 01–03, pieces start on pp. 04, two pages each. */
export function folioOf(index: number): string {
  return String(4 + index * 2).padStart(2, '0');
}

export function folioMap(posts: Post[]): Map<string, string> {
  return new Map(posts.map((p, i) => [p.data.slug, folioOf(i)]));
}

/** The issue is the month it was printed. */
export function issueLabel(d = new Date()): { issue: string; month: string; year: number } {
  return {
    issue: `${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`,
    month: d.toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }),
    year: d.getUTCFullYear(),
  };
}

/** Slip rotation, capped at ±1.5° so baselines stay readable. */
const TILTS = [-1.4, 1.1, -0.6, 1.5, -1.0, 0.7, -1.5, 0.4, 1.2, -0.8];
export const tiltOf = (i: number) => `${TILTS[i % TILTS.length]}deg`;

export function trim(s: string, n: number): string {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—-]+$/, '') + '…';
}
