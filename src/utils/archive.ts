import registryData from '../../public/archive/registry.json';

export interface Edition { month: string; trend: string; description: string; primaryColor: string; deployedAt: string }
export const editions: Edition[] = ((registryData as { archives?: Edition[] }).archives || [])
  .slice()
  .sort((a, b) => b.month.localeCompare(a.month));

export const monthName = (m: string) => {
  const [y, mo] = m.split('-').map(Number);
  return new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
};

/** Short display name: drop any parenthetical and the long em-dash tail. */
export const shortTrend = (t: string) => t.replace(/\s*\(.*?\)\s*/g, ' ').split(' — ')[0].trim();

export const monogram = (t: string) =>
  shortTrend(t).split(/[\s/]+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

/** Pick ink for the card face: dark on pale editions, white on saturated ones. */
export function inkOn(hex: string): string {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return L > 0.35 ? '#1B1B1B' : '#FFFFFF';
}
