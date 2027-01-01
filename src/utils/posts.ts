import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export interface Section {
  name: 'devops' | 'postgres' | 'programming' | 'treks';
  label: string;
  href: string;
  match: string[];
  blurb: string;
}

export const SECTIONS: Section[] = [
  { name: 'devops', label: 'DevOps', href: '/devops/', match: ['devops'], blurb: 'Kubernetes plumbing, ingress, pipelines and the machinery that keeps production upright.' },
  { name: 'postgres', label: 'Postgres', href: '/postgres/', match: ['postgres'], blurb: 'Indexes, identifiers and benchmarks, measured from inside the database.' },
  { name: 'programming', label: 'Programming', href: '/programming/', match: ['programming'], blurb: 'Workflows, tooling and code: how the work actually gets done.' },
  { name: 'treks', label: 'Treks', href: '/treks/', match: ['treks', 'trek'], blurb: 'Himalayan passes and summits: trail notes, altitudes and the days the weather won.' },
];

export type Kind = Section['name'] | 'misc';

export function sectionFor(tags: string[]): Section | undefined {
  return SECTIONS.find((s) => s.match.some((m) => tags.includes(m)));
}

/** Which glossy document icon a post gets. Tags without a section fall back by topic. */
export function kindOf(tags: string[]): Kind {
  const s = sectionFor(tags);
  if (s) return s.name;
  if (tags.some((t) => ['kubernetes', 'k8s', 'aws', 'nginx'].includes(t))) return 'devops';
  if (tags.some((t) => ['python', 'django', 'java', 'kafka', 'esp8266', 'arduino'].includes(t))) return 'programming';
  return 'misc';
}

export const KIND_LABEL: Record<Kind, string> = {
  devops: 'DevOps document',
  postgres: 'Postgres document',
  programming: 'Source document',
  treks: 'Trek journal',
  misc: 'Plain document',
};

export const fmtDate = (d: Date, style: 'short' | 'long' = 'short') =>
  d.toLocaleDateString('en-US', style === 'short'
    ? { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }
    : { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function trim(s: string, n: number): string {
  const clean = s.replace(/\s+/g, ' ').trim();
  if (clean.length <= n) return clean;
  const cut = clean.slice(0, n);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—-]+$/, '') + '…';
}

/** Tag → slugged URL segment, matching the /tags/[tag] route params. */
export const tagHref = (t: string) => `/tags/${encodeURIComponent(t)}/`;

export function tagCounts(posts: Post[]): [string, number][] {
  const m = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) m.set(t, (m.get(t) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
