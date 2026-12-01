// The four sections of the zine. Every piece files under the first section its
// tags match; anything else lands in the miscellany at the back.
export interface Section {
  name: string;
  label: string;
  no: string;
  href: string;
  match: string[];
  blurb: string;
}

export const SECTIONS: Section[] = [
  {
    name: 'devops',
    label: 'DevOps',
    no: '01',
    href: '/devops/',
    match: ['devops'],
    blurb: 'Kubernetes plumbing, ingress, pipelines and the machinery that keeps production upright.',
  },
  {
    name: 'postgres',
    label: 'Postgres',
    no: '02',
    href: '/postgres/',
    match: ['postgres'],
    blurb: 'Indexes, identifiers and benchmarks, measured from inside the database.',
  },
  {
    name: 'programming',
    label: 'Programming',
    no: '03',
    href: '/programming/',
    match: ['programming'],
    blurb: 'Workflows, tooling and code — how the work actually gets done.',
  },
  {
    name: 'treks',
    label: 'Treks',
    no: '04',
    href: '/treks/',
    match: ['treks', 'trek'],
    blurb: 'Himalayan passes and summits: trail notes, altitudes and the days the weather won.',
  },
];

const GENERIC = new Set(['tech', 'shorts']);

export function sectionFor(tags: string[]): Section | undefined {
  return SECTIONS.find((s) => s.match.some((m) => tags.includes(m)));
}

/** The word stamped on a slip: its section, or its most specific tag. */
export function stampFor(tags: string[]): string {
  const s = sectionFor(tags);
  if (s) return s.label;
  return tags.find((t) => !GENERIC.has(t)) ?? 'Misc';
}
